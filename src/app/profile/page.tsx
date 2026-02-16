"use client";

import Navbar from "@/app/components/Navbar";
import { useLanguage } from "@/app/providers";

export default function ProfilePage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <Navbar />
      <main className="mx-auto max-w-2xl px-4 py-10">
        <h1 className="mb-6 text-2xl font-semibold">{t("My Profile", "ನನ್ನ ಪ್ರೊಫೈಲ್")}</h1>
        <div className="rounded-2xl border p-6 dark:border-white/10">
          <div className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
            {t("Profile details coming soon.", "ಪ್ರೊಫೈಲ್ ವಿವರಗಳು ಶೀಘ್ರದಲ್ಲೇ ಬರುತ್ತಿವೆ.")}
          </div>
        </div>
      </main>
    </div>
  );
}



