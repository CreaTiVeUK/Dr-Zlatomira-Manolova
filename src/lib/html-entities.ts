/**
 * Decodes HTML character references in text scraped from HTML (Superdoc
 * reviews), so "&lt;3" displays as "<3" rather than the literal entity.
 *
 * Single pass on purpose: "&amp;lt;" becomes "&lt;", not "<". The result is
 * plain text for React to render, and React escapes it again on output, so
 * decoding can never inject markup. Never pass the result to
 * dangerouslySetInnerHTML.
 */
const NAMED: Record<string, string> = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: " ",
    ndash: "–",
    mdash: "—",
    hellip: "…",
    laquo: "«",
    raquo: "»",
    bdquo: "„",
    ldquo: "“",
    rdquo: "”",
    lsquo: "‘",
    rsquo: "’",
};

export function decodeHtmlEntities(input: string): string {
    if (!input || !input.includes("&")) return input;
    return input.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, body: string) => {
        if (body[0] === "#") {
            const code = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
            // Reject NUL, surrogates and out-of-range values rather than throw.
            if (!Number.isFinite(code) || code <= 0 || code > 0x10ffff || (code >= 0xd800 && code <= 0xdfff)) return match;
            return String.fromCodePoint(code);
        }
        return NAMED[body.toLowerCase()] ?? match;
    });
}
