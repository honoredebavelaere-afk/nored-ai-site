import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="text-center">
        <p className="text-gradient-brand text-[120px] lg:text-[180px] font-black leading-none mb-4 select-none">
          404
        </p>
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 tracking-tight mb-3">
          Page introuvable
        </h1>
        <p className="text-gray-500 text-base mb-8">
          Cette page n&apos;existe pas ou a été déplacée.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gray-900 text-white text-sm font-semibold hover:bg-gray-700 transition-colors"
        >
          Retour à l&apos;accueil
        </Link>
      </div>
    </section>
  );
}
