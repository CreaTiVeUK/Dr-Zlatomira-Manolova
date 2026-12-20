import Image from "next/image";
import { Backpack, Clock, ExternalLink, MapPin, Wallet } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/en";
import { DIRECTIONS_URL } from "@/lib/google-business";

/**
 * НЗОК note, price, address with directions, opening hours and what to bring:
 * what a parent checks before deciding to call. /book shows all five; /contact
 * shows only address and hours (visitOnly), since the footer no longer has them.
 */
export default function PracticeInfo({
    dict,
    location,
    title,
    visitOnly = false,
}: {
    dict: Dictionary;
    location: string;
    title?: string;
    visitOnly?: boolean;
}) {
    return (
        <section className="practice-info" aria-labelledby={`practice-info-${location}`} data-track-location={location}>
            <h2 id={`practice-info-${location}`}>{title ?? dict.bookPage.infoTitle}</h2>
            <dl className="practice-info__grid">
                {visitOnly ? null : (
                    <>
                        <div className="practice-info__item">
                            <dt>
                                <Image src="/nzok-logo.svg" alt="" width={32} height={36} className="nzok-logo" />
                                {dict.bookPage.nzokLabel}
                            </dt>
                            <dd>{dict.practice.nzokNote}</dd>
                        </div>
                        <div className="practice-info__item">
                            <dt>
                                <Wallet size={18} aria-hidden="true" />
                                {dict.bookPage.priceLabel}
                            </dt>
                            <dd>
                                {dict.bookPage.priceLines.map((line) => (
                                    <span key={line} className="practice-info__line">{line}</span>
                                ))}
                            </dd>
                        </div>
                    </>
                )}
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
                        <span className="practice-info__line">{dict.practice.sameDay}</span>
                        <span className="practice-info__line">{dict.practice.otherDays}</span>
                    </dd>
                </div>
                {visitOnly ? null : (
                    <div className="practice-info__item practice-info__item--wide">
                        <dt>
                            <Backpack size={18} aria-hidden="true" />
                            {dict.bookPage.bringLabel}
                        </dt>
                        <dd>{dict.bookPage.bringText}</dd>
                    </div>
                )}
            </dl>
        </section>
    );
}
