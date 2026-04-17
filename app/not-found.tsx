import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="text-center">
        <p className="heading-display text-brand-accent/20 text-[120px] lg:text-[180px] leading-none mb-4 select-none">
          404
        </p>
        <h1 className="heading-display text-white text-2xl lg:text-3xl mb-3">
          Page introuvable
        </h1>
        <p className="text-brand-muted text-sm mb-8">
          Cette page n&apos;existe pas ou a été déplacée.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-brand-primary text-white text-xs font-semibold uppercase tracking-wider hover:bg-brand-accent transition-colors duration-300"
        >
          Retour à l&apos;accueil
        </Link>
      </div>
    </section>
  );
}
