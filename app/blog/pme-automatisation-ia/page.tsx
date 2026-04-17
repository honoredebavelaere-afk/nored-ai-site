import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "5 automatisations IA que toute PME devrait avoir en 2026 | NORED AI",
  description:
    "Sans changer vos outils, sans recruter un développeur. Les 5 automatisations IA les plus rentables pour les PME françaises en 2026, avec des exemples concrets et des résultats mesurés.",
  keywords: [
    "automatisation IA PME",
    "automatisation entreprise 2026",
    "n8n PME",
    "workflow automatisé PME",
    "IA PME france",
    "gain productivité automatisation",
  ],
  alternates: { canonical: "https://www.noredai.digital/blog/pme-automatisation-ia" },
  openGraph: {
    title: "Les 5 automatisations IA indispensables pour les PME en 2026",
    description:
      "Sans développeur, sans migration d'outils. Les 5 automatisations les plus rentables pour les PME françaises.",
    url: "https://www.noredai.digital/blog/pme-automatisation-ia",
    images: [{ url: "/nored-ai-logo.png", width: 1080, height: 1080, alt: "NORED AI" }],
  },
};

const jsonLdArticle = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Les 5 automatisations IA que toute PME devrait mettre en place en 2026",
  description:
    "Sans changer vos outils, sans recruter un développeur. Les automatisations les plus rentables pour les PME françaises.",
  author: {
    "@type": "Person",
    name: "Honoré Debavelaere",
    url: "https://www.noredai.digital/a-propos",
  },
  publisher: {
    "@type": "Organization",
    name: "NORED AI",
    url: "https://www.noredai.digital",
  },
  datePublished: "2026-03-12",
  dateModified: "2026-03-12",
  url: "https://www.noredai.digital/blog/pme-automatisation-ia",
};

const automations = [
  {
    num: "01",
    title: "Le compte-rendu d'appel automatique",
    description:
      "Chaque appel commercial ou RDV client génère des notes à saisir manuellement dans le CRM. C'est 5 à 15 minutes par appel, plusieurs fois par jour. Avec une transcription automatique (Whisper / Assembly AI) et une extraction par GPT-4, le résumé structuré est dans votre CRM en moins de 2 minutes — sans aucune saisie.",
    gain: "2–3h / jour",
    tools: ["n8n", "OpenAI Whisper", "GPT-4", "HubSpot / Notion"],
  },
  {
    num: "02",
    title: "La génération de propositions commerciales",
    description:
      "Un commercial passe 1 à 2 heures à structurer chaque proposition. Avec un formulaire structuré + un workflow de génération IA, vous produisez un document PDF professionnel en 3 minutes. Le commercial vérifie, ajuste si besoin, envoie. Le reste est automatisé.",
    gain: "6–8h / semaine",
    tools: ["n8n", "OpenAI GPT-4", "HTML/CSS → PDF", "Gmail"],
  },
  {
    num: "03",
    title: "La qualification automatique des leads entrants",
    description:
      "Vos leads remplissent un formulaire ou vous écrivent par email. Actuellement, quelqu'un les lit, les trie, et les distribue. Une automatisation peut lire chaque lead, l'évaluer selon vos critères (secteur, taille, budget estimé), et le router directement vers le bon commercial — avec un briefing automatique.",
    gain: "3–4h / semaine",
    tools: ["n8n", "GPT-4", "Airtable / CRM", "Slack / Email"],
  },
  {
    num: "04",
    title: "Les relances clients et prospects",
    description:
      "Une proposition envoyée sans relance, c'est de la conversion perdue. Un workflow de relances séquencées surveille l'état de chaque deal et envoie des emails personnalisés à J+2, J+5, J+10 — jusqu'à une action ou une désactivation manuelle. Zéro tâche de suivi, 100% de couverture.",
    gain: "2h / semaine",
    tools: ["n8n", "Instantly.ai / Gmail", "Airtable / CRM"],
  },
  {
    num: "05",
    title: "Le reporting automatique",
    description:
      "Les rapports hebdomadaires, les tableaux de bord, les bilans mensuels — tout ça se compile encore à la main dans la plupart des PME. Un workflow connecté à vos sources de données (CRM, comptabilité, analytics) peut générer et envoyer un rapport complet chaque lundi matin.",
    gain: "2–4h / semaine",
    tools: ["n8n", "Google Sheets / Airtable", "Notion", "Gmail / Slack"],
  },
];

export default function ArticlePMEPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />

      {/* Header */}
      <section className="relative pt-32 lg:pt-40 pb-12 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] rounded-full bg-brand-primary/[0.04] blur-[120px]" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <Link
              href="/blog"
              className="text-[11px] text-brand-muted hover:text-white transition-colors uppercase tracking-wider"
            >
              Blog
            </Link>
            <span className="text-brand-muted/40">—</span>
            <span className="text-[11px] text-brand-accent uppercase tracking-wider font-semibold">
              PME
            </span>
          </div>
          <h1 className="heading-display text-white text-[clamp(32px,5vw,60px)] mb-6 leading-tight">
            Les 5 automatisations IA que toute PME devrait avoir en 2026
          </h1>
          <p className="text-brand-body text-lg leading-relaxed mb-8 max-w-2xl">
            Sans changer vos outils. Sans recruter un développeur. Sans 6 mois de projet.
          </p>
          <div className="flex items-center gap-6 text-[11px] text-brand-muted">
            <span>Honoré Debavelaere</span>
            <span>12 mars 2026</span>
            <span>8 min de lecture</span>
          </div>
        </div>
      </section>

      {/* Article body */}
      <section className="border-t border-brand-accent/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-16 lg:py-24">

          <p className="text-brand-body text-lg leading-relaxed mb-8">
            En 2026, la question n&apos;est plus &ldquo;est-ce que l&apos;IA peut automatiser ça ?&rdquo;
            La réponse est oui pour 90% des tâches administratives et répétitives d&apos;une PME.
            La vraie question est : <strong className="text-white">par où commencer pour avoir un ROI immédiat ?</strong>
          </p>

          <p className="text-brand-body text-base leading-relaxed mb-16">
            Voici les 5 automatisations que l&apos;on voit systématiquement générer le plus de temps
            récupéré dans les PME françaises entre 10 et 200 employés — classées par impact.
          </p>

          {/* Automations */}
          <div className="space-y-16">
            {automations.map((auto, i) => (
              <div key={i} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                <div className="lg:col-span-1">
                  <span className="heading-display text-brand-accent/25 text-2xl">{auto.num}</span>
                </div>
                <div className="lg:col-span-11">
                  <h2 className="heading-display text-white text-xl lg:text-2xl mb-4">
                    {auto.title}
                  </h2>
                  <p className="text-brand-body text-base leading-relaxed mb-6">
                    {auto.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase tracking-wider text-brand-muted">Gain estimé :</span>
                      <span className="heading-display text-brand-accent text-sm">{auto.gain}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {auto.tools.map((tool, j) => (
                        <span
                          key={j}
                          className="text-[11px] px-3 py-1 rounded-full border border-brand-accent/20 text-brand-body"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bilan total */}
          <div className="mt-20 bg-brand-surface-alt border border-brand-accent/20 rounded-2xl p-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-muted mb-4">
              Potentiel de gain hebdomadaire
            </p>
            <p className="heading-display text-brand-accent text-4xl mb-2">15 à 21h / semaine</p>
            <p className="text-brand-body text-sm">
              Pour une PME qui déploie les 5 automatisations. Sur la base d&apos;une équipe de 5 à 15 personnes.
            </p>
          </div>

          <div className="mt-16">
            <h2 className="heading-display text-white text-2xl mb-6">
              Comment prioriser ?
            </h2>
            <p className="text-brand-body text-base leading-relaxed mb-6">
              Pas besoin de tout déployer d&apos;un coup. La méthode qu&apos;on applique chez NORED AI
              consiste à identifier les <strong className="text-white">2-3 tâches les plus chronophages</strong>,
              calculer le gain réel, et déployer en ordre décroissant de ROI.
            </p>
            <p className="text-brand-body text-base leading-relaxed mb-6">
              Le premier workflow est souvent déployé en 3 à 5 jours. Le gain est visible dès
              la première semaine. Ensuite, on itère.
            </p>
            <p className="text-brand-body text-base leading-relaxed">
              L&apos;enjeu n&apos;est pas la technologie. C&apos;est de savoir exactement où votre
              équipe perd du temps — et de s&apos;y attaquer dans le bon ordre.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-surface-alt border-t border-brand-accent/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-20">
          <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
            Vous reconnaissez vos tâches dans cette liste ?
          </p>
          <h2 className="heading-display text-white text-[clamp(28px,4vw,44px)] mb-6">
            On identifie vos 3 premières automatisations en 15 minutes.
          </h2>
          <p className="text-brand-body text-base leading-relaxed mb-8 max-w-xl">
            Appel découverte gratuit. On fait une cartographie rapide de vos process,
            on calcule le temps récupérable, et on vous dit par où commencer.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-brand-primary text-white px-8 py-4 rounded-full font-semibold text-[13px] uppercase tracking-wider hover:bg-brand-accent transition-colors duration-300"
          >
            Réserver l&apos;appel gratuit
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
