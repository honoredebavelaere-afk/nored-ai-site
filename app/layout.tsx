import type { Metadata } from "next";
import localFont from "next/font/local";
import { Barlow_Condensed, Playfair_Display, Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  variable: "--font-barlow",
  weight: ["700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["italic"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.noredai.digital"),
  title: {
    default: "nored AI — Libérez 2h par jour grâce à l'IA",
    template: "%s | nored AI",
  },
  description:
    "Automatisez vos tâches répétitives avec l'IA. Vos équipes récupèrent 2 heures par jour. Solutions sur mesure, déployées en une semaine.",
  keywords: [
    "nored",
    "nored AI",
    "nored IA",
    "noredai",
    "Honoré Debavelaere",
    "automatisation IA",
    "automatisation entreprise",
    "IA pour PME",
    "gain de temps IA",
    "automatisation tâches répétitives",
    "IA sur mesure",
    "automatisation processus",
    "IA entreprise France",
    "automatisation courtier assurance",
    "automatisation indépendants",
    "agence automatisation IA France",
    "automatisation PME France",
  ],
  applicationName: "nored AI",
  authors: [{ name: "Honoré Debavelaere", url: "https://www.noredai.digital" }],
  creator: "nored AI",
  publisher: "nored AI",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/nored-ai-logo.png", sizes: "any" },
    ],
    apple: "/nored-ai-logo.png",
    shortcut: "/nored-ai-logo.png",
  },
  openGraph: {
    title: "nored AI — Libérez 2h par jour grâce à l'IA",
    description:
      "Automatisez vos tâches répétitives avec l'IA. Solutions sur mesure pour les entreprises qui veulent gagner du temps.",
    url: "https://www.noredai.digital",
    siteName: "nored AI",
    type: "website",
    locale: "fr_FR",
    images: [
      {
        url: "/nored-ai-logo.png",
        width: 1080,
        height: 1080,
        alt: "nored AI — Automatisation IA sur mesure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "nored AI — Libérez 2h par jour grâce à l'IA",
    description:
      "Automatisez vos tâches répétitives. Vos équipes récupèrent 2h par jour grâce à l'IA.",
    site: "@noredai",
    creator: "@noredai",
    images: ["/nored-ai-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: "https://www.noredai.digital",
  },
};

const jsonLdOrganization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.noredai.digital/#organization",
  name: "nored AI",
  alternateName: ["NORED", "NORED AI", "Nored", "Noredai", "nored", "noredai", "nored IA", "Nored AI"],
  legalName: "nored AI",
  url: "https://www.noredai.digital",
  logo: {
    "@type": "ImageObject",
    "@id": "https://www.noredai.digital/#logo",
    url: "https://www.noredai.digital/nored-ai-logo.png",
    width: 1080,
    height: 1080,
    caption: "nored AI",
  },
  image: { "@id": "https://www.noredai.digital/#logo" },
  description:
    "nored AI est une agence française d'automatisation par intelligence artificielle pour PME, fondée en 2025 par Honoré Debavelaere. L'agence libère 2 heures par jour aux dirigeants en automatisant les tâches répétitives sans changer leurs outils.",
  slogan: "Libérez 2h par jour grâce à l'IA",
  foundingDate: "2025",
  founder: { "@id": "https://www.noredai.digital/#founder" },
  employee: { "@id": "https://www.noredai.digital/#founder" },
  numberOfEmployees: { "@type": "QuantitativeValue", "value": 1 },
  knowsAbout: [
    "Automatisation par intelligence artificielle",
    "Productivité des PME",
    "Automatisation des tâches commerciales",
    "Génération automatique de devis",
    "Relances clients automatisées",
    "Saisie CRM automatisée",
    "Onboarding client",
    "Courtage en assurance",
    "Cabinets comptables",
    "Services B2B",
  ],
  areaServed: { "@type": "Country", "name": "France" },
  address: {
    "@type": "PostalAddress",
    addressCountry: "FR",
  },
  contactPoint: {
    "@type": "ContactPoint",
    email: "honore@noredai.digital",
    contactType: "customer support",
    availableLanguage: ["French", "English"],
    areaServed: "FR",
  },
  sameAs: [
    "https://fr.linkedin.com/in/honor%C3%A9-debavelaere-bb14ba230",
  ],
  brand: {
    "@type": "Brand",
    name: "nored AI",
    logo: "https://www.noredai.digital/nored-ai-logo.png",
  },
  mainEntityOfPage: "https://www.noredai.digital/a-propos",
};

const jsonLdPerson = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.noredai.digital/#founder",
  name: "Honoré Debavelaere",
  givenName: "Honoré",
  familyName: "Debavelaere",
  url: "https://www.noredai.digital/a-propos",
  image: "https://www.noredai.digital/nored-ai-logo.png",
  jobTitle: "Fondateur",
  worksFor: { "@id": "https://www.noredai.digital/#organization" },
  founderOf: { "@id": "https://www.noredai.digital/#organization" },
  nationality: "French",
  knowsAbout: [
    "Automatisation par intelligence artificielle",
    "Productivité des PME",
    "Entrepreneuriat",
    "Vente B2B",
  ],
  knowsLanguage: ["French", "English"],
  sameAs: [
    "https://fr.linkedin.com/in/honor%C3%A9-debavelaere-bb14ba230",
  ],
};

const jsonLdWebSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.noredai.digital/#website",
  name: "nored AI",
  alternateName: ["NORED", "NORED AI", "Noredai", "nored"],
  url: "https://www.noredai.digital",
  publisher: { "@id": "https://www.noredai.digital/#organization" },
  inLanguage: "fr-FR",
  copyrightHolder: { "@id": "https://www.noredai.digital/#organization" },
  copyrightYear: 2026,
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" style={{ colorScheme: "dark" }}>
      <head>
        <meta name="theme-color" content="#08091A" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
      </head>
      <body
        className={`${barlow.variable} ${playfair.variable} ${inter.variable} ${geistMono.variable} grain font-body antialiased`}
        style={{ background: "#08091A", color: "#B8BFD8" }}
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
