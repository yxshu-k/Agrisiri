"use client";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import { useLanguage } from "@/app/providers";

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-green-50 dark:from-black dark:via-gray-900 dark:to-zinc-900 transition-colors duration-300">
      <Navbar />
      <main className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-4 py-16 text-center sm:items-start sm:text-left">
        <div className="flex items-center gap-3">
          <Image src="/logo.jpg" alt="AgriSiri Logo" width={64} height={64} priority />
          <div>
            <h1 className="max-w-2xl text-4xl font-bold tracking-tight bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              AgriSiri
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {t("AI-Powered Agriculture", "ಎಐ-ಚಾಲಿತ ಕೃಷಿ")}
            </p>
          </div>
        </div>
        
        <div className="space-y-4">
          <h2 className="max-w-2xl text-4xl font-bold tracking-tight text-gray-900 dark:text-zinc-50">
            {t("Precision farming assistant for every farmer.", "ಪ್ರತಿ ರೈತನಿಗೊಂದು ನಿಖರ ಕೃಷಿ ಸಹಾಯಕ.")}
          </h2>
          <p className="max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            {t(
              "Check schemes, weather, market prices, and detect leaf diseases with AI-powered technology.",
              "ಎಐ-ಚಾಲಿತ ತಂತ್ರಜ್ಞಾನದೊಂದಿಗೆ ಯೋಜನೆಗಳು, ಹವಾಮಾನ, ಮಾರುಕಟ್ಟೆ ದರಗಳು ಮತ್ತು ಎಲೆ ರೋಗ ಪತ್ತೆ ಮಾಡಿ."
            )}
          </p>
        </div>
        
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/auth/signup" className="rounded-full bg-gradient-to-r from-green-600 to-emerald-600 px-8 py-3 text-white font-semibold hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
            {t("Get started", "ಪ್ರಾರಂಭಿಸಿ")}
          </Link>
          <Link href="/auth/login" className="rounded-full border-2 border-gray-300 dark:border-gray-600 px-8 py-3 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
            {t("I already have an account", "ನನಗೆ ಈಗಾಗಲೇ ಖಾತೆ ಇದೆ")}
          </Link>
        </div>

        {/* Feature highlights */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
          <div className="p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="text-3xl mb-2">🌾</div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">{t("Disease Detection", "ರೋಗ ಪತ್ತೆ")}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("AI-powered leaf analysis", "ಎಐ-ಚಾಲಿತ ಎಲೆ ವಿಶ್ಲೇಷಣೆ")}</p>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="text-3xl mb-2">🌤️</div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">{t("Weather Intelligence", "ಹವಾಮಾನ ಬುದ್ಧಿವಂತಿಕೆ")}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("Smart crop monitoring", "ಸ್ಮಾರ್ಟ್ ಬೆಳೆ ಮೇಲ್ವಿಚಾರಣೆ")}</p>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="text-3xl mb-2">📊</div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">{t("Market Rates", "ಮಾರುಕಟ್ಟೆ ದರಗಳು")}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("Real-time pricing data", "ರಿಯಲ್-ಟೈಮ್ ಬೆಲೆ ಡೇಟಾ")}</p>
          </div>
        </div>
      </main>
    </div>
  );
}
