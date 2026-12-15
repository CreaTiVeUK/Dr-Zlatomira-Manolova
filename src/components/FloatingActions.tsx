"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { PHONE_DISPLAY, PHONE_HREF, SUPERDOC_URL } from "@/lib/practice";

/**
 * The two buttons that follow the visitor, fixed bottom-right on every public
 * page and at every width: book on Superdoc, and a round call button. The page
 * itself doesn't need a call band after each section.
 *
 * The body gets matching bottom padding through `body:has(.floating-actions)`
 * in conversion.css, so the footer's last line never ends up underneath them.
 */
export default function FloatingActions() {
    const { dict } = useLanguage();
    const pathname = usePathname();

    if (pathname.startsWith("/admin")) return null;

    return (
        <div className="floating-actions" data-track-location="floating">
            {/* rel="noopener" without noreferrer: Superdoc may see the visit came from this site. */}
            <a href={SUPERDOC_URL} target="_blank" rel="noopener" className="floating-superdoc">
                <Image src="/superdoc_logo.svg" alt="" width={120} height={21} className="floating-superdoc__logo" />
                <span className="sr-only">
                    {dict.bookPage.superdocTitle} ({dict.practice.newTab})
                </span>
            </a>
            <a href={PHONE_HREF} className="btn btn-cta floating-call">
                <Phone aria-hidden="true" />
                <span className="sr-only">
                    {dict.practice.callLong}: {PHONE_DISPLAY}
                </span>
            </a>
        </div>
    );
}
