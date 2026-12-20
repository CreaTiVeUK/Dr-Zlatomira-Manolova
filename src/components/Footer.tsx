"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { usePathname } from "next/navigation";

/** Copyright, the /about link and legal links only: the owner removed the info boxes and the
 *  112 link (address and hours are on the home page, /book and /contact). */
export default function Footer() {
    const { dict } = useLanguage();
    const pathname = usePathname();

    if (pathname.startsWith('/admin')) return null;

    return (
        <footer className="footer" data-track-location="footer">
            <div className="container">
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} {dict.footer.rights}</p>
                    <div className="footer-bottom__links">
                        {/* The only sitewide link to /about: the header has no room for it. */}
                        <Link href="/about">{dict.footer.about}</Link>
                        <Link href="/privacy">{dict.footer.privacy}</Link>
                        <Link href="/terms">{dict.footer.terms}</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
