import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Download — Mummy's Sugar Care",
};

export default function DownloadPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-teal to-teal-dark text-white py-20 md:py-32">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h1 className="font-heading text-3xl md:text-5xl font-bold mb-6">
              Your baby deserves a mum who isn&apos;t drowning in stress.
            </h1>
            <p className="text-lg text-white/90 max-w-xl mx-auto mb-10 leading-relaxed">
              You can&apos;t control getting GDM. But you can control how prepared, informed, and supported you feel. That&apos;s what we&apos;re here for.
            </p>
            <a
              href="#"
              className="inline-block bg-gold hover:bg-gold-light text-white font-bold text-lg px-10 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105 mb-4"
            >
              Download Mummy&apos;s Sugar Care — Free for 7 Days
            </a>
            <p className="text-sm text-white/70">No credit card required. Cancel anytime.</p>
          </div>
        </section>

        <section className="max-w-2xl mx-auto px-6 py-20 text-center">
          <h2 className="font-heading text-2xl font-bold text-teal mb-8">Coming soon to</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <div className="bg-white rounded-2xl px-10 py-6 shadow-sm border border-cream-dark">
              <p className="text-3xl mb-2">🍎</p>
              <p className="font-semibold text-teal">App Store</p>
              <p className="text-sm text-gray-500">iOS</p>
            </div>
            <div className="bg-white rounded-2xl px-10 py-6 shadow-sm border border-cream-dark">
              <p className="text-3xl mb-2">🤖</p>
              <p className="font-semibold text-teal">Google Play</p>
              <p className="text-sm text-gray-500">Android</p>
            </div>
          </div>
        </section>

        <section className="bg-cream-dark">
          <div className="max-w-2xl mx-auto px-6 py-16 text-center">
            <h2 className="font-heading text-xl font-bold text-teal mb-4">Get notified when we launch</h2>
            <p className="text-gray-600 mb-8">Sign up for early access and be the first to know.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-5 py-3 rounded-full border border-cream-dark bg-white text-sm focus:outline-none focus:ring-2 focus:ring-gold"
              />
              <button
                type="submit"
                className="bg-gold hover:bg-gold-light text-white font-semibold px-8 py-3 rounded-full transition-colors"
              >
                Notify Me
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
