import Link from "next/link";

const BOOKING_URL = "https://cal.com/honore-vm9vb7/15min";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <span className="text-[13px] font-bold tracking-[0.2em] uppercase text-gray-900">
              Honoré Debavelaere
            </span>
            <p className="mt-3 text-sm text-gray-500 max-w-xs leading-relaxed">
              Honoré Debavelaere · Expert automatisation IA pour courtiers en assurance.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 sm:gap-16">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
                Navigation
              </h4>
              <ul className="space-y-2">
                {[
                  { href: "#services", label: "Services" },
                  { href: "#methode", label: "Méthode" },
                  { href: "#realisations", label: "Réalisations" },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
                Contact
              </h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="mailto:honore@noredai.digital"
                    className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
                  >
                    honore@noredai.digital
                  </a>
                </li>
                <li>
                  <a
                    href="https://fr.linkedin.com/in/honor%C3%A9-debavelaere-bb14ba230"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-brand hover:text-brand-dark transition-colors"
                  >
                    Prendre RDV →
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Honoré Debavelaere · France
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/mentions-legales"
              className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
              Mentions légales
            </Link>
            <Link
              href="/confidentialite"
              className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
