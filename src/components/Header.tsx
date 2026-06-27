"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header({ lang = "en" }: { lang?: "en" | "de" }) {
  const [open, setOpen] = useState(false);
  const prefix = lang === "de" ? "/de" : "";

  const nav = lang === "de"
    ? [
        { href: `${prefix}`, label: "Startseite" },
        { href: `${prefix}#funktionen`, label: "Funktionen" },
        { href: `${prefix}#preise`, label: "Preise" },
        { href: `${prefix}#download`, label: "Download" },
      ]
    : [
        { href: "/", label: "Home" },
        { href: "/#features", label: "Features" },
        { href: "/#pricing", label: "Pricing" },
        { href: "/#download", label: "Download" },
      ];

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur border-b border-cream-dark">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href={prefix || "/"} className="font-heading text-teal text-xl font-bold tracking-wide">
          Mummy&apos;s Sugar Care
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-semibold text-teal hover:text-gold transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={lang === "de" ? "/de" : "/"}
            className="text-xs font-semibold text-gold border border-gold rounded-full px-3 py-1 hover:bg-gold hover:text-white transition-colors"
          >
            {lang === "de" ? "EN" : "DE"}
          </Link>
        </nav>
        <button
          className="md:hidden text-teal"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-cream border-t border-cream-dark px-6 pb-4 space-y-3">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="block text-sm font-semibold text-teal hover:text-gold"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={lang === "de" ? "/" : "/de"}
            className="block text-xs font-semibold text-gold"
            onClick={() => setOpen(false)}
          >
            {lang === "de" ? "English" : "Deutsch"}
          </Link>
        </div>
      )}
    </header>
  );
}
