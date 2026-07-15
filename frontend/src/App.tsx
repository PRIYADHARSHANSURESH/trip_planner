import React, { useState, useEffect } from "react";
import {
  Compass,
  Heart,
  Wallet,
  Sun,
  Hotel,
  Bus,
  Calendar,
  Languages,
  Sparkles,
  Map as MapIcon,
  Volume2,
  Printer,
  AlertTriangle,
  LogOut,
  ChevronRight,
  Building2,
  Phone,
  BarChart3,
  Moon,
  X
} from "lucide-react";
import { TamilNaduMap } from "./components/TamilNaduMap";
import InteractiveMap from "./components/InteractiveMap";
import { WeatherWidget } from "./components/WeatherWidget";
import { BusSeating } from "./components/BusSeating";
import { ExpenseTracker } from "./components/ExpenseTracker";
import type { ExpenseRecord } from "./components/ExpenseTracker";
import { AIChatbot } from "./components/AIChatbot";
import { AuthModal } from "./components/AuthModal";
import { AIRecommendation } from "./components/AIRecommendation";
import AdminDashboard from "./components/AdminDashboard";
import DashboardOverview from "./components/DashboardOverview";
import DistrictDetail from "./components/DistrictDetail";
import HotelBooking from "./components/HotelBooking";
import AIPlanner from "./components/AIPlanner";

// Translations Dictionary
const translations = {
  en: {
    title: "Explore Tamil Nadu",
    subtitle: "Smart AI Travel Companion",
    dashboard: "Dashboard",
    map: "Interactive Map",
    districts: "Explore Districts",
    hotels: "Hotel Booking",
    bus: "Bus Booking",
    expenses: "Expense Tracker",
    planner: "AI Trip Planner",
    weather: "Weather",
    admin: "Admin Panel",
    greeting: "Hello, Traveler!",
    logout: "Log Out",
    login: "Sign In",
    sos: "SOS EMERGENCY",
    welcome: "Where to next?",
    favorites: "Favorites",
    searchPlaceholder: "Search district, waterfall, temple, beach...",
    learnMore: "Learn More",
    estimatedCost: "Est. Daily Cost",
    history: "History",
    culture: "Culture & Heritage",
    foods: "Famous Foods",
    bestTime: "Best Time to Visit",
    tips: "Local Tips & Safeties",
    nearbyAttractions: "Nearby Attractions",
    thingsToDo: "Things to Do",
    openingClosing: "Timings",
    entryFee: "Entry Fee",
    parkingAvailable: "Parking Available",
    wheelchair: "Wheelchair Accessible",
    family: "Family Friendly",
    bookNow: "Book Now",
    crowdLevel: "Live Crowd Indicator",
    crowdLow: "Low Crowd (Peaceful)",
    crowdMod: "Moderate Crowd",
    crowdHigh: "High Crowd (Busy)",
    noFavorites: "No saved places yet. Browse districts to add your favorites!",
    noBookings: "No active hotel or bus bookings. Head to booking tabs to secure tickets!",
  },
  ta: {
    title: "தமிழ்நாடு சுற்றுலா",
    subtitle: "ஸ்மார்ட் AI பயணத் துணை",
    dashboard: "கட்டுப்பாட்டு அறை",
    map: "ஊடாடும் வரைபடம்",
    districts: "மாவட்டங்களை ஆராய்க",
    hotels: "ஹோட்டல் முன்பதிவு",
    bus: "பேருந்து முன்பதிவு",
    expenses: "செலவு கணக்கீடு",
    planner: "AI பயணத் திட்டம்",
    weather: "வானிலை",
    admin: "நிர்வாகக் குழு",
    greeting: "வணக்கம், பயணியே!",
    logout: "வெளியேறு",
    login: "உள்நுழைக",
    sos: "அவசர உதவி (SOS)",
    welcome: "அடுத்து எங்கு செல்லலாம்?",
    favorites: "விருப்பங்கள்",
    searchPlaceholder: "மாவட்டம், அருவி, கோவில், கடற்கரை தேடுக...",
    learnMore: "மேலும் அறிய",
    estimatedCost: "தோராய தினசரி செலவு",
    history: "வரலாறு",
    culture: "கலாச்சாரம் & பாரம்பரியம்",
    foods: "பிரபலமான உணவுகள்",
    bestTime: "செல்ல சிறந்த காலம்",
    tips: "பயண குறிப்புகள் & பாதுகாப்பு",
    nearbyAttractions: "அருகிலுள்ள இடங்கள்",
    thingsToDo: "செய்ய வேண்டியவை",
    openingClosing: "நேரங்கள்",
    entryFee: "நுழைவுக் கட்டணம்",
    parkingAvailable: "வாகன நிறுத்துமிடம்",
    wheelchair: "சக்கர நாற்காலி வசதி",
    family: "குடும்பத்துடன் செல்ல உகந்தது",
    bookNow: "முன்பதிவு செய்க",
    crowdLevel: "நேரடி மக்கள் கூட்டம்",
    crowdLow: "குறைவான கூட்டம் (அமைதி)",
    crowdMod: "மிதமான கூட்டம்",
    crowdHigh: "அதிக கூட்டம் (பரபரப்பு)",
    noFavorites: "சேமித்த இடங்கள் ஏதுமில்லை. சேர்க்க மாவட்டங்களை உலாவவும்!",
    noBookings: "தற்போது முன்பதிவு ஏதுமில்லை. டிக்கெட் பெற புக்கிங் பகுதிக்குச் செல்லவும்!",
  }
};

interface District {
  id: string;
  name: string;
  heroImage: string;
  history: string;
  culture: string;
  famousFoods: string;
  festivals: string;
  climate: string;
  bestTime: string;
  localLanguage: string;
  emergencyContacts: string;
}

interface Attraction {
  id: string;
  districtId: string;
  name: string;
  image: string;
  description: string;
  openingTime: string;
  closingTime: string;
  entryFee: string;
  mapsUrl: string;
  rating: number;
  reviewsCount: number;
  travelTime: string;
  parking: boolean;
  familyFriendly: boolean;
  wheelchairAccessible: boolean;
  thingsToDo: string;
  nearbyAttractions: string;
  category: string;
}

interface HotelData {
  id: string;
  districtId: string;
  name: string;
  image: string;
  pricePerNight: number;
  rating: number;
  amenities: string;
  description: string;
  contactNumber: string;
  mapsUrl: string;
}

interface BookingRecord {
  id?: string;
  type: string; // HOTEL or BUS
  title: string;
  subtitle: string;
  cost: number;
  bookingDate: string;
  status: string;
}

interface BusData {
  id: string;
  operator: string;
  type: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("dashboard");
  const [lang, setLang] = useState<"en" | "ta">("en");
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState<any>(() => {
    const saved = localStorage.getItem("exploretn_user");
    return saved ? JSON.parse(saved) : null;
  });

  // App Data State
  const [districts, setDistricts] = useState<District[]>([]);
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>("");
  const [activeDetailTab, setActiveDetailTab] = useState<"overview" | "attractions" | "hotels" | "bus" | "weather" | "tips" | "cost">("overview");
  const [calcDays, setCalcDays] = useState(3);
  const [calcTravelers, setCalcTravelers] = useState(2);
  const [calcHotelType, setCalcHotelType] = useState<"budget" | "mid" | "luxury">("mid");
  const [calcTransport, setCalcTransport] = useState<"bus" | "car" | "cab">("car");
  const [calcFood, setCalcFood] = useState(800);
  const [districtDetails, setDistrictDetails] = useState<{
    district: District;
    attractions: Attraction[];
  } | null>(null);
  
  const [hotels, setHotels] = useState<HotelData[]>([]);
  const [hotelSearchCity, setHotelSearchCity] = useState("all");
  const [hotelSearchQuery, setHotelSearchQuery] = useState("");

  const filteredHotels = hotels.filter((h) => {
    if (hotelSearchCity !== "all" && h.districtId !== hotelSearchCity) {
      return false;
    }
    if (hotelSearchQuery.trim() !== "") {
      const q = hotelSearchQuery.toLowerCase();
      return (
        h.name.toLowerCase().includes(q) ||
        h.description.toLowerCase().includes(q) ||
        h.amenities.toLowerCase().includes(q) ||
        h.districtId.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [expenses, setExpenses] = useState<ExpenseRecord[]>([]);
  const [budgetLimit, setBudgetLimit] = useState(15000);
  const [search, setSearch] = useState("");

  // Favorites & Wishlist
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem("exploretn_favorites");
    return saved ? JSON.parse(saved) : [];
  });
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);

  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    const saved = localStorage.getItem("exploretn_recent_searches");
    return saved ? JSON.parse(saved) : [];
  });

  const [visitedDistricts, setVisitedDistricts] = useState<string[]>(() => {
    const saved = localStorage.getItem("exploretn_visited_districts");
    return saved ? JSON.parse(saved) : [];
  });

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem("exploretn_recent_searches");
  };

  const removeRecentSearch = (term: string) => {
    setRecentSearches((prev) => {
      const updated = prev.filter((t) => t !== term);
      localStorage.setItem("exploretn_recent_searches", JSON.stringify(updated));
      return updated;
    });
  };

  const toggleVisitedDistrict = (distId: string) => {
    setVisitedDistricts((prev) => {
      let updated = [...prev];
      if (prev.includes(distId)) {
        updated = updated.filter((id) => id !== distId);
      } else {
        updated.push(distId);
      }
      localStorage.setItem("exploretn_visited_districts", JSON.stringify(updated));
      return updated;
    });
  };

  // Bus states
  const [busFrom, setBusFrom] = useState("Madurai");
  const [busTo, setBusTo] = useState("Kanyakumari");
  const [busDate, setBusDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [busResults, setBusResults] = useState<BusData[]>([]);
  const [activeBusBooking, setActiveBusBooking] = useState<BusData | null>(null);

  // Hotel Booking Modal State
  const [hotelModalOpen, setHotelModalOpen] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState<HotelData | null>(null);
  const [hotelGuestName, setHotelGuestName] = useState("");
  const [hotelCheckIn, setHotelCheckIn] = useState("");
  const [hotelCheckOut, setHotelCheckOut] = useState("");
  const [hotelRoomType, setHotelRoomType] = useState<"Standard" | "Deluxe" | "Suite">("Standard");
  const [hotelGuests, setHotelGuests] = useState(1);
  const [hotelBookingSuccess, setHotelBookingSuccess] = useState(false);

  // AI Planner States
  const [aiStartCity, setAiStartCity] = useState("Chennai");
  const [aiDestId, setAiDestId] = useState("ooty");
  const [aiDays, setAiDays] = useState(3);
  const [aiBudgetProfile, setAiBudgetProfile] = useState("mid");
  const [aiInterest, setAiInterest] = useState("nature");
  
  const [aiPlannerLoading, setAiPlannerLoading] = useState(false);
  const [aiPlanResult, setAiPlanResult] = useState<any>(null);

  // SOS Panel State
  const [sosOpen, setSosOpen] = useState(false);

  // Fetch initial districts data
  useEffect(() => {
    const fetchDistricts = async () => {
      try {
        const res = await fetch("http://localhost:8081/api/public/districts");
        if (res.ok) {
          const data = await res.json();
          setDistricts(data);
        }
      } catch (err) {
        console.error("Failed to fetch districts", err);
      }
    };
    fetchDistricts();
  }, []);

  // Fetch hotels initial data
  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await fetch("http://localhost:8081/api/public/hotels");
        if (res.ok) {
          const data = await res.json();
          setHotels(data);
        }
      } catch (err) {
        console.error("Failed to fetch hotels", err);
      }
    };
    fetchHotels();
  }, []);

  // Sync user details (fetch personal bookings & expenses from backend)
  const syncUserSession = async (userToken: string) => {
    try {
      // Fetch user Bookings
      const bookRes = await fetch("http://localhost:8081/api/bookings", {
        headers: { "Authorization": `Bearer ${userToken}` }
      });
      if (bookRes.ok) {
        const bookData = await bookRes.json();
        setBookings(bookData);
      }

      // Fetch user Expenses
      const expRes = await fetch("http://localhost:8081/api/expenses", {
        headers: { "Authorization": `Bearer ${userToken}` }
      });
      if (expRes.ok) {
        const expData = await expRes.json();
        setExpenses(expData.map((e: any) => ({
          id: e.id,
          title: e.title,
          amount: e.amount,
          category: e.category,
          date: e.date
        })));
      }
    } catch (err) {
      console.error("Failed syncing user session stats", err);
    }
  };

  useEffect(() => {
    if (user && user.token) {
      syncUserSession(user.token);
    }
  }, [user]);

  useEffect(() => {
    if (selectedDistrictId) {
      setActiveDetailTab("overview");
      const fetchDistrictDetail = async () => {
        try {
          const res = await fetch(`http://localhost:8081/api/public/districts/${selectedDistrictId}`);
          if (res.ok) {
            const data = await res.json();
            setDistrictDetails(data);
            
            // Add to recently viewed
            setRecentlyViewed((prev) => {
              const filtered = prev.filter((id) => id !== selectedDistrictId);
              return [selectedDistrictId, ...filtered].slice(0, 4);
            });

            // Add to recent searches
            if (data && data.district) {
              setRecentSearches((prev) => {
                const term = data.district.name;
                const filtered = prev.filter((t) => t.toLowerCase() !== term.toLowerCase());
                const updated = [term, ...filtered].slice(0, 8);
                localStorage.setItem("exploretn_recent_searches", JSON.stringify(updated));
                return updated;
              });
            }
          }
        } catch (err) {
          console.error("Failed fetching district info", err);
        }
      };
      fetchDistrictDetail();
    } else {
      setDistrictDetails(null);
    }
  }, [selectedDistrictId]);

  // Handle Search for Bus Booking
  const triggerBusSearch = () => {
    // Generate realistic mock buses
    const operators = ["Parveen Travels", "KPN Travels", "SRS Travels", "TNSTC Express", "Rathimeena Travels"];
    const results: BusData[] = operators.map((op, idx) => ({
      id: `bus-mock-${idx}`,
      operator: op,
      type: idx % 2 === 0 ? "Multi-Axle AC Sleeper" : "AC Seater Semi-Sleeper",
      from: busFrom,
      to: busTo,
      departureTime: idx === 0 ? "07:30 AM" : idx === 1 ? "11:00 AM" : idx === 2 ? "02:00 PM" : "09:30 PM",
      arrivalTime: idx === 0 ? "11:00 AM" : idx === 1 ? "03:45 PM" : idx === 2 ? "07:00 PM" : "05:30 AM",
      duration: idx === 3 ? "5h 00m" : "3h 30m",
      price: basePriceForRoute() + (idx * 50)
    }));
    setBusResults(results);
    setActiveBusBooking(null);
  };

  const basePriceForRoute = () => {
    if (busFrom === "Madurai" && busTo === "Rameshwaram") return 350;
    if (busFrom === "Madurai" && busTo === "Kanyakumari") return 450;
    return 550;
  };

  // Filter Hotels based on selection
  const handleHotelFilter = (cityId: string) => {
    setHotelSearchCity(cityId);
  };

  // Auth Success Handlers
  const handleAuthSuccess = (userData: any) => {
    setUser(userData);
    localStorage.setItem("exploretn_user", JSON.stringify(userData));
    syncUserSession(userData.token);
  };

  const handleLogout = () => {
    setUser(null);
    setBookings([]);
    setExpenses([]);
    localStorage.removeItem("exploretn_user");
  };

  // Wishlist handler
  const toggleFavorite = (distId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    let updated = [...favorites];
    if (favorites.includes(distId)) {
      updated = updated.filter((id) => id !== distId);
    } else {
      updated.push(distId);
    }
    setFavorites(updated);
    localStorage.setItem("exploretn_favorites", JSON.stringify(updated));
  };

  // Expense Handlers
  const handleAddExpense = async (rec: Omit<ExpenseRecord, "id">) => {
    if (user && user.token) {
      try {
        const res = await fetch("http://localhost:8081/api/expenses", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${user.token}`
          },
          body: JSON.stringify(rec)
        });
        if (res.ok) {
          const saved = await res.json();
          setExpenses((prev) => [...prev, saved]);
        }
      } catch (err) {
        console.error("Failed adding expense on database", err);
      }
    } else {
      // Local Mock Expense
      const newRec: ExpenseRecord = {
        id: Date.now().toString(),
        ...rec
      };
      setExpenses((prev) => [...prev, newRec]);
    }
  };

  const handleDeleteExpense = async (id: string) => {
    if (user && user.token) {
      try {
        const res = await fetch(`http://localhost:8081/api/expenses/${id}`, {
          method: "DELETE",
          headers: { "Authorization": `Bearer ${user.token}` }
        });
        if (res.ok) {
          setExpenses((prev) => prev.filter((e) => e.id !== id));
        }
      } catch (err) {
        console.error("Failed deleting expense on database", err);
      }
    } else {
      setExpenses((prev) => prev.filter((e) => e.id !== id));
    }
  };

  // Hotel Booking — open modal
  const handleBookHotel = (hotel: HotelData) => {
    setSelectedHotel(hotel);
    setHotelGuestName("");
    setHotelCheckIn(new Date().toISOString().split("T")[0]);
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 3);
    setHotelCheckOut(nextWeek.toISOString().split("T")[0]);
    setHotelRoomType("Standard");
    setHotelGuests(1);
    setHotelBookingSuccess(false);
    setHotelModalOpen(true);
  };

  const getRoomMultiplier = (type: string) => type === "Suite" ? 2.5 : type === "Deluxe" ? 1.5 : 1;

  const getHotelNights = () => {
    if (!hotelCheckIn || !hotelCheckOut) return 1;
    const diff = Math.ceil((new Date(hotelCheckOut).getTime() - new Date(hotelCheckIn).getTime()) / 86400000);
    return Math.max(1, diff);
  };

  const getHotelTotalCost = () => {
    if (!selectedHotel) return 0;
    return Math.round(selectedHotel.pricePerNight * getHotelNights() * getRoomMultiplier(hotelRoomType));
  };

  const handleConfirmHotelBooking = async () => {
    if (!selectedHotel || !hotelGuestName.trim()) return;
    const totalCost = getHotelTotalCost();
    const nights = getHotelNights();
    const bookingPayload: BookingRecord = {
      type: "HOTEL",
      title: selectedHotel.name,
      subtitle: `${hotelRoomType} Room · ${nights} night(s) · ${hotelGuests} guest(s) · ${hotelCheckIn} to ${hotelCheckOut}`,
      cost: totalCost,
      bookingDate: new Date().toISOString().split("T")[0],
      status: "CONFIRMED"
    };

    const expPayload = {
      title: `Hotel: ${selectedHotel.name} (${hotelRoomType}, ${nights}n)`,
      amount: totalCost,
      category: "Accommodation" as const,
      date: new Date().toISOString().split("T")[0]
    };

    if (user && user.token) {
      try {
        const res = await fetch("http://localhost:8081/api/bookings", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": `Bearer ${user.token}` },
          body: JSON.stringify(bookingPayload)
        });
        if (res.ok) {
          const savedBooking = await res.json();
          setBookings((prev) => [...prev, savedBooking]);
        }
      } catch (err) { console.error("Failed placing hotel booking", err); }
    } else {
      setBookings((prev) => [...prev, { ...bookingPayload, id: Date.now().toString() }]);
    }
    handleAddExpense(expPayload);
    setHotelBookingSuccess(true);
  };

  // Bus Booking Handler
  const handleConfirmBusBooking = async (seatsList: string[], totalCost: number) => {
    if (!activeBusBooking) return;

    const bookingPayload: BookingRecord = {
      type: "BUS",
      title: `${activeBusBooking.operator} Ticket`,
      subtitle: `Seat(s): ${seatsList.join(", ")} • ${activeBusBooking.from} ➔ ${activeBusBooking.to}`,
      cost: totalCost,
      bookingDate: new Date().toISOString().split("T")[0],
      status: "CONFIRMED"
    };

    const expPayload = {
      title: `Bus: ${activeBusBooking.operator} (${activeBusBooking.from} → ${activeBusBooking.to})`,
      amount: totalCost,
      category: "Transport" as const,
      date: new Date().toISOString().split("T")[0]
    };

    if (user && user.token) {
      try {
        const res = await fetch("http://localhost:8081/api/bookings", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": `Bearer ${user.token}` },
          body: JSON.stringify(bookingPayload)
        });
        if (res.ok) {
          const savedBooking = await res.json();
          setBookings((prev) => [...prev, savedBooking]);
        }
      } catch (err) { console.error("Failed placing bus booking", err); }
    } else {
      setBookings((prev) => [...prev, { ...bookingPayload, id: Date.now().toString() }]);
    }
    handleAddExpense(expPayload);
    alert(`Bus seats reserved! ${activeBusBooking.from} → ${activeBusBooking.to} confirmed.`);
    setActiveSection("dashboard");
    setActiveBusBooking(null);
  };

  // Trigger AI Trip Generation
  const handleGenerateAIItinerary = async () => {
    setAiPlannerLoading(true);
    setAiPlanResult(null);
    try {
      const res = await fetch("http://localhost:8081/api/public/ai/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          startingLocation: aiStartCity,
          preferredDistrict: aiDestId,
          days: aiDays,
          budget: aiBudgetProfile,
          interest: aiInterest
        })
      });
      if (res.ok) {
        const data = await res.json();
        setAiPlanResult(data);
      }
    } catch (err) {
      console.error("Failed generating AI itinerary", err);
    } finally {
      setAiPlannerLoading(false);
    }
  };

  // Multi-language Translation Helper
  const t = translations[lang];

  // Voice search for Quick District Selection
  const startVoiceSearch = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice search not supported on this browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.onresult = (e: any) => {
      const text = e.results[0][0].transcript.toLowerCase();
      setSearch(text);
      // Attempt to auto select matched district
      const matched = districts.find((d) => d.name.toLowerCase().includes(text) || text.includes(d.name.toLowerCase()));
      if (matched) {
        setSelectedDistrictId(matched.id);
        setActiveSection("districts");
      }
    };
    recognition.start();
  };

  // Search filtered districts list
  const searchedDistricts = districts.filter((dist) => {
    const matchesSearch = dist.name.toLowerCase().includes(search.toLowerCase()) || 
                          dist.history.toLowerCase().includes(search.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className={`app-container min-h-screen flex flex-col ${theme === "light" ? "light-theme" : "dark-theme"}`}>
      
      {/* Top Navigation Panel */}
      <header className="glass-panel fixed top-0 w-full z-40 border-b px-6 py-4 flex justify-between items-center no-print">
        <div className="flex items-center gap-2">
          <Compass className="w-8 h-8 text-amber-500 animate-spin-slow" />
          <div>
            <h1 className="text-sm font-black tracking-widest text-slate-100 uppercase">{t.title}</h1>
            <p className="text-[10px] text-slate-400 font-semibold tracking-wider">{t.subtitle}</p>
          </div>
        </div>

        {/* Global Toolbar */}
        <div className="flex items-center gap-4">
          
          {/* Multi-language toggler */}
          <button
            onClick={() => setLang(lang === "en" ? "ta" : "en")}
            className="flex items-center gap-1 bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 text-slate-300 px-2.5 py-1.5 rounded-xl text-[10px] font-bold cursor-pointer"
            title="Toggle Language / மொழி மாற்றவும்"
          >
            <Languages className="w-3.5 h-3.5 text-amber-500" />
            <span>{lang === "en" ? "Tamil" : "English"}</span>
          </button>

          {/* Theme toggler */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 text-slate-300 rounded-xl cursor-pointer"
            title="Toggle Theme"
          >
            {theme === "dark" ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-indigo-500" />}
          </button>

          {/* SOS Hot Button */}
          <button
            onClick={() => setSosOpen(true)}
            className="px-3 py-2 bg-red-600 hover:bg-red-700 border border-red-500 text-slate-950 font-black rounded-xl text-[9px] tracking-wider cursor-pointer shadow-[0_0_15px_rgba(239,68,68,0.4)] transition-all animate-pulse"
          >
            {t.sos}
          </button>

          {/* Login Profile Actions */}
          {user ? (
            <div className="flex items-center gap-3 pl-3 border-l border-slate-800">
              <img src={user.avatar} alt="User avatar" className="w-8 h-8 rounded-full border border-amber-500 object-cover" />
              <div className="hidden sm:block text-left">
                <span className="text-[10px] font-bold text-slate-100 block">{user.username}</span>
                <span className="text-[8px] text-slate-400 capitalize bg-slate-850 px-1 rounded">{user.role}</span>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-slate-800 text-red-400 rounded-xl cursor-pointer"
                title={t.logout}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsAuthOpen(true)}
              className="px-4 py-2 text-xs font-bold rounded-xl gradient-btn"
            >
              {t.login}
            </button>
          )}

        </div>
      </header>

      {/* Main Split Layout Grid */}
      <div className="flex-1 flex pt-20">
        
        {/* Sidebar Nav Drawer */}
        <aside className="w-60 border-r border-slate-850 bg-slate-950/20 py-6 px-4 hidden lg:flex flex-col gap-6 fixed top-20 bottom-0 z-30 no-print">
          
          <nav className="flex flex-col gap-1.5 flex-1">
            {[
              { id: "dashboard", label: t.dashboard, icon: Compass },
              { id: "map", label: t.map, icon: MapIcon },
              { id: "districts", label: t.districts, icon: Building2 },
              { id: "hotels", label: t.hotels, icon: Hotel },
              { id: "bus", label: t.bus, icon: Bus },
              { id: "expenses", label: t.expenses, icon: Wallet },
              { id: "planner", label: t.planner, icon: Sparkles },
              { id: "weather", label: t.weather, icon: Sun },
            ].map((section) => {
              const Icon = section.icon;
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => {
                    setActiveSection(section.id);
                    // Clear selected district if going back to districts list
                    if (section.id === "districts") setSelectedDistrictId("");
                  }}
                  className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-xs font-bold transition-all text-left cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-amber-500/20 to-red-500/10 border-l-4 border-amber-500 text-slate-100"
                      : "text-slate-400 hover:bg-slate-800/40 hover:text-slate-200"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-amber-500" : "text-slate-500"}`} />
                  <span>{section.label}</span>
                </button>
              );
            })}

            {/* Admin link visible only to ADMIN roles */}
            {user && user.role === "ADMIN" && (
              <button
                onClick={() => setActiveSection("admin")}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-xs font-bold transition-all text-left cursor-pointer mt-4 border border-dashed border-red-500/30 ${
                  activeSection === "admin"
                    ? "bg-red-500/10 border-l-4 border-red-500 text-slate-100"
                    : "text-red-400 hover:bg-red-550/5 hover:text-red-300"
                }`}
              >
                <BarChart3 className="w-4 h-4 text-red-500" />
                <span>{t.admin}</span>
              </button>
            )}
          </nav>
        </aside>

        {/* Dynamic Panels Render Area */}
        <main className="flex-1 lg:ml-60 px-6 py-8 pb-20 overflow-y-auto">
          
          {/* SECTION 1: DASHBOARD */}
          {activeSection === "dashboard" && (
            <div className="flex flex-col gap-6 animate-fade-in">
              
              {/* Premium Hero Jumbotron Banner */}
              <div className="relative rounded-3xl p-6 md:p-10 overflow-hidden min-h-80 flex flex-col justify-end bg-slate-900 border border-slate-800 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80"
                  alt="Tamil Nadu Shore Temple"
                  className="absolute inset-0 w-full h-full object-cover opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
                
                <div className="relative z-10 max-w-2xl text-left pb-16">
                  <span className="text-[9px] bg-amber-500 text-slate-950 font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
                    Welcome to Tamil Nadu
                  </span>
                  <h2 className="text-2xl md:text-3xl font-black text-slate-100 mt-3 uppercase tracking-wide">
                    {t.welcome} {user ? user.username : ""}
                  </h2>
                  <p className="text-xs text-slate-350 mt-2 leading-relaxed">
                    Explore all 38 districts of Tamil Nadu. Compile itineraries, book stays & intercity express sleepers, check forecasts, and receive nearby recommendations.
                  </p>
                </div>

                {/* Google Travel style Glass Search Form widget */}
                <div className="absolute bottom-4 left-4 right-4 z-20 bg-slate-950/80 backdrop-blur-md rounded-2xl border border-white/10 p-3 flex flex-col md:flex-row gap-3 items-end">
                  <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-3 text-left w-full">
                    <div>
                      <label className="text-[8px] uppercase tracking-widest text-slate-500 font-bold block mb-1">Starting point</label>
                      <select id="hero-start" className="w-full px-3 py-1.5 text-[11px] rounded-lg glass-input text-slate-300">
                        <option value="Chennai">Chennai Hub</option>
                        <option value="Coimbatore">Coimbatore Hub</option>
                        <option value="Madurai">Madurai Hub</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[8px] uppercase tracking-widest text-slate-500 font-bold block mb-1">Where to?</label>
                      <select id="hero-end" className="w-full px-3 py-1.5 text-[11px] rounded-lg glass-input text-slate-300">
                        {districts.map(d => (
                          <option key={d.id} value={d.id}>{d.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-[8px] uppercase tracking-widest text-slate-500 font-bold block mb-1">Date</label>
                      <input type="date" id="hero-date" defaultValue="2026-07-20" className="w-full px-3 py-1.5 text-[11px] rounded-lg glass-input text-slate-300" />
                    </div>
                    <div>
                      <label className="text-[8px] uppercase tracking-widest text-slate-500 font-bold block mb-1">Budget</label>
                      <select id="hero-budget" className="w-full px-3 py-1.5 text-[11px] rounded-lg glass-input text-slate-300">
                        <option value="₹10,000–₹20,000">₹10,000 - ₹20,000</option>
                        <option value="Under ₹5,000">Under ₹5,000</option>
                        <option value="₹20,000+">₹20,000+</option>
                      </select>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      const end = (document.getElementById("hero-end") as HTMLSelectElement)?.value || "ooty";
                      setSelectedDistrictId(end);
                      setActiveSection("planner");
                    }}
                    className="w-full md:w-auto px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs rounded-xl tracking-wider uppercase cursor-pointer"
                  >
                    Find Trip
                  </button>
                </div>
              </div>

              {/* Voice search bar widget */}
              <div className="card glass-card p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Volume2 onClick={startVoiceSearch} className="w-5 h-5 text-amber-500 animate-pulse cursor-pointer" />
                  <span className="text-xs text-slate-300 font-bold">Quick Voice Finder: Speak district name to open details</span>
                </div>
                <button onClick={startVoiceSearch} className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] rounded-xl font-bold border border-slate-700/60 cursor-pointer">
                  Activate Voice
                </button>
              </div>

              {/* Premium Statistics Counter Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                {[
                  { title: "Trips Scheduled", count: "12,450+", icon: "🚀", color: "border-amber-500" },
                  { title: "Sightseeing Sights", count: "350+", icon: "🏞️", color: "border-indigo-500" },
                  { title: "Stays Listed", count: "120+", icon: "🏨", color: "border-emerald-500" },
                  { title: "Active Travelers", count: "25,000+", icon: "👥", color: "border-purple-500" }
                ].map((stat, idx) => (
                  <div key={idx} className={`card glass-card p-4 text-left border-l-4 ${stat.color} flex justify-between items-center`}>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">{stat.title}</span>
                      <strong className="text-base font-black text-slate-200 block mt-1">{stat.count}</strong>
                    </div>
                    <span className="text-xl">{stat.icon}</span>
                  </div>
                ))}
              </div>

              {/* Enhanced Dashboard Components */}
              <DashboardOverview
                user={user}
                districts={districts}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                setSelectedDistrictId={setSelectedDistrictId}
                setActiveSection={setActiveSection}
                bookings={bookings}
                expenses={expenses}
                budgetLimit={budgetLimit}
                setBudgetLimit={setBudgetLimit}
                recentlyViewed={recentlyViewed}
                recentSearches={recentSearches}
                clearRecentSearches={clearRecentSearches}
                removeRecentSearch={removeRecentSearch}
                visitedDistricts={visitedDistricts}
                toggleVisitedDistrict={toggleVisitedDistrict}
                lang={lang}
              />

              {/* District Cards search input grid */}
              <div className="flex flex-col gap-4 mt-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-base font-extrabold text-slate-200">Top Destinations</h3>
                  <button onClick={() => setActiveSection("districts")} className="text-xs text-amber-500 hover:underline cursor-pointer">
                    View all 38 districts
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {districts.slice(0, 6).map((dist) => (
                    <div
                      key={dist.id}
                      onClick={() => { setSelectedDistrictId(dist.id); setActiveSection("districts"); }}
                      className="card glass-card overflow-hidden group cursor-pointer flex flex-col h-72 border border-slate-850"
                    >
                      <div className="relative h-44 overflow-hidden">
                        <img
                          src={dist.heroImage}
                          alt={dist.name}
                          className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                        />
                        <button
                          onClick={(e) => toggleFavorite(dist.id, e)}
                          className="absolute top-3 right-3 p-1.5 bg-slate-900/80 rounded-xl hover:scale-110 transition-all border border-slate-800"
                        >
                          <Heart className={`w-4 h-4 ${favorites.includes(dist.id) ? "text-red-500 fill-current" : "text-slate-400"}`} />
                        </button>
                      </div>
                      <div className="p-4 flex flex-col justify-between flex-1 text-left">
                        <div>
                          <h4 className="text-sm font-black text-slate-100">{dist.name}</h4>
                          <p className="text-[10px] text-slate-400 mt-1.5 line-clamp-2">{dist.history}</p>
                        </div>
                        <div className="flex justify-between items-center text-[9px] text-amber-500/90 font-semibold mt-2">
                          <span>Best: {dist.bestTime}</span>
                          <span className="flex items-center gap-1">Explore <ChevronRight className="w-3.5 h-3.5" /></span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* SECTION 2: MAP */}
          {activeSection === "map" && (
            <div className="animate-fade-in w-full">
              <InteractiveMap
                districts={districts}
                onSelectDistrict={(id) => {
                  setSelectedDistrictId(id);
                  setActiveSection("districts");
                }}
                lang={lang}
              />
            </div>
          )}

          {/* SECTION 3: EXPLORE DISTRICTS */}
          {activeSection === "districts" && (
            <div className="animate-fade-in flex flex-col gap-6">
              
              {!selectedDistrictId ? (
                // 38 Districts Listing
                <>
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-slate-200">Explore Tamil Nadu</h2>
                      <p className="text-xs text-slate-400 mt-1">Select from any of the 38 districts to view attractions, hotels, food, and culture.</p>
                    </div>

                    <input
                      type="text"
                      placeholder={t.searchPlaceholder}
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && search.trim() !== "") {
                          setRecentSearches((prev) => {
                            const term = search.trim();
                            const filtered = prev.filter((t) => t.toLowerCase() !== term.toLowerCase());
                            const updated = [term, ...filtered].slice(0, 8);
                            localStorage.setItem("exploretn_recent_searches", JSON.stringify(updated));
                            return updated;
                          });
                        }
                      }}
                      className="w-full md:w-72 px-3 py-2 text-xs rounded-xl glass-input focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {searchedDistricts.length === 0 ? (
                      <p className="text-xs text-slate-500 py-10 col-span-full text-center">No matching districts found.</p>
                    ) : (
                      searchedDistricts.map((dist) => (
                        <div
                          key={dist.id}
                          onClick={() => setSelectedDistrictId(dist.id)}
                          className="card glass-card overflow-hidden group cursor-pointer border border-slate-850 flex flex-col h-64 text-left"
                        >
                          <div className="relative h-36">
                            <img src={dist.heroImage} alt={dist.name} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" />
                            <button
                              onClick={(e) => toggleFavorite(dist.id, e)}
                              className="absolute top-3 right-3 p-1.5 bg-slate-900/80 rounded-xl hover:scale-110 transition-all border border-slate-800"
                            >
                              <Heart className={`w-3.5 h-3.5 ${favorites.includes(dist.id) ? "text-red-500 fill-current" : "text-slate-400"}`} />
                            </button>
                          </div>
                          <div className="p-4 flex flex-col justify-between flex-1">
                            <div>
                              <h4 className="text-xs font-bold text-slate-100">{dist.name}</h4>
                              <p className="text-[9px] text-slate-400 mt-1 line-clamp-2">{dist.history}</p>
                            </div>
                            <span className="text-[9px] text-amber-500 mt-2 font-semibold flex items-center justify-between">
                              <span>Best Time: {dist.bestTime}</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </>
              ) : districtDetails ? (
                // District Detailed View
                <DistrictDetail
                  districtDetails={districtDetails}
                  hotels={hotels}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                  setSelectedDistrictId={setSelectedDistrictId}
                  setActiveSection={setActiveSection}
                  handleAddExpense={handleAddExpense}
                  handleBookHotel={handleBookHotel}
                  busFrom={busFrom}
                  setBusFrom={setBusFrom}
                  setActiveBusBooking={setActiveBusBooking}
                  setBusTo={setBusTo}
                  lang={lang}
                />
              ) : null}

            </div>
          )}

          {/* SECTION 4: HOTEL BOOKING */}
          {activeSection === "hotels" && (
            <HotelBooking
              hotels={hotels}
              districts={districts}
              handleBookHotel={handleBookHotel}
              hotelSearchCity={hotelSearchCity}
              handleHotelFilter={handleHotelFilter}
              hotelSearchQuery={hotelSearchQuery}
              setHotelSearchQuery={setHotelSearchQuery}
              lang={lang}
            />
          )}

          {/* SECTION 5: BUS BOOKING */}
          {activeSection === "bus" && (
            <div className="animate-fade-in flex flex-col gap-6 text-left">
              <div className="border-b border-slate-800 pb-4">
                <h2 className="text-xl font-bold text-slate-200">{t.bus}</h2>
                <p className="text-xs text-slate-400 mt-1">Secure express sleeper seats across Tamil Nadu cities.</p>
              </div>

              {/* Route Form Search */}
              <div className="card glass-card p-4 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div>
                  <label className="text-[10px] uppercase tracking-widest block mb-1" style={{ color: "var(--text-muted)" }}>From</label>
                  <select value={busFrom} onChange={(e) => setBusFrom(e.target.value)} className="w-full px-3 py-1.5 text-xs rounded-xl glass-input">
                    {[
                      "Chennai","Madurai","Coimbatore","Tiruchirappalli","Ooty","Kodaikanal",
                      "Kanyakumari","Rameshwaram","Thanjavur","Vellore","Salem","Erode",
                      "Tiruppur","Dindigul","Tirunelveli","Thoothukudi","Virudhunagar",
                      "Sivagangai","Theni","Namakkal","Karur","Perambalur","Ariyalur",
                      "Cuddalore","Villupuram","Nagapattinam","Tiruvarur","Mayiladuthurai",
                      "Pudukkottai","Ramanathapuram","Tenkasi","Krishnagiri","Dharmapuri",
                      "Tiruvannamalai","Kallakurichi","Ranipet","Tirupathur","Chengalpattu","Tiruvallur"
                    ].map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest block mb-1" style={{ color: "var(--text-muted)" }}>To</label>
                  <select value={busTo} onChange={(e) => setBusTo(e.target.value)} className="w-full px-3 py-1.5 text-xs rounded-xl glass-input">
                    {[
                      "Kanyakumari","Madurai","Chennai","Ooty","Coimbatore","Tiruchirappalli",
                      "Rameshwaram","Thanjavur","Vellore","Salem","Erode","Tiruppur",
                      "Kodaikanal","Dindigul","Tirunelveli","Thoothukudi","Virudhunagar",
                      "Sivagangai","Theni","Namakkal","Karur","Perambalur","Ariyalur",
                      "Cuddalore","Villupuram","Nagapattinam","Tiruvarur","Mayiladuthurai",
                      "Pudukkottai","Tenkasi","Krishnagiri","Dharmapuri",
                      "Tiruvannamalai","Kallakurichi","Ranipet","Tirupathur","Chengalpattu","Tiruvallur"
                    ].filter(city => city !== busFrom).map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest block mb-1" style={{ color: "var(--text-muted)" }}>Travel Date</label>
                  <input type="date" value={busDate} onChange={(e) => setBusDate(e.target.value)} className="w-full px-3 py-1.5 text-xs rounded-xl glass-input" />
                </div>
                <button onClick={triggerBusSearch} className="py-2 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-xs rounded-xl transition-all cursor-pointer">
                  Search Buses
                </button>
              </div>

              {/* Results */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* List Panel */}
                <div className="lg:col-span-2 space-y-3.5">
                  {busResults.length === 0 ? (
                    <p className="text-xs text-slate-500 py-10 text-center">Search routes to display available express coaches.</p>
                  ) : (
                    busResults.map((b) => (
                      <div
                        key={b.id}
                        onClick={() => setActiveBusBooking(b)}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex justify-between items-center ${
                          activeBusBooking?.id === b.id
                            ? "bg-slate-900 border-amber-500 shadow-xl"
                            : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                        }`}
                      >
                        <div>
                          <h4 className="text-xs font-bold text-slate-100">{b.operator}</h4>
                          <span className="text-[9px] text-slate-400">{b.type} • {b.duration}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-bold text-emerald-400 block">₹{b.price}</span>
                          <span className="text-[9px] text-slate-500">Select Seats &rarr;</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Seating Layout Render Drawer */}
                {activeBusBooking && (
                  <BusSeating
                    busId={activeBusBooking.id}
                    operator={activeBusBooking.operator}
                    type={activeBusBooking.type}
                    basePrice={activeBusBooking.price}
                    fromCity={activeBusBooking.from}
                    toCity={activeBusBooking.to}
                    date={busDate}
                    departureTime={activeBusBooking.departureTime}
                    arrivalTime={activeBusBooking.arrivalTime}
                    onConfirmBooking={handleConfirmBusBooking}
                  />
                )}
              </div>
            </div>
          )}

          {/* SECTION 6: EXPENSE TRACKER */}
          {activeSection === "expenses" && (
            <div className="animate-fade-in">
              <ExpenseTracker
                initialExpenses={expenses}
                budgetLimit={budgetLimit}
                onAddExpense={handleAddExpense}
                onDeleteExpense={handleDeleteExpense}
                onUpdateBudget={(lim) => setBudgetLimit(lim)}
              />
            </div>
          )}

          {/* SECTION 7: AI PLANNER */}
          {activeSection === "planner" && (
            <AIPlanner
              districts={districts}
              onSelectDistrict={(id) => {
                setSelectedDistrictId(id);
                setActiveSection("districts");
              }}
              lang={lang}
            />
          )}

          {/* SECTION 8: WEATHER FORECAST */}
          {activeSection === "weather" && (
            <div className="animate-fade-in">
              <WeatherWidget />
            </div>
          )}

          {/* SECTION 9: ADMIN PANEL */}
          {activeSection === "admin" && (
            <div className="animate-fade-in flex flex-col gap-6">
              <AdminDashboard
                districts={districts}
                onSelectDistrict={(id) => {
                  setSelectedDistrictId(id);
                  setActiveSection("districts");
                }}
                onNavigateToTab={(tab) => setActiveSection(tab)}
                bookings={bookings}
                onLogout={handleLogout}
                userToken={user?.token}
              />
            </div>
          )}

          {/* Professional Footer */}
          <footer className="mt-16 pt-10 pb-6 border-t" style={{ borderColor: "var(--border-glass)" }}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left text-xs mb-8">
              <div className="space-y-3">
                <span className="text-sm font-black text-slate-100 flex items-center gap-1.5 uppercase tracking-wide">
                  🚀 TN Travel Guide
                </span>
                <p className="text-slate-400 leading-relaxed">
                  Your all-in-one smart travel companion for discovering the heritage, hill stations, and coastal corridors of Tamil Nadu.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-200 mb-3 uppercase tracking-wider">Quick Links</h4>
                <ul className="space-y-2 text-slate-400">
                  <li><button onClick={() => setActiveSection("dashboard")} className="hover:text-amber-500 cursor-pointer">Travel Dashboard</button></li>
                  <li><button onClick={() => setActiveSection("map")} className="hover:text-amber-500 cursor-pointer">Interactive Maps</button></li>
                  <li><button onClick={() => setActiveSection("planner")} className="hover:text-amber-500 cursor-pointer">AI Itinerary Planner</button></li>
                  <li><button onClick={() => setActiveSection("hotels")} className="hover:text-amber-500 cursor-pointer">Hotel Bookings</button></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-slate-200 mb-3 uppercase tracking-wider">Travel Support</h4>
                <ul className="space-y-2 text-slate-400">
                  <li><button onClick={() => setSosOpen(true)} className="text-red-400 hover:underline cursor-pointer">SOS Emergency Helpline</button></li>
                  <li><button onClick={() => setActiveSection("weather")} className="hover:text-amber-500 cursor-pointer">Regional Weather Forecast</button></li>
                  <li><button onClick={() => setActiveSection("expenses")} className="hover:text-amber-500 cursor-pointer">Log Travel Expenses</button></li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-slate-200 uppercase tracking-wider">Stay Updated</h4>
                <p className="text-slate-400">Subscribe for custom deals and upcoming festival updates.</p>
                <div className="flex gap-2">
                  <input type="email" placeholder="Enter email..." className="px-3 py-1.5 rounded-xl glass-input w-full" />
                  <button onClick={() => alert("Subscribed successfully!")} className="px-3 py-1.5 bg-amber-500 text-slate-950 font-bold rounded-xl cursor-pointer">
                    Join
                  </button>
                </div>
              </div>
            </div>

            <div className="border-t pt-6 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-500" style={{ borderColor: "var(--border-glass)" }}>
              <span>© 2026 Tamil Nadu Tourism Guide. All rights reserved.</span>
              <div className="flex gap-4 mt-3 sm:mt-0">
                <a href="#terms" className="hover:underline">Terms of Service</a>
                <a href="#privacy" className="hover:underline">Privacy Policy</a>
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="text-amber-500 font-bold hover:underline cursor-pointer"
                >
                  Back to Top &uarr;
                </button>
              </div>
            </div>
          </footer>

        </main>
      </div>

      {/* ══════════ HOTEL BOOKING MODAL ══════════ */}
      {hotelModalOpen && selectedHotel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay animate-fade-in no-print"
          style={{ background: "var(--modal-overlay)" }}
          onClick={(e) => { if (e.target === e.currentTarget) setHotelModalOpen(false); }}>
          <div className="w-full max-w-lg rounded-3xl p-6 relative modal-content animate-slide-in"
            style={{ background: "var(--modal-bg)", border: "1px solid var(--border-glass)", maxHeight: "90vh", overflowY: "auto" }}>
            <button onClick={() => setHotelModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-xl cursor-pointer hover:bg-slate-800/40 transition-all"
              style={{ color: "var(--text-muted)" }}>
              <X className="w-4 h-4" />
            </button>

            {hotelBookingSuccess ? (
              <div className="text-center py-8">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-lg font-black text-emerald-400 mb-2">Booking Confirmed!</h3>
                <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>
                  Your {hotelRoomType} room at <strong style={{ color: "var(--text-heading)" }}>{selectedHotel.name}</strong> is reserved.
                </p>
                <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>
                  {hotelCheckIn} → {hotelCheckOut} • {getHotelNights()} night(s)
                </p>
                <p className="text-lg font-black text-amber-500 mb-6">Total: ₹{getHotelTotalCost().toLocaleString()}</p>
                <p className="text-[10px] mb-5" style={{ color: "var(--text-muted)" }}>
                  ✅ Added to your Expense Tracker automatically.
                </p>
                <div className="flex gap-3 justify-center">
                  <button onClick={() => { setHotelModalOpen(false); setActiveSection("expenses"); }}
                    className="px-4 py-2 text-xs font-bold rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-900 cursor-pointer">
                    View Expenses
                  </button>
                  <button onClick={() => setHotelModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold rounded-xl cursor-pointer"
                    style={{ background: "var(--badge-bg)", color: "var(--text-muted)", border: "1px solid var(--border-glass)" }}>
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Hotel Preview */}
                <div className="flex gap-3 mb-5">
                  <img src={selectedHotel.image} alt={selectedHotel.name}
                    className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />
                  <div>
                    <h3 className="text-sm font-black" style={{ color: "var(--text-heading)" }}>{selectedHotel.name}</h3>
                    <p className="text-[10px] mt-0.5 mb-1" style={{ color: "var(--text-muted)" }}>
                      {selectedHotel.districtId.charAt(0).toUpperCase() + selectedHotel.districtId.slice(1)}
                    </p>
                    {/* Stars */}
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: Math.floor(selectedHotel.rating) }).map((_, i) => (
                        <span key={i} className="text-amber-500 text-xs">★</span>
                      ))}
                      {selectedHotel.rating % 1 >= 0.5 && <span className="text-amber-500 text-xs">½</span>}
                      <span className="text-[9px] ml-1" style={{ color: "var(--text-muted)" }}>{selectedHotel.rating}/5</span>
                    </div>
                    <p className="text-xs font-bold text-emerald-400 mt-1">
                      ₹{selectedHotel.pricePerNight}/night (Standard)
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {/* Guest Name */}
                  <div>
                    <label className="text-[10px] uppercase tracking-widest block mb-1" style={{ color: "var(--text-muted)" }}>Guest Name *</label>
                    <input
                      type="text"
                      value={hotelGuestName}
                      onChange={(e) => setHotelGuestName(e.target.value)}
                      placeholder="Enter full name"
                      className="w-full px-3 py-2 text-xs rounded-xl glass-input focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  {/* Check-in / Check-out */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest block mb-1" style={{ color: "var(--text-muted)" }}>Check-in</label>
                      <input type="date" value={hotelCheckIn}
                        onChange={(e) => setHotelCheckIn(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-xl glass-input focus:ring-1 focus:ring-amber-500" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest block mb-1" style={{ color: "var(--text-muted)" }}>Check-out</label>
                      <input type="date" value={hotelCheckOut}
                        onChange={(e) => setHotelCheckOut(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-xl glass-input focus:ring-1 focus:ring-amber-500" />
                    </div>
                  </div>

                  {/* Room Type */}
                  <div>
                    <label className="text-[10px] uppercase tracking-widest block mb-2" style={{ color: "var(--text-muted)" }}>Room Type</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(["Standard", "Deluxe", "Suite"] as const).map((rt) => (
                        <button key={rt}
                          onClick={() => setHotelRoomType(rt)}
                          className={`p-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                            hotelRoomType === rt ? "bg-amber-500 text-slate-900 border-amber-500" : ""
                          }`}
                          style={hotelRoomType !== rt ? { background: "var(--badge-bg)", border: "1px solid var(--border-glass)", color: "var(--text-muted)" } : {}}>
                          <div className="font-bold">{rt}</div>
                          <div className="text-[9px] mt-0.5">
                            {rt === "Standard" ? "1×" : rt === "Deluxe" ? "1.5×" : "2.5×"} price
                          </div>
                          <div className="text-[9px]">
                            ₹{Math.round(selectedHotel.pricePerNight * getRoomMultiplier(rt))}/night
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Number of guests */}
                  <div>
                    <label className="text-[10px] uppercase tracking-widest block mb-1" style={{ color: "var(--text-muted)" }}>Number of Guests</label>
                    <select value={hotelGuests} onChange={(e) => setHotelGuests(Number(e.target.value))}
                      className="w-full px-3 py-2 text-xs rounded-xl glass-input focus:ring-1 focus:ring-amber-500">
                      {[1,2,3,4].map(n => <option key={n} value={n}>{n} Guest{n > 1 ? "s" : ""}</option>)}
                    </select>
                  </div>

                  {/* Amenities */}
                  <div className="flex flex-wrap gap-1.5">
                    {selectedHotel.amenities.split(",").map((am, idx) => (
                      <span key={idx} className="text-[9px] px-2 py-0.5 rounded"
                        style={{ background: "var(--badge-bg)", color: "var(--text-muted)", border: "1px solid var(--border-glass)" }}>
                        {am.trim()}
                      </span>
                    ))}
                  </div>

                  {/* Total Cost Preview */}
                  <div className="p-3 rounded-xl" style={{ background: "var(--card-inner)", border: "1px solid var(--border-glass)" }}>
                    <div className="flex justify-between text-xs mb-1">
                      <span style={{ color: "var(--text-muted)" }}>₹{Math.round(selectedHotel.pricePerNight * getRoomMultiplier(hotelRoomType))} × {getHotelNights()} night(s)</span>
                      <span style={{ color: "var(--text-muted)" }}>{hotelRoomType} Room</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-semibold" style={{ color: "var(--text-heading)" }}>Total Amount</span>
                      <span className="text-lg font-black text-amber-500">₹{getHotelTotalCost().toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Book Button */}
                  <button
                    onClick={handleConfirmHotelBooking}
                    disabled={!hotelGuestName.trim()}
                    className={`w-full py-3 text-sm font-black rounded-xl transition-all cursor-pointer ${
                      hotelGuestName.trim() ? "bg-amber-500 hover:bg-amber-600 text-slate-900 shadow-lg" : ""
                    }`}
                    style={!hotelGuestName.trim() ? { background: "var(--badge-bg)", color: "var(--text-muted)" } : {}}>
                    {hotelGuestName.trim() ? `Confirm Booking — ₹${getHotelTotalCost().toLocaleString()}` : "Enter guest name to proceed"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Floating Chatbot widget */}
      <AIChatbot />

      {/* Auth Dialog Overlay */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={handleAuthSuccess}
      />

      {/* SOS Alert Slide Modal */}
      {sosOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in no-print">
          <div className="w-full max-w-sm rounded-3xl bg-red-950/90 border-2 border-red-500 p-6 relative text-left">
            <button onClick={() => setSosOpen(false)} className="absolute top-4 right-4 text-red-300 hover:text-white p-1 hover:bg-red-900/60 rounded-lg cursor-pointer">
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-4 text-red-500">
              <AlertTriangle className="w-6 h-6 animate-pulse" />
              <h3 className="text-lg font-black tracking-wider text-slate-100">SOS EMERGENCY PANEL</h3>
            </div>

            <p className="text-xs text-red-200 leading-relaxed mb-6">
              You are accessing the emergency platform. Directly dial any of these numbers for instant security dispatch, women's defense, or ambulance response.
            </p>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-red-900/40 border border-red-500/30 flex justify-between items-center text-red-100">
                <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-red-400" /> State Tourism Board:</span>
                <strong>+91-44-25380583</strong>
              </div>
              <div className="p-3 rounded-xl bg-red-900/40 border border-red-500/30 flex justify-between items-center text-red-100">
                <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-red-400" /> Police Desk:</span>
                <strong>100</strong>
              </div>
              <div className="p-3 rounded-xl bg-red-900/40 border border-red-500/30 flex justify-between items-center text-red-100">
                <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-red-400" /> Medical Ambulance:</span>
                <strong>108</strong>
              </div>
              <div className="p-3 rounded-xl bg-red-900/40 border border-red-500/30 flex justify-between items-center text-red-100">
                <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-red-400" /> Woman Protection Desk:</span>
                <strong>1091</strong>
              </div>
            </div>

            <button
              onClick={() => setSosOpen(false)}
              className="w-full py-2 bg-red-600 hover:bg-red-700 text-slate-950 font-black rounded-xl text-xs mt-6 cursor-pointer shadow-lg"
            >
              Acknowledge & Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
