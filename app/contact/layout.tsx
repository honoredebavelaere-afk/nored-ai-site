import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacter nored — Audit gratuit automatisation IA en 30 min",
  description:
    "Réservez votre audit gratuit avec nored AI en 30 minutes via Google Meet. On identifie ensemble les tâches automatisables dans votre process commercial. Sans engagement.",
  keywords: [
    "nored contact",
    "nored AI audit gratuit",
    "audit automatisation commerciale gratuit",
    "contacter nored",
    "réserver appel automatisation IA",
    "automatisation PME B2B devis",
  ],
  alternates: { canonical: "https://www.noredai.digital/contact" },
  openGraph: {
    images: [{ url: "/nored-ai-logo.png", width: 1080, height: 1080, alt: "nored AI — Contact" }],
  },
};

const jsonLdBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.noredai.digital" },
    { "@type": "ListItem", position: 2, name: "Contact", item: "https://www.noredai.digital/contact" },
  ],
};

const jsonLdContactPage = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: "https://www.noredai.digital/contact",
  name: "Contacter NORED AI",
  description: "Réservez un appel gratuit de 15 minutes avec Honoré Debavelaere, fondateur de NORED AI.",
  mainEntity: { "@id": "https://www.noredai.digital/#organization" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdContactPage) }}
      />
      {children}
    </>
  );
}
