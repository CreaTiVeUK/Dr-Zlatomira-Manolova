import { NextRequest, NextResponse } from "next/server";
import { signOut } from "@/auth";
import { getSession } from "@/lib/auth";
import { blockSession } from "@/lib/session-blocklist";
import { createAuditLog, AuditAction } from "@/lib/audit";
import { clientIp } from "@/lib/client-ip";

export async function POST(request: NextRequest) {
    const session = await getSession();
    const ip = clientIp(request);

    if (session?.user?.id) {
        // Blocklist the stable session ID so even older cookies cannot be replayed.
        // TTL defaults to the maximum session lifetime, so the entry outlives
        // any token it needs to block.
        if (session.jti) {
            await blockSession(session.jti);
        }
        await createAuditLog(session.user.id, AuditAction.LOGOUT, "User logged out", ip);
    }

    await signOut({ redirect: false });
    return NextResponse.json({ success: true });
}
