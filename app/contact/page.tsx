import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact — Réservez votre appel découverte gratuit",
  description:
    "Réservez un appel découverte gratuit de 15 minutes avec NORED AI. On identifie vos tâches automatisables et on calcule le temps récupérable. Sans engagement.",
  keywords: [
    "contact nored AI",
    "appel découverte automatisation",
    "audit IA gratuit",
    "rendez-vous automatisation",
    "nored AI contact",
  ],
  alternates: { canonical: "https://www.noredai.digital/contact" },
  openGraph: {
    title: "Réservez votre audit gratuit — nored AI",
    description:
      "15 minutes pour identifier vos tâches automatisables. Gratuit et sans engagement.",
    url: "https://www.noredai.digital/contact",
    images: [{ url: "/nored-ai-logo.png", width: 1080, height: 1080, alt: "nored AI Contact" }],
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
