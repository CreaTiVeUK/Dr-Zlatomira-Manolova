import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Award, Baby, CalendarCheck, Clock, HeartPulse, MapPin, Phone, Star, Stethoscope, TestTube } from "lucide-react";
import HomeClient from "@/components/HomeClient";
import CallBookPrompt from "@/components/CallBookPrompt";
import PracticeFaq from "@/components/PracticeFaq";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { getSiteUrl } from "@/lib/site-url";
import { PHONE_DISPLAY, PHONE_HREF, SUPERDOC_URL } from "@/lib/practice";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: { absolute: "Детски лекар Пловдив - Д-р Златомира Манолова-Пенева | Педиатър" },
    description: "Д-р Манолова-Пенева - педиатър в кв. Тракия, Пловдив. Прегледи за деца 0–18 г., грижа за новородени, профилактични прегледи. Работим с НЗОК. Обадете се: 088 555 7110.",
    alternates: { canonical: getSiteUrl() },
    openGraph: {
      title: "Детски лекар Пловдив - Д-р Манолова-Пенева",
      description: "Педиатър в Пловдив. Прегледи, новородени, профилактика, съвети за ваксини.",
      locale: "bg_BG",
      images: [{ url: "/og-default.jpg", width: 1448, height: 758, alt: "Д-р Манолова-Пенева - Детски лекар Пловдив" }],
    },
  };
}

function stripLeadingBullet(value: string) {
  return value.replace(/^[•\-\s]+/, "").trim();
}

const servicesLead = {
  bg: "От профилактични прегледи до специализирана диагностика и неонатална подкрепа.",
  en: "From preventive checkups to specialized diagnostics and newborn support.",
};

const credentialIcons = [Stethoscope, Award];

export default async function Home() {
  const { dict, lang } = await getDictionary();
  const { hero, trust, about, services, tests } = dict.home;

  return (
    <div>
      {/* Hero: copy on a solid panel next to the photo, not over it, so the
          text contrast does not depend on what the picture shows. */}
      <section className="home-hero" data-track-location="hero">
        <div className="container home-hero__grid">
          <div className="home-hero__copy">
            <h1 className="home-hero__title">{hero.title}</h1>
            <p className="home-hero__lead">{hero.subtitle}</p>
            <div className="home-hero__actions">
              <a href={PHONE_HREF} className="btn btn-cta btn-lg">
                <Phone size={20} aria-hidden="true" />
                {dict.practice.callWithNumber}
              </a>
              <Link href="/book" className="btn btn-cta-outline btn-lg">
                <CalendarCheck size={20} aria-hidden="true" />
                {dict.practice.bookLong}
              </Link>
            </div>
            <p className="home-hero__info">
              <Clock size={18} aria-hidden="true" />
              <span>
                {dict.practice.hoursShort}
                <span aria-hidden="true"> · </span>
                <span className="sr-only">. </span>
                {dict.practice.nzokShort}
              </span>
            </p>
          </div>
          <div className="home-hero__media">
            <Image
              src="/photo-waiting-room.jpg"
              alt={dict.home.heroImageAlt}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 560px"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>

        <div className="container">
          <ul className="home-hero__facts">
            <li>
              <a href={SUPERDOC_URL} target="_blank" rel="noopener" className="hero-fact hero-fact--link">
                <Star size={22} aria-hidden="true" className="hero-fact__icon hero-fact__icon--star" />
                <span>
                  <strong>
                    {trust.rating} {trust.fromReviews.replace("%s", trust.reviewsCount)}
                  </strong>
                  <span className="hero-fact__sub">({hero.cards.ratingSource})</span>
                  <span className="sr-only"> ({dict.practice.newTab})</span>
                </span>
              </a>
            </li>
            <li className="hero-fact">
              {/* Decorative: the text beside it already says НЗОК. */}
              <Image src="/nzok-logo.svg" alt="" width={25} height={28} className="hero-fact__icon nzok-logo" />
              <span>
                <strong>{hero.cards.nzok}</strong>
                <span className="hero-fact__sub">{hero.cards.nzokSub}</span>
              </span>
            </li>
            <li className="hero-fact">
              <MapPin size={22} aria-hidden="true" className="hero-fact__icon" />
              <span>
                <strong>{hero.cards.location}</strong>
                <span className="hero-fact__sub">{dict.footer.addressMain}</span>
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Rapid tests: what a parent with a coughing, feverish child needs to
          know first, so it sits right under the hero. */}
      <section className="site-section tests-section" aria-labelledby="tests-title" data-track-location="tests">
        <div className="container">
          <div className="tests-panel">
            <div className="tests-panel__copy">
              <span className="page-intro__eyebrow">{tests.eyebrow}</span>
              <h2 id="tests-title" className="tests-panel__title">{tests.title}</h2>
              <p className="tests-panel__lead">{tests.lead}</p>
              <ul className="tests-list">
                {tests.items.map((item) => (
                  <li key={item.title} className="tests-list__item">
                    <TestTube size={22} aria-hidden="true" className="tests-list__icon" />
                    <span>
                      <strong>{item.title}</strong>
                      <span className="tests-list__text">{item.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="tests-panel__note">{tests.note}</p>
            </div>
            <div className="tests-panel__cta">
              <p>{tests.cta}</p>
              <a href={PHONE_HREF} className="btn btn-cta btn-lg">
                <Phone size={20} aria-hidden="true" />
                <span className="sr-only">{dict.practice.callLong}: </span>
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Client island: Superdoc reviews carousel, plus the scroll-reveal observer. */}
      <HomeClient dict={dict} lang={lang} />

      <section className="section-padding bg-soft site-section reveal" id="about" data-track-location="about">
        <div className="container about-grid">
          <div className="about-image">
            <Image
              src="/dr_manolova.jpg"
              alt={about.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              style={{ objectFit: "cover" }}
            />
          </div>

          <div className="surface-card surface-card--elevated about-copy">
            <span className="page-intro__eyebrow">{about.badge}</span>
            <h2 className="page-intro__title" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
              {about.name}
            </h2>
            <ul className="credential-list">
              {about.credentials.map((item, i) => {
                const Icon = credentialIcons[i] ?? Award;
                return (
                  <li key={item.title} className="credential">
                    <Icon size={20} aria-hidden="true" className="credential__icon" />
                    <span>
                      <strong>{item.title}</strong>
                      <span className="credential__text">{item.text}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
            <p>{about.bio1}</p>
            <p>{about.bio2}</p>
            <p>{about.bio3}</p>
            <p>{about.bio4}</p>

            <div className="qual-grid">
              <div className="qual-card">
                <h3 className="qual-card__title">{about.qualifications}</h3>
                <ul className="list-checked">
                  {about.qualList.map((item, i) => (
                    <li key={i}>{stripLeadingBullet(item)}</li>
                  ))}
                </ul>
              </div>
              <div className="qual-card">
                <h3 className="qual-card__title">{about.specialties}</h3>
                <ul className="list-checked">
                  {about.specList.map((item, i) => (
                    <li key={i}>{stripLeadingBullet(item)}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="btn-group">
              <Link href="/about" className="btn btn-outline">
                {about.bioBtn}
              </Link>
            </div>
          </div>
        </div>
        <div className="container">
          <CallBookPrompt dict={dict} location="about" />
        </div>
      </section>

      <section className="section-padding site-section" data-track-location="services">
        <div className="container stack-lg">
          <div className="page-intro page-intro--center reveal">
            <div className="page-intro__copy">
              <h2 className="page-intro__title">{services.title}</h2>
              <p className="page-intro__subtitle">{servicesLead[lang]}</p>
            </div>
          </div>

          <div className="card-grid">
            <article className="premium-card reveal delay-1">
              <div className="service-media">
                <Image
                  src="/photo-consulting-room.jpg"
                  alt={services.general.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="icon-badge">
                <HeartPulse size={18} />
              </div>
              <h3>{services.general.title}</h3>
              <p>{services.general.desc}</p>
              <Link href="/services" className="card-link service-card__link">
                {services.general.btn}
              </Link>
            </article>

            <article className="premium-card reveal delay-3">
              <div className="service-media">
                <Image
                  src="/photo-newborn-exam.jpg"
                  alt={services.newborn.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="icon-badge">
                <Baby size={18} />
              </div>
              <h3>{services.newborn.title}</h3>
              <p>{services.newborn.desc}</p>
              <Link href="/services#newborn" className="card-link service-card__link">
                {services.newborn.btn}
              </Link>
            </article>
          </div>

          <CallBookPrompt dict={dict} location="services" />
        </div>
      </section>

      {/* Prices & NHIF, the last block above the footer. The FAQPage
          JSON-LD is emitted here only; /book and /contact show the same
          accordion without markup (Google: mark up a repeated FAQ once). */}
      <section className="section-padding bg-soft site-section">
        <div className="container">
          <PracticeFaq dict={dict} lang={lang} withSchema />
        </div>
      </section>
    </div>
  );
}
