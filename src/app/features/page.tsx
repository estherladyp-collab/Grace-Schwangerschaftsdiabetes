import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Features — Mummy's Sugar Care",
};

const features = [
  {
    icon: "📊",
    title: "Blood Sugar Tracking",
    desc: "Log your readings, see your patterns, and generate a professional PDF report to share with your doctor. No more scribbling numbers on paper.",
    detail: "Track fasting, pre-meal, post-meal, and bedtime readings. View daily, weekly, and monthly trends with color-coded charts that make it easy to spot patterns.",
  },
  {
    icon: "🩺",
    title: "Doctor Appointment Hub",
    desc: "Write notes before your appointment, message your doctor directly from the app, and keep a full history of every conversation and decision made about your care.",
    detail: "Set reminders, prepare questions in advance, and keep everything organized in one place. No more forgotten questions or lost notes.",
  },
  {
    icon: "🥗",
    title: "80+ GDM-Friendly Recipes",
    desc: "Breakfast, lunch, snacks, desserts, smoothies, warm teas, summer drinks — all designed to keep your blood sugar stable without making you feel like you're on a punishment diet.",
    detail: "Every recipe includes nutritional information, portion guidance, and glycemic impact estimates. Filter by meal type, prep time, or dietary preferences.",
  },
  {
    icon: "🛒",
    title: "Smart Shopping List",
    desc: "The app builds your grocery list from your recipes and sends you straight to online grocery delivery. No heavy bags. No standing in line. You're pregnant, not a pack mule.",
    detail: "Auto-generated from your meal plan, organized by store aisle, with one-tap integration to popular delivery services.",
  },
  {
    icon: "💧",
    title: "Drink Challenge Game",
    desc: "Staying hydrated is harder than it sounds. Our drink challenge turns it into a game — complete challenges, unlock levels, earn badges. Small wins every single day.",
    detail: "Personalized daily hydration goals based on your trimester. Gentle reminders that don't feel naggy. Celebrate milestones with fun badges.",
  },
  {
    icon: "📖",
    title: "GI Index Food Library",
    desc: "Not sure if you can eat it? Check the library. A full list of foods with their glycemic index, right at your fingertips.",
    detail: "Searchable database with GI values, serving sizes, and tips for pairing foods to minimize blood sugar spikes.",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-teal to-teal-dark text-white py-20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h1 className="font-heading text-3xl md:text-5xl font-bold mb-6">
              Everything your pregnancy needs. Nothing you don&apos;t.
            </h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Mummy&apos;s Sugar Care was designed around what pregnant women with GDM actually need — not what sounds impressive on a feature list.
            </p>
          </div>
        </section>
        <section className="max-w-4xl mx-auto px-6 py-20">
          <div className="space-y-16">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={`flex flex-col md:flex-row gap-8 items-start ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
              >
                <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-gold/20 flex items-center justify-center text-5xl">
                  {f.icon}
                </div>
                <div>
                  <h2 className="font-heading text-xl font-bold text-teal mb-3">{f.title}</h2>
                  <p className="text-gray-700 leading-relaxed mb-3">{f.desc}</p>
                  <p className="text-sm text-gray-500 leading-relaxed">{f.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="bg-teal text-white py-16 text-center">
          <div className="max-w-2xl mx-auto px-6">
            <h2 className="font-heading text-2xl md:text-3xl font-bold mb-6">Ready to take control?</h2>
            <a
              href="/#download"
              className="inline-block bg-gold hover:bg-gold-light text-white font-bold px-10 py-4 rounded-full transition-all"
            >
              Start My Free 7 Days
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
