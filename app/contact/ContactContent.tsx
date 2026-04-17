"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";

const CalEmbed = dynamic(() => import("@/components/ui/CalEmbed"), { ssr: false });

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function ContactContent() {
  return (
    <>
      {/* Header */}
      <section className="relative pt-32 lg:pt-40 pb-8 lg:pb-12 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute top-[30%] right-[20%] w-[400px] h-[400px] rounded-full bg-brand-primary/[0.04] blur-[120px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p
              variants={fadeUp}
              className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-6"
            >
              Contact
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="heading-display text-white text-[clamp(40px,7vw,72px)] max-w-3xl"
            >
              Réservez votre appel découverte.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-brand-body text-lg lg:text-xl max-w-xl mt-6 leading-relaxed"
            >
              15 minutes pour identifier vos tâches automatisables et calculer le temps récupérable.
              Gratuit et sans engagement.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Cal.com + Info */}
      <section className="border-t border-brand-accent/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-20">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {/* Left — Info */}
            <motion.div variants={fadeUp} className="lg:col-span-4">
              <div className="space-y-8">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-brand-muted mb-3">
                    Ce qu&apos;on couvre en 15 min
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Cartographie de vos process",
                      "Identification des tâches automatisables",
                      "Estimation du temps récupéré",
                      "Démonstration personnalisée",
                      "Proposition de plan d\u0027action",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2 shrink-0" />
                        <span className="text-white text-base">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-brand-accent/15 space-y-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-brand-muted mb-3">
                    Contact direct
                  </p>
                  <a
                    href="tel:+33695062099"
                    className="block text-white text-lg font-semibold hover:text-brand-accent transition-colors"
                  >
                    06 95 06 20 99
                  </a>
                  <a
                    href="mailto:honore.debavelaere@noredai.digital"
                    className="block text-brand-body text-base hover:text-white transition-colors"
                  >
                    honore.debavelaere@noredai.digital
                  </a>
                  <a
                    href="https://fr.linkedin.com/in/honor%C3%A9-debavelaere-bb14ba230"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-brand-body text-base hover:text-white transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right — Cal embed */}
            <motion.div variants={fadeUp} className="lg:col-span-8">
              <div className="bg-white rounded-2xl overflow-hidden" style={{ minHeight: "520px" }}>
                <CalEmbed />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Fallback contact form */}
      <ContactForm />
    </>
  );
}

/* ═══════════════════════════════════════════
   FALLBACK FORM
   ═══════════════════════════════════════════ */
function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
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
    <section className="border-t border-brand-accent/15 bg-brand-surface-alt">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="max-w-2xl mx-auto"
        >
          <motion.div variants={fadeUp} className="text-center mb-10">
            <p className="text-brand-accent text-[11px] font-semibold uppercase tracking-[0.3em] mb-4">
              Pas disponible sur ces créneaux ?
            </p>
            <h2 className="heading-display text-white text-[clamp(24px,4vw,36px)] mb-3">
              Envoyez-moi un message.
            </h2>
            <p className="text-brand-body text-base">
              Je vous réponds sous 24h avec un créneau qui vous convient.
            </p>
          </motion.div>

          <motion.div variants={fadeUp}>
            {submitted ? (
              <div className="text-center p-8 border border-brand-accent/25 rounded-2xl bg-brand-surface/60">
                <div className="w-12 h-12 rounded-full bg-brand-primary flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-white text-lg font-semibold mb-2">Message envoyé.</p>
                <p className="text-brand-body text-base">
                  Je vous réponds sous 24h. En attendant, vous pouvez aussi m&apos;appeler directement
                  au <a href="tel:+33695062099" className="text-brand-accent hover:text-white transition-colors">06 95 06 20 99</a>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-white text-sm font-semibold mb-2">
                    Votre nom
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full bg-brand-dark/60 border border-brand-accent/25 rounded-xl px-5 py-4 text-white text-base placeholder:text-brand-muted focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/30 transition-colors"
                    placeholder="Jean Dupont"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-white text-sm font-semibold mb-2">
                    Email professionnel
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full bg-brand-dark/60 border border-brand-accent/25 rounded-xl px-5 py-4 text-white text-base placeholder:text-brand-muted focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/30 transition-colors"
                    placeholder="jean@entreprise.fr"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-white text-sm font-semibold mb-2">
                    Décrivez votre besoin en 2 lignes
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="w-full bg-brand-dark/60 border border-brand-accent/25 rounded-xl px-5 py-4 text-white text-base placeholder:text-brand-muted focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/30 transition-colors resize-none"
                    placeholder="Ex : Je passe 2h/jour à saisir des données dans mon CRM après mes appels clients..."
                  />
                </div>
                {error && (
                  <p className="text-red-400 text-sm">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="group w-full bg-brand-primary text-white px-8 py-4 rounded-xl font-semibold text-[13px] uppercase tracking-wider hover:bg-brand-accent transition-colors duration-300 inline-flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Envoi en cours..." : "Envoyer le message"}
                  {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
