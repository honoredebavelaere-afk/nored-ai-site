"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const BOOKING_URL = "https://cal.com/honore-vm9vb7/15min";

const links = [
  { href: "#services", label: "Services" },
  { href: "#methode", label: "Méthode" },
  { href: "#realisations", label: "Réalisations" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-[0_1px_0_0_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 lg:px-8 h-16">
        <Link
          href="/"
          className="text-[13px] font-bold tracking-[0.2em] uppercase text-gray-900 hover:text-brand transition-colors"
        >
          Honoré Debavelaere
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium text-gray-500 hover:text-gray-900 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-1.5 bg-gray-900 text-white px-5 py-2 rounded-full text-[13px] font-semibold hover:bg-gray-800 transition-colors"
        >
          Réserver un audit
        </a>

        <button
          className="md:hidden text-gray-900"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          <div className="w-5 flex flex-col gap-1.5">
            <span
              className={`block h-[1.5px] bg-gray-900 transition-all duration-300 ${
                isOpen ? "rotate-45 translate-y-[4px]" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] bg-gray-900 transition-all duration-300 ${
                isOpen ? "-rotate-45 -translate-y-[4px]" : ""
              }`}
            />
          </div>
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white border-t border-gray-100 px-6 py-6 space-y-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block text-[15px] font-medium text-gray-600 hover:text-gray-900 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-4 text-center bg-gray-900 text-white px-5 py-3 rounded-full text-[13px] font-semibold"
            onClick={() => setIsOpen(false)}
          >
            Réserver un audit
          </a>
        </div>
      </div>
    </nav>
  );
}
