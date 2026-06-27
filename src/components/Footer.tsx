import Link from "next/link";

export default function Footer({ lang = "en" }: { lang?: "en" | "de" }) {
  return (
    <footer className="bg-teal text-white">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <p className="font-heading text-lg font-bold text-gold mb-2">Mummy&apos;s Sugar Care</p>
            <p className="text-sm text-white/80">
              {lang === "de"
                ? "Entwickelt für Mamas, von jemandem, der es versteht."
                : "Built for mums, by someone who gets it."}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 text-sm">
            <div className="space-y-2">
              <p className="font-semibold text-gold">
                {lang === "de" ? "Folge uns" : "Follow us on"}
              </p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-gold transition-colors">Instagram</a>
                <a href="#" className="hover:text-gold transition-colors">Pinterest</a>
              </div>
            </div>
            <div className="space-y-2">
              <p className="font-semibold text-gold">
                {lang === "de" ? "Rechtliches" : "Legal"}
              </p>
              <div className="flex gap-4">
                <Link href="#" className="hover:text-gold transition-colors">
                  {lang === "de" ? "Datenschutz" : "Privacy Policy"}
                </Link>
                <Link href="#" className="hover:text-gold transition-colors">
                  {lang === "de" ? "Nutzungsbedingungen" : "Terms of Use"}
                </Link>
                <Link href="#" className="hover:text-gold transition-colors">
                  {lang === "de" ? "Kontakt" : "Contact"}
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-white/20 text-center text-xs text-white/60">
          © {new Date().getFullYear()} Mummy&apos;s Sugar Care. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
