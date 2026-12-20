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
 * Holiday closure, both dates inclusive (Europe/Sofia). ClosureNotice shows
 * a notice on every page until `to` has passed, then hides itself.
 * Owner-confirmed 2026-12-20; also set as special hours on Google Business Profile.
 */
export const CLOSURE = { from: "2026-12-23", to: "2027-01-04" };
