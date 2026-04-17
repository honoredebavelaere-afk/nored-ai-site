"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

const logos = [
  { src: "/logos/logo-1.png", alt: "Client 1" },
  { src: "/logos/logo-2.png", alt: "Client 2" },
  { src: "/logos/logo-3.png", alt: "Client 3" },
];

export default function TrustBar() {
  return (
    <section className="py-12 px-6 border-b border-border-light">
      <div className="max-w-4xl mx-auto">
        <motion.p
          className="text-center text-xs text-text-tertiary uppercase tracking-widest font-medium mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8, ease }}
        >
          Ils automatisent avec nous
        </motion.p>

        <motion.div
          className="flex items-center justify-center gap-12 md:gap-20"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1, ease }}
        >
          {logos.map((logo, i) => (
            <motion.div
              key={logo.src}
              className="relative h-8 w-24 md:h-9 md:w-28 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ duration: 0.5, delay: 1.1 + i * 0.15, ease }}
              whileHover={{ opacity: 1 }}
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                className="object-contain"
                sizes="112px"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
