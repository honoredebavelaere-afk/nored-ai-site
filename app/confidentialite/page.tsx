import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité et protection des données personnelles du site noredai.digital.",
  alternates: { canonical: "/confidentialite" },
};

export default function Confidentialite() {
  return (
    <section className="pt-32 lg:pt-40 pb-20 lg:pb-28">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <h1 className="text-[clamp(32px,5vw,48px)] font-black text-gray-900 tracking-tight mb-10">
          Politique de confidentialité
        </h1>

        <div className="space-y-8 text-gray-600 text-base leading-relaxed">
          <div>
            <h2 className="text-gray-900 text-lg font-semibold mb-3">Responsable du traitement</h2>
            <p>
              Honoré Debavelaere<br />
              Email : honore@noredai.digital
            </p>
          </div>

          <div>
            <h2 className="text-gray-900 text-lg font-semibold mb-3">Données collectées</h2>
            <p>
              Ce site ne contient aucun formulaire et ne collecte aucune donnée par lui-même. Des
              données ne sont traitées que lorsque vous me contactez volontairement : par email, par
              WhatsApp, ou en réservant un rendez-vous via l&apos;outil de prise de rendez-vous Cal.com
              (nom, adresse email, et éventuellement numéro de téléphone et message).
            </p>
          </div>

          <div>
            <h2 className="text-gray-900 text-lg font-semibold mb-3">Finalité</h2>
            <p>
              Les données que vous me transmettez sont utilisées exclusivement pour répondre à vos
              demandes et organiser nos échanges. Aucune donnée n&apos;est vendue ou transmise à des
              tiers à des fins commerciales.
            </p>
          </div>

          <div>
            <h2 className="text-gray-900 text-lg font-semibold mb-3">Prestataires tiers</h2>
            <p>
              La réservation de rendez-vous est assurée par Cal.com et l&apos;hébergement du site par
              Vercel. Ces prestataires peuvent traiter certaines données pour leur propre
              fonctionnement, conformément à leurs politiques de confidentialité respectives.
            </p>
          </div>

          <div>
            <h2 className="text-gray-900 text-lg font-semibold mb-3">Durée de conservation</h2>
            <p>
              Vos données sont conservées pendant une durée maximale de 3 ans à compter de notre
              dernière interaction, sauf obligation légale contraire.
            </p>
          </div>

          <div>
            <h2 className="text-gray-900 text-lg font-semibold mb-3">Vos droits</h2>
            <p>
              Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification, de
              suppression et de portabilité de vos données. Vous pouvez exercer ces droits en me
              contactant à : honore@noredai.digital
            </p>
          </div>

          <div>
            <h2 className="text-gray-900 text-lg font-semibold mb-3">Cookies</h2>
            <p>
              Ce site n&apos;utilise aucun cookie de suivi publicitaire. Seuls des cookies techniques
              strictement nécessaires au fonctionnement du site peuvent être utilisés.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
