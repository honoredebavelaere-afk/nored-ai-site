"use client";

import { motion, useInView } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const BOOKING_URL = "https://cal.com/honore-vm9vb7/15min";
const WHATSAPP_URL = "https://wa.me/33695062099";
const DARK = "#18181B";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};
const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

const TRUST = ["30 min avec Honoré", "100% gratuit", "Sans engagement"];

export default function Home() {
  return (
    <>
      <Hero />
      <Diagnostic />
      <Services />
      <Method />
      <CaseStudies />
      <Testimonial />
      <FinalCTA />
    </>
  );
}

/* ──────────────────────────────────────────
   HERO — fond blanc
   ────────────────────────────────────────── */

const HERO_AVATARS = [
  { src: "/sabine-c.jpg", alt: "Sabine C." },
  { src: "/pascal-d.jpg", alt: "Pascal D." },
  { src: "/benoit-a.jpg", alt: "Benoit A." },
];

const HERO_CHIPS = [
  "Relances automatiques",
  "Emails IA",
  "Suivi dossiers",
  "CRM auto-rempli",
  "Outils sur mesure",
];

function Hero() {
  return (
    <section className="pt-28 pb-16 lg:pt-40 lg:pb-28">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          {/* Preuve sociale */}
          <motion.div variants={fadeUp} className="mb-8">
            <div className="inline-flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-full py-1.5 pl-1.5 pr-4">
              <div className="flex">
                {HERO_AVATARS.map((a, i) => (
                  <span
                    key={a.src}
                    className={`block w-7 h-7 rounded-full border-2 border-gray-50 overflow-hidden bg-gray-200 ${
                      i === 0 ? "" : "-ml-2"
                    }`}
                  >
                    <Image
                      src={a.src}
                      alt={a.alt}
                      width={28}
                      height={28}
                      className="w-full h-full object-cover"
                    />
                  </span>
                ))}
              </div>
              <span className="w-px h-4 bg-gray-200 shrink-0" />
              <span className="text-[13px] text-gray-600 font-medium whitespace-nowrap">
                <strong className="text-gray-900 font-bold">
                  3 clients accompagnés
                </strong>{" "}
                · Déployé en 5 à 10 jours
              </span>
            </div>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-[clamp(36px,6vw,72px)] font-black text-gray-900 tracking-tight leading-[1.05] max-w-4xl"
          >
            {"J'"}
            <span className="text-gradient-brand">automatise</span>
            {" les tâches répétitives des courtiers en assurance et en prêt"}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-8 text-lg lg:text-xl text-gray-500 max-w-2xl leading-relaxed"
          >
            Collecte de pièces, relances, suivi dossiers, emails. Je construis ce
            que votre logiciel de courtage ne fait pas, directement sur vos outils
            existants.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-2.5">
            {HERO_CHIPS.map((chip) => (
              <span key={chip} className="achip">
                {chip}
              </span>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-gray-900 text-white pl-8 pr-6 py-4 rounded-full text-base font-semibold hover:bg-gray-700 transition-colors shadow-sm"
            >
              Réserver un audit gratuit
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-6 flex flex-wrap gap-x-8 gap-y-2"
          >
            {TRUST.map((item) => (
              <span
                key={item}
                className="flex items-center gap-2 text-sm text-gray-400"
              >
                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                {item}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   DIAGNOSTIC — fond sombre
   ────────────────────────────────────────── */

const painPoints = [
  {
    time: "30",
    unit: "min",
    task: "Relancer vos clients (pièces manquantes, propositions non signées, impayés, renouvellements)",
  },
  {
    time: "25",
    unit: "min",
    task: "Suivre l'état de chaque dossier auprès des compagnies et des banques (relances partenaires, vérification d'avancement)",
  },
  {
    time: "20",
    unit: "min",
    task: "Rédiger les mêmes emails (suivi post-RDV, présentation d'offre, confirmation, onboarding client)",
  },
  {
    time: "15",
    unit: "min",
    task: "Ressaisir vos notes de rendez-vous dans le CRM, classer et organiser les dossiers",
  },
];

function Diagnostic() {
  return (
    <section
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{ background: DARK }}
    >
      <div className="relative max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-semibold tracking-[0.15em] uppercase text-gray-500 mb-4"
          >
            Le problème
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="text-3xl lg:text-4xl font-bold text-white tracking-tight"
          >
            Chaque jour, ces tâches vous coûtent des heures
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-lg text-gray-400 max-w-xl"
          >
            Vous le savez. Vous les faites quand même. Parce que personne ne les a
            automatisées.
          </motion.p>

          <div className="mt-12 space-y-0">
            {painPoints.map((point, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="flex items-baseline gap-6 py-5 border-b border-white/10 last:border-b-0"
              >
                <span className="text-3xl lg:text-4xl font-bold text-white tabular-nums w-16 flex-shrink-0">
                  {point.time}
                  <span className="text-base font-semibold text-gray-500 ml-1">
                    {point.unit}
                  </span>
                </span>
                <span className="text-[17px] text-gray-400 leading-relaxed">
                  {point.task}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.p
            variants={fadeUp}
            className="mt-10 text-lg text-white font-semibold"
          >
            Plus de{" "}
            <span className="font-editorial italic text-gradient-brand text-xl">
              90
            </span>{" "}
            minutes par jour. Plus de 8 heures par semaine.
          </motion.p>
          <motion.p variants={fadeUp} className="mt-2 text-gray-500">
            Sur des tâches qui ne nécessitent pas votre expertise.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   SERVICES — fond blanc
   ────────────────────────────────────────── */

const services = [
  {
    title: "Automatisations",
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 12a9 9 0 1 1-3-6.7" />
        <path d="M21 4v4h-4" />
      </svg>
    ),
    description:
      "Ce qui tourne en fond, sans intervention. Vos relances partent, vos emails s'envoient, votre CRM se met à jour.",
    features: [
      "Relances automatiques (pièces manquantes, propositions non signées, impayés, renouvellements)",
      "Emails de suivi générés et personnalisés par IA après chaque rendez-vous",
      "CRM auto-rempli : vos notes de RDV deviennent des fiches client",
    ],
  },
  {
    title: "Outils sur mesure",
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.1-2.1z" />
      </svg>
    ),
    description:
      "Ce que vous utilisez au quotidien. Des outils construits pour votre cabinet, pas des logiciels génériques.",
    features: [
      "Portail de collecte de documents (vos clients uploadent, relancés automatiquement jusqu'à réception)",
      "Tableau de bord dossiers (état de chaque dossier auprès des compagnies et banques)",
      "Tableau de bord portefeuille et suivi des commissions",
    ],
  },
];

function CheckBullet() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function Services() {
  return (
    <section className="py-20 lg:py-28" id="services">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-semibold tracking-[0.15em] uppercase text-gray-400 mb-4"
          >
            Services
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight"
          >
            Ce que je mets en place
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-lg text-gray-500 max-w-xl"
          >
            Déployé sur vos outils existants, en 5 à 10 jours.
          </motion.p>

          <div className="mt-14 grid md:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <motion.div key={i} variants={fadeUp}>
                <div className="scard">
                  <div className="scard-head">
                    <span className="scard-ico">{service.icon}</span>
                    <h3>{service.title}</h3>
                    <span className="scard-idx">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p>{service.description}</p>
                  <ul>
                    {service.features.map((feature, j) => (
                      <li key={j}>
                        <CheckBullet />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            variants={fadeUp}
            className="mt-8 text-[15px] text-gray-500 max-w-2xl leading-relaxed"
          >
            <span className="font-semibold text-gray-700">
              + Exploitation de votre portefeuille existant
            </span>
            {" : recontact annuel automatisé, détection d'opportunités (échéances, changement de situation), campagnes de recommandation clients."}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 text-center">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-gray-700 border border-gray-300 px-6 py-3 rounded-full hover:bg-gray-50 transition-colors"
            >
              Discuter de votre projet
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   MÉTHODE — fond sombre, timeline interactive
   ────────────────────────────────────────── */

const steps = [
  {
    number: "01",
    title: "Diagnostic",
    tag: "Comprendre",
    description:
      "On identifie ce qui vous prend le plus de temps, ce qui se répète et ce qui peut être automatisé rapidement.",
  },
  {
    number: "02",
    title: "Priorisation",
    tag: "Prioriser",
    description:
      "Je définis les chantiers à plus fort impact avec une vision claire des gains attendus.",
  },
  {
    number: "03",
    title: "Déploiement",
    tag: "Construire",
    description:
      "Je construis la solution directement dans votre environnement, sans ajouter de complexité.",
  },
  {
    number: "04",
    title: "Transmission",
    tag: "Transmettre",
    description:
      "Documentation, prise en main et ajustements. Votre équipe dispose d'un système clair et exploitable.",
  },
];

function Method() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const inView = useInView(timelineRef, { once: true, margin: "-100px" });
  const [lit, setLit] = useState(-1);

  useEffect(() => {
    if (!inView) return;
    const timers = steps.map((_, i) =>
      setTimeout(() => setLit((prev) => Math.max(prev, i)), 350 + i * 360)
    );
    return () => timers.forEach(clearTimeout);
  }, [inView]);

  return (
    <section
      className="relative py-20 lg:py-28 overflow-hidden"
      id="methode"
      style={{ background: DARK }}
    >
      <div className="relative max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-semibold tracking-[0.15em] uppercase text-gray-500 mb-4"
          >
            Méthode
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="text-3xl lg:text-4xl font-bold text-white tracking-tight"
          >
            Une approche simple, du diagnostic au déploiement
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-lg text-gray-400 max-w-xl"
          >
            Chaque mission suit une logique claire : comprendre, prioriser,
            construire et transmettre.
          </motion.p>
        </motion.div>

        <div
          ref={timelineRef}
          className={`method-timeline mt-14 ${inView ? "run" : ""}`}
        >
          <div className="mt-track">
            <div className="mt-fill" />
          </div>
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`mt-step ${i <= lit ? "lit" : ""}`}
            >
              <div className="mt-rail">
                <span className="mt-node">
                  <i className="mt-num">{step.number}</i>
                </span>
              </div>
              <div className="mt-card">
                <div className="mt-card-head">
                  <h3>{step.title}</h3>
                  <span className="mt-tag">{step.tag}</span>
                </div>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="mt-14"
        >
          <p className="text-gray-500 mb-5">
            En 30 minutes, on peut déjà identifier vos meilleurs leviers
            d&apos;automatisation.
          </p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-white text-gray-900 pl-8 pr-6 py-4 rounded-full text-base font-semibold hover:bg-gray-100 transition-colors"
          >
            Réserver l&apos;audit
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   RÉALISATIONS — fond blanc
   ────────────────────────────────────────── */

const cases = [
  {
    client: "Sabine C., courtière en assurance",
    avatar: "/sabine-c.jpg",
    problem:
      "Pour chaque client, Sabine devait ouvrir 5 PDF de compagnies différentes et chercher les mêmes informations à des endroits différents dans chaque contrat. 40 minutes par comparatif, à jongler entre les documents.",
    solution:
      "Un outil qui prend les PDF sélectionnés par Sabine et les fusionne en un seul comparatif. Toutes les garanties alignées au même endroit, sur un seul document, prêt à envoyer au client.",
    stats: [{ value: "40→5", unit: "min", caption: "par comparatif" }],
  },
  {
    client: "Pascal D., courtier en assurance vie",
    avatar: "/pascal-d.jpg",
    problem:
      "Pascal envoyait un email pour demander les pièces, puis relançait 2 à 3 fois par client. Les documents arrivaient en pièce jointe, se perdaient dans la boîte mail, et certains dossiers restaient bloqués des semaines.",
    solution:
      "Un portail simple où chaque client voit la liste des pièces à fournir et les dépose lui-même. Le portail relance automatiquement tant que le dossier est incomplet. Pascal voit en un clic quels dossiers sont complets et lesquels attendent.",
    stats: [
      { value: "2×", unit: "", caption: "plus rapide à collecter" },
      { value: "45", unit: "min", caption: "gagnées par jour" },
    ],
  },
];

function CaseStudies() {
  return (
    <section className="py-20 lg:py-28" id="realisations">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-semibold tracking-[0.15em] uppercase text-gray-400 mb-4"
          >
            Réalisations
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight"
          >
            Des résultats concrets
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-lg text-gray-500 max-w-xl"
          >
            Quelques exemples de missions menées pour accélérer l&apos;exécution
            et réduire le temps perdu.
          </motion.p>

          <div className="mt-14 space-y-8">
            {cases.map((c, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="border border-gray-200 rounded-2xl p-8 lg:p-10"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0 overflow-hidden">
                    <Image
                      src={c.avatar}
                      alt={c.client}
                      width={40}
                      height={40}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {c.client}
                  </span>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-3">
                      Problème
                    </h4>
                    <p className="text-[17px] text-gray-600 leading-relaxed">
                      {c.problem}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-3">
                      Solution
                    </h4>
                    <p className="text-[17px] text-gray-600 leading-relaxed">
                      {c.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-100 flex flex-wrap gap-12">
                  {c.stats.map((stat, j) => (
                    <div key={j}>
                      <span className="text-4xl lg:text-5xl font-black text-gradient-brand">
                        {stat.value}
                      </span>
                      {stat.unit && (
                        <span className="text-lg font-semibold text-gray-400 ml-2">
                          {stat.unit}
                        </span>
                      )}
                      <p className="text-sm text-gray-400 mt-1">
                        {stat.caption}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   TÉMOIGNAGE — fond gris clair
   ────────────────────────────────────────── */

function Testimonial() {
  return (
    <section className="py-16 lg:py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center text-center"
          >
            <div className="w-14 h-14 rounded-full overflow-hidden mb-5">
              <Image
                src="/benoit-a.jpg"
                alt="Benoit Asso"
                width={56}
                height={56}
                className="object-cover w-full h-full"
              />
            </div>
            <blockquote className="text-xl lg:text-2xl text-gray-700 font-medium leading-relaxed max-w-2xl italic">
              &ldquo;Honoré a su identifier un besoin chronophage que je
              n&apos;avais même pas quantifié, et a su en plus d&apos;automatiser
              la tâche, la structurer me permettant de mettre à l&apos;échelle et
              développer mon activité. 1h30 gagnée par jour.&rdquo;
            </blockquote>
            <p className="mt-5 text-sm font-semibold text-gray-900">
              Benoit Asso
            </p>
            <p className="text-sm text-gray-500">Indépendant</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   CTA FINAL — fond sombre
   ────────────────────────────────────────── */

function FinalCTA() {
  return (
    <section
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{ background: DARK }}
    >
      <div className="relative max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.h2
            variants={fadeUp}
            className="text-3xl lg:text-4xl font-bold text-white tracking-tight"
          >
            Réservez votre audit de 30 minutes
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-5 text-lg text-gray-400 max-w-xl mx-auto leading-relaxed"
          >
            On fait le point sur vos outils, vos process et vos points de
            friction. Vous repartez avec une vision claire des gains possibles et
            des actions prioritaires.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-white text-gray-900 pl-8 pr-6 py-4 rounded-full text-base font-semibold hover:bg-gray-100 transition-colors"
            >
              Réserver un appel
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#1A3A2A] border border-[#25D366]/30 text-white pl-8 pr-6 py-4 rounded-full text-base font-medium hover:bg-[#1F4D32] transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Écrire sur WhatsApp
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2"
          >
            {TRUST.map((item) => (
              <span
                key={item}
                className="flex items-center gap-2 text-sm text-gray-500"
              >
                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                {item}
              </span>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-14 flex flex-col items-center gap-4"
          >
            <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-white/10">
              <Image
                src="/honore.jpg"
                alt="Honoré Debavelaere"
                width={64}
                height={64}
                className="object-cover w-full h-full"
              />
            </div>
            <div>
              <p className="text-base font-semibold text-white">
                Honoré Debavelaere
              </p>
              <p className="text-sm text-gray-500">
                Automatisation IA pour courtiers en assurance et en prêt
              </p>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://fr.linkedin.com/in/honor%C3%A9-debavelaere-bb14ba230"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <span className="text-gray-600">·</span>
              <a
                href="mailto:honore@noredai.digital"
                className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
              >
                Email
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
