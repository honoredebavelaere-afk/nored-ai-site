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
      <CaseStudies />
      <SolutionsTeaser />
      <Pricing />
      <AboutTeaser />
      <CTA />
    </>
  );
}

/* ═══════════════════════════════════════════
   HERO — editorial-industrial
   ═══════════════════════════════════════════ */
function Hero() {
  const tasks = [
    { time: "45", unit: "MIN", task: "Saisie des données, mise à jour des fiches clients" },
    { time: "30", unit: "MIN", task: "Mails de suivi, relances, réponses standards" },
    { time: "25", unit: "MIN", task: "Devis et propositions commerciales" },
    { time: "20", unit: "MIN", task: "Copier coller entre vos outils" },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden hero-gradient">
      <div className="absolute top-[15%] right-[5%] w-[600px] h-[600px] rounded-full bg-brand-primary/[0.08] blur-[150px]" aria-hidden="true" />
      <div className="absolute bottom-[15%] left-[10%] w-[400px] h-[400px] rounded-full bg-brand-accent/[0.05] blur-[120px]" aria-hidden="true" />

      {/* Grille éditoriale 12 cols en arrière-plan */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block" aria-hidden="true">
        <div className="max-w-7xl mx-auto h-full px-6 lg:px-8">
          <div className="h-full grid grid-cols-12 gap-6">
            {[...Array(11)].map((_, i) => (
              <div key={i} className="border-r border-brand-accent/[0.05]" />
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-32 pb-20 lg:pt-36 lg:pb-28">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          {/* Édition label */}
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-10 lg:mb-14">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-brand-accent">
              Édition 2026 · N° 01
            </span>
            <span className="h-px flex-1 max-w-[160px] bg-brand-accent/25" />
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-muted hidden sm:inline">
              NORED AI · Automatisation sur mesure
            </span>
          </motion.div>

          {/* H1 éditorial */}
          <motion.h1 variants={fadeUp} className="mb-12 lg:mb-16">
            <span className="heading-display text-white block text-[clamp(52px,10vw,156px)] leading-[0.84]">
              2 heures
            </span>
            <span className="heading-display text-white block text-[clamp(52px,10vw,156px)] leading-[0.84]">
              par jour.
            </span>
            <span className="heading-editorial text-brand-accent block text-[clamp(44px,7.5vw,120px)] leading-[0.92] mt-4 lg:mt-6 pl-[0.12em]">
              Récupérées
            </span>
            <span className="heading-display text-white block text-[clamp(36px,6vw,96px)] leading-[0.9] mt-2">
              sans changer d&apos;outil.
            </span>
          </motion.h1>

          {/* Sub pull quote */}
          <motion.div variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10 lg:mb-12">
            <div className="lg:col-start-2 lg:col-span-7 border-l-2 border-brand-accent pl-6 py-2">
              <p className="text-brand-body text-lg lg:text-xl leading-relaxed">
                Saisie, relances, devis, suivi client, collecte de pièces.
                On construit les assistants IA et les systèmes qui font tourner ces tâches
                à votre place. Sur vos outils. Déployé en 5 à 10 jours.
              </p>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 lg:mb-24">
            <div className="lg:col-start-2 lg:col-span-11">
              <div className="flex flex-wrap items-center gap-5 mb-6">
                <Link
                  href="/contact"
                  className="group bg-brand-accent text-white px-9 py-4 font-semibold text-[13px] uppercase tracking-[0.12em] hover:bg-brand-primary transition-all duration-300 inline-flex items-center gap-3 border border-brand-accent hover:border-brand-primary"
                >
                  Réserver un appel de 15 min
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
                <Link
                  href="#cas-clients"
                  className="group text-white text-[13px] uppercase tracking-[0.12em] font-semibold border-b border-brand-accent/60 hover:border-brand-accent pb-1 transition-colors inline-flex items-center gap-2"
                >
                  <span className="text-brand-accent">→</span> Voir comment Benoit a récupéré 2h/jour
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.25em] text-brand-muted">
                <span>Audit gratuit</span>
                <span className="h-px w-8 bg-brand-accent/30 hidden sm:block" />
                <span>Garantie 30 jours</span>
                <span className="h-px w-8 bg-brand-accent/30 hidden sm:block" />
                <span>Déployé en 10 jours</span>
              </div>
            </div>
          </motion.div>

          {/* Task breakdown */}
          <motion.div variants={fadeUp} className="border-t border-brand-accent/20 pt-10 lg:pt-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-accent mb-3">
                  02 · Diagnostic
                </p>
                <p className="heading-editorial text-white text-2xl lg:text-[32px] leading-[1.15]">
                  Ce que votre boîte fait à la main, chaque jour.
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-muted mt-5">
                  Total · 2h par jour · 10h/sem · 40h/mois
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-brand-accent/15">
                  {tasks.map((t, i) => (
                    <div
                      key={i}
                      className="bg-brand-dark p-6 lg:p-7 flex flex-col justify-between min-h-[150px]"
                    >
                      <div className="flex items-baseline gap-1.5">
                        <span className="heading-display text-brand-accent text-5xl lg:text-6xl leading-none">
                          {t.time}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-muted">
                          {t.unit}
                        </span>
                      </div>
                      <p className="text-brand-body text-[13px] leading-snug mt-4">
                        {t.task}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <ChevronDown className="w-5 h-5 text-brand-accent/30" />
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
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-brand-accent">
              Manifeste
            </span>
            <span className="h-px flex-1 max-w-[120px] bg-brand-accent/25" />
          </div>
          <p className="heading-editorial text-[clamp(22px,3.5vw,44px)] text-white leading-[1.25]">
            Chaque jour, votre boîte copie des données,
            rédige les mêmes mails, remplit les mêmes champs.{" "}
            <span className="text-brand-accent">
              Ce n&apos;est pas un problème de compétences.
            </span>{" "}
            C&apos;est un problème d&apos;outils qui n&apos;existent pas encore chez vous.
          </p>
          <div className="mt-8 flex items-start gap-4">
            <div className="w-10 h-[2px] bg-brand-accent mt-3 shrink-0" />
            <p className="text-brand-muted text-base leading-relaxed max-w-2xl">
              On conçoit les assistants IA et les systèmes qui font disparaître ces tâches.
              Connectés à vos outils, déployés en 5 à 10 jours.
            </p>
          </div>
          <Link
            href="#cas-clients"
            className="group inline-flex items-center gap-2 text-brand-accent text-sm font-semibold uppercase tracking-wider mt-8 hover:text-white transition-colors"
          >
            Voir ce qu&apos;on a déjà construit
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   WHAT WE BUILD
   ═══════════════════════════════════════════ */
function SolutionsTeaser() {
  const solutions = [
    {
      num: "01",
      title: "Assistants IA conversationnels",
      desc: "Un assistant qui lit vos mails, répond aux questions récurrentes, qualifie vos leads, escalade au bon moment. Entraîné sur votre boîte.",
      result: "Réponse en 2 min, 24h/24",
    },
    {
      num: "02",
      title: "Systèmes de devis et propositions",
      desc: "Formulaire prospect, PDF personnalisé, envoi mail, relance programmée. Votre devis tombe en 2 min au lieu de 30.",
      result: "30 min → 2 min par devis",
    },
    {
      num: "03",
      title: "Collecte et onboarding client",
      desc: "Portail où le client dépose ses pièces. Vérification auto, classement, relance si manquant, notification quand complet.",
      result: "Dossier complet en 48h",
    },
    {
      num: "04",
      title: "Mise à jour CRM automatique",
      desc: "L'IA écoute vos appels, extrait les infos clés, remplit la fiche. Fini la saisie manuelle après chaque rendez-vous.",
      result: "−45 min/jour par commercial",
    },
  ];

  return (
    <section className="section-divider">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="mb-16 lg:mb-20"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-brand-accent">
              04 · Catalogue
            </span>
            <span className="h-px flex-1 max-w-[160px] bg-brand-accent/25" />
          </motion.div>

          <motion.div variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <h2 className="lg:col-span-7 heading-display text-white text-[clamp(36px,5.5vw,68px)] leading-[0.92]">
              Des assistants IA et des systèmes,{" "}
              <span className="heading-editorial text-brand-accent">sur vos outils.</span>
            </h2>
            <p className="lg:col-span-5 text-brand-body text-base lg:text-lg leading-relaxed">
              Quatre familles d&apos;automatisations qu&apos;on construit sur mesure
              selon votre métier. Chacune déployée en 5 à 10 jours.
            </p>
          </motion.div>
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
              className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 border-t border-brand-accent/15 last:border-b last:border-brand-accent/15 hover:border-brand-accent/40 transition-colors"
            >
              <div className="md:col-span-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-brand-accent/60 group-hover:text-brand-accent transition-colors">
                  {s.num}
                </span>
              </div>
              <div className="md:col-span-4">
                <h3 className="heading-display text-white text-xl lg:text-2xl leading-[1.05] group-hover:text-brand-accent transition-colors duration-300">
                  {s.title}
                </h3>
              </div>
              <div className="md:col-span-4">
                <p className="text-brand-body text-[15px] leading-relaxed">{s.desc}</p>
              </div>
              <div className="md:col-span-3 flex md:items-center md:justify-end">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-accent border border-brand-accent/40 px-3 py-2">
                  {s.result}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 flex flex-wrap items-center gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 text-white text-sm font-semibold uppercase tracking-[0.12em] border-b border-brand-accent/60 pb-1 hover:border-brand-accent transition-colors"
          >
            <span className="text-brand-accent">→</span> Voir si votre besoin peut être automatisé
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   CASE STUDIES — Benoit A. + Patrick B.
   ═══════════════════════════════════════════ */
type CaseStat = { value: string; unit?: string; label: string };

type CaseCardProps = {
  number: string;
  client: string;
  role: string;
  title: string;
  context: string;
  what: string;
  stats: CaseStat[];
  tags: string[];
};

function CaseStudies() {
  return (
    <section id="cas-clients" className="bg-brand-surface-alt border-y border-brand-accent/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        {/* Header section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="mb-16 lg:mb-20"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-brand-accent">
              03 · Cas clients
            </span>
            <span className="h-px flex-1 max-w-[160px] bg-brand-accent/25" />
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="heading-display text-white text-[clamp(36px,6vw,80px)] leading-[0.9] max-w-4xl"
          >
            Ce qu&apos;on a construit{" "}
            <span className="heading-editorial text-brand-accent">pour des boîtes</span>{" "}
            comme la vôtre.
          </motion.h2>
        </motion.div>

        {/* Case 1 — Benoit A. */}
        <CaseCard
          number="Cas 01"
          client="Benoit A."
          role="Coach particuliers · Instagram"
          title={"Un funnel Instagram qui qualifie, répond et book 24h/24."}
          context="Entre 50 et 100 DMs par jour dans une fenêtre d'engagement Instagram de 24h. Impossible de tout qualifier à la main. Chaque semaine, des leads chauds perdus entre deux notifications."
          what="Un système qui lit chaque DM, comprend l'intention du prospect, répond de manière personnalisée et qualifie l'intérêt. Quand le prospect est prêt, il propose automatiquement un créneau d'appel. Tout reste dans la fenêtre 24h d'Instagram."
          stats={[
            { value: "2h", unit: "par jour", label: "récupérées, chaque jour" },
            { value: "0", unit: "lead chaud", label: "oublié dans la fenêtre 24h" },
            { value: "100%", label: "des DMs qualifiés sans intervention" },
          ]}
          tags={["Instagram DM", "IA conversationnelle", "Booking auto"]}
        />

        {/* Case 2 — Patrick B. */}
        <CaseCard
          number="Cas 02"
          client="Patrick B."
          role="Revente matériel électrique B2B"
          title={"Devis en 3 min. Relances auto. Zéro affaire oubliée."}
          context="15 à 20 devis par semaine, 25 min par devis : tarifs, remises selon profil client, délais de livraison, PDF, envoi, relance à programmer. Une personne à mi-temps qui fait du copier coller, sans valeur ajoutée."
          what="Formulaire prospect → récupération auto des tarifs selon le profil client → PDF personnalisé → envoi mail instantané → relance J+2 si pas de retour. Plus un suivi auto de chaque affaire dans son outil de gestion."
          stats={[
            { value: "3 min", label: "par devis, contre 25 min avant" },
            { value: "~6h", unit: "par semaine", label: "récupérées sur la partie commerciale" },
            { value: "0", unit: "relance", label: "oubliée" },
          ]}
          tags={["Génération PDF", "Relances auto", "B2B"]}
        />

        {/* Bridge vers courtiers */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-16 lg:mt-20 border-t border-brand-accent/20 pt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <p className="text-brand-body text-lg">
            Vous êtes{" "}
            <span className="heading-editorial text-brand-accent">courtier en assurance</span> ?
          </p>
          <Link
            href="/courtiers"
            className="group inline-flex items-center gap-3 text-white text-sm font-semibold uppercase tracking-[0.12em] border-b border-brand-accent/50 pb-1 hover:border-brand-accent transition-colors self-start lg:self-auto"
          >
            Voir les systèmes construits pour les cabinets de courtage
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function CaseCard({ number, client, role, title, context, what, stats, tags }: CaseCardProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={stagger}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 py-12 lg:py-16 border-t border-brand-accent/15 first:border-t-0"
    >
      {/* Left — meta + title */}
      <motion.div variants={fadeUp} className="lg:col-span-5">
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-accent">
            {number}
          </span>
          <span className="h-px flex-1 bg-brand-accent/25" />
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-brand-muted mb-3">
          {client} · {role}
        </p>
        <h3 className="heading-display text-white text-[clamp(26px,3.5vw,44px)] leading-[0.95]">
          {title}
        </h3>
        <div className="flex flex-wrap gap-2 mt-6">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted border border-brand-accent/25 px-3 py-1.5"
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Center — narrative */}
      <motion.div variants={fadeUp} className="lg:col-span-4 space-y-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-accent mb-2">
            Contexte
          </p>
          <p className="text-brand-body text-[15px] leading-relaxed">{context}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-accent mb-2">
            Ce qu&apos;on a construit
          </p>
          <p className="text-brand-body text-[15px] leading-relaxed">{what}</p>
        </div>
      </motion.div>

      {/* Right — stats */}
      <motion.div variants={fadeUp} className="lg:col-span-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-accent mb-4">
          Résultat
        </p>
        <div className="space-y-px bg-brand-accent/15">
          {stats.map((s, i) => (
            <div key={i} className="bg-brand-dark p-5">
              <div className="flex items-baseline gap-1.5 mb-1.5">
                <span className="heading-display text-white text-4xl lg:text-5xl leading-none">
                  {s.value}
                </span>
                {s.unit && (
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted">
                    {s.unit}
                  </span>
                )}
              </div>
              <p className="text-brand-body text-xs leading-snug">{s.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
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
          className="mb-16 lg:mb-20"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-brand-accent">
              05 · Investissement
            </span>
            <span className="h-px flex-1 max-w-[160px] bg-brand-accent/25" />
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="heading-display text-white text-[clamp(36px,5.5vw,72px)] leading-[0.92] max-w-4xl"
          >
            Un prix clair.{" "}
            <span className="heading-editorial text-brand-accent">Une garantie nette.</span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-brand-accent/15"
        >
          {/* Audit — gratuit */}
          <motion.div
            variants={fadeUp}
            className="lg:col-span-5 bg-brand-dark p-8 lg:p-10"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-accent mb-6">
              Audit · Étape 1
            </p>
            <div className="flex items-baseline gap-3 mb-6">
              <span className="heading-display text-white text-[72px] lg:text-[96px] leading-none">
                Gratuit
              </span>
            </div>
            <p className="text-brand-body text-[15px] leading-relaxed mb-6">
              15 minutes d&apos;appel. Audit d&apos;une journée type de votre boîte.
              Chiffrage précis du temps récupérable. Vous repartez avec un plan concret,
              même si on ne travaille pas ensemble.
            </p>
            <ul className="space-y-3">
              {[
                "Cartographie de vos process actuels",
                "Identification des tâches automatisables",
                "Estimation du temps récupéré par semaine",
                "Zéro engagement, zéro vente forcée",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-accent mt-1 shrink-0">
                    →
                  </span>
                  <span className="text-brand-body text-[14px] leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Projet — tarif */}
          <motion.div
            variants={fadeUp}
            className="lg:col-span-7 bg-brand-dark p-8 lg:p-10 relative"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-accent mb-6">
              Projet · Étape 2
            </p>
            <div className="flex items-baseline gap-3 mb-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-brand-muted">
                À partir de
              </span>
              <span className="heading-display text-white text-[72px] lg:text-[96px] leading-none">
                900
              </span>
              <span className="heading-editorial text-brand-accent text-4xl lg:text-5xl">€</span>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-8">
              {[
                "Conception sur mesure",
                "Déploiement sur vos outils",
                "Formation personnalisée",
                "30 jours de suivi inclus",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-brand-accent shrink-0" aria-hidden="true" />
                  <span className="text-brand-body text-[14px]">{item}</span>
                </li>
              ))}
            </ul>

            <div className="border-l-2 border-brand-accent pl-5 py-2 mb-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-accent mb-2">
                Garantie résultat
              </p>
              <p className="heading-editorial text-white text-lg lg:text-xl leading-[1.3]">
                Si au bout d&apos;un mois l&apos;automatisation n&apos;a pas tenu sa promesse,
                vous êtes <span className="text-brand-accent">remboursé.</span>
              </p>
            </div>

            <Link
              href="/contact"
              className="group bg-brand-accent text-white px-9 py-4 font-semibold text-[13px] uppercase tracking-[0.12em] hover:bg-brand-primary transition-all duration-300 inline-flex items-center gap-3 border border-brand-accent hover:border-brand-primary"
            >
              Réserver l&apos;audit gratuit
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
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
    <section className="section-divider bg-brand-surface-alt">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="mb-14 lg:mb-16"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-brand-accent">
              06 · Fondateur
            </span>
            <span className="h-px flex-1 max-w-[160px] bg-brand-accent/25" />
          </motion.div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="lg:col-span-4">
            <div className="relative aspect-[3/4] max-w-[320px] overflow-hidden">
              <Image
                src="/honore.jpg"
                alt="Honoré Debavelaere"
                fill
                className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
                sizes="320px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/80">
                  Honoré Debavelaere · 19 ans
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="lg:col-span-7 lg:col-start-6">
            <h2 className="heading-display text-white text-[clamp(32px,4vw,52px)] leading-[0.95] mb-8">
              J&apos;ai 19 ans.{" "}
              <span className="heading-editorial text-brand-accent">J&apos;automatise</span>{" "}
              depuis mes 16 ans.
            </h2>
            <p className="text-brand-body text-lg leading-relaxed max-w-xl mb-5">
              À 16 ans, j&apos;ai lancé mon premier business d&apos;achat revente. J&apos;ai vite compris
              que ce qui bouffait mon temps, ce n&apos;était pas vendre. C&apos;était tout ce qui
              tournait autour : compiler, saisir, relancer, formater.
            </p>
            <p className="text-brand-body text-lg leading-relaxed max-w-xl mb-8">
              J&apos;ai automatisé, pour moi d&apos;abord. Aujourd&apos;hui, je construis ces systèmes
              pour des dirigeants de PME et des indépendants qui veulent récupérer leur temps de vente.
              Pas du conseil. Du concret, déployé en 10 jours.
            </p>
            <Link
              href="/a-propos"
              className="group inline-flex items-center gap-3 text-white text-sm font-semibold uppercase tracking-[0.12em] border-b border-brand-accent/60 pb-1 hover:border-brand-accent transition-colors"
            >
              <span className="text-brand-accent">→</span> En savoir plus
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
   CTA FINAL
   ═══════════════════════════════════════════ */
function CTA() {
  return (
    <section className="relative overflow-hidden hero-gradient">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-brand-accent/[0.08] blur-[160px] rounded-full" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-36">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-10">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-brand-accent">
              07 · Prochaine étape
            </span>
            <span className="h-px flex-1 max-w-[160px] bg-brand-accent/25" />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="heading-display text-white text-[clamp(44px,8vw,120px)] leading-[0.86] mb-10 max-w-5xl"
          >
            Deux heures par jour.{" "}
            <span className="heading-editorial text-brand-accent">Récupérables.</span>{" "}
            Ça vous intéresse ?
          </motion.h2>

          <motion.div variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-7 lg:col-start-2 border-l-2 border-brand-accent pl-6">
              <p className="text-brand-body text-lg lg:text-xl leading-relaxed">
                15 minutes d&apos;appel. Audit d&apos;une journée type. Chiffrage précis
                du temps récupérable dans votre boîte. Aucune vente forcée.
              </p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-start-2 lg:col-span-11 flex flex-wrap items-center gap-5">
              <Link
                href="/contact"
                className="group bg-brand-accent text-white px-10 py-5 font-semibold text-[13px] uppercase tracking-[0.12em] hover:bg-brand-primary transition-all duration-300 inline-flex items-center gap-3 border border-brand-accent hover:border-brand-primary"
              >
                Réserver l&apos;appel gratuit
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-brand-muted">
                Ou écrivez à honore@noredai.digital
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
