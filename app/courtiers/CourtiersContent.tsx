"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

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
  status?: string;
};

export default function CourtiersContent() {
  return (
    <>
      <Hero />
      <PainPoints />
      <Systems />
      <BeforeAfter />
      <Process />
      <Pricing />
      <FAQ />
      <CTA />
    </>
  );
}

/* ═══════════════════════════════════════════
   HERO — editorial-industrial
   ═══════════════════════════════════════════ */
function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden hero-gradient">
      <div className="absolute top-[15%] right-[5%] w-[600px] h-[600px] rounded-full bg-brand-primary/[0.08] blur-[150px]" aria-hidden="true" />
      <div className="absolute bottom-[15%] left-[10%] w-[400px] h-[400px] rounded-full bg-brand-accent/[0.05] blur-[120px]" aria-hidden="true" />

      {/* Grille éditoriale 12 cols */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block" aria-hidden="true">
        <div className="max-w-7xl mx-auto h-full px-6 lg:px-8">
          <div className="h-full grid grid-cols-12 gap-6">
            {[...Array(11)].map((_, i) => (
              <div key={i} className="border-r border-brand-accent/[0.05]" />
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-32 pb-16 lg:pt-36 lg:pb-20">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-10 lg:mb-14">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-brand-accent">
              Édition 2026 · N° 02
            </span>
            <span className="h-px flex-1 max-w-[160px] bg-brand-accent/25" />
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-muted hidden sm:inline">
              Vertical · Courtage en assurance
            </span>
          </motion.div>

          <motion.h1 variants={fadeUp} className="mb-10 lg:mb-14">
            <span className="heading-display text-white block text-[clamp(44px,8vw,128px)] leading-[0.88]">
              Un assistant IA
            </span>
            <span className="heading-editorial text-brand-accent block text-[clamp(44px,8vw,128px)] leading-[0.92] mt-2 pl-[0.1em]">
              sur mesure.
            </span>
            <span className="heading-display text-white block text-[clamp(32px,5.5vw,84px)] leading-[0.9] mt-4">
              Pour votre cabinet de courtage.
            </span>
          </motion.h1>

          <motion.div variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10 lg:mb-12">
            <div className="lg:col-start-2 lg:col-span-8 border-l-2 border-brand-accent pl-6 py-2">
              <p className="text-brand-body text-lg lg:text-xl leading-relaxed">
                Devis en 2 min, relances auto, comparateurs santé, collecte de pièces, onboarding client.
                On construit les assistants IA et les systèmes dont votre cabinet a besoin.
                Sur vos outils. Déployé en 5 à 10 jours.
              </p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-start-2 lg:col-span-11">
              <div className="flex flex-wrap items-center gap-5 mb-6">
                <Link
                  href="/contact"
                  className="group bg-brand-accent text-white px-9 py-4 font-semibold text-[13px] uppercase tracking-[0.12em] hover:bg-brand-primary transition-all duration-300 inline-flex items-center gap-3 border border-brand-accent hover:border-brand-primary"
                >
                  Réserver l&apos;audit gratuit (15 min)
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
                <Link
                  href="#systemes"
                  className="group text-white text-[13px] uppercase tracking-[0.12em] font-semibold border-b border-brand-accent/60 hover:border-brand-accent pb-1 transition-colors inline-flex items-center gap-2"
                >
                  <span className="text-brand-accent">→</span> Voir le cas Magali D.
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.25em] text-brand-muted">
                <span>Vie · Santé · Prévoyance · Emprunteur</span>
                <span className="h-px w-8 bg-brand-accent/30 hidden sm:block" />
                <span>Revue favorable de plusieurs pros de la bancassurance</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   PAIN POINTS
   ═══════════════════════════════════════════ */
function PainPoints() {
  const tasks = [
    {
      duration: "35",
      unit: "MIN",
      scope: "par devis",
      desc: "Compiler les infos prospect, accéder aux comparateurs, formater, envoyer, programmer la relance",
    },
    {
      duration: "45",
      unit: "MIN",
      scope: "par jour",
      desc: "Relancer les prospects qui n'ont pas signé, vérifier qui a ouvert, rédiger des messages personnalisés",
    },
    {
      duration: "1h30",
      unit: "",
      scope: "par jour",
      desc: "Saisir les fiches clients après chaque appel, collecter les pièces, relancer si document manquant",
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
          className="mb-16"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-brand-accent">
              01 · Diagnostic
            </span>
            <span className="h-px flex-1 max-w-[160px] bg-brand-accent/25" />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="heading-display text-white text-[clamp(32px,5vw,60px)] leading-[0.95] max-w-4xl"
          >
            Un courtier passe 2h par jour sur des tâches{" "}
            <span className="heading-editorial text-brand-accent">qu&apos;aucun logiciel métier</span>{" "}
            ne fait pour lui.
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-brand-accent/15"
        >
          {tasks.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="bg-brand-dark p-8 lg:p-10 flex flex-col"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-accent mb-6">
                Tâche {String(i + 1).padStart(2, "0")}
              </p>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="heading-display text-white text-6xl lg:text-7xl leading-none">
                  {t.duration}
                </span>
                {t.unit && (
                  <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-brand-muted">
                    {t.unit}
                  </span>
                )}
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-muted mb-6">
                {t.scope}
              </p>
              <p className="text-brand-body text-[14px] leading-relaxed mt-auto">
                {t.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-12 lg:mt-16 border-t border-brand-accent/20 pt-8"
        >
          <p className="heading-editorial text-white text-xl lg:text-2xl leading-[1.3] max-w-3xl">
            Total : ~2h50 par jour. ~14h par semaine.{" "}
            <span className="text-brand-accent">L&apos;équivalent d&apos;un mi-temps que vous payez à faire du copier coller.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SYSTEMS — Case studies courtiers
   ═══════════════════════════════════════════ */
function Systems() {
  return (
    <section id="systemes" className="bg-brand-surface-alt border-y border-brand-accent/20">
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
              02 · Systèmes
            </span>
            <span className="h-px flex-1 max-w-[160px] bg-brand-accent/25" />
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="heading-display text-white text-[clamp(36px,5.5vw,68px)] leading-[0.92] max-w-4xl"
          >
            Ce qu&apos;on a déjà construit{" "}
            <span className="heading-editorial text-brand-accent">pour des courtiers.</span>
          </motion.h2>
        </motion.div>

        <CaseCard
          number="Système 01"
          client="Magali D."
          role="Courtière en assurance santé"
          title="Un comparateur qui lit les tableaux de garanties et chiffre le reste à charge en euros."
          context="Comparer deux contrats santé à la main, pour chaque prospect, c'est 45 minutes de lecture croisée de garanties. La plupart des comparateurs s'arrêtent aux pourcentages. Le client, lui, veut savoir ce qu'il paiera vraiment."
          what="Un outil qui lit 2 tableaux de garanties (PDF ou image), simule le reste à charge sur 5 scénarios client concrets (consultation spécialiste, hospitalisation, prothèse dentaire, optique, ostéo), et produit un comparatif clair en euros. Conforme aux BRSS 2025 2026."
          stats={[
            { value: "45 min", label: "devient 3 min par comparaison" },
            { value: "5", unit: "scénarios", label: "simulés automatiquement" },
            { value: "€", label: "argumentaire en reste à charge, pas en pourcentages" },
          ]}
          tags={["Assurance santé", "Lecture PDF", "Simulation reste à charge"]}
          status="Construit et testé avec Magali D. · Revue favorable de plusieurs professionnels de la bancassurance"
        />

        <CaseCard
          number="Système 02"
          client="Collecte et onboarding client"
          role="Applicable vie · santé · emprunteur"
          title="Un portail qui récupère les pièces, vérifie, classe et relance. À votre place."
          context="Après la signature, il faut récupérer les pièces : RIB, avis d'imposition, justificatif de domicile, bénéficiaires. Les clients oublient, vous relancez, ils renvoient une photo floue, vous relancez encore. 2 à 3 relances par dossier, chaque semaine."
          what="Un portail client où votre prospect dépose ses pièces en une fois. Le système vérifie que chaque document est lisible et complet, classe automatiquement dans votre dossier, et relance le client s'il manque quelque chose. Vous êtes notifié quand le dossier est complet."
          stats={[
            { value: "48h", label: "pour un dossier complet, contre 2 semaines" },
            { value: "0", unit: "relance", label: "manuelle 'vous m'envoyez le Kbis ?'" },
            { value: "~4h", unit: "par semaine", label: "récupérées sur l'admin dossier" },
          ]}
          tags={["Portail client", "Collecte pièces", "Onboarding"]}
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-16 lg:mt-20 border-t border-brand-accent/20 pt-10"
        >
          <p className="heading-editorial text-white text-xl lg:text-2xl leading-[1.3] max-w-3xl">
            Et selon votre cabinet, on construit aussi :{" "}
            <span className="text-brand-accent">génération de devis, relances prospects multi-canal, mise à jour CRM après appel, briefing client matinal.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function CaseCard({ number, client, role, title, context, what, stats, tags, status }: CaseCardProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={stagger}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 py-12 lg:py-16 border-t border-brand-accent/15 first:border-t-0"
    >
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
        <h3 className="heading-display text-white text-[clamp(24px,3vw,40px)] leading-[0.98]">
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
        {status && (
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted mt-6 leading-relaxed">
            {status}
          </p>
        )}
      </motion.div>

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
   BEFORE / AFTER
   ═══════════════════════════════════════════ */
function BeforeAfter() {
  const before = [
    { label: "Génération de devis", hours: "5h30" },
    { label: "Relances prospects", hours: "3h30" },
    { label: "Mise à jour fiches clients", hours: "7h30" },
    { label: "Collecte de documents", hours: "2h00" },
    { label: "Admin et mails divers", hours: "1h30" },
  ];

  const after = [
    { label: "Vérification des devis (2 min/devis)", hours: "0h20" },
    { label: "Relances (automatiques)", hours: "0h00" },
    { label: "Fiches (auto remplies)", hours: "1h00" },
    { label: "Collecte (portail client)", hours: "0h15" },
    { label: "Admin et mails divers", hours: "0h45" },
  ];

  return (
    <section className="section-divider">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="mb-16"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-brand-accent">
              03 · Semaine type
            </span>
            <span className="h-px flex-1 max-w-[160px] bg-brand-accent/25" />
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="heading-display text-white text-[clamp(36px,5.5vw,68px)] leading-[0.92] max-w-4xl"
          >
            14 heures par semaine.{" "}
            <span className="heading-editorial text-brand-accent">Récupérées.</span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-brand-accent/15"
        >
          {/* Before */}
          <motion.div variants={fadeUp} className="bg-brand-dark p-8 lg:p-10">
            <div className="flex items-baseline justify-between mb-8 pb-6 border-b border-brand-accent/20">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-muted">
                Avant
              </p>
              <div className="flex items-baseline gap-2">
                <span className="heading-display text-white text-5xl lg:text-6xl leading-none">
                  20h
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-muted">
                  par semaine
                </span>
              </div>
            </div>
            <ul className="space-y-4">
              {before.map((item, i) => (
                <li key={i} className="flex items-baseline justify-between gap-4 pb-3 border-b border-brand-accent/10 last:border-0">
                  <span className="text-brand-body text-[14px]">{item.label}</span>
                  <span className="font-mono text-[12px] text-brand-muted">{item.hours}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* After */}
          <motion.div variants={fadeUp} className="bg-brand-dark p-8 lg:p-10">
            <div className="flex items-baseline justify-between mb-8 pb-6 border-b border-brand-accent/40">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-accent">
                Après, avec NORED AI
              </p>
              <div className="flex items-baseline gap-2">
                <span className="heading-display text-brand-accent text-5xl lg:text-6xl leading-none">
                  2h20
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-muted">
                  par semaine
                </span>
              </div>
            </div>
            <ul className="space-y-4">
              {after.map((item, i) => (
                <li key={i} className="flex items-baseline justify-between gap-4 pb-3 border-b border-brand-accent/10 last:border-0">
                  <span className="text-brand-body text-[14px]">{item.label}</span>
                  <span className="font-mono text-[12px] text-brand-accent">{item.hours}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-10 border-l-2 border-brand-accent pl-6 py-2 max-w-3xl"
        >
          <p className="heading-editorial text-white text-xl lg:text-2xl leading-[1.3]">
            <span className="text-brand-accent">+17h par semaine.</span> Soit deux jours entiers
            réinvestis dans vos rendez vous et votre développement commercial.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   PROCESS
   ═══════════════════════════════════════════ */
function Process() {
  const steps = [
    {
      num: "01",
      duration: "15 min · gratuit",
      title: "Audit",
      desc: "On passe en revue votre semaine. Devis, relances, collecte, mise à jour. Vous repartez avec un chiffrage du temps récupérable, même si on ne travaille pas ensemble.",
    },
    {
      num: "02",
      duration: "2 à 3 jours",
      title: "Conception sur mesure",
      desc: "On construit votre assistant IA et vos workflows sur vos outils existants (CRM, boîte mail, formulaires, comparateurs métier).",
    },
    {
      num: "03",
      duration: "5 à 10 jours",
      title: "Déploiement et formation",
      desc: "Mise en production, tests en conditions réelles avec vos vraies données, formation de votre équipe incluse.",
    },
    {
      num: "04",
      duration: "30 jours inclus",
      title: "Suivi et ajustements",
      desc: "On ajuste avec vous pendant un mois. Remboursé si l'automatisation ne tient pas sa promesse.",
    },
  ];

  return (
    <section className="bg-brand-surface-alt border-y border-brand-accent/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="mb-16"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-brand-accent">
              04 · Méthode
            </span>
            <span className="h-px flex-1 max-w-[160px] bg-brand-accent/25" />
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="heading-display text-white text-[clamp(36px,5.5vw,68px)] leading-[0.92] max-w-4xl"
          >
            Quatre étapes.{" "}
            <span className="heading-editorial text-brand-accent">Dix jours.</span>{" "}
            Garanti.
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          {steps.map((s, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 border-t border-brand-accent/15 last:border-b last:border-brand-accent/15"
            >
              <div className="md:col-span-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-accent">
                  Étape {s.num}
                </span>
              </div>
              <div className="md:col-span-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-muted mb-2">
                  {s.duration}
                </p>
                <h3 className="heading-display text-white text-2xl lg:text-3xl leading-[1.05]">
                  {s.title}
                </h3>
              </div>
              <div className="md:col-span-7">
                <p className="text-brand-body text-[15px] leading-relaxed">{s.desc}</p>
              </div>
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
          <motion.div variants={fadeUp} className="lg:col-span-5 bg-brand-dark p-8 lg:p-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-accent mb-6">
              Audit · Étape 1
            </p>
            <div className="flex items-baseline gap-3 mb-6">
              <span className="heading-display text-white text-[72px] lg:text-[96px] leading-none">
                Gratuit
              </span>
            </div>
            <p className="text-brand-body text-[15px] leading-relaxed mb-6">
              15 minutes d&apos;appel. Audit d&apos;une journée type de votre cabinet.
              Chiffrage précis du temps récupérable. Vous repartez avec un plan concret,
              même si on ne travaille pas ensemble.
            </p>
            <ul className="space-y-3">
              {[
                "Cartographie de vos process courtage",
                "Identification des tâches automatisables",
                "Estimation du temps récupéré par semaine",
                "Aucun engagement, aucune vente forcée",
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

          <motion.div variants={fadeUp} className="lg:col-span-7 bg-brand-dark p-8 lg:p-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-accent mb-6">
              Automatisation courtier · Étape 2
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
                "Devis, relances, dossiers automatisés",
                "Connexion à vos outils existants",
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
   FAQ
   ═══════════════════════════════════════════ */
function FAQ() {
  const faqs = [
    {
      q: "Je n'utilise pas de CRM structuré, ça marche quand même ?",
      a: "Oui. On s'adapte à vos outils, même un tableur Excel ou Google Sheets. Aucun changement d'outil imposé.",
    },
    {
      q: "Comment fonctionne la génération de devis ?",
      a: "Votre prospect remplit un formulaire en ligne. Les données sont récupérées, formatées en PDF à votre image, et envoyées par mail automatiquement. Une relance est programmée à J+2.",
    },
    {
      q: "Mes données clients sont-elles sécurisées ?",
      a: "Oui. Solutions conformes RGPD, hébergées en Europe. Aucune donnée partagée avec des tiers.",
    },
    {
      q: "Combien de temps dure le déploiement ?",
      a: "5 à 10 jours ouvrés, de l'audit initial à la mise en production. Avec un mois de suivi et d'ajustements inclus.",
    },
    {
      q: "Et si je veux arrêter après le déploiement ?",
      a: "Vos automatisations vous appartiennent. Elles continuent de tourner sans moi. Aucun abonnement caché.",
    },
    {
      q: "Qui est Honoré Debavelaere ?",
      a: "19 ans, entrepreneur depuis mes 16 ans. J'ai construit et déployé des systèmes IA pour des PME et des courtiers. Jeune, oui. Mais je travaille sur vos outils, pas les miens, et vous êtes remboursé si l'automatisation ne tient pas sa promesse. Vérifiez mon profil LinkedIn avant de m'appeler.",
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
          className="mb-16"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-brand-accent">
              06 · Questions fréquentes
            </span>
            <span className="h-px flex-1 max-w-[160px] bg-brand-accent/25" />
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 border-t border-brand-accent/15 last:border-b last:border-brand-accent/15"
            >
              <div className="md:col-span-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-brand-accent/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="md:col-span-5">
                <h3 className="heading-display text-white text-lg lg:text-xl leading-[1.15]">
                  {faq.q}
                </h3>
              </div>
              <div className="md:col-span-6">
                <p className="text-brand-body text-[15px] leading-relaxed">{faq.a}</p>
              </div>
            </motion.div>
          ))}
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
                15 minutes d&apos;appel. Audit de votre semaine type. Chiffrage précis
                du temps récupérable dans votre cabinet. Aucune vente forcée.
              </p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-start-2 lg:col-span-11 flex flex-wrap items-center gap-5">
              <Link
                href="/contact"
                className="group bg-brand-accent text-white px-10 py-5 font-semibold text-[13px] uppercase tracking-[0.12em] hover:bg-brand-primary transition-all duration-300 inline-flex items-center gap-3 border border-brand-accent hover:border-brand-primary"
              >
                Réserver l&apos;audit gratuit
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
