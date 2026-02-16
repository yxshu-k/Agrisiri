"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "@/app/components/Navbar";
import { useLanguage } from "@/app/providers";

export default function WeatherPage() {
  const { t } = useLanguage();
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const weatherData = {
    temp: 28,
    humidity: 65,
    rainfall: 15,
    wind: 8,
  };

  async function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult(null);
  }

  async function handleAnalyze() {
    if (!file) return;
    setLoading(true);
    setResult(null);
    
    setTimeout(() => {
      const healthScore = Math.floor(Math.random() * 40) + 60;
      const condition = healthScore > 85 ? "excellent" : healthScore > 70 ? "good" : "fair";
      
      setResult({
        condition,
        score: healthScore,
        recommendation: condition === "excellent" 
          ? t("Your crops are thriving! Current weather is ideal.", "ನಿಮ್ಮ ಬೆಳೆಗಳು ಚುತಿದ್ದಾರೆ! ಪ್ರಸ್ತುತ ಹವಾಮಾನವು ಆದರ್ಶವಾಗಿದೆ.")
          : condition === "good"
          ? t("Good growing conditions. Monitor for any changes.", "ಉತ್ತಮ ಬೆಳೆಯುವ ಪರಿಸ್ಥಿತಿಗಳು. ಯಾವುದೇ ಬದಲಾವಣೆಗಳಿಗಾಗಿ ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಿ.")
          : t("Fair conditions. Consider adjusting irrigation.", "ನ್ಯಾಯೋಚಿತ ಪರಿಸ್ಥಿತಿಗಳು. ನೀರಾವರಿಯನ್ನು ಸರಿಹೊಂದಿಸಲು ಪರಿಗಣಿಸಿ."),
      });
      setLoading(false);
    }, 2000);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-black dark:via-zinc-900 dark:to-black">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold text-gray-800 dark:text-white">{t("Weather Intelligence", "ಹವಾಮಾನ ಬುದ್ಧಿವಂತಿಕೆ")}</h1>
          <p className="text-gray-600 dark:text-gray-400">{t("Check weather and crop health", "ಹವಾಮಾನ ಮತ್ತು ಬೆಳೆ ಆರೋಗ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ")}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">{t("Current Weather", "ಪ್ರಸ್ತುತ ಹವಾಮಾನ")}</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-white p-6 shadow-lg dark:bg-zinc-800">
                <div className="text-4xl mb-2">🌡️</div>
                <div className="text-3xl font-bold">{weatherData.temp}°C</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{t("Temperature", "ತಾಪಮಾನ")}</div>
              </div>
              
              <div className="rounded-xl bg-white p-6 shadow-lg dark:bg-zinc-800">
                <div className="text-4xl mb-2">💧</div>
                <div className="text-3xl font-bold">{weatherData.humidity}%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{t("Humidity", "ಆರ್ದ್ರತೆ")}</div>
              </div>
              
              <div className="rounded-xl bg-white p-6 shadow-lg dark:bg-zinc-800">
                <div className="text-4xl mb-2">🌧️</div>
                <div className="text-3xl font-bold">{weatherData.rainfall}mm</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{t("Rainfall", "ಮಳೆ")}</div>
              </div>
              
              <div className="rounded-xl bg-white p-6 shadow-lg dark:bg-zinc-800">
                <div className="text-4xl mb-2">💨</div>
                <div className="text-3xl font-bold">{weatherData.wind}km/h</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{t("Wind Speed", "ಗಾಳಿಯ ವೇಗ")}</div>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-white p-6 shadow-lg dark:border-zinc-700 dark:bg-zinc-800">
              <h3 className="mb-4 text-xl font-semibold">{t("Upload Crop Image", "ಬೆಳೆ ಚಿತ್ರ ಅಪ್ಲೋಡ್ ಮಾಡಿ")}</h3>
              
              <label className="cursor-pointer block text-center">
                <input type="file" accept="image/*" onChange={onFileChange} className="hidden" />
                <div className="rounded-lg bg-green-600 px-6 py-3 text-white transition-colors hover:bg-green-700">
                  {t("Choose File", "ಫೈಲ್ ಆರಿಸಿ")}
                </div>
              </label>

              {preview && (
                <div className="mt-4">
                  <Image src={preview} alt="preview" width={400} height={300} className="h-auto w-full rounded-lg" />
                  <button
                    onClick={handleAnalyze}
                    disabled={loading}
                    className="mt-4 w-full rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-3 font-semibold text-white transition-all hover:shadow-lg disabled:opacity-50"
                  >
                    {loading ? t("Analyzing...", "ವಿಶ್ಲೇಷಿಸುತ್ತಿದೆ...") : t("Analyze Crop Health", "ಬೆಳೆ ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಿಸಿ")}
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-2xl border-2 border-gray-300 bg-white p-8 shadow-lg dark:border-zinc-700 dark:bg-zinc-800">
            <h2 className="mb-4 text-2xl font-bold">{t("Crop Health Analysis", "ಬೆಳೆ ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಣೆ")}</h2>
            
            {result ? (
              <div className="space-y-4">
                <div className={`rounded-lg p-6 ${
                  result.condition === "excellent" ? "bg-green-100 dark:bg-green-900" :
                  result.condition === "good" ? "bg-blue-100 dark:bg-blue-900" :
                  "bg-yellow-100 dark:bg-yellow-900"
                }`}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-lg font-semibold">{t("Health Score", "ಆರೋಗ್ಯ ಸ್ಕೋರ್")}</span>
                    <span className="text-3xl font-bold">{result.score}%</span>
                  </div>
                  <p className="text-sm">{result.recommendation}</p>
                </div>
              </div>
            ) : (
              <div className="flex h-full items-center justify-center text-gray-400">
                {t("Upload a crop image to analyze health", "ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಿಸಲು ಬೆಳೆ ಚಿತ್ರವನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ")}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
