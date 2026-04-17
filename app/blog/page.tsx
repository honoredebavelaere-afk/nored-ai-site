import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog — Automatisation IA pour PME et indépendants | NORED AI",
  description:
    "Conseils pratiques sur l'automatisation IA : comment les PME, courtiers et indépendants récupèrent des heures chaque semaine sans changer leurs outils.",
  keywords: [
    "automatisation IA PME",
    "automatisation courtier assurance",
    "n8n automatisation",
    "gain de temps entreprise",
    "blog automatisation",
    "nored AI blog",
  ],
  alternates: { canonical: "https://www.noredai.digital/blog" },
  openGraph: {
    title: "Blog NORED AI — Automatisation IA pour PME",
    description:
      "Conseils pratiques sur l'automatisation IA. Cas concrets, tutoriels, et retours d'expérience.",
    url: "https://www.noredai.digital/blog",
    images: [{ url: "/nored-ai-logo.png", width: 1080, height: 1080, alt: "NORED AI Blog" }],
  },
};

const articles = [
  {
    slug: "automatisation-cabinet-comptable",
    category: "Comptabilité",
    title: "Cabinet comptable : 5 automatisations pour gagner 10h par semaine",
    excerpt:
      "Saisie de factures, relances de pièces manquantes, rapports mensuels, classement de documents, tâches de fin de mois : les 5 automatisations concrètes qui libèrent vos collaborateurs du travail mécanique.",
    readTime: "7 min",
    date: "22 mars 2026",
  },
  {
    slug: "automatisation-vs-embauche",
    category: "Stratégie",
    title: "Automatisation vs embauche : le calcul que les PME ne font jamais",
    excerpt:
      "Salaire, charges, formation, management : le vrai coût d'un recrutement comparé à l'automatisation des mêmes tâches. Chiffres concrets et framework de décision pour PME françaises.",
    readTime: "8 min",
    date: "20 mars 2026",
  },
  {
    slug: "courtier-assurance-automatisation",
    category: "Courtage",
    title: "Comment un courtier en assurance peut récupérer 8h par semaine grâce à l'automatisation",
    excerpt:
      "Génération de devis, relances clients, suivi dossiers : les 3 tâches que tout courtier indépendant fait encore à la main et qu'on peut automatiser en moins d'une semaine.",
    readTime: "6 min",
    date: "18 mars 2026",
  },
  {
    slug: "pme-automatisation-ia",
    category: "PME",
    title: "Les 5 automatisations IA que toute PME devrait mettre en place en 2026",
    excerpt:
      "Sans changer vos outils, sans recruter un développeur. Un état des lieux des automatisations les plus rentables pour les petites et moyennes entreprises françaises.",
    readTime: "8 min",
    date: "12 mars 2026",
  },
  {
    slug: "devis-automatique-independant",
    category: "Indépendants",
    title: "Devis automatique : comment les indépendants gagnent 2h par proposition commerciale",
    excerpt:
      "Formulaire → données CRM → document PDF → email client. Un workflow complet que vous pouvez déployer cette semaine pour ne plus jamais formater un devis manuellement.",
    readTime: "5 min",
    date: "5 mars 2026",
  },
];

export default function BlogPage() {
  return (
    <>
      {/* Header */}
      <section className="relative pt-32 lg:pt-40 pb-16 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute top-[30%] right-[15%] w-[500px] h-[500px] rounded-full bg-brand-primary/[0.04] blur-[120px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-6">
            Blog
          </p>
          <h1 className="heading-display text-white text-[clamp(40px,7vw,72px)] max-w-3xl">
            Ce qu&apos;on automatise. Ce qu&apos;on apprend.
          </h1>
          <p className="text-brand-body text-lg max-w-xl mt-6 leading-relaxed">
            Cas concrets, workflows testés, retours terrain. Pour les PME et indépendants qui
            veulent récupérer du temps sans se noyer dans la technique.
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="border-t border-brand-accent/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="space-y-0">
            {articles.map((article, i) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="group block py-10 border-b border-brand-accent/10 hover:border-brand-accent/30 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-start">
                  <div className="lg:col-span-1">
                    <span className="heading-display text-brand-accent/25 text-lg">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="lg:col-span-2">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-accent">
                        {article.category}
                      </span>
                      <span className="text-[11px] text-brand-muted">{article.date}</span>
                      <span className="text-[11px] text-brand-muted">{article.readTime} de lecture</span>
                    </div>
                  </div>
                  <div className="lg:col-span-7">
                    <h2 className="heading-display text-white text-xl lg:text-2xl group-hover:text-brand-accent transition-colors duration-300 mb-3">
                      {article.title}
                    </h2>
                    <p className="text-brand-body text-sm leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="lg:col-span-2 flex lg:justify-end items-start">
                    <span className="text-[11px] text-brand-muted group-hover:text-white transition-colors uppercase tracking-wider flex items-center gap-2">
                      Lire
                      <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-surface-alt border-t border-brand-accent/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
              Vous reconnaissez vos tâches ?
            </p>
            <h2 className="heading-display text-white text-[clamp(28px,4vw,44px)] mb-6">
              Calculez combien d&apos;heures vous perdez chaque semaine.
            </h2>
            <p className="text-brand-body text-base leading-relaxed mb-8">
              15 minutes d&apos;appel. On identifie ensemble les 2-3 tâches que vous automatiseriez
              en priorité et on calcule le gain concret.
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
        </div>
      </section>
    </>
  );
}
