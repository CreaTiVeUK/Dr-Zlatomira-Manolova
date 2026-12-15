// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const mocks = vi.hoisted(() => ({
    session: { user: { id: "patient-1", role: "PATIENT" } } as { user: { id: string; role: string } },
    findUnique: vi.fn(), update: vi.fn(), sendEmail: vi.fn(),
}));
vi.mock("@/lib/auth", () => ({ getSession: async () => mocks.session }));
vi.mock("@/lib/prisma", () => ({ prisma: { appointment: { findUnique: mocks.findUnique, update: mocks.update } } }));
vi.mock("@/lib/audit", async (original) => ({ ...await original<typeof import("@/lib/audit")>(), createAuditLog: vi.fn() }));
vi.mock("@/lib/email", async (original) => ({ ...await original<typeof import("@/lib/email")>(), sendEmail: mocks.sendEmail }));
vi.mock("@/lib/booking", async (original) => ({
    ...await original<typeof import("@/lib/booking")>(),
    isWithinBusinessHours: () => true,
    hasConflict: async () => false,
    runSerializableBooking: (fn: (tx: unknown) => unknown) => fn({ appointment: { update: mocks.update } }),
}));
import { PATCH } from "./route";

const CLINIC = "clinic@example.test";
const appointment = {
    id: "appt-1", userId: "patient-1", status: "BOOKED", duration: 15,
    dateTime: new Date("2030-01-03T08:00:00Z"),
    user: { name: "Parent", email: "parent@example.test" },
};
function patch(body: unknown) {
    return PATCH(new NextRequest("http://localhost/api/appointments?id=appt-1", { method: "PATCH", body: JSON.stringify(body) }));
}
const clinicEmails = () => mocks.sendEmail.mock.calls.filter(([to]) => to === CLINIC);

beforeEach(() => {
    vi.clearAllMocks();
    process.env.CONTACT_EMAIL = CLINIC;
    mocks.session = { user: { id: "patient-1", role: "PATIENT" } };
    mocks.findUnique.mockResolvedValue(appointment);
    mocks.update.mockResolvedValue(appointment);
    mocks.sendEmail.mockResolvedValue({ success: true });
});

describe("PATCH /api/appointments tells the clinic about patient changes", () => {
    it("emails the clinic when a patient cancels", async () => {
        expect((await patch({ status: "CANCELLED" })).status).toBe(200);
        expect(clinicEmails()).toHaveLength(1);
        expect(clinicEmails()[0][1].body).toContain("Cancelled:");
    });

    it("emails the clinic when a patient reschedules", async () => {
        expect((await patch({ dateTime: "2030-01-05T08:00:00.000Z" })).status).toBe(200);
        expect(clinicEmails()).toHaveLength(1);
        expect(clinicEmails()[0][1].body).toContain("Moved from:");
    });

    it("does not email the clinic about its own changes", async () => {
        mocks.session = { user: { id: "admin-1", role: "ADMIN" } };
        await patch({ status: "CANCELLED" });
        expect(clinicEmails()).toHaveLength(0);
    });
});
