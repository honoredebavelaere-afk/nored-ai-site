"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const solutions = [
  {
    num: "01",
    title: "CRM rempli après chaque appel",
    subtitle: "Vos outils se mettent à jour tout seuls.",
    paragraphs: [
      "Après chaque appel, chaque email, chaque formulaire reçu — les données sont extraites, structurées et injectées dans vos outils automatiquement.",
      "Plus de copier-coller entre 5 logiciels. Plus de saisie manuelle. Vos bases sont à jour en temps réel, sans intervention humaine.",
    ],
    useCases: [
      "Remplissage CRM automatique après un appel",
      "Synchronisation entre outils métier",
      "Extraction de données depuis des emails ou PDFs",
    ],
  },
  {
    num: "02",
    title: "Documents générés en 2 minutes",
    subtitle: "Devis, propositions, comptes-rendus — formatés à votre image.",
    paragraphs: [
      "À partir de vos données existantes, un document professionnel est généré et envoyé automatiquement. Devis, proposition commerciale, rapport, compte-rendu — selon ce que vous produisez.",
      "Ce qui prenait 30 minutes de mise en forme se fait en un clic. La forme est constante, le fond est adapté à chaque client.",
    ],
    useCases: [
      "Devis auto-générés depuis un formulaire ou un appel",
      "Propositions commerciales personnalisées",
      "Rapports ou comptes-rendus post-réunion",
    ],
  },
  {
    num: "03",
    title: "Relances qui partent sans y penser",
    subtitle: "Chaque mail sans réponse est suivi automatiquement.",
    paragraphs: [
      "Un prospect ne répond pas ? Une relance personnalisée part au bon moment, avec le bon angle, sans que vous ayez à y penser. Zéro charge mentale.",
      "Pas de templates génériques. Chaque message reprend le contexte réel de l'échange — le prénom, l'objet discuté, le timing. Vos prospects ont l'impression que vous les suivez personnellement.",
    ],
    useCases: [
      "Relances post-devis avec timing automatique",
      "Suivi post-rendez-vous personnalisé",
      "Séquence de nurturing sur prospects froids",
    ],
  },
  {
    num: "04",
    title: "Collecte de documents simplifiée",
    subtitle: "Un portail dédié. Vos clients déposent, vous recevez.",
    paragraphs: [
      "Fini les allers-retours par email pour récupérer des pièces. Vos clients reçoivent un lien sécurisé, déposent leurs documents, et vous êtes notifié automatiquement.",
      "Les fichiers sont classés, nommés, et rangés dans le bon dossier sans intervention manuelle. Votre dossier est complet dès le premier contact.",
    ],
    useCases: [
      "Collecte de pièces justificatives clients",
      "Dépôt de documents pour constitution de dossier",
      "Relance automatique si des pièces manquent",
    ],
  },
  {
    num: "05",
    title: "Opportunités détectées dans votre portefeuille",
    subtitle: "L'IA analyse vos clients existants et remonte les signaux.",
    paragraphs: [
      "Votre base clients contient des opportunités que vous n'avez pas le temps d'identifier manuellement. L'IA analyse les contrats, les échéances, les profils — et vous signale quand c'est le bon moment pour reprendre contact.",
      "Un client dont le contrat arrive à échéance, une famille qui a eu un enfant, un assuré sous-couvert — autant de signaux exploitables, remontés automatiquement.",
    ],
    useCases: [
      "Détection d'échéances et opportunités de renouvellement",
      "Identification de clients à réengager",
      "Alertes cross-sell selon le profil client",
    ],
  },
];

export default function SolutionsContent() {
  return (
    <>
      {/* Header */}
      <section className="relative pt-32 lg:pt-40 pb-16 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] rounded-full bg-brand-primary/[0.05] blur-[130px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p
              variants={fadeUp}
              className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-6"
            >
              Exemples d&apos;automatisation
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="heading-display text-white text-[clamp(40px,7vw,80px)] max-w-4xl"
            >
              Ce qu&apos;on peut automatiser pour vous.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-brand-body text-lg lg:text-xl max-w-2xl mt-8 leading-relaxed"
            >
              Voici quelques exemples de ce qu&apos;on déploie — mais chaque mission part de vos
              process réels. Si vous avez une tâche répétitive, on peut probablement l&apos;automatiser.
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="text-brand-muted text-sm max-w-2xl mt-4"
            >
              Connecté à vos outils existants · Déployé en moins de 10 jours · Garanti résultat
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Solutions */}
      {solutions.map((s, i) => (
        <section
          key={i}
          className={`border-t border-brand-accent/10 ${
            i % 2 === 1 ? "bg-brand-surface-alt" : ""
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
            >
              {/* Number + title */}
              <motion.div
                variants={fadeUp}
                className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-2 lg:col-start-8" : ""}`}
              >
                <span className="heading-display text-brand-accent/15 text-[120px] lg:text-[160px] leading-none block -mb-8 select-none">
                  {s.num}
                </span>
                <h2 className="heading-display text-white text-[28px] lg:text-[36px] mb-3">
                  {s.title}
                </h2>
                <p className="heading-editorial text-brand-accent text-lg lg:text-xl">
                  {s.subtitle}
                </p>
              </motion.div>

              {/* Content */}
              <motion.div
                variants={fadeUp}
                className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}
              >
                <div className="space-y-4 mb-10">
                  {s.paragraphs.map((p, j) => (
                    <p key={j} className="text-brand-body text-base leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-muted mb-4">
                    Exemples d&apos;application
                  </p>
                  <ul className="space-y-3">
                    {s.useCases.map((uc, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2 shrink-0" />
                        <span className="text-white text-sm">{uc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* Sur mesure banner */}
      <section className="border-t border-brand-accent/10 bg-brand-surface-alt">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="lg:col-span-7">
              <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
                Tout est sur mesure
              </p>
              <h2 className="heading-display text-white text-[clamp(24px,3.5vw,36px)] mb-4">
                Ces exemples ne sont pas votre liste.
              </h2>
              <p className="text-brand-body text-base lg:text-lg leading-relaxed">
                Chaque mission commence par un audit de vos process réels — pas par un catalogue
                d&apos;offres. Ce qu&apos;on automatise dépend de ce qui vous coûte du temps, pas
                de ce qu&apos;on a déjà fait ailleurs.
              </p>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <div className="space-y-3">
                {[
                  "On part de vos outils actuels",
                  "On automatise ce qui vous coûte le plus",
                  "On déploie uniquement ce qui marche pour vous",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2 shrink-0" />
                    <span className="text-white text-base">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-brand-accent/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
          <motion.div
            className="text-center max-w-2xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="heading-display text-white text-[clamp(32px,5vw,52px)] mb-6">
              Un besoin spécifique ?
            </h2>
            <p className="text-brand-body text-base lg:text-lg leading-relaxed mb-10">
              Chaque entreprise est différente. Décrivez votre process —
              on vous dit en 15 minutes si on peut l&apos;automatiser.
            </p>
            <Link
              href="/contact"
              className="group bg-brand-primary text-white px-10 py-5 rounded-full font-semibold text-[13px] uppercase tracking-wider hover:bg-brand-accent transition-all duration-300 inline-flex items-center gap-3"
            >
              Réserver un appel
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
