import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/en";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/practice";

/**
 * "Call or book" band placed after each main home-page section (and on
 * /contact). No hooks, so it renders from server and client components.
 *
 * `location` becomes data-track-location, which GoogleTag.tsx attaches to
 * the click_call event so GA4 can tell which prompt produced the call.
 */
export default function CallBookPrompt({ dict, location }: { dict: Dictionary; location: string }) {
    return (
        <div className="cta-prompt" data-track-location={location}>
            <div className="cta-prompt__copy">
                <p className="cta-prompt__title">{dict.practice.promptTitle}</p>
                <p className="cta-prompt__text">{dict.practice.promptText}</p>
            </div>
            <div className="cta-prompt__actions">
                <a href={PHONE_HREF} className="btn btn-cta">
                    <Phone size={18} aria-hidden="true" />
                    <span className="sr-only">{dict.practice.callLong}: </span>
                    {PHONE_DISPLAY}
                </a>
                <Link href="/book" className="btn btn-cta-outline">
                    <CalendarCheck size={18} aria-hidden="true" />
                    {dict.practice.bookLong}
                </Link>
            </div>
        </div>
    );
}
