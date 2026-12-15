/**
 * GA4 conversion events, marked as key events in the GA4 property:
 *   click_call     — any tel: link to the practice (not the 112 emergency link)
 *   click_superdoc — any link to superdoc.bg (profile, reviews, booking)
 * `location` comes from the nearest data-track-location attribute (hero,
 * floating_call, book_page, header, footer, reviews…), falling back to the
 * page path, so a new button is tracked without extra wiring.
 */
export function conversionEventFor(href: string): "click_call" | "click_superdoc" | null {
    if (href.startsWith("tel:")) return href.replace(/\s/g, "") === "tel:112" ? null : "click_call";
    if (/^https?:\/\/([a-z0-9-]+\.)*superdoc\.bg(\/|$)/i.test(href)) return "click_superdoc";
    return null;
}
