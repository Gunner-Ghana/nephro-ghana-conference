import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { ConferenceHeader } from "@/components/ConferenceHeader";
import { ConferenceFooter } from "@/components/ConferenceFooter";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NephroGhana Kidney Health Conference 2026 | Accra, Ghana",
  description:
    "Africa's premier gathering of nephrologists, healthcare professionals, policymakers and advocates. October 15–17, 2026 · Accra International Conference Centre, Ghana.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable}`}>
      <body className="min-h-screen flex flex-col">
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <ConferenceHeader />
        <main id="main-content" role="main" className="flex-1">
          {children}
        </main>
        <ConferenceFooter />
      </body>
    </html>
  );
}
