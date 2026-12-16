import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageIntro from "@/components/PageIntro";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { getSiteUrl } from "@/lib/site-url";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: { absolute: "Д-р Златомира Манолова-Пенева - педиатър в Пловдив" },
    description: "Д-р Златомира Манолова-Пенева - педиатър в Пловдив. Специалност по педиатрия (2023), началник на Второ педиатрично отделение в МБАЛ Пазарджик. Грижа за новородени и профилактични прегледи.",
    alternates: { canonical: `${getSiteUrl()}/about` },
    openGraph: {
      title: "Д-р Златомира Манолова-Пенева - Педиатър Пловдив",
      description: "Биография, квалификации и опит на д-р Манолова-Пенева, детски лекар в Пловдив.",
      locale: "bg_BG",
      images: [{ url: "/dr_manolova.jpg", width: 802, height: 1000, alt: "Д-р Златомира Манолова-Пенева - Педиатър Пловдив" }],
    },
  };
}

function stripLeadingBullet(value: string) {
  return value.replace(/^[•\-\s]+/, "").trim();
}

export default async function AboutPage() {
  const { dict, lang } = await getDictionary();

  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${getSiteUrl()}/about`,
    inLanguage: lang,
    mainEntity: { "@id": `${getSiteUrl()}/#doctor` },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: lang === "bg" ? "Начало" : "Home", item: getSiteUrl() },
      { "@type": "ListItem", position: 2, name: lang === "bg" ? "За д-р Манолова-Пенева" : "About Dr. Manolova-Peneva", item: `${getSiteUrl()}/about` },
    ],
  };


  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="page-shell page-shell--soft">
        <div className="container">
          <PageIntro
            eyebrow={dict.home.about.badge}
            title={dict.home.about.name}
            subtitle={dict.home.about.role}
          />

          <div className="about-grid" style={{ marginBottom: "4rem" }}>
            <div className="about-image">
              <Image
                src="/dr_manolova.jpg"
                alt={dict.home.about.imageAlt}
                fill
                style={{ objectFit: "cover" }}
              />
            </div>

            <div className="surface-card surface-card--elevated about-copy">
              <span className="page-intro__eyebrow">
                {lang === "bg" ? "БИОГРАФИЯ" : "BIOGRAPHY"}
              </span>
              <p>{dict.home.about.bio1}</p>
              <p>{dict.home.about.bio2}</p>
              <p>{dict.home.about.bio3}</p>
              <p>{dict.home.about.bio4}</p>

              <div className="qual-grid">
                <div className="qual-card">
                  <h2 style={{ fontSize: "1rem" }}>{dict.home.about.qualifications}</h2>
                  <ul className="list-checked">
                    {dict.home.about.qualList.map((item, i) => (
                      <li key={i}>{stripLeadingBullet(item)}</li>
                    ))}
                  </ul>
                </div>
                <div className="qual-card">
                  <h2 style={{ fontSize: "1rem" }}>{dict.home.about.specialties}</h2>
                  <ul className="list-checked">
                    {dict.home.about.specList.map((item, i) => (
                      <li key={i}>{stripLeadingBullet(item)}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="btn-group">
                <Link href="/book" className="btn btn-cta">
                  {dict.home.hero.bookBtn}
                </Link>
                <Link href="/contact" className="btn btn-outline">
                  {dict.header.nav.contact}
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
