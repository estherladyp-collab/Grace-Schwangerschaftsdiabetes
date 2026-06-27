import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Pricing — Mummy's Sugar Care",
};

export default function PricingPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-teal to-teal-dark text-white py-20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h1 className="font-heading text-3xl md:text-5xl font-bold mb-6">
              Start free. Stay because it actually helps.
            </h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Free Trial: 7 days. Full access. Zero commitment. See for yourself why mums with GDM call this their pregnancy lifeline.
            </p>
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl p-10 shadow-sm border border-cream-dark text-center">
              <h2 className="font-heading text-xl font-bold text-teal mb-2">Monthly Plan</h2>
              <p className="text-4xl font-bold text-teal mb-2">€9.99</p>
              <p className="text-gray-500 mb-8">/month</p>
              <ul className="text-left text-sm text-gray-600 space-y-3 mb-8">
                <li className="flex items-start gap-2"><span className="text-gold font-bold">✓</span> Full blood sugar tracking</li>
                <li className="flex items-start gap-2"><span className="text-gold font-bold">✓</span> 80+ GDM-friendly recipes</li>
                <li className="flex items-start gap-2"><span className="text-gold font-bold">✓</span> Doctor appointment hub</li>
                <li className="flex items-start gap-2"><span className="text-gold font-bold">✓</span> Smart shopping list</li>
                <li className="flex items-start gap-2"><span className="text-gold font-bold">✓</span> Drink challenge game</li>
                <li className="flex items-start gap-2"><span className="text-gold font-bold">✓</span> GI index food library</li>
                <li className="flex items-start gap-2"><span className="text-gold font-bold">✓</span> PDF reports</li>
              </ul>
              <a
                href="/#download"
                className="inline-block bg-teal hover:bg-teal-dark text-white font-semibold px-8 py-3 rounded-full transition-colors w-full"
              >
                Start My Free Trial
              </a>
            </div>

            <div className="bg-white rounded-2xl p-10 shadow-sm border-2 border-gold text-center relative">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-white text-xs font-bold px-4 py-1 rounded-full">
                save 33%
              </span>
              <h2 className="font-heading text-xl font-bold text-teal mb-2">Yearly Plan</h2>
              <p className="text-4xl font-bold text-teal mb-2">€79.99</p>
              <p className="text-gray-500 mb-8">/year</p>
              <ul className="text-left text-sm text-gray-600 space-y-3 mb-8">
                <li className="flex items-start gap-2"><span className="text-gold font-bold">✓</span> Everything in Monthly</li>
                <li className="flex items-start gap-2"><span className="text-gold font-bold">✓</span> Save €39.89 per year</li>
                <li className="flex items-start gap-2"><span className="text-gold font-bold">✓</span> Best value for your pregnancy journey</li>
              </ul>
              <a
                href="/#download"
                className="inline-block bg-gold hover:bg-gold-light text-white font-semibold px-8 py-3 rounded-full transition-colors w-full"
              >
                Start My Free Trial
              </a>
            </div>
          </div>
          <p className="text-center text-sm text-gray-500 mt-8">
            No credit card required. Cancel anytime.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
