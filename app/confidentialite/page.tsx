import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité — NORED AI",
  description: "Politique de confidentialité et protection des données personnelles de noredai.digital.",
  robots: { index: false, follow: false },
};

export default function Confidentialite() {
  return (
    <section className="pt-32 lg:pt-40 pb-20 lg:pb-28">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <h1 className="heading-display text-white text-[clamp(32px,5vw,48px)] mb-10">
          Politique de confidentialité
        </h1>

        <div className="space-y-8 text-brand-body text-base leading-relaxed">
          <div>
            <h2 className="text-white text-lg font-semibold mb-3">Responsable du traitement</h2>
            <p>
              NORED AI — Honoré Debavelaere<br />
              Email : honore.debavelaere@noredai.digital
            </p>
          </div>

          <div>
            <h2 className="text-white text-lg font-semibold mb-3">Données collectées</h2>
            <p>
              Nous collectons uniquement les données que vous nous transmettez volontairement via nos
              formulaires de contact et d&apos;inscription : nom, adresse email, et message.
            </p>
          </div>

          <div>
            <h2 className="text-white text-lg font-semibold mb-3">Finalité</h2>
            <p>
              Les données collectées sont utilisées exclusivement pour répondre à vos demandes de contact
              et vous envoyer le guide gratuit si vous en faites la demande. Aucune donnée n&apos;est
              vendue ou transmise à des tiers à des fins commerciales.
            </p>
          </div>

          <div>
            <h2 className="text-white text-lg font-semibold mb-3">Durée de conservation</h2>
            <p>
              Vos données sont conservées pendant une durée maximale de 3 ans à compter de votre
              dernière interaction avec NORED AI, sauf obligation légale contraire.
            </p>
          </div>

          <div>
            <h2 className="text-white text-lg font-semibold mb-3">Vos droits</h2>
            <p>
              Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification,
              de suppression et de portabilité de vos données. Vous pouvez exercer ces droits en
              nous contactant à : honore.debavelaere@noredai.digital
            </p>
          </div>

          <div>
            <h2 className="text-white text-lg font-semibold mb-3">Cookies</h2>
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
