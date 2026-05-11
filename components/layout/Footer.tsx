import Link from "next/link";

const nav = [
  { href: "/#cas-clients", label: "Cas clients" },
  { href: "/courtiers", label: "Courtiers" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-brand-accent/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-white">
              NORED AI
            </span>
            <p className="mt-4 text-brand-muted text-sm max-w-xs leading-relaxed">
              Automatisation IA sur mesure pour les entreprises qui veulent récupérer du temps.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-muted mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {nav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-body hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-muted mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="tel:+33695062099"
                  className="text-sm text-brand-body hover:text-white transition-colors"
                >
                  06 95 06 20 99
                </a>
              </li>
              <li>
                <a
                  href="mailto:honore.debavelaere@noredai.digital"
                  className="text-sm text-brand-body hover:text-white transition-colors"
                >
                  honore.debavelaere@noredai.digital
                </a>
              </li>
              <li>
                <a
                  href="https://fr.linkedin.com/in/honor%C3%A9-debavelaere-bb14ba230"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-brand-body hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-brand-accent/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-brand-muted">&copy; {new Date().getFullYear()} NORED AI · Agence d&apos;automatisation IA · France</p>
          <div className="flex items-center gap-6">
            <a href="/mentions-legales" className="text-xs text-brand-muted hover:text-white transition-colors">
              Mentions légales
            </a>
            <a href="/confidentialite" className="text-xs text-brand-muted hover:text-white transition-colors">
              Confidentialité
            </a>
          </div>
          <p className="text-xs text-brand-muted">Entreprise française</p>
        </div>
      </div>
    </footer>
  );
}
