import type { Metadata } from "next";
import ServicesList from "@/components/services/ServicesList";
import BeforeAfter from "@/components/ui/BeforeAfter";
import Pricing from "@/components/services/Pricing";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

const jsonLdServices = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Solutions nored AI — Automatisation commerciale",
  description: "Les 3 automatisations IA de nored pour équipes commerciales PME B2B",
  provider: { "@id": "https://www.noredai.digital/#organization" },
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "Service",
        name: "Brouillons Email IA",
        description: "Brouillons de réponse contextualisés générés par l'IA pour chaque email entrant. Basé sur l'historique CRM et la base de connaissances.",
        provider: { "@id": "https://www.noredai.digital/#organization" },
        url: "https://www.noredai.digital/services#brouillons",
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "Service",
        name: "Call-to-CRM",
        description: "Transcription et analyse de chaque appel commercial. CRM auto-rempli avec fiche structurée, email de follow-up personnalisé envoyé automatiquement.",
        provider: { "@id": "https://www.noredai.digital/#organization" },
        url: "https://www.noredai.digital/services#call-to-crm",
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "Service",
        name: "Devis & Propositions Auto",
        description: "PDF professionnel généré en 2 minutes depuis un formulaire. Pré-rempli depuis le CRM, signature électronique intégrée.",
        provider: { "@id": "https://www.noredai.digital/#organization" },
        url: "https://www.noredai.digital/services#devis",
      },
    },
  ],
};

export const metadata: Metadata = {
  title: "Solutions d'automatisation IA pour commerciaux — nored",
  description:
    "nored AI automatise le travail administratif de vos commerciaux : brouillons email IA, CRM rempli automatiquement après chaque appel, devis et propositions en 2 minutes.",
  keywords: [
    "nored",
    "nored AI services",
    "automatisation CRM PME",
    "CRM auto-rempli",
    "emails automatiques commerciaux",
    "devis automatique PME",
    "automatisation commerciale n8n",
    "IA pour commerciaux",
    "gain de temps commercial",
    "automatisation suivi client",
  ],
  alternates: { canonical: "https://www.noredai.digital/services" },
  openGraph: {
    images: [{ url: "/nored-ai-logo.png", width: 1080, height: 1080, alt: "nored AI — Solutions automatisation" }],
  },
};

const jsonLdBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.noredai.digital" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://www.noredai.digital/services" },
  ],
};

export default function ServicesPage() {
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
      <Section>
        <div className="mb-16">
          <p className="text-text-tertiary text-sm mb-4">Solutions nored AI</p>
          <h1 className="text-4xl md:text-5xl heading-display max-w-lg">
            Trois automatisations pour vos equipes commerciales.
          </h1>
          <p className="mt-4 text-text-secondary text-lg max-w-xl">
            Integration a vos outils existants. Pas de changement d&apos;habitude.
          </p>
        </div>
        <ServicesList />
      </Section>

      <BeforeAfter />

      <Pricing />

      <section className="bg-bg-dark text-white py-28 md:py-36 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl heading-display">
            Envie de voir ca en action ?
          </h2>
          <p className="mt-4 text-white/60 text-lg">
            30 minutes pour voir comment ca marche sur vos process.
          </p>
          <div className="mt-8">
            <Button href="/#book" variant="primary-inverse">
              Planifier un appel decouverte <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
