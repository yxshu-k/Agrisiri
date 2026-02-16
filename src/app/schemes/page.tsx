"use client";

import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import { useLanguage } from "@/app/providers";

const schemes = [
  { 
    name: "PM Kisan", 
    desc: "Direct income support to farmers", 
    emoji: "💰",
    link: "https://pmkisan.gov.in/",
    detail: "₹6,000 per year direct benefit to farmers"
  },
  { 
    name: "Crop Insurance", 
    desc: "Protection against crop failure", 
    emoji: "🛡️",
    link: "https://pmfby.gov.in/",
    detail: "Pradhan Mantri Fasal Bima Yojana - crop insurance"
  },
  { 
    name: "Kisan Credit Card", 
    desc: "Easy credit for farmers", 
    emoji: "💳",
    link: "https://pmkisan.gov.in/kccscheme.aspx",
    detail: "Credit card for farmers with low interest"
  },
  { 
    name: "Krishi Unnati", 
    desc: "Promote organic farming", 
    emoji: "🌱",
    link: "https://en.vikaspedia.in/viewcontent/agriculture/policies-and-schemes/crops-related/krishi-unnati-yojana",
    detail: "Paramparagat Krishi Vikas Yojana - organic farming"
  },
];

export default function SchemesPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-black dark:via-zinc-900 dark:to-black">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold text-gray-800 dark:text-white">{t("Government Schemes", "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು")}</h1>
          <p className="text-gray-600 dark:text-gray-400">{t("Explore available subsidies and schemes", "ಲಭ್ಯವಿರುವ ರಿಯಾಯಿತಿ ಮತ್ತು ಯೋಜನೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ")}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {schemes.map((scheme) => (
            <Link 
              key={scheme.name} 
              href={scheme.link} 
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border-2 border-gray-300 bg-white p-6 shadow-lg transition-all hover:-translate-y-1 hover:border-green-500 hover:shadow-xl dark:bg-zinc-800"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{scheme.emoji}</div>
              <h3 className="mb-2 text-2xl font-bold group-hover:text-green-600 transition-colors">{scheme.name}</h3>
              <p className="mb-3 text-gray-600 dark:text-gray-400">{scheme.desc}</p>
              <p className="text-sm text-gray-500 dark:text-gray-500">{scheme.detail}</p>
              <div className="mt-4 flex items-center text-green-600 font-semibold group-hover:translate-x-2 transition-transform">
                Visit Official Site →
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

