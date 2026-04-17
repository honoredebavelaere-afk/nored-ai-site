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

const steps = [
  {
    num: "01",
    title: "Audit",
    duration: "15 minutes",
    description:
      "On identifie ensemble les tâches qui vous prennent du temps. On mesure combien d\u0027heures par semaine votre équipe perd sur des tâches automatisables.",
    details: [
      "Cartographie de vos outils existants",
      "Identification des tâches répétitives",
      "Calcul du temps récupérable",
      "Priorisation des automatisations par impact",
    ],
  },
  {
    num: "02",
    title: "Conception",
    duration: "2–3 jours",
    description:
      "On conçoit votre système sur mesure. Chaque workflow est pensé pour votre contexte exact, vos outils, vos process.",
    details: [
      "Architecture des workflows",
      "Connexion à vos outils via API",
      "Conception des prompts IA",
      "Plan de tests et de validation",
    ],
  },
  {
    num: "03",
    title: "Déploiement",
    duration: "5–10 jours",
    description:
      "Mise en production sur votre environnement. Formation de votre équipe incluse. Tout fonctionne dès le premier jour.",
    details: [
      "Installation et configuration",
      "Tests en conditions réelles",
      "Formation de votre équipe",
      "Documentation complète",
    ],
  },
  {
    num: "04",
    title: "Suivi",
    duration: "Continu",
    description:
      "On mesure les résultats ensemble. Si quelque chose ne fonctionne pas comme prévu, on ajuste. Votre automatisation évolue avec vos besoins.",
    details: [
      "Monitoring des performances",
      "Ajustements et optimisations",
      "Support réactif",
      "Évolutions selon vos besoins",
    ],
  },
];

const faqs = [
  {
    q: "Combien de temps faut-il pour déployer ?",
    a: "Entre 5 et 10 jours ouvrés, de l\u0027audit initial à la mise en production. Cela inclut la configuration, les tests, et la formation de votre équipe.",
  },
  {
    q: "Quels outils intégrez-vous ?",
    a: "Tous les outils qui disposent d\u0027une API : CRM, messageries, outils de gestion, ERP, Google Workspace, Slack, Notion, et des centaines d\u0027autres.",
  },
  {
    q: "Mes données sont-elles sécurisées ?",
    a: "Oui. Solutions conformes au RGPD, hébergées en Europe. Vos données ne transitent pas par des tiers non autorisés.",
  },
  {
    q: "Est-ce que je peux voir une démonstration ?",
    a: "Oui. L\u0027appel découverte de 15 minutes inclut une démonstration personnalisée basée sur vos process réels.",
  },
  {
    q: "Et si je veux arrêter ?",
    a: "Vos automatisations vous appartiennent. Si vous arrêtez, tout reste en place et continue de fonctionner.",
  },
];

export default function MethodeContent() {
  return (
    <>
      {/* Header */}
      <section className="relative pt-32 lg:pt-40 pb-16 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute top-[25%] right-[15%] w-[400px] h-[400px] rounded-full bg-brand-accent/[0.04] blur-[120px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p
              variants={fadeUp}
              className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-6"
            >
              Méthode
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="heading-display text-white text-[clamp(40px,7vw,80px)] max-w-3xl"
            >
              Du sur-mesure, pas du template.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-brand-body text-lg lg:text-xl max-w-2xl mt-8 leading-relaxed"
            >
              On ne vend pas de logiciel. On construit des automatisations adaptées
              à votre façon de travailler, sur vos outils.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Steps */}
      <section className="border-t border-brand-accent/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {steps.map((step, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 py-16 border-b border-brand-accent/10 last:border-b-0"
              >
                {/* Left — Number + title */}
                <div className="lg:col-span-4">
                  <span className="heading-display text-brand-accent/15 text-[100px] lg:text-[140px] leading-none block -mb-6 select-none">
                    {step.num}
                  </span>
                  <h2 className="heading-display text-white text-[28px] lg:text-[36px] mb-2">
                    {step.title}
                  </h2>
                  <span className="heading-editorial text-brand-accent text-base">
                    {step.duration}
                  </span>
                </div>

                {/* Right — Description + details */}
                <div className="lg:col-span-7 lg:col-start-6">
                  <p className="text-brand-body text-base lg:text-lg leading-relaxed mb-8">
                    {step.description}
                  </p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {step.details.map((d, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2 shrink-0" />
                        <span className="text-white text-sm">{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-brand-surface-alt border-y border-brand-accent/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="mb-16">
              <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
                FAQ
              </p>
              <h2 className="heading-display text-white text-[clamp(32px,5vw,48px)]">
                Questions fréquentes.
              </h2>
            </motion.div>

            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-12 py-8 border-b border-brand-accent/10 last:border-b-0"
              >
                <div className="md:col-span-5">
                  <h3 className="text-white font-semibold text-base">{faq.q}</h3>
                </div>
                <div className="md:col-span-7">
                  <p className="text-brand-body text-base leading-relaxed">{faq.a}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Garanties */}
      <section className="border-t border-brand-accent/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="mb-12">
              <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
                Nos engagements
              </p>
              <h2 className="heading-display text-white text-[clamp(32px,5vw,48px)] max-w-2xl">
                Des outils fiables. Des résultats mesurables.
              </h2>
              <p className="text-brand-body text-lg mt-6 max-w-2xl leading-relaxed">
                On utilise des outils open-source de référence — robustes, maintenus, et conformes RGPD.
                Votre automatisation ne dépend pas d&apos;un gadget qui peut disparaître demain.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Vos outils, pas les nôtres",
                  desc: "On se connecte à ce que vous utilisez déjà — Gmail, Outlook, votre CRM, Slack, Notion, HubSpot, et des centaines d\u0027autres. Aucun changement d\u0027habitude pour vos équipes.",
                },
                {
                  title: "Open-source et pérenne",
                  desc: "Les moteurs qui font tourner vos automatisations sont open-source, auto-hébergeables, et maintenus par des communautés actives. Pas de dépendance à un éditeur unique.",
                },
                {
                  title: "Hébergement européen, conforme RGPD",
                  desc: "Vos données restent en Europe. Les automatisations sont conçues pour respecter les réglementations françaises et européennes sur la protection des données.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-brand-surface border border-brand-accent/20 rounded-2xl p-8"
                >
                  <h3 className="heading-display text-white text-lg mb-4">{item.title}</h3>
                  <p className="text-brand-body text-base leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
          <motion.div
            className="text-center max-w-2xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="heading-display text-white text-[clamp(32px,5vw,52px)] mb-6">
              Prêt à commencer ?
            </h2>
            <p className="text-brand-body text-base lg:text-lg leading-relaxed mb-10">
              L&apos;audit est gratuit, dure 15 minutes, et sans engagement.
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
