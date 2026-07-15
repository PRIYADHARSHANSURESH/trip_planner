import React, { useState, useRef } from "react";
import { Search, MapPin, Compass, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

interface DistrictMapData {
  id: string;
  name: string;
  points: string; // SVG Polygon coordinates
  centerX: number; // For placing labels
  centerY: number;
  region: "North" | "Central" | "West" | "East" | "South";
  highlights: string;
  attractionType: "Temple" | "Hill Station" | "Beach" | "Wildlife" | "Waterfall" | "Heritage";
}

const districtsList: DistrictMapData[] = [
  // North Region
  { id: "tiruvallur", name: "Tiruvallur", points: "250,50 300,60 305,100 270,110 240,90", centerX: 275, centerY: 80, region: "North", highlights: "Poondi Reservoir, Veeraraghava Temple", attractionType: "Temple" },
  { id: "chennai", name: "Chennai", points: "305,85 330,90 325,110 300,105", centerX: 315, centerY: 98, region: "North", highlights: "Marina Beach, Fort St. George", attractionType: "Beach" },
  { id: "chengalpattu", name: "Chengalpattu", points: "300,105 325,110 310,180 275,160 270,110 305,100", centerX: 298, centerY: 140, region: "North", highlights: "Mahabalipuram Shore Temple", attractionType: "Heritage" },
  { id: "kancheepuram", name: "Kancheepuram", points: "230,115 270,110 275,160 220,170 210,135", centerX: 245, centerY: 140, region: "North", highlights: "Varadharaja Perumal Temple, Silk Sari Weaving", attractionType: "Temple" },
  { id: "ranipet", name: "Ranipet", points: "200,90 240,90 230,115 210,135 190,120", centerX: 215, centerY: 110, region: "North", highlights: "Ratnagiri Murugan Temple, Leather Trade Heritage", attractionType: "Heritage" },
  { id: "vellore", name: "Vellore", points: "150,100 200,90 190,120 145,130", centerX: 170, centerY: 110, region: "North", highlights: "Vellore Stone Fort, Golden Temple Sripuram", attractionType: "Heritage" },
  { id: "tirupathur", name: "Tirupathur", points: "110,130 145,130 140,175 100,160", centerX: 125, centerY: 150, region: "North", highlights: "Yelagiri Hills, Jalagamparai Waterfalls", attractionType: "Hill Station" },
  { id: "tiruvannamalai", name: "Tiruvannamalai", points: "190,120 210,135 220,170 250,185 220,240 170,210 140,175", centerX: 190, centerY: 180, region: "North", highlights: "Arunachaleswarar Temple, Ramana Ashram", attractionType: "Temple" },

  // East Region
  { id: "villupuram", name: "Villupuram", points: "250,185 275,160 310,180 295,230 255,245 220,240", centerX: 270, centerY: 210, region: "East", highlights: "Gingee Fort, Auroville International Township", attractionType: "Heritage" },
  { id: "kallakurichi", name: "Kallakurichi", points: "170,210 220,240 255,245 225,290 175,270 125,210", centerX: 200, centerY: 245, region: "East", highlights: "Kalvarayan Hills, Megam Waterfalls", attractionType: "Waterfall" },
  { id: "cuddalore", name: "Cuddalore", points: "295,230 315,240 300,300 260,285 255,245", centerX: 285, centerY: 265, region: "East", highlights: "Pichavaram Mangrove Forest, Silver Beach", attractionType: "Wildlife" },
  { id: "ariyalur", name: "Ariyalur", points: "195,305 250,300 235,345 190,345", centerX: 218, centerY: 320, region: "East", highlights: "Gangaikonda Cholapuram Chola Temple", attractionType: "Temple" },
  { id: "perambalur", name: "Perambalur", points: "145,310 195,305 190,345 140,360", centerX: 168, centerY: 330, region: "East", highlights: "Ranjankudi Fort, Sathanur Dam", attractionType: "Heritage" },
  { id: "thanjavur", name: "Thanjavur", points: "175,365 235,345 255,380 230,440 200,410 165,420", centerX: 210, centerY: 390, region: "East", highlights: "Brihadeeswarar Big Temple, Thanjavur Palace", attractionType: "Temple" },
  { id: "tiruvarur", name: "Tiruvarur", points: "255,380 290,380 280,435 230,440", centerX: 265, centerY: 410, region: "East", highlights: "Thyagaraja Temple, Muthupet Mangroves", attractionType: "Temple" },
  { id: "nagapattinam", name: "Nagapattinam", points: "290,380 305,385 300,435 280,435", centerX: 292, centerY: 410, region: "East", highlights: "Velankanni Basilica, Nagore Dargah Shrines", attractionType: "Heritage" },
  { id: "mayiladuthurai", name: "Mayiladuthurai", points: "250,300 285,310 305,350 255,380 235,345", centerX: 265, centerY: 335, region: "East", highlights: "Tharangambadi Danish Fort, Poompuhar Beach", attractionType: "Heritage" },

  // West Region
  { id: "krishnagiri", name: "Krishnagiri", points: "50,110 110,105 110,130 100,160 55,150", centerX: 75, centerY: 130, region: "West", highlights: "Krishnagiri Dam, Rayakottai Fort", attractionType: "Heritage" },
  { id: "dharmapuri", name: "Dharmapuri", points: "55,150 100,160 125,210 70,220", centerX: 88, centerY: 185, region: "West", highlights: "Hogenakkal Waterfalls, Theerthamalai Temple", attractionType: "Waterfall" },
  { id: "salem", name: "Salem", points: "70,220 125,210 175,270 145,310 80,300", centerX: 110, centerY: 260, region: "West", highlights: "Yercaud Hills, 1008 Lingam Temple", attractionType: "Hill Station" },
  { id: "namakkal", name: "Namakkal", points: "80,300 145,310 140,360 90,350", centerX: 112, centerY: 330, region: "West", highlights: "Kolli Hills (70 hairpins), Namakkal Fort", attractionType: "Hill Station" },
  { id: "erode", name: "Erode", points: "5,200 70,220 80,300 30,320 15,260", centerX: 40, centerY: 260, region: "West", highlights: "Bhavanisagar Dam, Chennimalai Hill Temple", attractionType: "Heritage" },
  { id: "tiruppur", name: "Tiruppur", points: "-15,280 25,280 30,320 0,350 0,320", centerX: 8, centerY: 310, region: "West", highlights: "Knitwear Hub, Thirumoorthy Waterfalls", attractionType: "Heritage" },
  { id: "coimbatore", name: "Coimbatore", points: "-60,290 -15,280 10,320 -30,375 -60,350", centerX: -30, centerY: 330, region: "West", highlights: "Adiyogi Shiva Statue, Siruvani Waterfalls", attractionType: "Temple" },
  { id: "ooty", name: "Nilgiris (Ooty)", points: "-80,250 -30,240 -15,280 -60,290", centerX: -45, centerY: 265, region: "West", highlights: "Botanical Garden, Doddabetta Peak, Toy Train", attractionType: "Hill Station" },

  // Central Region
  { id: "karur", name: "Karur", points: "30,320 95,350 110,395 45,385", centerX: 70, centerY: 360, region: "Central", highlights: "Pasupatheeswarar Chola Temple, Handloom exports", attractionType: "Temple" },
  { id: "tiruchirappalli", name: "Trichy", points: "95,350 140,360 175,365 165,420 110,415 110,395", centerX: 130, centerY: 390, region: "Central", highlights: "Rockfort Temple, Srirangam Ranganathar Temple", attractionType: "Temple" },
  { id: "pudukkottai", name: "Pudukkottai", points: "165,420 200,410 230,440 205,490 150,480", centerX: 190, centerY: 450, region: "Central", highlights: "Sittannavasal Rock Art, Thirumayam Fort", attractionType: "Heritage" },

  // South Region
  { id: "dindigul", name: "Dindigul", points: "45,385 110,395 110,415 150,480 100,490 20,445", centerX: 80, centerY: 435, region: "South", highlights: "Dindigul Rock Fort, Palani Hill Murugan Temple", attractionType: "Heritage" },
  { id: "kodaikanal", name: "Kodaikanal", points: "15,385 45,385 20,445", centerX: 25, centerY: 400, region: "South", highlights: "Kodaikanal Lake, Bryant Park, Pillar Rocks", attractionType: "Hill Station" },
  { id: "theni", name: "Theni", points: "-25,460 20,445 30,510 -15,520", centerX: 0, centerY: 480, region: "South", highlights: "Suruli Falls, Meghamalai Mountain Estates", attractionType: "Waterfall" },
  { id: "madurai", name: "Madurai", points: "20,445 100,490 85,525 30,510", centerX: 60, centerY: 480, region: "South", highlights: "Meenakshi Amman Temple, Thirumalai Nayakkar Mahal", attractionType: "Temple" },
  { id: "sivagangai", name: "Sivagangai", points: "100,490 150,480 180,520 130,550 85,525", centerX: 130, centerY: 515, region: "South", highlights: "Chettinad Mansions, Pillayarpatti Ganesha Temple", attractionType: "Heritage" },
  { id: "rameshwaram", name: "Rameshwaram", points: "130,550 180,520 235,540 275,550 205,600 155,580", centerX: 200, centerY: 565, region: "South", highlights: "Ramanathaswamy Temple, Dhanushkodi Beach, Pamban Bridge", attractionType: "Beach" },
  { id: "virudhunagar", name: "Virudhunagar", points: "30,510 85,525 130,550 105,595 35,575", centerX: 75, centerY: 550, region: "South", highlights: "Srivilliputhur Andal Temple Tower (State Emblem)", attractionType: "Temple" },
  { id: "tenkasi", name: "Tenkasi", points: "-15,520 35,575 15,625 -20,600", centerX: 5, centerY: 570, region: "South", highlights: "Courtallam Spa Waterfalls, Kasi Viswanathar Temple", attractionType: "Waterfall" },
  { id: "tirunelveli", name: "Tirunelveli", points: "15,625 35,575 105,595 85,660 30,670", centerX: 55, centerY: 630, region: "South", highlights: "Nellaiappar Temple, Kalakkad Tiger Sanctuary", attractionType: "Temple" },
  { id: "thoothukudi", name: "Thoothukudi", points: "105,595 155,580 130,650 85,660", centerX: 120, centerY: 625, region: "South", highlights: "Tiruchendur Murugan Sea Temple, Pearl Fishing Port", attractionType: "Beach" },
  { id: "kanyakumari", name: "Kanyakumari", points: "30,670 85,660 70,710 45,705", centerX: 60, centerY: 685, region: "South", highlights: "Vivekananda Rock Memorial, Thiruvalluvar Statue", attractionType: "Beach" }
];

interface Props {
  onSelectDistrict: (id: string) => void;
  theme?: "dark" | "light";
}

export const TamilNaduMap: React.FC<Props> = ({ onSelectDistrict }) => {
  const [search, setSearch] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string>("All");
  const [selectedType, setSelectedType] = useState<string>("All");
  const [hoveredDistrict, setHoveredDistrict] = useState<DistrictMapData | null>(null);

  // Zoom and Pan States
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 100, y: 30 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const filteredDistricts = districtsList.filter((d) => {
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.highlights.toLowerCase().includes(search.toLowerCase());
    const matchesRegion = selectedRegion === "All" || d.region === selectedRegion;
    const matchesType = selectedType === "All" || d.attractionType === selectedType;
    return matchesSearch && matchesRegion && matchesType;
  });

  const getDistrictColor = (d: DistrictMapData) => {
    // If searched and doesn't match, fade it out
    if (search && !d.name.toLowerCase().includes(search.toLowerCase())) {
      return "rgba(100, 116, 139, 0.15)";
    }

    switch (d.attractionType) {
      case "Temple": return "rgba(249, 115, 22, 0.75)"; // Orange
      case "Hill Station": return "rgba(16, 185, 129, 0.75)"; // Emerald
      case "Beach": return "rgba(14, 165, 233, 0.75)"; // Sky Blue
      case "Wildlife": return "rgba(20, 184, 166, 0.75)"; // Teal
      case "Waterfall": return "rgba(59, 130, 246, 0.75)"; // Blue
      case "Heritage": return "rgba(217, 70, 239, 0.75)"; // Fuchsia
      default: return "rgba(148, 163, 184, 0.5)";
    }
  };

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.25, 0.75));
  const handleResetZoom = () => { setZoom(1); setPan({ x: 100, y: 30 }); };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <div className="card glass-card p-6 w-full flex flex-col items-center">
      {/* Header */}
      <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4 mb-5">
        <div>
          <h3 className="text-xl font-bold flex items-center gap-2 text-amber-500">
            <Compass className="animate-spin-slow text-amber-500" /> Interactive Tamil Nadu Map
          </h3>
          <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
            Hover to view highlights. Click a district to open its tourist details page.
          </p>
        </div>
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Search district (e.g. Ooty, Trichy)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl glass-input focus:ring-1 focus:ring-amber-500"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4" style={{ color: "var(--text-muted)" }} />
        </div>
      </div>

      {/* Region Filters */}
      <div className="w-full flex flex-wrap gap-2 mb-3 justify-center">
        <span className="text-xs py-1.5 px-2" style={{ color: "var(--text-muted)" }}>Region:</span>
        {["All", "North", "Central", "West", "East", "South"].map((reg) => (
          <button
            key={reg}
            onClick={() => setSelectedRegion(reg)}
            className={`px-3 py-1 text-xs rounded-lg transition-all ${
              selectedRegion === reg ? "bg-amber-500 text-slate-900 font-semibold" : ""
            }`}
            style={selectedRegion !== reg ? { background: "var(--badge-bg)", color: "var(--text-muted)" } : {}}
          >
            {reg}
          </button>
        ))}
      </div>

      {/* Category Legend Filters */}
      <div className="w-full flex flex-wrap gap-2 mb-5 justify-center">
        <span className="text-xs py-1.5 px-2" style={{ color: "var(--text-muted)" }}>Category:</span>
        {["All", "Temple", "Hill Station", "Beach", "Wildlife", "Waterfall", "Heritage"].map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`px-3 py-1 text-xs rounded-lg transition-all ${
              selectedType === type ? "bg-teal-500 text-slate-900 font-semibold" : ""
            }`}
            style={selectedType !== type ? { background: "var(--badge-bg)", color: "var(--text-muted)" } : {}}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Map Canvas with Dragging and Scaling */}
      <div
        className="relative w-full max-w-2xl rounded-3xl overflow-hidden border map-canvas"
        style={{
          background: "var(--map-bg)",
          borderColor: "var(--map-border)",
          aspectRatio: "4/5",
          cursor: isDragging ? "grabbing" : "grab",
          userSelect: "none"
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* Zoom Controls overlay */}
        <div className="absolute top-4 left-4 z-20 flex flex-col gap-2 no-print">
          <button onClick={handleZoomIn} className="p-2 rounded-xl bg-slate-900/80 border border-slate-750 text-slate-300 hover:text-white transition-all shadow-lg hover:scale-105 cursor-pointer">
            <ZoomIn className="w-4 h-4" />
          </button>
          <button onClick={handleZoomOut} className="p-2 rounded-xl bg-slate-900/80 border border-slate-750 text-slate-300 hover:text-white transition-all shadow-lg hover:scale-105 cursor-pointer">
            <ZoomOut className="w-4 h-4" />
          </button>
          <button onClick={handleResetZoom} className="p-2 rounded-xl bg-slate-900/80 border border-slate-750 text-slate-300 hover:text-white transition-all shadow-lg hover:scale-105 cursor-pointer">
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Vector SVG Boundary Layer */}
        <svg
          className="w-full h-full"
          viewBox="0 0 500 800"
          style={{ pointerEvents: "auto" }}
        >
          {/* Zoom and Pan translation group */}
          <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
            {filteredDistricts.map((d) => {
              const isHovered = hoveredDistrict?.id === d.id;
              const fill = getDistrictColor(d);
              return (
                <g key={d.id}>
                  {/* Clickable District Polygon Boundary */}
                  <polygon
                    points={d.points}
                    fill={fill}
                    stroke="rgba(255, 255, 255, 0.4)"
                    strokeWidth={isHovered ? 1.5 : 0.8}
                    style={{
                      cursor: "pointer",
                      transition: "all 0.25s ease",
                      filter: isHovered ? "drop-shadow(0 0 8px rgba(245, 158, 11, 0.4))" : "none"
                    }}
                    onClick={() => onSelectDistrict(d.id)}
                    onMouseEnter={() => setHoveredDistrict(d)}
                    onMouseLeave={() => setHoveredDistrict(null)}
                  />
                  {/* Styled District Name Label centered inside boundary */}
                  <text
                    x={d.centerX}
                    y={d.centerY}
                    fontSize="7"
                    fontWeight="800"
                    fill={isHovered ? "#fff" : "rgba(255, 255, 255, 0.85)"}
                    textAnchor="middle"
                    style={{
                      pointerEvents: "none",
                      textShadow: "0px 1px 3px rgba(0,0,0,0.9)",
                      fontFamily: "Plus Jakarta Sans, sans-serif",
                      transition: "all 0.2s ease"
                    }}
                  >
                    {d.name}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>

        {/* Floating Interactive Tooltip */}
        {hoveredDistrict && (
          <div
            className="absolute z-30 w-56 rounded-2xl p-4 shadow-2xl pointer-events-none animate-fade-in"
            style={{
              left: "50%",
              bottom: "20px",
              transform: "translateX(-50%)",
              background: "var(--tooltip-bg)",
              border: "1px solid var(--border-glass)",
              color: "var(--text-main)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
            }}
          >
            <div className="flex justify-between items-center gap-1">
              <h4 className="text-xs font-black flex items-center gap-1" style={{ color: "var(--text-heading)" }}>
                <MapPin className="w-3.5 h-3.5 text-amber-500 animate-bounce" /> {hoveredDistrict.name}
              </h4>
              <span className="text-[8px] uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/20 font-black">
                {hoveredDistrict.region}
              </span>
            </div>
            <p className="text-[10px] mt-2 leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {hoveredDistrict.highlights}
            </p>
            <div className="mt-3 text-[9px] flex justify-between items-center border-t pt-2 border-slate-800"
              style={{ borderColor: "var(--border-glass)" }}>
              <span className="font-semibold text-teal-400">{hoveredDistrict.attractionType} Destination</span>
              <span className="text-amber-500 font-bold">Click to Plan trip →</span>
            </div>
          </div>
        )}

        {/* Color Legend */}
        <div className="absolute bottom-4 right-4 p-3 rounded-2xl flex flex-col gap-1 text-[8px]"
          style={{
            background: "var(--legend-bg)",
            border: "1px solid var(--border-glass)",
            backdropFilter: "blur(12px)"
          }}>
          {[
            { color: "rgba(249, 115, 22, 0.8)", label: "Temples & Spiritual" },
            { color: "rgba(16, 185, 129, 0.8)", label: "Hill Station Retreats" },
            { color: "rgba(14, 165, 233, 0.8)", label: "Coastal Beaches" },
            { color: "rgba(59, 130, 246, 0.8)", label: "Nature Waterfalls" },
            { color: "rgba(20, 184, 166, 0.8)", label: "Wildlife Reserves" },
            { color: "rgba(217, 70, 239, 0.8)", label: "Forts & Heritage Sites" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-1.5" style={{ color: "var(--text-muted)" }}>
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }}></span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Map drag status tip */}
        <div className="absolute bottom-4 left-4 text-[8px]" style={{ color: "var(--text-muted)" }}>
          💡 Drag to pan, scroll or click buttons to zoom
        </div>
      </div>
    </div>
  );
};
