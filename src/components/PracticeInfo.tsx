import { Clock, ExternalLink, MapPin, ShieldCheck, Wallet } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/en";
import { DIRECTIONS_URL } from "@/lib/google-business";
import { PRIVATE_PRICE, isFilled } from "@/lib/practice";

/**
 * НЗОК note, price, address with directions, and opening hours: what a
 * parent checks before deciding to call. Used on /book and /contact.
 */
export default function PracticeInfo({
    dict,
    location,
    title,
}: {
    dict: Dictionary;
    location: string;
    title?: string;
}) {
    const price = isFilled(PRIVATE_PRICE) ? PRIVATE_PRICE : dict.bookPage.priceUnknown;

    return (
        <section className="practice-info" aria-labelledby={`practice-info-${location}`} data-track-location={location}>
            <h2 id={`practice-info-${location}`}>{title ?? dict.bookPage.infoTitle}</h2>
            <dl className="practice-info__grid">
                <div className="practice-info__item">
                    <dt>
                        <ShieldCheck size={18} aria-hidden="true" />
                        {dict.bookPage.nzokLabel}
                    </dt>
                    <dd>{dict.practice.nzokNote}</dd>
                </div>
                <div className="practice-info__item">
                    <dt>
                        <Wallet size={18} aria-hidden="true" />
                        {dict.bookPage.priceLabel}
                    </dt>
                    <dd>{price}</dd>
                </div>
                <div className="practice-info__item">
                    <dt>
                        <MapPin size={18} aria-hidden="true" />
                        {dict.practice.addressLabel}
                    </dt>
                    <dd>
                        <address>
                            <strong>{dict.footer.medicalCenter}</strong>
                            <br />
                            {dict.footer.addressMain}
                        </address>
                        <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="inline-link practice-info__link">
                            {dict.practice.directions}
                            <ExternalLink size={14} aria-hidden="true" />
                            <span className="sr-only"> ({dict.practice.newTab})</span>
                        </a>
                    </dd>
                </div>
                <div className="practice-info__item">
                    <dt>
                        <Clock size={18} aria-hidden="true" />
                        {dict.practice.hoursLabel}
                    </dt>
                    <dd>
                        {dict.footer.hoursDetails.lines.map((line) => (
                            <span key={line} className="practice-info__line">{line}</span>
                        ))}
                        <span className="practice-info__line">{dict.practice.otherDays}</span>
                    </dd>
                </div>
            </dl>
        </section>
    );
}
