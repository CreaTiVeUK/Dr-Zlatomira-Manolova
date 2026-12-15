import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { formatInTimeZone } from "date-fns-tz";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";
import { sendEmail, EMAIL_TEMPLATES } from "@/lib/email";
import { logger } from "@/lib/logger";
import { createAuditLog, AuditAction } from "@/lib/audit";
import { CLINIC_TIMEZONE } from "@/lib/clinic-hours";
import {
    ALLOWED_DURATIONS,
    SERVICE_PRICES,
    hasConflict,
    isBookingConflictError,
    isWithinBusinessHours,
    runSerializableBooking,
} from "@/lib/booking";
import { clientIp } from "@/lib/client-ip";

// date-fns's PPP/p tokens formatted server-side (Vercel runs UTC) without a
// timezone silently showed patients and the clinic the wrong time — see
// isWithinBusinessHours doc comment for the same underlying gotcha.
function clinicDate(date: Date): string {
    return formatInTimeZone(date, CLINIC_TIMEZONE, "PPP");
}
function clinicTime(date: Date): string {
    return formatInTimeZone(date, CLINIC_TIMEZONE, "p");
}

function clinicRecipient(): string {
    return process.env.CONTACT_EMAIL ?? "zlatomira.manolova@gmail.com";
}

// The clinic gets an email for every new booking, so it must also hear when a
// patient cancels or moves one, or the doctor plans around a stale slot.
function notifyClinicOfChange(
    appointment: { id: string; user: { name: string | null; email: string | null } | null },
    change: string,
) {
    sendEmail(
        clinicRecipient(),
        EMAIL_TEMPLATES.APPOINTMENT_CHANGED_ADMIN(
            appointment.user?.name || "Patient",
            appointment.user?.email || "-",
            change,
        ),
    ).catch((err: unknown) => logger.error("Failed to send clinic change notification", err, { appointmentId: appointment.id }));
}

const bookingSchema = z.object({
    dateTime: z.string().datetime().refine(val => new Date(val) > new Date(), {
        message: "Booking must be in the future"
    }),
    // Only the offered services — the price is derived from this server-side.
    // Derived from ALLOWED_DURATIONS (not hardcoded) so this can't drift out
    // of sync with SERVICE_PRICES the way a duplicated literal union would.
    duration: z.number().int().refine(d => ALLOWED_DURATIONS.includes(d), {
        message: "Invalid service duration",
    }),
    notes: z.string().trim().max(500).optional(),
    userId: z.string().uuid().optional(),
});

const patchSchema = z.union([
    // No path back to BOOKED: re-activating a cancelled booking would skip
    // the conflict check. Rebooking goes through POST.
    z.object({ status: z.enum(["CANCELLED", "COMPLETED"]) }),
    z.object({
        dateTime: z.string().datetime().refine(val => new Date(val) > new Date(), {
            message: "New time must be in the future"
        }),
    }),
]);

export async function GET() {
    const session = await getSession();
    if (!session) {
        return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    try {
        const { user } = session;
        let appointments;

        if (user.role === "ADMIN") {
            appointments = await prisma.appointment.findMany({
                orderBy: { dateTime: 'asc' },
                include: { user: { select: { name: true, email: true } } }
            });
        } else {
            appointments = await prisma.appointment.findMany({
                where: { userId: user.id },
                orderBy: { dateTime: 'asc' }
            });
        }

        return NextResponse.json({ appointments });
    } catch {
        return NextResponse.json({ error: "Action blocked by security policy" }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    const ip = clientIp(request);
    const limiter = await rateLimit(`book:${ip}`, 10, 60000);

    if (!limiter.success) {
        return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    const session = await getSession();
    if (!session) {
        return NextResponse.json({ error: "Access denied" }, { status: 401 });
    }

    try {
        const body = await request.json();
        const validation = bookingSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json({ error: validation.error.issues[0].message || "Invalid data format" }, { status: 400 });
        }

        const { dateTime, duration, notes, userId } = validation.data;
        const bookingDate = new Date(dateTime);
        const price = SERVICE_PRICES[duration];

        // Security: Admins can book for themselves OR others
        const targetUserId = session.user.role === 'ADMIN' && userId ? userId : session.user.id;

        if (session.user.role !== 'ADMIN' && userId && userId !== session.user.id) {
            return NextResponse.json({ error: "Booking for others is restricted" }, { status: 403 });
        }

        if (!isWithinBusinessHours(bookingDate, duration)) {
            return NextResponse.json(
                { error: "Appointments must start on the quarter hour and finish within clinic opening hours" },
                { status: 400 }
            );
        }

        // Serializable so two concurrent overlap checks cannot both pass.
        const result = await runSerializableBooking(async (tx) => {
            if (await hasConflict(tx, bookingDate, duration)) {
                return { conflict: true as const };
            }

            const appointment = await tx.appointment.create({
                data: {
                    dateTime: bookingDate,
                    duration,
                    price,
                    notes,
                    userId: targetUserId,
                    status: 'BOOKED'
                },
                include: {
                    user: { select: { name: true, email: true } }
                }
            });
            return { conflict: false as const, appointment };
        });

        if (result.conflict) {
            return NextResponse.json({ error: "Slot unavailable" }, { status: 409 });
        }

        const newAppointment = result.appointment;

        await createAuditLog(session.user.id, AuditAction.APPOINTMENT_CREATE, `Appointment created for User ${targetUserId} on ${dateTime}`, ip);

        // Trigger Confirmation Email (Non-blocking)
        if (newAppointment.user?.email) {
            sendEmail(
                newAppointment.user.email,
                EMAIL_TEMPLATES.CONFIRMATION(
                    newAppointment.user.name || "Patient",
                    clinicDate(bookingDate),
                    clinicTime(bookingDate)
                )
            ).catch((err: unknown) => {
                logger.error("Failed to send confirmation email", err, { appointmentId: newAppointment.id });
            });
        }

        // Notify the clinic of every new booking (non-blocking, same as the
        // patient confirmation above).
        sendEmail(
            clinicRecipient(),
            EMAIL_TEMPLATES.NEW_BOOKING_ADMIN(
                newAppointment.user?.name || "Patient",
                newAppointment.user?.email || "-",
                clinicDate(bookingDate),
                clinicTime(bookingDate),
                newAppointment.duration,
                newAppointment.notes ?? undefined
            )
        ).catch((err: unknown) => {
            logger.error("Failed to send admin booking notification", err, { appointmentId: newAppointment.id });
        });

        return NextResponse.json({ success: true, appointment: newAppointment });

    } catch (error: unknown) {
        if (isBookingConflictError(error)) {
            return NextResponse.json({ error: "That slot was just booked. Please choose another time." }, { status: 409 });
        }
        logger.error("Booking Transaction Error:", error);
        return NextResponse.json({ error: "Database operation failed" }, { status: 500 });
    }
}

export async function PATCH(request: NextRequest) {
    const ip = clientIp(request);
    const session = await getSession();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!session || !id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await request.json();
        const validation = patchSchema.safeParse(body);
        if (!validation.success) {
            return NextResponse.json({ error: validation.error.issues[0]?.message || "Invalid payload" }, { status: 400 });
        }

        const appointment = await prisma.appointment.findUnique({
            where: { id: id as string },
            include: { user: { select: { name: true, email: true } } }
        });

        if (!appointment) {
            return NextResponse.json({ error: "Resource not found" }, { status: 404 });
        }

        if (session.user.role !== 'ADMIN' && appointment.userId !== session.user.id) {
            return NextResponse.json({ error: "Forbidden access" }, { status: 403 });
        }

        // Both transitions and reschedules only make sense for active bookings.
        if (appointment.status !== "BOOKED") {
            return NextResponse.json({ error: "Only active bookings can be modified" }, { status: 409 });
        }

        // Reschedule branch: move an existing booking to a new slot (atomic conflict check).
        if ("dateTime" in validation.data) {
            const newDate = new Date(validation.data.dateTime);

            if (!isWithinBusinessHours(newDate, appointment.duration)) {
                return NextResponse.json(
                    { error: "Appointments must start on the quarter hour and finish within clinic opening hours" },
                    { status: 400 }
                );
            }

            const updated = await runSerializableBooking(async (tx) => {
                if (await hasConflict(tx, newDate, appointment.duration, appointment.id)) {
                    return { conflict: true as const };
                }
                const next = await tx.appointment.update({
                    where: { id: appointment.id },
                    data: { dateTime: newDate, reminderSentAt: null },
                });
                return { conflict: false as const, next };
            });

            if (updated.conflict) {
                return NextResponse.json({ error: "Slot unavailable" }, { status: 409 });
            }

            const oldDate = appointment.dateTime;
            await createAuditLog(
                session.user.id,
                AuditAction.APPOINTMENT_RESCHEDULED,
                `Appointment ${appointment.id} rescheduled from ${oldDate.toISOString()} to ${newDate.toISOString()}`,
                ip,
            );

            if (appointment.user?.email) {
                sendEmail(
                    appointment.user.email,
                    EMAIL_TEMPLATES.RESCHEDULE(
                        appointment.user.name || "Patient",
                        clinicDate(oldDate),
                        clinicDate(newDate),
                        clinicTime(newDate),
                    ),
                ).catch((err: unknown) => logger.error("Failed to send reschedule email", err, { appointmentId: appointment.id }));
            }

            if (session.user.role !== "ADMIN") {
                notifyClinicOfChange(
                    appointment,
                    `Moved from: ${clinicDate(oldDate)} ${clinicTime(oldDate)}\nTo: ${clinicDate(newDate)} ${clinicTime(newDate)}`,
                );
            }

            return NextResponse.json({ success: true, appointment: updated.next });
        }

        // Status change branch
        const { status } = validation.data;

        // Marking a visit as completed is a clinical/admin action.
        if (status === "COMPLETED" && session.user.role !== "ADMIN") {
            return NextResponse.json({ error: "Forbidden access" }, { status: 403 });
        }

        const updated = await prisma.appointment.update({
            where: { id: id as string },
            data: { status }
        });

        const auditAction = status === "CANCELLED" ? AuditAction.APPOINTMENT_CANCELLED : AuditAction.APPOINTMENT_COMPLETED;
        await createAuditLog(session.user.id, auditAction, `Appointment ${id} status updated to ${status}`, ip);

        // Non-blocking, like the confirmation email — a mail failure must not
        // turn a successful cancellation into a 500.
        if (status === 'CANCELLED' && appointment.user?.email) {
            sendEmail(
                appointment.user.email,
                EMAIL_TEMPLATES.CANCELLATION(appointment.user.name || "Patient", clinicDate(new Date(appointment.dateTime)))
            ).catch((err: unknown) => logger.error("Failed to send cancellation email", err, { appointmentId: appointment.id }));
        }

        if (status === "CANCELLED" && session.user.role !== "ADMIN") {
            notifyClinicOfChange(
                appointment,
                `Cancelled: ${clinicDate(appointment.dateTime)} ${clinicTime(appointment.dateTime)}`,
            );
        }

        return NextResponse.json({ success: true, appointment: updated });
    } catch (error) {
        if (isBookingConflictError(error)) {
            return NextResponse.json({ error: "Slot unavailable" }, { status: 409 });
        }
        logger.error("Appointment PATCH error:", error);
        return NextResponse.json({ error: "Modification blocked" }, { status: 500 });
    }
}
