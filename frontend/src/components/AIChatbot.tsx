import React, { useState, useRef, useEffect } from "react";
import {
  MessageSquare,
  X,
  Send,
  Mic,
  Sparkles,
  MapPin,
  Hotel,
  Bus,
  CloudSun,
  Trash2,
  Copy,
  Download,
  Share2,
  Volume2,
  VolumeX,
  Compass,
  ArrowRight,
  Shield,
  Utensils
} from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
  suggestions?: string[];
  mapOverlay?: {
    title: string;
    points: { name: string; type: string; coords: string }[];
    distance?: string;
  };
  imageOverlay?: string;
}

interface TravelContext {
  startLocation?: string;
  destination?: string;
  days?: number;
  budget?: string;
  adults?: number;
  children?: number;
  travellerType?: string;
  hotelPref?: string;
}

export const AIChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceReplyActive, setVoiceReplyActive] = useState(false);

  // Persistent context memory
  const [context, setContext] = useState<TravelContext>(() => {
    const saved = localStorage.getItem("exploretn_chat_context");
    return saved ? JSON.parse(saved) : {};
  });

  // Trip planning wizard state
  const [wizardStep, setWizardStep] = useState<number>(-1); // -1 means no active wizard

  // Persistent Chat History
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem("exploretn_chat_history");
    return saved
      ? JSON.parse(saved).map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) }))
      : [
          {
            id: "initial-msg",
            sender: "bot",
            text: "Vanakkam! 🙏 I am your **Tamil Travel AI Assistant**. I can help you plan custom itineraries, find hotels, search routes, suggest restaurants, or translate basic Tamil!\n\nTell me: *\"Plan a trip to Ooty\"* or ask *\"Madurai la enna famous?\"*",
            timestamp: new Date(),
            suggestions: ["🏞️ Top Attractions", "🍲 Famous Foods", "📅 Best Time to Visit"]
          }
        ];
  });

  const messageEndRef = useRef<HTMLDivElement>(null);

  // Save changes to local storage
  useEffect(() => {
    localStorage.setItem("exploretn_chat_history", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem("exploretn_chat_context", JSON.stringify(context));
  }, [context]);

  const scrollToBottom = () => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen, loading]);

  // Voice Speech Synthesis (Voice Reply)
  const speakText = (text: string) => {
    if (!voiceReplyActive) return;
    window.speechSynthesis.cancel();
    // Clean text from markdown bolding or characters
    const cleanText = text.replace(/[*#_`]/g, "");
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = "en-IN";
    window.speechSynthesis.speak(utterance);
  };

  // Voice Speech Recognition (Voice Input)
  const handleVoiceInput = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice search is not supported on this browser. Try Chrome or Edge!");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (e: any) => {
      const text = e.results[0][0].transcript;
      setInputText(text);
      handleSendMessage(text);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  // Text utilities
  const handleCopyMessage = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Message copied to clipboard!");
  };

  const handleClearChat = () => {
    if (confirm("Are you sure you want to clear your conversation history?")) {
      const initial = [
        {
          id: "initial-msg",
          sender: "bot",
          text: "Vanakkam! 🙏 Chat cleared. I'm ready for new travel prompts. Where are we heading next?",
          timestamp: new Date(),
          suggestions: ["🏞️ Top Attractions", "🍲 Famous Foods", "📅 Best Time to Visit"]
        }
      ];
      setMessages(initial);
      setContext({});
      setWizardStep(-1);
    }
  };

  const handleDownloadItinerary = (text: string) => {
    const element = document.createElement("a");
    const file = new Blob([text], { type: "text/plain;charset=utf-8" });
    element.href = URL.createObjectURL(file);
    element.download = "TamilNadu_Itinerary_AI.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleShareItinerary = (text: string) => {
    if (navigator.share) {
      navigator.share({
        title: "Tamil Nadu Travel Plan",
        text: text,
        url: window.location.href
      }).catch(err => console.log(err));
    } else {
      navigator.clipboard.writeText(text);
      alert("Itinerary copied! Share it with your friends.");
    }
  };

  // Process context update from user message text
  const extractContext = (txt: string, currentCtx: TravelContext): TravelContext => {
    const text = txt.toLowerCase();
    const updated = { ...currentCtx };

    // Traveller Type
    if (text.includes("family") || text.includes("kids") || text.includes("children")) {
      updated.travellerType = "Family";
    } else if (text.includes("girlfriend") || text.includes("couple") || text.includes("wife") || text.includes("husband")) {
      updated.travellerType = "Couple";
    } else if (text.includes("bachelor") || text.includes("alone") || text.includes("solo")) {
      updated.travellerType = "Solo";
    } else if (text.includes("friends") || text.includes("group") || text.includes("colleagues")) {
      updated.travellerType = "Friends";
    }

    // Budget
    if (text.includes("budget") || text.includes("cheap") || text.includes("low cost")) {
      updated.budget = "Under ₹5,000";
    } else if (text.includes("luxury") || text.includes("premium") || text.includes("five star")) {
      updated.budget = "₹20,000+";
    } else {
      // Find budget numbers
      const numMatch = text.match(/\b\d{4,6}\b/);
      if (numMatch) {
        updated.budget = `Custom budget: ₹${numMatch[0]}`;
      }
    }

    // Destination Matcher
    const dstKeywords = ["ooty", "madurai", "chennai", "kanyakumari", "kodaikanal", "rameshwaram", "coimbatore", "yercaud", "thanjavur", "mahabalipuram"];
    for (const d of dstKeywords) {
      if (text.includes(d)) {
        updated.destination = d.charAt(0).toUpperCase() + d.slice(1);
      }
    }

    // Start Location Matcher
    if (text.includes("from chennai")) updated.startLocation = "Chennai";
    else if (text.includes("from madurai")) updated.startLocation = "Madurai";
    else if (text.includes("from coimbatore")) updated.startLocation = "Coimbatore";

    // Days Matcher
    const daysMatch = text.match(/\b(\d)\s*day/);
    if (daysMatch) {
      updated.days = parseInt(daysMatch[1]);
    }

    return updated;
  };

  // Main chatbot response generator
  const getAIResponse = (userText: string, currentCtx: TravelContext): {
    reply: string;
    suggestions: string[];
    mapOverlay?: Message["mapOverlay"];
    imageOverlay?: string;
    nextStep?: number;
  } => {
    const text = userText.toLowerCase().trim();
    
    // ── 1. OUT OF TOPIC REDIRECTION ──────────────────────────────────────────
    if (text.includes("virat kohli")) {
      return {
        reply: "🏏 **Virat Kohli** is a legendary Indian cricketer known globally for his record-breaking run scoring. While he dominates the cricket field, let's redirect our travel compass back to Tamil Nadu! Where would you like to explore next?",
        suggestions: ["🏞️ Top Attractions", "🍛 Famous Foods", "📅 Best Time to Visit"]
      };
    }
    if (text.includes("what is java") || text.includes("javascript")) {
      return {
        reply: "☕ **Java** is a robust, object-oriented programming language (which runs our Spring Boot backend!). However, let's guide our code back to Tamil Nadu travel planning! Ask me about Ooty, hotels, or route guides.",
        suggestions: ["🚌 Bus routes", "🏨 Budget Stays", "🗺️ Plan a Trip"]
      };
    }
    if (text.includes("tell me a joke") || text.includes("joke")) {
      return {
        reply: "☕ Why did the coffee file a police report? Because it got mugged! 😂 Speaking of hot drinks, have you tried the legendary Madurai filter coffee? Ask me about famous food spots!",
        suggestions: ["🍛 Madurai Foods", "⛰️ Ooty Stays", "🏞️ Hidden Gems"]
      };
    }

    // ── 2. STEP-BY-STEP PLANNER WIZARD ───────────────────────────────────────
    if (wizardStep !== -1) {
      const nextCtx = { ...currentCtx };
      let reply = "";
      let suggestions: string[] = [];
      let nextStepVal = wizardStep;

      if (wizardStep === 0) {
        // Collect start city
        nextCtx.startLocation = userText;
        reply = "📍 Understood. What destination would you like to visit? (e.g. Ooty, Madurai, Kanyakumari)";
        suggestions = ["Ooty", "Madurai", "Kanyakumari"];
        nextStepVal = 1;
      } else if (wizardStep === 1) {
        // Collect destination
        nextCtx.destination = userText;
        reply = "📅 How many days will your vacation last? (e.g. 3, 5)";
        suggestions = ["3 Days", "5 Days", "2 Days"];
        nextStepVal = 2;
      } else if (wizardStep === 2) {
        // Collect days
        const match = userText.match(/\d+/);
        nextCtx.days = match ? parseInt(match[0]) : 3;
        reply = "💰 What is your total budget limit? (e.g. Under ₹5,000, ₹10,000, ₹20,000)";
        suggestions = ["Under ₹5,000", "₹10,000", "₹20,000+"];
        nextStepVal = 3;
      } else if (wizardStep === 3) {
        // Collect budget
        nextCtx.budget = userText;
        reply = "👨‍👩‍👧‍👦 Who are you traveling with? (Bachelor, Couple, Family, Solo)";
        suggestions = ["Bachelor Group", "Couple Trip", "Family", "Solo"];
        nextStepVal = 4;
      } else if (wizardStep === 4) {
        // Finish wizard & print itinerary
        nextCtx.travellerType = userText;
        setContext(nextCtx);
        setWizardStep(-1); // reset

        const itinerary = buildDirectItinerary(nextCtx.destination || "Ooty", nextCtx.days || 3, nextCtx);
        return {
          reply: `🎉 **Itinerary Generated Successfully!**\n\n${itinerary.reply}`,
          suggestions: ["🏞️ Nearby Attractions", "🏨 Best Hotels", "🍛 Local Diners"],
          mapOverlay: itinerary.mapOverlay,
          imageOverlay: itinerary.imageOverlay
        };
      }

      setContext(nextCtx);
      setWizardStep(nextStepVal);
      return { reply, suggestions };
    }

    // ── 3. TRIP PLANNING TRIGGERS ────────────────────────────────────────────
    if (text.includes("plan my trip") || text.includes("plan trip") || text.includes("create plan")) {
      setWizardStep(0);
      return {
        reply: "🤖 Let's plan your customized Tamil Nadu holiday! I will ask you a few questions. First, **where are you starting your journey from?**",
        suggestions: ["Chennai", "Coimbatore", "Madurai"]
      };
    }

    // Direct Plan with details, e.g. "Plan a 3 day trip to Ooty"
    const directItineraryMatch = text.match(/plan\s+(?:a\s+)?(\d+)\s*day\s+(?:trip\s+to\s+)?([a-zA-Z]+)/);
    if (directItineraryMatch) {
      const days = parseInt(directItineraryMatch[1]);
      const dest = directItineraryMatch[2];
      const nextCtx = { ...currentCtx, destination: dest.charAt(0).toUpperCase() + dest.slice(1), days };
      setContext(nextCtx);

      const itinerary = buildDirectItinerary(dest, days, nextCtx);
      return {
        reply: itinerary.reply,
        suggestions: ["🏞️ Tourist Spots", "🏨 Stays", "💡 Tips"],
        mapOverlay: itinerary.mapOverlay,
        imageOverlay: itinerary.imageOverlay
      };
    }

    // ── 4. TANGlish / local LANG UNDERSTANDING ──────────────────────────────
    if (text.includes("la enna famous") || text.includes("la famous") || text.includes("enna famous")) {
      let city = "madurai";
      if (text.includes("chennai")) city = "chennai";
      else if (text.includes("ooty")) city = "ooty";
      else if (text.includes("salem")) city = "salem";

      const info = cityKnowledge[city] || "delightful local food and heritage temples.";
      return {
        reply: `🍛 **${city.toUpperCase()} Special**: ${info}\n\nFor a complete experience, don't miss local street food and handloom bazaars!`,
        suggestions: ["🏞️ Attractions list", "🏨 Where to stay", "💡 Travel Tips"]
      };
    }

    // ── 5. ROUTE MAP TRIGGERS ────────────────────────────────────────────────
    if (text.includes("show route") || text.includes("nearest place") || text.includes("nearby hotel") || text.includes("nearby restaurant") || text.includes("nearby tourist")) {
      const dest = currentCtx.destination || "Ooty";
      return {
        reply: `🗺️ Here is the interactive navigation map representing transit points, stops, and nearby spots around **${dest}**.`,
        suggestions: ["🏨 Booking Stays", "🍛 Local Foods", "📅 Best Months"],
        mapOverlay: {
          title: `Route Map: Chennai to ${dest}`,
          points: [
            { name: "Chennai Hub", type: "Start", coords: "13.08, 80.27" },
            { name: "Salem Transit", type: "Stopover", coords: "11.66, 78.14" },
            { name: `${dest} Main`, type: "Destination", coords: "11.41, 76.69" }
          ],
          distance: "280 km (Est. 5.5 Hours)"
        }
      };
    }

    // ── 6. DIRECT DATABASE LOOKUP BY TOPIC ───────────────────────────────────
    if (text.includes("attraction") || text.includes("places") || text.includes("sightseeing")) {
      const dest = (currentCtx.destination || "Ooty").toLowerCase();
      const spots = attractionList[dest] || attractionList["ooty"];
      return {
        reply: `🏞️ **Recommended Sights at ${currentCtx.destination || "Ooty"}**:\n\n${spots.map((s, i) => `${i+1}. **${s.name}** - ${s.desc} (${s.fee})`).join("\n\n")}`,
        suggestions: ["🏨 Stay places", "🍲 Local dining", "🌤️ Weather forecast"]
      };
    }

    if (text.includes("hotel") || text.includes("stay") || text.includes("accommodation")) {
      const dest = (currentCtx.destination || "Ooty").toLowerCase();
      const stays = stayList[dest] || stayList["ooty"];
      const isFamily = currentCtx.travellerType === "Family";
      
      return {
        reply: `🏨 **Top Budget & Cozy Stays in ${currentCtx.destination || "Ooty"}** ${isFamily ? "(Family friendly options pre-selected):" : ":"}\n\n${stays.map((h, i) => `${i+1}. **${h.name}**\n★ ${h.rating} · ₹${h.price}/night · ${h.amenities}`).join("\n\n")}`,
        suggestions: ["🏞️ Sightseeing", "🍛 Local dining", "💡 Safety Tips"]
      };
    }

    if (text.includes("food") || text.includes("restaurant") || text.includes("eat") || text.includes("diners")) {
      const dest = (currentCtx.destination || "Ooty").toLowerCase();
      const food = foodList[dest] || foodList["ooty"];
      return {
        reply: `🍲 **Famous Culinary Messes in ${currentCtx.destination || "Ooty"}**:\n\n${food.map((f, i) => `${i+1}. **${f.name}**\n★ ${f.rating} · ${f.type} · ${f.price}`).join("\n\n")}`,
        suggestions: ["🏞️ Sights to see", "🏨 Stay Hotels", "📅 Best season"]
      };
    }

    // Default Fallback
    return {
      reply: `I couldn't find exact match details for your prompt. 🧐 Here are the closest recommendations for **${currentCtx.destination || "Tamil Nadu"}**:\n\nMarina beach in Chennai, Meenakshi Temple in Madurai, and misty valleys in Ooty are great places to start exploring. Let me know if you need hotels, itineraries, or transport options!`,
      suggestions: ["🗺️ Plan a Trip", "🍲 Famous Foods", "📅 Best Time to Visit"]
    };
  };

  // Build Day Wise Plan helper
  const buildDirectItinerary = (destName: string, days: number, ctx: TravelContext) => {
    const dest = destName.charAt(0).toUpperCase() + destName.slice(1);
    const cost = ctx.budget || "₹10,000–₹20,000";
    const type = ctx.travellerType || "Family";

    let daysPlan = "";
    for (let i = 1; i <= days; i++) {
      daysPlan += `**Day ${i}**\n- 08:30 AM: Breakfast at local Mess\n- 10:30 AM: Visit ${dest} Landmark ${i}\n- 01:30 PM: Lunch at Heritage Restaurant\n- 04:30 PM: Explore valley lookout points\n- 08:30 PM: Traditional Dinner & stay check-in\n\n`;
    }

    return {
      reply: `🗺️ **${days}-Day Trip Plan to ${dest}**\n\n👤 **Traveler Profile**: ${type} · Budget: ${cost}\n\n${daysPlan}🏨 **Recommended Stay**: ${dest} Heritage Resort (₹3,200/night)\n🍲 **Recommended Mess**: Nellai Traditional Diner (Famous for banana leaf meals)\n🌤️ **Weather**: Mist covered valleys (18°C)\n💡 **Packing Tip**: Bring warm woolen clothes and download offline route corridors.`,
      mapOverlay: {
        title: `Route Path to ${dest}`,
        points: [
          { name: "Chennai starting Point", type: "Start", coords: "13.08, 80.27" },
          { name: `${dest} Resort`, type: "Destination", coords: "11.41, 76.69" }
        ],
        distance: "290 km (Estimated 6 Hours)"
      },
      imageOverlay: "https://images.unsplash.com/photo-1590050752117-238cb0612b1b?auto=format&fit=crop&w=400&q=80"
    };
  };

  // Local knowledge templates
  const cityKnowledge: Record<string, string> = {
    madurai: "Meenakshi Amman Temple, Jigarthanda drink, Bun Parotta with Kari Dosai, and thousand pillar heritage halls.",
    chennai: "Marina Beach coastline, Kapaleeshwarar temple, traditional filter coffee, and Santhome cathedral.",
    ooty: "Toy Train rides, botanical valleys, homemade dark chocolates, and Doddabetta sunset points.",
    salem: "Mettur Dam, local organic mangoes, Yercaud hill resort climbs, and famous silk textiles."
  };

  const attractionList: Record<string, { name: string; desc: string; fee: string }[]> = {
    ooty: [
      { name: "Ooty Botanical Garden", desc: "Soaring green valleys & fossil tree lawns", fee: "₹50" },
      { name: "Nilgiri Toy Train ride", desc: "UNESCO heritage narrow-gauge rail ride", fee: "₹180" }
    ],
    madurai: [
      { name: "Meenakshi Amman Temple", desc: "Architectural jewel with 14 gopurams", fee: "Free" },
      { name: "Thirumalai Nayakkar Mahal", desc: "17th century royal palace columns", fee: "₹20" }
    ]
  };

  const stayList: Record<string, { name: string; rating: number; price: number; amenities: string }[]> = {
    ooty: [
      { name: "Valley Grand Resort & Spa", rating: 4.8, price: 4200, amenities: "WiFi, Pool, AC, View" },
      { name: "Cozy Backpackers Inn", rating: 4.3, price: 1200, amenities: "WiFi, Parking" }
    ],
    madurai: [
      { name: "Temple View Residency", rating: 4.6, price: 2800, amenities: "WiFi, AC, Breakfast" },
      { name: "Luxe Heritage Palace", rating: 4.9, price: 6500, amenities: "Pool, Spa, Restaurant" }
    ]
  };

  const foodList: Record<string, { name: string; rating: number; type: string; price: string }[]> = {
    ooty: [
      { name: "Hilltop Vegan Diner", rating: 4.6, type: "Vegetarian Meals", price: "₹₹" },
      { name: "The Chocolate Factory Cafe", rating: 4.8, type: "Snacks & Drinks", price: "₹" }
    ],
    madurai: [
      { name: "Murugan Idli Shop", rating: 4.9, type: "Famous Idli & Podi", price: "₹" },
      { name: "Kari Dosai Royal Mess", rating: 4.7, type: "Non-Veg Local meals", price: "₹₹" }
    ]
  };

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Save user message
    const userMsg: Message = { id: `msg-${Date.now()}-user`, sender: "user", text: textToSend, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setLoading(true);

    // Extract context dynamically
    const nextCtx = extractContext(textToSend, context);
    setContext(nextCtx);

    setTimeout(() => {
      const response = getAIResponse(textToSend, nextCtx);
      const botMsg: Message = {
        id: `msg-${Date.now()}-bot`,
        sender: "bot",
        text: response.reply,
        timestamp: new Date(),
        suggestions: response.suggestions,
        mapOverlay: response.mapOverlay,
        imageOverlay: response.imageOverlay
      };
      setMessages((prev) => [...prev, botMsg]);
      setLoading(false);
      speakText(response.reply);
    }, 700);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 no-print">
      {/* Floating trigger button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="relative flex items-center justify-center w-14 h-14 rounded-full shadow-2xl bg-gradient-to-r from-amber-500 to-red-500 text-slate-900 border border-amber-400 hover:scale-110 transition-all duration-300 animate-glow cursor-pointer animate-bounce"
        >
          <MessageSquare className="w-6 h-6 text-slate-950" />
          <span className="absolute -top-1.5 -right-1 bg-teal-400 border border-slate-900 rounded-full px-2 py-0.5 text-[8px] font-black uppercase text-slate-950 shadow-md">
            AI Assistant
          </span>
        </button>
      )}

      {/* Expanded chat portal dialog */}
      {isOpen && (
        <div className="w-80 sm:w-96 h-[580px] rounded-3xl glass-panel shadow-2xl flex flex-col overflow-hidden border border-slate-800 animate-slide-in text-left">
          
          {/* Header */}
          <div className="p-4 border-b flex justify-between items-center bg-slate-900" style={{ borderColor: "var(--border-glass)" }}>
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse"></div>
              <div>
                <h4 className="text-xs font-black text-slate-100 flex items-center gap-1.5 uppercase tracking-wide">
                  Tamil Travel AI <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                </h4>
                <small className="text-[9px] text-slate-450 font-bold block uppercase tracking-wider">Online travel companion</small>
              </div>
            </div>
            
            {/* Header Toolbar */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setVoiceReplyActive(!voiceReplyActive)}
                className={`p-1.5 hover:bg-slate-800 rounded-lg cursor-pointer ${voiceReplyActive ? "text-amber-500" : "text-slate-400"}`}
                title="Toggle Voice Reply"
              >
                {voiceReplyActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
              <button
                onClick={handleClearChat}
                className="p-1.5 hover:bg-slate-850 text-red-400 rounded-lg cursor-pointer"
                title="Clear Chat Logs"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-slate-800 text-slate-400 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Context status memory banner */}
          {(context.destination || context.travellerType || context.budget) && (
            <div className="px-3 py-1.5 bg-slate-950/80 border-b border-slate-850 flex gap-2 overflow-x-auto text-[9px] font-mono text-slate-400 select-none scrollbar-none">
              {context.destination && <span className="bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-amber-500 font-bold">📍 {context.destination}</span>}
              {context.travellerType && <span className="bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-indigo-400 font-bold">👤 {context.travellerType}</span>}
              {context.budget && <span className="bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-emerald-400 font-bold">💰 {context.budget}</span>}
              {context.days && <span className="bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-teal-400 font-bold">📅 {context.days} Days</span>}
            </div>
          )}

          {/* Conversation Feed */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-950/40 chatbot-feed scrollbar-thin">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                
                {/* Chat bubble body */}
                <div
                  className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed whitespace-pre-line relative shadow-md group ${
                    msg.sender === "user"
                      ? "bg-amber-500 text-slate-950 rounded-tr-none font-medium"
                      : "rounded-tl-none border bg-slate-900 text-slate-200 border-slate-800"
                  }`}
                >
                  {msg.text}

                  {/* Inline utilities on hover */}
                  <div className={`absolute top-2 right-2 hidden group-hover:flex gap-1 bg-slate-950/70 p-1 rounded border border-white/10 ${msg.sender === "user" ? "text-slate-950 hover:bg-slate-300" : "text-slate-400"}`}>
                    <button onClick={() => handleCopyMessage(msg.text)} title="Copy" className="p-0.5 cursor-pointer"><Copy className="w-3 h-3" /></button>
                    {msg.sender === "bot" && (
                      <>
                        <button onClick={() => handleDownloadItinerary(msg.text)} title="Download" className="p-0.5 cursor-pointer"><Download className="w-3 h-3" /></button>
                        <button onClick={() => handleShareItinerary(msg.text)} title="Share" className="p-0.5 cursor-pointer"><Share2 className="w-3 h-3" /></button>
                      </>
                    )}
                  </div>
                </div>

                {/* IMAGE EMBED OVERLAY */}
                {msg.imageOverlay && (
                  <div className="mt-2 rounded-xl overflow-hidden border border-slate-850 w-48 h-28 relative shadow-md">
                    <img src={msg.imageOverlay} alt="Sight preview" className="w-full h-full object-cover" />
                  </div>
                )}

                {/* MAP INTERACTIVE PINS EMBED */}
                {msg.mapOverlay && (
                  <div className="mt-2 rounded-2xl border border-slate-800 bg-slate-950 p-3 w-64 space-y-2 shadow-inner">
                    <span className="text-[9px] text-slate-500 font-bold uppercase block font-mono">{msg.mapOverlay.title}</span>
                    <div className="space-y-1.5">
                      {msg.mapOverlay.points.map((p, idx) => (
                        <div key={idx} className="flex justify-between items-center text-[10px] text-slate-350">
                          <span className="flex items-center gap-1">📍 {p.name}</span>
                          <span className="text-[8px] bg-slate-900 border border-slate-800 px-1 py-0.5 rounded text-amber-500 uppercase font-bold font-mono">{p.type}</span>
                        </div>
                      ))}
                    </div>
                    {msg.mapOverlay.distance && (
                      <div className="border-t border-slate-900 pt-2 text-[9px] text-slate-450 font-bold font-mono flex justify-between">
                        <span>Distance: {msg.mapOverlay.distance}</span>
                        <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="text-amber-500 hover:underline">Nav &rarr;</a>
                      </div>
                    )}
                  </div>
                )}

                {/* Dynamic follow-up chips */}
                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2 animate-fade-in">
                    {msg.suggestions.map((sug, sIdx) => (
                      <button
                        key={sIdx}
                        onClick={() => handleSendMessage(sug.replace(/[^\w\s]/g, ""))}
                        className="px-2.5 py-1 text-[9px] font-bold rounded-lg border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-100 hover:border-slate-700 cursor-pointer transition-all"
                      >
                        {sug}
                      </button>
                    ))}
                  </div>
                )}

              </div>
            ))}

            {/* Typing Loader animation */}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-tl-none p-3 text-xs flex items-center gap-1.5 bg-slate-900 border border-slate-800">
                  <span className="w-1.5 h-1.5 bg-slate-450 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-slate-450 rounded-full animate-bounce delay-150"></span>
                  <span className="w-1.5 h-1.5 bg-slate-450 rounded-full animate-bounce delay-300"></span>
                </div>
              </div>
            )}

            <div ref={messageEndRef} />
          </div>

          {/* Footer Input form */}
          <form
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputText); }}
            className="p-3 border-t flex gap-2 items-center bg-slate-900"
            style={{ borderColor: "var(--border-glass)" }}
          >
            <button
              type="button"
              onClick={handleVoiceInput}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                isListening ? "bg-red-500 text-white animate-pulse" : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
              title="Voice Input"
            >
              <Mic className="w-4 h-4" />
            </button>
            
            <input
              type="text"
              placeholder="Ask about Ooty spots, Madurai foods..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 px-3 py-2 text-xs rounded-xl glass-input focus:ring-1 focus:ring-amber-500"
            />

            <button
              type="submit"
              disabled={!inputText.trim()}
              className={`p-2 rounded-xl font-bold transition-all cursor-pointer ${
                inputText.trim()
                  ? "bg-amber-500 hover:bg-amber-600 text-slate-950"
                  : "bg-slate-950 text-slate-600 cursor-not-allowed"
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </div>
  );
};
