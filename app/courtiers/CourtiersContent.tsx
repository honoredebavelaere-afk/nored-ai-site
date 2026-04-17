"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Shield, Clock, FileText, Mail, Users } from "lucide-react";
import Link from "next/link";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function CourtiersContent() {
  return (
    <>
      <Hero />
      <PainPoints />
      <Solutions />
      <BeforeAfter />
      <Testimonial />
      <Process />
      <Pricing />
      <FAQ />
      <CTA />
    </>
  );
}

/* ═══════════════════════════════════════════
   HERO — Courtier-specific
   ═══════════════════════════════════════════ */
function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute top-[10%] right-[5%] w-[600px] h-[600px] rounded-full bg-brand-primary/[0.06] blur-[150px]" />
      <div className="absolute bottom-[15%] left-[15%] w-[300px] h-[300px] rounded-full bg-brand-accent/[0.04] blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-28 pb-16 lg:pt-32 lg:pb-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-3xl"
        >
          <motion.p
            variants={fadeUp}
            className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-6"
          >
            Automatisation pour courtiers en assurance
          </motion.p>

          <motion.h1 variants={fadeUp} className="mb-6">
            <span className="heading-display text-white text-[clamp(36px,6vw,80px)] block leading-[0.85]">
              Vos devis en
            </span>
            <span className="heading-editorial text-brand-accent text-[clamp(40px,6.5vw,88px)] block leading-[0.85]">
              2 minutes
            </span>
            <span className="heading-display text-white text-[clamp(36px,6vw,80px)] block leading-[0.85]">
              au lieu de 35.
            </span>
          </motion.h1>

          <motion.p variants={fadeUp} className="text-brand-body text-lg lg:text-xl leading-relaxed max-w-xl mb-3">
            Génération de devis, relances prospects, mise à jour dossiers — on automatise
            les tâches qui vous prennent des heures chaque semaine. Déployé en 5 à 10 jours,
            sur vos outils.
          </motion.p>

          <motion.p variants={fadeUp} className="text-brand-muted text-sm mb-8">
            Pour les courtiers indépendants et cabinets de courtage en assurance
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 mb-8">
            <Link
              href="/contact"
              className="group bg-brand-primary text-white px-8 py-4 rounded-full font-semibold text-[13px] uppercase tracking-wider hover:bg-brand-accent transition-colors duration-300 inline-flex items-center gap-3"
            >
              Réserver l&apos;audit gratuit
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
            <span className="text-brand-muted text-sm">
              15 min · Gratuit · Sans engagement
            </span>
          </motion.div>

          <motion.div variants={fadeUp} className="flex items-center gap-6 text-brand-muted text-sm">
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-accent" />
              8h/semaine récupérées
            </span>
            <span className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-brand-accent" />
              Garanti ou remboursé
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   PAIN POINTS — Ce qui vous coûte du temps
   ═══════════════════════════════════════════ */
function PainPoints() {
  const pains = [
    {
      icon: FileText,
      time: "35 min",
      title: "Par devis",
      desc: "Compiler les infos du prospect, accéder aux comparateurs, formater le document, l'envoyer par email. À chaque fois.",
    },
    {
      icon: Mail,
      time: "45 min",
      title: "De relances par jour",
      desc: "Relancer les prospects qui n'ont pas signé, vérifier qui a ouvert le devis, rédiger un message personnalisé.",
    },
    {
      icon: Users,
      time: "1h30",
      title: "De saisie dossiers",
      desc: "Après chaque appel client, mettre à jour la fiche, noter les informations, synchroniser entre vos outils.",
    },
  ];

  return (
    <section className="border-y border-brand-accent/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
              Le problème
            </p>
            <h2 className="heading-display text-white text-[clamp(28px,4vw,44px)]">
              Un courtier passe 2h par jour sur des tâches qui pourraient être automatisées.
            </h2>
          </motion.div>

          <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pains.map((pain, i) => (
              <div
                key={i}
                className="bg-brand-surface border border-brand-accent/20 rounded-2xl p-8 relative overflow-hidden"
              >
                <div className="absolute top-4 right-4">
                  <pain.icon className="w-5 h-5 text-brand-accent/30" />
                </div>
                <span className="heading-display text-brand-accent text-3xl lg:text-4xl">{pain.time}</span>
                <p className="text-white text-lg font-semibold mt-2 mb-3">{pain.title}</p>
                <p className="text-brand-body text-base leading-relaxed">{pain.desc}</p>
              </div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 text-center">
            <p className="text-brand-body text-lg">
              Total : <strong className="text-white">~2h50 par jour</strong> · <strong className="text-white">~14h par semaine</strong> · <strong className="text-brand-accent">~60h par mois</strong>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SOLUTIONS — Les 3 automatisations
   ═══════════════════════════════════════════ */
function Solutions() {
  const solutions = [
    {
      num: "01",
      title: "Génération de devis automatique",
      subtitle: "Formulaire → PDF personnalisé → email envoyé",
      paragraphs: [
        "Votre prospect remplit un formulaire avec ses informations. En 2 minutes, un devis PDF professionnel est généré à votre image et envoyé automatiquement par email.",
        "Plus besoin d'aller sur 3 outils différents pour compiler les données. Le workflow récupère tout, formate le document, et l'envoie — avec un rappel de suivi programmé automatiquement.",
      ],
      result: "35 min → 2 min par devis",
      weeklyGain: "5h30/semaine",
    },
    {
      num: "02",
      title: "Relances automatiques. Zéro charge mentale.",
      subtitle: "Chaque mail sans réponse est suivi — sans que vous y pensiez",
      paragraphs: [
        "Un prospect ne répond plus ? Une relance personnalisée part au bon moment, avec le bon angle. Vous n'avez rien à planifier, rien à suivre. Le système s'en occupe.",
        "J+2 : relance douce. J+5 : angle expiration de tarif. J+10 : dernière relance avec lien calendrier. Tout reprend le contexte réel de l'échange — pas un template générique.",
      ],
      result: "+30-40% de taux de signature",
      weeklyGain: "2h/semaine",
    },
    {
      num: "03",
      title: "Mise à jour dossiers automatique",
      subtitle: "Après chaque appel, votre CRM se remplit tout seul",
      paragraphs: [
        "Après un appel client, l'IA transcrit la conversation, extrait les données clés (sinistres, contrats, échéances), et met à jour la fiche dans votre CRM — sans aucune saisie manuelle.",
        "Que vous utilisiez un tableur, Notion, un logiciel métier ou un vrai CRM — on s'adapte à vos outils. Vos dossiers sont toujours à jour, vos informations ne se perdent plus.",
      ],
      result: "12 min → 3 min par interaction",
      weeklyGain: "7h/semaine",
    },
    {
      num: "04",
      title: "Portail de collecte de documents",
      subtitle: "Vos clients déposent leurs pièces — vous recevez un dossier complet",
      paragraphs: [
        "Fini les allers-retours par email pour récupérer une carte d'identité ou une attestation. Vos clients reçoivent un lien sécurisé, déposent leurs documents, et vous êtes notifié dès que le dossier est complet.",
        "Les fichiers sont classés automatiquement. Si une pièce manque, une relance part sans intervention de votre part. Vous ne relancez plus — le système le fait.",
      ],
      result: "Dossier complet dès J+1",
      weeklyGain: "3h/semaine",
    },
    {
      num: "05",
      title: "Détection d'opportunités dans votre portefeuille",
      subtitle: "L'IA analyse vos clients existants et remonte les signaux",
      paragraphs: [
        "Votre base clients contient des opportunités que vous n'avez pas le temps d'identifier manuellement. L'IA parcourt les contrats, les échéances, les profils — et vous signale quand c'est le bon moment pour reprendre contact.",
        "Un contrat qui arrive à terme, un client sous-couvert, un changement de situation détecté — autant de signaux exploitables, remontés automatiquement dans votre tableau de bord.",
      ],
      result: "Opportunités captées automatiquement",
      weeklyGain: "CA additionnel",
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
        >
          <motion.div variants={fadeUp} className="mb-4">
            <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
              Exemples d&apos;automatisation
            </p>
            <h2 className="heading-display text-white text-[clamp(32px,5vw,52px)] max-w-3xl">
              Ce qu&apos;on peut automatiser pour vous.
            </h2>
          </motion.div>

          <motion.div variants={fadeUp} className="mb-16 max-w-2xl">
            <p className="text-brand-body text-base lg:text-lg leading-relaxed">
              Chaque mission commence par un audit de vos process réels. Ces exemples donnent une
              idée — ce qu&apos;on déploie dépend de ce qui vous coûte du temps, pas d&apos;un catalogue figé.
            </p>
          </motion.div>

          {solutions.map((s, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 py-16 border-b border-brand-accent/15 last:border-b-0"
            >
              <div className="lg:col-span-4">
                <span className="heading-display text-brand-accent/15 text-[100px] lg:text-[130px] leading-none block -mb-6 select-none">
                  {s.num}
                </span>
                <h3 className="heading-display text-white text-[24px] lg:text-[30px] mb-2">
                  {s.title}
                </h3>
                <p className="heading-editorial text-brand-accent text-base lg:text-lg mb-4">
                  {s.subtitle}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm text-brand-accent font-semibold bg-brand-primary/10 border border-brand-accent/20 px-4 py-2 rounded-full">
                    {s.result}
                  </span>
                  <span className="text-sm text-white font-semibold">
                    {s.weeklyGain} récupérées
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 lg:col-start-6">
                <div className="space-y-4">
                  {s.paragraphs.map((p, j) => (
                    <p key={j} className="text-brand-body text-base leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Sur mesure note */}
          <motion.div
            variants={fadeUp}
            className="mt-10 p-6 lg:p-8 rounded-2xl border border-brand-accent/20 bg-brand-surface/40"
          >
            <p className="text-white font-semibold text-base mb-2">
              Ces exemples ne sont pas votre liste.
            </p>
            <p className="text-brand-body text-base leading-relaxed">
              Si vous avez une tâche répétitive qui prend du temps — saisie, email, document,
              suivi, collecte d&apos;information — on peut probablement l&apos;automatiser.
              L&apos;audit de 15 min est là pour identifier exactement ça, sur vos process à vous.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   BEFORE / AFTER
   ═══════════════════════════════════════════ */
function BeforeAfter() {
  return (
    <section className="bg-brand-surface-alt border-y border-brand-accent/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="text-center mb-14">
            <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
              Récapitulatif
            </p>
            <h2 className="heading-display text-white text-[clamp(28px,4vw,44px)]">
              Votre semaine avant et après l&apos;automatisation.
            </h2>
          </motion.div>

          <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
            {/* Before */}
            <div className="border border-brand-accent/15 rounded-2xl p-8 bg-brand-dark/40">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-brand-muted mb-6">
                Avant — votre semaine typique
              </p>
              <div className="space-y-4">
                {[
                  { task: "Génération de devis", time: "5h30" },
                  { task: "Relances prospects", time: "3h30" },
                  { task: "Mise à jour dossiers", time: "7h30" },
                  { task: "Collecte de documents", time: "2h" },
                  { task: "Admin et emails divers", time: "1h30" },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-brand-accent/10 last:border-b-0">
                    <span className="text-brand-body text-base">{item.task}</span>
                    <span className="text-white font-semibold text-base">{item.time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-brand-accent/15">
                <div className="flex justify-between items-center">
                  <span className="text-white font-semibold">Total admin</span>
                  <span className="heading-display text-white text-2xl">20h</span>
                </div>
                <p className="text-brand-muted text-sm mt-1">par semaine en tâches manuelles</p>
              </div>
            </div>

            {/* After */}
            <div className="border border-brand-accent/25 rounded-2xl p-8 bg-brand-surface/60">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-brand-accent mb-6">
                Après — avec NORED AI
              </p>
              <div className="space-y-4">
                {[
                  { task: "Vérification devis (2 min/devis)", time: "0h20" },
                  { task: "Relances (automatiques)", time: "0h" },
                  { task: "Dossiers (auto-remplis)", time: "1h" },
                  { task: "Collecte documents (portail)", time: "0h15" },
                  { task: "Admin et emails divers", time: "0h45" },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-brand-accent/10 last:border-b-0">
                    <span className="text-brand-body text-base">{item.task}</span>
                    <span className="text-brand-accent font-semibold text-base">{item.time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-brand-accent/20">
                <div className="flex justify-between items-center">
                  <span className="text-white font-semibold">Total admin</span>
                  <span className="heading-display text-brand-accent text-2xl">2h20</span>
                </div>
                <p className="text-brand-muted text-sm mt-1">par semaine — le reste est automatisé</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="text-center">
            <div className="inline-flex items-baseline gap-3 mb-2">
              <span className="heading-display text-white text-[48px] lg:text-[64px]">+17h</span>
              <span className="heading-editorial text-brand-accent text-xl lg:text-2xl">récupérées par semaine</span>
            </div>
            <p className="text-brand-muted text-base">
              Soit l&apos;équivalent de 2 jours complets par semaine réinvestis dans vos rendez-vous et votre développement commercial.
            </p>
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
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-4xl mx-auto"
        >
          <span className="heading-editorial text-brand-accent/30 text-[80px] leading-none block -mb-4 select-none">
            &ldquo;
          </span>
          <blockquote className="heading-editorial text-white text-[clamp(20px,3vw,32px)] leading-[1.3]">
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

          <div className="mt-12 grid grid-cols-3 gap-6">
            {[
              { value: "+40%", label: "de dossiers traités" },
              { value: "2h", label: "récupérées par jour" },
              { value: "7 jours", label: "de déploiement" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <span className="heading-display text-brand-accent text-2xl lg:text-3xl">{stat.value}</span>
                <p className="text-brand-muted text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   PROCESS — Comment ça marche
   ═══════════════════════════════════════════ */
function Process() {
  const steps = [
    {
      num: "01",
      title: "Audit gratuit",
      duration: "15 min",
      desc: "On analyse vos process actuels : comment vous faites vos devis, vos relances, votre suivi client. On identifie ce qui peut être automatisé et on calcule le temps récupérable.",
    },
    {
      num: "02",
      title: "Conception sur mesure",
      duration: "2-3 jours",
      desc: "On conçoit vos workflows d'automatisation, connectés à vos outils (votre CRM, votre boîte mail, vos formulaires). Rien de générique — tout est adapté à votre façon de travailler.",
    },
    {
      num: "03",
      title: "Déploiement et formation",
      duration: "5-10 jours",
      desc: "Mise en production, tests en conditions réelles, et formation incluse. Vos automatisations fonctionnent dès le premier jour. On vous donne toute la documentation.",
    },
    {
      num: "04",
      title: "Suivi et ajustements",
      duration: "30 jours inclus",
      desc: "On suit les résultats ensemble pendant 30 jours. Si quelque chose ne fonctionne pas comme prévu, on ajuste. Garanti résultat ou remboursé.",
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
        >
          <motion.div variants={fadeUp} className="mb-16">
            <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
              Comment ça marche
            </p>
            <h2 className="heading-display text-white text-[clamp(32px,5vw,48px)]">
              De l&apos;audit au déploiement en 10 jours.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="border border-brand-accent/20 rounded-2xl p-6 bg-brand-surface/40 relative"
              >
                <span className="heading-display text-brand-accent/20 text-[60px] leading-none block -mb-2 select-none">
                  {step.num}
                </span>
                <h3 className="heading-display text-white text-lg mb-1">{step.title}</h3>
                <span className="heading-editorial text-brand-accent text-sm">{step.duration}</span>
                <p className="text-brand-body text-base leading-relaxed mt-4">{step.desc}</p>
              </motion.div>
            ))}
          </div>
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
    <section className="bg-brand-surface-alt border-y border-brand-accent/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-xl mx-auto"
        >
          <div className="text-center mb-10">
            <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
              Investissement
            </p>
            <h2 className="heading-display text-white text-[clamp(28px,4vw,44px)]">
              Un prix clair. Une garantie concrète.
            </h2>
          </div>

          <div className="border border-brand-accent/25 rounded-2xl p-8 lg:p-10 bg-brand-surface/60">
            <p className="text-brand-muted text-sm uppercase tracking-wider mb-2">
              Automatisation courtier
            </p>
            <div className="flex items-baseline gap-3 mb-8">
              <span className="text-brand-muted text-lg">à partir de</span>
              <span className="heading-display text-white text-[56px]">900€</span>
            </div>

            <ul className="space-y-4 mb-8">
              {[
                "Audit complet de vos process courtage",
                "Automatisation devis + relances + dossiers",
                "Connexion à vos outils existants",
                "Formation personnalisée",
                "Support 30 jours inclus",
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
              Premier audit offert · 15 min · Sans engagement
            </p>
          </div>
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
      q: "Je n'utilise pas de CRM, ça marche quand même ?",
      a: "Oui. On s'adapte à vos outils actuels — même si c'est un tableur Excel ou Google Sheets. L'automatisation se connecte à ce que vous utilisez déjà, sans migration.",
    },
    {
      q: "Comment fonctionne la génération de devis ?",
      a: "Votre prospect remplit un formulaire en ligne (qu'on crée pour vous si besoin). Les données sont récupérées, formatées dans un PDF à votre image, et envoyées par email automatiquement. Vous recevez une copie pour vérification.",
    },
    {
      q: "Mes données clients sont-elles sécurisées ?",
      a: "Oui. Les solutions sont conformes au RGPD et hébergées en Europe. Vos données de clients et de prospects ne transitent pas par des services tiers non autorisés.",
    },
    {
      q: "Combien de temps dure le déploiement ?",
      a: "Entre 5 et 10 jours ouvrés, de l'audit initial à la mise en production. Cela inclut la configuration, les tests en conditions réelles, et votre formation.",
    },
    {
      q: "Et si je veux arrêter après le déploiement ?",
      a: "Vos automatisations vous appartiennent. Si vous arrêtez le suivi, tout reste en place et continue de fonctionner. Il n'y a pas d'abonnement obligatoire.",
    },
    {
      q: "Je ne suis pas à l'aise avec la technologie.",
      a: "C'est exactement pour ça qu'on existe. Vous n'avez rien à installer ni à configurer. On s'occupe de tout. Votre seule action : continuer à travailler comme d'habitude, sauf que les tâches répétitives disparaissent.",
    },
  ];

  return (
    <section className="section-divider">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="mb-14">
            <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
              Questions fréquentes
            </p>
            <h2 className="heading-display text-white text-[clamp(28px,4vw,44px)]">
              Ce que les courtiers nous demandent.
            </h2>
          </motion.div>

          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-12 py-7 border-b border-brand-accent/15 last:border-b-0"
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
              Courtiers en assurance
            </p>
            <h2 className="heading-display text-white text-[clamp(28px,5vw,52px)] mb-5">
              Calculez combien d&apos;heures vous récupérez chaque semaine.
            </h2>
            <p className="text-brand-body text-lg leading-relaxed mb-10 max-w-lg mx-auto">
              15 minutes d&apos;appel. On analyse vos tâches répétitives et on vous dit précisément
              ce qu&apos;on peut automatiser — et combien de temps ça vous rapporte.
            </p>
            <Link
              href="/contact"
              className="group bg-brand-primary text-white px-10 py-5 rounded-full font-semibold text-[13px] uppercase tracking-wider hover:bg-brand-accent transition-colors duration-300 inline-flex items-center gap-3"
            >
              Réserver l&apos;audit gratuit
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
            <p className="text-brand-muted text-sm mt-4">
              Sans engagement · Garanti résultat ou remboursé
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
