/** The visitor's IP for rate limits and audit logs. On Vercel, the platform
 *  sets x-forwarded-for itself, so a client cannot spoof it. */
export function clientIp(req: Request): string {
    return req.headers.get("x-forwarded-for") ?? "unknown";
}
