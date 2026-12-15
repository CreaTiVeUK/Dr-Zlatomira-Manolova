import Image from "next/image";
import { ChevronDown } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/en";

export function practiceFaqItems(dict: Dictionary): { q: string; a: string; nzok?: boolean }[] {
    return [
        { q: dict.faq.nzokQ, a: dict.practice.nzokNote, nzok: true },
        { q: dict.faq.priceQ, a: dict.faq.priceA },
        { q: dict.faq.sameDayQ, a: dict.faq.sameDayA },
        { q: dict.faq.bringQ, a: dict.faq.bringA },
        { q: dict.faq.daysQ, a: dict.faq.daysA },
    ];
}

/**
 * "Prices & NHIF" accordion, shown on the home page, /book and /contact.
 *
 * Uses native <details>/<summary>: keyboard and screen-reader support comes
 * built in, and every answer is in the HTML for crawlers.
 *
 * withSchema: emit FAQPage JSON-LD. Pass it on ONE page only (the home
 * page). Google's FAQ guidelines say a Q&A repeated across a site should be
 * marked up once.
 */
export default function PracticeFaq({
    dict,
    lang,
    withSchema = false,
}: {
    dict: Dictionary;
    lang: "en" | "bg";
    withSchema?: boolean;
}) {
    const items = practiceFaqItems(dict);
    const schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage: lang,
        mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
    };

    return (
        <section className="practice-faq" aria-labelledby="practice-faq-title" data-track-location="faq">
            {withSchema ? (
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            ) : null}
            <div className="practice-faq__intro">
                <h2 id="practice-faq-title">{dict.faq.title}</h2>
                <p>{dict.faq.subtitle}</p>
            </div>
            <div className="faq-accordion">
                {items.map((item) => (
                    <details key={item.q} className="faq-accordion__item">
                        <summary>
                            <span className="faq-accordion__q">
                                {/* Decorative: the question already names НЗОК. */}
                                {item.nzok ? <Image src="/nzok-logo.svg" alt="" width={35} height={40} className="nzok-logo" /> : null}
                                {item.q}
                            </span>
                            <ChevronDown size={20} aria-hidden="true" className="faq-accordion__icon" />
                        </summary>
                        <div className="faq-accordion__answer">
                            <p>{item.a}</p>
                        </div>
                    </details>
                ))}
            </div>
        </section>
    );
}
