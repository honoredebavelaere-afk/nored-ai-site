import type { Metadata } from "next";
import SolutionsContent from "./SolutionsContent";

const jsonLdServices = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Solutions NORED AI — Automatisation IA sur mesure",
  description:
    "5 solutions d'automatisation IA pour entreprises : données, documents, communication, veille et qualification de leads.",
  provider: { "@id": "https://www.noredai.digital/#organization" },
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "Service",
        name: "CRM rempli après chaque appel",
        description:
          "Remplissage automatique de vos outils métier après chaque interaction : appel, email, formulaire.",
        provider: { "@id": "https://www.noredai.digital/#organization" },
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "Service",
        name: "Devis et propositions en 2 minutes",
        description:
          "Devis, propositions commerciales et rapports générés automatiquement en 2 minutes à partir de vos données.",
        provider: { "@id": "https://www.noredai.digital/#organization" },
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "Service",
        name: "Emails de suivi envoyés sans y penser",
        description:
          "Emails de suivi, relances et comptes-rendus rédigés par l'IA, personnalisés et prêts à envoyer.",
        provider: { "@id": "https://www.noredai.digital/#organization" },
      },
    },
    {
      "@type": "ListItem",
      position: 4,
      item: {
        "@type": "Service",
        name: "Votre marché résumé chaque matin",
        description:
          "Surveillance automatisée de votre marché, vos concurrents et vos prospects avec résumé IA quotidien.",
        provider: { "@id": "https://www.noredai.digital/#organization" },
      },
    },
    {
      "@type": "ListItem",
      position: 5,
      item: {
        "@type": "Service",
        name: "Leads triés et scorés avant le premier contact",
        description:
          "Scoring, enrichissement et tri automatique de vos leads entrants avant le premier contact.",
        provider: { "@id": "https://www.noredai.digital/#organization" },
      },
    },
  ],
};

export const metadata: Metadata = {
  title: "Solutions d'automatisation IA sur mesure",
  description:
    "Découvrez nos 5 solutions d'automatisation IA : données, documents, emails, veille et qualification de leads. Déployées en 5 à 10 jours sur vos outils existants.",
  keywords: [
    "automatisation IA entreprise",
    "automatisation données",
    "génération documents IA",
    "emails automatiques IA",
    "veille automatisée",
    "qualification leads IA",
    "automatisation PME",
    "nored AI solutions",
  ],
  alternates: { canonical: "https://www.noredai.digital/solutions" },
  openGraph: {
    title: "Solutions d'automatisation IA — nored AI",
    description:
      "5 solutions IA sur mesure pour automatiser vos tâches répétitives. Déployées en une semaine.",
    url: "https://www.noredai.digital/solutions",
    images: [{ url: "/nored-ai-logo.png", width: 1080, height: 1080, alt: "nored AI Solutions" }],
  },
};

const jsonLdBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.noredai.digital" },
    { "@type": "ListItem", position: 2, name: "Solutions", item: "https://www.noredai.digital/solutions" },
  ],
};

export default function SolutionsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdServices) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <SolutionsContent />
    </>
  );
}
