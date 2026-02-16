"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import { useLanguage } from "@/app/providers";

const features = [
  {
    icon: "🌾",
    title: "leafDetection",
    desc: "leafDetectionDesc",
    href: "/detect",
    image: "/bronch.jpg",
    demo: "Click to upload leaf image and get instant disease diagnosis"
  },
  {
    icon: "🌤️",
    title: "weather",
    desc: "weatherDesc",
    href: "/weather",
    image: "/corn.jpg",
    demo: "Upload crop field image to analyze health based on weather"
  },
  {
    icon: "📊",
    title: "marketRates",
    desc: "marketRatesDesc",
    href: "/market",
    image: "/grapes.jpg",
    demo: "View real-time crop prices and market trends"
  },
  {
    icon: "🏛️",
    title: "govtSchemes",
    desc: "govtSchemesDesc",
    href: "/schemes",
    image: "/corn.jpg",
    demo: "Explore government subsidies and agricultural schemes"
  },
  {
    icon: "🤖",
    title: "aiAssistant",
    desc: "aiAssistantDesc",
    href: "/assist",
    image: "/corn.jpg",
    demo: "Chat with AI in Kannada or English for farming advice"
  },
];

export default function DashboardPage() {
  const { t, language } = useLanguage();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      router.push("/auth/login");
      return;
    }
    setUser(JSON.parse(userData));
  }, [router]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % features.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  const translate = (key: string) => {
    const translations: any = {
      welcomeUser: { en: `Welcome, ${user.name || "Farmer"}! 🌾`, kn: `ಸ್ವಾಗತ, ${user.name || "ರೈತ"}! 🌾` },
      toAgriSiri: { en: "to AgriSiri", kn: "AgriSiri ಗೆ" },
      yourFarming: { en: "Your Complete Farming Assistant", kn: "ನಿಮ್ಮ ಸಂಪೂರ್ಣ ಕೃಷಿ ಸಹಾಯಕ" },
      leafDetection: { en: "Leaf Disease Detection", kn: "ಎಲೆ ರೋಗ ಪತ್ತೆ" },
      leafDetectionDesc: { en: "Upload images of crop leaves to detect diseases instantly", kn: "ಬೆಳೆ ಎಲೆಗಳ ಚಿತ್ರಗಳನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ತಕ್ಷಣ ರೋಗಗಳನ್ನು ಪತ್ತೆ ಮಾಡಿ" },
      weather: { en: "Weather Intelligence", kn: "ಹವಾಮಾನ ಬುದ್ಧಿವಂತಿಕೆ" },
      weatherDesc: { en: "Check weather and crop health based on conditions", kn: "ಹವಾಮಾನ ಮತ್ತು ಹವಾಮಾನದ ಆಧಾರದ ಮೇಲೆ ಬೆಳೆ ಆರೋಗ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ" },
      marketRates: { en: "Market Rates", kn: "ಮಾರುಕಟ್ಟೆ ದರಗಳು" },
      marketRatesDesc: { en: "Get real-time crop prices in your area", kn: "ನಿಮ್ಮ ಪ್ರದೇಶದಲ್ಲಿ ರಿಯಲ್-ಟೈಮ್ ಬೆಳೆ ಬೆಲೆಗಳನ್ನು ಪಡೆಯಿರಿ" },
      govtSchemes: { en: "Government Schemes", kn: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು" },
      govtSchemesDesc: { en: "Explore available subsidies and schemes", kn: "ಲಭ್ಯವಿರುವ ರಿಯಾಯಿತಿ ಮತ್ತು ಯೋಜನೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ" },
      aiAssistant: { en: "AI Assistant", kn: "ಎಐ ಸಹಾಯಕ" },
      aiAssistantDesc: { en: "Chat with AI in Kannada or English", kn: "ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲೀಷಿನಲ್ಲಿ ಎಐ ಜೊತೆ ಚಾಟ್ ಮಾಡಿ" },
    };
    return translations[key]?.[language] || key;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-black dark:via-zinc-900 dark:to-black">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8">
        {/* Welcome Section */}
        <div
          className="mb-8 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden"
          style={{
            backgroundImage: "url('/sun.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat"
          }}
        >
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60"></div>

          <div className="relative z-10 flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 drop-shadow-lg">{translate("welcomeUser")}</h1>
              <p className="text-xl text-white opacity-95 drop-shadow-md">{translate("toAgriSiri")}</p>
              <p className="text-white opacity-95 mt-4 drop-shadow-md">{translate("yourFarming")}</p>
            </div>
            <Image src="/logo.jpg" alt="AgriSiri" width={100} height={100} className="hidden md:block drop-shadow-lg" />
          </div>
        </div>

        {/* Enhanced Carousel with Photos */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
            {t("What We Offer", "ನಾವು ಏನು ಒದಗಿಸುತ್ತೇವೆ")}
          </h2>
          <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-zinc-800 shadow-xl">
            {/* Carousel Slides */}
            <div className="relative h-[500px]">
              {features.map((feature, index) => (
                <Link
                  key={index}
                  href={feature.href}
                  className={`absolute inset-0 transition-all duration-700 ${index === currentSlide ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"
                    }`}
                >
                  <div className="relative h-full w-full">
                    {/* Background Image with subtle dark overlay for text readability */}
                    <div className="absolute inset-0">
                      <Image
                        src={feature.image}
                        alt={feature.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-black/30"></div>
                    </div>

                    {/* Content */}
                    <div className="relative z-20 flex h-full flex-col items-center justify-center p-8 text-center text-white">
                      <div className="mb-4 text-7xl animate-bounce">{feature.icon}</div>
                      <h3 className="mb-3 text-3xl font-bold">{translate(feature.title)}</h3>
                      <p className="mb-4 max-w-2xl text-lg">{translate(feature.desc)}</p>
                      <div className="rounded-lg bg-white/20 px-4 py-2 backdrop-blur-sm">
                        <p className="text-sm font-semibold">💡 Demo: {feature.demo}</p>
                      </div>
                    </div>

                    {/* Steps Indicator */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
                      {features.map((_, i) => (
                        <button
                          key={i}
                          onClick={(e) => {
                            e.preventDefault();
                            setCurrentSlide(i);
                          }}
                          className={`h-2 w-8 rounded-full transition-all ${i === currentSlide ? "bg-white" : "bg-white/40"
                            }`}
                        />
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Access Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Link
              key={feature.href}
              href={feature.href}
              className="group rounded-2xl border-2 border-gray-200 bg-white p-6 shadow-md transition-all hover:-translate-y-2 hover:border-green-500 hover:shadow-xl dark:border-zinc-700 dark:bg-zinc-800"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-green-600 transition-colors">
                {translate(feature.title)}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">{translate(feature.desc)}</p>
              <div className="mt-4 flex items-center text-green-600 font-semibold group-hover:translate-x-2 transition-transform">
                {t("Explore", "ಅನ್ವೇಷಿಸಿ")} →
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}