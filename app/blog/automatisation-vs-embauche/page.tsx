import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Automatisation vs embauche : le calcul que les PME ne font jamais | NORED AI",
  description:
    "Salaire, charges, formation, management : le vrai coût d'un recrutement vs l'automatisation des mêmes tâches. Chiffres concrets pour PME françaises. Un framework pour décider quand automatiser et quand recruter.",
  keywords: [
    "automatisation vs embauche",
    "ROI automatisation",
    "coût embauche PME",
    "automatiser ou recruter",
    "coût recrutement France",
    "automatisation PME rentabilité",
  ],
  alternates: {
    canonical: "https://www.noredai.digital/blog/automatisation-vs-embauche",
  },
  openGraph: {
    title: "Automatisation vs embauche : le calcul que les PME ne font jamais",
    description:
      "Le vrai comparatif chiffré : embaucher un salarié vs automatiser les mêmes tâches. Framework de décision inclus.",
    url: "https://www.noredai.digital/blog/automatisation-vs-embauche",
    images: [{ url: "/nored-ai-logo.png", width: 1080, height: 1080, alt: "NORED AI" }],
  },
};

const jsonLdArticle = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Automatisation vs embauche : le calcul que les PME ne font jamais",
  description:
    "Comparatif chiffré entre le coût d'un recrutement et le coût de l'automatisation pour les PME françaises.",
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
  datePublished: "2026-03-20",
  dateModified: "2026-03-20",
  url: "https://www.noredai.digital/blog/automatisation-vs-embauche",
  mainEntityOfPage: "https://www.noredai.digital/blog/automatisation-vs-embauche",
};

export default function ArticleAutomatisationVsEmbauchePage() {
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
              Stratégie
            </span>
          </div>
          <h1 className="heading-display text-white text-[clamp(32px,5vw,60px)] mb-6 leading-tight">
            Automatisation vs embauche : le calcul que les PME ne font jamais
          </h1>
          <div className="flex items-center gap-6 text-[11px] text-brand-muted">
            <span>Honoré Debavelaere</span>
            <span>20 mars 2026</span>
            <span>8 min de lecture</span>
          </div>
        </div>
      </section>

      {/* Article body */}
      <section className="border-t border-brand-accent/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="prose-nored">

            <p className="text-brand-body text-lg leading-relaxed mb-8">
              Un dirigeant de PME fait face à une surcharge de travail dans son équipe. La réponse
              réflexe : <strong className="text-white">recruter</strong>. Publier une offre, passer des entretiens,
              former le nouveau, espérer qu&apos;il reste. Mais personne ne prend 30 minutes pour poser
              la vraie question : est-ce que les tâches qui surchargent l&apos;équipe méritent vraiment
              un humain ?
            </p>

            <p className="text-brand-body text-base leading-relaxed mb-12">
              Quand la surcharge vient de tâches répétitives — saisie, relances, compilation de données,
              mise à jour de dossiers — l&apos;automatisation coûte 5 à 10 fois moins cher qu&apos;un
              recrutement. Voici les chiffres.
            </p>

            {/* Section 1 : Le vrai coût d'une embauche */}
            <div className="mb-16">
              <div className="flex items-start gap-6 mb-6">
                <span className="heading-display text-brand-accent/30 text-3xl shrink-0">01</span>
                <h2 className="heading-display text-white text-2xl lg:text-3xl">
                  Le vrai coût d&apos;une embauche en France
                </h2>
              </div>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                Les dirigeants pensent au salaire brut. Rarement au reste. Prenons l&apos;exemple
                concret d&apos;un poste d&apos;assistant administratif au SMIC — le profil type
                qu&apos;on recrute pour absorber les tâches répétitives.
              </p>

              <div className="bg-brand-surface-alt border border-brand-accent/15 rounded-2xl p-6 mb-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-muted mb-4">
                  Coût réel annuel d&apos;un salarié au SMIC (2026)
                </p>
                <div className="space-y-4">
                  {[
                    { label: "Salaire brut annuel", value: "21 200 €" },
                    { label: "Charges patronales (~42%)", value: "8 900 €" },
                    { label: "Recrutement (cabinet, annonces, temps passé)", value: "3 000 €" },
                    { label: "Formation et intégration (2 mois à 50% de productivité)", value: "2 500 €" },
                    { label: "Matériel (poste de travail, logiciels, accès)", value: "1 500 €" },
                    { label: "Management (temps du manager, ~3h/semaine)", value: "4 800 €" },
                  ].map((line, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <span className="text-brand-body text-sm">{line.label}</span>
                      <span className="text-white text-sm font-semibold">{line.value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-brand-accent/10 flex items-center justify-between">
                  <span className="text-white text-sm font-semibold">Total première année</span>
                  <span className="heading-display text-brand-accent text-xl">41 900 €</span>
                </div>
              </div>

              <p className="text-brand-body text-sm leading-relaxed">
                Et ce montant ne compte pas les congés payés (5 semaines où le poste est vide),
                les arrêts maladie, ni le risque de turnover — <strong className="text-white">un salarié sur trois quitte
                son poste dans les 12 premiers mois</strong> en France. Si ça arrive, vous recommencez
                le processus de recrutement à zéro.
              </p>
            </div>

            {/* Section 2 : Le coût de l'automatisation */}
            <div className="mb-16">
              <div className="flex items-start gap-6 mb-6">
                <span className="heading-display text-brand-accent/30 text-3xl shrink-0">02</span>
                <h2 className="heading-display text-white text-2xl lg:text-3xl">
                  Le coût de l&apos;automatisation pour les mêmes tâches
                </h2>
              </div>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                Prenons les tâches typiques qu&apos;un assistant administratif gère au quotidien :
                saisie de données, relances email, mise à jour de dossiers, génération de documents,
                tri et classement. Ce sont exactement les tâches que l&apos;automatisation traite
                le mieux.
              </p>

              <div className="bg-brand-surface-alt border border-brand-accent/15 rounded-2xl p-6 mb-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-muted mb-4">
                  Coût d&apos;une solution d&apos;automatisation équivalente
                </p>
                <div className="space-y-4">
                  {[
                    { label: "Conception et déploiement (one-shot)", value: "3 000 – 6 000 €" },
                    { label: "Maintenance mensuelle et ajustements", value: "300 – 500 € / mois" },
                    { label: "Outils et hébergement", value: "50 – 150 € / mois" },
                  ].map((line, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <span className="text-brand-body text-sm">{line.label}</span>
                      <span className="text-white text-sm font-semibold">{line.value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-brand-accent/10 flex items-center justify-between">
                  <span className="text-white text-sm font-semibold">Total première année</span>
                  <span className="heading-display text-brand-accent text-xl">7 200 – 13 800 €</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-brand-surface border border-brand-accent/10 rounded-xl p-5">
                  <p className="text-[10px] uppercase tracking-wider text-brand-muted mb-2">Embauche</p>
                  <p className="heading-display text-white text-2xl">41 900 €</p>
                  <p className="text-brand-muted text-xs mt-1">par an, minimum</p>
                </div>
                <div className="bg-brand-surface border border-brand-accent/20 rounded-xl p-5">
                  <p className="text-[10px] uppercase tracking-wider text-brand-accent mb-2">Automatisation</p>
                  <p className="heading-display text-brand-accent text-2xl">~10 000 €</p>
                  <p className="text-brand-muted text-xs mt-1">par an, tout compris</p>
                </div>
              </div>

              <p className="text-brand-body text-sm leading-relaxed">
                Soit un écart de <strong className="text-white">3 à 5 fois en faveur de l&apos;automatisation</strong> —
                sans compter que l&apos;automatisation ne prend pas de congés, ne tombe pas malade,
                et tourne 24h/24.
              </p>
            </div>

            {/* Section 3 : Ce que l'automatisation ne remplace pas */}
            <div className="mb-16">
              <div className="flex items-start gap-6 mb-6">
                <span className="heading-display text-brand-accent/30 text-3xl shrink-0">03</span>
                <h2 className="heading-display text-white text-2xl lg:text-3xl">
                  Ce que l&apos;automatisation ne remplace pas
                </h2>
              </div>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                Soyons clairs : tout n&apos;est pas automatisable. L&apos;automatisation excelle sur
                les tâches prévisibles, structurées, répétitives. Elle ne remplace pas le jugement humain,
                la créativité, la négociation, ni la relation client complexe.
              </p>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                La question n&apos;est donc pas &ldquo;automatiser OU recruter&rdquo; mais
                &ldquo;qu&apos;est-ce qui doit être fait par un humain, et qu&apos;est-ce qui
                peut être délégué à une machine ?&rdquo;
              </p>

              <div className="border-l-2 border-brand-accent/40 pl-6 mb-6">
                <p className="heading-editorial text-brand-accent text-lg mb-2">
                  &ldquo;Automatiser les tâches répétitives, ce n&apos;est pas supprimer des postes. C&apos;est libérer vos équipes pour le travail qui a vraiment de la valeur.&rdquo;
                </p>
              </div>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                Dans la majorité des PME que l&apos;on accompagne, la surcharge ne vient pas d&apos;un
                manque de personnel. Elle vient du fait que les personnes en poste passent <strong className="text-white">30
                à 50% de leur temps</strong> sur du travail mécanique qui pourrait être automatisé.
                Libérez ces heures, et vos équipes actuelles deviennent plus productives qu&apos;avec
                un recrutement supplémentaire.
              </p>
            </div>

            {/* Section 4 : Framework de décision */}
            <div className="mb-16">
              <div className="flex items-start gap-6 mb-6">
                <span className="heading-display text-brand-accent/30 text-3xl shrink-0">04</span>
                <h2 className="heading-display text-white text-2xl lg:text-3xl">
                  Comment décider : automatiser ou recruter ?
                </h2>
              </div>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                Avant de publier une offre d&apos;emploi ou de lancer un projet d&apos;automatisation,
                posez-vous ces 4 questions sur chaque tâche qui surcharge votre équipe.
              </p>

              <div className="space-y-6 mb-6">
                {[
                  {
                    question: "Cette tâche suit-elle un processus identique à chaque fois ?",
                    auto: "Oui → automatisable",
                    humain: "Non, elle nécessite du jugement à chaque fois → humain",
                  },
                  {
                    question: "La tâche implique-t-elle une interaction relationnelle complexe ?",
                    auto: "Non, c'est du traitement de données ou de l'envoi standardisé → automatisable",
                    humain: "Oui, il faut de l'écoute, de l'adaptation, de la négociation → humain",
                  },
                  {
                    question: "La tâche se répète-t-elle plus de 5 fois par semaine ?",
                    auto: "Oui → fort ROI d'automatisation",
                    humain: "Non, c'est ponctuel → le coût d'automatisation ne se justifie pas",
                  },
                  {
                    question: "Est-ce que la tâche crée de la valeur directe, ou est-ce du support ?",
                    auto: "Support (saisie, tri, relances, compilation) → automatisable",
                    humain: "Valeur directe (vente, conseil, stratégie) → humain",
                  },
                ].map((item, i) => (
                  <div key={i} className="bg-brand-surface-alt border border-brand-accent/15 rounded-2xl p-6">
                    <p className="text-white text-sm font-semibold mb-3">{item.question}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2 shrink-0" />
                        <span className="text-brand-body text-xs">{item.auto}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-muted mt-2 shrink-0" />
                        <span className="text-brand-body text-xs">{item.humain}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-brand-body text-sm leading-relaxed">
                Si la majorité de vos réponses pointent vers l&apos;automatisation, vous n&apos;avez
                pas besoin d&apos;un recrutement — <strong className="text-white">vous avez besoin d&apos;un système
                qui fait le travail mécanique à la place de votre équipe</strong>.
              </p>
            </div>

            {/* Section 5 : Le meilleur des deux mondes */}
            <div className="mb-16">
              <div className="flex items-start gap-6 mb-6">
                <span className="heading-display text-brand-accent/30 text-3xl shrink-0">05</span>
                <h2 className="heading-display text-white text-2xl lg:text-3xl">
                  Le scénario optimal : automatiser puis recruter (si nécessaire)
                </h2>
              </div>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                La meilleure approche n&apos;est pas l&apos;un ou l&apos;autre. C&apos;est de commencer
                par automatiser les tâches répétitives, mesurer le temps réellement récupéré, puis
                décider si un recrutement reste nécessaire — et si oui, pour quel type de poste.
              </p>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                L&apos;automatisation change souvent la nature du recrutement. Au lieu d&apos;embaucher
                un profil junior pour de la saisie et des relances, vous pouvez investir dans un
                profil plus senior orienté relation client ou développement commercial — quelqu&apos;un
                qui génère du chiffre d&apos;affaires plutôt que de le supporter.
              </p>

              <div className="bg-brand-surface-alt border border-brand-accent/20 rounded-2xl p-8 mb-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-muted mb-6">
                  Comparatif sur 12 mois
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { scenario: "Embauche seule", cost: "41 900 €", result: "+1 personne à gérer, tâches absorbées" },
                    { scenario: "Automatisation seule", cost: "~10 000 €", result: "Tâches éliminées, équipe actuelle libérée" },
                    { scenario: "Auto + recrutement ciblé", cost: "~50 000 €", result: "Tâches éliminées + profil senior qui génère du CA" },
                  ].map((item, i) => (
                    <div key={i} className="text-center">
                      <p className="text-brand-body text-xs mb-2">{item.scenario}</p>
                      <p className="heading-display text-brand-accent text-xl mb-2">{item.cost}</p>
                      <p className="text-brand-muted text-xs">{item.result}</p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-brand-body text-sm leading-relaxed">
                Dans le troisième scénario, l&apos;automatisation ne coûte que <strong className="text-white">20%
                du budget total</strong> mais elle multiplie l&apos;impact du recrutement. Votre nouvelle
                recrue passe 100% de son temps sur des tâches à forte valeur ajoutée au lieu de
                se noyer dans l&apos;administratif.
              </p>
            </div>

            <p className="text-brand-body text-base leading-relaxed mb-4">
              La prochaine fois que votre équipe est surchargée, posez-vous la question : est-ce qu&apos;on
              a besoin de plus de bras, ou est-ce qu&apos;on a besoin de moins de tâches inutiles ?
              Dans la majorité des cas, la réponse est la seconde.
            </p>
            <p className="text-brand-body text-base leading-relaxed">
              L&apos;automatisation n&apos;est pas un remplacement. C&apos;est un levier qui rend
              chaque euro de masse salariale plus rentable.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-surface-alt border-t border-brand-accent/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-20">
          <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
            Vous hésitez entre automatiser et recruter ?
          </p>
          <h2 className="heading-display text-white text-[clamp(28px,4vw,44px)] mb-6">
            On fait le calcul ensemble en 15 minutes.
          </h2>
          <p className="text-brand-body text-base leading-relaxed mb-8 max-w-xl">
            On identifie vos tâches répétitives, on estime le temps récupérable, et on vous dit
            si l&apos;automatisation est plus rentable qu&apos;un recrutement dans votre cas précis.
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
