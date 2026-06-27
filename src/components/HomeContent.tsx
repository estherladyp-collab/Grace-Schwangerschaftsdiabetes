import Header from "./Header";
import Footer from "./Footer";

const features = {
  en: [
    {
      icon: "📊",
      title: "Blood Sugar Tracking",
      desc: "Log your readings, see your patterns, and generate a professional PDF report to share with your doctor. No more scribbling numbers on paper.",
    },
    {
      icon: "🩺",
      title: "Doctor Appointment Hub",
      desc: "Write notes before your appointment, message your doctor directly from the app, and keep a full history of every conversation and decision made about your care.",
    },
    {
      icon: "🥗",
      title: "80+ GDM-Friendly Recipes",
      desc: "Breakfast, lunch, snacks, desserts, smoothies, warm teas, summer drinks — all designed to keep your blood sugar stable without making you feel like you're on a punishment diet.",
    },
    {
      icon: "🛒",
      title: "Smart Shopping List",
      desc: "The app builds your grocery list from your recipes and sends you straight to online grocery delivery. No heavy bags. No standing in line. You're pregnant, not a pack mule.",
    },
    {
      icon: "💧",
      title: "Drink Challenge Game",
      desc: "Staying hydrated is harder than it sounds. Our drink challenge turns it into a game — complete challenges, unlock levels, earn badges. Small wins every single day.",
    },
    {
      icon: "📖",
      title: "GI Index Food Library",
      desc: "Not sure if you can eat it? Check the library. A full list of foods with their glycemic index, right at your fingertips.",
    },
  ],
  de: [
    {
      icon: "📊",
      title: "Blutzucker-Tracking",
      desc: "Erfasse deine Werte, erkenne Muster und erstelle einen professionellen PDF-Bericht für deinen Arzt. Schluss mit Kritzeleien auf Papier.",
    },
    {
      icon: "🩺",
      title: "Arzttermin-Hub",
      desc: "Schreibe Notizen vor deinem Termin, schreibe deinem Arzt direkt aus der App und behalte den kompletten Verlauf aller Gespräche und Entscheidungen zu deiner Behandlung.",
    },
    {
      icon: "🥗",
      title: "80+ GDM-freundliche Rezepte",
      desc: "Frühstück, Mittagessen, Snacks, Desserts, Smoothies, warme Tees, Sommergetränke — alles so konzipiert, dass dein Blutzucker stabil bleibt, ohne dass du dich wie auf Diät fühlst.",
    },
    {
      icon: "🛒",
      title: "Smarte Einkaufsliste",
      desc: "Die App erstellt deine Einkaufsliste aus deinen Rezepten und leitet dich direkt zum Online-Lieferdienst weiter. Keine schweren Tüten. Kein Anstehen. Du bist schwanger, kein Packesel.",
    },
    {
      icon: "💧",
      title: "Trink-Challenge",
      desc: "Genug trinken ist schwieriger als man denkt. Unsere Trink-Challenge macht ein Spiel daraus — absolviere Challenges, schalte Level frei, sammle Abzeichen. Kleine Erfolge, jeden Tag.",
    },
    {
      icon: "📖",
      title: "GI-Index Lebensmittel-Bibliothek",
      desc: "Nicht sicher, ob du das essen darfst? Schau in die Bibliothek. Eine vollständige Liste von Lebensmitteln mit ihrem glykämischen Index, direkt griffbereit.",
    },
  ],
};

const steps = {
  en: [
    {
      num: "01",
      title: "Download & Set Up",
      desc: "Create your profile in under 2 minutes. Tell us your due date and we'll personalize your experience from day one.",
    },
    {
      num: "02",
      title: "Track, Plan & Eat Well",
      desc: "Log your blood sugar, browse recipes, build your shopping list, and prep for your next appointment — all in one app.",
    },
    {
      num: "03",
      title: "Go to Every Appointment Ready",
      desc: "Walk in with your PDF report, your notes, and your questions. Your doctor will notice the difference.",
    },
  ],
  de: [
    {
      num: "01",
      title: "Herunterladen & Einrichten",
      desc: "Erstelle dein Profil in unter 2 Minuten. Sag uns deinen Entbindungstermin und wir personalisieren dein Erlebnis vom ersten Tag an.",
    },
    {
      num: "02",
      title: "Tracken, Planen & Gut Essen",
      desc: "Erfasse deinen Blutzucker, stöbere durch Rezepte, erstelle deine Einkaufsliste und bereite deinen nächsten Termin vor — alles in einer App.",
    },
    {
      num: "03",
      title: "Bestens vorbereitet zum Arzt",
      desc: "Geh mit deinem PDF-Bericht, deinen Notizen und deinen Fragen zum Termin. Dein Arzt wird den Unterschied bemerken.",
    },
  ],
};

const testimonials = {
  en: [
    {
      quote: "I finally stopped feeling like I was failing at my pregnancy. This app made me feel like I had a team behind me.",
      name: "Sarah M., 32 weeks",
    },
    {
      quote: "The recipe section alone is worth it. I actually enjoy eating again.",
      name: "Lena K., postpartum",
    },
    {
      quote: "I showed my doctor my PDF report at my last appointment and she was impressed. I've never felt so prepared.",
      name: "Amira T., 28 weeks",
    },
  ],
  de: [
    {
      quote: "Ich habe endlich aufgehört, mich wie eine Versagerin in meiner Schwangerschaft zu fühlen. Diese App hat mir das Gefühl gegeben, ein ganzes Team hinter mir zu haben.",
      name: "Sarah M., 32. Woche",
    },
    {
      quote: "Allein die Rezepte sind es wert. Ich genieße das Essen endlich wieder.",
      name: "Lena K., nach der Geburt",
    },
    {
      quote: "Ich habe meinem Arzt meinen PDF-Bericht beim letzten Termin gezeigt und sie war beeindruckt. Ich war noch nie so gut vorbereitet.",
      name: "Amira T., 28. Woche",
    },
  ],
};

const copy = {
  en: {
    heroHeadline: "You're growing a life. Let us help you protect it.",
    heroSub:
      "Gestational diabetes is a lot to handle — the finger pricks, the food rules, the doctor visits. Mummy's Sugar Care puts everything you need in one place, so you can stop stressing and start enjoying your pregnancy.",
    heroCta: "Start My Free 7 Days",
    heroSmall: "No credit card required. Cancel anytime.",
    featuresHeadline: "Everything your pregnancy needs. Nothing you don't.",
    howHeadline: "Simple enough for your third trimester brain.",
    pricingHeadline: "Start free. Stay because it actually helps.",
    pricingSub:
      "Free Trial: 7 days. Full access. Zero commitment. See for yourself why mums with GDM call this their pregnancy lifeline.",
    monthly: "Monthly Plan",
    monthlyPrice: "€9.99/month",
    yearly: "Yearly Plan",
    yearlyPrice: "€79.99/year",
    yearlySave: "save 33%",
    pricingCta: "Start My Free Trial",
    testimonialsHeadline: "Real mums. Real pregnancies. Real relief.",
    finalHeadline: "Your baby deserves a mum who isn't drowning in stress.",
    finalSub:
      "You can't control getting GDM. But you can control how prepared, informed, and supported you feel. That's what we're here for.",
    finalCta: "Download Mummy's Sugar Care — Free for 7 Days",
  },
  de: {
    heroHeadline: "Du schenkst einem kleinen Menschen das Leben. Lass uns dir dabei helfen, es zu schützen.",
    heroSub:
      "Schwangerschaftsdiabetes ist eine Menge auf einmal — das ständige Messen, die Ernährungsregeln, die Arzttermine. Mummy's Sugar Care bündelt alles, was du brauchst, an einem Ort. Damit du aufhören kannst, dich zu stressen — und anfangen kannst, deine Schwangerschaft zu genießen.",
    heroCta: "7 Tage kostenlos testen",
    heroSmall: "Keine Kreditkarte nötig. Jederzeit kündbar.",
    featuresHeadline: "Alles, was deine Schwangerschaft braucht. Nichts, was sie nicht braucht.",
    howHeadline: "Einfach genug für dein Dritte-Trimester-Gehirn.",
    pricingHeadline: "Starte kostenlos. Bleib, weil es wirklich hilft.",
    pricingSub:
      "Kostenlose Testphase: 7 Tage. Voller Zugang. Null Verpflichtung. Überzeuge dich selbst, warum Mamas mit Schwangerschaftsdiabetes diese App ihre Rettungsleine nennen.",
    monthly: "Monatsplan",
    monthlyPrice: "9,99 €/Monat",
    yearly: "Jahresplan",
    yearlyPrice: "79,99 €/Jahr",
    yearlySave: "33 % sparen",
    pricingCta: "Kostenlose Testphase starten",
    testimonialsHeadline: "Echte Mamas. Echte Schwangerschaften. Echte Erleichterung.",
    finalHeadline: "Dein Baby verdient eine Mama, die nicht im Stress versinkt.",
    finalSub:
      "Du kannst nichts dafür, dass du Schwangerschaftsdiabetes hast. Aber du kannst bestimmen, wie vorbereitet, informiert und unterstützt du dich fühlst. Genau dafür sind wir da.",
    finalCta: "Mummy's Sugar Care herunterladen — 7 Tage kostenlos",
  },
};

export default function HomeContent({ lang = "en" }: { lang?: "en" | "de" }) {
  const t = copy[lang];
  const f = features[lang];
  const s = steps[lang];
  const r = testimonials[lang];

  return (
    <>
      <Header lang={lang} />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-teal to-teal-dark text-white">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 right-10 w-72 h-72 rounded-full bg-gold blur-3xl" />
            <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-white blur-3xl" />
          </div>
          <div className="relative max-w-4xl mx-auto px-6 py-24 md:py-36 text-center">
            <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              {t.heroHeadline}
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed">
              {t.heroSub}
            </p>
            <a
              href="#download"
              className="inline-block bg-gold hover:bg-gold-light text-white font-bold text-lg px-10 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              {t.heroCta}
            </a>
            <p className="mt-4 text-sm text-white/70">{t.heroSmall}</p>
          </div>
        </section>

        {/* Features */}
        <section id={lang === "de" ? "funktionen" : "features"} className="max-w-6xl mx-auto px-6 py-20 md:py-28">
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-teal text-center mb-16">
            {t.featuresHeadline}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {f.map((feat) => (
              <div
                key={feat.title}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-cream-dark"
              >
                <div className="text-4xl mb-4">{feat.icon}</div>
                <h3 className="font-heading text-lg font-bold text-teal mb-3">{feat.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{feat.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="bg-white">
          <div className="max-w-4xl mx-auto px-6 py-20 md:py-28">
            <h2 className="font-heading text-2xl md:text-4xl font-bold text-teal text-center mb-16">
              {t.howHeadline}
            </h2>
            <div className="space-y-12">
              {s.map((step) => (
                <div key={step.num} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gold/20 flex items-center justify-center">
                    <span className="font-heading text-gold font-bold text-lg">{step.num}</span>
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-teal mb-2">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id={lang === "de" ? "preise" : "pricing"} className="max-w-4xl mx-auto px-6 py-20 md:py-28">
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-teal text-center mb-6">
            {t.pricingHeadline}
          </h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-14 leading-relaxed">
            {t.pricingSub}
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-cream-dark text-center">
              <h3 className="font-heading text-lg font-bold text-teal mb-2">{t.monthly}</h3>
              <p className="text-3xl font-bold text-teal mb-6">{t.monthlyPrice}</p>
              <a
                href="#download"
                className="inline-block bg-teal hover:bg-teal-dark text-white font-semibold px-8 py-3 rounded-full transition-colors"
              >
                {t.pricingCta}
              </a>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border-2 border-gold text-center relative">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-white text-xs font-bold px-4 py-1 rounded-full">
                {t.yearlySave}
              </span>
              <h3 className="font-heading text-lg font-bold text-teal mb-2">{t.yearly}</h3>
              <p className="text-3xl font-bold text-teal mb-6">{t.yearlyPrice}</p>
              <a
                href="#download"
                className="inline-block bg-gold hover:bg-gold-light text-white font-semibold px-8 py-3 rounded-full transition-colors"
              >
                {t.pricingCta}
              </a>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-white">
          <div className="max-w-5xl mx-auto px-6 py-20 md:py-28">
            <h2 className="font-heading text-2xl md:text-4xl font-bold text-teal text-center mb-14">
              {t.testimonialsHeadline}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {r.map((item) => (
                <div
                  key={item.name}
                  className="bg-cream rounded-2xl p-8 border border-cream-dark"
                >
                  <p className="text-gray-700 italic leading-relaxed mb-6">&ldquo;{item.quote}&rdquo;</p>
                  <p className="text-sm font-semibold text-teal">— {item.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section
          id={lang === "de" ? "download" : "download"}
          className="bg-gradient-to-br from-teal to-teal-dark text-white"
        >
          <div className="max-w-3xl mx-auto px-6 py-20 md:py-28 text-center">
            <h2 className="font-heading text-2xl md:text-4xl font-bold mb-6">
              {t.finalHeadline}
            </h2>
            <p className="text-lg text-white/90 max-w-xl mx-auto mb-10 leading-relaxed">
              {t.finalSub}
            </p>
            <a
              href="#"
              className="inline-block bg-gold hover:bg-gold-light text-white font-bold text-lg px-10 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              {t.finalCta}
            </a>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
