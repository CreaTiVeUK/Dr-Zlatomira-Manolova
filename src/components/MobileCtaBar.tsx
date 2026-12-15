"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { PHONE_HREF } from "@/lib/practice";

/**
 * Always-visible call/book bar on phones (≤768px; CSS hides it above that).
 *
 * The body gets matching bottom padding through `body:has(.mobile-cta-bar)`
 * in layout.css, so the footer's last lines never sit underneath it. The
 * cookie banner is lifted above it there too.
 */
export default function MobileCtaBar() {
    const { dict } = useLanguage();
    const pathname = usePathname();

    if (pathname.startsWith("/admin")) return null;

    return (
        <nav className="mobile-cta-bar" aria-label={dict.practice.quickActions} data-track-location="sticky_bar">
            <a href={PHONE_HREF} className="btn btn-cta">
                <Phone size={18} aria-hidden="true" />
                {dict.practice.call}
            </a>
            <Link href="/book" className="btn btn-cta-outline" aria-current={pathname === "/book" ? "page" : undefined}>
                <CalendarCheck size={18} aria-hidden="true" />
                {dict.practice.book}
            </Link>
        </nav>
    );
}
