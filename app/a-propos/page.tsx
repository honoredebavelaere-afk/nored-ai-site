import type { Metadata } from "next";
import AboutContent from "./AboutContent";

const jsonLdPerson = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.noredai.digital/#honore",
  name: "Honoré Debavelaere",
  jobTitle: "Fondateur",
  worksFor: { "@id": "https://www.noredai.digital/#organization" },
  url: "https://www.noredai.digital/a-propos",
  image: "https://www.noredai.digital/honore.jpg",
  description:
    "Fondateur de NORED AI, agence d'automatisation IA sur mesure pour les entreprises. Entrepreneur depuis 16 ans, spécialisé en automatisation de tâches répétitives.",
  sameAs: [
    "https://fr.linkedin.com/in/honor%C3%A9-debavelaere-bb14ba230",
  ],
};

export const metadata: Metadata = {
  title: "À propos — Honoré Debavelaere, fondateur de NORED AI",
  description:
    "Honoré Debavelaere, 19 ans, entrepreneur et fondateur de NORED AI. Automatisation IA sur mesure pour les entreprises qui veulent récupérer du temps.",
  keywords: [
    "Honoré Debavelaere",
    "fondateur nored AI",
    "automatisation IA entrepreneur",
    "nored AI à propos",
  ],
  alternates: { canonical: "https://www.noredai.digital/a-propos" },
  openGraph: {
    title: "Honoré Debavelaere — Fondateur de NORED AI",
    description:
      "Entrepreneur depuis 16 ans. Je conçois des automatisations IA qui font gagner du temps concret aux entreprises.",
    url: "https://www.noredai.digital/a-propos",
    images: [
      { url: "/honore.jpg", width: 800, height: 1067, alt: "Honoré Debavelaere" },
      { url: "/nored-ai-logo.png", width: 1080, height: 1080, alt: "nored AI" },
    ],
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
      />
      <AboutContent />
    </>
  );
}
