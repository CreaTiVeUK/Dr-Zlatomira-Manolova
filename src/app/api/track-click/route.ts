/**
 * POST /api/track-click
 *
 * Counts clicks on call / Superdoc links (sent by ClickCounter via
 * sendBeacon). Stores only the event, button location, page and time - no
 * IP, cookie or user id - so it needs no consent and covers every visitor,
 * unlike GA4. Rate-limited per IP (not stored) so nobody can inflate counts.
 */

import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/client-ip";
import { parseClick } from "@/lib/conversion-events";

export async function POST(request: NextRequest) {
    const limiter = await rateLimit(`click:${clientIp(request)}`, 20, 60_000);
    if (!limiter.success) return new Response(null, { status: 429 });

    const click = parseClick(await request.json().catch(() => null));
    if (!click) return new Response(null, { status: 400 });

    try {
        await prisma.clickEvent.create({ data: click });
    } catch (err) {
        // A lost count must never surface to the visitor, who is mid-call.
        console.error("[track-click] insert failed", err);
    }
    return new Response(null, { status: 204 });
}
