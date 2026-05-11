"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};
const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

export default function AboutContent() {
  return (
    <>
      {/* Header */}
      <section className="relative pt-32 lg:pt-40 pb-16 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute top-[30%] left-[10%] w-[400px] h-[400px] rounded-full bg-brand-primary/[0.05] blur-[120px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p
              variants={fadeUp}
              className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-6"
            >
              À propos
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="heading-display text-white text-[clamp(40px,7vw,80px)] max-w-3xl"
            >
              Le temps est la ressource la plus précieuse.
            </motion.h1>

            <motion.div
              variants={fadeUp}
              className="mt-10 lg:mt-12 max-w-2xl"
            >
              <p className="text-brand-body text-base lg:text-lg leading-relaxed">
                <strong className="text-white font-semibold">
                  NORED AI est une agence française d&apos;automatisation par intelligence artificielle pour PME, fondée en 2025 par Honoré Debavelaere.
                </strong>
              </p>
              <p className="text-brand-body text-base lg:text-lg leading-relaxed mt-4">
                L&apos;agence aide les dirigeants à récupérer 2 heures par jour en automatisant les tâches répétitives. Devis, relances, saisie CRM, suivi clients, collecte de pièces. Sans changer leurs outils.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Photo + Story */}
      <section className="border-t border-brand-accent/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-32">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="lg:col-span-5">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                <Image
                  src="/honore.jpg"
                  alt="Honoré Debavelaere, fondateur de NORED AI"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-transparent" />
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="lg:col-span-6 lg:col-start-7">
              <h2 className="heading-display text-white text-[28px] lg:text-[36px] mb-2">
                Honoré Debavelaere
              </h2>
              <p className="heading-editorial text-brand-accent text-lg mb-8">
                Fondateur de NORED AI
              </p>

              <div className="space-y-5 text-brand-body text-base leading-relaxed">
                <p>
                  J&apos;ai 19 ans. À 16 ans, j&apos;ai lancé mon premier business d&apos;achat-revente —
                  import depuis la Chine, revente sur Vinted et les marketplaces françaises.
                  Ça a marché. Assez pour générer 20&nbsp;000€ de CA. Pas assez pour que ça
                  soit tenable.
                </p>
                <p>
                  Le problème ? Je passais des heures à faire des choses que j&apos;aurais pu
                  automatiser : suivre les commandes, envoyer les confirmations, gérer les
                  relances. J&apos;ai commencé à automatiser mes propres process, un par un.
                  Et j&apos;ai compris que c&apos;était là que se jouait le vrai levier.
                </p>
                <p>
                  Ce n&apos;est pas l&apos;achat-revente qui m&apos;a passionné. C&apos;est
                  l&apos;automatisation elle-même — ce moment où une tâche qui prenait
                  2 heures disparaît complètement du quotidien. J&apos;ai creusé n8n,
                  les APIs, l&apos;IA. Et j&apos;ai réalisé que la plupart des entreprises
                  n&apos;avaient jamais eu l&apos;occasion d&apos;automatiser ce qu&apos;elles
                  font à la main depuis des années.
                </p>
                <p className="text-white font-medium text-lg">
                  NORED AI existe pour ça. Construire ce que vous n&apos;avez pas eu le temps de
                  construire vous-même.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6">
                {[
                  { value: "3 ans", label: "d\u0027entrepreneuriat" },
                  { value: "5–10j", label: "de déploiement" },
                  { value: "Sur mesure", label: "toujours" },
                ].map((item, i) => (
                  <div key={i}>
                    <span className="heading-display text-brand-accent text-xl lg:text-2xl">
                      {item.value}
                    </span>
                    <p className="text-brand-muted text-xs mt-1">{item.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-brand-surface-alt border-y border-brand-accent/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p
              variants={fadeUp}
              className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-12"
            >
              Ce qui me guide
            </motion.p>

            {[
              {
                title: "Simplicité d\u0027abord",
                text: "La solution la plus simple qui fonctionne est toujours la meilleure. Pas d\u0027usine à gaz, pas de complexité inutile.",
              },
              {
                title: "ROI mesurable",
                text: "Chaque automatisation a un impact quantifiable. Si je ne peux pas vous montrer le temps gagné, je ne vous la vends pas.",
              },
              {
                title: "Vos outils, pas les miens",
                text: "On s\u0027intègre à ce que vous utilisez déjà. Pas de migration, pas de changement d\u0027habitude. Vos équipes ne voient que le résultat.",
              },
            ].map((v, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-12 py-8 border-b border-brand-accent/10 last:border-b-0"
              >
                <div className="md:col-span-1">
                  <span className="heading-display text-brand-accent/30 text-xl">
                    0{i + 1}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="heading-display text-white text-xl">{v.title}</h3>
                </div>
                <div className="md:col-span-7">
                  <p className="text-brand-body text-base leading-relaxed">{v.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-brand-accent/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p
              variants={fadeUp}
              className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-6"
            >
              Questions fréquentes
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="heading-display text-white text-[clamp(28px,4vw,44px)] max-w-3xl mb-12 lg:mb-16"
            >
              Tout ce qu&apos;il faut savoir sur NORED AI.
            </motion.h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
              {[
                {
                  q: "Qu'est-ce que NORED AI ?",
                  a: "NORED AI est une agence française d'automatisation par intelligence artificielle pour PME, fondée en 2025 par Honoré Debavelaere. L'agence aide les dirigeants à récupérer 2 heures par jour en automatisant les tâches répétitives (devis, relances, saisie CRM, suivi clients) sans changer leurs outils.",
                },
                {
                  q: "Qui dirige NORED AI ?",
                  a: "NORED AI est dirigée par son fondateur unique Honoré Debavelaere, entrepreneur français de 19 ans spécialisé en automatisation par intelligence artificielle. Il opère sous le statut de micro-entrepreneur.",
                },
                {
                  q: "Que fait concrètement NORED AI ?",
                  a: "NORED AI conçoit et déploie des automatisations sur mesure pour les PME : génération automatique de devis et propositions, relances clients, qualification de leads, saisie automatisée dans le CRM après un appel, collecte de pièces, onboarding client. Chaque mission est mesurée en temps récupéré.",
                },
                {
                  q: "Où est basée NORED AI ?",
                  a: "NORED AI est une entreprise française. L'agence intervient à distance auprès de PME partout en France. Les rendez-vous se font en visioconférence ou sur site selon la situation du client.",
                },
                {
                  q: "Comment contacter NORED AI ?",
                  a: "Vous pouvez contacter NORED AI via la page contact du site noredai.digital, par email à honore@noredai.digital, ou via LinkedIn en envoyant un message à Honoré Debavelaere. Le premier appel de cadrage de 15 minutes est gratuit.",
                },
                {
                  q: "Pour qui travaille NORED AI ?",
                  a: "NORED AI travaille avec des dirigeants de PME françaises de 2 à 50 personnes : courtiers en assurance indépendants, cabinets comptables, agences immobilières, cabinets de conseil et services B2B. Le profil type est une équipe rentable qui passe trop de temps sur des tâches répétitives.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 py-6 border-b border-brand-accent/10 last:border-b-0"
                >
                  <div className="lg:col-span-5">
                    <h3 className="heading-editorial text-white text-xl lg:text-2xl">
                      {item.q}
                    </h3>
                  </div>
                  <div className="lg:col-span-7">
                    <p className="text-brand-body text-base leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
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
              Envie d&apos;en discuter ?
            </h2>
            <p className="text-brand-body text-base lg:text-lg leading-relaxed mb-10">
              15 minutes pour comprendre vos enjeux et voir si on peut vous aider.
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
