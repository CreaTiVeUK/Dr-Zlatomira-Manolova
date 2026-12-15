import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";
import { startOfDay, endOfDay, addDays } from "date-fns";
import { clientIp } from "@/lib/client-ip";

const querySchema = z.object({
    start: z.string().datetime().optional(),
    end: z.string().datetime().optional(),
});

export async function GET(request: NextRequest) {
    // 1. Security: Rate Limiting
    const ip = clientIp(request);
    const limiter = await rateLimit(`availability:${ip}`, 20, 60000); // 20 requests per minute

    if (!limiter.success) {
        return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    // 2. Optimization: Date Filtering
    const { searchParams } = new URL(request.url);
    const startParam = searchParams.get('start');
    const endParam = searchParams.get('end');

    const validation = querySchema.safeParse({
        start: startParam ?? undefined,
        end: endParam ?? undefined
    });

    if (!validation.success) {
        return NextResponse.json({ error: "Invalid date format" }, { status: 400 });
    }

    let startDate: Date;
    let endDate: Date;

    if (validation.data.start && validation.data.end) {
        startDate = new Date(validation.data.start);
        endDate = new Date(validation.data.end);

        // Bound the range — an unbounded query would scan the whole table.
        const MAX_RANGE_MS = 90 * 24 * 60 * 60 * 1000;
        if (endDate <= startDate || endDate.getTime() - startDate.getTime() > MAX_RANGE_MS) {
            return NextResponse.json({ error: "Invalid date range" }, { status: 400 });
        }
    } else {
        // Default: Next 7 days + buffer if not specified
        startDate = startOfDay(new Date());
        endDate = endOfDay(addDays(new Date(), 30));
    }

    try {
        const appointments = await prisma.appointment.findMany({
            where: {
                status: "BOOKED",
                dateTime: {
                    gte: startDate,
                    lte: endDate
                }
            },
            select: {
                dateTime: true,
                duration: true,
            },
        });

        // Extracting booked slots with their durations
        const takenSlots = appointments.map((a) => ({
            dateTime: a.dateTime.toISOString(),
            duration: a.duration,
        }));

        return NextResponse.json({ takenSlots }, {
            headers: {
                // Short cache: slots change throughout the day
                "Cache-Control": "public, s-maxage=60, stale-while-revalidate=30",
            },
        });
    } catch (error: unknown) {
        console.error("Availability API Error:", error);
        return NextResponse.json({ error: "Could not fetch availability" }, { status: 500 });
    }
}
