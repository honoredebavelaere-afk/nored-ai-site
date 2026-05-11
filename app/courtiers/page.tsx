import type { Metadata } from "next";
import CourtiersContent from "./CourtiersContent";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Automatisation IA pour courtiers en assurance",
  description:
    "Automatisation des devis, relances clients et mise à jour dossiers pour courtiers en assurance indépendants. Déployé en 5 à 10 jours.",
  provider: {
    "@type": "Organization",
    "@id": "https://www.noredai.digital/#organization",
    name: "NORED AI",
  },
  areaServed: "FR",
  serviceType: "Automatisation IA",
  audience: {
    "@type": "Audience",
    audienceType: "Courtiers en assurance indépendants",
  },
  offers: {
    "@type": "Offer",
    price: "900",
    priceCurrency: "EUR",
    description: "Projet d'automatisation sur mesure à partir de 900€",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Automatisations pour courtiers",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Génération de devis automatique",
          description: "Formulaire client → PDF personnalisé → email envoyé en 2 minutes au lieu de 35",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Relances prospects automatisées",
          description: "Séquence de relance automatique après envoi de devis avec personnalisation IA",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mise à jour dossiers automatique",
          description: "Transcription d'appels et mise à jour CRM automatique après chaque interaction",
        },
      },
    ],
  },
};

export const metadata: Metadata = {
  title: "Automatisation IA pour courtiers en assurance — NORED AI",
  description:
    "Devis en 2 minutes, relances automatiques, dossiers mis à jour sans saisie. Récupérez 8h/semaine sur vos tâches administratives. Déployé en 5-10 jours, garanti résultat.",
  keywords: [
    "automatisation courtier assurance",
    "devis automatique courtier",
    "automatisation cabinet courtage",
    "IA courtier indépendant",
    "gain de temps courtage",
    "automatisation relances assurance",
    "CRM courtier automatique",
    "nored AI courtier",
    "automatisation courtage assurance",
    "logiciel courtier assurance",
  ],
  alternates: { canonical: "https://www.noredai.digital/courtiers" },
  openGraph: {
    title: "Courtiers en assurance : récupérez 8h/semaine grâce à l'automatisation IA",
    description:
      "Devis, relances, dossiers — on automatise les tâches qui vous prennent des heures. Déployé en 5-10 jours.",
    url: "https://www.noredai.digital/courtiers",
    images: [{ url: "/nored-ai-logo.png", width: 1080, height: 1080, alt: "NORED AI pour courtiers" }],
  },
};

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Je n'utilise pas de CRM, ça marche quand même ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui. On s'adapte à vos outils actuels — même si c'est un tableur Excel ou Google Sheets. L'automatisation se connecte à ce que vous utilisez déjà, sans migration.",
      },
    },
    {
      "@type": "Question",
      name: "Comment fonctionne la génération de devis automatique ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Votre prospect remplit un formulaire en ligne. Les données sont récupérées, formatées dans un PDF à votre image, et envoyées par email automatiquement. Vous recevez une copie pour vérification.",
      },
    },
    {
      "@type": "Question",
      name: "Mes données clients sont-elles sécurisées ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui. Les solutions sont conformes au RGPD et hébergées en Europe. Vos données de clients et de prospects ne transitent pas par des services tiers non autorisés.",
      },
    },
    {
      "@type": "Question",
      name: "Combien de temps dure le déploiement ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Entre 5 et 10 jours ouvrés, de l'audit initial à la mise en production. Cela inclut la configuration, les tests en conditions réelles, et votre formation.",
      },
    },
    {
      "@type": "Question",
      name: "Et si je veux arrêter après le déploiement ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Vos automatisations vous appartiennent. Si vous arrêtez le suivi, tout reste en place et continue de fonctionner. Il n'y a pas d'abonnement obligatoire.",
      },
    },
    {
      "@type": "Question",
      name: "Je ne suis pas à l'aise avec la technologie.",
      acceptedAnswer: {
        "@type": "Answer",
        text: "C'est exactement pour ça qu'on existe. Vous n'avez rien à installer ni à configurer. On s'occupe de tout.",
      },
    },
  ],
};

const jsonLdBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.noredai.digital" },
    { "@type": "ListItem", position: 2, name: "Courtiers", item: "https://www.noredai.digital/courtiers" },
  ],
};

export default function CourtiersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <CourtiersContent />
    </>
  );
}
