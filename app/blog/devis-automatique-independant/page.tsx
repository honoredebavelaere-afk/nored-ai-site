import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Devis automatique : 2h gagnées par proposition pour les indépendants | NORED AI",
  description:
    "Formulaire → données CRM → PDF → email client. Le workflow complet pour automatiser vos devis en tant qu'indépendant. Déployable en moins d'une semaine, sans développeur.",
  keywords: [
    "devis automatique indépendant",
    "automatisation devis freelance",
    "génération devis IA",
    "workflow devis PDF automatique",
    "n8n devis",
    "automatisation proposition commerciale",
  ],
  alternates: {
    canonical: "https://www.noredai.digital/blog/devis-automatique-independant",
  },
  openGraph: {
    title: "Devis automatique : le workflow complet pour indépendants",
    description:
      "Formulaire → CRM → PDF → email. Déployable en une semaine. 2h gagnées par proposition.",
    url: "https://www.noredai.digital/blog/devis-automatique-independant",
    images: [{ url: "/nored-ai-logo.png", width: 1080, height: 1080, alt: "NORED AI" }],
  },
};

const jsonLdArticle = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Devis automatique : comment les indépendants gagnent 2h par proposition commerciale",
  description:
    "Le workflow complet pour automatiser la génération de devis : formulaire → CRM → PDF → email.",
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
  datePublished: "2026-03-05",
  dateModified: "2026-03-05",
  url: "https://www.noredai.digital/blog/devis-automatique-independant",
};

export default function ArticleDevisPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />

      {/* Header */}
      <section className="relative pt-32 lg:pt-40 pb-12 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute top-[30%] left-[5%] w-[400px] h-[400px] rounded-full bg-brand-primary/[0.04] blur-[100px]" />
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
              Indépendants
            </span>
          </div>
          <h1 className="heading-display text-white text-[clamp(32px,5vw,60px)] mb-6 leading-tight">
            Devis automatique : 2h gagnées par proposition pour les indépendants
          </h1>
          <p className="text-brand-body text-lg leading-relaxed mb-8 max-w-2xl">
            Le workflow complet. Formulaire → données client → document PDF → email automatisé.
            Déployable cette semaine.
          </p>
          <div className="flex items-center gap-6 text-[11px] text-brand-muted">
            <span>Honoré Debavelaere</span>
            <span>5 mars 2026</span>
            <span>5 min de lecture</span>
          </div>
        </div>
      </section>

      {/* Article body */}
      <section className="border-t border-brand-accent/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-16 lg:py-24">

          <p className="text-brand-body text-lg leading-relaxed mb-8">
            En tant qu&apos;indépendant, chaque proposition commerciale vous coûte du temps que vous
            ne facturez pas. Récupérer les informations client, structurer le document, le mettre en
            forme, l&apos;envoyer — en moyenne, c&apos;est <strong className="text-white">90 minutes à 2 heures par devis</strong>.
            Multiplié par 5 à 10 devis par semaine, c&apos;est une journée entière perdue.
          </p>

          <p className="text-brand-body text-base leading-relaxed mb-16">
            Ce guide décrit le workflow complet que l&apos;on déploie pour les indépendants — consultants,
            courtiers, agences — pour ramener ce temps à moins de 5 minutes par proposition.
          </p>

          {/* Le workflow */}
          <div className="mb-16">
            <h2 className="heading-display text-white text-2xl lg:text-3xl mb-8">
              Le workflow en 4 étapes
            </h2>

            <div className="space-y-6">
              {[
                {
                  step: "1",
                  title: "Le formulaire d'intake client",
                  content:
                    "Tout commence par un formulaire structuré — Tally, Typeform, ou un formulaire custom. Le prospect y renseigne ses besoins, son budget approximatif, ses délais. Ces données sont envoyées automatiquement dans votre base de données (Airtable, Notion, ou CRM) via webhook. Plus aucune saisie manuelle.",
                  detail:
                    "Astuce : un formulaire bien conçu avec des champs conditionnels peut qualifier le prospect en même temps — vous savez déjà si c'est un bon lead avant de créer le devis.",
                },
                {
                  step: "2",
                  title: "La génération du contenu par IA",
                  content:
                    "Une fois les données reçues, n8n déclenche un appel à GPT-4 avec un prompt calibré à votre offre. L'IA génère le corps de la proposition : description de la mission, méthodologie, livrables, conditions. Elle s'adapte automatiquement au profil du prospect et au type de prestation demandée.",
                  detail:
                    "Le prompt est la clé. On le construit avec vous pendant l'audit pour qu'il corresponde exactement à votre style et vos offres.",
                },
                {
                  step: "3",
                  title: "La mise en forme PDF",
                  content:
                    "Le contenu généré est injecté dans un template HTML/CSS à vos couleurs. n8n convertit automatiquement ce template en PDF avec une librairie de rendu (Puppeteer ou équivalent). Le document final est propre, professionnel, et cohérent avec votre charte graphique — chaque fois.",
                  detail:
                    "Vous définissez le template une seule fois. Ensuite, tous vos devis ont exactement le même rendu, sans effort.",
                },
                {
                  step: "4",
                  title: "L'envoi automatique au client",
                  content:
                    "Le PDF est joint à un email personnalisé (prénom, nom de l'entreprise, référence au projet) et envoyé depuis votre adresse Gmail ou Outlook. Un suivi est automatiquement créé dans votre CRM avec la date d'envoi, l'état du devis, et le prochain rappel de relance.",
                  detail:
                    "L'email d'accompagnement est lui aussi généré par IA — adapté au contexte du client, pas un template générique.",
                },
              ].map((item, i) => (
                <div key={i} className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-8 border-b border-brand-accent/10">
                  <div className="lg:col-span-1">
                    <span className="heading-display text-brand-accent text-xl">0{item.step}</span>
                  </div>
                  <div className="lg:col-span-11">
                    <h3 className="heading-display text-white text-lg mb-3">{item.title}</h3>
                    <p className="text-brand-body text-base leading-relaxed mb-4">{item.content}</p>
                    <div className="flex items-start gap-3 bg-brand-surface-alt rounded-xl px-4 py-3">
                      <span className="text-brand-accent text-xs shrink-0 mt-0.5">→</span>
                      <p className="text-brand-body text-sm italic">{item.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Temps comparaison */}
          <div className="mb-16">
            <h2 className="heading-display text-white text-2xl mb-8">
              Ce que ça change concrètement
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-brand-surface border border-brand-accent/10 rounded-2xl p-8">
                <p className="text-[10px] uppercase tracking-wider text-brand-muted mb-4">Avant automatisation</p>
                <div className="space-y-3">
                  {[
                    { task: "Récupération des infos client", time: "20 min" },
                    { task: "Rédaction du contenu", time: "45 min" },
                    { task: "Mise en forme du document", time: "30 min" },
                    { task: "Envoi et suivi", time: "15 min" },
                  ].map((row, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <span className="text-brand-body text-sm">{row.task}</span>
                      <span className="text-white text-sm font-semibold">{row.time}</span>
                    </div>
                  ))}
                  <div className="pt-3 border-t border-brand-accent/10 flex justify-between">
                    <span className="text-white font-semibold text-sm">Total</span>
                    <span className="heading-display text-white text-lg">~110 min</span>
                  </div>
                </div>
              </div>

              <div className="bg-brand-surface border border-brand-accent/25 rounded-2xl p-8">
                <p className="text-[10px] uppercase tracking-wider text-brand-accent mb-4">Après automatisation</p>
                <div className="space-y-3">
                  {[
                    { task: "Formulaire envoyé par le prospect", time: "0 min" },
                    { task: "Génération + PDF + email", time: "0 min" },
                    { task: "Votre relecture & validation", time: "3–5 min" },
                    { task: "Envoi (si pas déjà auto)", time: "0 min" },
                  ].map((row, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <span className="text-brand-body text-sm">{row.task}</span>
                      <span className={row.time === "0 min" ? "text-brand-muted text-sm" : "text-brand-accent text-sm font-semibold"}>{row.time}</span>
                    </div>
                  ))}
                  <div className="pt-3 border-t border-brand-accent/20 flex justify-between">
                    <span className="text-brand-accent font-semibold text-sm">Total</span>
                    <span className="heading-display text-brand-accent text-lg">3–5 min</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-brand-surface-alt border border-brand-accent/15 rounded-xl p-6">
              <p className="text-brand-body text-sm leading-relaxed">
                Sur 8 devis par semaine, c&apos;est <strong className="text-white">12 à 14 heures récupérées</strong> — soit
                presque 2 journées de travail. Temps que vous pouvez réinvestir en prestation facturée,
                en prospection, ou en vie hors du bureau.
              </p>
            </div>
          </div>

          {/* Stack technique */}
          <div className="mb-16">
            <h2 className="heading-display text-white text-2xl mb-6">
              La stack utilisée
            </h2>
            <p className="text-brand-body text-base leading-relaxed mb-6">
              Tout peut être déployé avec des outils gratuits ou peu coûteux. Voici la configuration
              standard qu&apos;on utilise pour les indépendants :
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  name: "n8n (self-hosted ou cloud)",
                  role: "Orchestrateur principal du workflow",
                  cost: "Gratuit (self-hosted) / ~20€/mois",
                },
                {
                  name: "OpenAI GPT-4",
                  role: "Génération du contenu IA personnalisé",
                  cost: "Pay-as-you-go, ~0.01€ par devis",
                },
                {
                  name: "Tally / Typeform",
                  role: "Formulaire d'intake client",
                  cost: "Gratuit (Tally) / 25€/mois (Typeform)",
                },
                {
                  name: "Airtable / Notion",
                  role: "Base de données et CRM léger",
                  cost: "Gratuit à 20€/mois selon usage",
                },
                {
                  name: "Puppeteer / html-pdf",
                  role: "Conversion HTML → PDF",
                  cost: "Open source, inclus dans n8n",
                },
                {
                  name: "Gmail / Outlook",
                  role: "Envoi des emails depuis votre adresse",
                  cost: "Votre abonnement existant",
                },
              ].map((tool, i) => (
                <div key={i} className="bg-brand-surface border border-brand-accent/10 rounded-xl p-5">
                  <p className="text-white text-sm font-semibold mb-1">{tool.name}</p>
                  <p className="text-brand-body text-xs mb-2">{tool.role}</p>
                  <p className="text-brand-muted text-[11px]">{tool.cost}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-l-2 border-brand-accent/40 pl-6 mb-8">
            <p className="heading-editorial text-brand-accent text-xl mb-2">
              &ldquo;La première semaine, j&apos;ai envoyé 12 devis. En temps normal, ça m&apos;aurait pris
              deux jours. Là, j&apos;ai juste relu et cliqué.&rdquo;
            </p>
            <p className="text-brand-muted text-sm">Thomas G. — Courtier en assurance, Bordeaux</p>
          </div>

          <p className="text-brand-body text-base leading-relaxed">
            Ce workflow est adaptable à n&apos;importe quel type de prestation : consultant, agence,
            courtier, designer, développeur freelance. La logique est la même. Ce qui change,
            c&apos;est le template et le prompt IA — qu&apos;on calibre ensemble pendant l&apos;audit.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-surface-alt border-t border-brand-accent/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-20">
          <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
            Prêt à déployer ?
          </p>
          <h2 className="heading-display text-white text-[clamp(28px,4vw,44px)] mb-6">
            Ce workflow peut être déployé pour vous cette semaine.
          </h2>
          <p className="text-brand-body text-base leading-relaxed mb-8 max-w-xl">
            On fait l&apos;audit de votre process actuel, on construit le workflow sur mesure,
            et on le déploie. Vous vérifiez, vous validez. Tout le reste est automatisé.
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
