import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["italic"],
  weight: ["400", "600"],
  display: "swap",
});

const SITE_URL = "https://www.noredai.digital";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Honoré Debavelaere · Automatisation IA pour courtiers en assurance et en prêt",
    template: "%s · Honoré Debavelaere",
  },
  description:
    "J'automatise les tâches répétitives des courtiers en assurance et en prêt : collecte de pièces, relances, suivi dossiers, emails. Déployé en 5 à 10 jours sur vos outils existants.",
  keywords: [
    "Honoré Debavelaere",
    "NORED AI",
    "automatisation courtier assurance",
    "automatisation courtier prêt",
    "automatisation courtier crédit",
    "freelance automatisation IA",
    "IA courtier assurance",
    "automatisation CRM courtier",
    "collecte de pièces automatisée",
    "relances automatiques courtier",
    "comparateur garanties automatisé",
    "automatisation tâches répétitives",
    "gain de temps IA",
  ],
  applicationName: "Honoré Debavelaere",
  authors: [{ name: "Honoré Debavelaere", url: SITE_URL }],
  creator: "Honoré Debavelaere",
  publisher: "Honoré Debavelaere",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
  },
  openGraph: {
    title:
      "Honoré Debavelaere · Automatisation IA pour courtiers en assurance et en prêt",
    description:
      "J'automatise les tâches répétitives des courtiers : collecte de pièces, relances, suivi dossiers, emails. Déployé en 5 à 10 jours sur vos outils.",
    url: SITE_URL,
    siteName: "Honoré Debavelaere",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Honoré Debavelaere · Automatisation IA pour courtiers en assurance et en prêt",
    description:
      "J'automatise les tâches répétitives des courtiers. Déployé en 5 à 10 jours sur vos outils existants.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

const jsonLdPerson = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Honoré Debavelaere",
  givenName: "Honoré",
  familyName: "Debavelaere",
  url: SITE_URL,
  image: `${SITE_URL}/honore.jpg`,
  jobTitle: "Automatisation IA pour courtiers en assurance et en prêt",
  nationality: "French",
  email: "honore@noredai.digital",
  telephone: "+33695062099",
  knowsAbout: [
    "Automatisation par intelligence artificielle",
    "Courtage en assurance",
    "Courtage en prêt",
    "Automatisation des relances et de la collecte de pièces",
    "CRM automatisé",
  ],
  sameAs: ["https://fr.linkedin.com/in/honor%C3%A9-debavelaere-bb14ba230"],
  worksFor: { "@id": `${SITE_URL}/#business` },
};

const jsonLdBusiness = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: "Honoré Debavelaere",
  alternateName: "NORED AI",
  url: SITE_URL,
  image: `${SITE_URL}/honore.jpg`,
  description:
    "Honoré Debavelaere automatise les tâches répétitives des courtiers en assurance et en prêt : collecte de pièces, relances, suivi dossiers, emails. Déploiement en 5 à 10 jours sur les outils existants.",
  founder: { "@id": `${SITE_URL}/#person` },
  provider: { "@id": `${SITE_URL}/#person` },
  email: "honore@noredai.digital",
  telephone: "+33695062099",
  areaServed: { "@type": "Country", name: "France" },
  serviceType: "Automatisation par intelligence artificielle",
  knowsAbout: [
    "Automatisation par intelligence artificielle",
    "Courtage en assurance",
    "Courtage en prêt",
    "Productivité des courtiers",
  ],
  sameAs: ["https://fr.linkedin.com/in/honor%C3%A9-debavelaere-bb14ba230"],
};

const jsonLdWebSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Honoré Debavelaere",
  alternateName: "NORED AI",
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#person` },
  inLanguage: "fr-FR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" style={{ colorScheme: "light" }}>
      <head>
        <meta name="theme-color" content="#FFFFFF" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBusiness) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased`}
      >
        <a href="#main-content" className="skip-link">
          Aller au contenu principal
        </a>
        <Navbar />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
