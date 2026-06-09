import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site noredai.digital, édité par Honoré Debavelaere.",
  alternates: { canonical: "/mentions-legales" },
};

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
              Entrepreneur individuel (EI)<br />
              SIREN : 941 633 919<br />
              SIRET (siège) : 941 633 919 00019<br />
              Code APE : 62.01Z (programmation informatique)<br />
              Siège : 58 rue de Monceau, 75008 Paris, France<br />
              TVA non applicable, article 293 B du CGI<br />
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
              Site web : vercel.com<br />
              Contact : privacy@vercel.com
            </p>
          </div>

          <div>
            <h2 className="text-gray-900 text-lg font-semibold mb-3">Propriété intellectuelle</h2>
            <p>
              L&apos;ensemble des contenus de ce site (textes, images, graphismes, logo, icônes,
              structure) est la propriété exclusive d&apos;Honoré Debavelaere, sauf mention contraire.
              Toute reproduction, représentation, modification ou diffusion, totale ou partielle, sans
              autorisation écrite préalable est interdite et constitue une contrefaçon au sens des
              articles L.335&#8209;2 et suivants du Code de la propriété intellectuelle.
            </p>
          </div>

          <div>
            <h2 className="text-gray-900 text-lg font-semibold mb-3">Données personnelles</h2>
            <p>
              Le traitement des données personnelles collectées via ce site est détaillé dans la{" "}
              <Link href="/confidentialite" className="text-gray-900 underline underline-offset-4">
                politique de confidentialité
              </Link>
              . Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d&apos;un
              droit d&apos;accès, de rectification, de suppression et de portabilité de vos données,
              que vous pouvez exercer en écrivant à honore@noredai.digital.
            </p>
          </div>

          <div>
            <h2 className="text-gray-900 text-lg font-semibold mb-3">Cookies</h2>
            <p>
              Ce site n&apos;utilise aucun cookie de suivi publicitaire. Seuls des cookies techniques
              strictement nécessaires au fonctionnement du site et de l&apos;outil de prise de rendez
              vous peuvent être déposés.
            </p>
          </div>

          <div>
            <h2 className="text-gray-900 text-lg font-semibold mb-3">Responsabilité</h2>
            <p>
              Honoré Debavelaere s&apos;efforce de fournir des informations aussi précises que
              possible. Toutefois, il ne saurait être tenu responsable des omissions, inexactitudes ou
              carences dans la mise à jour de ces informations. Les services présentés sur ce site
              s&apos;adressent exclusivement à des professionnels.
            </p>
          </div>

          <div>
            <h2 className="text-gray-900 text-lg font-semibold mb-3">Liens hypertextes</h2>
            <p>
              Ce site peut contenir des liens vers des sites tiers. Honoré Debavelaere n&apos;exerce
              aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu.
            </p>
          </div>

          <div>
            <h2 className="text-gray-900 text-lg font-semibold mb-3">Droit applicable</h2>
            <p>
              Le présent site et ses mentions légales sont soumis au droit français. En cas de litige,
              et à défaut de résolution amiable, les tribunaux français seront seuls compétents.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
