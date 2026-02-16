"use client";

import Navbar from "@/app/components/Navbar";
import { useLanguage } from "@/app/providers";

const marketData = [
  { crop: "Rice", price: "₹2,500/Qt", change: "+5%", trend: "up" },
  { crop: "Wheat", price: "₹2,200/Qt", change: "+2%", trend: "up" },
  { crop: "Cotton", price: "₹7,800/Qt", change: "-1%", trend: "down" },
  { crop: "Sugarcane", price: "₹3,200/Qt", change: "+3%", trend: "up" },
  { crop: "Tomato", price: "₹40/kg", change: "+10%", trend: "up" },
  { crop: "Potato", price: "₹25/kg", change: "-2%", trend: "down" },
];

export default function MarketPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-black dark:via-zinc-900 dark:to-black">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold text-gray-800 dark:text-white">{t("Market Rates", "ಮಾರುಕಟ್ಟೆ ದರಗಳು")}</h1>
          <p className="text-gray-600 dark:text-gray-400">{t("Current crop prices in your area", "ನಿಮ್ಮ ಪ್ರದೇಶದಲ್ಲಿ ಪ್ರಸ್ತುತ ಬೆಳೆ ಬೆಲೆಗಳು")}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {marketData.map((item) => (
            <div key={item.crop} className="rounded-2xl border bg-white p-6 shadow-lg dark:bg-zinc-800">
              <h3 className="mb-2 text-2xl font-bold">{item.crop}</h3>
              <p className="mb-2 text-3xl font-bold text-green-600">{item.price}</p>
              <div className={`flex items-center gap-2 ${item.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                <span>{item.trend === "up" ? "📈" : "📉"}</span>
                <span className="font-semibold">{item.change}</span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

