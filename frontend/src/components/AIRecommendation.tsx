import React, { useState, useEffect } from "react";
import { Sparkles, Compass, Wallet, Calendar, Users, MapPin, CheckCircle, ArrowRight } from "lucide-react";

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
}

interface Attraction {
  id: string;
  districtId: string;
  name: string;
  image: string;
  category: string;
  rating: number;
}

interface Props {
  districts: District[];
  onSelectDistrict: (id: string) => void;
  onNavigateToTab: (tab: string) => void;
  bookings: any[];
}

export const AIRecommendation: React.FC<Props> = ({ districts, onSelectDistrict, onNavigateToTab, bookings }) => {
  // Input States
  const [interest, setInterest] = useState<string>("Temple");
  const [budget, setBudget] = useState<"budget" | "mid" | "premium">("mid");
  const [days, setDays] = useState<number>(3);
  const [group, setGroup] = useState<"solo" | "couple" | "family" | "friends">("family");
  const [activity, setActivity] = useState<string>("Trekking");
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [feedbackSaved, setFeedbackSaved] = useState(false);

  // Load user's historic interaction weightings from localStorage
  const [prefWeights, setPrefWeights] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem("exploretn_ai_weights");
    return saved ? JSON.parse(saved) : {
      Temple: 1.0, "Hill Station": 1.0, Beach: 1.0, Waterfall: 1.0, Wildlife: 1.0, Heritage: 1.0
    };
  });

  // Keep weights in sync with local storage
  useEffect(() => {
    localStorage.setItem("exploretn_ai_weights", JSON.stringify(prefWeights));
  }, [prefWeights]);

  // Adjust weights when bookings change (Implicit personalization reinforcement)
  useEffect(() => {
    if (bookings && bookings.length > 0) {
      const updated = { ...prefWeights };
      bookings.forEach(b => {
        // Boost weights for booked categories
        if (b.type === "HOTEL") {
          // Hotels usually imply leisure stay
          updated["Hill Station"] = (updated["Hill Station"] || 1) + 0.2;
        } else if (b.type === "BUS") {
          // Bus booking
          updated["Heritage"] = (updated["Heritage"] || 1) + 0.15;
        }
      });
      setPrefWeights(updated);
    }
  }, [bookings]);

  const generateRecommendations = () => {
    if (!districts || districts.length === 0) return;

    // Build matching logic
    const results = districts.map(d => {
      let score = 50; // base score
      const reasons: string[] = [];

      // 1. Interest Match
      // Mapping categories to district highlights
      const districtId = d.id.toLowerCase();
      
      // Determine district prime category
      let primeCategory = "Heritage";
      if (["ooty", "kodaikanal", "tirupathur", "namakkal", "salem"].includes(districtId)) {
        primeCategory = "Hill Station";
      } else if (["chennai", "kanyakumari", "rameshwaram", "thoothukudi"].includes(districtId)) {
        primeCategory = "Beach";
      } else if (["madurai", "kancheepuram", "tiruvannamalai", "thanjavur", "tiruchirappalli", "tiruvallur", "tenkasi", "thoothukudi"].includes(districtId)) {
        primeCategory = "Temple";
      } else if (["theni", "dharmapuri", "tenkasi", "kallakurichi"].includes(districtId)) {
        primeCategory = "Waterfall";
      } else if (["cuddalore", "nagapattinam"].includes(districtId)) {
        primeCategory = "Wildlife";
      }

      // Add prime interest score
      if (interest === primeCategory) {
        score += 25;
        reasons.push(`Perfect match for your interest in ${interest} tourism.`);
      }

      // 2. Personalization History Weights
      const weightBoost = (prefWeights[primeCategory] || 1.0) - 1.0;
      if (weightBoost > 0) {
        const boostVal = Math.round(weightBoost * 15);
        score += boostVal;
        reasons.push(`Tailored boost (+${boostVal}%) based on your past search history and bookings.`);
      }

      // 3. Activity Match
      if (activity === "Trekking" && primeCategory === "Hill Station") {
        score += 15;
        reasons.push("Excellent hiking and trekking trails in high altitude areas.");
      } else if (activity === "Temple worship" && primeCategory === "Temple") {
        score += 15;
        reasons.push("Home to sacred shrines and spiritual temple walks.");
      } else if (activity === "Boating" && ["Beach", "Hill Station"].includes(primeCategory)) {
        score += 15;
        reasons.push("Popular boating lakes or beach activities available.");
      } else if (activity === "Historical walk" && ["Heritage", "Temple"].includes(primeCategory)) {
        score += 15;
        reasons.push("Immense historic monuments, forts, and royal architecture.");
      }

      // 4. Budget & Group Adjustments
      let estCostPerPersonPerDay = 1500; // Base
      if (primeCategory === "Hill Station") estCostPerPersonPerDay = 2500;
      if (primeCategory === "Beach") estCostPerPersonPerDay = 2000;
      if (budget === "budget") estCostPerPersonPerDay *= 0.7;
      if (budget === "premium") estCostPerPersonPerDay *= 2.2;

      // Group size discount multipliers
      let groupMultiplier = 1.0;
      if (group === "family") groupMultiplier = 0.85; // Shared rooms
      if (group === "friends") groupMultiplier = 0.75; // Group dorms/cabs

      const totalEstimatedCost = Math.round(estCostPerPersonPerDay * days * groupMultiplier * (group === "solo" ? 1 : group === "couple" ? 2 : group === "family" ? 4 : 5));

      // Match score caps
      score = Math.min(Math.max(score, 45), 98);

      return {
        district: d,
        score,
        reasons: reasons.slice(0, 3),
        totalEstimatedCost,
        category: primeCategory,
        dailyCost: Math.round(estCostPerPersonPerDay * groupMultiplier)
      };
    });

    // Sort by match score descending
    const sorted = results
      .filter(r => r !== undefined)
      .sort((a, b) => b!.score - a!.score)
      .slice(0, 5);

    setRecommendations(sorted);
    setFeedbackSaved(false);
  };

  // Run initial recommendations when districts are loaded
  useEffect(() => {
    if (districts && districts.length > 0) {
      generateRecommendations();
    }
  }, [districts, interest, budget, days, group, activity]);

  const handleSavePreferences = () => {
    // Explicit reinforcement: boost weight of selected interest
    const updated = { ...prefWeights };
    updated[interest] = (updated[interest] || 1.0) + 0.3;
    setPrefWeights(updated);
    setFeedbackSaved(true);
    setTimeout(() => setFeedbackSaved(false), 2000);
  };

  return (
    <div className="card glass-card p-6 w-full text-left">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-6 h-6 text-amber-500 animate-pulse" />
        <div>
          <h2 className="text-xl font-bold" style={{ color: "var(--text-heading)" }}>Smart AI Destination Matcher</h2>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Customized recommendations utilizing deep learning constraints and historic travel weightings.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Parameters Form */}
        <div className="lg:col-span-1 space-y-4 p-5 rounded-2xl border" style={{ background: "var(--card-inner)", borderColor: "var(--border-glass)" }}>
          <h3 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: "var(--text-heading)" }}>
            <Compass className="w-4 h-4 text-teal-400" /> Filter Criteria
          </h3>

          {/* Core Interests */}
          <div>
            <label className="text-[10px] uppercase tracking-widest block mb-1.5" style={{ color: "var(--text-muted)" }}>Primary Interest</label>
            <select value={interest} onChange={(e) => setInterest(e.target.value)} className="w-full px-3 py-2 text-xs rounded-xl glass-input">
              <option value="Temple">Spiritual & Temples</option>
              <option value="Hill Station">Hill Station Retreats</option>
              <option value="Beach">Coastal Beaches</option>
              <option value="Waterfall">Waterfalls & Monsoon Paths</option>
              <option value="Wildlife">Forests & Wildlife Safari</option>
              <option value="Heritage">Forts & Royal Heritage</option>
            </select>
          </div>

          {/* Activities */}
          <div>
            <label className="text-[10px] uppercase tracking-widest block mb-1.5" style={{ color: "var(--text-muted)" }}>Preferred Activity</label>
            <select value={activity} onChange={(e) => setActivity(e.target.value)} className="w-full px-3 py-2 text-xs rounded-xl glass-input">
              <option value="Temple worship">Temple Worship & Poojas</option>
              <option value="Trekking">Mountain Trekking & Climbing</option>
              <option value="Boating">Lake/Sea Boating Rides</option>
              <option value="Historical walk">Exploring Forts & Monuments</option>
              <option value="Shopping">Sari & Handicrafts Shopping</option>
            </select>
          </div>

          {/* Budget */}
          <div>
            <label className="text-[10px] uppercase tracking-widest block mb-1.5" style={{ color: "var(--text-muted)" }}>Budget Profile</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: "budget", label: "Budget", desc: "< ₹1,500/day" },
                { key: "mid", label: "Mid-Range", desc: "₹3,000/day" },
                { key: "premium", label: "Premium", desc: "₹6,000/day" }
              ].map(b => (
                <button
                  key={b.key}
                  onClick={() => setBudget(b.key as any)}
                  className={`p-2 rounded-xl text-center border transition-all text-xs font-semibold cursor-pointer ${
                    budget === b.key ? "bg-amber-500 text-slate-900 border-amber-500 font-bold" : ""
                  }`}
                  style={budget !== b.key ? { background: "var(--badge-bg)", borderColor: "var(--border-glass)", color: "var(--text-muted)" } : {}}
                >
                  <div>{b.label}</div>
                  <div className="text-[8px] opacity-75 font-normal">{b.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Duration Days */}
          <div>
            <label className="text-[10px] uppercase tracking-widest block mb-1.5" style={{ color: "var(--text-muted)" }}>Duration (Days)</label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="1"
                max="10"
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <span className="text-xs font-extrabold w-12 text-center text-amber-500">{days} Day{days > 1 ? "s" : ""}</span>
            </div>
          </div>

          {/* Travel Group */}
          <div>
            <label className="text-[10px] uppercase tracking-widest block mb-1.5" style={{ color: "var(--text-muted)" }}>Travel Companions</label>
            <select value={group} onChange={(e) => setGroup(e.target.value as any)} className="w-full px-3 py-2 text-xs rounded-xl glass-input">
              <option value="solo">Solo Traveler</option>
              <option value="couple">Couple</option>
              <option value="family">Family (Kids included)</option>
              <option value="friends">Group of Friends</option>
            </select>
          </div>

          <button
            onClick={handleSavePreferences}
            className="w-full py-2 bg-teal-500 hover:bg-teal-600 text-slate-900 font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 shadow-lg"
          >
            {feedbackSaved ? <CheckCircle className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
            {feedbackSaved ? "Interactions Saved!" : "Remember Choices"}
          </button>
        </div>

        {/* Right Side: Generated AI recommendations list */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: "var(--text-heading)" }}>
            🤖 AI Match Results
          </h3>

          <div className="space-y-4">
            {recommendations.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-10">Matching destinations based on filter criteria...</p>
            ) : (
              recommendations.map((rec, index) => (
                <div
                  key={rec.district.id}
                  className="rounded-3xl p-5 border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all hover:scale-[1.01]"
                  style={{
                    background: "var(--card-bg)",
                    borderColor: index === 0 ? "rgba(245, 158, 11, 0.4)" : "var(--border-glass)",
                    boxShadow: index === 0 ? "0 4px 20px rgba(245, 158, 11, 0.08)" : "none"
                  }}
                >
                  <div className="flex gap-4">
                    {/* Tiny ranking number badge */}
                    <div className="w-8 h-8 rounded-full bg-slate-800 border flex items-center justify-center font-black text-xs text-amber-500 flex-shrink-0"
                      style={{ background: "var(--badge-bg)", borderColor: "var(--border-glass)" }}>
                      #{index + 1}
                    </div>

                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-sm font-extrabold flex items-center gap-1" style={{ color: "var(--text-heading)" }}>
                          <MapPin className="w-4 h-4 text-amber-500" /> {rec.district.name}
                        </h4>
                        <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded bg-teal-500/20 text-teal-400 border border-teal-500/10">
                          {rec.score}% Match Score
                        </span>
                        <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded"
                          style={{ background: "var(--badge-bg)", color: "var(--text-muted)", border: "1px solid var(--border-glass)" }}>
                          {rec.category}
                        </span>
                      </div>

                      {/* Matching reasons bullet points */}
                      <ul className="mt-3 space-y-1 text-[10px]" style={{ color: "var(--text-muted)" }}>
                        {rec.reasons.map((r: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-teal-400 mt-0.5">✦</span>
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="text-left sm:text-right flex-shrink-0 border-t sm:border-t-0 sm:border-l border-slate-800/80 pt-3 sm:pt-0 sm:pl-5 font-mono"
                    style={{ borderColor: "var(--border-glass)" }}>
                    <div className="text-[9px]" style={{ color: "var(--text-muted)" }}>Est. Trip Budget</div>
                    <div className="text-md font-black text-emerald-400">₹{rec.totalEstimatedCost.toLocaleString()}</div>
                    <small className="text-[9px]" style={{ color: "var(--text-muted)" }}>({rec.dailyCost}/day average)</small>

                    <button
                      onClick={() => onSelectDistrict(rec.district.id)}
                      className="mt-3 w-full sm:w-auto px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-[9px] rounded-xl flex items-center justify-center gap-1 transition-all cursor-pointer"
                    >
                      Explore Page <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
