/**
 * Contact and booking facts used by every call/book button on the public
 * site. Keep them here so a changed number or booking link is a one-line edit.
 *
 * Language-dependent wording (labels, the НЗОК note, FAQ answers) lives in
 * the i18n dictionaries under `practice`, `bookPage` and `faq`.
 */

/** E.164 form, used in tel: links and the JSON-LD. */
export const PHONE_E164 = "+359885557110";
export const PHONE_HREF = `tel:${PHONE_E164}`;
/** How Bulgarian parents write a mobile number. */
export const PHONE_DISPLAY = "088 555 7110";

/** Superdoc profile, which is also where online booking happens. */
export const SUPERDOC_URL = "https://superdoc.bg/lekar/zlatomira-manolova";

/**
 * Price of a paid examination without a referral.
 *
 * TODO(owner): replace the placeholder with the real price, e.g. "35 €".
 * While it still contains "{{", the site never shows the raw placeholder.
 * The FAQ and /book say "call us for the current price" instead.
 */
export const PRIVATE_PRICE = "{{PRIVATE_PRICE}}";

/** True once an owner-supplied value has replaced its {{PLACEHOLDER}}. */
export function isFilled(value: string): boolean {
    return value.trim() !== "" && !value.includes("{{");
}
