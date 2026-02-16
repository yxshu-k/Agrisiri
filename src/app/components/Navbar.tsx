"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/app/providers";
import { useTheme } from "@/app/providers";

export default function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="w-full border-b border-black/10 dark:border-white/10">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.jpg" alt="AgriSiri Logo" width={32} height={32} className="rounded-lg" />
          <span className="text-lg font-semibold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">AgriSiri</span>
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          <Link href="/auth/login" className="hover:underline">
            {t("Login", "ಲಾಗಿನ್")}
          </Link>
          <Link href="/auth/signup" className="hover:underline">
            {t("Sign up", "ಸೈನ್ ಅಪ್")}
          </Link>
          <Link href="/dashboard" className="hover:underline">
            {t("Dashboard", "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್")}
          </Link>
          <Link href="/profile" className="hover:underline">
            {t("Profile", "ಪ್ರೊಫೈಲ್")}
          </Link>
          
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-full border border-gray-300 dark:border-gray-600 px-2 py-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
            aria-label="Toggle theme"
            title={theme === "light" ? t("Switch to Dark Mode", "ಇರುಳು ವಿಧಾನಕ್ಕೆ ಬದಲಾಯಿಸಿ") : t("Switch to Light Mode", "ಬೆಳಕಿನ ವಿಧಾನಕ್ಕೆ ಬದಲಾಯಿಸಿ")}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
          
          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="rounded-full border px-3 py-1 text-xs hover:bg-black/5 dark:hover:bg-white/10"
            aria-label="Toggle language"
          >
            {language === "en" ? "EN" : "KN"}
          </button>
        </nav>
      </div>
    </header>
  );
}


