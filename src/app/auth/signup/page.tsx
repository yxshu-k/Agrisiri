"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useLanguage } from "@/app/providers";

export default function SignupPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (!name || !email || !password) {
        setError(t("Please fill in all fields", "ದಯವಿಟ್ಟು ಎಲ್ಲಾ ಜಾಗಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ"));
        setLoading(false);
        return;
      }

      const userData = {
        name,
        email,
        loggedIn: true,
        guest: false,
        timestamp: Date.now()
      };
      
      localStorage.setItem("user", JSON.stringify(userData));
      router.push("/dashboard");
    } catch (err) {
      setError(t("Signup failed. Please try again.", "ಸೈನ್ ಅಪ್ ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."));
      setLoading(false);
    }
  };

  const handleGuestMode = () => {
    const userData = {
      email: "guest@agrisiri.com",
      name: "Guest",
      loggedIn: true,
      guest: true,
      timestamp: Date.now()
    };
    localStorage.setItem("user", JSON.stringify(userData));
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-black dark:via-zinc-900 dark:to-black">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left side - About AgriSiri */}
        <div className="hidden lg:flex flex-col justify-center p-12 bg-gradient-to-br from-green-600 to-emerald-700 text-white">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Image src="/logo.jpg" alt="AgriSiri Logo" width={60} height={60} className="rounded-lg" />
              <h1 className="text-4xl font-bold">AgriSiri</h1>
            </div>
            <p className="text-green-100 text-lg">
              {t("Join thousands of farmers using AI for better yields", "ಉತ್ತಮ ಇಳುವರಿಗಾಗಿ ಎಐ ಬಳಸುವ ಸಾವಿರಾರು ರೈತರೊಂದಿಗೆ ಸೇರಿ")}
            </p>
            <div className="space-y-4 pt-8">
              <div className="flex items-start gap-3">
                <span className="text-2xl">📊</span>
                <div>
                  <h3 className="font-semibold">{t("Market Rates", "ಮಾರುಕಟ್ಟೆ ದರಗಳು")}</h3>
                  <p className="text-green-100 text-sm">{t("Real-time crop prices", "ರಿಯಲ್-ಟೈಮ್ ಬೆಳೆ ಬೆಲೆಗಳು")}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">🏛️</span>
                <div>
                  <h3 className="font-semibold">{t("Government Schemes", "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು")}</h3>
                  <p className="text-green-100 text-sm">{t("Stay updated on subsidies", "ರಿಯಾಯಿತಿಗಳ ಬಗ್ಗೆ ನವೀಕೃತವಾಗಿರಿ")}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">🤖</span>
                <div>
                  <h3 className="font-semibold">{t("Smart Assistance", "ಸ್ಮಾರ್ಟ್ ಸಹಾಯ")}</h3>
                  <p className="text-green-100 text-sm">{t("Get instant answers to farming questions", "ಕೃಷಿ ಪ್ರಶ್ನೆಗಳಿಗೆ ತಕ್ಷಣದ ಉತ್ತರಗಳನ್ನು ಪಡೆಯಿರಿ")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Signup Form */}
        <div className="flex flex-col justify-center p-8 lg:p-12">
          <div className="mx-auto w-full max-w-md space-y-8">
            {/* Mobile Logo */}
            <div className="flex items-center gap-3 lg:hidden">
              <Image src="/logo.jpg" alt="AgriSiri Logo" width={50} height={50} className="rounded-lg" />
              <h1 className="text-3xl font-bold">AgriSiri</h1>
            </div>

            <div>
              <h1 className="text-3xl font-bold">{t("Create Account", "ಖಾತೆ ರಚಿಸಿ")}</h1>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                {t("Sign up to get started with AgriSiri", "AgriSiri ಯೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸಲು ಸೈನ್ ಅಪ್ ಮಾಡಿ")}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="rounded-lg border border-red-500 bg-red-50 p-4 text-sm text-red-600 dark:bg-red-950 dark:text-red-400">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-2">
                  {t("Name", "ಹೆಸರು")}
                </label>
                <input 
                  className="w-full rounded-lg border px-4 py-3 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-green-500" 
                  type="text" 
                  placeholder={t("Enter your name", "ನಿಮ್ಮ ಹೆಸರು ನಮೂದಿಸಿ")}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {t("Email", "ಇಮೇಲ್")}
                </label>
                <input 
                  className="w-full rounded-lg border px-4 py-3 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-green-500" 
                  type="email" 
                  placeholder={t("Enter your email", "ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {t("Password", "ಪಾಸ್ವರ್ಡ್")}
                </label>
                <input 
                  className="w-full rounded-lg border px-4 py-3 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-green-500" 
                  type="password" 
                  placeholder={t("Create a password", "ಪಾಸ್ವರ್ಡ್ ರಚಿಸಿ")}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button 
                className="w-full rounded-lg bg-green-600 px-4 py-3 font-semibold text-white hover:bg-green-700 transition-colors disabled:opacity-50" 
                type="submit"
                disabled={loading}
              >
                {loading ? t("Creating account...", "ಖಾತೆ ರಚಿಸಲಾಗುತ್ತಿದೆ...") : t("Create Account", "ಖಾತೆ ರಚಿಸಿ")}
              </button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t"></span>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-zinc-500 dark:bg-black">{t("Or", "ಅಥವಾ")}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGuestMode}
                className="w-full rounded-lg border-2 border-green-600 px-4 py-3 font-semibold text-green-600 hover:bg-green-50 dark:hover:bg-green-950 transition-colors"
              >
                {t("Continue as Guest", "ಅತಿಥಿಯಾಗಿ ಮುಂದುವರಿಸಿ")}
          </button>
        </form>

            <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
              {t("Already have an account?", "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?")}{" "}
              <Link className="font-semibold text-green-600 hover:underline" href="/auth/login">
                {t("Login", "ಲಾಗ್ ಇನ್ ಮಾಡಿ")}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
