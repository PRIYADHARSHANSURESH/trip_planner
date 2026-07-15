import React, { useState, useEffect } from "react";
import {
  Compass,
  Heart,
  Wallet,
  Sun,
  Hotel,
  Bus,
  Calendar,
  Sparkles,
  Flame,
  Award,
  Search,
  Check,
  CheckSquare,
  Square,
  CloudSun,
  Navigation,
  Trash2,
  ChevronRight,
  PartyPopper,
  MapPin,
  TrendingUp,
  X
} from "lucide-react";

interface District {
  id: string;
  name: string;
  heroImage: string;
  history: string;
  bestTime: string;
}

interface BookingRecord {
  type: string;
  title: string;
  subtitle: string;
  cost: number;
  bookingDate: string;
  status: string;
}

interface ExpenseRecord {
  amount: number;
}

interface DashboardOverviewProps {
  user: any;
  districts: District[];
  favorites: string[];
  toggleFavorite: (id: string, e?: React.MouseEvent) => void;
  setSelectedDistrictId: (id: string) => void;
  setActiveSection: (section: string) => void;
  bookings: BookingRecord[];
  expenses: ExpenseRecord[];
  budgetLimit: number;
  setBudgetLimit: (limit: number) => void;
  recentlyViewed: string[];
  recentSearches: string[];
  clearRecentSearches: () => void;
  removeRecentSearch: (search: string) => void;
  visitedDistricts: string[];
  toggleVisitedDistrict: (id: string) => void;
  lang: "en" | "ta";
}

export default function DashboardOverview({
  user,
  districts,
  favorites,
  toggleFavorite,
  setSelectedDistrictId,
  setActiveSection,
  bookings,
  expenses,
  budgetLimit,
  setBudgetLimit,
  recentlyViewed,
  recentSearches,
  clearRecentSearches,
  removeRecentSearch,
  visitedDistricts,
  toggleVisitedDistrict,
  lang,
}: DashboardOverviewProps) {
  // Travel Progress Tracker state
  const [currentDay, setCurrentDay] = useState<number>(1);
  const totalDays = 5;
  const [tasks, setTasks] = useState<{ id: number; text: string; completed: boolean }[]>([
    { id: 1, text: "Visit local heritage viewpoints & photo spot", completed: true },
    { id: 2, text: "Try local cuisine (Bun Parotta / Filter Coffee)", completed: true },
    { id: 3, text: "Explore local handloom or craft market bazaar", completed: false },
    { id: 4, text: "Evening sunset view at mountain peak / shoreline", completed: false },
    { id: 5, text: "Attend evening cultural music or dance show", completed: false },
  ]);

  // Streak state
  const [streakCount, setStreakCount] = useState<number>(7);
  const [claimedToday, setClaimedToday] = useState<boolean>(false);

  // Visited districts dropdown toggle
  const [showVisitedConfig, setShowVisitedConfig] = useState(false);

  // Calculate progress percent
  const completedTasksCount = tasks.filter((t) => t.completed).length;
  const progressPercent = Math.round((completedTasksCount / tasks.length) * 100);

  const handleToggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleClaimStreak = () => {
    if (!claimedToday) {
      setStreakCount((prev) => prev + 1);
      setClaimedToday(true);
    }
  };

  // Translations
  const t = {
    en: {
      trackerTitle: "Active Trip Tracker",
      day: "Day",
      completed: "Completed",
      aiRecTitle: "Smart AI Travel Tips",
      festivalTitle: "Tamil Nadu Festivals",
      recentSearchesTitle: "Recent Searches",
      favPlacesTitle: "Favourite Places",
      statsTitle: "Travel Statistics",
      visitedDists: "Visited Districts",
      totalKM: "Estimated Distance",
      totalTrips: "Total Voyages",
      streakTitle: "Travel Streak",
      badgesTitle: "Traveler Badges",
      claimStreak: "Check In Today",
      claimed: "Checked In!",
      streakSub: "Keep the momentum going!",
      badgesSub: "Unlock medals by exploring districts",
      clearAll: "Clear All",
      noRecents: "No recent searches.",
      noFavs: "Your favorite places will appear here.",
      manageVisited: "Manage Visited Districts",
      hide: "Hide Details",
      showAll: "Show All 38 Districts",
    },
    ta: {
      trackerTitle: "பயண முன்னேற்ற கண்காணிப்பு",
      day: "நாள்",
      completed: "நிறைவடைந்தது",
      aiRecTitle: "Smart AI பரிந்துரைகள்",
      festivalTitle: "தமிழ்நாடு திருவிழாக்கள்",
      recentSearchesTitle: "சமீபத்திய தேடல்கள்",
      favPlacesTitle: "விருப்பமான இடங்கள்",
      statsTitle: "பயண புள்ளிவிவரங்கள்",
      visitedDists: "சென்ற மாவட்டங்கள்",
      totalKM: "மொத்த தூரம்",
      totalTrips: "மொத்த பயணங்கள்",
      streakTitle: "பயண தொடர்ச்சி",
      badgesTitle: "பயண விருதுகள்",
      claimStreak: "இன்றைய வருகை",
      claimed: "பதிவு செய்யப்பட்டது!",
      streakSub: "தொடர்ந்து பயணங்களை தொடருங்கள்!",
      badgesSub: "மாவட்டங்களை ஆராய்ந்து பதக்கங்களை வெல்லுங்கள்",
      clearAll: "அனைத்தும் அழி",
      noRecents: "தேடல்கள் ஏதுமில்லை.",
      noFavs: "விருப்பமான இடங்கள் இங்கு தோன்றும்.",
      manageVisited: "சென்ற மாவட்டங்களை நிர்வகி",
      hide: "விவரங்களை மறை",
      showAll: "அனைத்து 38 மாவட்டங்கள்",
    }
  }[lang];

  // AI Weather recommendations
  // Pre-selected mock weather message requested specifically by user
  const aiRecommendationMessage = "Inniku weather cool iruku, Yercaud visit pannunga";
  const aiRecommendationMessageTa = "இன்னைக்கு வெதர் கூல் இருக்கு, ஏற்காடு விசிட் பண்ணுங்க";

  // Calculate dynamic stats
  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
  const remainingBudget = Math.max(0, budgetLimit - totalSpent);
  
  const estimatedKM = visitedDistricts.length * 165;
  const totalTrips = bookings.length + visitedDistricts.length;

  // Gamified Badges logic
  const badgesList = [
    {
      id: "temple_run",
      name: "Temple Run Explorer 🛕",
      description: "Visited heritage centres like Madurai, Thanjavur or Kanchipuram",
      unlocked: visitedDistricts.includes("madurai") || visitedDistricts.includes("thanjavur") || visitedDistricts.includes("kanchipuram")
    },
    {
      id: "misty_heights",
      name: "Misty Heights Challenger 🏔️",
      description: "Visited mountain escapes like Nilgiris (Ooty), Dindigul (Kodaikanal) or Salem (Yercaud)",
      unlocked: visitedDistricts.includes("ooty") || visitedDistricts.includes("kodaikanal") || visitedDistricts.includes("salem") || visitedDistricts.includes("nilgiris")
    },
    {
      id: "coastal_cruiser",
      name: "Coastal Voyager 🌊",
      description: "Visited seaside destinations like Kanyakumari, Ramanathapuram (Rameswaram) or Chennai",
      unlocked: visitedDistricts.includes("kanyakumari") || visitedDistricts.includes("rameshwaram") || visitedDistricts.includes("chennai") || visitedDistricts.includes("ramanathapuram")
    },
    {
      id: "budget_master",
      name: "Budget Master 💰",
      description: "Spent less than 50% of the allocated budget limit",
      unlocked: totalSpent > 0 && (totalSpent <= budgetLimit * 0.5)
    },
    {
      id: "active_booker",
      name: "Active Voyager 🎟️",
      description: "Has 2 or more active hotel or bus bookings reserved",
      unlocked: bookings.length >= 2
    }
  ];

  // Upcoming festivals with dates and countdown alerts
  const festivalAlerts = [
    {
      name: "Pongal Harvest Festival 🌾",
      date: "January 14 - January 17",
      status: "Annual celebration with traditional sports like Jallikattu.",
      badgeColor: "from-amber-500 to-orange-500",
      textColor: "text-amber-400"
    },
    {
      name: "Madurai Chithirai Festival 🛕",
      date: "April - May",
      status: "Grand celestial wedding celebration of Goddess Meenakshi.",
      badgeColor: "from-purple-600 to-pink-600",
      textColor: "text-purple-400"
    },
    {
      name: "Karthigai Deepam 🪔",
      date: "November - December",
      status: "Giant beacon lit on Tiruvannamalai hill summit.",
      badgeColor: "from-red-500 to-amber-500",
      textColor: "text-red-400"
    },
    {
      name: "Natyanjali Dance Festival 🩰",
      date: "February - March",
      status: "Classic tribute to Lord Shiva at Chidambaram Nataraja Temple.",
      badgeColor: "from-blue-600 to-teal-500",
      textColor: "text-teal-400"
    }
  ];

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in">
      {/* Dynamic Upper Grid: Tracker & AI Recommendation & Streak */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Travel Progress Tracker */}
        <div className="card glass-card p-5 flex flex-col justify-between border-l-4 border-amber-500 hover:shadow-amber-500/5 transition-all">
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-black uppercase text-amber-500 tracking-wider flex items-center gap-1.5 font-display">
                <TrendingUp className="w-3.5 h-3.5 text-amber-500" /> {t.trackerTitle}
              </span>
              <span className="text-[10px] bg-amber-500/10 text-amber-400 px-2.5 py-0.5 rounded-full font-bold">
                {t.day} {currentDay}/{totalDays}
              </span>
            </div>
            
            <div className="flex items-end justify-between mb-2">
              <h3 className="text-sm font-extrabold text-slate-200">Itinerary Progress</h3>
              <span className="text-xs font-bold text-slate-400">{progressPercent}% {t.completed}</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-slate-900/60 border border-slate-800 rounded-full overflow-hidden mb-4">
              <div
                style={{ width: `${progressPercent}%` }}
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-500"
              ></div>
            </div>

            {/* Checkboxes List */}
            <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => handleToggleTask(task.id)}
                  className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-900/40 hover:bg-slate-900 border border-slate-850/60 cursor-pointer transition-all text-left"
                >
                  <button className="text-amber-500 mt-0.5 flex-shrink-0">
                    {task.completed ? (
                      <CheckSquare className="w-4 h-4 fill-amber-500/10 text-amber-550" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-500" />
                    )}
                  </button>
                  <span className={`text-[11px] font-medium leading-normal ${task.completed ? "text-slate-550 line-through" : "text-slate-350"}`}>
                    {task.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2 mt-4 pt-3 border-t border-slate-850/70">
            <button
              onClick={() => setCurrentDay((prev) => Math.max(1, prev - 1))}
              disabled={currentDay === 1}
              className="flex-1 py-1.5 text-[10px] font-bold bg-slate-850 hover:bg-slate-800 disabled:opacity-40 text-slate-300 border border-slate-750/40 rounded-lg cursor-pointer"
            >
              &larr; Prev Day
            </button>
            <button
              onClick={() => setCurrentDay((prev) => Math.min(totalDays, prev + 1))}
              disabled={currentDay === totalDays}
              className="flex-1 py-1.5 text-[10px] font-bold bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-slate-950 rounded-lg cursor-pointer"
            >
              Next Day &rarr;
            </button>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="card glass-card p-5 flex flex-col justify-between border-l-4 border-purple-500 hover:shadow-purple-500/5 transition-all">
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-black uppercase text-purple-400 tracking-wider flex items-center gap-1.5 font-display">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" /> {t.aiRecTitle}
              </span>
              <span className="text-[9px] bg-purple-500/10 text-purple-450 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider animate-pulse">
                Live Companion
              </span>
            </div>

            {/* Glowing Speech Bubble */}
            <div className="relative p-4 rounded-2xl bg-gradient-to-br from-purple-900/10 via-slate-900/30 to-purple-950/15 border border-purple-500/20 text-left my-2 shadow-[0_0_20px_rgba(168,85,247,0.03)]">
              <div className="absolute -top-1.5 left-6 w-3 h-3 bg-purple-950/20 border-l border-t border-purple-500/20 rotate-45"></div>
              <p className="text-xs font-bold text-slate-100 leading-relaxed italic">
                "{lang === "en" ? aiRecommendationMessage : aiRecommendationMessageTa}"
              </p>
              <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-purple-500/10">
                <CloudSun className="w-4 h-4 text-amber-500" />
                <span className="text-[9px] text-purple-300 font-bold tracking-wide uppercase">Weather Alert: Misty & Cool Yercaud</span>
              </div>
            </div>
            
            <p className="text-[10px] text-slate-455 text-left leading-relaxed mt-3">
              We detected a cool weather system moving near Salem district. Ideal time to enjoy botanical reserves, tea plantations, and scenic loops.
            </p>
          </div>

          <button
            onClick={() => {
              setSelectedDistrictId("salem");
              setActiveSection("districts");
            }}
            className="w-full py-2 rounded-xl text-[10px] font-black uppercase tracking-wider bg-purple-650/20 hover:bg-purple-650/30 border border-purple-500/30 text-purple-300 cursor-pointer mt-4"
          >
            Explore Yercaud Now &rarr;
          </button>
        </div>

        {/* Travel Streak & Badges */}
        <div className="card glass-card p-5 flex flex-col justify-between border-l-4 border-red-500 hover:shadow-red-500/5 transition-all">
          <div className="text-left">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-black uppercase text-red-500 tracking-wider flex items-center gap-1.5 font-display">
                <Flame className="w-3.5 h-3.5 text-red-500 animate-pulse" /> {t.streakTitle}
              </span>
              <span className="text-[10px] text-slate-450 font-bold">{t.streakSub}</span>
            </div>

            <div className="flex items-center gap-4 bg-slate-900/40 p-3 rounded-xl border border-slate-850/60 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-550/15 border border-red-500/30 flex items-center justify-center text-red-400 font-black shadow-[0_0_10px_rgba(239,68,68,0.15)] text-xs">
                🔥 {streakCount}d
              </div>
              <div>
                <h4 className="text-xs font-extrabold text-slate-200">Active Travel Streak</h4>
                <p className="text-[9px] text-slate-450 mt-0.5">Consecutive check-ins</p>
              </div>
              <button
                onClick={handleClaimStreak}
                disabled={claimedToday}
                className={`ml-auto px-2.5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider cursor-pointer border transition-all ${
                  claimedToday
                    ? "bg-slate-850 text-slate-550 border-slate-800 cursor-not-allowed"
                    : "bg-red-650 hover:bg-red-700 text-slate-100 border-red-500 font-black"
                }`}
              >
                {claimedToday ? t.claimed : t.claimStreak}
              </button>
            </div>

            <span className="text-[9px] font-black uppercase tracking-wider text-slate-450 block mb-2">{t.badgesTitle}</span>
            
            {/* Horizontal scroll of badges */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
              {badgesList.map((badge) => (
                <div
                  key={badge.id}
                  className={`flex-shrink-0 flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[10px] font-bold max-w-[150px] select-none ${
                    badge.unlocked
                      ? "bg-gradient-to-r from-amber-500/10 to-orange-500/5 border-amber-500/30 text-amber-300 shadow-[0_0_8px_rgba(245,158,11,0.1)]"
                      : "bg-slate-950/20 border-slate-850 text-slate-500 opacity-60"
                  }`}
                  title={`${badge.name}: ${badge.description}`}
                >
                  <Award className={`w-3.5 h-3.5 ${badge.unlocked ? "text-amber-500 animate-pulse" : "text-slate-650"}`} />
                  <span className="truncate">{badge.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Middle Grid: Recent Searches & Travel Statistics & Festival Alerts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Recent Searches */}
        <div className="card glass-card p-5 flex flex-col justify-between text-left border-l-4 border-indigo-500">
          <div>
            <h3 className="text-sm font-extrabold text-slate-200 flex items-center justify-between gap-2 mb-4 border-b border-slate-850 pb-2.5 font-display">
              <span className="flex items-center gap-2">
                <Search className="w-4 h-4 text-indigo-400" /> {t.recentSearchesTitle}
              </span>
              {recentSearches.length > 0 && (
                <button
                  onClick={clearRecentSearches}
                  className="text-[9px] text-slate-450 hover:text-red-400 font-bold border border-slate-850 rounded-lg px-2 py-0.5 hover:border-red-500/25 cursor-pointer"
                >
                  {t.clearAll}
                </button>
              )}
            </h3>

            <div className="flex flex-wrap gap-2 max-h-56 overflow-y-auto pr-1">
              {recentSearches.length === 0 ? (
                <p className="text-[11px] text-slate-500 py-8 w-full text-center">{t.noRecents}</p>
              ) : (
                recentSearches.map((term, index) => {
                  // Check if search matches any district
                  const matched = districts.find(
                    (d) => d.name.toLowerCase().includes(term.toLowerCase())
                  );
                  return (
                    <div
                      key={index}
                      className="group flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 bg-slate-900/60 hover:bg-slate-900 border border-slate-850 hover:border-slate-750 text-slate-350 rounded-xl text-xs cursor-pointer transition-all"
                    >
                      <span
                        onClick={() => {
                          if (matched) {
                            setSelectedDistrictId(matched.id);
                            setActiveSection("districts");
                          }
                        }}
                        className="font-bold flex items-center gap-1 hover:text-indigo-400"
                      >
                        {matched ? "📍" : "🔍"} {term}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeRecentSearch(term);
                        }}
                        className="text-slate-500 hover:text-red-400 p-0.5 rounded cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <p className="text-[9px] text-slate-500 mt-4 leading-normal">
            Quickly jump back to your recent search destinations. Click on any tag to load its district profile.
          </p>
        </div>

        {/* Travel Statistics */}
        <div className="card glass-card p-5 flex flex-col justify-between text-left border-l-4 border-emerald-500">
          <div>
            <h3 className="text-sm font-extrabold text-slate-200 flex items-center justify-between mb-4 border-b border-slate-850 pb-2.5 font-display">
              <span className="flex items-center gap-2">
                <Navigation className="w-4 h-4 text-emerald-450" /> {t.statsTitle}
              </span>
              <button
                onClick={() => setShowVisitedConfig(!showVisitedConfig)}
                className="text-[9px] text-amber-500 hover:underline font-bold cursor-pointer"
              >
                {showVisitedConfig ? t.hide : t.manageVisited}
              </button>
            </h3>

            {/* Travel stats grid */}
            <div className="grid grid-cols-3 gap-3 text-center mb-4">
              <div className="p-3 bg-slate-900/60 rounded-2xl border border-slate-850">
                <span className="text-[9px] text-slate-450 font-bold block uppercase tracking-wider mb-1">{t.visitedDists}</span>
                <span className="text-xs font-black text-emerald-455">{visitedDistricts.length} / 38</span>
              </div>
              <div className="p-3 bg-slate-900/60 rounded-2xl border border-slate-850">
                <span className="text-[9px] text-slate-455 font-bold block uppercase tracking-wider mb-1">{t.totalKM}</span>
                <span className="text-xs font-black text-indigo-400">{estimatedKM} KM</span>
              </div>
              <div className="p-3 bg-slate-900/60 rounded-2xl border border-slate-850">
                <span className="text-[9px] text-slate-455 font-bold block uppercase tracking-wider mb-1">{t.totalTrips}</span>
                <span className="text-xs font-black text-amber-455">{totalTrips}</span>
              </div>
            </div>

            {/* Config visited districts panel */}
            {showVisitedConfig && (
              <div className="bg-slate-950/40 p-3 rounded-2xl border border-slate-850/80 mb-2">
                <span className="text-[10px] font-bold text-slate-400 block mb-2 uppercase tracking-wide">Toggle Visited Status</span>
                <div className="grid grid-cols-2 gap-1.5 max-h-36 overflow-y-auto pr-1">
                  {districts.map((d) => {
                    const isVisited = visitedDistricts.includes(d.id);
                    return (
                      <div
                        key={d.id}
                        onClick={() => toggleVisitedDistrict(d.id)}
                        className={`flex items-center gap-1.5 p-1.5 rounded-lg border text-[10px] font-semibold cursor-pointer transition-all ${
                          isVisited
                            ? "bg-emerald-500/10 border-emerald-500/35 text-emerald-350"
                            : "bg-slate-900/40 border-slate-850/50 text-slate-400 hover:border-slate-800"
                        }`}
                      >
                        {isVisited ? <Check className="w-3 h-3 text-emerald-400 flex-shrink-0" /> : <div className="w-3 h-3 border border-slate-650 rounded flex-shrink-0"></div>}
                        <span className="truncate">{d.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <p className="text-[9px] text-slate-500 mt-2 leading-normal">
            Your travel statistics are generated based on the districts you mark as visited and your active reservations.
          </p>
        </div>

        {/* Upcoming Festival Alerts */}
        <div className="card glass-card p-5 flex flex-col justify-between text-left border-l-4 border-orange-500">
          <div>
            <h3 className="text-sm font-extrabold text-slate-200 flex items-center gap-2 mb-4 border-b border-slate-850 pb-2.5 font-display">
              <PartyPopper className="w-4 h-4 text-orange-400" /> {t.festivalTitle}
            </h3>

            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {festivalAlerts.map((fest, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-2xl bg-slate-900/50 border border-slate-850 text-xs flex gap-3 hover:border-slate-750 transition-all"
                >
                  <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${fest.badgeColor} flex items-center justify-center text-slate-950 font-black shadow-inner flex-shrink-0`}>
                    🎉
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-black text-slate-200">{fest.name}</span>
                      <span className={`text-[9px] font-bold ${fest.textColor} tracking-wider`}>{fest.date}</span>
                    </div>
                    <p className="text-[10px] text-slate-450 mt-1 line-clamp-2 leading-relaxed">
                      {fest.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Dynamic Lower Grid: Favourite Places */}
      <div className="flex flex-col gap-4 text-left">
        <h3 className="text-sm font-black text-slate-200 flex items-center gap-2 border-b border-slate-850 pb-2.5 font-display">
          <Heart className="w-4 h-4 text-red-500" /> {t.favPlacesTitle} ({favorites.length})
        </h3>
        
        {favorites.length === 0 ? (
          <div className="card glass-card p-8 text-center text-xs text-slate-500">
            {t.noFavs}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((favId) => {
              const dist = districts.find((d) => d.id === favId);
              if (!dist) return null;
              return (
                <div
                  key={favId}
                  onClick={() => {
                    setSelectedDistrictId(favId);
                    setActiveSection("districts");
                  }}
                  className="card glass-card overflow-hidden group cursor-pointer border border-slate-850 flex flex-col h-60 text-left hover:shadow-lg transition-all"
                >
                  <div className="relative h-32">
                    <img src={dist.heroImage} alt={dist.name} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" />
                    <button
                      onClick={(e) => toggleFavorite(favId, e)}
                      className="absolute top-3 right-3 p-1.5 bg-slate-900/80 rounded-xl hover:scale-110 transition-all border border-slate-800"
                    >
                      <Heart className="w-3.5 h-3.5 text-red-500 fill-current" />
                    </button>
                  </div>
                  <div className="p-3.5 flex flex-col justify-between flex-1">
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-100">{dist.name}</h4>
                      <p className="text-[9px] text-slate-450 mt-1 line-clamp-2 leading-relaxed">{dist.history}</p>
                    </div>
                    <span className="text-[9px] text-amber-500 mt-2 font-bold flex items-center justify-between">
                      <span>Best Time: {dist.bestTime}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
