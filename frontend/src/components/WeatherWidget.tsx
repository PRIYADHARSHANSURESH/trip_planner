import React, { useState, useEffect } from "react";
import { Cloud, Sun, Wind, Droplets, Compass, ShieldAlert, Sparkles, Calendar } from "lucide-react";

interface WeatherData {
  location: string;
  temp: number;
  condition: string;
  icon: string;
  humidity: number;
  wind: number;
  rainChance: number;
  airQuality: string;
  sunrise: string;
  sunset: string;
  forecast: number[];
}

interface Props {
  initialCity?: string;
  selectedDistrict?: string;
}

// Seasonal weather data for Tamil Nadu districts
const seasonalWeather: Record<string, Record<string, { temp: number; condition: string; humidity: number; rain: number }>> = {
  ooty: {
    jan: { temp: 10, condition: "Misty & Cool", humidity: 70, rain: 20 },
    feb: { temp: 12, condition: "Partly Cloudy", humidity: 65, rain: 15 },
    mar: { temp: 15, condition: "Sunny", humidity: 60, rain: 10 },
    apr: { temp: 17, condition: "Warm & Pleasant", humidity: 65, rain: 30 },
    may: { temp: 18, condition: "Occasional Showers", humidity: 75, rain: 50 },
    jun: { temp: 16, condition: "Rainy Season", humidity: 85, rain: 80 },
    jul: { temp: 15, condition: "Heavy Rain", humidity: 90, rain: 90 },
    aug: { temp: 15, condition: "Monsoon", humidity: 90, rain: 85 },
    sep: { temp: 15, condition: "Post-Monsoon Showers", humidity: 85, rain: 70 },
    oct: { temp: 14, condition: "Cool & Drizzly", humidity: 80, rain: 60 },
    nov: { temp: 12, condition: "Cold & Foggy", humidity: 75, rain: 30 },
    dec: { temp: 10, condition: "Cold Mist", humidity: 70, rain: 20 },
  },
  madurai: {
    jan: { temp: 26, condition: "Pleasant & Clear", humidity: 55, rain: 5 },
    feb: { temp: 28, condition: "Sunny", humidity: 50, rain: 5 },
    mar: { temp: 31, condition: "Hot & Sunny", humidity: 45, rain: 10 },
    apr: { temp: 35, condition: "Very Hot", humidity: 50, rain: 20 },
    may: { temp: 37, condition: "Extremely Hot", humidity: 55, rain: 25 },
    jun: { temp: 33, condition: "Hot & Humid", humidity: 65, rain: 40 },
    jul: { temp: 31, condition: "Warm & Rainy", humidity: 70, rain: 55 },
    aug: { temp: 30, condition: "Monsoon", humidity: 75, rain: 60 },
    sep: { temp: 30, condition: "Warm & Humid", humidity: 70, rain: 50 },
    oct: { temp: 28, condition: "Mild & Cloudy", humidity: 65, rain: 55 },
    nov: { temp: 26, condition: "NE Monsoon", humidity: 70, rain: 70 },
    dec: { temp: 24, condition: "Cool & Pleasant", humidity: 60, rain: 20 },
  },
  chennai: {
    jan: { temp: 24, condition: "Pleasant", humidity: 72, rain: 10 },
    feb: { temp: 26, condition: "Sunny", humidity: 68, rain: 8 },
    mar: { temp: 29, condition: "Hot & Sunny", humidity: 65, rain: 5 },
    apr: { temp: 32, condition: "Hot", humidity: 68, rain: 15 },
    may: { temp: 35, condition: "Very Hot & Humid", humidity: 72, rain: 25 },
    jun: { temp: 33, condition: "Pre-Monsoon", humidity: 75, rain: 45 },
    jul: { temp: 31, condition: "Rainy & Humid", humidity: 78, rain: 55 },
    aug: { temp: 30, condition: "Monsoon", humidity: 80, rain: 60 },
    sep: { temp: 30, condition: "Humid & Rainy", humidity: 78, rain: 55 },
    oct: { temp: 28, condition: "NE Monsoon begins", humidity: 80, rain: 75 },
    nov: { temp: 25, condition: "Heavy NE Monsoon", humidity: 85, rain: 90 },
    dec: { temp: 23, condition: "Cool & Wet", humidity: 78, rain: 40 },
  },
};

const defaultWeather: Record<string, { temp: number; condition: string; humidity: number; rain: number }> = {
  jan: { temp: 25, condition: "Pleasant", humidity: 65, rain: 15 },
  feb: { temp: 27, condition: "Sunny", humidity: 60, rain: 10 },
  mar: { temp: 30, condition: "Hot", humidity: 58, rain: 12 },
  apr: { temp: 34, condition: "Very Hot", humidity: 62, rain: 20 },
  may: { temp: 36, condition: "Extremely Hot", humidity: 65, rain: 30 },
  jun: { temp: 32, condition: "Hot & Humid", humidity: 70, rain: 45 },
  jul: { temp: 30, condition: "Rainy", humidity: 75, rain: 60 },
  aug: { temp: 29, condition: "Monsoon", humidity: 78, rain: 65 },
  sep: { temp: 29, condition: "Post-Monsoon", humidity: 74, rain: 55 },
  oct: { temp: 28, condition: "Mild", humidity: 72, rain: 50 },
  nov: { temp: 26, condition: "Cool & Rainy", humidity: 75, rain: 60 },
  dec: { temp: 24, condition: "Cool & Pleasant", humidity: 68, rain: 25 },
};

const monthKeys = ["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];

function getLocalWeather(city: string, date: Date): WeatherData {
  const monthKey = monthKeys[date.getMonth()];
  const cityLower = city.toLowerCase().replace(/\s+/g, "");
  const cityData = seasonalWeather[cityLower] || null;
  const monthData = cityData ? cityData[monthKey] : defaultWeather[monthKey];

  // Add realistic variation
  const tempVariation = Math.round((Math.random() - 0.5) * 3);
  const temp = monthData.temp + tempVariation;

  // Generate 5-day forecast
  const forecast: number[] = Array.from({ length: 5 }, (_, i) =>
    monthData.temp + Math.round((Math.random() - 0.5) * 4)
  );

  const windSpeeds: Record<string, number> = {
    ooty: 15, kodaikanal: 18, yercaud: 14, madurai: 12, chennai: 20, kanyakumari: 35, rameshwaram: 28
  };
  const wind = windSpeeds[cityLower] || Math.round(10 + Math.random() * 15);

  const isSunny = monthData.condition.toLowerCase().includes("sunny") ||
    monthData.condition.toLowerCase().includes("clear") ||
    monthData.condition.toLowerCase().includes("pleasant");

  return {
    location: city,
    temp,
    condition: monthData.condition,
    icon: isSunny ? "sun" : "cloud",
    humidity: monthData.humidity + Math.round((Math.random() - 0.5) * 6),
    wind,
    rainChance: monthData.rain,
    airQuality: monthData.humidity > 80 ? "Moderate" : "Good",
    sunrise: "06:05 AM",
    sunset: "06:30 PM",
    forecast,
  };
}

export const WeatherWidget: React.FC<Props> = ({ initialCity = "Madurai", selectedDistrict }) => {
  const [city, setCity] = useState(initialCity);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = (cityName: string, dateStr: string) => {
    setLoading(true);
    setError("");
    setTimeout(() => {
      try {
        const date = new Date(dateStr);
        const data = getLocalWeather(cityName, date);
        setWeather(data);
      } catch {
        setError("Could not load weather data.");
      } finally {
        setLoading(false);
      }
    }, 500);
  };

  useEffect(() => {
    fetchWeather(city, selectedDate);
  }, [city, selectedDate]);

  // When parent passes a new district, update city
  useEffect(() => {
    if (selectedDistrict && selectedDistrict !== city) {
      setCity(selectedDistrict);
    }
  }, [selectedDistrict]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setCity(searchQuery.trim());
    }
  };

  const isDateInFuture = new Date(selectedDate) > new Date();

  const getPackingChecklist = () => {
    if (!weather) return [];
    const items: string[] = [];
    if (weather.temp > 30) {
      items.push("Breathable cotton outfits", "High-SPF Sunscreen (SPF 50+)", "Sunglasses & wide-brim hat", "Electrolyte drinks & water bottles");
    } else if (weather.temp < 18) {
      items.push("Heavy woolens & layered jackets", "Lip balm & moisturizer", "Woolen socks & gloves", "Thermal inner wear");
    } else {
      items.push("Light cardigan or windbreaker", "Comfortable walking shoes", "Light layers for evenings");
    }
    if (weather.rainChance > 50) {
      items.push("Travel umbrella or raincoat", "Waterproof backpack cover", "Waterproof sandals");
    }
    items.push("Reusable insulated flask", "Emergency first-aid pouch", "Power bank");
    return items;
  };

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const baseDate = new Date(selectedDate);

  return (
    <div className="card glass-card p-6 w-full flex flex-col">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h3 className="text-xl font-bold flex items-center gap-2 text-blue-400">
            <Cloud className="text-blue-400 animate-pulse" /> Weather Forecast
          </h3>
          <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
            {isDateInFuture ? "Seasonal forecast for selected date" : "Current weather conditions & packing guide"}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
          {/* Date Picker */}
          <div className="flex items-center gap-2 px-3 py-1.5 text-xs rounded-xl glass-input">
            <Calendar className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-transparent border-none outline-none text-xs"
              style={{ color: "var(--text-main)" }}
              min={new Date().toISOString().split("T")[0]}
            />
          </div>

          {/* City Search */}
          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="text"
              placeholder="Search district..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-3 py-1.5 text-xs rounded-xl glass-input w-full sm:w-44 focus:ring-1 focus:ring-blue-400"
            />
            <button type="submit" className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-blue-500 hover:bg-blue-600 text-white transition-all">
              Check
            </button>
          </form>
        </div>
      </div>

      {/* Future date notice */}
      {isDateInFuture && (
        <div className="mb-4 flex items-center gap-2 px-3 py-2 rounded-xl text-xs"
          style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)", color: "#f59e0b" }}>
          <Sparkles className="w-4 h-4 flex-shrink-0" />
          Showing seasonal forecast based on historical Tamil Nadu weather patterns for {new Date(selectedDate).toLocaleDateString("en-IN", { month: "long", year: "numeric" })}.
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-10 gap-3">
          <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>Loading weather data...</span>
        </div>
      ) : error ? (
        <div className="flex items-center gap-2 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
          <ShieldAlert className="w-5 h-5" /> {error}
        </div>
      ) : weather ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Main Weather Card */}
          <div className="flex flex-col justify-between p-5 rounded-2xl border"
            style={{ background: "var(--card-inner)", borderColor: "var(--border-glass)" }}>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-2xl font-black" style={{ color: "var(--text-heading)" }}>{weather.temp}°C</h4>
                <p className="text-xs font-bold text-amber-500 mt-1">{weather.condition}</p>
                <span className="text-[10px] block mt-2 flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
                  <Compass className="w-3.5 h-3.5 inline" /> {weather.location}, Tamil Nadu
                </span>
              </div>
              <div className="text-4xl text-blue-400 animate-float">
                {weather.icon === "sun" ? (
                  <Sun className="w-12 h-12 text-amber-500 animate-spin-slow" />
                ) : (
                  <Cloud className="w-12 h-12 text-blue-400" />
                )}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-6 pt-6 border-t text-center" style={{ borderColor: "var(--border-glass)" }}>
              <div>
                <Droplets className="w-4 h-4 mx-auto text-blue-400" />
                <span className="text-xs font-bold block mt-1" style={{ color: "var(--text-heading)" }}>{weather.humidity}%</span>
                <small className="text-[9px]" style={{ color: "var(--text-muted)" }}>Humidity</small>
              </div>
              <div>
                <Wind className="w-4 h-4 mx-auto text-emerald-400" />
                <span className="text-xs font-bold block mt-1" style={{ color: "var(--text-heading)" }}>{weather.wind} km/h</span>
                <small className="text-[9px]" style={{ color: "var(--text-muted)" }}>Wind</small>
              </div>
              <div>
                <Cloud className="w-4 h-4 mx-auto text-sky-400" />
                <span className="text-xs font-bold block mt-1" style={{ color: "var(--text-heading)" }}>{weather.rainChance}%</span>
                <small className="text-[9px]" style={{ color: "var(--text-muted)" }}>Rain Chance</small>
              </div>
            </div>

            <div className="mt-4 flex justify-between items-center text-[10px] pt-3 border-t" style={{ borderColor: "var(--border-glass)", color: "var(--text-muted)" }}>
              <span>Air Quality: <strong className="text-emerald-400">{weather.airQuality}</strong></span>
              <span>☀️ {weather.sunrise} | 🌙 {weather.sunset}</span>
            </div>
          </div>

          {/* Packing & Forecast */}
          <div className="flex flex-col gap-4">
            {/* Packing Checklist */}
            <div className="p-4 rounded-2xl border" style={{ background: "var(--card-inner)", borderColor: "var(--border-glass)" }}>
              <h5 className="text-xs font-extrabold flex items-center gap-1.5 mb-3" style={{ color: "var(--text-heading)" }}>
                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Recommended Packing
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {getPackingChecklist().map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-[10px]" style={{ color: "var(--text-muted)" }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0"></span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 5-Day Forecast */}
            <div className="p-4 rounded-2xl border" style={{ background: "var(--card-inner)", borderColor: "var(--border-glass)" }}>
              <h5 className="text-xs font-extrabold mb-3" style={{ color: "var(--text-heading)" }}>5-Day Trend</h5>
              <div className="flex justify-between items-center text-center">
                {weather.forecast.map((t, idx) => {
                  const forecastDate = new Date(baseDate);
                  forecastDate.setDate(baseDate.getDate() + idx);
                  return (
                    <div key={idx} className="flex flex-col items-center">
                      <span className="text-[9px] font-semibold" style={{ color: "var(--text-muted)" }}>
                        {dayNames[forecastDate.getDay()]}
                      </span>
                      {t > 28 ? (
                        <Sun className="w-3.5 h-3.5 my-1.5 text-amber-400" />
                      ) : (
                        <Cloud className="w-3.5 h-3.5 my-1.5 text-blue-400" />
                      )}
                      <span className="text-xs font-bold" style={{ color: "var(--text-heading)" }}>{t}°C</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
