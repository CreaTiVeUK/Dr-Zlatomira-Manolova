import type { Metadata } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import { cookies, headers } from "next/headers";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-main",
  display: "swap",
});

const SITE_URL = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Детски лекар Пловдив - Д-р Манолова-Пенева | Педиатър",
    template: "%s | Д-р Манолова-Пенева",
  },
  description: "Частен педиатър в Пловдив. Д-р Златомира Манолова-Пенева - специалист педиатрия, грижа за новородени, профилактични прегледи. Кабинет в кв. Тракия. Запазете час онлайн.",
  keywords: [
    "педиатър Пловдив", "детски лекар Пловдив", "д-р Манолова-Пенева", "д-р Манолова", "частен педиатър",
    "грижа за новородени Пловдив", "детски специалист Пловдив",
    "pediatrician Plovdiv", "pediatric specialist Bulgaria",
  ],
  openGraph: {
    title: "Детски лекар Пловдив - Д-р Златомира Манолова-Пенева",
    description: "Частен педиатър в Пловдив. Спешна и обща педиатрия, грижа за новородени, профилактични прегледи. Запазете час онлайн.",
    siteName: "Педиатрия Манолова-Пенева",
    images: [{ url: "/og-default.jpg", width: 1448, height: 758, alt: "Д-р Манолова-Пенева - Педиатър Пловдив" }],
    locale: "bg_BG",
    type: "website",
    url: SITE_URL,
  },
  robots: { index: true, follow: true },
};

// ─── Structured data ──────────────────────────────────────────────────────────
// One graph for the whole site: the clinic and the doctor, linked by stable
// @id values that other pages reference instead of re-declaring the entities.
// Everything here must match what the pages visibly say. No aggregateRating:
// Google disregards LocalBusiness ratings the business publishes about itself,
// and the old fallback fabricated "5.0 / 14" whenever the database was down.

const PRACTICE_ID = `${SITE_URL}/#practice`;
// hasMap/sameAs point at the Maps listing itself, which is how Google ties
// the site's entity to the Business Profile it ranks in local results.
const DOCTOR_ID = `${SITE_URL}/#doctor`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalClinic",
      "@id": PRACTICE_ID,
      // Identical to the Google Business Profile name — Google cross-checks them.
      "name": "АИПСМП по Педиатрия „Д-р Златомира Манолова-Пенева“",
      "alternateName": [
        "АИПСМП „Д-р Златомира Манолова-Пенева“",
        "Manolova-Peneva Pediatrics", "Педиатрия Манолова-Пенева",
        // Short forms patients actually search for and older references use.
        "Manolova Pediatrics", "Педиатрия Манолова", "Д-р Златомира Манолова",
      ],
      "url": SITE_URL,
      "logo": `${SITE_URL}/logo.jpg`,
      "image": [`${SITE_URL}/og-default.jpg`, `${SITE_URL}/photo-entrance.jpg`, `${SITE_URL}/photo-consulting-room.jpg`],
      "description": "Педиатър в Пловдив, ж.к. Тракия - частна педиатрична практика. Специализирана помощ за деца от 0 до 18 години - обща и спешна педиатрия, грижа за новородени, профилактични прегледи.",
      "telephone": "+359885557110",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "ж.к. Тракия, бл. 52, вх. В",
        "addressLocality": "Пловдив",
        "addressRegion": "Пловдивска област",
        "postalCode": "4000",
        "addressCountry": "BG",
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 42.136959,
        "longitude": 24.790681,
      },
      "areaServed": [
        { "@type": "City", "name": "Пловдив" },
        { "@type": "AdministrativeArea", "name": "Пловдивска област" },
      ],
      "medicalSpecialty": "Pediatric",
      "isAcceptingNewPatients": true,
      // Must stay identical to CLINIC_SCHEDULE (clinic-hours.ts) and the footer.
      "openingHoursSpecification": [
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Tuesday", "opens": "14:00", "closes": "18:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Thursday", "opens": "09:00", "closes": "18:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "09:00", "closes": "14:00" },
      ],
      // /book is the public booking page: call, or book on Superdoc.
      "potentialAction": {
        "@type": "ReserveAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": `${SITE_URL}/book`,
          "inLanguage": "bg",
          "actionPlatform": ["https://schema.org/DesktopWebPlatform", "https://schema.org/MobileWebPlatform"],
        },
        "result": { "@type": "Reservation", "name": "Преглед при педиатър" },
      },
      "hasMap": GOOGLE_BUSINESS_PROFILE_URL,
      "sameAs": [GOOGLE_BUSINESS_PROFILE_URL, "https://superdoc.bg/lekar/zlatomira-manolova"],
      "employee": { "@id": DOCTOR_ID },
    },
    {
      "@type": "Physician",
      "@id": DOCTOR_ID,
      "name": "Д-р Златомира Манолова-Пенева",
      "givenName": "Златомира",
      "familyName": "Манолова-Пенева",
      "honorificPrefix": "Д-р",
      "image": `${SITE_URL}/dr_manolova.jpg`,
      "jobTitle": "Педиатър; началник на Второ педиатрично отделение, МБАЛ Пазарджик",
      "description": "Специалист педиатрия, завършила МУ Пловдив (2018), специалност (2023). Началник отделение от 2025 г. Носител на отличие „Ти си нашето бъдеще“ от БЛС.",
      "medicalSpecialty": "https://schema.org/Pediatric",
      "knowsAbout": ["Педиатрия", "Грижа за новородени", "Спешна педиатрия", "Профилактични прегледи"],
      "worksFor": { "@id": PRACTICE_ID },
      "hospitalAffiliation": {
        "@type": "Hospital",
        "name": "МБАЛ Пазарджик",
        "url": "https://mbal-pz.com",
        "address": { "@type": "PostalAddress", "addressLocality": "Пазарджик", "addressCountry": "BG" },
      },
      "url": `${SITE_URL}/about`,
      "alumniOf": {
        "@type": "EducationalOrganization",
        "name": "Медицински университет – Пловдив",
      },
      "award": "Ти си нашето бъдеще - Български лекарски съюз (2023)",
      "memberOf": [
        { "@type": "Organization", "name": "Българска педиатрична асоциация" },
        { "@type": "Organization", "name": "Български лекарски съюз" },
      ],
      "sameAs": [
        "https://superdoc.bg/lekar/zlatomira-manolova",
        "https://pediatria-bg.eu/д-р-златомира-манолова-пенева-педиа/",
        "https://www.facebook.com/profile.php?id=61594084558459",
      ],
    },
  ],
};

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import ConsentedAnalytics from "@/components/ConsentedAnalytics";
import GoogleConsentDefaults from "@/components/GoogleConsentDefaults";
import GoogleTag from "@/components/GoogleTag";
import ClickCounter from "@/components/ClickCounter";
import FloatingActions from "@/components/FloatingActions";
import ClosureNotice from "@/components/ClosureNotice";
import { getSession } from "@/lib/auth";
import { Providers } from "@/components/Providers";
import { getSiteUrl } from "@/lib/site-url";
import { GOOGLE_BUSINESS_PROFILE_URL } from "@/lib/google-business";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [session, cookieStore, headerStore] = await Promise.all([getSession(), cookies(), headers()]);
  // Per-request CSP nonce from proxy.ts; Next applies it to its own scripts, ours need it passed.
  const nonce = headerStore.get("x-nonce") ?? undefined;
  const user = session?.user || null;
  const lang = cookieStore.get("language")?.value === "en" ? "en" : "bg";

  return (
    // next-themes sets the theme class on <html> before React hydrates.
    <html suppressHydrationWarning lang={lang} className={`${montserrat.variable} ${openSans.variable}`}>
      <head>
        {/* Consent Mode defaults must precede everything else that could load a tag. */}
        <GoogleConsentDefaults nonce={nonce} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <Providers initialLanguage={lang} nonce={nonce}>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <Header user={user} />
          <main id="main-content" className="site-main">
            <ClosureNotice lang={lang} />
            {children}
          </main>
          <Footer />
          <FloatingActions />
          <CookieConsent />
          <ConsentedAnalytics />
          <GoogleTag />
          <ClickCounter />
        </Providers>
      </body>
    </html>
  );
}
