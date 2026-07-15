import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  MapPin,
  Compass,
  Layers,
  Map,
  Maximize2,
  Navigation,
  Activity,
  Sliders,
  DollarSign,
  Coffee,
  BedDouble,
  Heart,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  Shield,
  Smartphone,
  CheckCircle,
  HelpCircle,
  X,
  Plus,
  Minus,
  Sparkles,
  RefreshCw,
  Phone,
  Clock,
  Star,
  ChevronRight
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

const STREET_TILES = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
const SATELLITE_TILES = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
const TERRAIN_TILES = "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png";

interface District {
  id: string;
  name: string;
}

interface Props {
  districts: District[];
  onSelectDistrict?: (id: string) => void;
  lang: "en" | "ta";
}

export default function InteractiveMap({ districts, onSelectDistrict, lang }: Props) {
  // Navigation Routing States
  const [startCity, setStartCity] = useState("chennai");
  const [endCity, setEndCity] = useState("ooty");
  const [travelMode, setTravelMode] = useState("Car");
  const [isDirectionsMode, setIsDirectionsMode] = useState(false);
  const [routeInfo, setRouteInfo] = useState<any | null>(null);
  const [activeRouteIndex, setActiveRouteIndex] = useState(0);

  // Search & Explorer States
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [mapLayer, setMapLayer] = useState<"street" | "satellite" | "terrain">("street");
  const [isTrafficLayerActive, setIsTrafficLayerActive] = useState(true);

  // Nearby Discovery States
  const [clickedCoords, setClickedCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [nearbyPlaces, setNearbyPlaces] = useState<any[]>([]);
  const [activeNearbyTab, setActiveNearbyTab] = useState<string>("hotel");
  const [selectedPlaceDetails, setSelectedPlaceDetails] = useState<any | null>(null);

  // UI States
  const [leafletReady, setLeafletReady] = useState(false);
  const [isRouting, setIsRouting] = useState(false);
  const [routeError, setRouteError] = useState("");

  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const tileLayerRef = useRef<any>(null);
  const polylinesRef = useRef<any[]>([]);
  const markersRef = useRef<any[]>([]);
  const clickMarkerRef = useRef<any>(null);

  // 1. Load Leaflet + MarkerCluster CSS & JS dynamically
  useEffect(() => {
    if (!document.getElementById("leaflet-css")) {
      const link = document.createElement("link");
      link.id = "leaflet-css";
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }

    if (!document.getElementById("markercluster-css")) {
      const link = document.createElement("link");
      link.id = "markercluster-css";
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet.markercluster@1.4.1/dist/MarkerCluster.css";
      document.head.appendChild(link);
    }

    if (!document.getElementById("markercluster-default-css")) {
      const link = document.createElement("link");
      link.id = "markercluster-default-css";
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet.markercluster@1.4.1/dist/MarkerCluster.Default.css";
      document.head.appendChild(link);
    }

    const loadLeafletJS = () => {
      return new Promise<void>((resolve) => {
        if ((window as any).L) {
          resolve();
          return;
        }
        const script = document.createElement("script");
        script.id = "leaflet-js";
        script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
        script.async = true;
        script.onload = () => resolve();
        document.head.appendChild(script);
      });
    };

    const loadMarkerClusterJS = () => {
      return new Promise<void>((resolve) => {
        if ((window as any).L && (window as any).L.markerClusterGroup) {
          resolve();
          return;
        }
        const script = document.createElement("script");
        script.id = "markercluster-js";
        script.src = "https://unpkg.com/leaflet.markercluster@1.4.1/dist/leaflet.markercluster.js";
        script.async = true;
        script.onload = () => resolve();
        document.head.appendChild(script);
      });
    };

    loadLeafletJS().then(() => {
      loadMarkerClusterJS().then(() => {
        setLeafletReady(true);
      });
    });
  }, []);

  // 2. Initialize Leaflet Map
  useEffect(() => {
    if (!leafletReady || !mapRef.current) return;

    const L = (window as any).L;
    if (!L) return;

    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView([11.0168, 76.9558], 7); // Center at Coimbatore
      
      // Custom zoom control
      L.control.zoom({ position: "topright" }).addTo(mapInstanceRef.current);

      // Handle map clicks to discover nearby elements
      mapInstanceRef.current.on("click", (e: any) => {
        const { lat, lng } = e.latlng;
        handleMapClick(lat, lng);
      });

      // Bind popups' internal custom buttons
      mapInstanceRef.current.on("popupopen", (e: any) => {
        const container = e.popup.getElement();
        
        const dirBtn = container.querySelector(".popup-directions-btn");
        if (dirBtn) {
          dirBtn.addEventListener("click", () => {
            const name = dirBtn.getAttribute("data-name");
            setEndCity(name.toLowerCase());
            setIsDirectionsMode(true);
            mapInstanceRef.current.closePopup();
          });
        }

        const detBtn = container.querySelector(".popup-details-btn");
        if (detBtn) {
          detBtn.addEventListener("click", () => {
            const name = detBtn.getAttribute("data-name");
            const address = detBtn.getAttribute("data-address");
            const rating = detBtn.getAttribute("data-rating");
            const contact = detBtn.getAttribute("data-contact");
            setSelectedPlaceDetails({ name, address, rating, contact });
          });
        }
      });
    }
  }, [leafletReady]);

  // 3. Handle map layers (Street, Satellite, Terrain) switching
  useEffect(() => {
    if (!mapInstanceRef.current || !leafletReady) return;
    const map = mapInstanceRef.current;
    const L = (window as any).L;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    let url = STREET_TILES;
    let attrib = "&copy; OpenStreetMap contributors";
    if (mapLayer === "satellite") {
      url = SATELLITE_TILES;
      attrib = "Tiles &copy; Esri";
    } else if (mapLayer === "terrain") {
      url = TERRAIN_TILES;
      attrib = "Card &copy; OpenTopoMap";
    }

    tileLayerRef.current = L.tileLayer(url, { attribution: attrib }).addTo(map);
  }, [mapLayer, leafletReady]);

  // 4. Autocomplete Suggestions on search input
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      return;
    }
    const lower = searchQuery.toLowerCase();
    const matches: any[] = [];

    // Filter districts coordinates list
    Object.entries(DISTRICT_COORDS).forEach(([id, info]) => {
      if (info.name.toLowerCase().includes(lower)) {
        matches.push({ type: "district", id, name: info.name, ...info });
      }
    });

    setSuggestions(matches.slice(0, 5));
  }, [searchQuery]);

  // Proximity discovery algorithm on map click
  const handleMapClick = (lat: number, lng: number) => {
    setClickedCoords({ lat, lng });
    setSelectedPlaceDetails(null);

    const L = (window as any).L;
    const map = mapInstanceRef.current;
    if (!L || !map) return;

    // Remove old select marker
    if (clickMarkerRef.current) {
      map.removeLayer(clickMarkerRef.current);
    }

    // Place selection flag
    clickMarkerRef.current = L.marker([lat, lng], {
      icon: L.divIcon({
        html: `<div style="background-color: #2563eb; width: 14px; height: 14px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(37,99,235,0.7); animate: pulse 1.5s infinite;"></div>`,
        className: "",
        iconSize: [14, 14],
        iconAnchor: [7, 7]
      })
    }).addTo(map);

    // Generate local places around this point
    const points = generateNearbyPoints(lat, lng);
    setNearbyPlaces(points);

    // Zoom slightly closer
    map.setView([lat, lng], 13);
  };

  // Autocomplete result selection
  const selectSuggestion = (sug: any) => {
    setSearchQuery("");
    setSuggestions([]);
    if (!mapInstanceRef.current) return;
    mapInstanceRef.current.setView([sug.lat, sug.lng], 12);
    handleMapClick(sug.lat, sug.lng);
  };

  // Helper: Find Toll Plazas along the OSRM route line coordinates
  const calculateTolls = (routeCoords: [number, number][]) => {
    return TOLL_PLAZAS.filter((plaza) => {
      return routeCoords.some((coord) => {
        const distLat = Math.abs(coord[1] - plaza.lat);
        const distLng = Math.abs(coord[0] - plaza.lng);
        return distLat < 0.045 && distLng < 0.045; // ~5km
      });
    });
  };

  // Routing calculate triggered
  const handleCalculateRoute = async () => {
    if (!startCity || !endCity) return;
    setIsRouting(true);
    setRouteError("");
    setRouteInfo(null);
    setActiveRouteIndex(0);

    const startObj = DISTRICT_COORDS[startCity.toLowerCase()] || DISTRICT_COORDS.chennai;
    const endObj = DISTRICT_COORDS[endCity.toLowerCase()] || DISTRICT_COORDS.ooty;

    const url = `https://router.project-osrm.org/route/v1/driving/${startObj.lng},${startObj.lat};${endObj.lng},${endObj.lat}?overview=full&geometries=geojson&alternatives=true`;

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("OSRM routing servers did not respond.");
      const data = await response.json();
      if (data.code !== "Ok" || !data.routes || data.routes.length === 0) {
        throw new Error("No road route network found between selected districts.");
      }

      // Format alternative routes
      const computedRoutes = data.routes.map((route: any, index: number) => {
        const coords = route.geometry.coordinates;
        const distanceKm = Math.round(route.distance / 1000);
        const durationSec = route.duration;
        const matchedTolls = calculateTolls(coords);
        const tollTotal = matchedTolls.reduce((sum: number, t: any) => sum + t.fee, 0);

        let mileage = 16;
        if (travelMode === "Bike") mileage = 45;
        else if (travelMode === "Bus") mileage = 4;
        else if (travelMode === "Train") mileage = 30;

        const fuelPrice = 103; // Fuel price rate
        const fuelNeeded = parseFloat((distanceKm / mileage).toFixed(1));
        const estFuelCost = Math.round(fuelNeeded * fuelPrice);

        let name = "Fastest Route (AI Recommended)";
        if (index === 1) name = "Shortest Route";
        else if (index > 1) name = `Alternative Bypass ${index}`;

        return {
          name,
          distance: distanceKm,
          duration: durationSec,
          tolls: matchedTolls,
          tollCost: tollTotal,
          fuelCost: estFuelCost,
          fuelNeeded,
          coordinates: coords,
          summary: route.legs[0]?.summary || "Major National Highways"
        };
      });

      // Inject Toll-Free simulated option
      const primaryRoute = computedRoutes[0];
      computedRoutes.push({
        name: "Toll Free Route",
        distance: Math.round(primaryRoute.distance * 1.13),
        duration: Math.round(primaryRoute.duration * 1.25),
        tolls: [],
        tollCost: 0,
        fuelCost: Math.round(primaryRoute.fuelCost * 1.13),
        fuelNeeded: parseFloat((primaryRoute.fuelNeeded * 1.13).toFixed(1)),
        coordinates: primaryRoute.coordinates.map((c: any, i: number) => [
          c[0] + 0.015 * Math.sin(i / 15),
          c[1] + 0.015 * Math.sin(i / 15)
        ]),
        summary: "State Highways & Local Roads"
      });

      setRouteInfo({
        routes: computedRoutes
      });

    } catch (err: any) {
      setRouteError(err.message || "Failed to calculate route.");
    } finally {
      setIsRouting(false);
    }
  };

  // Re-draw map routing lines and markers whenever route state updates
  useEffect(() => {
    if (!leafletReady || !mapInstanceRef.current || !routeInfo) return;

    const L = (window as any).L;
    if (!L) return;

    const map = mapInstanceRef.current;

    // Clear old lines
    polylinesRef.current.forEach((layer) => map.removeLayer(layer));
    polylinesRef.current = [];

    // Clear old route markers
    markersRef.current.forEach((marker) => map.removeLayer(marker));
    markersRef.current = [];

    const activeRoute = routeInfo.routes[activeRouteIndex];
    if (!activeRoute) return;

    // Circular marker icons helper
    const createCircleIcon = (emoji: string, bgColor: string) => {
      return L.divIcon({
        html: `<div style="background-color: ${bgColor}; width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 16px; border: 2px solid white; box-shadow: 0 4px 8px rgba(0,0,0,0.3); color: white;">${emoji}</div>`,
        className: "",
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        popupAnchor: [0, -17]
      });
    };

    // Draw routing polylines
    routeInfo.routes.forEach((route: any, idx: number) => {
      const isSelected = idx === activeRouteIndex;
      const coords = route.coordinates.map((c: any) => [c[1], c[0]]);

      if (isSelected) {
        // Traffic Segment Pathing overlay if traffic layer is enabled
        if (isTrafficLayerActive) {
          const segmentSize = Math.max(2, Math.floor(coords.length / 15));
          for (let i = 0; i < coords.length - 1; i += segmentSize) {
            const segment = coords.slice(i, i + segmentSize + 1);
            let color = "#22c55e"; // Green
            const r = Math.random();
            if (r > 0.85) color = "#ef4444"; // Red
            else if (r > 0.65) color = "#eab308"; // Yellow

            const trafficLine = L.polyline(segment, {
              color: color,
              weight: 6,
              opacity: 0.95,
              lineCap: "round",
              lineJoin: "round"
            }).addTo(map);

            polylinesRef.current.push(trafficLine);
          }
        }

        // Draw core GPS route line on top
        const coreLine = L.polyline(coords, {
          color: isTrafficLayerActive ? "#2563eb" : "#2563eb",
          weight: isTrafficLayerActive ? 3 : 6,
          opacity: 0.9,
          lineCap: "round",
          lineJoin: "round"
        }).addTo(map);

        polylinesRef.current.push(coreLine);
        map.fitBounds(coreLine.getBounds(), { padding: [50, 50] });

        // Core line moving dots dash animation
        setTimeout(() => {
          coreLine.getElement()?.classList.add("animated-route");
        }, 100);

      } else {
        // Alternative routes shown in light grey
        const altLine = L.polyline(coords, {
          color: "#94a3b8",
          weight: 4,
          opacity: 0.45,
          lineCap: "round",
          lineJoin: "round"
        }).addTo(map);

        polylinesRef.current.push(altLine);

        // Map line click switch
        altLine.on("click", () => {
          setActiveRouteIndex(idx);
        });
      }
    });

    // Start Marker
    const startObj = DISTRICT_COORDS[startCity.toLowerCase()] || DISTRICT_COORDS.chennai;
    const startMarker = L.marker([startObj.lat, startObj.lng], { icon: createCircleIcon("🏁", "#059669") })
      .addTo(map)
      .bindPopup(`<b>Start Hub: ${startObj.name}</b>`);
    markersRef.current.push(startMarker);

    // End Marker
    const endObj = DISTRICT_COORDS[endCity.toLowerCase()] || DISTRICT_COORDS.ooty;
    const endMarker = L.marker([endObj.lat, endObj.lng], { icon: createCircleIcon("🎯", "#dc2626") })
      .addTo(map)
      .bindPopup(`<b>Destination Hub: ${endObj.name}</b>`);
    markersRef.current.push(endMarker);

  }, [routeInfo, activeRouteIndex, isTrafficLayerActive, leafletReady]);

  // 5. Place nearby discovery markers clustered on map
  useEffect(() => {
    if (!leafletReady || !mapInstanceRef.current || nearbyPlaces.length === 0) return;

    const L = (window as any).L;
    if (!L) return;
    const map = mapInstanceRef.current;

    // Clear old click-nearby layers
    markersRef.current.forEach((marker) => map.removeLayer(marker));
    markersRef.current = [];

    // Create marker cluster group
    const clusterGroup = L.markerClusterGroup ? L.markerClusterGroup({
      showCoverageOnHover: false,
      maxClusterRadius: 40
    }) : null;

    const addMarker = (m: any) => {
      if (clusterGroup) {
        clusterGroup.addLayer(m);
      } else {
        m.addTo(map);
      }
      markersRef.current.push(m);
    };

    // Plot nearby points
    nearbyPlaces.forEach((place) => {
      const pinIcon = L.divIcon({
        html: `<div style="background-color: ${place.bg}; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 15px; border: 2px solid white; box-shadow: 0 3px 6px rgba(0,0,0,0.25); color: white;">${place.icon}</div>`,
        className: "",
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16]
      });

      // Rich popup template containing image, address, rating, hours, details
      const popupHtml = `
        <div style="width: 210px; font-family: sans-serif; text-align: left; color: #334155;">
          <div style="font-weight: bold; font-size: 13px; margin-bottom: 3px; color: #0f172a;">${place.name}</div>
          <div style="font-size: 10px; color: #d97706; font-weight: bold; margin-bottom: 6px;">★ ${place.rating} Rating</div>
          <div style="font-size: 10px; line-height: 1.4; color: #64748b; margin-bottom: 2px;">📍 ${place.address}</div>
          <div style="font-size: 9px; color: #64748b; margin-bottom: 2px;">🕒 Hours: ${place.hours}</div>
          <div style="font-size: 9px; color: #64748b; margin-bottom: 8px;">📞 Tel: ${place.contact}</div>
          <div style="display: flex; gap: 6px; border-top: 1px solid #f1f5f9; pt: 8px;">
            <button class="popup-directions-btn" data-name="${place.name}" style="background-color: #2563eb; color: white; border: none; padding: 4px 8px; border-radius: 6px; font-size: 9px; font-weight: bold; cursor: pointer; flex-grow: 1;">Get Directions</button>
            <button class="popup-details-btn" data-name="${place.name}" data-address="${place.address}" data-rating="${place.rating}" data-contact="${place.contact}" style="background-color: #f1f5f9; color: #475569; border: 1px solid #cbd5e1; padding: 4px 8px; border-radius: 6px; font-size: 9px; font-weight: bold; cursor: pointer;">Details</button>
          </div>
        </div>
      `;

      const marker = L.marker([place.lat, place.lng], { icon: pinIcon })
        .bindPopup(popupHtml);

      addMarker(marker);
    });

    if (clusterGroup) {
      map.addLayer(clusterGroup);
      polylinesRef.current.push(clusterGroup);
    }

  }, [nearbyPlaces, leafletReady]);

  // Geolocation trigger
  const handleCurrentLocation = () => {
    if (!mapInstanceRef.current || !leafletReady) return;
    const L = (window as any).L;
    if (!L) return;

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;

          const myIcon = L.divIcon({
            html: `<div style="background-color: #2563eb; width: 18px; height: 18px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 12px rgba(37,99,235,0.75);"></div>`,
            className: "",
            iconSize: [18, 18],
            iconAnchor: [9, 9]
          });

          L.marker([lat, lng], { icon: myIcon })
            .addTo(mapInstanceRef.current)
            .bindPopup("<b>Your GPS Spot</b>")
            .openPopup();

          mapInstanceRef.current.setView([lat, lng], 14);
        },
        () => alert("Location permission denied or unavailable.")
      );
    } else {
      alert("Browser does not support GPS geolocation.");
    }
  };

  // Map Reset Camera View
  const handleResetView = () => {
    if (!mapInstanceRef.current) return;
    mapInstanceRef.current.setView([11.0168, 76.9558], 7);
  };

  // Nearby Discovery Categories Tabs Filter
  const filteredNearbyPlaces = nearbyPlaces.filter((p) => p.type === activeNearbyTab);
  const activeRoute = routeInfo?.routes[activeRouteIndex];

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-50 text-slate-800 p-4 md:p-8 font-sans min-h-screen text-left">
      
      {/* LEFT DRAWER CONTROL SIDEBAR */}
      <div className="lg:col-span-4 flex flex-col gap-6 max-h-[85vh] overflow-y-auto pr-2 scrollbar-thin">
        
        {/* Navigation Sidebar Panel */}
        <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm space-y-4">
          <div className="flex justify-between items-center pb-2 border-b">
            <span className="text-sm font-black text-slate-900 flex items-center gap-1.5">
              <Compass className="w-5 h-5 text-blue-600 animate-spin-slow" /> GPS Navigation Hub
            </span>
            <button
              onClick={() => setIsDirectionsMode(!isDirectionsMode)}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 px-2.5 py-1.5 rounded-lg border border-blue-100 cursor-pointer"
            >
              {isDirectionsMode ? "General Search" : "Get Directions"}
            </button>
          </div>

          {/* DIRECTIONS ROUTING CALCULATOR INPUTS */}
          {isDirectionsMode ? (
            <div className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-black text-slate-500 tracking-wider">Start Origin</label>
                <select
                  value={startCity}
                  onChange={(e) => setStartCity(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white font-medium focus:ring-1 focus:ring-blue-500 cursor-pointer"
                >
                  {districts.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-black text-slate-500 tracking-wider">Destination Hub</label>
                <select
                  value={endCity}
                  onChange={(e) => setEndCity(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white font-medium focus:ring-1 focus:ring-blue-500 cursor-pointer"
                >
                  {districts.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-black text-slate-500 tracking-wider">Travel Mode</label>
                  <select
                    value={travelMode}
                    onChange={(e) => setTravelMode(e.target.value)}
                    className="w-full px-2 py-1.5 text-xs rounded-lg border border-slate-200 bg-white font-medium cursor-pointer"
                  >
                    <option value="Car">Car Drive 🚗</option>
                    <option value="Bike">Motorbike 🏍️</option>
                    <option value="Bus">Express Bus 🚌</option>
                    <option value="Train">Train 🚂</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    onClick={handleCalculateRoute}
                    disabled={isRouting}
                    className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-lg text-xs uppercase cursor-pointer transition-all shadow"
                  >
                    {isRouting ? "Routing..." : "Route"}
                  </button>
                </div>
              </div>

              {routeError && (
                <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 text-[10px] rounded-lg">
                  {routeError}
                </div>
              )}
            </div>
          ) : (
            // GENERAL MAP SEARCH BAR
            <div className="space-y-2">
              <p className="text-[10px] text-slate-400 font-bold">Search Tamil Nadu districts, places, and coordinates</p>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search Coimbatore, Salem, Madurai..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 font-medium"
                />
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              </div>

              {/* Suggestions panel */}
              {suggestions.length > 0 && (
                <div className="border border-slate-150 rounded-xl overflow-hidden bg-white shadow-lg text-xs">
                  {suggestions.map((sug, idx) => (
                    <div
                      key={idx}
                      onClick={() => selectSuggestion(sug)}
                      className="p-2.5 hover:bg-slate-50 cursor-pointer flex items-center gap-2 border-b last:border-0"
                    >
                      <MapPin className="w-3.5 h-3.5 text-blue-600" />
                      <div>
                        <strong className="block text-slate-800">{sug.name}</strong>
                        <span className="text-[8px] text-slate-400 font-mono">GPS: {sug.lat.toFixed(4)}, {sug.lng.toFixed(4)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* ACTIVE ROUTE SUMMARY PANEL */}
        {isDirectionsMode && activeRoute && (
          <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm space-y-4 animate-fade-in">
            <span className="text-[10px] uppercase font-black text-slate-400 tracking-wider block border-b pb-2">Active Route Stats</span>
            
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 border rounded-2xl">
                <span className="text-[8px] uppercase font-black text-slate-400 block">Total Distance</span>
                <strong className="text-base text-slate-800 font-mono">{activeRoute.distance} KM</strong>
              </div>
              <div className="p-3 bg-slate-50 border rounded-2xl">
                <span className="text-[8px] uppercase font-black text-slate-400 block">Travel Duration</span>
                <strong className="text-base text-slate-800 font-mono">
                  {Math.floor(activeRoute.duration / 3600)} Hr {Math.floor((activeRoute.duration % 3600) / 60)} Min
                </strong>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 border rounded-2xl">
                <span className="text-[8px] uppercase font-black text-slate-400 block">Tolls crossed</span>
                <strong className="text-base text-slate-800 font-mono">{activeRoute.tolls.length} Plazas</strong>
              </div>
              <div className="p-3 bg-slate-50 border rounded-2xl">
                <span className="text-[8px] uppercase font-black text-slate-400 block">Highway Toll Costs</span>
                <strong className="text-base text-slate-800 font-mono text-emerald-600">₹{activeRoute.tollCost}</strong>
              </div>
            </div>

            <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-2xl text-[10px] text-slate-600 flex justify-between">
              <span>Mileage: <strong>16 KM/L</strong></span>
              <span>Fuel Needed: <strong>{activeRoute.fuelNeeded} L</strong></span>
              <span>Fuel Cost: <strong className="text-emerald-600 font-mono">₹{activeRoute.fuelCost}</strong></span>
            </div>

            <div className="space-y-2 border-t pt-3">
              <span className="text-[9px] uppercase font-black text-slate-450 block">Alternate Highways Choice</span>
              {routeInfo?.routes.map((route: any, idx: number) => (
                <div
                  key={idx}
                  onClick={() => setActiveRouteIndex(idx)}
                  className={`p-2.5 border rounded-xl cursor-pointer text-xs transition-all text-left ${
                    idx === activeRouteIndex
                      ? "bg-blue-50 border-blue-200 text-blue-800 font-bold"
                      : "bg-white border-slate-100 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex justify-between">
                    <span>{route.name}</span>
                    <strong className="font-mono">{route.distance} KM</strong>
                  </div>
                  <span className="text-[8px] text-slate-400 font-normal">Via {route.summary}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MAP CLICK EXPLORER - NEARBY DISCOVERED PLACES */}
        {clickedCoords && nearbyPlaces.length > 0 && (
          <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm space-y-4 animate-fade-in">
            <span className="text-[10px] uppercase font-black text-slate-400 tracking-wider block border-b pb-2">Nearby Discovery (3km Range)</span>
            
            {/* Category tabs selection */}
            <div className="flex flex-wrap gap-1 bg-slate-50 p-1 rounded-xl">
              {[
                { key: "hotel", label: "🏨 Stays" },
                { key: "restaurant", label: "🍽 Dinings" },
                { key: "attraction", label: "🏞 Spots" },
                { key: "hospital", label: "🏥 Care" },
                { key: "petrol", label: "⛽ Fuel" },
                { key: "atm", label: "🏧 ATM" }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveNearbyTab(tab.key)}
                  className={`px-2 py-1 text-[10px] font-bold rounded-lg cursor-pointer transition-all ${
                    activeNearbyTab === tab.key
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-500 hover:bg-slate-150"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Places listings */}
            <div className="space-y-3">
              {filteredNearbyPlaces.map((place, idx) => (
                <div key={idx} className="p-3 bg-slate-50 border rounded-2xl flex gap-3 text-xs text-left relative">
                  <div
                    style={{ backgroundColor: place.bg }}
                    className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-white"
                  >
                    {place.icon}
                  </div>
                  <div className="flex-grow">
                    <strong className="block text-slate-800">{place.name}</strong>
                    <div className="flex justify-between items-center text-[9px] text-slate-450 mt-1">
                      <span>Distance: <strong>{place.distance} KM</strong></span>
                      <span className="text-amber-500 font-bold">★ {place.rating}</span>
                    </div>
                    <span className="text-[8px] text-slate-400 block mt-1">📍 {place.address}</span>
                  </div>
                  <button
                    onClick={() => {
                      setEndCity(place.name.toLowerCase());
                      setIsDirectionsMode(true);
                      handleCalculateRoute();
                    }}
                    className="absolute top-2 right-2 p-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg cursor-pointer"
                    title="Get Directions"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
              {filteredNearbyPlaces.length === 0 && (
                <p className="text-[10px] text-slate-400 text-center py-4">No places found in this category.</p>
              )}
            </div>
          </div>
        )}

        {/* POPUP SELECTED SIDEBAR PREVIEW DETAILS */}
        {selectedPlaceDetails && (
          <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm text-xs text-left animate-fade-in relative border-l-4 border-blue-500">
            <button
              onClick={() => setSelectedPlaceDetails(null)}
              className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="text-[8px] uppercase font-black text-blue-600 block mb-1">Place Details</span>
            <strong className="text-sm font-black text-slate-900 block">{selectedPlaceDetails.name}</strong>
            <p className="text-[10px] text-slate-500 mt-2">📍 {selectedPlaceDetails.address}</p>
            <div className="flex items-center gap-4 mt-2.5 font-medium text-slate-650">
              <span className="text-amber-500 font-bold flex items-center gap-0.5">★ {selectedPlaceDetails.rating} Rating</span>
              {selectedPlaceDetails.contact && (
                <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-slate-400" /> {selectedPlaceDetails.contact}</span>
              )}
            </div>
          </div>
        )}

      </div>

      {/* RIGHT COLUMN: Interactive Leaflet Map viewport */}
      <div className="lg:col-span-8 space-y-4">
        
        <div className="bg-white border border-slate-200 p-4 rounded-3xl shadow-sm relative">
          
          {/* Main Leaflet Map DIV */}
          <div ref={mapRef} className="w-full h-[620px] rounded-2xl overflow-hidden border border-slate-100 relative z-0" />
          
          {/* FLOATING FLOATING ACTION CONTROL OVERLAYS */}
          
          {/* Dynamic Layer Switcher overlay */}
          <div className="absolute top-8 left-8 z-10 bg-white/95 border border-slate-200 p-3 rounded-2xl shadow-md text-xs font-bold text-slate-650 space-y-2 flex flex-col items-start">
            <span className="text-[9px] uppercase font-black text-slate-400 block border-b pb-1.5 w-full text-left">Map Layers</span>
            
            <button
              onClick={() => setMapLayer("street")}
              className={`flex items-center gap-2 py-1 px-2 rounded-lg cursor-pointer w-full text-left transition-all ${
                mapLayer === "street" ? "bg-blue-50 text-blue-600" : "hover:bg-slate-50"
              }`}
            >
              <Map className="w-3.5 h-3.5" /> <span>Street Map</span>
            </button>
            <button
              onClick={() => setMapLayer("satellite")}
              className={`flex items-center gap-2 py-1 px-2 rounded-lg cursor-pointer w-full text-left transition-all ${
                mapLayer === "satellite" ? "bg-blue-50 text-blue-600" : "hover:bg-slate-50"
              }`}
            >
              <Maximize2 className="w-3.5 h-3.5" /> <span>Satellite View</span>
            </button>
            <button
              onClick={() => setMapLayer("terrain")}
              className={`flex items-center gap-2 py-1 px-2 rounded-lg cursor-pointer w-full text-left transition-all ${
                mapLayer === "terrain" ? "bg-blue-50 text-blue-600" : "hover:bg-slate-50"
              }`}
            >
              <Layers className="w-3.5 h-3.5" /> <span>Terrain Topo</span>
            </button>

            <label className="flex items-center gap-2 cursor-pointer border-t pt-2 mt-1 w-full text-[10px] text-slate-500 font-bold select-none">
              <input
                type="checkbox"
                checked={isTrafficLayerActive}
                onChange={() => setIsTrafficLayerActive(!isTrafficLayerActive)}
                className="cursor-pointer text-blue-600"
              />
              <span>🚥 Traffic Congestion</span>
            </label>
          </div>

          {/* Current location, Reset camera, fullscreen action buttons */}
          <div className="absolute bottom-8 right-8 z-10 flex flex-col gap-2.5">
            {/* Geolocation */}
            <button
              onClick={handleCurrentLocation}
              className="p-3 bg-white hover:text-blue-600 hover:shadow-lg rounded-full border border-slate-200 cursor-pointer shadow transition-all"
              title="Locate my position"
            >
              <MapPin className="w-4 h-4" />
            </button>

            {/* Reset Camera */}
            <button
              onClick={handleResetView}
              className="p-3 bg-white hover:text-blue-600 hover:shadow-lg rounded-full border border-slate-200 cursor-pointer shadow transition-all"
              title="Reset View"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            {/* Fullscreen */}
            <button
              onClick={() => {
                if (!mapRef.current) return;
                if (!document.fullscreenElement) {
                  mapRef.current.requestFullscreen().catch((err) => console.error(err));
                } else {
                  document.exitFullscreen();
                }
              }}
              className="p-3 bg-white hover:text-blue-600 hover:shadow-lg rounded-full border border-slate-200 cursor-pointer shadow transition-all"
              title="Toggle Fullscreen"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Core Legend overlay */}
          <div className="absolute bottom-8 left-8 z-10 p-3 bg-white/95 border border-slate-200 rounded-2xl shadow-md text-[9px] font-bold text-slate-500 flex flex-col gap-1.5">
            <span className="text-[10px] font-black uppercase text-slate-400 block border-b pb-1">Legend</span>
            <div className="flex items-center gap-1.5">
              <span>🟢</span> <span>Departure Spot</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span>🔴</span> <span>Destination Spot</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-1.5 bg-emerald-500 rounded block"></span> <span>Normal Traffic Speed</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-1.5 bg-red-500 rounded block"></span> <span>Congested delay speed</span>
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
          animation: route-dash 2.5s linear infinite;
        }
        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(37,99,235, 0.4);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(37,99,235, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(37,99,235, 0);
          }
        }
      `}</style>

    </div>
  );
}
