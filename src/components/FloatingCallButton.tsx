"use client";

import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/practice";

/**
 * The one call button that follows the visitor: fixed bottom-right on every
 * public page and at every width, so the page itself doesn't need a call
 * band after each section.
 *
 * The body gets matching bottom padding through `body:has(.floating-call)`
 * in conversion.css, so the footer's last line never ends up underneath it.
 */
export default function FloatingCallButton() {
    const { dict } = useLanguage();
    const pathname = usePathname();

    if (pathname.startsWith("/admin")) return null;

    return (
        <a href={PHONE_HREF} className="btn btn-cta btn-lg floating-call" data-track-location="floating_call">
            <Phone size={24} aria-hidden="true" />
            <span className="sr-only">{dict.practice.callLong}: </span>
            {PHONE_DISPLAY}
        </a>
    );
}
