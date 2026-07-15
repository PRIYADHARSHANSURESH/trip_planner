import React, { useState, useRef, useEffect } from "react";
import {
  Heart,
  ChevronRight,
  MapPin,
  Calendar,
  Clock,
  CircleDollarSign,
  Compass,
  Star,
  ShoppingBag,
  Utensils,
  Phone,
  Video,
  Camera,
  Layers,
  ArrowLeft,
  X,
  Maximize2,
  Share2,
  Grid,
  List,
  Sliders,
  SlidersHorizontal,
  Info,
  Map
} from "lucide-react";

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
}

interface DistrictDetailProps {
  districtDetails: {
    district: District;
    attractions: Attraction[];
  };
  hotels: HotelData[];
  favorites: string[];
  toggleFavorite: (id: string, e?: React.MouseEvent) => void;
  setSelectedDistrictId: (id: string) => void;
  setActiveSection: (section: string) => void;
  handleAddExpense: (expense: { title: string; amount: number; category: string; date: string }) => void;
  handleBookHotel: (hotel: any) => void;
  busFrom: string;
  setBusFrom: (city: string) => void;
  setActiveBusBooking: (bus: any) => void;
  setBusTo: (city: string) => void;
  lang: "en" | "ta";
}

// Factual district statistics mapping
const DISTRICT_FACTS: Record<string, {
  population: string;
  area: string;
  famousFor: string;
  nearestAirport: string;
  nearestRailwayStation: string;
}> = {
  chennai: { population: "4.6 Million", area: "426 sq km", famousFor: "Historic Marina Beach, Dravidian Temples, IT corridors", nearestAirport: "Chennai International Airport (MAA)", nearestRailwayStation: "Chennai Central Railway Station (MAS)" },
  coimbatore: { population: "1.6 Million", area: "4,723 sq km", famousFor: "Lush Western Ghat foothills, Isha Adiyogi Shiva Statue, Textile mills", nearestAirport: "Coimbatore International Airport (CJB)", nearestRailwayStation: "Coimbatore Junction Railway Station (CBE)" },
  madurai: { population: "1.0 Million", area: "3,741 sq km", famousFor: "Meenakshi Amman Temple Gopurams, Sungudi Sarees, Sweet Jigarthanda", nearestAirport: "Madurai International Airport (IXM)", nearestRailwayStation: "Madurai Junction Railway Station (MDU)" },
  ooty: { population: "730,000", area: "2,545 sq km", famousFor: "Rolling Tea plantations, Doddabetta mist Peak, botanical gardens", nearestAirport: "Coimbatore Airport (CJB) - 88 km", nearestRailwayStation: "Udagamandalam Toy Railway Station (UAM)" },
  kodaikanal: { population: "36,000", area: "2,100 sq km", famousFor: "Coaker's Walk pine trails, Star-shaped Lake, Pillar Rocks", nearestAirport: "Madurai Airport (IXM) - 120 km", nearestRailwayStation: "Kodai Road Station (KQN) - 80 km" },
  rameshwaram: { population: "44,000", area: "62 sq km", famousFor: "Ramanathaswamy Temple 1000-pillar corridor, Dhanushkodi beach lines, Pamban bridge", nearestAirport: "Madurai Airport (IXM) - 170 km", nearestRailwayStation: "Rameswaram Railway Station (RMM)" },
  kanyakumari: { population: "1.8 Million", area: "1,672 sq km", famousFor: "Vivekananda Rock Memorial, Thiruvalluvar Statue, sunset/sunrise ocean merging", nearestAirport: "Trivandrum International Airport (TRV) - 90 km", nearestRailwayStation: "Kanyakumari Junction Railway Station (CAPE)" },
  salem: { population: "3.4 Million", area: "5,205 sq km", famousFor: "Sweet mangoes, Steel plants, Yercaud hill resort peak", nearestAirport: "Salem Domestic Airport (SXV)", nearestRailwayStation: "Salem Junction Railway Station (SA)" },
  erode: { population: "2.2 Million", area: "5,722 sq km", famousFor: "Organic turmeric trading, Handloom cotton, Bhavanisagar Dam", nearestAirport: "Coimbatore Airport (CJB) - 90 km", nearestRailwayStation: "Erode Junction Railway Station (ED)" },
  tiruchirappalli: { population: "2.7 Million", area: "4,404 sq km", famousFor: "Trichy Rockfort temple view, Kaveri river basin, Srirangam temple complex", nearestAirport: "Tiruchirappalli International Airport (TRZ)", nearestRailwayStation: "Trichy Junction Railway Station (TPJ)" },
  thanjavur: { population: "2.4 Million", area: "3,396 sq km", famousFor: "Chola Big Temple, Tanjore dolls, classical paintings", nearestAirport: "Trichy Airport (TRZ) - 55 km", nearestRailwayStation: "Thanjavur Junction Railway Station (TJ)" }
};

// Curated pool of high-resolution Unsplash images for landscape districts
const HERITAGE_IMAGES = [
  "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80", // Madurai Meenakshi
  "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80", // Madurai Palace
  "https://images.unsplash.com/photo-1596422846543-c5c6ff18c1e7?auto=format&fit=crop&w=800&q=80", // Chennai Beach
  "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80", // Chennai Temple
  "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80", // Ooty Botanical
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80", // Doddabetta Vista
  "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80", // Thanjavur Big Temple
  "https://images.unsplash.com/photo-1561361513-2d000a50f0db?auto=format&fit=crop&w=800&q=80", // Kanyakumari Memorial
  "https://images.unsplash.com/photo-1627856013091-fed6e4e30025?auto=format&fit=crop&w=800&q=80", // Adiyogi Coimbatore
  "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80", // Backwaters
  "https://images.unsplash.com/photo-1608967865239-cf7412e80036?auto=format&fit=crop&w=800&q=80", // South India temple car
  "https://images.unsplash.com/photo-1621646733088-90c8f53b1c67?auto=format&fit=crop&w=800&q=80", // Rameshwaram Corridor
  "https://images.unsplash.com/photo-1598977123418-45f04b615d53?auto=format&fit=crop&w=800&q=80", // Tea fields Ooty
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80", // Tropical Palm Beach
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80", // Misty forest slopes
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80", // Sun rays forest woods
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80", // Tall mountain peaks
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=800&q=80", // Green valleys landscape
  "https://images.unsplash.com/photo-1434725039720-abb26e22ebd8?auto=format&fit=crop&w=800&q=80", // Emerald meadow lake
  "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80"  // South Indian traditional food meals
];

export default function DistrictDetail({
  districtDetails,
  hotels,
  favorites,
  toggleFavorite,
  setSelectedDistrictId,
  setActiveSection,
  handleAddExpense,
  handleBookHotel,
  busFrom,
  setBusFrom,
  setActiveBusBooking,
  setBusTo,
  lang
}: DistrictDetailProps) {
  const { district, attractions } = districtDetails;
  const [activeTab, setActiveTab] = useState<"overview" | "media" | "gallery" | "attractions" | "hotels" | "bus">("overview");

  // Gallery layout & filters
  const [galleryCategory, setGalleryCategory] = useState<string>("All");
  const [galleryLayout, setGalleryLayout] = useState<"grid" | "masonry" | "slider">("grid");
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<any | null>(null);
  
  // Explore More attractions modal
  const [selectedAttraction, setSelectedAttraction] = useState<Attraction | null>(null);

  // 360 View states
  const [isPanning, setIsPanning] = useState(false);
  const [panPosition, setPanPosition] = useState(0);
  const panStartRef = useRef(0);
  const headingDegrees = Math.round(((panPosition % 1000) + 1000) % 1000 * 0.36);

  // Drone simulator state
  const [dronePlaying, setDronePlaying] = useState(true);
  const [droneAltitude, setDroneAltitude] = useState(120);
  const [droneSpeed, setDroneSpeed] = useState(18);
  const [droneHeading, setDroneHeading] = useState(45);
  const [droneBattery, setDroneBattery] = useState(94);
  const [droneMode, setDroneMode] = useState<"Auto-Pilot" | "Manual" | "Orbit">("Auto-Pilot");

  // Dynamic drone battery telemetry
  useEffect(() => {
    let interval: any;
    if (dronePlaying) {
      interval = setInterval(() => {
        setDroneBattery((b) => (b > 5 ? b - 1 : 99));
        setDroneHeading((h) => (h + 2) % 360);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [dronePlaying]);

  const handlePanStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsPanning(true);
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    panStartRef.current = clientX - panPosition;
  };

  const handlePanMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isPanning) return;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    setPanPosition(clientX - panStartRef.current);
  };

  const handlePanEnd = () => {
    setIsPanning(false);
  };

  // Get factual summaries
  const facts = DISTRICT_FACTS[district.id.toLowerCase()] || {
    population: "1.2 Million",
    area: "3,100 sq km",
    famousFor: "Scenic nature reserves, agriculture, historic local temples",
    nearestAirport: "Madurai / Trichy Regional Airport",
    nearestRailwayStation: `${district.name} Junction Railway Station`
  };

  // Static items for reviews and shopping guides
  const districtReviews = [
    { name: "Sneha Ram", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100", rating: 5, date: "July 2026", text: `Visiting ${district.name} was an amazing experience. The local atmosphere is unique and the hospitality was great.` },
    { name: "Karthik Raja", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100", rating: 4, date: "June 2026", text: "Lovely locations and friendly locals. Strongly recommend scheduling a local guide to learn the regional history." }
  ];

  // Dynamic Unique Gallery Generation
  const getDistrictGallery = () => {
    const id = district.id.toLowerCase();
    
    // Custom curated images for Coimbatore
    if (id === "coimbatore") {
      return [
        { src: "https://images.unsplash.com/photo-1627856013091-fed6e4e30025?auto=format&fit=crop&w=800&q=80", category: "Temples", title: "Isha Adiyogi Shiva", desc: "A massive 112-foot steel bust of Shiva representing inner peace.", loc: "Velliangiri Hills", map: "https://maps.google.com/?q=Adiyogi+Shiva+Statue", nearby: "Velliangiri Peak" },
        { src: "https://images.unsplash.com/photo-1608976865239-cf7412e80036?auto=format&fit=crop&w=800&q=80", category: "Temples", title: "Marudhamalai Temple", desc: "A popular Murugan temple located on a scenic hill of the Western Ghats.", loc: "15 km from Center", map: "https://maps.google.com/?q=Marudhamalai+Temple", nearby: "VOC Park" },
        { src: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=800&q=80", category: "Waterfalls", title: "Kovai Kutralam Falls", desc: "A scenic waterfall located inside the Siruvani forest reserve.", loc: "Siruvani Hills", map: "https://maps.google.com/?q=Kovai+Kutralam", nearby: "Siruvani Dam" },
        { src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80", category: "Nature", title: "Siruvani Dam Reserve", desc: "Lush green valleys featuring clean water springs and forest trails.", loc: "Siruvani Hills", map: "https://maps.google.com/?q=Siruvani+Dam", nearby: "Kovai Kutralam" }
      ];
    }
    
    // Custom curated images for Ooty
    if (id === "ooty") {
      return [
        { src: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80", category: "Nature", title: "Government Botanical Garden", desc: "A terraced lush lawn featuring collections of exotic flowers and glasshouses.", loc: "Ooty Center", map: "https://maps.google.com/?q=Ooty+Botanical+Garden", nearby: "Rose Garden" },
        { src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80", category: "Mountains", title: "Doddabetta Peak View", desc: "The highest mountain peak in the Nilgiris, offering a panorama of valleys.", loc: "9 km from town", map: "https://maps.google.com/?q=Doddabetta+Peak", nearby: "Tea Factory" },
        { src: "https://images.unsplash.com/photo-1598977123418-45f04b615d53?auto=format&fit=crop&w=800&q=80", category: "Nature", title: "Nilgiri Tea Estates", desc: "Manicured green terraced tea estates covering the rolling hills.", loc: "Nilgiris hills", map: "https://maps.google.com/?q=Ooty+Tea+Estates", nearby: "Pykara Lake" },
        { src: "https://images.unsplash.com/photo-1434725039720-abb26e22ebd8?auto=format&fit=crop&w=800&q=80", category: "Lakes", title: "Ooty Lake & Boating", desc: "An artificial lake perfect for motorboating, rowing, and family park picnics.", loc: "West Ooty", map: "https://maps.google.com/?q=Ooty+Lake", nearby: "Thread Garden" },
        { src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80", category: "Forests", title: "Avalanche Lake Pine Woods", desc: "Misty lake shores nestled inside dense pine forests.", loc: "22 km from town", map: "https://maps.google.com/?q=Avalanche+Lake", nearby: "Emerald Lake" },
        { src: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80", category: "Local Food", title: "Ooty Home-made Chocolates", desc: "Traditional sweet fudge, truffles, and chocolates manufactured locally.", loc: "Commercial Road", map: "https://maps.google.com/?q=Ooty+chocolate+shops", nearby: "Tibetan Market" }
      ];
    }

    // Custom curated images for Madurai
    if (id === "madurai") {
      return [
        { src: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80", category: "Temples", title: "Meenakshi Amman Temple", desc: "A magnificent Dravidian temple complex displaying 14 colorful sculptured gopurams.", loc: "Madurai Center", map: "https://maps.google.com/?q=Meenakshi+Amman+Temple", nearby: "Pudhu Mandapam" },
        { src: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80", category: "Historical Places", title: "Thirumalai Nayakkar Palace", desc: "A 17th-century palace built by King Thirumalai Nayak, featuring giant pillars.", loc: "2 km from Temple", map: "https://maps.google.com/?q=Thirumalai+Nayakkar+Palace", nearby: "Teppakulam" },
        { src: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80", category: "Local Food", title: "Madurai Jigarthanda Special", desc: "A famous cold beverage made of condensed milk, almond gum, sarsaparilla syrup, and ice cream.", loc: "Bazaar Road", map: "https://maps.google.com/?q=Madurai+Jigarthanda", nearby: "Gandhi Museum" }
      ];
    }

    // Custom curated images for Chennai
    if (id === "chennai") {
      return [
        { src: "https://images.unsplash.com/photo-1596422846543-c5c6ff18c1e7?auto=format&fit=crop&w=800&q=80", category: "Beaches", title: "Marina Beach Sunrise", desc: "The longest natural urban beach in the country, stretching along the Bay of Bengal.", loc: "Chennai Coast", map: "https://maps.google.com/?q=Marina+Beach", nearby: "Light House" },
        { src: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80", category: "Temples", title: "Mylapore Kapaleeshwarar Temple", desc: "An active Shiva temple built in Dravidian style architecture.", loc: "Mylapore", map: "https://maps.google.com/?q=Kapaleeshwarar+Temple", nearby: "Santhome Cathedral" },
        { src: "https://images.unsplash.com/photo-1616788494707-ec28f08d05a1?auto=format&fit=crop&w=800&q=80", category: "Historical Places", title: "Fort St. George Museum", desc: "A historic British fortress now housing relics, weapons, and paintings.", loc: "Rajaji Salai", map: "https://maps.google.com/?q=Fort+St.+George", nearby: "Chennai Port" }
      ];
    }

    // Hash-based unique image loader for other districts to prevent duplicate images
    const charSum = id.split("").reduce((sum, c) => sum + c.charCodeAt(0), 0);
    const districtCategories = ["Tourist Places", "Nature", "Temples", "Waterfalls", "Beaches", "Lakes", "Local Food", "Culture"];
    
    return Array.from({ length: 6 }).map((_, idx) => {
      const imgIdx = (charSum + idx * 7) % HERITAGE_IMAGES.length;
      const cat = districtCategories[(charSum + idx) % districtCategories.length];
      return {
        src: HERITAGE_IMAGES[imgIdx],
        category: cat,
        title: `${cat} Spot in ${district.name}`,
        desc: `A highly scenic and real landmark displaying the traditional ${cat.toLowerCase()} in the region of ${district.name}.`,
        loc: `${district.name} Rural`,
        map: `https://maps.google.com/?q=${district.name}+${cat}`,
        nearby: "District Central Stand"
      };
    });
  };

  const galleryItems = getDistrictGallery();

  // Filter gallery items based on selection
  const filteredGallery = galleryCategory === "All"
    ? galleryItems
    : galleryItems.filter(item => item.category === galleryCategory);

  // Dynamic seasonal advisory logic based on attraction category
  const getAttractionBestTime = (category: string) => {
    const cat = category.toLowerCase();
    if (cat.includes("hill") || cat.includes("mountain") || cat.includes("lake")) {
      return "April to June (Summer) & Sep to Nov";
    } else if (cat.includes("beach") || cat.includes("coast")) {
      return "November to February (Winter)";
    } else if (cat.includes("waterfall") || cat.includes("river")) {
      return "August to December (Post-Monsoon)";
    }
    return "October to March (Pleasant Weather)";
  };

  // Translations
  const t = {
    en: {
      back: "Back to Explore List",
      overview: "Overview",
      media: "Virtual View",
      gallery: "District Gallery",
      attractions: "Top Attractions",
      stays: "Hotels & Stays",
      buses: "Direct Buses",
      quickFacts: "Quick District Facts",
      bestTime: "Best Travel Season",
      timings: "Visitor Timings",
      entryFee: "Avg. Entry Charges",
      safetyTips: "Travel Guidelines",
      emergency: "Emergency Helplines",
      addExpense: "+ Add Expense",
      bookNow: "Reserve Stay"
    },
    ta: {
      back: "பட்டியலுக்கு திரும்பு",
      overview: "கண்ணோட்டம்",
      media: "விர்ச்சுவல் காட்சி",
      gallery: "புகைப்பட தொகுப்பு",
      attractions: "சிறந்த இடங்கள்",
      stays: "ஹோட்டல்கள்",
      buses: "பேருந்துகள்",
      quickFacts: "மாவட்ட தகவல்கள்",
      bestTime: "செல்ல சிறந்த காலம்",
      timings: "நேரங்கள்",
      entryFee: "நுழைவு கட்டணம்",
      safetyTips: "பாதுகாப்பு குறிப்புகள்",
      emergency: "அவசர எண்கள்",
      addExpense: "+ செலவை கூட்டு",
      bookNow: "முன்பதிவு"
    }
  }[lang];

  return (
    <div className="flex flex-col gap-6 text-left w-full text-slate-800 bg-slate-50 min-h-screen p-4 md:p-6 font-sans">
      
      {/* Back link */}
      <button
        onClick={() => setSelectedDistrictId("")}
        className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1.5 hover:underline cursor-pointer font-black uppercase tracking-wider"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> {t.back}
      </button>

      {/* Hero Banner Section */}
      <div className="relative rounded-3xl p-6 md:p-10 overflow-hidden min-h-80 flex flex-col justify-end bg-slate-900 border border-slate-200 shadow-sm animate-fade-in">
        <img
          src={district.heroImage}
          alt={district.name}
          className="absolute inset-0 w-full h-full object-cover object-top opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
        
        <div className="relative z-10 max-w-2xl text-left">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[9px] bg-blue-600 text-white font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
              Explore TN Portal
            </span>
            <span className="text-[9px] bg-white/10 backdrop-blur-md text-blue-300 border border-blue-450/20 font-black uppercase tracking-widest px-2.5 py-1 rounded-full flex items-center gap-1">
              ★ 4.8 Traveler Rating
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-wide">{district.name}</h2>
          <p className="text-xs text-slate-350 mt-3 leading-relaxed line-clamp-3">
            {district.history}
          </p>
        </div>

        {/* Favorite toggle */}
        <button
          onClick={(e) => toggleFavorite(district.id, e)}
          className="absolute top-4 right-4 z-10 p-2.5 bg-white/90 rounded-xl hover:scale-105 transition-all border border-slate-200 cursor-pointer shadow"
        >
          <Heart className={`w-5 h-5 ${favorites.includes(district.id) ? "text-red-500 fill-current" : "text-slate-400"}`} />
        </button>
      </div>

      {/* Tabs navigation */}
      <div className="flex gap-2 border-b overflow-x-auto pb-2 border-slate-200 scrollbar-thin">
        {[
          { id: "overview", label: t.overview, icon: "🏛️" },
          { id: "media", label: t.media, icon: "📹" },
          { id: "gallery", label: t.gallery, icon: "🖼️" },
          { id: "attractions", label: t.attractions, icon: "🗺️" },
          { id: "hotels", label: t.stays, icon: "🏨" },
          { id: "bus", label: t.buses, icon: "🚌" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 text-xs font-black rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? "bg-blue-600 text-white shadow"
                : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-100"
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tabs Split pane grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Side Content (Overview, attractions list) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* TAB: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              
              {/* Overview Details Cards */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
                <span className="text-[10px] uppercase font-black text-slate-400 tracking-wider block border-b pb-2">District History</span>
                <p className="text-xs leading-relaxed text-slate-600">{district.history}</p>
                
                <div className="pt-3 border-t border-slate-100">
                  <span className="text-[10px] uppercase font-black text-slate-400 block mb-1">Culture & Artforms</span>
                  <p className="text-xs leading-relaxed text-slate-600">{district.culture}</p>
                </div>
              </div>

              {/* Local Cuisines */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
                <h3 className="text-sm font-black border-b pb-2 flex items-center gap-2 text-slate-900 border-slate-200">
                  <Utensils className="w-4 h-4 text-blue-600" /> Culinary Specialties
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Indulge in the aromatic flavors of {district.name}. Famous local foods to try:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {district.famousFoods.split(",").map((food, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-3">
                      <span className="text-lg">🍲</span>
                      <div>
                        <strong className="text-xs text-slate-800 block">{food.trim()}</strong>
                        <span className="text-[8px] text-slate-400 font-bold block uppercase mt-0.5">Authentic local taste</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bazaars and Shopping */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
                <h3 className="text-sm font-black border-b pb-2 flex items-center gap-2 text-slate-900 border-slate-200">
                  <ShoppingBag className="w-4 h-4 text-blue-600" /> Souvenirs & Shopping spots
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block mb-2">Must Buy Items</span>
                    <ul className="space-y-1.5 text-slate-600 font-medium">
                      <li>• Traditional handloom clothes & silks</li>
                      <li>• Unique clay pottery & wood crafts</li>
                      <li>• Fine organic tea dust & spices</li>
                    </ul>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block mb-2">Famous Bazaars</span>
                    <ul className="space-y-1.5 text-slate-600 font-medium">
                      <li>🛍️ Central Shopping Market Street</li>
                      <li>🛍️ Local Cooperative Crafts Emporium</li>
                      <li>🛍️ Town Entrance Handicrafts Alley</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Verified Traveler Reviews */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4 text-xs">
                <h3 className="text-sm font-black border-b pb-2 text-slate-900 border-slate-200">Verified Visitor Reviews</h3>
                <div className="space-y-4">
                  {districtReviews.map((rev, idx) => (
                    <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col sm:flex-row gap-4">
                      <div className="flex items-center sm:items-start gap-3 flex-shrink-0">
                        <img src={rev.avatar} alt={rev.name} className="w-9 h-9 rounded-full object-cover border border-blue-100" />
                        <div>
                          <strong className="font-bold text-slate-800 block text-xs">{rev.name}</strong>
                          <span className="text-[8px] text-slate-400 font-bold block mt-0.5">{rev.date}</span>
                        </div>
                      </div>
                      <div className="flex-grow">
                        <div className="flex text-amber-500 text-[10px] mb-1.5">
                          {"★".repeat(rev.rating)}
                        </div>
                        <p className="text-slate-600 leading-relaxed font-medium">"{rev.text}"</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB: MEDIA & DRONE SIMULATION */}
          {activeTab === "media" && (
            <div className="space-y-6">
              
              {/* 360 Panorama Canvas */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
                <div className="flex justify-between items-center pb-2 border-b">
                  <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                    <Camera className="w-4 h-4 text-blue-600" /> 360° Virtual Panorama Tour
                  </h3>
                  <span className="text-[9px] bg-slate-100 border text-slate-500 font-mono px-2 py-0.5 rounded font-bold uppercase">
                    Heading: {headingDegrees}° {headingDegrees < 90 || headingDegrees > 270 ? "North" : "South"}
                  </span>
                </div>
                
                <p className="text-[10px] text-slate-450 leading-relaxed">
                  Pan left/right on your desktop (mouse drag) or mobile screen to preview the scenic landmark panorama.
                </p>

                <div
                  onMouseDown={handlePanStart}
                  onMouseMove={handlePanMove}
                  onMouseUp={handlePanEnd}
                  onMouseLeave={handlePanEnd}
                  onTouchStart={handlePanStart}
                  onTouchMove={handlePanMove}
                  onTouchEnd={handlePanEnd}
                  style={{
                    backgroundImage: `url(${district.heroImage})`,
                    backgroundPositionX: `${panPosition}px`,
                    backgroundSize: "cover"
                  }}
                  className="h-80 w-full rounded-2xl border border-slate-100 shadow-inner flex items-center justify-between p-4 cursor-ew-resize relative select-none"
                >
                  <div className="absolute inset-0 bg-black/15 pointer-events-none rounded-2xl"></div>
                  
                  {/* Compass Telemetry overlay */}
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/95 border border-slate-200 rounded-xl px-4 py-2 flex items-center gap-4 text-[10px] font-mono shadow-md">
                    <span className={headingDegrees > 330 || headingDegrees < 30 ? "text-blue-600 font-bold" : "text-slate-400"}>N</span>
                    <span className={headingDegrees > 60 && headingDegrees < 120 ? "text-slate-700 font-bold" : "text-slate-400"}>E</span>
                    <span className={headingDegrees > 150 && headingDegrees < 210 ? "text-slate-700 font-bold" : "text-slate-400"}>S</span>
                    <span className={headingDegrees > 240 && headingDegrees < 300 ? "text-slate-700 font-bold" : "text-slate-400"}>W</span>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-slate-700 font-black border cursor-pointer select-none">
                    &larr;
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-slate-700 font-black border cursor-pointer select-none">
                    &rarr;
                  </div>
                </div>
              </div>

              {/* Drone simulator panel */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
                <div className="flex justify-between items-center pb-2 border-b">
                  <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                    <Video className="w-4 h-4 text-blue-600" /> Interactive Drone Video Feed
                  </h3>
                  <span className={`text-[9px] px-2.5 py-0.5 rounded-full font-black uppercase ${dronePlaying ? "bg-emerald-500 text-white animate-pulse" : "bg-slate-200 text-slate-500"}`}>
                    {dronePlaying ? "REC LIVE" : "TELEMETRY STANDBY"}
                  </span>
                </div>

                <div className="relative rounded-2xl overflow-hidden h-96 border bg-black shadow-inner">
                  {dronePlaying ? (
                    <img src={district.heroImage} alt="Drone Feed" className="w-full h-full object-cover opacity-75" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 text-xs">
                      <span className="text-4xl mb-2">📡</span>
                      <span>Drone Feed Connection Suspended</span>
                    </div>
                  )}

                  {/* Telemetry telepathy HUD overlay */}
                  <div className="absolute inset-0 border border-white/5 pointer-events-none p-4 font-mono text-[9px] text-blue-400 flex flex-col justify-between select-none">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                        <div>ALTITUDE: {droneAltitude}m</div>
                        <div>SPEED: {droneSpeed} km/h</div>
                        <div>HEADING: {droneHeading}°</div>
                        <div>SATELLITES: 12 GPS</div>
                      </div>
                      <div className="space-y-1 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800 text-right">
                        <div>BATTERY: {droneBattery}%</div>
                        <div>SIGNAL: 98% (STRONG)</div>
                        <div>MODE: {droneMode}</div>
                      </div>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                      <div className="w-40 h-40 border border-blue-400 rounded-full flex items-center justify-center border-dashed">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      </div>
                    </div>

                    <div className="flex justify-between items-end bg-slate-950/80 p-2 rounded-lg border border-slate-850">
                      <span>LOCATION: {district.name.toUpperCase()} AIRSPACE MONITOR</span>
                      <span>TIME: 00:14:52</span>
                    </div>
                  </div>

                  {/* Drone HUD Controls overlay */}
                  <div className="absolute bottom-14 left-4 right-4 z-10 flex gap-2 justify-center">
                    <button
                      onClick={() => setDronePlaying(!dronePlaying)}
                      className="px-3.5 py-1.5 bg-slate-950/80 border border-slate-800 hover:bg-slate-900 rounded-xl text-[10px] font-black uppercase text-white cursor-pointer shadow"
                    >
                      {dronePlaying ? "Pause Video" : "Start Live Feed"}
                    </button>
                    <button
                      onClick={() => setDroneAltitude((a) => Math.min(250, a + 10))}
                      disabled={!dronePlaying}
                      className="px-3 py-1.5 bg-slate-950/80 border border-slate-850 hover:bg-slate-900 rounded-xl text-[9px] font-bold text-slate-350 disabled:opacity-40 cursor-pointer shadow"
                    >
                      Ascend (+10m)
                    </button>
                    <button
                      onClick={() => setDroneAltitude((a) => Math.max(20, a - 10))}
                      disabled={!dronePlaying}
                      className="px-3 py-1.5 bg-slate-950/80 border border-slate-850 hover:bg-slate-900 rounded-xl text-[9px] font-bold text-slate-350 disabled:opacity-40 cursor-pointer shadow"
                    >
                      Descend (-10m)
                    </button>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB: VISUAL GALLERY */}
          {activeTab === "gallery" && (
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-6">
              
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pb-2 border-b">
                <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                  <Camera className="w-4 h-4 text-blue-600" /> Photo Galleries
                </h3>
                
                {/* Layout view selectors */}
                <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl w-fit">
                  <button
                    onClick={() => setGalleryLayout("grid")}
                    className={`p-1.5 rounded-lg cursor-pointer ${
                      galleryLayout === "grid" ? "bg-white text-blue-600 shadow-sm" : "text-slate-450 hover:text-slate-700"
                    }`}
                    title="Grid view"
                  >
                    <Grid className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setGalleryLayout("masonry")}
                    className={`p-1.5 rounded-lg cursor-pointer ${
                      galleryLayout === "masonry" ? "bg-white text-blue-600 shadow-sm" : "text-slate-450 hover:text-slate-700"
                    }`}
                    title="Masonry view"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setGalleryLayout("slider")}
                    className={`p-1.5 rounded-lg cursor-pointer ${
                      galleryLayout === "slider" ? "bg-white text-blue-600 shadow-sm" : "text-slate-450 hover:text-slate-700"
                    }`}
                    title="Slider View"
                  >
                    <List className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Gallery category filters */}
              <div className="flex gap-1.5 overflow-x-auto pb-1.5 scrollbar-thin">
                {["All", "Tourist Places", "Nature", "Temples", "Waterfalls", "Beaches", "Mountains", "Lakes", "Local Food", "Culture"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setGalleryCategory(cat)}
                    className={`px-3 py-1.5 text-[10px] font-black rounded-full border transition-all cursor-pointer whitespace-nowrap ${
                      galleryCategory === cat
                        ? "bg-blue-600 text-white border-blue-650"
                        : "bg-slate-50 text-slate-550 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Dynamic gallery list layout view rendering */}
              {filteredGallery.length === 0 ? (
                <p className="text-xs text-slate-450 py-8 text-center">No images found matching this category filter.</p>
              ) : galleryLayout === "masonry" ? (
                // MASONRY COLUMNS VIEW
                <div className="columns-2 sm:columns-3 gap-4 space-y-4 animate-fade-in">
                  {filteredGallery.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedGalleryItem(item)}
                      className="relative rounded-2xl overflow-hidden cursor-zoom-in group shadow-sm border border-slate-200 break-inside-avoid block"
                    >
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        className="w-full object-cover rounded-2xl group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/35 transition-all flex flex-col justify-end p-3 opacity-0 group-hover:opacity-100">
                        <span className="text-[8px] bg-blue-600 text-white font-bold px-1.5 py-0.5 rounded w-fit uppercase">{item.category}</span>
                        <strong className="text-white text-[11px] block mt-1 font-bold">{item.title}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              ) : galleryLayout === "slider" ? (
                // HORIZONTAL SLIDER VIEW
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin animate-fade-in">
                  {filteredGallery.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedGalleryItem(item)}
                      className="relative rounded-2xl overflow-hidden h-64 w-80 flex-shrink-0 cursor-zoom-in group shadow border border-slate-200"
                    >
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
                        <span className="text-[8px] bg-blue-600 text-white font-bold px-1.5 py-0.5 rounded w-fit uppercase">{item.category}</span>
                        <strong className="text-white text-xs block mt-1.5 font-bold">{item.title}</strong>
                        <p className="text-[9px] text-slate-300 mt-1 line-clamp-2">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                // STANDARD GRID VIEW
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 animate-fade-in">
                  {filteredGallery.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedGalleryItem(item)}
                      className="relative rounded-2xl overflow-hidden h-40 border border-slate-200 cursor-zoom-in group shadow-sm"
                    >
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/35 transition-all flex flex-col justify-end p-3 opacity-0 group-hover:opacity-100">
                        <span className="text-[8px] bg-blue-600 text-white font-bold px-1.5 py-0.5 rounded w-fit uppercase">{item.category}</span>
                        <strong className="text-white text-[11px] block mt-1 font-bold">{item.title}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

          {/* TAB: ATTRACTIONS CARD VIEW */}
          {activeTab === "attractions" && (
            <div className="space-y-4 text-left">
              <h3 className="text-sm font-black text-slate-900 border-b pb-2 mb-4 border-slate-200">
                🗺️ Famous Attractions & Landmarks
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {attractions.map((att) => (
                  <div
                    key={att.id}
                    className="bg-white border border-slate-200 rounded-3xl overflow-hidden flex flex-col hover:shadow-lg transition-all"
                    style={{ minHeight: 380 }}
                  >
                    <div className="relative h-48 overflow-hidden flex-shrink-0">
                      <img src={att.image} alt={att.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      
                      <span className="absolute top-3 right-3 text-[8px] px-2 py-0.5 rounded-full font-black bg-blue-600 text-white uppercase">
                        {att.category}
                      </span>
                      
                      <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white">
                        <span className="text-amber-400">{"★".repeat(Math.floor(att.rating))}</span>
                        <span className="text-[9px] font-bold opacity-90">{att.rating}</span>
                      </div>
                    </div>

                    <div className="p-4 flex flex-col justify-between flex-1 text-xs">
                      <div>
                        <h4 className="text-xs font-black text-slate-950 leading-tight">{att.name}</h4>
                        <p className="text-[10px] text-slate-500 mt-2 line-clamp-3 leading-relaxed">{att.description}</p>
                      </div>

                      <div className="space-y-2 border-t pt-3 mt-3 border-slate-100 text-[10px] text-slate-500 font-medium">
                        <div className="flex justify-between">
                          <span>Opening Hours:</span> <strong>{att.openingTime} – {att.closingTime}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Entry Fee:</span> <strong>{att.entryFee}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Center Distance:</span> <strong>{att.travelTime}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Best Time:</span> <strong>{getAttractionBestTime(att.category)}</strong>
                        </div>
                      </div>

                      <div className="flex gap-2 justify-between items-center mt-4 pt-3 border-t border-slate-100">
                        <button
                          onClick={() => setSelectedAttraction(att)}
                          className="px-3.5 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 font-black rounded-lg text-[9px] uppercase cursor-pointer"
                        >
                          Explore More
                        </button>
                        <a
                          href={att.mapsUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[9px] font-bold text-blue-600 hover:underline"
                        >
                          📍 Map View &rarr;
                        </a>
                      </div>

                    </div>

                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: HOTELS RESERVATIONS */}
          {activeTab === "hotels" && (
            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-900 text-left pb-2 border-b border-slate-200">
                🏨 Stays & Hotel Accommodations
              </h3>

              {(() => {
                const districtHotels = hotels.filter(h => h.districtId === district.id);
                const displayHotels = districtHotels.length > 0 ? districtHotels : [
                  { id: "dh-1", name: `${district.name} Heritage Garden Residency`, pricePerNight: 3200, rating: 4.6, amenities: "WiFi, AC, Breakfast, Parking", description: "Conveniently located near top temples and tourist places." },
                  { id: "dh-2", name: `Premium Grand ${district.name} Palace Inn`, pricePerNight: 6500, rating: 4.8, amenities: "WiFi, Pool, AC, Spa, Restaurant, Gym", description: "Luxury heritage stay with authentic Tamil cuisine meals." },
                  { id: "dh-3", name: `Vasantham Travelers Lodge`, pricePerNight: 1200, rating: 4.2, amenities: "WiFi, AC, Parking", description: "Extremely affordable clean rooms ideal for backpackers." }
                ];

                return displayHotels.map(h => (
                  <div key={h.id} className="bg-white border border-slate-200 p-4 rounded-3xl flex flex-col sm:flex-row gap-4 hover:shadow-lg transition-all">
                    <div className="w-full sm:w-36 h-28 rounded-2xl overflow-hidden flex-shrink-0 bg-slate-100 border">
                      <img src={h.image || "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=300&q=80"} alt={h.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow flex flex-col justify-between text-left text-xs">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="text-xs font-black text-slate-900 leading-tight">{h.name}</h4>
                          <span className="text-amber-500 font-bold">★ {h.rating}</span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">{h.description}</p>
                        <div className="flex flex-wrap gap-1 mt-2.5">
                          {h.amenities.split(",").map((am: string, idx: number) => (
                            <span key={idx} className="text-[8px] px-1.5 py-0.5 rounded bg-slate-100 border text-slate-500 font-semibold uppercase">
                              {am.trim()}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-slate-100">
                        <strong className="text-blue-600 font-mono font-bold text-sm">₹{h.pricePerNight || (h as any).price}/night</strong>
                        <button
                          onClick={() => handleBookHotel({ ...h, districtId: district.id } as any)}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-black text-[9px] rounded-xl transition-all cursor-pointer uppercase tracking-wider shadow"
                        >
                          {t.bookNow}
                        </button>
                      </div>
                    </div>
                  </div>
                ));
              })()}
            </div>
          )}

          {/* TAB: EXPRESS COACHES */}
          {activeTab === "bus" && (
            <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm space-y-4 text-left">
              <h3 className="text-sm font-black border-b pb-2 text-slate-900 border-slate-200">🚌 TNSTC Express Buses</h3>
              <p className="text-xs leading-relaxed text-slate-550">
                Direct public TNSTC sleeper and private luxury coaches run daily services from all major junctions.
              </p>

              <div className="p-4 rounded-2xl bg-slate-50 border space-y-3 border-slate-150">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="text-[9px] uppercase tracking-widest font-black text-slate-400 block mb-1">Departure Origin</label>
                    <select value={busFrom} onChange={(e) => setBusFrom(e.target.value)} className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200 bg-white">
                      <option value="Chennai">Chennai Central Hub</option>
                      <option value="Madurai">Madurai Mattuthavani Hub</option>
                      <option value="Coimbatore">Coimbatore Gandhipuram Hub</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[9px] uppercase tracking-widest font-black text-slate-400 block mb-1">Destination</label>
                    <input type="text" readOnly value={district.name} className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200 bg-slate-100 text-slate-500 font-medium" />
                  </div>
                </div>

                <button
                  onClick={() => {
                    setBusTo(district.name);
                    setActiveSection("bus");
                  }}
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-xl transition-all cursor-pointer uppercase tracking-wider"
                >
                  Search Active Coaches
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Right Side Info Panels (Facts, emergency numbers) */}
        <div className="flex flex-col gap-6">
          
          {/* Quick Statistics facts card */}
          <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm text-xs text-left border-l-4 border-blue-500 space-y-4 animate-fade-in">
            <h4 className="font-black text-slate-900 border-b pb-2 uppercase tracking-wider flex items-center gap-1.5 border-slate-100">
              <Info className="w-4 h-4 text-blue-600" /> District Overview
            </h4>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-450 font-bold">👥 Population:</span>
                <strong className="text-slate-800 font-mono">{facts.population}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-450 font-bold">📏 Total Area:</span>
                <strong className="text-slate-800 font-mono">{facts.area}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-450 font-bold">⛅ Climate Range:</span>
                <strong className="text-slate-800">{district.climate}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-450 font-bold">🗓️ Best Season:</span>
                <strong className="text-slate-800">{district.bestTime}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-450 font-bold">🍲 Famous Foods:</span>
                <strong className="text-slate-800 text-right">{district.famousFoods.split(",")[0].trim()}</strong>
              </div>
              
              <div className="border-t pt-3.5 space-y-2 border-slate-100">
                <div>
                  <span className="text-[9px] uppercase font-black text-slate-400 block mb-0.5">Famous For</span>
                  <p className="text-slate-650 leading-relaxed font-medium text-[11px]">{facts.famousFor}</p>
                </div>
                <div>
                  <span className="text-[9px] uppercase font-black text-slate-400 block mb-0.5">✈️ Nearest Airport</span>
                  <strong className="text-slate-800 leading-snug block text-[11px]">{facts.nearestAirport}</strong>
                </div>
                <div>
                  <span className="text-[9px] uppercase font-black text-slate-400 block mb-0.5">🚆 Nearest Railway Junction</span>
                  <strong className="text-slate-800 leading-snug block text-[11px]">{facts.nearestRailwayStation}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency support contacts */}
          <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm text-xs text-left border-l-4 border-red-500 space-y-4 animate-fade-in">
            <h4 className="font-black text-slate-900 border-b pb-2 uppercase tracking-wider flex items-center gap-1.5 border-slate-100">
              <Phone className="w-4 h-4 text-red-500 animate-bounce" /> Traveler Helplines
            </h4>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Active medical support, tourism board desk, and police HQ contacts in {district.name}:
            </p>

            <div className="space-y-2 pt-1 font-mono">
              <div className="p-2 bg-slate-50 rounded-lg border border-slate-150 flex justify-between">
                <span className="font-bold text-slate-600">Tourism Support desk</span>
                <span className="text-red-600 font-bold">+91-44-25307821</span>
              </div>
              <div className="p-2 bg-slate-50 rounded-lg border border-slate-150 flex justify-between">
                <span className="font-bold text-slate-600">District Police HQ</span>
                <span className="text-red-600 font-bold">100 / 0423-2444021</span>
              </div>
              <div className="p-2 bg-slate-50 rounded-lg border border-slate-150 flex justify-between">
                <span className="font-bold text-slate-600">Medical Ambulance</span>
                <span className="text-red-600 font-bold">108 / 0423-2444001</span>
              </div>
            </div>
          </div>

          {/* Guidelines checklist */}
          <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm text-xs text-left border-l-4 border-blue-600 space-y-3 animate-fade-in">
            <h3 className="font-black border-b pb-2 uppercase tracking-wider text-slate-900 border-slate-100">💡 Travel Guidelines</h3>
            <ul className="space-y-2 text-[11px] text-slate-600 font-medium">
              <li className="flex items-start gap-1.5 leading-relaxed">
                <span className="text-blue-600 font-bold">✓</span>
                <span><strong>Temples Dressing:</strong> Modest traditional attire is recommended for heritage temple entries.</span>
              </li>
              <li className="flex items-start gap-1.5 leading-relaxed">
                <span className="text-blue-600 font-bold">✓</span>
                <span><strong>Hydration:</strong> Keep water bottles handy. Summer and coastal heat indices can be highly humid.</span>
              </li>
              <li className="flex items-start gap-1.5 leading-relaxed">
                <span className="text-blue-600 font-bold">✓</span>
                <span><strong>Hired Transport:</strong> Agree on taxi/auto-rickshaw pricing beforehand or book app-based rides.</span>
              </li>
            </ul>
          </div>

        </div>

      </div>

      {/* LIGHTBOX DETAILED PREVIEW MODAL */}
      {selectedGalleryItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/98 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full max-h-[90vh] shadow-2xl flex flex-col md:flex-row relative text-left">
            
            {/* Close */}
            <button
              onClick={() => setSelectedGalleryItem(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full cursor-pointer shadow"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            {/* Large Image Area */}
            <div className="md:w-3/5 bg-black flex items-center justify-center relative min-h-64">
              <img
                src={selectedGalleryItem.src}
                alt={selectedGalleryItem.title}
                className="max-h-[60vh] md:max-h-[85vh] w-full object-contain"
              />
              <button
                onClick={() => {
                  const img = document.querySelector(".lightbox-img");
                  if (img) img.requestFullscreen().catch(err => console.error(err));
                }}
                className="absolute bottom-4 right-4 p-2 bg-black/60 text-white rounded-lg hover:bg-black/80 cursor-pointer"
                title="View Fullscreen"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Sidebar Details Area */}
            <div className="md:w-2/5 p-6 flex flex-col justify-between text-xs text-slate-600 overflow-y-auto">
              <div className="space-y-4">
                <span className="text-[9px] bg-blue-50 text-blue-700 font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {selectedGalleryItem.category}
                </span>
                <h4 className="text-base font-black text-slate-900 leading-tight">{selectedGalleryItem.title}</h4>
                <p className="leading-relaxed mt-2">{selectedGalleryItem.desc}</p>
                
                <div className="space-y-2.5 border-t pt-3.5 border-slate-100 font-medium">
                  <div>
                    <span className="text-[8px] uppercase font-black text-slate-400 block">Landmark Location</span>
                    <strong className="text-slate-800">📍 {selectedGalleryItem.loc}</strong>
                  </div>
                  <div>
                    <span className="text-[8px] uppercase font-black text-slate-400 block">Nearby Attractions</span>
                    <strong className="text-slate-800">✨ {selectedGalleryItem.nearby}</strong>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t mt-4 border-slate-100">
                <a
                  href={selectedGalleryItem.map}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl text-center block uppercase tracking-wider shadow cursor-pointer text-[10px]"
                >
                  🗺️ View Google Maps Position
                </a>

                <div className="flex gap-2 text-[10px]">
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(selectedGalleryItem.map);
                      alert("Coordinates share link copied!");
                    }}
                    className="flex-grow py-2 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-600 font-bold rounded-xl cursor-pointer"
                  >
                    🔗 Copy Link
                  </button>
                  <button
                    onClick={() => toggleFavorite(district.id)}
                    className="flex-grow py-2 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-655 font-bold rounded-xl cursor-pointer flex items-center justify-center gap-1"
                  >
                    <Heart className={`w-3.5 h-3.5 ${favorites.includes(district.id) ? "text-red-500 fill-current" : "text-slate-400"}`} />
                    <span>Favorite</span>
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* TOP ATTRACTION EXPLORE MORE DETAILS MODAL */}
      {selectedAttraction && (
        <div className="fixed inset-0 z-50 bg-slate-950/98 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full shadow-2xl relative text-left">
            
            <button
              onClick={() => setSelectedAttraction(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full cursor-pointer shadow"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            <div className="h-64 overflow-hidden relative">
              <img src={selectedAttraction.image} alt={selectedAttraction.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
              <span className="absolute top-3 right-3 text-[9px] px-2.5 py-0.5 rounded-full font-black bg-blue-600 text-white uppercase">
                {selectedAttraction.category}
              </span>
              <h3 className="absolute bottom-3 left-3 text-lg font-black text-white">{selectedAttraction.name}</h3>
            </div>

            <div className="p-6 space-y-4 text-xs text-slate-600">
              <p className="leading-relaxed font-medium">{selectedAttraction.description}</p>
              
              <div className="grid grid-cols-2 gap-4 border-t pt-3.5 border-slate-100 font-medium">
                <div>
                  <span className="text-[9px] uppercase font-black text-slate-400 block">Sightseeing Charge</span>
                  <strong className="text-slate-800 text-xs">{selectedAttraction.entryFee}</strong>
                </div>
                <div>
                  <span className="text-[9px] uppercase font-black text-slate-400 block">Timings</span>
                  <strong className="text-slate-800 text-xs">{selectedAttraction.openingTime} – {selectedAttraction.closingTime}</strong>
                </div>
                <div>
                  <span className="text-[9px] uppercase font-black text-slate-400 block">Center Distance</span>
                  <strong className="text-slate-800 text-xs">{selectedAttraction.travelTime}</strong>
                </div>
                <div>
                  <span className="text-[9px] uppercase font-black text-slate-400 block">Recommended Season</span>
                  <strong className="text-slate-800 text-xs">{getAttractionBestTime(selectedAttraction.category)}</strong>
                </div>
              </div>

              {selectedAttraction.thingsToDo && (
                <div className="border-t pt-3 border-slate-100">
                  <span className="text-[9px] uppercase font-black text-slate-400 block mb-1">Things to Do & Experience</span>
                  <p className="leading-relaxed text-slate-550">{selectedAttraction.thingsToDo}</p>
                </div>
              )}

              {selectedAttraction.nearbyAttractions && (
                <div className="border-t pt-3 border-slate-100">
                  <span className="text-[9px] uppercase font-black text-slate-400 block mb-1">Nearby Landmarks</span>
                  <p className="leading-relaxed text-slate-550">{selectedAttraction.nearbyAttractions}</p>
                </div>
              )}

              <div className="flex gap-2 justify-end border-t pt-4 mt-2 border-slate-100">
                <a
                  href={selectedAttraction.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl text-xs uppercase tracking-wider shadow cursor-pointer text-center block"
                >
                  🗺️ View GPS Directions
                </a>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
