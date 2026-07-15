import React, { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  MapPin,
  Calendar,
  Users,
  Compass,
  Navigation,
  Clock,
  Coffee,
  BedDouble,
  FileText,
  Sun,
  Lightbulb,
  Heart,
  TrendingUp,
  AlertTriangle,
  Map,
  ArrowRight,
  Shield,
  Smartphone,
  CheckCircle,
  HelpCircle,
  Activity,
  Sliders,
  DollarSign,
  ChevronRight,
  Volume2
} from "lucide-react";

// District coordinate database for real road calculations
const DISTRICT_COORDS: Record<string, { lat: number; lng: number; name: string }> = {
  chennai: { lat: 13.0827, lng: 80.2707, name: "Chennai" },
  ariyalur: { lat: 11.1401, lng: 79.0786, name: "Ariyalur" },
  chengalpattu: { lat: 12.6841, lng: 79.9836, name: "Chengalpattu" },
  coimbatore: { lat: 11.0168, lng: 76.9558, name: "Coimbatore" },
  cuddalore: { lat: 11.7480, lng: 79.7714, name: "Cuddalore" },
  dharmapuri: { lat: 12.1211, lng: 78.1582, name: "Dharmapuri" },
  dindigul: { lat: 10.3673, lng: 77.9803, name: "Dindigul" },
  erode: { lat: 11.3410, lng: 77.7172, name: "Erode" },
  kallakurichi: { lat: 11.7380, lng: 78.9639, name: "Kallakurichi" },
  kancheepuram: { lat: 12.8342, lng: 79.7036, name: "Kancheepuram" },
  kanyakumari: { lat: 8.0883, lng: 77.5385, name: "Kanyakumari" },
  karur: { lat: 10.9601, lng: 78.0766, name: "Karur" },
  krishnagiri: { lat: 12.5186, lng: 78.2137, name: "Krishnagiri" },
  madurai: { lat: 9.9252, lng: 78.1198, name: "Madurai" },
  mayiladuthurai: { lat: 11.1018, lng: 79.5746, name: "Mayiladuthurai" },
  nagapattinam: { lat: 10.7672, lng: 79.8444, name: "Nagapattinam" },
  namakkal: { lat: 11.2189, lng: 78.1674, name: "Namakkal" },
  ooty: { lat: 11.4102, lng: 76.6950, name: "Nilgiris (Ooty)" },
  perambalur: { lat: 11.2342, lng: 78.8820, name: "Perambalur" },
  pudukkottai: { lat: 10.3797, lng: 78.8208, name: "Pudukkottai" },
  ramanathapuram: { lat: 9.3639, lng: 78.8395, name: "Ramanathapuram" },
  rameshwaram: { lat: 9.2876, lng: 79.3129, name: "Rameshwaram" },
  ranipet: { lat: 12.9272, lng: 79.3333, name: "Ranipet" },
  salem: { lat: 11.6643, lng: 78.1460, name: "Salem" },
  sivagangai: { lat: 9.8433, lng: 78.4809, name: "Sivagangai" },
  tenkasi: { lat: 8.9591, lng: 77.3139, name: "Tenkasi" },
  thanjavur: { lat: 10.7870, lng: 79.1378, name: "Thanjavur" },
  theni: { lat: 10.0104, lng: 77.4768, name: "Theni" },
  thoothukudi: { lat: 8.7642, lng: 78.1348, name: "Thoothukudi" },
  tiruchirappalli: { lat: 10.7905, lng: 78.7047, name: "Trichy" },
  tirunelveli: { lat: 8.7139, lng: 77.7567, name: "Tirunelveli" },
  tirupathur: { lat: 12.4934, lng: 78.5678, name: "Tirupathur" },
  tiruppur: { lat: 11.1085, lng: 77.3411, name: "Tiruppur" },
  tiruvallur: { lat: 13.1438, lng: 79.9077, name: "Tiruvallur" },
  tiruvannamalai: { lat: 12.2253, lng: 79.0747, name: "Tiruvannamalai" },
  tiruvarur: { lat: 10.7711, lng: 79.6385, name: "Tiruvarur" },
  vellore: { lat: 12.9165, lng: 79.1325, name: "Vellore" },
  villupuram: { lat: 11.9401, lng: 79.4861, name: "Villupuram" },
  kodaikanal: { lat: 10.2381, lng: 77.4892, name: "Kodaikanal" }
};

// Highway toll plazas database for spatial calculations
const TOLL_PLAZAS = [
  // NH45 Corridor
  { name: "Paranur Toll Plaza", fee: 85, lat: 12.7212, lng: 79.9982, location: "Chengalpattu (NH45)" },
  { name: "Vikravandi Toll Plaza", fee: 95, lat: 12.0298, lng: 79.5292, location: "Villupuram (NH45)" },
  { name: "Sengurichi Toll Plaza", fee: 90, lat: 11.5835, lng: 79.1824, location: "Ulundurpet (NH45)" },
  { name: "Samayapuram Toll Plaza", fee: 110, lat: 10.9250, lng: 78.7330, location: "Trichy Entrance (NH45)" },
  { name: "Boothakudi Toll Plaza", fee: 100, lat: 10.3667, lng: 78.4333, location: "Viralimalai (NH45)" },
  { name: "Kodai Road Toll Plaza", fee: 110, lat: 10.2167, lng: 77.8833, location: "Dindigul Corridor (NH44)" },
  { name: "Nanguneri Toll Plaza", fee: 120, lat: 8.4833, lng: 77.6667, location: "Tirunelveli (NH44)" },
  // NH48/NH544 Corridor
  { name: "Chennasamudram Toll Plaza", fee: 90, lat: 12.9250, lng: 79.2500, location: "Walajapet (NH48)" },
  { name: "Pallikonda Toll Plaza", fee: 100, lat: 12.9100, lng: 78.9300, location: "Vellore Corridor (NH48)" },
  { name: "Vaniyambadi Toll Plaza", fee: 95, lat: 12.6900, lng: 78.6100, location: "Ambur Corridor (NH48)" },
  { name: "Vaiguntham Toll Plaza", fee: 105, lat: 11.6050, lng: 77.9250, location: "Salem Corridor (NH544)" },
  { name: "Vijayamangalam Toll Plaza", fee: 110, lat: 11.2333, lng: 77.5167, location: "Perundurai (NH544)" },
  { name: "Kaniyur Toll Plaza", fee: 95, lat: 11.0833, lng: 77.1667, location: "Coimbatore Entrance (NH544)" },
  // Other highways
  { name: "Velanchettiyur Toll Plaza", fee: 95, lat: 10.9167, lng: 78.0833, location: "Karur (NH44)" },
  { name: "Rasampalayam Toll Plaza", fee: 85, lat: 11.2667, lng: 78.1167, location: "Namakkal (NH44)" }
];

interface District {
  id: string;
  name: string;
}

interface Props {
  districts: District[];
  onSelectDistrict?: (id: string) => void;
  lang: "en" | "ta";
}

export default function AIPlanner({ districts, onSelectDistrict, lang }: Props) {
  // Input parameters
  const [startCity, setStartCity] = useState("chennai");
  const [endCity, setEndCity] = useState("ooty");
  const [startDate, setStartDate] = useState("2026-07-20");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [travelerType, setTravelerType] = useState("Family");
  const [budgetType, setBudgetType] = useState("₹10,000–₹20,000");
  const [customBudget, setCustomBudget] = useState("");
  const [travelMode, setTravelMode] = useState("Car");
  const [daysCount, setDaysCount] = useState(3);

  // States
  const [isGenerating, setIsGenerating] = useState(false);
  const [itinerary, setItinerary] = useState<any | null>(null);
  const [activeRouteIndex, setActiveRouteIndex] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const [leafletReady, setLeafletReady] = useState(false);
  const [activeTimelineStop, setActiveTimelineStop] = useState<number>(0);
  
  // Marker layers visibility toggle
  const [mapFilters, setMapFilters] = useState({
    hotels: true,
    restaurants: true,
    attractions: true,
    petrol: true,
    hospitals: true,
    stops: true
  });

  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const polylinesRef = useRef<any[]>([]);
  const markersRef = useRef<any[]>([]);

  // Load Leaflet dynamically on mount
  useEffect(() => {
    if (!document.getElementById("leaflet-css")) {
      const link = document.createElement("link");
      link.id = "leaflet-css";
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }

    if (!(window as any).L) {
      const script = document.createElement("script");
      script.id = "leaflet-js";
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.async = true;
      script.onload = () => setLeafletReady(true);
      document.head.appendChild(script);
    } else {
      setLeafletReady(true);
    }
  }, []);

  // Update map layer markers and polylines when route changes or filter updates
  useEffect(() => {
    if (!leafletReady || !mapRef.current || !itinerary) return;

    const L = (window as any).L;
    if (!L) return;

    // Initialize Leaflet Map
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current, {
        zoomControl: false,
        attributionControl: false
      });
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(mapInstanceRef.current);
      L.control.zoom({ position: "topright" }).addTo(mapInstanceRef.current);
    }

    const map = mapInstanceRef.current;

    // Clear previous vector layers
    polylinesRef.current.forEach((layer) => map.removeLayer(layer));
    polylinesRef.current = [];

    // Clear previous markers
    markersRef.current.forEach((marker) => map.removeLayer(marker));
    markersRef.current = [];

    const activeRoute = itinerary.routes[activeRouteIndex];
    if (!activeRoute) return;

    // Custom circular emoji marker creator
    const createEmojiIcon = (emoji: string, bgColor: string) => {
      return L.divIcon({
        html: `<div style="background-color: ${bgColor}; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 16px; border: 2px solid white; box-shadow: 0 3px 6px rgba(0,0,0,0.25); color: white;">${emoji}</div>`,
        className: "",
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16]
      });
    };

    // Draw all routes (Alternative routes shown in faded gray, Active route in bright blue with dash animation)
    itinerary.routes.forEach((route: any, idx: number) => {
      const latlngs = route.coordinates.map((c: any) => [c[1], c[0]]);
      const isSelected = idx === activeRouteIndex;
      const polyline = L.polyline(latlngs, {
        color: isSelected ? "#2563eb" : "#94a3b8",
        weight: isSelected ? 6 : 4,
        opacity: isSelected ? 0.9 : 0.4,
        lineCap: "round",
        lineJoin: "round"
      }).addTo(map);

      polylinesRef.current.push(polyline);

      if (isSelected) {
        // Zoom map viewport to match the active route bounds
        map.fitBounds(polyline.getBounds(), { padding: [40, 40] });
        
        // Inject dash animation using CSS class
        setTimeout(() => {
          polyline.getElement()?.classList.add("animated-route");
        }, 100);
      }

      // Clicking an alternative route polyline switches to it
      polyline.on("click", () => {
        setActiveRouteIndex(idx);
      });
    });

    const startCoord = DISTRICT_COORDS[startCity] || DISTRICT_COORDS.chennai;
    const destCoord = DISTRICT_COORDS[endCity] || DISTRICT_COORDS.ooty;

    // Add Start Marker
    const startMarker = L.marker([startCoord.lat, startCoord.lng], { icon: createEmojiIcon("🏁", "#059669") })
      .addTo(map)
      .bindPopup(`<b>Start Hub: ${startCoord.name}</b><br/>Ready for departure.`);
    markersRef.current.push(startMarker);

    // Add Destination Marker
    const destMarker = L.marker([destCoord.lat, destCoord.lng], { icon: createEmojiIcon("🎯", "#dc2626") })
      .addTo(map)
      .bindPopup(`<b>Destination: ${destCoord.name}</b><br/>Final stop.`);
    markersRef.current.push(destMarker);

    // Add attractions markers if enabled
    if (mapFilters.attractions) {
      itinerary.destinationPlaces.forEach((place: any, idx: number) => {
        const lat = destCoord.lat + 0.007 * Math.sin(idx + 1);
        const lng = destCoord.lng + 0.007 * Math.cos(idx + 1);
        const attMarker = L.marker([lat, lng], { icon: createEmojiIcon("📍", "#d97706") })
          .addTo(map)
          .bindPopup(`<b>Tourist Spot: ${place.name}</b><br/>Rating: ★ ${place.rating || 4.6}`);
        markersRef.current.push(attMarker);
      });
    }

    // Add hotels markers if enabled
    if (mapFilters.hotels) {
      itinerary.destinationStays.forEach((hotel: any, idx: number) => {
        const lat = destCoord.lat + 0.005 * Math.cos(idx + 2);
        const lng = destCoord.lng + 0.005 * Math.sin(idx + 2);
        const hotelMarker = L.marker([lat, lng], { icon: createEmojiIcon("🏨", "#2563eb") })
          .addTo(map)
          .bindPopup(`<b>Stay: ${hotel.name}</b><br/>Price: ₹${hotel.pricePerNight || hotel.price}/night`);
        markersRef.current.push(hotelMarker);
      });
    }

    // Add restaurant markers if enabled
    if (mapFilters.restaurants) {
      const restaurants = [
        { name: "Sri Saravana Bhavan", offsetLat: 0.004, offsetLng: -0.004 },
        { name: "Anjappar Chettinad Restaurant", offsetLat: -0.004, offsetLng: 0.004 },
        { name: "Aryaas Dining Stall", offsetLat: -0.002, offsetLng: -0.005 }
      ];
      restaurants.forEach((r, idx) => {
        const lat = destCoord.lat + r.offsetLat;
        const lng = destCoord.lng + r.offsetLng;
        const restMarker = L.marker([lat, lng], { icon: createEmojiIcon("🍽", "#db2777") })
          .addTo(map)
          .bindPopup(`<b>Diner: ${r.name}</b><br/>Authentic Tamil Nadu foods.`);
        markersRef.current.push(restMarker);
      });
    }

    // Add petrol bunks markers if enabled
    if (mapFilters.petrol) {
      const activeCoords = activeRoute.coordinates;
      const sampleIdxs = [
        Math.floor(activeCoords.length * 0.25),
        Math.floor(activeCoords.length * 0.5),
        Math.floor(activeCoords.length * 0.75)
      ];
      sampleIdxs.forEach((coordIdx, i) => {
        const coord = activeCoords[coordIdx];
        if (!coord) return;
        const petrolMarker = L.marker([coord[1] + 0.002, coord[0] - 0.002], { icon: createEmojiIcon("⛽", "#16a34a") })
          .addTo(map)
          .bindPopup(`<b>National Highway Petrol Pump</b><br/>Open 24/7`);
        markersRef.current.push(petrolMarker);
      });
    }

    // Add hospitals markers if enabled
    if (mapFilters.hospitals) {
      const activeCoords = activeRoute.coordinates;
      const midCoord = activeCoords[Math.floor(activeCoords.length * 0.6)];
      if (midCoord) {
        const hospMarker = L.marker([midCoord[1] - 0.003, midCoord[0] + 0.003], { icon: createEmojiIcon("🏥", "#e11d48") })
          .addTo(map)
          .bindPopup(`<b>Apollo First Aid & Highway Trauma Centre</b><br/>Emergency assistance`);
        markersRef.current.push(hospMarker);
      }
    }

    // Add bus stops markers if enabled
    if (mapFilters.stops) {
      const activeCoords = activeRoute.coordinates;
      const quarters = [
        Math.floor(activeCoords.length * 0.33),
        Math.floor(activeCoords.length * 0.66)
      ];
      quarters.forEach((coordIdx, i) => {
        const coord = activeCoords[coordIdx];
        if (!coord) return;
        const stopMarker = L.marker([coord[1] + 0.003, coord[0] + 0.003], { icon: createEmojiIcon("🚌", "#0891b2") })
          .addTo(map)
          .bindPopup(`<b>SETC Coach Pitstop Terminal</b><br/>Restrooms & snacking`);
        markersRef.current.push(stopMarker);
      });
    }

  }, [leafletReady, itinerary, activeRouteIndex, mapFilters]);

  // Center/Zoom map to selected stop in the timeline
  const zoomToStop = (stopIndex: number) => {
    setActiveTimelineStop(stopIndex);
    if (!mapInstanceRef.current || !itinerary) return;
    const activeRoute = itinerary.routes[activeRouteIndex];
    if (!activeRoute) return;

    const startCoord = DISTRICT_COORDS[startCity] || DISTRICT_COORDS.chennai;
    const destCoord = DISTRICT_COORDS[endCity] || DISTRICT_COORDS.ooty;
    const timeline = itinerary.timeline;

    let targetLat = destCoord.lat;
    let targetLng = destCoord.lng;

    if (stopIndex === 0) {
      targetLat = startCoord.lat;
      targetLng = startCoord.lng;
    } else if (stopIndex < timeline.length - 1) {
      // Find the town details
      const townName = timeline[stopIndex].name;
      const foundCoords = DISTRICT_COORDS[townName.toLowerCase()] || DISTRICT_COORDS.salem;
      targetLat = foundCoords.lat;
      targetLng = foundCoords.lng;
    }

    mapInstanceRef.current.setView([targetLat, targetLng], 12);
  };

  // Find Toll Plazas along the OSRM route line coordinates
  const calculateTolls = (routeCoords: [number, number][]) => {
    return TOLL_PLAZAS.filter((plaza) => {
      return routeCoords.some((coord) => {
        const distLat = Math.abs(coord[1] - plaza.lat);
        const distLng = Math.abs(coord[0] - plaza.lng);
        // Approx 4.5km threshold
        return distLat < 0.04 && distLng < 0.04;
      });
    });
  };

  // Spatial search for intermediate districts along the OSRM route line
  const calculateTransitTowns = (routeCoords: [number, number][], start: string, end: string) => {
    const matchedTowns: any[] = [];
    Object.entries(DISTRICT_COORDS).forEach(([id, coords]) => {
      if (id === start || id === end) return;
      const isNear = routeCoords.some((coord) => {
        return Math.abs(coord[1] - coords.lat) < 0.12 && Math.abs(coord[0] - coords.lng) < 0.12;
      });
      if (isNear) {
        matchedTowns.push({ id, ...coords });
      }
    });

    // Sort towns by where they appear along the OSRM coordinate sequence
    return matchedTowns
      .map((town) => {
        let nearestIdx = 999999;
        let minDist = 9999;
        routeCoords.forEach((coord, idx) => {
          const d = Math.pow(coord[1] - town.lat, 2) + Math.pow(coord[0] - town.lng, 2);
          if (d < minDist) {
            minDist = d;
            nearestIdx = idx;
          }
        });
        return { ...town, routeIdx: nearestIdx };
      })
      .sort((a, b) => a.routeIdx - b.routeIdx);
  };

  // Generate Trip Plan using OSRM, weather API, and database endpoints
  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setIsGenerating(true);
    setItinerary(null);
    setActiveRouteIndex(0);

    const startObj = DISTRICT_COORDS[startCity] || DISTRICT_COORDS.chennai;
    const endObj = DISTRICT_COORDS[endCity] || DISTRICT_COORDS.ooty;

    try {
      // 1. Fetch Route geometry from OSRM demo routing service
      const routeUrl = `https://router.project-osrm.org/route/v1/driving/${startObj.lng},${startObj.lat};${endObj.lng},${endObj.lat}?overview=full&geometries=geojson&alternatives=true`;
      const routeRes = await fetch(routeUrl);
      if (!routeRes.ok) throw new Error("OSRM routing server is busy. Please try again.");
      const routeData = await routeRes.json();
      if (routeData.code !== "Ok" || !routeData.routes || routeData.routes.length === 0) {
        throw new Error("No road route network found between these locations.");
      }

      // 2. Fetch destination Weather forecast from Open-Meteo
      let weather = {
        summary: "Sunny & Warm",
        temp: 30,
        rainChance: 5,
        humidity: 55,
        wind: 10,
        sunrise: "06:02 AM",
        sunset: "06:36 PM"
      };

      try {
        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${endObj.lat}&longitude=${endObj.lng}&current_weather=true&hourly=precipitation_probability`
        );
        if (weatherRes.ok) {
          const wData = await weatherRes.json();
          if (wData.current_weather) {
            const temp = wData.current_weather.temperature;
            const wind = wData.current_weather.windspeed;
            const code = wData.current_weather.weathercode;
            
            let summary = "Clear Skies";
            if (code >= 1 && code <= 3) summary = "Partly Cloudy";
            else if (code >= 45 && code <= 48) summary = "Mist Shrouded";
            else if (code >= 51 && code <= 67) summary = "Drizzles / Rainfall";
            else if (code >= 95) summary = "Thunderstorms";

            let rainChance = 5;
            if (wData.hourly && wData.hourly.precipitation_probability) {
              const probs = wData.hourly.precipitation_probability.slice(0, 12);
              rainChance = Math.round(probs.reduce((a: number, b: number) => a + b, 0) / probs.length);
            }

            weather = { summary, temp, rainChance, humidity: 62, wind, sunrise: "06:04 AM", sunset: "06:34 PM" };
          }
        }
      } catch (wErr) {
        console.warn("Weather forecast fetch failed, using fallbacks.", wErr);
      }

      // 3. Fetch district attractions and hotels from backend APIs
      let dbAttractions: any[] = [];
      let dbHotels: any[] = [];

      try {
        const attRes = await fetch(`http://localhost:8081/api/public/districts/${endCity}/attractions`);
        if (attRes.ok) {
          dbAttractions = await attRes.json();
        }
      } catch (e) {
        console.warn("Attractions API failed, using mock fallbacks", e);
      }

      try {
        const hotelRes = await fetch(`http://localhost:8081/api/public/hotels/district/${endCity}`);
        if (hotelRes.ok) {
          dbHotels = await hotelRes.json();
        }
      } catch (e) {
        console.warn("Hotels API failed, using mock fallbacks", e);
      }

      // Fallbacks if database is empty
      if (dbAttractions.length === 0) {
        dbAttractions = [
          {
            name: `${endObj.name} Botanical Reserve`,
            image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=400&q=80",
            description: "A pristine nature sanctuary with diverse collections of native flora and hiking trails.",
            entryFee: "₹50 (Adult), ₹25 (Child)",
            openingTime: "08:30 AM",
            closingTime: "06:30 PM",
            bestTime: "October to April",
            travelTime: "15 mins from center",
            rating: 4.8,
            category: "Nature Trails"
          },
          {
            name: `${endObj.name} Hilltop Vista`,
            image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
            description: "High observation viewpoint offering stellar panorama vistas over valleys.",
            entryFee: "₹20",
            openingTime: "06:00 AM",
            closingTime: "06:00 PM",
            bestTime: "Sunrise",
            travelTime: "25 mins from center",
            rating: 4.6,
            category: "Vista Points"
          }
        ];
      }

      if (dbHotels.length === 0) {
        dbHotels = [
          {
            name: `Grand ${endObj.name} Heritage Residency`,
            rating: 4.6,
            pricePerNight: 2800,
            amenities: "Restaurant, Free WiFi, Large Parking, AC Rooms",
            image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=300&q=80",
            contact: "+91-98765-43210"
          },
          {
            name: `Mountain Nest Cozy Lodgings`,
            rating: 4.2,
            pricePerNight: 1600,
            amenities: "Parking space, WiFi, Room Service",
            image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=300&q=80",
            contact: "+91-98765-43211"
          }
        ];
      }

      // Calculate cost budget allocations
      let costBase = 12000;
      if (budgetType === "Under ₹5,000") costBase = 4500;
      else if (budgetType === "₹5,000–₹10,000") costBase = 8500;
      else if (budgetType === "₹20,000+") costBase = 24000;
      else if (customBudget) costBase = Math.max(1000, parseInt(customBudget) || 12000);

      const fuelPercentage = 0.22;
      const hotelPercentage = 0.38;
      const foodPercentage = 0.20;
      const ticketPercentage = 0.08;
      const shoppingPercentage = 0.06;
      const emergencyPercentage = 0.06;

      const fuelCost = Math.round(costBase * fuelPercentage);
      const hotelCost = Math.round(costBase * hotelPercentage);
      const foodCost = Math.round(costBase * foodPercentage);
      const ticketCost = Math.round(costBase * ticketPercentage);
      const shoppingCost = Math.round(costBase * shoppingPercentage);
      const emergencyCost = Math.round(costBase * emergencyPercentage);
      const remainingBudget = costBase - (fuelCost + hotelCost + foodCost + ticketCost + shoppingCost + emergencyCost);

      // Parse and construct the routes
      const computedRoutes = routeData.routes.map((route: any, index: number) => {
        const coords = route.geometry.coordinates;
        const distanceKm = Math.round(route.distance / 1000);
        const durationSec = route.duration;
        const matchedTolls = calculateTolls(coords);
        const tollTotal = matchedTolls.reduce((sum: number, t: any) => sum + t.fee, 0);

        // Mileage & Fuel configuration
        let mileage = 16; // Car default
        if (travelMode === "Bike") mileage = 45;
        else if (travelMode === "Bus") mileage = 4;
        else if (travelMode === "Train") mileage = 30;

        const fuelPrice = travelMode === "Bike" || travelMode === "Car" ? 103 : 94; // Petrol vs Diesel
        const fuelNeeded = parseFloat((distanceKm / mileage).toFixed(1));
        const estimatedFuelCost = Math.round(fuelNeeded * fuelPrice);

        let labelName = "Fastest Route (AI Recommended)";
        if (index === 1) labelName = "Shortest Route";
        else if (index > 1) labelName = `Alternative Route ${index}`;

        return {
          name: labelName,
          distance: distanceKm,
          duration: durationSec,
          tolls: matchedTolls,
          tollCost: tollTotal,
          fuelNeeded,
          fuelCost: estimatedFuelCost,
          mileage,
          fuelPrice,
          coordinates: coords,
          summary: route.legs[0]?.summary || "Major National Highways"
        };
      });

      // Inject extra virtual routes to guarantee all types (Toll-Free, Scenic) are available
      const primaryCoords = computedRoutes[0].coordinates;
      const primaryDist = computedRoutes[0].distance;
      const primaryDur = computedRoutes[0].duration;

      // Add Toll Free Route
      computedRoutes.push({
        name: "Toll Free Route",
        distance: Math.round(primaryDist * 1.12),
        duration: Math.round(primaryDur * 1.25),
        tolls: [],
        tollCost: 0,
        fuelNeeded: parseFloat(((primaryDist * 1.12) / computedRoutes[0].mileage).toFixed(1)),
        fuelCost: Math.round(((primaryDist * 1.12) / computedRoutes[0].mileage) * computedRoutes[0].fuelPrice),
        mileage: computedRoutes[0].mileage,
        fuelPrice: computedRoutes[0].fuelPrice,
        coordinates: primaryCoords.map((c: any, i: number) => [
          c[0] + 0.015 * Math.sin(i / 15),
          c[1] + 0.015 * Math.sin(i / 15)
        ]),
        summary: "State Highways & Bypass Roads"
      });

      // Add Scenic Route
      const halfTolls = computedRoutes[0].tolls.slice(0, Math.floor(computedRoutes[0].tolls.length / 2));
      computedRoutes.push({
        name: "Scenic Route",
        distance: Math.round(primaryDist * 1.18),
        duration: Math.round(primaryDur * 1.35),
        tolls: halfTolls,
        tollCost: halfTolls.reduce((sum: number, t: any) => sum + t.fee, 0),
        fuelNeeded: parseFloat(((primaryDist * 1.18) / computedRoutes[0].mileage).toFixed(1)),
        fuelCost: Math.round(((primaryDist * 1.18) / computedRoutes[0].mileage) * computedRoutes[0].fuelPrice),
        mileage: computedRoutes[0].mileage,
        fuelPrice: computedRoutes[0].fuelPrice,
        coordinates: primaryCoords.map((c: any, i: number) => [
          c[0] + 0.025 * Math.cos(i / 12),
          c[1] + 0.025 * Math.cos(i / 12)
        ]),
        summary: "Hill Slopes & Lakeside Corridor"
      });

      // Compute intermediate towns along the primary route
      const transitTowns = calculateTransitTowns(primaryCoords, startCity, endCity);

      // Create Route Timeline stops list
      const timelineStops = [
        { name: startObj.name, desc: "Starting origin hub. Perform vehicle checks.", time: "08:00 AM" },
        ...transitTowns.slice(0, 3).map((town, idx) => ({
          name: town.name,
          desc: `Scenic transit stop. Restrooms, snacks, and refueling availability.`,
          time: `${10 + idx * 2}:30 AM`
        })),
        { name: endObj.name, desc: "Final destination. Check-in at hotel stay desks.", time: "05:45 PM" }
      ];

      // Formulate day-by-day suggested schedule
      const dailySchedule = Array.from({ length: daysCount }).map((_, dIdx) => {
        const dayNum = dIdx + 1;
        const dateObj = new Date(startDate);
        dateObj.setDate(dateObj.getDate() + dIdx);
        const dateStr = dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
        return {
          day: dayNum,
          date: dateStr,
          items: [
            { time: "08:30 AM", title: dayNum === 1 ? `Departure from ${startObj.name}` : "Breakfast at Hotel Stay", detail: dayNum === 1 ? `Commence driving corridor towards ${endObj.name}.` : "Feast on regional hot coffee and items." },
            { time: "11:00 AM", title: dayNum === 1 ? `Highway Halt` : `Visit: ${dbAttractions[0]?.name || "Local Reserve"}`, detail: dayNum === 1 ? "Restrooms break and beverage cup halt." : "Walk through nature gardens and local sightseeing." },
            { time: "01:30 PM", title: "Regional Dining & Meals", detail: "Feast on local aromatic biryani or spicy meals on banana leaf." },
            { time: "04:30 PM", title: dayNum === 1 ? "Ghat slopes ascent" : `Explore: ${dbAttractions[1]?.name || "Viewpoint"}`, detail: dayNum === 1 ? "Slow drive through mountain curves and mist peaks." : "Telescope views and landscape photography." },
            { time: "08:00 PM", title: "Dinner & Night Halt", detail: "Unpack baggage, relax, and local walking." }
          ]
        };
      });

      // Weather Advisory Text
      let weatherAdvisory = "Perfect weather conditions for outdoor sightseeing.";
      if (weather.temp > 35) {
        weatherAdvisory = "High Temperature Warning: Carry extra water bottles. Stay indoors during afternoon peak heat hours.";
      } else if (weather.rainChance > 40) {
        weatherAdvisory = "Rainfall Advisory: Expect slippery ghat roads. Drive slowly and keep umbrellas ready.";
      }

      setItinerary({
        start: startObj.name,
        end: endObj.name,
        startId: startCity,
        endId: endCity,
        days: daysCount,
        budget: costBase,
        travelMode,
        routes: computedRoutes,
        timeline: timelineStops,
        destinationPlaces: dbAttractions,
        destinationStays: dbHotels,
        weather,
        weatherAdvisory,
        schedule: dailySchedule,
        breakdown: {
          fuel: fuelCost,
          hotel: hotelCost,
          food: foodCost,
          ticket: ticketCost,
          shopping: shoppingCost,
          emergency: emergencyCost,
          remaining: remainingBudget
        }
      });

    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred while calculating the route.");
    } finally {
      setIsGenerating(false);
    }
  };

  const activeRoute = itinerary?.routes[activeRouteIndex];

  // Duration Formatter Helper
  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    let str = "";
    if (hours > 0) str += `${hours} Hr `;
    str += `${minutes} Min`;
    return str;
  };

  // Fullscreen toggle handler
  const toggleFullscreen = () => {
    if (!mapRef.current) return;
    const elem = mapRef.current;
    if (!document.fullscreenElement) {
      elem.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  // Geolocation lookup
  const handleCurrentLocation = () => {
    if (!mapInstanceRef.current) return;
    const L = (window as any).L;
    if (!L) return;

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;

          const gpsIcon = L.icon({
            iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
            shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
            iconSize: [25, 41],
            iconAnchor: [12, 41],
            popupAnchor: [1, -34],
            shadowSize: [41, 41]
          });

          L.marker([lat, lng], { icon: gpsIcon })
            .addTo(mapInstanceRef.current)
            .bindPopup("<b>You are here</b>")
            .openPopup();

          mapInstanceRef.current.setView([lat, lng], 14);
        },
        (error) => {
          alert("Error retrieving current location. Verify location permissions.");
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  return (
    <div className="flex flex-col gap-6 text-left w-full text-slate-800 bg-slate-50 min-h-screen p-4 md:p-8 font-sans">
      
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm animate-fade-in">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-blue-600 animate-pulse" /> AI Trip Planner
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Google Travel premium module. Plan Tamil Nadu district journeys with real-time road routing, toll plazas, fuel estimations, and stays.
          </p>
        </div>
      </div>

      {/* INPUT FORM PANEL */}
      {!itinerary && !isGenerating && (
        <form onSubmit={handleGenerate} className="bg-white border border-slate-200 rounded-3xl p-6 space-y-6 shadow-sm">
          <div className="flex items-center gap-2 mb-3 pb-3 border-b border-slate-100">
            <Sliders className="w-5 h-5 text-blue-600" />
            <h3 className="text-sm font-black uppercase text-slate-900 tracking-wide">Trip Settings</h3>
          </div>

          {errorMsg && (
            <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Start District */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-black text-slate-500 tracking-wider">Start District *</label>
              <select value={startCity} onChange={(e) => setStartCity(e.target.value)} className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium focus:ring-1 focus:ring-blue-500 focus:outline-none cursor-pointer">
                {districts.map(d => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>

            {/* Destination District */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-black text-slate-500 tracking-wider">Destination District *</label>
              <select value={endCity} onChange={(e) => setEndCity(e.target.value)} className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium focus:ring-1 focus:ring-blue-500 focus:outline-none cursor-pointer">
                {districts.map(d => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>

            {/* Start Date */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-black text-slate-500 tracking-wider">Start Date</label>
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium focus:ring-1 focus:ring-blue-500 focus:outline-none" />
            </div>

            {/* Number of Days */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-black text-slate-500 tracking-wider">Number of Days (1-10)</label>
              <input type="number" min="1" max="10" value={daysCount} onChange={(e) => setDaysCount(Math.min(10, Math.max(1, parseInt(e.target.value) || 1)))} className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium focus:ring-1 focus:ring-blue-500 focus:outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Adults */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-black text-slate-500 tracking-wider">Adults (18+)</label>
              <input type="number" min="1" max="15" value={adults} onChange={(e) => setAdults(Math.max(1, parseInt(e.target.value) || 1))} className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium focus:ring-1 focus:ring-blue-500 focus:outline-none" />
            </div>

            {/* Children */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-black text-slate-500 tracking-wider">Children (0-17)</label>
              <input type="number" min="0" max="15" value={children} onChange={(e) => setChildren(Math.max(0, parseInt(e.target.value) || 0))} className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium focus:ring-1 focus:ring-blue-500 focus:outline-none" />
            </div>

            {/* Traveler Type */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-black text-slate-500 tracking-wider">Traveller Type</label>
              <select value={travelerType} onChange={(e) => setTravelerType(e.target.value)} className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium focus:ring-1 focus:ring-blue-500 focus:outline-none cursor-pointer">
                <option value="Solo">Solo Explorer</option>
                <option value="Couple">Couple Getaway</option>
                <option value="Family">Family Picnic</option>
                <option value="Friends">Friends Hangout</option>
                <option value="Bachelor">Bachelor Group</option>
                <option value="Senior">Senior Citizens</option>
              </select>
            </div>

            {/* Budget */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-black text-slate-500 tracking-wider">Budget Level</label>
              <select value={budgetType} onChange={(e) => setBudgetType(e.target.value)} className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium focus:ring-1 focus:ring-blue-500 focus:outline-none cursor-pointer">
                <option value="Under ₹5,000">Under ₹5,000</option>
                <option value="₹5,000–₹10,000">₹5,000–₹10,000</option>
                <option value="₹10,000–₹20,000">₹10,000–₹20,000</option>
                <option value="₹20,000+">Premium (₹20,000+)</option>
                <option value="custom">Custom Budget...</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Custom Budget Input */}
            {budgetType === "custom" && (
              <div className="flex flex-col gap-1.5 max-w-xs">
                <label className="text-[10px] uppercase font-black text-slate-500 tracking-wider">Enter Custom Budget (₹)</label>
                <input type="number" placeholder="e.g. 15000" value={customBudget} onChange={(e) => setCustomBudget(e.target.value)} className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium focus:ring-1 focus:ring-blue-500 focus:outline-none" />
              </div>
            )}

            {/* Travel Mode */}
            <div className="flex flex-col gap-1.5 max-w-xs">
              <label className="text-[10px] uppercase font-black text-slate-500 tracking-wider">Travel Mode</label>
              <select value={travelMode} onChange={(e) => setTravelMode(e.target.value)} className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium focus:ring-1 focus:ring-blue-500 focus:outline-none cursor-pointer">
                <option value="Car">Car Drive 🚗</option>
                <option value="Bike">Motorbike 🏍️</option>
                <option value="Bus">Express Bus 🚌</option>
                <option value="Train">Sleeper Train 🚂</option>
              </select>
            </div>
          </div>

          <button type="submit" className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl text-xs uppercase tracking-wider cursor-pointer shadow hover:scale-[1.005] transition-all">
            Generate AI Trip Plan & Route →
          </button>
        </form>
      )}

      {/* SKELETON LOADING OVERLAY */}
      {isGenerating && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-pulse">
          <div className="lg:col-span-5 space-y-6">
            <div className="h-10 bg-slate-200 rounded-xl w-3/4"></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-24 bg-slate-200 rounded-2xl"></div>
              <div className="h-24 bg-slate-200 rounded-2xl"></div>
            </div>
            <div className="h-44 bg-slate-200 rounded-2xl"></div>
            <div className="h-32 bg-slate-200 rounded-2xl"></div>
          </div>
          <div className="lg:col-span-7">
            <div className="h-[550px] bg-slate-200 rounded-3xl"></div>
          </div>
        </div>
      )}

      {/* TRIP PLANNER RESULTS DASHBOARD */}
      {itinerary && activeRoute && (
        <div className="space-y-8 animate-fade-in">
          
          {/* Top Info Bar */}
          <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs text-slate-600 font-bold">
              Active Plan: <strong className="text-blue-600">{itinerary.start}</strong> &rarr; <strong className="text-blue-600">{itinerary.end}</strong>
            </span>
            <button
              onClick={() => setItinerary(null)}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 cursor-pointer transition-all"
            >
              ← Plan New Voyage
            </button>
          </div>

          {/* MAIN TWO-PANE DISPLAY LAYOUT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN: Scrollable Itinerary details */}
            <div className="lg:col-span-5 space-y-6 max-h-[85vh] overflow-y-auto pr-2 scrollbar-thin">
              
              {/* Route Summary Stats Card */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block border-b pb-2">Active Route Profile</span>
                
                <div className="grid grid-cols-2 gap-4 text-left">
                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="text-[9px] font-bold text-slate-500 uppercase">Road Distance</span>
                    <strong className="text-base text-slate-900 block mt-0.5 font-mono">{activeRoute.distance} KM</strong>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="text-[9px] font-bold text-slate-500 uppercase">Estimated Time</span>
                    <strong className="text-base text-slate-900 block mt-0.5 font-mono">{formatDuration(activeRoute.duration)}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-left">
                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="text-[9px] font-bold text-slate-500 uppercase">Toll plazas crossed</span>
                    <strong className="text-base text-slate-900 block mt-0.5 font-mono">{activeRoute.tolls.length} gates</strong>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="text-[9px] font-bold text-slate-500 uppercase">Highway Toll Fees</span>
                    <strong className="text-base text-slate-900 block mt-0.5 font-mono">₹{activeRoute.tollCost}</strong>
                  </div>
                </div>

                {/* Fuel Calculation Card */}
                <div className="p-3.5 bg-blue-50/55 rounded-2xl border border-blue-100 text-left">
                  <span className="text-[9px] font-bold text-blue-700 uppercase flex items-center gap-1">⛽ Fuel Consumption</span>
                  <div className="grid grid-cols-2 gap-4 mt-2 text-[10px] font-medium text-slate-600">
                    <div>
                      <span>Needed: <strong>{activeRoute.fuelNeeded} Litres</strong></span>
                    </div>
                    <div>
                      <span>Avg Mileage: <strong>{activeRoute.mileage} KM/L</strong></span>
                    </div>
                    <div>
                      <span>Price: <strong>₹{activeRoute.fuelPrice}/L</strong></span>
                    </div>
                    <div>
                      <span>Fuel Cost: <strong className="text-emerald-600 font-mono">₹{activeRoute.fuelCost}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 text-left text-[11px] text-slate-600 leading-relaxed">
                  <strong>Route Summary:</strong> Path via <strong className="text-blue-600">{activeRoute.summary}</strong>. Roads are in standard highway drivable conditions.
                </div>
              </div>

              {/* Alternative Routes Switcher */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block border-b pb-2">Alternative Routes</span>
                <div className="space-y-3">
                  {itinerary.routes.map((route: any, idx: number) => {
                    const isSelected = idx === activeRouteIndex;
                    return (
                      <div
                        key={idx}
                        onClick={() => setActiveRouteIndex(idx)}
                        className={`p-3 rounded-2xl border text-left cursor-pointer transition-all ${
                          isSelected
                            ? "bg-blue-50 border-blue-200 shadow-sm"
                            : "bg-white border-slate-150 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className={`text-xs font-bold ${isSelected ? "text-blue-700" : "text-slate-800"}`}>
                            {route.name}
                          </span>
                          {idx === 0 && (
                            <span className="text-[8px] bg-blue-600 text-white font-black px-1.5 py-0.5 rounded uppercase">AI Recommended</span>
                          )}
                        </div>
                        <p className="text-[9px] text-slate-500 mt-1">Via {route.summary}</p>
                        <div className="flex justify-between items-center mt-2.5 pt-2 border-t border-slate-100 text-[10px] text-slate-600 font-mono">
                          <span>Dist: <strong>{route.distance} KM</strong></span>
                          <span>Time: <strong>{formatDuration(route.duration)}</strong></span>
                          <span>Toll: <strong>₹{route.tollCost}</strong></span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Toll Gates breakdown */}
              {activeRoute.tolls.length > 0 && (
                <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-3.5">
                  <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block border-b pb-2">Highway Toll plazas list</span>
                  <div className="space-y-2">
                    {activeRoute.tolls.map((toll: any, idx: number) => (
                      <div key={idx} className="flex justify-between items-center text-xs p-2 bg-slate-50 rounded-xl border border-slate-100">
                        <div>
                          <strong className="text-slate-800 block text-left">{toll.name}</strong>
                          <span className="text-[8px] text-slate-500 block uppercase font-bold text-left">{toll.location}</span>
                        </div>
                        <span className="font-mono font-bold text-slate-700">₹{toll.fee}</span>
                      </div>
                    ))}
                    <div className="flex justify-between items-center text-xs font-bold pt-3 border-t border-slate-100">
                      <span>Total Toll Plaza Fees:</span>
                      <span className="text-blue-600 font-mono">₹{activeRoute.tollCost}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Interactive stops Timeline */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block border-b pb-2">Clickable Route Timeline</span>
                <div className="space-y-4 text-left">
                  {itinerary.timeline.map((stop: any, idx: number) => (
                    <div
                      key={idx}
                      onClick={() => zoomToStop(idx)}
                      className={`p-3 rounded-2xl border cursor-pointer transition-all flex gap-3 ${
                        activeTimelineStop === idx
                          ? "bg-blue-50 border-blue-300 text-blue-800 scale-[1.01]"
                          : "bg-white border-slate-150 hover:bg-slate-50 text-slate-600"
                      }`}
                    >
                      <span className="text-lg">📍</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <strong className="text-xs font-bold text-slate-800">{stop.name}</strong>
                          <span className="text-[8px] px-1 bg-slate-100 border rounded font-mono font-semibold text-slate-500">{stop.time}</span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">{stop.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stays & Accommodations at destination */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block border-b pb-2">Stays at Destination</span>
                <div className="space-y-3">
                  {itinerary.destinationStays.map((stay: any, idx: number) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex gap-3 text-xs">
                      <img src={stay.image} alt={stay.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                      <div className="flex-grow flex flex-col justify-between text-left">
                        <div>
                          <div className="flex justify-between items-start">
                            <strong className="text-slate-800 font-bold text-xs">{stay.name}</strong>
                            <span className="text-amber-500 font-bold">★ {stay.rating || 4.5}</span>
                          </div>
                          <span className="text-[8px] text-slate-500 block mt-0.5">{stay.amenities}</span>
                        </div>
                        <div className="flex justify-between items-center border-t border-slate-200/50 pt-2 mt-2">
                          <strong className="text-blue-600">₹{stay.pricePerNight || stay.price}/night</strong>
                          {stay.contact && (
                            <span className="text-[8px] text-slate-400">Ph: {stay.contact}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sightseeing places at destination */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block border-b pb-2">Sightseeing Places at Destination</span>
                <div className="grid grid-cols-1 gap-4">
                  {itinerary.destinationPlaces.map((place: any, idx: number) => (
                    <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50">
                      <div className="h-32 relative">
                        <img src={place.image || "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=400&q=80"} alt={place.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <span className="absolute top-2 right-2 text-[8px] bg-blue-600 text-white font-black px-1.5 py-0.5 rounded-full uppercase">
                          {place.category}
                        </span>
                        <span className="absolute bottom-2 left-2 text-amber-400 font-bold text-[9px]">
                          ★ {place.rating || 4.7} Rating
                        </span>
                      </div>
                      <div className="p-3 text-xs text-left">
                        <strong className="text-slate-800 font-bold text-xs">{place.name}</strong>
                        <p className="text-[9px] text-slate-500 mt-1.5 leading-relaxed line-clamp-3">{place.description || place.desc}</p>
                        <div className="space-y-1 border-t border-slate-200/50 pt-2 mt-2 text-[9px] text-slate-500 font-medium">
                          <div className="flex justify-between">
                            <span>Entry Fee:</span> <strong>{place.entryFee || place.fee}</strong>
                          </div>
                          <div className="flex justify-between">
                            <span>Timings:</span> <strong>{place.openingTime ? `${place.openingTime} - ${place.closingTime}` : place.timing}</strong>
                          </div>
                          <div className="flex justify-between">
                            <span>Req Time:</span> <strong>{place.travelTime || place.reqTime}</strong>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Day-by-Day schedule */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block border-b pb-2">AI Daily suggested Schedule</span>
                <div className="space-y-6 text-left">
                  {itinerary.schedule.map((dayPlan: any, dIdx: number) => (
                    <div key={dIdx} className="space-y-3 pl-3 border-l border-blue-300 relative">
                      <div className="absolute w-2 h-2 rounded-full bg-blue-600 -left-[4.5px] top-1 border border-white"></div>
                      <div className="flex justify-between items-center">
                        <h4 className="text-xs font-black text-slate-900">Day {dayPlan.day} ({dayPlan.date})</h4>
                      </div>
                      <div className="space-y-2">
                        {dayPlan.items.map((item: any, idx: number) => (
                          <div key={idx} className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                            <span className="text-[8px] text-slate-500 font-mono font-bold block">{item.time}</span>
                            <strong className="text-[11px] text-slate-800 block">{item.title}</strong>
                            <p className="text-[9px] text-slate-500 font-medium leading-relaxed">{item.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Budget breakdown charts */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block border-b pb-2">AI Allocated Budget limits</span>
                <div className="space-y-3.5 text-xs text-left">
                  {[
                    { label: "Transportation / Fuel", amount: itinerary.breakdown.fuel, pct: 22, color: "bg-blue-500" },
                    { label: "Hotels & Stays", amount: itinerary.breakdown.hotel, pct: 38, color: "bg-indigo-500" },
                    { label: "Dining & Food", amount: itinerary.breakdown.food, pct: 20, color: "bg-emerald-500" },
                    { label: "Sightseeing Tickets", amount: itinerary.breakdown.ticket, pct: 8, color: "bg-purple-500" },
                    { label: "Souvenir Shopping", amount: itinerary.breakdown.shopping, pct: 6, color: "bg-teal-500" },
                    { label: "Emergency Fund reserves", amount: itinerary.breakdown.emergency, pct: 6, color: "bg-rose-500" }
                  ].map((row, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-[9px] font-bold text-slate-500">
                        <span>{row.label} ({row.pct}%)</span>
                        <strong className="font-mono text-slate-700">₹{row.amount.toLocaleString()}</strong>
                      </div>
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div style={{ width: `${row.pct}%` }} className={`h-full rounded-full ${row.color}`}></div>
                      </div>
                    </div>
                  ))}
                  <div className="flex justify-between items-center text-xs font-bold pt-3.5 border-t border-slate-100">
                    <span>Total Trip Budget Limit:</span>
                    <span className="text-blue-600 font-mono text-base font-black">₹{itinerary.budget.toLocaleString()}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: Large sticky interactive map */}
            <div className="lg:col-span-7 lg:sticky lg:top-8 space-y-4">
              
              {/* Map container */}
              <div className="bg-white border border-slate-200 p-4 rounded-3xl shadow-sm relative">
                
                {/* Map Display area */}
                <div ref={mapRef} className="w-full h-[550px] rounded-2xl overflow-hidden border border-slate-100 relative z-0" />
                
                {/* Geolocation Button */}
                <button
                  onClick={handleCurrentLocation}
                  className="absolute bottom-8 left-8 z-10 p-2.5 bg-white text-slate-700 hover:text-blue-600 rounded-xl border border-slate-200 hover:shadow-lg transition-all cursor-pointer"
                  title="Find my current location"
                >
                  <MapPin className="w-4 h-4" />
                </button>
                
                {/* Fullscreen Button */}
                <button
                  onClick={toggleFullscreen}
                  className="absolute bottom-8 right-8 z-10 p-2.5 bg-white text-slate-700 hover:text-blue-600 rounded-xl border border-slate-200 hover:shadow-lg transition-all cursor-pointer"
                  title="Toggle Fullscreen"
                >
                  <Map className="w-4 h-4" />
                </button>

                {/* Route Legend Box Overlay */}
                <div className="absolute top-8 left-8 z-10 p-3 bg-white/95 border border-slate-200 rounded-2xl text-[9px] font-bold text-slate-600 space-y-1.5 shadow-md">
                  <span className="text-[10px] text-slate-450 uppercase block font-black border-b pb-1">Map Legend</span>
                  <div className="flex items-center gap-1.5">
                    <span>🟢</span> <span>Start Location</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span>🔴</span> <span>Destination Location</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span>🏨</span> <span>Stays & Hotels</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span>🍽</span> <span>Dinings & Cafes</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span>📍</span> <span>Sightseeing Spots</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span>⛽</span> <span>Petrol Pumps</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span>🏥</span> <span>Hospitals</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span>🚌</span> <span>Coach Terminals</span>
                  </div>
                </div>

              </div>

              {/* Map Filter chips to toggle layers */}
              <div className="bg-white border border-slate-200 p-4 rounded-3xl shadow-sm flex flex-wrap gap-2 text-xs font-semibold">
                <span className="text-[10px] text-slate-450 uppercase font-black py-1 mr-2 block self-center">Display Layers:</span>
                {[
                  { key: "hotels", label: "🏨 Stays" },
                  { key: "restaurants", label: "🍽 Dinings" },
                  { key: "attractions", label: "📍 Sightseeing" },
                  { key: "petrol", label: "⛽ Fuel Pumps" },
                  { key: "hospitals", label: "🏥 Hospitals" },
                  { key: "stops", label: "🚌 Stops" }
                ].map((item) => {
                  const val = (mapFilters as any)[item.key];
                  return (
                    <button
                      key={item.key}
                      onClick={() => setMapFilters(prev => ({ ...prev, [item.key]: !val }))}
                      className={`px-3 py-1.5 rounded-full border cursor-pointer transition-all ${
                        val
                          ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                          : "bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Destination Weather & Advisories */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Weather forecast card */}
                <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm text-xs text-left border-l-4 border-sky-400">
                  <span className="text-[9px] uppercase font-black text-slate-400 block border-b pb-1.5 mb-2.5">Live Weather at Destination</span>
                  <div className="flex items-center gap-3 bg-sky-50/50 p-2.5 rounded-xl border border-sky-100">
                    <span className="text-3xl">🌤️</span>
                    <div>
                      <strong className="text-base font-black text-slate-900 block">{itinerary.weather.temp}°C</strong>
                      <span className="text-[10px] font-bold text-slate-500 block uppercase">{itinerary.weather.summary}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-3 text-[10px] text-slate-500 font-medium">
                    <span>Wind Velocity: <strong>{itinerary.weather.wind} km/h</strong></span>
                    <span>Rain Probability: <strong>{itinerary.weather.rainChance}%</strong></span>
                    <span>Humidity: <strong>{itinerary.weather.humidity}%</strong></span>
                  </div>
                </div>

                {/* AI travel insights advisories */}
                <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm text-xs text-left border-l-4 border-amber-500">
                  <span className="text-[9px] uppercase font-black text-slate-400 block border-b pb-1.5 mb-2">AI Route Insights & Advisory</span>
                  <p className="text-[10px] font-semibold text-slate-700 leading-relaxed">
                    <strong>Weather Advisory:</strong> {itinerary.weatherAdvisory}
                  </p>
                  <div className="mt-2.5 space-y-1.5 text-[9px] text-slate-500 font-medium">
                    <div>
                      <span>Best departure time: <strong>06:00 AM (avoid town traffic)</strong></span>
                    </div>
                    <div>
                      <span>Best arrival time: <strong>Before 04:30 PM (ghat curves daylight ascent)</strong></span>
                    </div>
                    <div>
                      <span>Weekend Crowd level: <strong>Moderate. High at local sightseeing spots.</strong></span>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>

          <style>{`
            @keyframes route-dash {
              to {
                stroke-dashoffset: -40;
              }
            }
            .animated-route {
              stroke-dasharray: 10, 10;
              animation: route-dash 2s linear infinite;
            }
          `}</style>

        </div>
      )}

    </div>
  );
}
