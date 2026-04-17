"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Check, Shield } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <SolutionsTeaser />
      <CaseStudy />
      <Testimonial />
      <SocialProof />
      <Pricing />
      <AboutTeaser />
      <LeadMagnet />
      <CTA />
    </>
  );
}

/* ═══════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════ */
function Hero() {
  const tasks = [
    { time: "45 min", task: "Saisie de données après chaque appel" },
    { time: "30 min", task: "Rédaction des emails de suivi" },
    { time: "25 min", task: "Création de devis et propositions" },
    { time: "20 min", task: "Copier-coller entre vos outils" },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute top-[10%] right-[5%] w-[600px] h-[600px] rounded-full bg-brand-primary/[0.06] blur-[150px]" />
      <div className="absolute bottom-[15%] left-[15%] w-[300px] h-[300px] rounded-full bg-brand-accent/[0.04] blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-28 pb-20 lg:pt-32 lg:pb-24">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          {/* Left */}
          <motion.div variants={fadeUp}>
            <h1 className="mb-6">
              <span className="heading-display text-white text-[clamp(44px,7vw,96px)] block leading-[0.85]">
                Vos équipes
              </span>
              <span className="heading-display text-white text-[clamp(44px,7vw,96px)] block leading-[0.85]">
                perdent
              </span>
              <span className="heading-editorial text-brand-accent text-[clamp(48px,7.5vw,108px)] block leading-[0.85]">
                2 heures
              </span>
              <span className="heading-display text-white text-[clamp(44px,7vw,96px)] block leading-[0.85]">
                par jour.
              </span>
            </h1>

            <p className="text-brand-body text-lg leading-relaxed max-w-md mb-2">
              Saisie manuelle, emails répétitifs, devis formatés à la main.
              On automatise tout ça — déployé en 5 jours, sur vos outils.
            </p>

            <p className="text-brand-muted text-xs uppercase tracking-[0.2em] mb-8">
              Pour les PME · Courtiers · Cabinets · Indépendants
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-8">
              <Link
                href="/contact"
                className="group bg-brand-primary text-white px-8 py-4 rounded-full font-semibold text-[13px] uppercase tracking-wider hover:bg-brand-accent transition-colors duration-300 inline-flex items-center gap-3"
              >
                Réserver l&apos;appel gratuit
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
              <Link
                href="/solutions"
                className="text-brand-muted text-[13px] hover:text-white transition-colors border border-brand-accent/20 px-7 py-4 rounded-full uppercase tracking-widest hover:border-brand-accent/40"
              >
                Voir les solutions
              </Link>
            </div>

            <div className="flex items-center gap-5 text-brand-muted text-sm">
              <span>Gratuit</span>
              <span className="w-px h-3 bg-brand-accent/25" />
              <span>Sans engagement</span>
              <span className="w-px h-3 bg-brand-accent/25" />
              <span>Résultat en 1 semaine</span>
            </div>
          </motion.div>

          {/* Right — task breakdown */}
          <motion.div variants={fadeUp}>
            <div className="border border-brand-accent/20 rounded-2xl p-6 lg:p-8 bg-brand-surface/50 backdrop-blur-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-brand-muted mb-5">
                Ce que vos équipes font à la main chaque jour
              </p>

              <div className="space-y-0">
                {tasks.map((t, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 py-3.5 border-b border-brand-accent/15 last:border-b-0"
                  >
                    <span className="heading-display text-brand-accent/60 text-lg w-[72px] shrink-0 text-right">
                      {t.time}
                    </span>
                    <span className="w-px h-4 bg-brand-accent/20 shrink-0" />
                    <span className="text-white text-base">{t.task}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-5 border-t border-brand-accent/20 flex items-baseline justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="heading-display text-white text-3xl">2h</span>
                  <span className="text-brand-muted text-sm">/ jour / personne</span>
                </div>
                <span className="heading-editorial text-brand-accent text-sm">
                  automatisables
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="w-5 h-5 text-brand-accent/30" aria-hidden="true" />
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   MANIFESTO
   ═══════════════════════════════════════════ */
function Manifesto() {
  return (
    <section className="border-y border-brand-accent/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="max-w-4xl"
        >
          <p className="heading-editorial text-[clamp(22px,3.5vw,44px)] text-white leading-[1.25]">
            Chaque jour, vos équipes copient des données,
            rédigent les mêmes emails, remplissent des champs.{" "}
            <span className="text-brand-accent">
              Pas parce qu&apos;elles manquent de compétences
            </span>{" "}
            — parce que personne n&apos;a encore automatisé ce travail.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <div className="w-10 h-[2px] bg-brand-accent" />
            <p className="text-brand-muted text-base">
              On conçoit les automatisations qui font disparaître ces tâches — connectées à vos outils, déployées en 5 à 10 jours.
            </p>
          </div>
          <Link
            href="/methode"
            className="group inline-flex items-center gap-2 text-brand-accent text-sm font-semibold uppercase tracking-wider mt-6 hover:text-white transition-colors"
          >
            Voir comment ça marche
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SOLUTIONS TEASER
   ═══════════════════════════════════════════ */
function SolutionsTeaser() {
  const solutions = [
    {
      num: "01",
      title: "CRM rempli après chaque appel",
      desc: "Vos outils se mettent à jour tout seuls après chaque interaction client. Plus de saisie manuelle.",
      result: "−45 min/jour de saisie",
    },
    {
      num: "02",
      title: "Devis et propositions en 2 minutes",
      desc: "Devis, propositions commerciales, rapports — générés automatiquement à partir de vos données existantes.",
      result: "30 min → 2 min par document",
    },
    {
      num: "03",
      title: "Emails de suivi envoyés sans y penser",
      desc: "Follow-ups, relances, comptes-rendus — rédigés et envoyés automatiquement après chaque échange.",
      result: "0 email de suivi manqué",
    },
    {
      num: "04",
      title: "Votre marché résumé chaque matin",
      desc: "Concurrents, prospects, tendances sectorielles — un briefing dans votre boîte mail chaque matin.",
      result: "Briefing quotidien en 2 min",
    },
    {
      num: "05",
      title: "Leads triés et scorés avant le premier contact",
      desc: "Scoring, enrichissement, tri automatique — vos équipes contactent les bons prospects au bon moment.",
      result: "+40% de taux de conversion",
    },
  ];

  return (
    <section className="section-divider">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div className="lg:col-span-5">
            <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
              Solutions
            </p>
            <h2 className="heading-display text-white text-[clamp(36px,5vw,56px)]">
              Ce qu&apos;on automatise
              <br />
              pour les PME.
            </h2>
          </div>
          <div className="lg:col-span-7 flex items-end">
            <p className="text-brand-body text-lg max-w-md leading-relaxed">
              Cinq automatisations qui font gagner du temps dès la première semaine.
              Connectées à ce que vous utilisez déjà.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          {solutions.map((s, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-7 border-b border-brand-accent/15 last:border-b-0 hover:border-brand-accent/30 transition-colors"
            >
              <div className="md:col-span-1">
                <span className="heading-display text-brand-accent/30 text-2xl group-hover:text-brand-accent/60 transition-colors">
                  {s.num}
                </span>
              </div>
              <div className="md:col-span-4">
                <h3 className="heading-display text-white text-xl lg:text-2xl group-hover:text-brand-accent transition-colors duration-300">
                  {s.title}
                </h3>
              </div>
              <div className="md:col-span-4">
                <p className="text-brand-body text-base leading-relaxed">{s.desc}</p>
              </div>
              <div className="md:col-span-3 flex items-center justify-end">
                <span className="text-sm text-brand-accent font-semibold bg-brand-primary/10 border border-brand-accent/20 px-4 py-2 rounded-full">
                  {s.result}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-10 flex flex-wrap items-center gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <Link
            href="/solutions"
            className="group inline-flex items-center gap-3 text-brand-accent text-sm font-semibold uppercase tracking-wider hover:text-white transition-colors"
          >
            Voir toutes les solutions en détail
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="text-brand-muted text-sm hover:text-white transition-colors border border-brand-accent/20 px-5 py-2.5 rounded-full hover:border-brand-accent/40"
          >
            Voir si mon process peut être automatisé →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   CASE STUDY — Benout/Trackerz
   ═══════════════════════════════════════════ */
function CaseStudy() {
  return (
    <section className="bg-brand-surface-alt border-y border-brand-accent/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="mb-14">
            <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
              Étude de cas
            </p>
            <h2 className="heading-display text-white text-[clamp(32px,5vw,52px)]">
              100 conversations qualifiées par jour.
              <br />
              <span className="heading-editorial text-brand-accent text-[clamp(28px,4vw,44px)]">
                Automatiquement.
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16"
          >
            {/* Left — Stats */}
            <div className="lg:col-span-4">
              <div className="grid grid-cols-3 lg:grid-cols-1 gap-6">
                {[
                  { value: "100", label: "conversations/jour", sub: "qualifiées automatiquement" },
                  { value: "×5", label: "capacité de traitement", sub: "vs qualification manuelle" },
                  { value: "0", label: "lead oublié", sub: "relances automatiques incluses" },
                ].map((stat, i) => (
                  <div key={i} className="lg:py-6 lg:border-b lg:border-brand-accent/15 last:border-b-0">
                    <span className="heading-display text-brand-accent text-3xl lg:text-4xl">{stat.value}</span>
                    <p className="text-white text-base font-semibold mt-1">{stat.label}</p>
                    <p className="text-brand-muted text-sm mt-0.5">{stat.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Story */}
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="space-y-5 text-brand-body text-base leading-relaxed">
                <p>
                  <strong className="text-white">Le problème :</strong> un entrepreneur dans la formation en ligne
                  recevait plus de 100 messages de prospects par jour. Impossible de tous les qualifier
                  manuellement — les meilleurs leads passaient entre les mailles du filet, et des heures
                  entières partaient dans le tri.
                </p>
                <p>
                  <strong className="text-white">Ce qu&apos;on a déployé :</strong> un système de qualification
                  automatique. Chaque prospect est analysé par l&apos;IA, scoré selon les critères du client,
                  classé par niveau d&apos;intérêt, et relancé automatiquement. Les leads chauds remontent
                  en priorité — les autres reçoivent une séquence de nurturing personnalisée.
                </p>
                <p>
                  <strong className="text-white">Le résultat :</strong> tout le temps récupéré a été réinvesti
                  dans la création de contenu — ce qui génère encore plus de leads, tous qualifiés
                  automatiquement. Un cercle vertueux.
                </p>
              </div>

              <div className="mt-8 border-l-2 border-brand-accent/40 pl-6">
                <p className="heading-editorial text-white text-lg lg:text-xl leading-relaxed">
                  &ldquo;L&apos;automatisation m&apos;a libéré des heures que je passe maintenant à créer
                  du contenu. Plus j&apos;en fais, plus les leads arrivent — et ils sont tous qualifiés
                  avant même que je les contacte.&rdquo;
                </p>
                <p className="text-brand-muted text-sm mt-3">
                  Entrepreneur, formation en ligne — Paris
                </p>
              </div>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 text-brand-accent text-sm font-semibold uppercase tracking-wider mt-8 hover:text-white transition-colors"
              >
                Obtenir le même résultat
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   TESTIMONIAL
   ═══════════════════════════════════════════ */
function Testimonial() {
  return (
    <section className="border-y border-brand-accent/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          {/* Quote */}
          <motion.div variants={fadeUp} className="lg:col-span-8">
            <span className="heading-editorial text-brand-accent/30 text-[80px] leading-none block -mb-4 select-none">
              &ldquo;
            </span>
            <blockquote className="heading-editorial text-white text-[clamp(20px,3vw,32px)] leading-[1.3] max-w-3xl">
              Avant, je passais presque 2 heures par jour à saisir mes données clients et rédiger
              mes emails de relance à la main. NORED AI a tout automatisé en une semaine.
              Aujourd&apos;hui{" "}
              <span className="text-brand-accent">
                je traite 40% de dossiers en plus sans avoir embauché personne.
              </span>
            </blockquote>
            <div className="mt-8 flex items-center gap-5">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center text-white text-base font-semibold shrink-0">
                TG
              </div>
              <div>
                <p className="text-white text-base font-semibold">Thomas G.</p>
                <p className="text-brand-muted text-sm">Courtier en assurance indépendant · Bordeaux</p>
              </div>
            </div>
          </motion.div>

          {/* Key metric */}
          <motion.div
            variants={fadeUp}
            className="lg:col-span-4 border border-brand-accent/20 rounded-2xl p-8 text-center bg-brand-surface/40"
          >
            <span className="heading-display text-white text-[72px] lg:text-[88px] leading-none">
              +40%
            </span>
            <p className="heading-editorial text-brand-accent text-lg mt-2">
              de dossiers traités
            </p>
            <p className="text-brand-muted text-sm mt-3 leading-relaxed">
              Sans embauche supplémentaire. En récupérant le temps perdu sur les tâches répétitives.
            </p>
            <Link
              href="/contact"
              className="group mt-6 inline-flex items-center gap-2 text-brand-accent text-sm font-semibold uppercase tracking-wider hover:text-white transition-colors"
            >
              Obtenir le même résultat
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SOCIAL PROOF — Stats
   ═══════════════════════════════════════════ */
function SocialProof() {
  return (
    <section className="border-y border-brand-accent/15 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/[0.03] via-transparent to-brand-accent/[0.03]" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          {[
            { value: "5–10", unit: "jours", label: "de déploiement" },
            { value: "2h", unit: "", label: "récupérées par jour" },
            { value: "0", unit: "", label: "changement d\u0027outil" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className={`text-center ${i < 2 ? "md:border-r border-brand-accent/15" : ""}`}
            >
              <div className="flex items-baseline justify-center gap-1">
                <span className="heading-display text-white text-[64px] lg:text-[88px] leading-none">
                  {stat.value}
                </span>
                {stat.unit && (
                  <span className="heading-editorial text-brand-accent text-2xl lg:text-3xl">
                    {stat.unit}
                  </span>
                )}
              </div>
              <p className="text-brand-muted text-base mt-2 uppercase tracking-widest">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   PRICING
   ═══════════════════════════════════════════ */
function Pricing() {
  return (
    <section className="section-divider">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.div
            variants={fadeUp}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center"
          >
            {/* Left — Context */}
            <div className="lg:col-span-5">
              <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
                Investissement
              </p>
              <h2 className="heading-display text-white text-[clamp(32px,5vw,48px)] mb-5">
                Transparent
                <br />
                dès le départ.
              </h2>
              <p className="text-brand-body text-lg leading-relaxed">
                Pas de grille tarifaire complexe. Un projet sur mesure, un prix clair,
                et une garantie de résultat.
              </p>
            </div>

            {/* Right — Card */}
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="border border-brand-accent/25 rounded-2xl p-8 lg:p-10 bg-brand-surface/60">
                <p className="text-brand-muted text-sm uppercase tracking-wider mb-2">Projet d&apos;automatisation</p>
                <div className="flex items-baseline gap-3 mb-8">
                  <span className="text-brand-muted text-lg">à partir de</span>
                  <span className="heading-display text-white text-[56px]">900€</span>
                </div>

                <ul className="space-y-4 mb-8">
                  {[
                    "Audit complet de vos process",
                    "Conception et déploiement sur mesure",
                    "Formation de votre équipe",
                    "Support inclus pendant 30 jours",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-brand-accent shrink-0" />
                      <span className="text-white text-base">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-brand-dark/60 border border-brand-accent/20 mb-8">
                  <Shield className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                  <p className="text-brand-body text-base">
                    <strong className="text-white">Garantie résultat</strong> — remboursé si aucun gain
                    de temps mesurable en 30 jours.
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="group w-full bg-brand-primary text-white px-8 py-4 rounded-full font-semibold text-[13px] uppercase tracking-wider hover:bg-brand-accent transition-colors duration-300 inline-flex items-center justify-center gap-3"
                >
                  Réserver l&apos;audit gratuit
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
                <p className="text-brand-muted text-sm text-center mt-3">
                  Premier audit offert · 15 minutes · Sans engagement
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   ABOUT TEASER
   ═══════════════════════════════════════════ */
function AboutTeaser() {
  return (
    <section className="section-divider">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="lg:col-span-4 lg:col-start-1">
            <div className="relative aspect-[3/4] max-w-[280px] mx-auto lg:mx-0 rounded-2xl overflow-hidden">
              <Image
                src="/honore.jpg"
                alt="Honoré Debavelaere"
                fill
                className="object-cover object-top"
                sizes="280px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 via-transparent to-transparent" />
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="lg:col-span-7 lg:col-start-6">
            <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-6">
              Fondateur
            </p>
            <h2 className="heading-display text-white text-[28px] lg:text-[36px] mb-5">
              Honoré Debavelaere
            </h2>
            <p className="text-brand-body text-lg leading-relaxed max-w-lg mb-3">
              À 16 ans, je gérais un business d&apos;achat-revente en ligne. Pour scaler sans exploser
              en heures de travail, j&apos;ai automatisé tous mes process — commandes, suivi clients,
              administratif. En quelques mois, j&apos;avais divisé par 4 le temps de gestion.
            </p>
            <p className="text-brand-body text-lg leading-relaxed max-w-lg mb-8">
              Cette expérience m&apos;a rendu passionné par l&apos;automatisation. Aujourd&apos;hui,
              j&apos;applique cette même logique aux entreprises : identifier ce qui peut être
              automatisé, le construire, le déployer. Pas du conseil — du concret.
            </p>
            <Link
              href="/a-propos"
              className="group inline-flex items-center gap-3 text-brand-accent text-sm font-semibold uppercase tracking-wider hover:text-white transition-colors"
            >
              Lire mon histoire
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   LEAD MAGNET
   ═══════════════════════════════════════════ */
function LeadMagnet() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/lead-magnet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Erreur lors de l\u0027envoi. Réessayez.");
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l\u0027envoi. Réessayez.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="border-y border-brand-accent/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div className="max-w-4xl mx-auto">
            <div className="brand-gradient rounded-2xl border border-brand-accent/25 p-8 lg:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand-accent/[0.08] blur-[100px] rounded-full" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                <div>
                  <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
                    Guide gratuit
                  </p>
                  <h2 className="heading-display text-white text-[24px] lg:text-[32px] mb-5">
                    Les 5 tâches que toute PME peut automatiser cette semaine
                  </h2>
                  <ul className="space-y-3">
                    {[
                      "Les 5 tâches les plus chronophages identifiées chez nos clients",
                      "Le temps moyen récupéré pour chacune",
                      "Comment démarrer sans changer vos outils",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-brand-accent mt-0.5 shrink-0" />
                        <span className="text-brand-body text-base">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  {submitted ? (
                    <div className="flex items-center gap-4 p-6 border border-brand-accent/25 rounded-xl bg-brand-dark/40">
                      <div className="w-10 h-10 rounded-full bg-brand-primary flex items-center justify-center shrink-0">
                        <Check className="w-5 h-5 text-white" />
                      </div>
                      <p className="text-white text-base">
                        Parfait. Vous recevrez le guide dans votre boîte mail sous 2 minutes.
                      </p>
                    </div>
                  ) : (
                    <div>
                      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                        <label htmlFor="lead-email" className="sr-only">Votre adresse email</label>
                        <input
                          id="lead-email"
                          type="email"
                          name="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="votre@email.com"
                          required
                          className="w-full bg-brand-dark/60 border border-brand-accent/25 rounded-xl px-5 py-4 text-white text-base placeholder:text-brand-muted focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/30 transition-colors"
                        />
                        {error && (
                          <p className="text-red-400 text-sm">{error}</p>
                        )}
                        <button
                          type="submit"
                          disabled={loading}
                          className="w-full bg-brand-primary text-white px-6 py-4 rounded-xl text-sm font-semibold uppercase tracking-wider hover:bg-brand-accent transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {loading ? "Envoi en cours..." : "Recevoir le guide gratuit"}
                        </button>
                      </form>
                      <p className="text-brand-muted text-sm mt-3 text-center">
                        Pas de spam. Désabonnement en un clic.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   CTA
   ═══════════════════════════════════════════ */
function CTA() {
  return (
    <section className="relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <motion.div
          className="relative brand-gradient rounded-3xl border border-brand-accent/20 overflow-hidden"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-accent/[0.06] blur-[120px] rounded-full" />

          <div className="relative z-10 p-10 md:p-16 lg:p-20 text-center max-w-3xl mx-auto">
            <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-5">
              Prêt à récupérer du temps ?
            </p>
            <h2 className="heading-display text-white text-[clamp(32px,5vw,56px)] mb-5">
              Découvrez combien d&apos;heures
              <br />
              vous pouvez récupérer.
            </h2>
            <p className="text-brand-body text-lg leading-relaxed mb-10 max-w-lg mx-auto">
              15 minutes d&apos;appel. On identifie vos tâches automatisables, on vous dit exactement
              ce qu&apos;on peut faire — et combien de temps ça vous rapporte.
            </p>
            <Link
              href="/contact"
              className="group bg-brand-primary text-white px-10 py-5 rounded-full font-semibold text-[13px] uppercase tracking-wider hover:bg-brand-accent transition-colors duration-300 inline-flex items-center gap-3"
            >
              Réserver l&apos;appel gratuit
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
            <p className="text-brand-muted text-sm mt-4">
              Sans engagement · Résultat concret en 15 min
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
