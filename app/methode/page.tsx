import type { Metadata } from "next";
import MethodeContent from "./MethodeContent";

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Combien de temps faut-il pour déployer une automatisation IA ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Le déploiement prend en moyenne 5 à 10 jours ouvrés, de l'audit initial jusqu'à la mise en production. Cela inclut la configuration sur mesure, les tests, et la formation de votre équipe.",
      },
    },
    {
      "@type": "Question",
      name: "Quels outils intégrez-vous ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Tous les outils qui disposent d'une API : CRM, messageries, outils de gestion, ERP, Google Workspace, Slack, Notion, et des centaines d'autres.",
      },
    },
    {
      "@type": "Question",
      name: "Mes données sont-elles sécurisées ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui. Nous travaillons avec des solutions conformes au RGPD, hébergées en Europe. Vos données ne transitent pas par des tiers non autorisés.",
      },
    },
    {
      "@type": "Question",
      name: "Est-ce que je peux voir une démonstration ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui. L'appel découverte de 15 minutes inclut une démonstration personnalisée basée sur vos process réels. Sans engagement.",
      },
    },
    {
      "@type": "Question",
      name: "Et si je veux arrêter ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Vos automatisations vous appartiennent. Si vous arrêtez, tout reste en place et continue de fonctionner.",
      },
    },
  ],
};

export const metadata: Metadata = {
  title: "Notre méthode — De l'audit au déploiement en 10 jours",
  description:
    "Découvrez comment NORED AI déploie vos automatisations IA en 4 étapes : audit gratuit de 15 min, conception sur mesure, déploiement en 5-10 jours, et suivi continu.",
  keywords: [
    "méthode automatisation IA",
    "déploiement automatisation",
    "audit IA gratuit",
    "automatisation sur mesure",
    "nored AI méthode",
    "process automatisation entreprise",
  ],
  alternates: { canonical: "https://www.noredai.digital/methode" },
  openGraph: {
    title: "Méthode NORED AI — Audit, conception, déploiement",
    description:
      "De l'audit gratuit au déploiement en 10 jours. Une méthode éprouvée pour automatiser vos tâches répétitives.",
    url: "https://www.noredai.digital/methode",
    images: [{ url: "/nored-ai-logo.png", width: 1080, height: 1080, alt: "nored AI Méthode" }],
  },
};

const jsonLdBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.noredai.digital" },
    { "@type": "ListItem", position: 2, name: "Méthode", item: "https://www.noredai.digital/methode" },
  ],
};

export default function MethodePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <MethodeContent />
    </>
  );
}
