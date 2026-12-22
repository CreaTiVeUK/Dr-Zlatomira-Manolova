/**
 * GA4 conversion events, marked as key events in the GA4 property:
 *   click_call     — any tel: link to the practice (not the 112 emergency link)
 *   click_superdoc — any link to superdoc.bg (profile, reviews, booking)
 * `location` comes from the nearest data-track-location attribute (hero,
 * floating, book_page, header, footer, reviews…), falling back to the
 * page path, so a new button is tracked without extra wiring.
 */
export function conversionEventFor(href: string): "click_call" | "click_superdoc" | null {
    if (href.startsWith("tel:")) return href.replace(/\s/g, "") === "tel:112" ? null : "click_call";
    if (/^https?:\/\/([a-z0-9-]+\.)*superdoc\.bg(\/|$)/i.test(href)) return "click_superdoc";
    return null;
}

/** Nearest data-track-location (hero, floating, book_page…), else the page path. */
export function trackLocation(anchor: Element): string {
    const tagged = anchor.closest<HTMLElement>("[data-track-location]");
    return tagged?.dataset.trackLocation ?? `page:${window.location.pathname}`;
}

export type ClickRecord = { event: "click_call" | "click_superdoc"; location: string; path: string };

const LOCATION = /^(?:[a-z_]{1,32}|page:\/[\w\-/.]{0,100})$/;
const PATH = /^\/[\w\-/.]{0,100}$/;

/** Validates the beacon body sent to /api/track-click; null for anything else. */
export function parseClick(body: unknown): ClickRecord | null {
    if (!body || typeof body !== "object") return null;
    const { event, location, path } = body as Record<string, unknown>;
    if (event !== "click_call" && event !== "click_superdoc") return null;
    if (typeof location !== "string" || !LOCATION.test(location)) return null;
    if (typeof path !== "string" || !PATH.test(path)) return null;
    return { event, location, path };
}
