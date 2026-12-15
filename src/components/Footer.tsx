"use client";

import Link from "next/link";
import { CalendarCheck, ExternalLink, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { usePathname } from "next/navigation";
import { DIRECTIONS_URL } from "@/lib/google-business";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/practice";

export default function Footer() {
    const { dict } = useLanguage();
    const pathname = usePathname();

    if (pathname.startsWith('/admin')) return null;

    return (
        <footer className="footer" data-track-location="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-card">
                        <h3>{dict.footer.title}</h3>
                        <p>
                            {dict.footer.desc}
                        </p>
                        <div className="btn-group footer-cta" style={{ marginTop: "1rem" }}>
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
                    <div className="footer-card">
                        <h3>{dict.footer.links}</h3>
                        <ul className="footer-list" style={{ listStyle: 'none' }}>
                            <li><Link href="/">{dict.header.nav.home}</Link></li>
                            <li><Link href="/services">{dict.header.nav.services}</Link></li>
                            <li><Link href="/book">{dict.header.nav.book}</Link></li>
                            <li><Link href="/contact">{dict.header.nav.contact}</Link></li>
                        </ul>
                    </div>
                    {/* Plovdiv only. МБАЛ Пазарджик is her hospital role, mentioned in
                        her bio, not a place parents should travel to. */}
                    <div className="footer-card">
                        <h3>{dict.footer.location}</h3>
                        <ul className="footer-list" style={{ listStyle: 'none' }}>
                            <li>
                                <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="footer-location-link">
                                    <strong>{dict.footer.medicalCenter}</strong><br />
                                    {dict.footer.addressMain}
                                    <ExternalLink size={13} aria-hidden="true" className="footer-location-link__icon" />
                                    <span className="sr-only"> ({dict.practice.newTab})</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                    <Link href="/contact" className="footer-card footer-card--link">
                        <h3>{dict.footer.hours}</h3>
                        <div>
                            {dict.footer.hoursDetails.lines.map((line) => (
                                <span key={line}>{line}<br /></span>
                            ))}
                        </div>
                    </Link>
                </div>
                <p className="footer-emergency">
                    <a href="tel:112" className="emergency-link">{dict.emergency}</a>
                </p>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} {dict.footer.rights}</p>
                    <div className="footer-bottom__links">
                        <Link href="/privacy">{dict.footer.privacy}</Link>
                        <Link href="/terms">{dict.footer.terms}</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
