import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales — NORED AI",
  description: "Mentions légales du site noredai.digital.",
  robots: { index: false, follow: false },
};

export default function MentionsLegales() {
  return (
    <section className="pt-32 lg:pt-40 pb-20 lg:pb-28">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <h1 className="heading-display text-white text-[clamp(32px,5vw,48px)] mb-10">
          Mentions légales
        </h1>

        <div className="space-y-8 text-brand-body text-base leading-relaxed">
          <div>
            <h2 className="text-white text-lg font-semibold mb-3">Éditeur du site</h2>
            <p>
              NORED AI — Honoré Debavelaere<br />
              Entrepreneur individuel<br />
              Email : honore.debavelaere@noredai.digital<br />
              Téléphone : 06 95 06 20 99
            </p>
          </div>

          <div>
            <h2 className="text-white text-lg font-semibold mb-3">Hébergement</h2>
            <p>
              Ce site est hébergé par Vercel Inc.<br />
              440 N Barranca Ave #4133, Covina, CA 91723, États-Unis<br />
              Site web : vercel.com
            </p>
          </div>

          <div>
            <h2 className="text-white text-lg font-semibold mb-3">Propriété intellectuelle</h2>
            <p>
              L&apos;ensemble des contenus (textes, images, graphismes, logo, icônes) présents sur ce site
              sont la propriété exclusive de NORED AI, sauf mention contraire. Toute reproduction,
              représentation ou diffusion, en tout ou partie, sans autorisation préalable est interdite.
            </p>
          </div>

          <div>
            <h2 className="text-white text-lg font-semibold mb-3">Responsabilité</h2>
            <p>
              NORED AI s&apos;efforce de fournir des informations aussi précises que possible. Toutefois,
              elle ne saurait être tenue responsable des omissions, inexactitudes ou carences dans la
              mise à jour de ces informations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
