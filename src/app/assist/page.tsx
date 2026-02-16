"use client";

import { useState, useEffect, useRef } from "react";
import Navbar from "@/app/components/Navbar";
import { useLanguage } from "@/app/providers";

type Message = { role: "user" | "assistant"; content: string; timestamp: Date };

export default function AssistPage() {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [textToSpeech, setTextToSpeech] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    const saved = window.localStorage.getItem("textToSpeech");
    return saved ? JSON.parse(saved) : true;
  });
  const recognitionRef = useRef<any>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new message arrives
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Persist textToSpeech state to localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("textToSpeech", JSON.stringify(textToSpeech));
    }
  }, [textToSpeech]);

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== "undefined" && "webkitSpeechRecognition" in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = language === "en" ? "en-IN" : "kn-IN";

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        handleSend(transcript);
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
    }
    
    // Cleanup on unmount
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [language]);

  // Voice recording functionality
  async function startRecording() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/wav" });
        // You can process the audio blob here if needed
        console.log("Audio recorded:", audioBlob.size);
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error("Error accessing microphone:", error);
      alert(t("Microphone access denied. Please allow microphone access.", "ಮೈಕ್ರೋಫೋನ್ ಪ್ರವೇಶವನ್ನು ನಿರಾಕರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಮೈಕ್ರೋಫೋನ್ ಪ್ರವೇಶವನ್ನು ಅನುಮತಿಸಿ."));
    }
  }

  function stopRecording() {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
    }
  }

  // Voice recognition button
  function toggleVoiceInput() {
    if (isRecording) {
      stopRecording();
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    } else {
      if (recognitionRef.current) {
        recognitionRef.current.start();
        setIsRecording(true);
      } else {
        alert(t("Speech recognition not supported in your browser.", "ನಿಮ್ಮ ಬ್ರೌಸರ್ನಲ್ಲಿ ಸ್ಪೀಚ್ ರಿಕಗ್ನಿಷನ್ ಬೆಂಬಲಿಸಲಾಗಿಲ್ಲ."));
      }
    }
  }

  // Text-to-Speech function
  function speakText(text: string) {
    if ("speechSynthesis" in window) {
      if (textToSpeech) {
        window.speechSynthesis.cancel(); // Stop any ongoing speech
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = language === "en" ? "en-US" : "kn-IN";
        utterance.rate = 0.9;
        utterance.pitch = 1.1;
        try {
          window.speechSynthesis.speak(utterance);
        } catch (error) {
          console.error("Speech synthesis error:", error);
        }
      } else {
        // If textToSpeech is false, make sure to cancel any ongoing speech
        window.speechSynthesis.cancel();
      }
    }
  }

  // Get AI response based on user input
  function getAIResponse(userInput: string): string {
    const lowerInput = userInput.toLowerCase().trim();

    // Greetings detection - includes common variations and typos
    const greetings = {
      en: ["hyy", "hy", "hii", "hi", "hello", "hey", "helo", "hiiii", "hiii"],
      kn: ["ನಮಸ್ಕಾರ", "ಹಾಯ್", "ಹಲ್ಲೋ", "ಹೇಯ್", "ನಮಸ್ಕರೆ"]
    };

    const isGreeting = language === "en" 
      ? greetings.en.some(g => lowerInput === g || lowerInput.includes(g))
      : greetings.kn.some(g => lowerInput.includes(g));

    if (isGreeting) {
      const response = language === "en"
        ? "Thank you! 😊 I'm AgriSiri, your farming assistant. How can I help you today? You can ask me about crop diseases, weather, irrigation, pest control, or farming tips!"
        : "ಧನ್ಯವಾದಗಳು! 😊 ನಾನು AgriSiri, ನಿಮ್ಮ ಕೃಷಿ ಸಹಾಯಕ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ? ಬೆಳೆ ರೋಗಗಳು, ಹವಾಮಾನ, ನೀರಾವರಿ, ಕೀಟ ನಿಯಂತ್ರಣ ಅಥವಾ ಕೃಷಿ ಸಲಹೆಗಳ ಬಗ್ಗೆ ನೀವು ನನ್ನನ್ನು ಕೇಳಬಹುದು!";
      
      // Speak the response
      setTimeout(() => speakText(response), 300);
      
      return response;
    }

    // Disease related queries
    if (lowerInput.includes("disease") || lowerInput.includes("ರೋಗ") || lowerInput.includes("ಹಳದಿ") || lowerInput.includes("ಕೀಟ") || lowerInput.includes("sick") || lowerInput.includes("infected")) {
      const response = language === "en"
        ? "🌾 I can help with crop diseases! Upload a leaf image in the Detection page to identify diseases. Common diseases include: Rust, Blight, Scab, and Powdery Mildew. Prevention includes proper irrigation, crop rotation, and timely treatment."
        : "🌾 ನಾನು ಬೆಳೆ ರೋಗಗಳಿಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ! ರೋಗಗಳನ್ನು ಗುರುತಿಸಲು ಪತ್ತೆ ಪುಟದಲ್ಲಿ ಎಲೆ ಚಿತ್ರವನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ. ಸಾಮಾನ್ಯ ರೋಗಗಳು: ತುಕ್ಕು, ತುರುಚ್ಚು, ಕಗ್ಗು, ಮತ್ತು ಪೌಡರಿ ಮಿಲ್ಡ್ಯೂ. ನಿವಾರಣೆಗೆ ಸರಿಯಾದ ನೀರಾವರಿ, ಬೆಳೆ ಪರ್ಯಾಯ, ಮತ್ತು ಸಮಯೋಚಿತ ಚಿಕಿತ್ಸೆ ಅಗತ್ಯವಿದೆ.";
      
      setTimeout(() => speakText(response), 300);
      return response;
    }

    // Irrigation queries - handle typos like "trrigation", "irigation", etc.
    if (lowerInput.includes("water") || lowerInput.includes("irrigation") || lowerInput.includes("ನೀರು") || lowerInput.includes("ನೀರಾವರಿ") || lowerInput.includes("trrigation") || lowerInput.includes("irigation")) {
      const response = language === "en"
        ? "💧 For irrigation: Water crops early morning or evening to reduce evaporation. Provide 1-2 inches per week for most crops. Use drip irrigation for efficiency. Monitor soil moisture regularly. Avoid overwatering as it causes root rot."
        : "💧 ನೀರಾವರಿಗಾಗಿ: ಆವಿಯಾಗುವಿಕೆಯನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಬೆಳೆಗಳಿಗೆ ಬೆಳಿಗ್ಯೆ ಅಥವಾ ಸಂಜೆ ನೀರುಣಿಸಿ. ಹೆಚ್ಚಿನ ಬೆಳೆಗಳಿಗೆ ವಾರಕ್ಕೆ 1-2 ಇಂಚು ನೀರು ನೀಡಿ. ದಕ್ಷತೆಗಾಗಿ ಟಪಟಪಿ ನೀರಾವರಿಯನ್ನು ಬಳಸಿ. ನಿರಂತರವಾಗಿ ಮಣ್ಣಿನ ಈರ್ಪಿನ ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಿ. ಬೇರು ಕೊಳೆಯುವಿಕೆಯನ್ನುಂಟುಮಾಡುವುದರಿಂದ ಹೆಚ್ಚಿನ ನೀರಾವರಿಯನ್ನು ತಪ್ಪಿಸಿ.";
      
      setTimeout(() => speakText(response), 300);
      return response;
    }

    // Weather queries
    if (lowerInput.includes("weather") || lowerInput.includes("rain") || lowerInput.includes("ಹವಾಮಾನ") || lowerInput.includes("ಮಳೆ") || lowerInput.includes("temperature") || lowerInput.includes("तापमान")) {
      const response = language === "en"
        ? "🌤️ Weather affects crops significantly! Check weather forecasts regularly. For current weather intelligence and crop health analysis, use our Weather page. Ideal temperature is 20-30°C for most crops. Avoid planting during heavy rains."
        : "🌤️ ಹವಾಮಾನವು ಬೆಳೆಗಳ ಮೇಲೆ ಗಣನೀಯ ಪ್ರಭಾವ ಬೀರುತ್ತದೆ! ನಿಯಮಿತವಾಗಿ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ. ಪ್ರಸ್ತುತ ಹವಾಮಾನ ಬುದ್ಧಿವಂತಿಕೆ ಮತ್ತು ಬೆಳೆ ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಣೆಗಾಗಿ ನಮ್ಮ ಹವಾಮಾನ ಪುಟವನ್ನು ಬಳಸಿ. ಹೆಚ್ಚಿನ ಬೆಳೆಗಳಿಗೆ ಆದರ್ಶ ತಾಪಮಾನ 20-30°C. ಭಾರೀ ಮಳೆಯ ಸಮಯದಲ್ಲಿ ನಾಟಿ ಮಾಡುವುದನ್ನು ತಪ್ಪಿಸಿ.";
      
      setTimeout(() => speakText(response), 300);
      return response;
    }

    // Market/price queries
    if (lowerInput.includes("price") || lowerInput.includes("market") || lowerInput.includes("ಬೆಲೆ") || lowerInput.includes("ಮಾರುಕಟ್ಟೆ") || lowerInput.includes("sell") || lowerInput.includes("buying")) {
      const response = language === "en"
        ? "📊 To check current market prices for crops, visit our Market Rates page. Prices fluctuate based on demand, season, and quality. Rice is around ₹2,500/Qt, Wheat ₹2,200/Qt. Plan selling when prices peak."
        : "📊 ಬೆಳೆಗಳ ಪ್ರಸ್ತುತ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ನಮ್ಮ ಮಾರುಕಟ್ಟೆ ದರಗಳ ಪುಟಕ್ಕೆ ಭೇಟಿ ನೀಡಿ. ಬೆಲೆಗಳು ಬೇಡಿಕೆ, ಋತು, ಮತ್ತು ಗುಣಮಟ್ಟದ ಆಧಾರದ ಮೇಲೆ ಬದಲಾಗುತ್ತವೆ. ಅಕ್ಕಿ ಸುಮಾರು ₹2,500/Qt, ಗೋಧಿ ₹2,200/Qt. ಬೆಲೆಗಳು ಗರಿಷ್ಠವಾಗಿರುವಾಗ ಮಾರಾಟಕ್ಕೆ ಯೋಜಿಸಿ.";
      
      setTimeout(() => speakText(response), 300);
      return response;
    }

    // Fertilizer/nutrient queries
    if (lowerInput.includes("fertilizer") || lowerInput.includes("nutrient") || lowerInput.includes("ಎರೆ") || lowerInput.includes("ಗೊಬ್ಬರ") || lowerInput.includes("compost") || lowerInput.includes("manure")) {
      const response = language === "en"
        ? "🌱 Use organic fertilizers for better soil health. NPK (Nitrogen, Phosphorus, Potassium) are essential nutrients. Compost improves soil structure. Apply fertilizer before planting and during growth stages. Don't overuse chemical fertilizers."
        : "🌱 ಉತ್ತಮ ಮಣ್ಣಿನ ಆರೋಗ್ಯಕ್ಕಾಗಿ ಸಾವಯವ ಗೊಬ್ಬರಗಳನ್ನು ಬಳಸಿ. NPK (ಸಾರಜನಕ, ಭಾಸ್ಫರಸ್, ಪೊಟಾಷಿಯಂ) ಅವಶ್ಯಕ ಪೋಷಕಾಂಶಗಳು. ಕಮ್ಪೋಸ್ಟ್ ಮಣ್ಣಿನ ರಚನೆಯನ್ನು ಸುಧಾರಿಸುತ್ತದೆ. ನಾಟಿ ಮಾಡುವ ಮೊದಲು ಮತ್ತು ಬೆಳೆಯುವ ಹಂತಗಳಲ್ಲಿ ಗೊಬ್ಬರವನ್ನು ಅನ್ವಯಿಸಿ. ರಾಸಾಯನಿಕ ಗೊಬ್ಬರಗಳನ್ನು ಹೆಚ್ಚಾಗಿ ಬಳಸಬೇಡಿ.";
      
      setTimeout(() => speakText(response), 300);
      return response;
    }

    // General farming help
    if (lowerInput.includes("help") || lowerInput.includes("advice") || lowerInput.includes("ಸಹಾಯ") || lowerInput.includes("ಸಲಹೆ") || lowerInput.includes("ಬೆಳೆ") || lowerInput.includes("tips")) {
      const response = language === "en"
        ? "🌾 I can help you with: 1️⃣ Leaf disease detection 2️⃣ Weather monitoring 3️⃣ Irrigation tips 4️⃣ Market prices 5️⃣ Pest control 6️⃣ Government schemes. Try our features or ask me specific questions!"
        : "🌾 ನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ: 1️⃣ ಎಲೆ ರೋಗ ಪತ್ತೆ 2️⃣ ಹವಾಮಾನ ಮೇಲ್ವಿಚಾರಣೆ 3️⃣ ನೀರಾವರಿ ಸಲಹೆಗಳು 4️⃣ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು 5️⃣ ಕೀಟ ನಿಯಂತ್ರಣ 6️⃣ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು. ನಮ್ಮ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ನನಗೆ ನಿರ್ದಿಷ್ಟ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ!";
      
      setTimeout(() => speakText(response), 300);
      return response;
    }

    // Default response
    const response = language === "en"
      ? `🤖 I understand you're asking about: "${userInput}". I'm here to help! You can ask me about crop diseases, irrigation, weather, market prices, fertilizers, pest control, or government schemes. Or use the detection feature to analyze your crop images. What would you like to know more about?`
      : `🤖 ನೀವು ಕೇಳುತ್ತಿರುವುದು: "${userInput}". ನಾನು ಇಲ್ಲಿ ಸಹಾಯ ಮಾಡಲು! ನೀವು ಬೆಳೆ ರೋಗಗಳು, ನೀರಾವರಿ, ಹವಾಮಾನ, ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು, ಗೊಬ್ಬರ, ಕೀಟ ನಿಯಂತ್ರಣ, ಅಥವಾ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ನನ್ನನ್ನು ಕೇಳಬಹುದು. ಅಥವಾ ನಿಮ್ಮ ಬೆಳೆ ಚಿತ್ರಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲು ಪತ್ತೆ ವೈಶಿಷ್ಟ್ಯವನ್ನು ಬಳಸಿ. ನೀವು ಇನ್ನೇನು ತಿಳಿಯಲು ಬಯಸುತ್ತೀರಿ?`;
    
    setTimeout(() => speakText(response), 300);
    return response;
  }

  function handleSend(userMessage?: string) {
    const message = userMessage || input.trim();
    if (!message) return;

    setIsProcessing(true);
    
    // Add user message
    const userMsg: Message = {
      role: "user",
      content: message,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");

    // Simulate AI thinking/processing delay
    setTimeout(() => {
      const aiResponse = getAIResponse(message);
      const aiMsg: Message = {
        role: "assistant",
        content: aiResponse,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsProcessing(false);
    }, 500);
  }

  function send() {
    handleSend();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-black dark:via-zinc-900 dark:to-black">
      <Navbar />
      <main className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-10">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white">{t("AI Assistant", "ಎಐ ಸಹಾಯಕ")}</h1>
          <p className="text-gray-600 dark:text-gray-400">
            {t("Ask anything about farming in Kannada or English", "ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲೀಷಿನಲ್ಲಿ ಕೃಷಿ ಕುರಿತು ಏನಾದರೂ ಕೇಳಿ")}
          </p>
          <p className="mt-2 text-sm text-green-600 dark:text-green-400">
            {t("Try saying 'hyy' or click the mic to speak! 🎤", "ಮಾತನಾಡಲು 'ಹಾಯ್' ಎಂದು ಹೇಳಿ ಅಥವಾ ಮೈಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ! 🎤")}
          </p>
        </div>
        
        {/* Messages Container */}
        <div className="min-h-[400px] max-h-[500px] overflow-y-auto rounded-2xl border-2 border-gray-300 bg-white p-6 shadow-lg dark:border-zinc-700 dark:bg-zinc-800">
          {messages.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center text-gray-400">
              <div className="mb-4 text-6xl">🤖</div>
              <p className="text-center">{t("Ask anything about farming.", "ಕೃಷಿ ಕುರಿತು ಏನಾದರೂ ಕೇಳಿ.")}</p>
              <p className="mt-2 text-xs text-gray-500">{t("Click mic to speak or type your question", "ಮಾತನಾಡಲು ಮೈಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ ಅಥವಾ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ")}</p>
            </div>
          )}
          <div className="flex flex-col gap-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 whitespace-pre-wrap ${
                  m.role === "user" 
                    ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md" 
                    : "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                }`}>
                  {m.content}
                  {m.timestamp && (
                    <div className={`text-xs mt-1 opacity-70 ${m.role === "user" ? "text-white" : "text-gray-600 dark:text-gray-400"}`}>
                      {m.timestamp.toLocaleTimeString()}
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {isProcessing && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-gray-100 px-4 py-3 dark:bg-gray-700">
                  <div className="flex items-center gap-2">
                    <span className="animate-pulse">⏳</span>
                    <span className="text-sm text-gray-500">{t("Thinking...", "ಯೋಚಿಸುತ್ತಿದೆ...")}</span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        </div>
        
        {/* Input Section */}
        <div className="flex gap-2">
          <input 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && send()}
            className="flex-1 rounded-lg border-2 border-gray-300 px-4 py-3 focus:border-green-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800"
            placeholder={t("Type your question or say 'hyy'...", "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಬರೆಯಿರಿ ಅಥವಾ 'ಹಾಯ್' ಹೇಳಿ...")}
            disabled={isProcessing}
          />
          
          {/* Voice Input Button */}
          <button 
            onClick={toggleVoiceInput}
            disabled={isProcessing}
            className={`rounded-lg px-4 py-3 font-semibold transition-all ${
              isRecording 
                ? "bg-red-500 text-white animate-pulse" 
                : "bg-blue-600 text-white hover:bg-blue-700"
            } disabled:opacity-50`}
            title={t("Click to speak (voice input)", "ಮಾತನಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ (ಧ್ವನಿ ಇನ್‌ಪುಟ್)")}
          >
            {isRecording ? (
              <span className="flex items-center gap-2">
                <span className="animate-pulse">🔴</span>
                <span className="text-sm">{t("Recording...", "ರೆಕಾರ್ಡ್ ಆಗುತ್ತಿದೆ...")}</span>
              </span>
            ) : (
              <span className="flex items-center gap-2">
                🎤 <span className="hidden sm:inline">{t("Speak", "ಮಾತನಾಡಿ")}</span>
              </span>
            )}
          </button>
          
          {/* Text-to-Speech Toggle */}
          <button 
            onClick={() => {
              const newState = !textToSpeech;
              setTextToSpeech(newState);
              // If turning off, cancel any ongoing speech immediately
              if (!newState && "speechSynthesis" in window) {
                window.speechSynthesis.cancel();
              }
            }}
            disabled={isProcessing}
            className={`rounded-lg px-3 py-3 transition-all ${
              textToSpeech 
                ? "bg-green-500 text-white hover:bg-green-600" 
                : "bg-gray-400 text-white hover:bg-gray-500"
            } disabled:opacity-50`}
            title={textToSpeech ? t("Voice ON - Click to disable", "ಧ್ವನಿ ಆನ್ - ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ") : t("Voice OFF - Click to enable", "ಧ್ವನಿ ಆಫ್ - ಶಕ್ತಿಗೊಳಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ")}
          >
            {textToSpeech ? "🔊" : "🔇"}
          </button>
          
          {/* Send Button */}
          <button 
            onClick={send}
            disabled={isProcessing || !input.trim()}
            className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isProcessing ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin">⏳</span>
                <span>{t("Sending...", "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...")}</span>
              </span>
            ) : (
              <span className="flex items-center gap-2">
                ➤ {t("Send", "ಕಳುಹಿಸಿ")}
              </span>
            )}
          </button>
        </div>

        {/* Quick Suggestions */}
        {messages.length === 0 && (
          <div className="rounded-xl bg-white p-4 dark:bg-zinc-800">
            <p className="mb-2 text-sm font-semibold text-gray-600 dark:text-gray-400">{t("Quick questions you can ask:", "ನೀವು ಕೇಳಬಹುದಾದ ತ್ವರಿತ ಪ್ರಶ್ನೆಗಳು:")}</p>
            <div className="flex flex-wrap gap-2">
              {[
                t("How to treat crop disease?", "ಬೆಳೆ ರೋಗವನ್ನು ಹೇಗೆ ಚಿಕಿತ್ಸೆ ಮಾಡುವುದು?"),
                t("When to water crops?", "ಬೆಳೆಗಳಿಗೆ ಯಾವಾಗ ನೀರುಣಿಸುವುದು?"),
                t("What fertilizer to use?", "ಯಾವ ಗೊಬ್ಬರ ಬಳಸಬೇಕು?"),
                t("Current market prices", "ಪ್ರಸ್ತುತ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು")
              ].map((suggestion, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setInput(suggestion);
                    handleSend(suggestion);
                  }}
                  className="rounded-full border border-green-300 bg-green-50 px-3 py-1 text-xs text-green-700 transition-all hover:bg-green-100 dark:border-green-700 dark:bg-green-900 dark:text-green-300"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
