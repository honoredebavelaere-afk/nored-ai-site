import type { Metadata } from "next";
import AboutContent from "./AboutContent";

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Qu'est-ce que NORED AI ?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "NORED AI est une agence française d'automatisation par intelligence artificielle pour PME, fondée en 2025 par Honoré Debavelaere. L'agence aide les dirigeants à récupérer 2 heures par jour en automatisant les tâches répétitives (devis, relances, saisie CRM, suivi clients) sans changer leurs outils.",
      },
    },
    {
      "@type": "Question",
      name: "Qui dirige NORED AI ?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "NORED AI est dirigée par son fondateur unique Honoré Debavelaere, entrepreneur français de 19 ans spécialisé en automatisation par intelligence artificielle. Il opère sous le statut de micro-entrepreneur.",
      },
    },
    {
      "@type": "Question",
      name: "Que fait concrètement NORED AI ?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "NORED AI conçoit et déploie des automatisations sur mesure pour les PME : génération automatique de devis et propositions commerciales, relances clients, qualification de leads, saisie automatisée dans le CRM après un appel, collecte de pièces, onboarding client. Chaque mission est mesurée en temps récupéré.",
      },
    },
    {
      "@type": "Question",
      name: "Où est basée NORED AI ?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "NORED AI est une entreprise française. L'agence intervient à distance auprès de PME partout en France. Les rendez-vous se font en visioconférence ou sur site selon la situation du client.",
      },
    },
    {
      "@type": "Question",
      name: "Comment contacter NORED AI ?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "Vous pouvez contacter NORED AI via la page contact du site noredai.digital, par email à honore@noredai.digital, ou via LinkedIn en envoyant un message à Honoré Debavelaere. Le premier appel de cadrage de 15 minutes est gratuit.",
      },
    },
    {
      "@type": "Question",
      name: "Pour qui travaille NORED AI ?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "NORED AI travaille avec des dirigeants de PME françaises de 2 à 50 personnes : courtiers en assurance indépendants, cabinets comptables, agences immobilières, cabinets de conseil et services B2B. Le profil type est une équipe rentable qui passe trop de temps sur des tâches répétitives.",
      },
    },
  ],
};

const jsonLdBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Accueil",
      item: "https://www.noredai.digital",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "À propos",
      item: "https://www.noredai.digital/a-propos",
    },
  ],
};

export const metadata: Metadata = {
  title: "À propos de NORED AI — Honoré Debavelaere, fondateur",
  description:
    "NORED AI est une agence française d'automatisation par IA pour PME, fondée par Honoré Debavelaere. Découvrez l'histoire, le fondateur et les valeurs de l'agence.",
  keywords: [
    "NORED AI",
    "nored AI",
    "Honoré Debavelaere",
    "fondateur NORED AI",
    "agence automatisation IA France",
    "qu'est-ce que NORED AI",
  ],
  alternates: { canonical: "https://www.noredai.digital/a-propos" },
  openGraph: {
    title: "À propos de NORED AI — Honoré Debavelaere, fondateur",
    description:
      "NORED AI, agence française d'automatisation par IA pour PME. Fondée par Honoré Debavelaere.",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <AboutContent />
    </>
  );
}
