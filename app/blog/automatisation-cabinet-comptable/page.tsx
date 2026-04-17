import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cabinet comptable : 5 automatisations pour gagner 10h par semaine | NORED AI",
  description:
    "Saisie de factures, relances clients, génération de rapports, classement de documents, tâches récurrentes : 5 automatisations concrètes pour cabinets comptables. Jusqu'à 10h récupérées par semaine.",
  keywords: [
    "automatisation cabinet comptable",
    "IA comptabilité",
    "gain de temps comptable",
    "automatisation expert comptable",
    "automatisation saisie factures",
    "cabinet comptable productivité",
  ],
  alternates: {
    canonical: "https://www.noredai.digital/blog/automatisation-cabinet-comptable",
  },
  openGraph: {
    title: "Cabinet comptable : 5 automatisations pour gagner 10h par semaine",
    description:
      "Les 5 automatisations concrètes pour cabinets comptables. Saisie, relances, rapports, classement, tâches récurrentes.",
    url: "https://www.noredai.digital/blog/automatisation-cabinet-comptable",
    images: [{ url: "/nored-ai-logo.png", width: 1080, height: 1080, alt: "NORED AI" }],
  },
};

const jsonLdArticle = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Cabinet comptable : 5 automatisations pour gagner 10h par semaine",
  description:
    "Les 5 automatisations concrètes pour cabinets comptables : saisie de factures, relances clients, rapports, classement, tâches récurrentes.",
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
  datePublished: "2026-03-22",
  dateModified: "2026-03-22",
  url: "https://www.noredai.digital/blog/automatisation-cabinet-comptable",
  mainEntityOfPage: "https://www.noredai.digital/blog/automatisation-cabinet-comptable",
};

export default function ArticleCabinetComptablePage() {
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
              Comptabilité
            </span>
          </div>
          <h1 className="heading-display text-white text-[clamp(32px,5vw,60px)] mb-6 leading-tight">
            Cabinet comptable : 5 automatisations pour gagner 10h par semaine
          </h1>
          <div className="flex items-center gap-6 text-[11px] text-brand-muted">
            <span>Honoré Debavelaere</span>
            <span>22 mars 2026</span>
            <span>7 min de lecture</span>
          </div>
        </div>
      </section>

      {/* Article body */}
      <section className="border-t border-brand-accent/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="prose-nored">

            <p className="text-brand-body text-lg leading-relaxed mb-8">
              Dans un cabinet comptable de 5 à 20 collaborateurs, les tâches administratives répétitives représentent
              en moyenne <strong className="text-white">30 à 40% du temps de travail</strong>. Saisie de factures,
              relances de pièces manquantes, compilation de rapports mensuels — ce sont des heures que vos
              collaborateurs passent à faire du travail mécanique au lieu de conseiller vos clients.
            </p>

            <p className="text-brand-body text-base leading-relaxed mb-12">
              Voici les 5 automatisations que l&apos;on déploie pour les cabinets comptables, classées par
              impact sur le temps récupéré. Chacune peut être mise en place en moins d&apos;une semaine,
              sans changer vos logiciels existants.
            </p>

            {/* Section 1 */}
            <div className="mb-16">
              <div className="flex items-start gap-6 mb-6">
                <span className="heading-display text-brand-accent/30 text-3xl shrink-0">01</span>
                <h2 className="heading-display text-white text-2xl lg:text-3xl">
                  La saisie automatique des factures fournisseurs
                </h2>
              </div>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                C&apos;est le point noir de tout cabinet. Chaque mois, des dizaines (parfois des centaines)
                de factures arrivent par email, par courrier scanné, ou via des plateformes fournisseurs.
                Un collaborateur doit ouvrir chaque document, identifier le fournisseur, extraire le montant HT,
                la TVA, la date, le numéro de facture — et tout saisir dans le logiciel comptable.
              </p>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                L&apos;automatisation change complètement ce processus. L&apos;intelligence artificielle
                lit chaque facture (PDF, photo, scan), extrait les données pertinentes, et pré-remplit
                les écritures comptables correspondantes. Le collaborateur n&apos;a plus qu&apos;à vérifier
                et valider en un clic.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-brand-surface border border-brand-accent/10 rounded-xl p-5">
                  <p className="text-[10px] uppercase tracking-wider text-brand-muted mb-2">Avant</p>
                  <p className="heading-display text-white text-2xl">8 min</p>
                  <p className="text-brand-muted text-xs mt-1">par facture en moyenne</p>
                </div>
                <div className="bg-brand-surface border border-brand-accent/20 rounded-xl p-5">
                  <p className="text-[10px] uppercase tracking-wider text-brand-accent mb-2">Après</p>
                  <p className="heading-display text-brand-accent text-2xl">45 sec</p>
                  <p className="text-brand-muted text-xs mt-1">vérification et validation</p>
                </div>
              </div>

              <p className="text-brand-body text-sm leading-relaxed">
                Pour un cabinet qui traite 200 factures par mois, c&apos;est <strong className="text-white">environ 3h30 récupérées
                chaque semaine</strong> — rien que sur la saisie.
              </p>
            </div>

            {/* Section 2 */}
            <div className="mb-16">
              <div className="flex items-start gap-6 mb-6">
                <span className="heading-display text-brand-accent/30 text-3xl shrink-0">02</span>
                <h2 className="heading-display text-white text-2xl lg:text-3xl">
                  Les relances de pièces manquantes
                </h2>
              </div>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                Chaque période de clôture est la même histoire. Il manque des justificatifs, des relevés,
                des factures. Le cabinet envoie des emails un par un, relance par téléphone, note dans
                un tableur quels clients ont répondu et lesquels non. C&apos;est chronophage, répétitif,
                et franchement ingrat.
              </p>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                Un système de relances automatisées détecte les pièces manquantes dans le dossier de chaque
                client et envoie des emails de relance personnalisés — avec le nom du client, la liste précise
                des documents attendus, et une date limite. Si le client ne répond pas, une deuxième puis
                une troisième relance partent automatiquement, avec un ton progressivement plus direct.
              </p>

              <div className="bg-brand-surface-alt border border-brand-accent/15 rounded-2xl p-6 mb-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-muted mb-4">
                  Séquence type déployée pour un cabinet de 12 collaborateurs
                </p>
                <div className="space-y-4">
                  {[
                    { j: "J+0", text: "Détection automatique des pièces manquantes dans le dossier" },
                    { j: "J+1", text: "Email personnalisé : liste des documents attendus + date limite" },
                    { j: "J+4", text: "Relance douce avec rappel de la date limite" },
                    { j: "J+8", text: "Relance ferme avec notification au responsable du dossier" },
                  ].map((step, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <span className="text-[11px] font-semibold text-brand-accent shrink-0 w-8">{step.j}</span>
                      <span className="text-brand-body text-sm">{step.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-brand-surface border border-brand-accent/10 rounded-xl p-5">
                  <p className="text-[10px] uppercase tracking-wider text-brand-muted mb-2">Avant</p>
                  <p className="heading-display text-white text-2xl">3h</p>
                  <p className="text-brand-muted text-xs mt-1">par semaine en période de clôture</p>
                </div>
                <div className="bg-brand-surface border border-brand-accent/20 rounded-xl p-5">
                  <p className="text-[10px] uppercase tracking-wider text-brand-accent mb-2">Après</p>
                  <p className="heading-display text-brand-accent text-2xl">15 min</p>
                  <p className="text-brand-muted text-xs mt-1">supervision hebdomadaire</p>
                </div>
              </div>

              <p className="text-brand-body text-sm leading-relaxed">
                Résultat : <strong className="text-white">2h45 récupérées par semaine</strong> et un taux
                de réponse client en hausse de 35% grâce à la régularité des relances.
              </p>
            </div>

            {/* Section 3 */}
            <div className="mb-16">
              <div className="flex items-start gap-6 mb-6">
                <span className="heading-display text-brand-accent/30 text-3xl shrink-0">03</span>
                <h2 className="heading-display text-white text-2xl lg:text-3xl">
                  La génération automatique de rapports mensuels
                </h2>
              </div>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                Chaque mois, vos collaborateurs compilent les mêmes données pour produire les mêmes
                tableaux de bord : situation de trésorerie, compte de résultat intermédiaire, tableau
                de suivi des charges. Le format est toujours le même — seuls les chiffres changent.
              </p>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                C&apos;est exactement le type de tâche qu&apos;une automatisation gère parfaitement.
                Les données sont extraites directement de votre logiciel comptable, formatées dans
                un modèle de rapport prédéfini, et le document final (PDF ou tableur) est envoyé
                au client par email — prêt à être discuté lors du prochain rendez-vous.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-brand-surface border border-brand-accent/10 rounded-xl p-5">
                  <p className="text-[10px] uppercase tracking-wider text-brand-muted mb-2">Avant</p>
                  <p className="heading-display text-white text-2xl">45 min</p>
                  <p className="text-brand-muted text-xs mt-1">par rapport client</p>
                </div>
                <div className="bg-brand-surface border border-brand-accent/20 rounded-xl p-5">
                  <p className="text-[10px] uppercase tracking-wider text-brand-accent mb-2">Après</p>
                  <p className="heading-display text-brand-accent text-2xl">3 min</p>
                  <p className="text-brand-muted text-xs mt-1">relecture et envoi</p>
                </div>
              </div>

              <p className="text-brand-body text-sm leading-relaxed">
                Pour un portefeuille de 30 clients avec rapport mensuel, c&apos;est <strong className="text-white">environ
                2h récupérées par semaine</strong> en moyenne lissée sur le mois.
              </p>
            </div>

            {/* Section 4 */}
            <div className="mb-16">
              <div className="flex items-start gap-6 mb-6">
                <span className="heading-display text-brand-accent/30 text-3xl shrink-0">04</span>
                <h2 className="heading-display text-white text-2xl lg:text-3xl">
                  Le classement automatique des documents
                </h2>
              </div>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                Les documents arrivent de partout : emails avec pièces jointes, plateformes de
                dématérialisation, envois papier scannés. À chaque fois, quelqu&apos;un doit identifier
                le type de document (facture, relevé bancaire, bulletin de paie, contrat), le rattacher
                au bon client, et le ranger dans le bon dossier.
              </p>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                L&apos;intelligence artificielle sait faire ça automatiquement. Elle analyse le contenu
                du document, identifie sa nature, reconnaît le client concerné, et le classe dans
                l&apos;arborescence de votre serveur ou de votre outil de gestion documentaire.
                Vous retrouvez tout au bon endroit sans avoir touché un seul fichier.
              </p>

              <div className="border-l-2 border-brand-accent/40 pl-6 mb-6">
                <p className="heading-editorial text-brand-accent text-lg mb-2">
                  &ldquo;On passait une demi-journée par semaine à trier des documents. Maintenant c&apos;est fait tout seul.&rdquo;
                </p>
                <p className="text-brand-muted text-sm">Marie L. — Responsable cabinet comptable, Lyon</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-brand-surface border border-brand-accent/10 rounded-xl p-5">
                  <p className="text-[10px] uppercase tracking-wider text-brand-muted mb-2">Avant</p>
                  <p className="heading-display text-white text-2xl">2 min</p>
                  <p className="text-brand-muted text-xs mt-1">par document, manuellement</p>
                </div>
                <div className="bg-brand-surface border border-brand-accent/20 rounded-xl p-5">
                  <p className="text-[10px] uppercase tracking-wider text-brand-accent mb-2">Après</p>
                  <p className="heading-display text-brand-accent text-2xl">0 min</p>
                  <p className="text-brand-muted text-xs mt-1">classement 100% automatique</p>
                </div>
              </div>

              <p className="text-brand-body text-sm leading-relaxed">
                Sur un volume de 500 documents par mois, c&apos;est <strong className="text-white">environ 1h récupérée par
                semaine</strong> — et surtout, zéro erreur de classement.
              </p>
            </div>

            {/* Section 5 */}
            <div className="mb-16">
              <div className="flex items-start gap-6 mb-6">
                <span className="heading-display text-brand-accent/30 text-3xl shrink-0">05</span>
                <h2 className="heading-display text-white text-2xl lg:text-3xl">
                  Les tâches récurrentes de fin de mois
                </h2>
              </div>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                Chaque fin de mois, la même liste : lettrage des comptes, rapprochements bancaires,
                écritures de régularisation, envoi des déclarations. Ce sont des tâches prévisibles,
                avec des étapes identiques d&apos;un mois à l&apos;autre. La seule raison pour laquelle
                elles prennent du temps, c&apos;est qu&apos;il faut les faire manuellement.
              </p>

              <p className="text-brand-body text-base leading-relaxed mb-6">
                L&apos;automatisation permet de déclencher ces tâches à date fixe, de pré-remplir
                les écritures courantes, de générer les fichiers de déclaration au bon format, et
                d&apos;envoyer des notifications quand une étape nécessite une validation humaine.
                Vos collaborateurs passent de l&apos;exécution à la supervision.
              </p>

              <div className="bg-brand-surface-alt border border-brand-accent/15 rounded-2xl p-6 mb-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-muted mb-4">
                  Ce que l&apos;automatisation prend en charge
                </p>
                <ul className="space-y-3">
                  {[
                    "Lettrage automatique des comptes clients et fournisseurs sur la base des montants et références",
                    "Rapprochement bancaire automatisé avec détection des écarts",
                    "Génération des écritures de régularisation récurrentes (loyers, abonnements, amortissements)",
                    "Compilation et envoi des fichiers de déclaration au format requis",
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
                  <p className="heading-display text-white text-2xl">4h</p>
                  <p className="text-brand-muted text-xs mt-1">par collaborateur, chaque fin de mois</p>
                </div>
                <div className="bg-brand-surface border border-brand-accent/20 rounded-xl p-5">
                  <p className="text-[10px] uppercase tracking-wider text-brand-accent mb-2">Après</p>
                  <p className="heading-display text-brand-accent text-2xl">45 min</p>
                  <p className="text-brand-muted text-xs mt-1">supervision et validation</p>
                </div>
              </div>

              <p className="text-brand-body text-sm leading-relaxed">
                Lissé sur le mois, c&apos;est <strong className="text-white">environ 45 minutes récupérées par semaine</strong> par
                collaborateur.
              </p>
            </div>

            {/* Bilan */}
            <div className="bg-brand-surface-alt border border-brand-accent/20 rounded-2xl p-8 mb-16">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-muted mb-6">
                Récapitulatif
              </p>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                {[
                  { task: "Saisie factures", gain: "3h30" },
                  { task: "Relances pièces", gain: "2h45" },
                  { task: "Rapports mensuels", gain: "2h" },
                  { task: "Classement docs", gain: "1h" },
                  { task: "Tâches fin de mois", gain: "45 min" },
                ].map((item, i) => (
                  <div key={i} className="text-center">
                    <p className="text-brand-body text-xs mb-2">{item.task}</p>
                    <p className="heading-display text-brand-accent text-xl">{item.gain}</p>
                    <p className="text-brand-muted text-xs">/ semaine</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-brand-accent/10 text-center">
                <p className="heading-display text-white text-2xl">
                  ~10h récupérées par semaine
                </p>
                <p className="text-brand-muted text-sm mt-1">
                  Sur la base d&apos;un cabinet de 10 collaborateurs avec 150+ clients
                </p>
              </div>
            </div>

            <p className="text-brand-body text-base leading-relaxed mb-4">
              Ces 5 automatisations ne remplacent pas vos collaborateurs. Elles les libèrent du travail
              mécanique pour qu&apos;ils puissent se concentrer sur ce qui justifie leur expertise :
              le conseil, l&apos;analyse, la relation client. Le déploiement se fait progressivement,
              en commençant par l&apos;automatisation qui vous fait gagner le plus de temps.
            </p>
            <p className="text-brand-body text-base leading-relaxed">
              Comptez 5 à 10 jours ouvrés pour les 2 premières automatisations. On s&apos;adapte
              à votre logiciel comptable existant — pas besoin de tout changer.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-surface-alt border-t border-brand-accent/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-20">
          <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
            Vous dirigez un cabinet comptable ?
          </p>
          <h2 className="heading-display text-white text-[clamp(28px,4vw,44px)] mb-6">
            Identifiez vos 10 heures récupérables en 15 minutes.
          </h2>
          <p className="text-brand-body text-base leading-relaxed mb-8 max-w-xl">
            On analyse vos processus répétitifs et on vous montre précisément combien d&apos;heures
            vos collaborateurs peuvent récupérer chaque semaine — avant de commencer quoi que ce soit.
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
