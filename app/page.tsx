"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import PortalMock, { type Step } from "@/components/PortalMock";
import CrmMock from "@/components/CrmMock";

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
      <TwoScreens />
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
    <section className="pt-24 pb-12 lg:pt-40 lg:pb-28">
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
                </strong>
                <span className="hidden sm:inline">
                  {" · "}
                  Déployé en 5 à 10 jours
                </span>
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
                className="flex items-center gap-2 text-sm text-gray-500"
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
    task: "Relancer vos clients : pièces manquantes, propositions non signées, impayés",
  },
  {
    time: "25",
    unit: "min",
    task: "Suivre l'avancement de chaque dossier auprès des compagnies et des banques",
  },
  {
    time: "20",
    unit: "min",
    task: "Rédiger les mêmes emails de suivi après chaque rendez-vous",
  },
  {
    time: "15",
    unit: "min",
    task: "Ressaisir vos notes de rendez-vous dans le CRM",
  },
];

function Diagnostic() {
  return (
    <section
      className="relative py-14 lg:py-28 overflow-hidden"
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
            <span className="font-editorial italic text-gradient-brand text-xl">
              90
            </span>{" "}
            minutes par jour. Plus de 7 heures par semaine.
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
      "Relances automatiques de vos clients et de vos partenaires",
      "Emails de suivi rédigés pour vous après chaque rendez-vous",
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
      "Portail de collecte de pièces, avec relance automatique jusqu'à réception",
      "Tableau de bord de l'état de vos dossiers en cours",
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
    <section className="py-14 lg:py-28" id="services">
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
            {" : recontact annuel automatisé, détection des échéances et campagnes de recommandation."}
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
   DEUX ÉCRANS — le même dossier vu par le client et par le courtier
   Cabinet fictif (Nexora), cohérent avec la capture du portail.
   ────────────────────────────────────────── */

/* Barre de fenêtre macOS : pastilles fermer, réduire, agrandir. */
function MacBar({ dark = false }: { dark?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-2 px-4 py-3 border-b ${
        dark ? "bg-[#1E1F23] border-[#2A2C31]" : "bg-[#F3F4F6] border-gray-200"
      }`}
    >
      <span className="w-3 h-3 rounded-full bg-[#FF5F57] ring-1 ring-inset ring-black/10" />
      <span className="w-3 h-3 rounded-full bg-[#FEBC2E] ring-1 ring-inset ring-black/10" />
      <span className="w-3 h-3 rounded-full bg-[#28C840] ring-1 ring-inset ring-black/10" />
    </div>
  );
}

/* Les cinq étapes du même dossier. Un seul sélecteur pilote les deux écrans,
   pour montrer que le portail et le tableau du courtier sont liés.
   Pas de défilement automatique : on ouvre sur l'étape la plus parlante. */
const STEPS: { key: Step; label: string; lead: string; punch: string }[] = [
  {
    key: "depart",
    label: "À fournir",
    lead: "Claire accepte le devis et reçoit son lien. Elle voit tout de suite les trois pièces attendues.",
    punch: "Rien à installer, aucun compte à créer.",
  },
  {
    key: "envoi",
    label: "Envoi",
    lead: "Claire prend sa carte d'identité en photo depuis son téléphone.",
    punch: "La ligne change aussitôt dans votre tableau.",
  },
  {
    key: "attente",
    label: "Vérification",
    lead: "La pièce arrive chez Léa. Claire sait qu'on lui répond sous 24 heures.",
    punch: "Elle n'appelle pas pour savoir si c'est bien arrivé.",
  },
  {
    key: "refus",
    label: "Refusée",
    lead: "Léa refuse la pièce depuis son tableau. Claire voit le motif sur son lien et redépose.",
    punch: "Aucun mail, aucun appel.",
  },
  {
    key: "complet",
    label: "Complet",
    lead: "Les trois pièces sont validées, le dossier passe à la signature.",
    punch: "Sans une seule relance écrite à la main.",
  },
];

function StepPicker({ step, onChange }: { step: Step; onChange: (s: Step) => void }) {
  const i = STEPS.findIndex((s) => s.key === step);
  const list = useRef<HTMLDivElement>(null);
  /* Sur mobile, la liste déborde : on la fait glisser jusqu'à l'étape active,
     sans faire défiler la page. */
  useEffect(() => {
    const el = list.current;
    const btn = el?.children[i] as HTMLElement | undefined;
    if (!el || !btn) return;
    const target = btn.offsetLeft - (el.clientWidth - btn.offsetWidth) / 2;
    el.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, [i]);
  const go = (d: number) => onChange(STEPS[(i + d + STEPS.length) % STEPS.length].key);
  const arrow =
    "flex-none w-9 h-9 rounded-full border border-gray-300 bg-white items-center justify-center text-gray-500 transition-colors hover:text-gray-900 hover:border-gray-400";
  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={() => go(-1)} aria-label="Étape précédente" className={`${arrow} hidden sm:flex`}>
        <ChevronLeft className="w-4 h-4" />
      </button>
      <div
        ref={list}
        role="tablist"
        aria-label="Étapes du dossier"
        className="flex-1 min-w-0 flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        {STEPS.map((s, n) => {
          const active = s.key === step;
          return (
            <button
              key={s.key}
              type="button"
              role="tab"
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              onClick={() => onChange(s.key)}
              className={`flex-none flex items-center gap-2 rounded-full px-3 sm:px-3.5 py-2 text-[13px] sm:text-sm font-medium transition-colors ${
                active
                  ? "bg-gray-900 text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:text-gray-900"
              }`}
            >
              <span
                className={`hidden sm:flex w-5 h-5 rounded-full text-[11px] font-semibold items-center justify-center ${
                  active ? "bg-white/15 text-white" : "bg-gray-100 text-gray-500"
                }`}
              >
                {n + 1}
              </span>
              {s.label}
            </button>
          );
        })}
      </div>
      <button type="button" onClick={() => go(1)} aria-label="Étape suivante" className={`${arrow} hidden sm:flex`}>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

function TwoScreens() {
  const [step, setStep] = useState<Step>("refus");
  const current = STEPS.find((s) => s.key === step)!;

  return (
    <section className="py-14 lg:py-28 bg-gray-50" id="apercu">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
            Concrètement
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight"
          >
            Un dossier, deux écrans
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-lg text-gray-500 max-w-2xl"
          >
            Votre client dépose ses pièces sur un lien à vos couleurs. Vous
            suivez tout depuis votre tableau de bord, qui se met à jour seul.
            Choisissez une étape, les deux écrans suivent.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 lg:mt-10 xl:-mx-16">
            <StepPicker step={step} onChange={setStep} />
          </motion.div>

          <motion.figure variants={fadeUp} className="mt-5 xl:-mx-16">
            <figcaption className="mb-3 text-sm font-semibold text-gray-700">
              Ce que voit votre client
            </figcaption>
            <div className="rounded-xl border border-gray-200 bg-white shadow-md overflow-hidden">
              <MacBar />
              <PortalMock step={step} />
            </div>
          </motion.figure>

          <motion.p
            variants={fadeUp}
            aria-live="polite"
            className="mt-12 lg:mt-16 text-[19px] text-gray-700 leading-relaxed max-w-3xl min-h-[3.5em]"
          >
            {current.lead}{" "}
            <span className="font-semibold text-gray-900">{current.punch}</span>
          </motion.p>

          <motion.div variants={fadeUp} className="mt-6 xl:-mx-16">
            <StepPicker step={step} onChange={setStep} />
          </motion.div>

          <motion.figure variants={fadeUp} className="mt-5 xl:-mx-16">
            <figcaption className="mb-3 text-sm font-semibold text-gray-700">
              Ce que vous voyez
            </figcaption>
            <div className="rounded-xl border border-[#2A2C31] bg-[#141518] shadow-md overflow-hidden">
              <MacBar dark />
              <CrmMock step={step} />
            </div>
          </motion.figure>

          <motion.p variants={fadeUp} className="mt-4 text-[13px] text-gray-400">
            Cabinet et dossiers fictifs, créés pour la démonstration.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────
   DÉROULÉ — calendrier de mission (remplace l'ancienne section Méthode)
   Colonnes type semaine d'agenda, cartes décalées en diagonale.
   ────────────────────────────────────── */

type CalCol = {
  head: string;
  label: string;
  offset: number;
  avatar?: string;
  icon?: "meet" | "whatsapp" | "n8n";
  green?: boolean;
  last?: boolean;
};

/* Logos des outils réellement utilisés pendant la mission.
   Meet pour les visios, WhatsApp pour les retours et la maintenance. */
function IcoMeet() {
  return (
    <svg viewBox="0 0 87 72" aria-hidden="true" focusable="false">
      <path fill="#00832d" d="M49.5 36l8.9 10.2 12-7.7 2-17.2L49.5 36z" />
      <path fill="#0066da" d="M0 51.5V66c0 3.3 2.7 6 6 6h14.5l3-11-3-9.5-9.9-3L0 51.5z" />
      <path fill="#e94235" d="M20.5 0L0 20.5l10.6 3 9.9-3 2.9-9.4L20.5 0z" />
      <path fill="#2684fc" d="M20.5 20.5H0v31h20.5v-31z" />
      <path
        fill="#00ac47"
        d="M82.6 8.2L69.4 19v19.5l13.3 10.8c2 1.6 4.9.1 4.9-2.4V10.6c0-2.6-3-4-5-2.4zM49.5 36v15.5h-29V72h43c3.3 0 6-2.7 6-6V54.8L49.5 36z"
      />
      <path fill="#ffba00" d="M63.5 0h-43v20.5h29V39l20.4-16.6V6c0-3.3-2.7-6-6-6z" />
    </svg>
  );
}

function IcoN8n() {
  return (
    <svg viewBox="0 0 24 24" fill="#EA4B71" aria-hidden="true" focusable="false">
      <path d="M21.4737 5.6842c-1.1772 0-2.1663.8051-2.4468 1.8947h-2.8955c-1.235 0-2.289.893-2.492 2.111l-.1038.623a1.263 1.263 0 0 1-1.246 1.0555H11.289c-.2805-1.0896-1.2696-1.8947-2.4468-1.8947s-2.1663.8051-2.4467 1.8947H4.973c-.2805-1.0896-1.2696-1.8947-2.4468-1.8947C1.1311 9.4737 0 10.6047 0 12s1.131 2.5263 2.5263 2.5263c1.1772 0 2.1663-.8051 2.4468-1.8947h1.4223c.2804 1.0896 1.2696 1.8947 2.4467 1.8947 1.1772 0 2.1663-.8051 2.4468-1.8947h1.0008a1.263 1.263 0 0 1 1.2459 1.0555l.1038.623c.203 1.218 1.257 2.111 2.492 2.111h.3692c.2804 1.0895 1.2696 1.8947 2.4468 1.8947 1.3952 0 2.5263-1.131 2.5263-2.5263s-1.131-2.5263-2.5263-2.5263c-1.1772 0-2.1664.805-2.4468 1.8947h-.3692a1.263 1.263 0 0 1-1.246-1.0555l-.1037-.623A2.52 2.52 0 0 0 13.9607 12a2.52 2.52 0 0 0 .821-1.4794l.1038-.623a1.263 1.263 0 0 1 1.2459-1.0555h2.8955c.2805 1.0896 1.2696 1.8947 2.4468 1.8947 1.3952 0 2.5263-1.131 2.5263-2.5263s-1.131-2.5263-2.5263-2.5263m0 1.2632a1.263 1.263 0 0 1 1.2631 1.2631 1.263 1.263 0 0 1-1.2631 1.2632 1.263 1.263 0 0 1-1.2632-1.2632 1.263 1.263 0 0 1 1.2632-1.2631M2.5263 10.7368A1.263 1.263 0 0 1 3.7895 12a1.263 1.263 0 0 1-1.2632 1.2632A1.263 1.263 0 0 1 1.2632 12a1.263 1.263 0 0 1 1.2631-1.2632m6.3158 0A1.263 1.263 0 0 1 10.1053 12a1.263 1.263 0 0 1-1.2632 1.2632A1.263 1.263 0 0 1 7.579 12a1.263 1.263 0 0 1 1.2632-1.2632m10.1053 3.7895a1.263 1.263 0 0 1 1.2631 1.2632 1.263 1.263 0 0 1-1.2631 1.2631 1.263 1.263 0 0 1-1.2632-1.2631 1.263 1.263 0 0 1 1.2632-1.2632" />
    </svg>
  );
}

function IcoWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const calCols: CalCol[] = [
  {
    head: "Jour 1",
    label: "Premier contact",
    offset: 0,
    avatar: "/honore.jpg",
    icon: "meet",
  },
  {
    head: "Jour 2",
    label: "Votre plan chiffré",
    offset: 52,
  },
  {
    head: "Jours 3 à 7",
    label: "Je construis sur vos outils",
    offset: 104,
    icon: "n8n",
  },
  {
    head: "Jour 8",
    label: "Prise en main",
    offset: 156,
    avatar: "/honore.jpg",
    icon: "meet",
  },
  {
    head: "Jours 9 et 10",
    label: "Mise en production",
    offset: 208,
  },
  {
    head: "Jour 40",
    label: "Point d'optimisation, non facturé",
    offset: 260,
    avatar: "/honore.jpg",
    icon: "whatsapp",
    green: true,
    last: true,
  },
];

function Method() {
  return (
    <section
      className="py-14 lg:py-28"
      id="methode"
      style={{ background: "#FBFAF7" }}
    >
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
            Déroulé
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight"
          >
            De l&apos;audit à la mise en production, en 10 jours
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-lg text-gray-500 max-w-2xl"
          >
            Vous n&apos;avez rien à faire entre le Jour 2 et le Jour 8. Et un
            mois après, on refait un point ensemble, sans facturer.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 lg:mt-14">
            <div className="cal">
              <ol className="cal-grid">
                {calCols.map((col) => (
                  <li
                    key={col.head}
                    className={`cal-col${col.last ? " is-last" : ""}`}
                  >
                    <div className="cal-head">{col.head}</div>
                    <div className="cal-body">
                      <div
                        className={`cal-ev${col.green ? " is-green" : ""}`}
                        style={{ marginTop: col.offset }}
                      >
                        <div
                          className={`cal-card${
                            col.icon ? " has-ico" : ""
                          }`}
                        >
                          {col.icon && (
                            <span
                              className={`cal-ico${
                                col.icon === "whatsapp" ? " is-wa" : ""
                              }${col.icon === "n8n" ? " is-n8n" : ""}`}
                            >
                              {col.icon === "meet" && <IcoMeet />}
                              {col.icon === "whatsapp" && <IcoWhatsApp />}
                              {col.icon === "n8n" && <IcoN8n />}
                            </span>
                          )}
                          <p>{col.label}</p>
                          {col.avatar && (
                            <span className="cal-ava">
                              <Image
                                src={col.avatar}
                                alt=""
                                width={22}
                                height={22}
                                className="w-full h-full object-cover"
                              />
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-12">
            <p className="text-gray-500 mb-5">
              Tout commence par l&apos;audit. 30 minutes, et vous savez ce qui
              est automatisable chez vous.
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-gray-900 text-white pl-8 pr-6 py-4 rounded-full text-base font-semibold hover:bg-gray-700 transition-colors shadow-sm"
            >
              Réserver l&apos;audit
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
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
      "Pour chaque client, Sabine ouvrait 5 PDF de compagnies différentes et cherchait les mêmes garanties à un endroit différent dans chaque contrat. 40 minutes par comparatif.",
    solution:
      "Un outil qui fusionne ses PDF en un seul comparatif. Toutes les garanties alignées, sur un seul document, prêt à envoyer au client.",
    stats: [{ value: "40→5", unit: "min", caption: "par comparatif" }],
  },
  {
    client: "Pascal D., courtier en assurance vie",
    avatar: "/pascal-d.jpg",
    problem:
      "Pascal relançait 2 à 3 fois par client pour obtenir les pièces. Les documents se perdaient dans sa boîte mail et certains dossiers restaient bloqués des semaines.",
    solution:
      "Un portail où chaque client dépose lui-même ses pièces, avec relance automatique tant que le dossier est incomplet. Pascal voit en un coup d'œil ce qui manque.",
    stats: [
      { value: "2×", unit: "", caption: "plus rapide à collecter" },
      { value: "45", unit: "min", caption: "gagnées par jour" },
    ],
  },
];

function CaseStudies() {
  return (
    <section className="py-14 lg:py-28" id="realisations">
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
            Deux missions récentes, avec les chiffres.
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
                      <p className="text-sm text-gray-500 mt-1">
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
    <section className="py-12 lg:py-20 bg-gray-50">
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
            On fait le point sur vos outils et vos points de friction. Vous
            repartez avec une vision claire des gains possibles.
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
