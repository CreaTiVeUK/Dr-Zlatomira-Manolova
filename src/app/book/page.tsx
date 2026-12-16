import type { Metadata } from "next";
import Image from "next/image";
import { CalendarCheck, ExternalLink, Phone } from "lucide-react";
import PageIntro from "@/components/PageIntro";
import PracticeInfo from "@/components/PracticeInfo";
import PracticeFaq from "@/components/PracticeFaq";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { getSiteUrl } from "@/lib/site-url";
import { PHONE_DISPLAY, PHONE_HREF, SUPERDOC_URL } from "@/lib/practice";

/**
 * Public booking page: no account and no auth redirect. Two equal options,
 * book on Superdoc (first) or call. Every "Book" button on the site leads here.
 * The account-based calendar that used to live here is at /book/online.
 */
export async function generateMetadata(): Promise<Metadata> {
    const { dict } = await getDictionary();
    return {
        title: dict.bookPage.metaTitle,
        description: dict.bookPage.metaDescription,
        alternates: { canonical: `${getSiteUrl()}/book` },
        openGraph: {
            title: `${dict.bookPage.metaTitle} - Д-р Манолова-Пенева`,
            description: dict.bookPage.metaDescription,
            locale: "bg_BG",
            images: [{ url: "/og-default.jpg", width: 1448, height: 758, alt: "Д-р Манолова-Пенева - педиатър Пловдив" }],
        },
    };
}

export default async function BookPage() {
    const { dict, lang } = await getDictionary();

    return (
        <div className="page-shell page-shell--soft" data-track-location="book_page">
            <div className="container stack-lg">
                <PageIntro eyebrow={dict.bookPage.eyebrow} title={dict.bookPage.title} subtitle={dict.bookPage.subtitle} />

                <div className="book-options">
                    <section className="book-option" aria-labelledby="book-option-superdoc">
                        {/* Decorative: the heading below already says Superdoc. */}
                        <span className="book-option__logo">
                            <Image src="/superdoc_logo.svg" alt="" width={160} height={28} className="superdoc-logo" />
                        </span>
                        <h2 id="book-option-superdoc">{dict.bookPage.superdocTitle}</h2>
                        {/* rel="noopener" without noreferrer: Superdoc may see the
                            visit came from this site. */}
                        <a href={SUPERDOC_URL} target="_blank" rel="noopener" className="btn btn-cta book-option__btn">
                            <CalendarCheck size={22} aria-hidden="true" />
                            {dict.bookPage.superdocBtn}
                            <ExternalLink size={18} aria-hidden="true" />
                            <span className="sr-only"> ({dict.practice.newTab})</span>
                        </a>
                        <p className="book-option__note">{dict.bookPage.superdocNote}</p>
                    </section>

                    <section className="book-option" aria-labelledby="book-option-call">
                        <span className="book-option__icon" aria-hidden="true">
                            <Phone size={26} />
                        </span>
                        <h2 id="book-option-call">{dict.bookPage.callTitle}</h2>
                        <a href={PHONE_HREF} className="btn btn-cta book-option__btn book-option__phone">
                            <Phone size={22} aria-hidden="true" />
                            <span className="sr-only">{dict.practice.callLong}: </span>
                            {PHONE_DISPLAY}
                        </a>
                        <p className="book-option__hours">
                            <strong>{dict.practice.hoursLabel}:</strong> {dict.practice.hoursShort}
                        </p>
                        <p className="book-option__note">{dict.bookPage.callSick}</p>
                    </section>
                </div>

                <PracticeInfo dict={dict} location="book_page" />
                <PracticeFaq dict={dict} lang={lang} />
            </div>
        </div>
    );
}
