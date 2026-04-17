import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Courtier en assurance : récupérez 8h/semaine avec l'automatisation IA | NORED AI",
  description:
    "Génération de devis, relances clients, suivi dossiers : découvrez les 3 automatisations concrètes qu'un courtier indépendant peut déployer en moins d'une semaine pour récupérer 8 heures.",
  keywords: [
    "automatisation courtier assurance",
    "devis automatique courtier",
    "gain de temps courtage",
    "n8n courtier",
    "automatisation cabinet assurance",
    "IA courtier indépendant",
  ],
  alternates: {
    canonical: "https://www.noredai.digital/blog/courtier-assurance-automatisation",
  },
  openGraph: {
    title: "Comment un courtier en assurance récupère 8h/semaine grâce à l'IA",
    description:
      "Les 3 automatisations concrètes pour courtiers indépendants. Déployées en moins d'une semaine.",
    url: "https://www.noredai.digital/blog/courtier-assurance-automatisation",
    images: [{ url: "/nored-ai-logo.png", width: 1080, height: 1080, alt: "NORED AI" }],
  },
};

const jsonLdArticle = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Comment un courtier en assurance peut récupérer 8h par semaine grâce à l'automatisation",
  description:
    "Les 3 automatisations concrètes pour courtiers indépendants : devis, relances, suivi dossiers.",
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
  datePublished: "2026-03-18",
  dateModified: "2026-03-18",
  url: "https://www.noredai.digital/blog/courtier-assurance-automatisation",
  mainEntityOfPage: "https://www.noredai.digital/blog/courtier-assurance-automatisation",
};

export default function ArticleCourtierPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />

      {/* Header */}
      <section className="relative pt-32 lg:pt-40 pb-12 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] rounded-full bg-brand-primary/[0.04] blur-[100px]" />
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
              Courtage
            </span>
          </div>
          <h1 className="heading-display text-white text-[clamp(32px,5vw,60px)] mb-6 leading-tight">
            Comment un courtier en assurance récupère 8h par semaine grâce à l&apos;automatisation
          </h1>
          <div className="flex items-center gap-6 text-[11px] text-brand-muted">
            <span>Honoré Debavelaere</span>
            <span>18 mars 2026</span>
            <span>6 min de lecture</span>
          </div>
        </div>
      </section>

      {/* Article body */}
      <section className="border-t border-brand-accent/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="prose-nored">

            <p className="text-brand-body text-lg leading-relaxed mb-8">
              Un courtier indépendant passe en moyenne <strong className="text-white">12 à 15 heures par semaine</strong> sur
              des tâches administratives : générer des devis, relancer les prospects qui n&apos;ont pas signé,
              mettre à jour les dossiers clients. Ce sont des tâches que personne n&apos;a jamais eu le temps d&apos;automatiser.
              Pas parce que c&apos;est impossible — parce que personne n&apos;a proposé de le faire.
            </p>

            <p className="text-brand-body text-base leading-relaxed mb-12">
              Voici les 3 automatisations que l&apos;on déploie systématiquement pour les courtiers, dans
              l&apos;ordre de leur impact sur le temps récupéré.
            </p>

            {/* Section 1 */}
            <div className="mb-16">
              <div className="flex items-start gap-6 mb-6">
                <span className="heading-display text-brand-accent/30 text-3xl shrink-0">01</span>
                <h2 className="heading-display text-white text-2xl lg:text-3xl">
                  La génération de devis automatique
                </h2>
              </div>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                C&apos;est la tâche qui revient le plus souvent dans nos audits. Un prospect remplit
                un formulaire (âge, situation, besoins) — et le courtier passe ensuite 20 à 40 minutes
                à compiler les informations, accéder aux comparateurs, structurer un document PDF, et
                l&apos;envoyer par email.
              </p>

              <div className="bg-brand-surface-alt border border-brand-accent/15 rounded-2xl p-6 mb-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-muted mb-4">
                  Ce que l&apos;automatisation fait à la place
                </p>
                <ul className="space-y-3">
                  {[
                    "Le formulaire envoie les données directement dans votre CRM (ou une table Airtable / Notion)",
                    "Un workflow n8n récupère les données, les formate, génère un document HTML/CSS → converti en PDF",
                    "Le PDF est envoyé automatiquement au prospect avec un email personnalisé",
                    "Un rappel de suivi est planifié 48h plus tard si pas de réponse",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2 shrink-0" />
                      <span className="text-brand-body text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-brand-surface border border-brand-accent/10 rounded-xl p-5">
                  <p className="text-[10px] uppercase tracking-wider text-brand-muted mb-2">Avant</p>
                  <p className="heading-display text-white text-2xl">35 min</p>
                  <p className="text-brand-muted text-xs mt-1">par devis</p>
                </div>
                <div className="bg-brand-surface border border-brand-accent/20 rounded-xl p-5">
                  <p className="text-[10px] uppercase tracking-wider text-brand-accent mb-2">Après</p>
                  <p className="heading-display text-brand-accent text-2xl">2 min</p>
                  <p className="text-brand-muted text-xs mt-1">vérification et envoi</p>
                </div>
              </div>

              <p className="text-brand-body text-sm leading-relaxed">
                Pour un courtier qui traite 10 devis par semaine, c&apos;est <strong className="text-white">5h30 récupérées</strong> dès
                la première semaine.
              </p>
            </div>

            {/* Section 2 */}
            <div className="mb-16">
              <div className="flex items-start gap-6 mb-6">
                <span className="heading-display text-brand-accent/30 text-3xl shrink-0">02</span>
                <h2 className="heading-display text-white text-2xl lg:text-3xl">
                  Le système de relances automatiques
                </h2>
              </div>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                La majorité des contrats ne se signent pas au premier contact. Le problème : les relances
                manuelles demandent de la discipline et de la mémoire. Dans la pratique, beaucoup de
                prospects tombent dans l&apos;oubli après 2-3 jours de silence.
              </p>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                Un système de relances automatiques résout ça sans changer votre façon de travailler.
                La logique est simple : si un devis est envoyé et qu&apos;aucune action n&apos;est
                détectée (ouverture email, réponse, rendez-vous pris) après X jours, un email de relance
                part automatiquement — personnalisé avec le prénom du prospect et les détails de son devis.
              </p>

              <div className="bg-brand-surface-alt border border-brand-accent/15 rounded-2xl p-6 mb-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-muted mb-4">
                  Séquence type déployée pour un courtier en assurance habitation
                </p>
                <div className="space-y-4">
                  {[
                    { j: "J+0", text: "Envoi du devis PDF personnalisé" },
                    { j: "J+2", text: "Relance douce : \"Avez-vous eu le temps de regarder ?\"" },
                    { j: "J+5", text: "Relance avec angle urgence : expiration du tarif" },
                    { j: "J+10", text: "Dernière relance + lien calendrier pour un appel" },
                  ].map((step, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <span className="text-[11px] font-semibold text-brand-accent shrink-0 w-8">{step.j}</span>
                      <span className="text-brand-body text-sm">{step.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-brand-body text-sm leading-relaxed">
                En moyenne, les courtiers qui déploient cette séquence observent
                <strong className="text-white"> +30 à +40% de taux de conversion</strong> sur
                leurs devis envoyés — sans passer plus de temps en prospection.
              </p>
            </div>

            {/* Section 3 */}
            <div className="mb-16">
              <div className="flex items-start gap-6 mb-6">
                <span className="heading-display text-brand-accent/30 text-3xl shrink-0">03</span>
                <h2 className="heading-display text-white text-2xl lg:text-3xl">
                  La mise à jour automatique des dossiers clients
                </h2>
              </div>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                À chaque interaction client — appel, email, signature — il faut mettre à jour le dossier.
                C&apos;est 5 à 10 minutes par interaction, plusieurs fois par jour. Ce n&apos;est pas grand-chose
                seul, mais ça s&apos;accumule vite.
              </p>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                L&apos;automatisation ici passe par la transcription d&apos;appels et l&apos;extraction
                automatique des données clés. Après un appel client, un résumé structuré est
                généré par IA (via OpenAI GPT-4) et injecté directement dans la fiche CRM
                correspondante — sans aucune saisie manuelle.
              </p>

              <div className="border-l-2 border-brand-accent/40 pl-6 mb-6">
                <p className="heading-editorial text-brand-accent text-lg mb-2">
                  &ldquo;Ce qu&apos;on fait en 3 minutes, ça m&apos;en prenait 12 avant.&rdquo;
                </p>
                <p className="text-brand-muted text-sm">Thomas G. — Courtier indépendant, Bordeaux</p>
              </div>

              <p className="text-brand-body text-sm leading-relaxed">
                Sur 8 à 10 interactions par jour, c&apos;est <strong className="text-white">1h30 à 2h récupérées quotidiennement</strong> rien
                que sur la mise à jour des dossiers.
              </p>
            </div>

            {/* Bilan */}
            <div className="bg-brand-surface-alt border border-brand-accent/20 rounded-2xl p-8 mb-16">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-muted mb-6">
                Récapitulatif
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { task: "Génération de devis", gain: "5h30 / semaine" },
                  { task: "Relances prospects", gain: "2h / semaine" },
                  { task: "Mise à jour dossiers", gain: "7h / semaine" },
                ].map((item, i) => (
                  <div key={i} className="text-center">
                    <p className="text-brand-body text-xs mb-2">{item.task}</p>
                    <p className="heading-display text-brand-accent text-xl">{item.gain}</p>
                    <p className="text-brand-muted text-xs">récupérées</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-brand-accent/10 text-center">
                <p className="heading-display text-white text-2xl">
                  ~14h30 récupérées par semaine
                </p>
                <p className="text-brand-muted text-sm mt-1">
                  Sur la base de 10 devis + 8 interactions clients / semaine
                </p>
              </div>
            </div>

            {/* Les outils */}
            <div className="mb-16">
              <h2 className="heading-display text-white text-2xl mb-6">
                Les outils utilisés
              </h2>
              <p className="text-brand-body text-base leading-relaxed mb-6">
                On travaille avec la stack que vous avez déjà, ou une stack légère à déployer rapidement.
                Pour les courtiers, les outils récurrents sont :
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: "n8n", desc: "Orchestration des workflows" },
                  { name: "OpenAI GPT-4", desc: "Génération et extraction IA" },
                  { name: "Airtable / Notion", desc: "Base de données clients" },
                  { name: "Gmail / Outlook", desc: "Envoi des emails automatisés" },
                ].map((tool, i) => (
                  <div key={i} className="bg-brand-surface border border-brand-accent/10 rounded-xl p-4">
                    <p className="text-white text-sm font-semibold mb-1">{tool.name}</p>
                    <p className="text-brand-muted text-xs">{tool.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-brand-body text-base leading-relaxed mb-4">
              Ces 3 automatisations ne nécessitent pas de modifier votre façon de travailler au quotidien.
              Elles s&apos;intègrent à ce que vous faites déjà — formulaires, emails, appels — et font
              le travail administratif à votre place.
            </p>
            <p className="text-brand-body text-base leading-relaxed">
              Le déploiement complet prend 5 à 10 jours ouvrés, selon la complexité de votre CRM
              existant. On s&apos;occupe de tout : conception, intégration, tests, formation.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-surface-alt border-t border-brand-accent/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-20">
          <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
            Vous êtes courtier ?
          </p>
          <h2 className="heading-display text-white text-[clamp(28px,4vw,44px)] mb-6">
            Calculez vos heures récupérables en 15 minutes.
          </h2>
          <p className="text-brand-body text-base leading-relaxed mb-8 max-w-xl">
            On analyse vos tâches répétitives et on vous dit précisément combien d&apos;heures
            vous pouvez récupérer chaque semaine — avant de commencer quoi que ce soit.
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
