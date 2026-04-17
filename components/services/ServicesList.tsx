"use client";

import { Database, Mail, FileText } from "lucide-react";
import ServiceCard from "./ServiceCard";

const services = [
  {
    id: "brouillons",
    icon: Mail,
    title: "Brouillons Email IA",
    description:
      "Chaque email entrant génère un brouillon de réponse contextualisé. L'IA s'appuie sur l'historique CRM et la base de connaissances pour rédiger une réponse pertinente. Le commercial relit et envoie.",
    before:
      "10 minutes de rédaction par réponse. Le commercial recherche le contexte, relit l'historique, formule sa réponse.",
    after:
      "Brouillon prêt instantanément. Contextualisé depuis le CRM. Le commercial ajuste et envoie en 2 minutes.",
    timeSaved: "8 min gagnées par email",
  },
  {
    id: "devis",
    icon: FileText,
    title: "Devis & Propositions Auto",
    description:
      "3 lignes dans un formulaire et un PDF professionnel sort en 2 minutes. Informations client pré-remplies depuis le CRM, votre charte graphique, vos conditions. Signature électronique incluse.",
    before:
      "30 minutes dans Excel ou Word. Copier-coller les infos client, mise en forme, export PDF, envoi manuel.",
    after:
      "Formulaire rapide → PDF professionnel en 2 minutes. Pré-rempli, envoyé automatiquement avec signature électronique.",
    timeSaved: "25 min gagnées par devis",
  },
  {
    id: "call-to-crm",
    icon: Database,
    title: "Call-to-CRM",
    description:
      "Chaque appel est transcrit et analysé par l'IA. Le CRM se remplit automatiquement avec une fiche structurée : enjeux business, budget, décideur, score de qualification, prochaines actions. L'email de follow-up part dans la foulée.",
    before:
      "25 minutes de saisie manuelle après chaque appel. Informations incomplètes, follow-ups en retard, pipeline flou.",
    after:
      "Fiche CRM complète en 2 minutes. Email de suivi personnalisé envoyé automatiquement. Pipeline à jour en temps réel.",
    timeSaved: "30 min gagnées par appel",
  },
];

export default function ServicesList() {
  return (
    <div className="space-y-8">
      {services.map((service) => (
        <ServiceCard key={service.id} {...service} />
      ))}
    </div>
  );
}
