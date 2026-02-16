"use client";

import Link from "next/link";
import { useLanguage } from "@/app/providers";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-auto border-t border-gray-200 bg-gradient-to-r from-green-600 to-emerald-600 text-white dark:border-zinc-800">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-5">
          <Link href="/dashboard" className="hover:underline">{t("Home", "ಮನೆ")}</Link>
          <Link href="/dashboard" className="hover:underline">{t("Dashboard", "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್")}</Link>
          <Link href="#" className="hover:underline">{t("Privacy", "ಗೌಪ್ಯತೆ")}</Link>
          <Link href="#" className="hover:underline">{t("Settings", "ಸೆಟ್ಟಿಂಗ್ಗಳು")}</Link>
          <Link href="#" className="hover:underline">{t("About", "ಸಂಬಂಧಿಸಿದ")}</Link>
        </div>
        <div className="mt-6 text-center text-sm">
          © 2025 Lumynix. {t("All rights reserved.", "ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.")}
        </div>
      </div>
    </footer>
  );
}

