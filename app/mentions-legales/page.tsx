import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales — Honoré Debavelaere",
  description: "Mentions légales du site noredai.digital, édité par Honoré Debavelaere.",
};

// À compléter par Honoré : numéro SIREN/SIRET (obligatoire pour un entrepreneur
// individuel exerçant une activité commerciale). Laisser vide masque la ligne.
const SIREN = "";

export default function MentionsLegales() {
  return (
    <section className="pt-32 lg:pt-40 pb-20 lg:pb-28">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <h1 className="text-[clamp(32px,5vw,48px)] font-black text-gray-900 tracking-tight mb-10">
          Mentions légales
        </h1>

        <div className="space-y-8 text-gray-600 text-base leading-relaxed">
          <div>
            <h2 className="text-gray-900 text-lg font-semibold mb-3">Éditeur du site</h2>
            <p>
              Honoré Debavelaere<br />
              Entrepreneur individuel<br />
              {SIREN && (
                <>
                  SIREN : {SIREN}
                  <br />
                </>
              )}
              Email : honore@noredai.digital<br />
              Téléphone : 06 95 06 20 99
            </p>
          </div>

          <div>
            <h2 className="text-gray-900 text-lg font-semibold mb-3">Directeur de la publication</h2>
            <p>Honoré Debavelaere</p>
          </div>

          <div>
            <h2 className="text-gray-900 text-lg font-semibold mb-3">Hébergement</h2>
            <p>
              Ce site est hébergé par Vercel Inc.<br />
              440 N Barranca Ave #4133, Covina, CA 91723, États-Unis<br />
              Site web : vercel.com
            </p>
          </div>

          <div>
            <h2 className="text-gray-900 text-lg font-semibold mb-3">Propriété intellectuelle</h2>
            <p>
              L&apos;ensemble des contenus (textes, images, graphismes, icônes) présents sur ce site
              sont la propriété exclusive d&apos;Honoré Debavelaere, sauf mention contraire. Toute
              reproduction, représentation ou diffusion, en tout ou partie, sans autorisation préalable
              est interdite.
            </p>
          </div>

          <div>
            <h2 className="text-gray-900 text-lg font-semibold mb-3">Responsabilité</h2>
            <p>
              Honoré Debavelaere s&apos;efforce de fournir des informations aussi précises que possible.
              Toutefois, il ne saurait être tenu responsable des omissions, inexactitudes ou carences
              dans la mise à jour de ces informations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
