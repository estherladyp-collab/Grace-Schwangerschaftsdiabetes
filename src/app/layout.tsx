import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mummy's Sugar Care — Gestational Diabetes Made Manageable",
  description:
    "The all-in-one app for pregnant women managing gestational diabetes. Track blood sugar, find GDM-friendly recipes, prep for doctor appointments, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
