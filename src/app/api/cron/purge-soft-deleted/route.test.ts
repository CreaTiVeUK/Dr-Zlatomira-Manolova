// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const mocks = vi.hoisted(() => ({
    findMany: vi.fn(), deleteRow: vi.fn(), deleteFile: vi.fn(), deleteTokens: vi.fn(),
}));
vi.mock("@/lib/env", () => ({ env: { CRON_SECRET: "cron-test-secret" } }));
vi.mock("@/lib/storage", () => ({ deleteStoredFile: mocks.deleteFile }));
vi.mock("@/lib/prisma", () => ({
    prisma: {
        patientDocument: { findMany: mocks.findMany, delete: mocks.deleteRow },
        verificationToken: { deleteMany: mocks.deleteTokens },
        passwordResetToken: { deleteMany: mocks.deleteTokens },
    },
}));
import { GET } from "./route";

const request = () =>
    new NextRequest("http://localhost/api/cron/purge-soft-deleted", { headers: { authorization: "Bearer cron-test-secret" } });

beforeEach(() => {
    vi.clearAllMocks();
    mocks.findMany.mockResolvedValue([
        { id: "doc-ok", fileUrl: "/uploads/a.enc", name: "a" },
        { id: "doc-fail", fileUrl: "/uploads/b.enc", name: "b" },
    ]);
    mocks.deleteFile.mockImplementation(async (url: string) => {
        if (url.endsWith("b.enc")) throw new Error("blob store unavailable");
    });
    mocks.deleteTokens.mockResolvedValue({ count: 0 });
});

describe("purge-soft-deleted", () => {
    it("keeps the row when its file could not be deleted, so the next run retries", async () => {
        const body = await (await GET(request())).json();
        expect(mocks.deleteRow).toHaveBeenCalledTimes(1);
        expect(mocks.deleteRow).toHaveBeenCalledWith({ where: { id: "doc-ok" } });
        expect(body).toMatchObject({ filesDeleted: 1, rowsDeleted: 1 });
    });
});
