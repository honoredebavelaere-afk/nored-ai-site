"use client";

import { motion } from "framer-motion";
import { Building2, Users, Target, TrendingUp } from "lucide-react";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

const criteria = [
  {
    icon: Building2,
    title: "PME B2B",
    description: "SaaS, services, distribution, agences — avec un cycle de vente actif.",
  },
  {
    icon: Users,
    title: "5 a 50 commerciaux",
    description: "Assez pour que le temps gagne ait un impact mesurable sur le CA.",
  },
  {
    icon: Target,
    title: "Directeur commercial",
    description: "Vous voulez maximiser le temps de vente de votre equipe, pas l'admin.",
  },
  {
    icon: TrendingUp,
    title: "Beaucoup de visios",
    description: "Votre equipe fait des appels quotidiens et le CRM est toujours en retard.",
  },
];

export default function ForWho() {
  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
        >
          <p className="text-text-tertiary text-sm mb-4">Pour qui</p>
          <h2 className="text-3xl md:text-4xl heading-display max-w-xl mx-auto">
            Concu pour les equipes commerciales qui veulent vendre, pas saisir.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {criteria.map((item, i) => (
            <motion.div
              key={item.title}
              className="rounded-2xl border border-border-light bg-white p-7 hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)] transition-shadow duration-300"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease }}
            >
              <div className="w-10 h-10 rounded-xl bg-accent/[0.06] flex items-center justify-center mb-5">
                <item.icon size={18} className="text-accent" strokeWidth={1.5} />
              </div>
              <h3 className="text-base font-display font-semibold text-text-primary mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
