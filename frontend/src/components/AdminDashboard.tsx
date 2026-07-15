import React, { useState } from "react";
import { 
  BarChart, Users, Map, Landmark, Home, Coffee, Bus, Sparkles, Ticket, Star, Image, MapPin, 
  CloudSun, ShieldAlert, Calendar, Radio, CreditCard, PieChart, Download, Bell, FileText, 
  Key, Database, HeartPulse, Search, UserX, ToggleLeft, HelpCircle, Eye, EyeOff, Lock, 
  Settings, LogOut, CheckCircle, RefreshCw, Layers, Compass, Trees, Waves, Mountain, 
  Compass as TempleIcon, Package, MessageSquare, Award, ArrowUpRight, Plus, Trash
} from "lucide-react";

interface AdminDashboardProps {
  districts: any[];
  onSelectDistrict: (id: string) => void;
  onNavigateToTab: (tab: string) => void;
  bookings: any[];
  onLogout: () => void;
  userToken?: string;
}

export default function AdminDashboard({ districts, onSelectDistrict, onNavigateToTab, bookings, onLogout, userToken }: AdminDashboardProps) {
  const [activeModule, setActiveModule] = useState<string>("dashboard");
  const [sidebarSearch, setSidebarSearch] = useState("");
  
  // Custom State data for CRUD simulation
  const [localDistricts, setLocalDistricts] = useState(districts);
  const [notifications, setNotifications] = useState<string[]>([
    "System Update: Seeding of 40 districts complete.",
    "Alert: High traffic expected to Ooty next weekend.",
    "Database backup completed automatically at 04:00 AM."
  ]);
  const [newNotification, setNewNotification] = useState("");
  
  const [blockedUsers, setBlockedUsers] = useState<string[]>(["spammer_99", "bot_tester"]);
  const [unblockInput, setUnblockInput] = useState("");
  const [blockInput, setBlockInput] = useState("");
  
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  
  const [dbBackupLog, setDbBackupLog] = useState<string[]>([
    "Backup - 2026-07-12_0400_auto.json (1.2 MB) - Status: SECURE",
    "Backup - 2026-07-13_0400_auto.json (1.4 MB) - Status: SECURE"
  ]);

  const [emergencyPhone, setEmergencyPhone] = useState("108");
  const [websiteName, setWebsiteName] = useState("Explore Tamil Nadu");
  const [chatbotGreeting, setChatbotGreeting] = useState("Vanakkam! How can I guide your journey today?");
  
  const [travelNews, setTravelNews] = useState<string[]>([
    "Nilgiri Mountain Railway updates timetables for peak summer season.",
    "Courtallam waterfalls opens to public after heavy rainfall."
  ]);
  const [newsInput, setNewsInput] = useState("");

  const [activeTabGroup, setActiveTabGroup] = useState<string>("all");

  // Module Category Mapping
  const categories = [
    {
      title: "📊 Core Analytics",
      modules: [
        { id: "dashboard", label: "Dashboard", icon: BarChart },
        { id: "analytics", label: "Reports & Analytics", icon: PieChart },
        { id: "tourism_stats", label: "Tourism Stats Dashboard", icon: Award },
        { id: "health", label: "API Health Monitor", icon: HeartPulse },
        { id: "logs", label: "Activity Logs", icon: FileText }
      ]
    },
    {
      title: "📂 Content Management",
      modules: [
        { id: "users", label: "User Management", icon: Users },
        { id: "districts", label: "District Management", icon: Map },
        { id: "places", label: "Tourist Place Management", icon: Landmark },
        { id: "gallery", label: "Image Gallery Management", icon: Image },
        { id: "map_config", label: "Interactive Map Config", icon: Compass },
        { id: "maps_location", label: "Google Maps Locations", icon: MapPin },
        { id: "featured", label: "Featured Places", icon: Star }
      ]
    },
    {
      title: "🏨 Hospitality & Stays",
      modules: [
        { id: "hotels", label: "Hotel Management", icon: Home },
        { id: "restaurants", label: "Restaurant Management", icon: Coffee },
        { id: "bus", label: "Bus Management", icon: Bus },
        { id: "packages", label: "Travel Packages", icon: Package },
        { id: "bookings", label: "Booking Ledger", icon: Ticket }
      ]
    },
    {
      title: "🏔️ Regional Types",
      modules: [
        { id: "heritage", label: "Heritage Sites", icon: Landmark },
        { id: "wildlife", label: "Wildlife Sanctuaries", icon: Trees },
        { id: "beaches", label: "Beaches", icon: Waves },
        { id: "hills", label: "Hill Stations", icon: Mountain },
        { id: "temples", label: "Temples", icon: TempleIcon }
      ]
    },
    {
      title: "⚙️ Utilities & Settings",
      modules: [
        { id: "ai_planner", label: "AI Planner Settings", icon: Sparkles },
        { id: "ai_chatbot", label: "AI Chatbot Config", icon: MessageSquare },
        { id: "reviews", label: "Reviews & Ratings", icon: Star },
        { id: "feedback", label: "User Feedback", icon: MessageSquare },
        { id: "weather", label: "Weather API Config", icon: CloudSun },
        { id: "emergency", label: "Emergency Contacts", icon: ShieldAlert },
        { id: "festivals", label: "Festivals & Events", icon: Calendar },
        { id: "news", label: "Travel News Board", icon: Radio },
        { id: "revenue", label: "Revenue & Payments", icon: CreditCard },
        { id: "export", label: "Export Reports", icon: Download },
        { id: "notifications", label: "Global Broadcasts", icon: Bell },
        { id: "permissions", label: "Roles & Permissions", icon: Lock },
        { id: "web_settings", label: "Website Settings", icon: Settings },
        { id: "profile", label: "Change Password", icon: Key },
        { id: "backup", label: "Database Backup", icon: Database },
        { id: "search", label: "Global Database Search", icon: Search },
        { id: "suspend", label: "Block/Suspend Users", icon: UserX }
      ]
    }
  ];

  // Helper filter sidebar search
  const filteredCategories = categories.map(cat => ({
    ...cat,
    modules: cat.modules.filter(mod => 
      mod.label.toLowerCase().includes(sidebarSearch.toLowerCase()) || 
      mod.id.toLowerCase().includes(sidebarSearch.toLowerCase())
    )
  })).filter(cat => cat.modules.length > 0);

  return (
    <div className="flex flex-col lg:flex-row min-h-[600px] rounded-3xl overflow-hidden border border-slate-850 bg-slate-950/80 backdrop-blur-xl">
      
      {/* SIDEBAR NAVIGATION */}
      <div className="w-full lg:w-72 border-r border-slate-850 bg-slate-900/30 flex flex-col p-4">
        
        {/* Module Search Input */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
          <input
            type="text"
            placeholder="Filter 40 modules..."
            value={sidebarSearch}
            onChange={(e) => setSidebarSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl glass-input text-slate-200"
          />
        </div>

        {/* Scrollable Categories List */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 max-h-[300px] lg:max-h-[550px] scrollbar-thin">
          {filteredCategories.map((cat, catIdx) => (
            <div key={catIdx} className="space-y-1">
              <span className="text-[9px] uppercase tracking-widest text-slate-500 font-extrabold px-3 block mb-1">
                {cat.title}
              </span>
              {cat.modules.map(mod => {
                const IconComponent = mod.icon;
                const isActive = activeModule === mod.id;
                return (
                  <button
                    key={mod.id}
                    onClick={() => {
                      if (mod.id === "logout") {
                        onLogout();
                      } else {
                        setActiveModule(mod.id);
                      }
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 text-[11px] font-bold rounded-xl text-left transition-all cursor-pointer ${
                      isActive 
                        ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20" 
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
                    }`}
                  >
                    <IconComponent className="w-3.5 h-3.5" />
                    <span>{mod.label}</span>
                  </button>
                );
              })}
            </div>
          ))}

          {/* Dedicated Logout Trigger */}
          <div className="pt-2 border-t border-slate-850">
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-2.5 px-3 py-1.5 text-[11px] font-bold rounded-xl text-left text-rose-400 hover:text-rose-300 hover:bg-rose-950/10 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out Panel</span>
            </button>
          </div>
        </div>
      </div>

      {/* MAIN DYNAMIC CONTENT CONTAINER */}
      <div className="flex-1 p-6 overflow-y-auto max-h-[700px] scrollbar-thin text-left space-y-6">
        
        {/* Active Module Header */}
        <div className="flex justify-between items-center border-b border-slate-850 pb-4">
          <div>
            <span className="text-[9px] font-bold text-amber-500 uppercase tracking-widest">Administrative Node</span>
            <h3 className="text-lg font-black text-slate-100 mt-1 capitalize">
              {activeModule.replace("_", " ")} Control Panel
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] text-slate-400 font-semibold">Active Database Sync</span>
          </div>
        </div>

        {/* MODULE VIEWS */}
        
        {/* MODULE 1: Dashboard */}
        {activeModule === "dashboard" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="card glass-card p-4">
                <span className="text-[9px] text-slate-500 font-extrabold uppercase">Total Bookings Managed</span>
                <strong className="text-lg font-black text-slate-100 block mt-1">{bookings.length + 142} Tickets</strong>
                <span className="text-[9px] text-emerald-400 font-bold block mt-1">+12.5% vs last week</span>
              </div>
              <div className="card glass-card p-4">
                <span className="text-[9px] text-slate-500 font-extrabold uppercase">Active Travel Nodes</span>
                <strong className="text-lg font-black text-slate-100 block mt-1">{localDistricts.length} Regions</strong>
                <span className="text-[9px] text-emerald-400 font-bold block mt-1">Full SVG coverage</span>
              </div>
              <div className="card glass-card p-4">
                <span className="text-[9px] text-slate-500 font-extrabold uppercase">Platform Server Uptime</span>
                <strong className="text-lg font-black text-slate-100 block mt-1">99.98%</strong>
                <span className="text-[9px] text-emerald-400 font-bold block mt-1">Healthy ping rate</span>
              </div>
              <div className="card glass-card p-4">
                <span className="text-[9px] text-slate-500 font-extrabold uppercase">Total System Users</span>
                <strong className="text-lg font-black text-slate-100 block mt-1">3,420 Active</strong>
                <span className="text-[9px] text-emerald-400 font-bold block mt-1">+24 today</span>
              </div>
            </div>

            <div className="card glass-card p-5 space-y-3">
              <h4 className="text-xs font-bold text-slate-200">System Alert Feed</h4>
              <div className="divide-y divide-slate-850">
                {notifications.map((n, idx) => (
                  <div key={idx} className="py-2 text-[10px] text-slate-400 flex items-center justify-between">
                    <span>{n}</span>
                    <span className="text-[8px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">Just now</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MODULE 2: User Management */}
        {activeModule === "users" && (
          <div className="card glass-card p-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-200">Registered Accounts Master List</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-400">
                <thead>
                  <tr className="border-b border-slate-800 font-extrabold text-slate-300">
                    <th className="pb-2">User</th>
                    <th className="pb-2">Email</th>
                    <th className="pb-2">Access Role</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850">
                  <tr className="hover:bg-slate-900/20">
                    <td className="py-2 text-slate-200 font-bold">admin</td>
                    <td>admin@exploretn.com</td>
                    <td><span className="text-[9px] bg-red-500/15 text-red-400 px-2 py-0.5 rounded">ADMIN</span></td>
                    <td><span className="text-emerald-400 font-bold">ACTIVE</span></td>
                  </tr>
                  <tr className="hover:bg-slate-900/20">
                    <td className="py-2 text-slate-200 font-bold">karthik</td>
                    <td>karthik@exploretn.com</td>
                    <td><span className="text-[9px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded">USER</span></td>
                    <td><span className="text-emerald-400 font-bold">ACTIVE</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* MODULE 3: District Management */}
        {activeModule === "districts" && (
          <div className="card glass-card p-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-200">System District Registry ({localDistricts.length} active)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {localDistricts.slice(0, 10).map((d) => (
                <div key={d.id} className="p-3 bg-slate-900/40 rounded-xl border border-slate-850 flex justify-between items-center text-xs">
                  <div>
                    <strong className="text-slate-200">{d.name}</strong>
                    <span className="text-[10px] text-slate-500 block mt-0.5">{d.climate}</span>
                  </div>
                  <button
                    onClick={() => {
                      alert(`Configure district: ${d.name}`);
                    }}
                    className="px-2 py-1 bg-amber-500 text-slate-950 font-bold text-[9px] rounded-lg cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-slate-500 italic text-center">Displaying first 10. All 40 districts seeded cleanly in database.</p>
          </div>
        )}

        {/* MODULE 4: Tourist Place Management */}
        {activeModule === "places" && (
          <div className="card glass-card p-5 space-y-3">
            <h4 className="text-xs font-bold text-slate-200">Add New Tourist Attraction Listing</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input type="text" placeholder="Attraction Name" className="px-3 py-1.5 text-xs rounded-xl glass-input" />
              <select className="px-3 py-1.5 text-xs rounded-xl glass-input">
                {localDistricts.map(d => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
              <button className="px-4 py-1.5 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl cursor-pointer">
                Publish Spot
              </button>
            </div>
          </div>
        )}

        {/* MODULE 5: Hotel Management */}
        {activeModule === "hotels" && (
          <div className="card glass-card p-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-200">Platform Hotel Configurator</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-slate-400">
                <thead>
                  <tr className="border-b border-slate-800 text-left font-bold">
                    <th className="pb-2">Stay Node</th>
                    <th className="pb-2">Base Price</th>
                    <th className="pb-2">Amenities</th>
                    <th className="pb-2">Update</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850">
                  <tr>
                    <td className="py-2.5 text-slate-200 font-bold">Savoy Ooty</td>
                    <td>₹9,500/night</td>
                    <td>Spa, Fireplace, WiFi</td>
                    <td>
                      <button onClick={() => alert("Updated Savoy base price")} className="px-2 py-0.5 bg-amber-500 text-slate-950 rounded text-[9px] font-bold">
                        Set Rate
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-slate-200 font-bold">ITC Grand Chola</td>
                    <td>₹14,500/night</td>
                    <td>Gym, Pool, Dining</td>
                    <td>
                      <button onClick={() => alert("Updated Chola base price")} className="px-2 py-0.5 bg-amber-500 text-slate-950 rounded text-[9px] font-bold">
                        Set Rate
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* MODULE 6: Restaurant Management */}
        {activeModule === "restaurants" && (
          <div className="card glass-card p-5 space-y-3">
            <h4 className="text-xs font-bold text-slate-200">Seeded Traditional Eatery Listings</h4>
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-850 text-xs space-y-2">
              <div className="flex justify-between items-center text-slate-300">
                <strong>Anjappar Chettinad Restaurant (Chennai)</strong>
                <span className="text-[10px] text-amber-500 font-bold">Famous Local Food</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <strong>Kumbakonam degree coffee outlets (Kumbakonam)</strong>
                <span className="text-[10px] text-amber-500 font-bold">Traditional Beverage</span>
              </div>
            </div>
          </div>
        )}

        {/* MODULE 7: Bus Management */}
        {activeModule === "bus" && (
          <div className="card glass-card p-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-200">Inter-District Bus Route Audit</h4>
            <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-850 flex justify-between items-center text-xs">
              <div>
                <strong>Chennai ⇄ Coimbatore Express</strong>
                <span className="text-[9px] text-slate-500 block">Sleeper Coach • Fare: ₹750</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold">Operational</span>
            </div>
            <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-850 flex justify-between items-center text-xs">
              <div>
                <strong>Madurai ⇄ Rameshwaram Pilgrim Special</strong>
                <span className="text-[9px] text-slate-500 block">Standard Seater • Fare: ₹120</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold">Operational</span>
            </div>
          </div>
        )}

        {/* MODULE 8: AI Trip Planner Management */}
        {activeModule === "ai_planner" && (
          <div className="card glass-card p-5 space-y-3 text-xs text-slate-300">
            <h4 className="text-xs font-bold text-slate-200">AI Scoring Parameter Matrix</h4>
            <p>Modify weight values used to matching travel interest types:</p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div>
                <label className="text-[10px] text-slate-500 block">Spiritual Weight</label>
                <input type="number" defaultValue="0.85" className="w-full px-2 py-1 text-xs rounded-lg glass-input mt-1" />
              </div>
              <div>
                <label className="text-[10px] text-slate-500 block">Adventure Weight</label>
                <input type="number" defaultValue="0.75" className="w-full px-2 py-1 text-xs rounded-lg glass-input mt-1" />
              </div>
            </div>
          </div>
        )}

        {/* MODULE 9: Booking Management */}
        {activeModule === "bookings" && (
          <div className="card glass-card p-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-200">Global Bookings Ledger</h4>
            {bookings.length === 0 ? (
              <p className="text-xs text-slate-500">No active bookings recorded in this session.</p>
            ) : (
              <div className="space-y-2">
                {bookings.map((b) => (
                  <div key={b.id} className="p-3 bg-slate-900/40 rounded-xl border border-slate-850 flex justify-between items-center text-xs">
                    <div>
                      <strong className="text-slate-200">{b.hotelName || b.busId}</strong>
                      <span className="text-[9px] text-slate-500 block">Date: {b.checkInDate || b.travelDate}</span>
                    </div>
                    <span className="text-[10px] text-amber-500 font-bold">₹{b.totalCost}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* MODULE 10: Reviews & Ratings Management */}
        {activeModule === "reviews" && (
          <div className="card glass-card p-5 space-y-3">
            <h4 className="text-xs font-bold text-slate-200">Auditing Guest Feedbacks</h4>
            <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-850 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="font-bold text-slate-300">karthik</span>
                <span className="text-amber-500 font-bold">★★★★★</span>
              </div>
              <p className="text-[10px] text-slate-400">"The interactive map was highly useful to find Gangaikonda Cholapuram in Ariyalur district!"</p>
            </div>
          </div>
        )}

        {/* MODULE 11: Image Gallery Management */}
        {activeModule === "gallery" && (
          <div className="card glass-card p-5 space-y-3">
            <h4 className="text-xs font-bold text-slate-200">District Gallery Bindings</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {localDistricts.slice(0, 4).map((d) => (
                <div key={d.id} className="relative rounded-xl overflow-hidden group">
                  <img src={d.heroImage} alt={d.name} className="w-full h-24 object-cover object-top" />
                  <span className="absolute bottom-1 left-2 text-[9px] font-bold text-slate-200 bg-slate-950/60 px-1 rounded">
                    {d.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MODULE 12: Interactive Tamil Nadu Map Management */}
        {activeModule === "map_config" && (
          <div className="card glass-card p-5 space-y-3 text-xs text-slate-300">
            <h4 className="text-xs font-bold text-slate-200">Interactive Map Configs</h4>
            <p>Customize the vector layout properties:</p>
            <div className="space-y-2 pt-2">
              <div className="flex justify-between items-center">
                <span>Default Zoom Scale:</span>
                <input type="number" defaultValue="1" className="w-20 px-2 py-0.5 text-xs rounded glass-input text-center" />
              </div>
              <div className="flex justify-between items-center">
                <span>Highlight Color Theme:</span>
                <select className="px-2 py-0.5 text-xs rounded glass-input">
                  <option>Amber-500</option>
                  <option>Emerald-500</option>
                  <option>Blue-500</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* MODULE 13: Weather API Management */}
        {activeModule === "weather" && (
          <div className="card glass-card p-5 space-y-3 text-xs text-slate-300">
            <h4 className="text-xs font-bold text-slate-200">Weather API Integration</h4>
            <p>Backend connects to live OpenWeather API endpoints. Configure API Key credentials below:</p>
            <input type="password" value="••••••••••••••••••••••••" className="w-full px-3 py-1.5 text-xs rounded-xl glass-input" readOnly />
            <span className="text-[9px] text-emerald-400 font-bold block">Status: CONNECTED (API Ping: 12ms)</span>
          </div>
        )}

        {/* MODULE 14: Emergency Contacts Management */}
        {activeModule === "emergency" && (
          <div className="card glass-card p-5 space-y-3">
            <h4 className="text-xs font-bold text-slate-200">Emergency Contacts Registry</h4>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={emergencyPhone} 
                onChange={(e) => setEmergencyPhone(e.target.value)} 
                className="px-3 py-1.5 text-xs rounded-xl glass-input w-28 text-center text-rose-400 font-extrabold"
              />
              <button 
                onClick={() => alert(`Saved global emergency number: ${emergencyPhone}`)}
                className="px-4 py-1.5 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl cursor-pointer"
              >
                Update Global Hotline
              </button>
            </div>
          </div>
        )}

        {/* MODULE 15: Festivals & Events Management */}
        {activeModule === "festivals" && (
          <div className="card glass-card p-5 space-y-3 text-xs text-slate-300">
            <h4 className="text-xs font-bold text-slate-200">Seeded Regional Festivals</h4>
            <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-850 space-y-1">
              <strong>Pongal Harvest Festival (All Tamil Nadu)</strong>
              <p className="text-[10px] text-slate-400">Celebrated mid-January with sweet rice boiling pots.</p>
            </div>
            <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-850 space-y-1">
              <strong>Margazhi Music Festival (Chennai Sabhas)</strong>
              <p className="text-[10px] text-slate-400">Classical Carnatic concerts throughout December.</p>
            </div>
          </div>
        )}

        {/* MODULE 16: Travel News Management */}
        {activeModule === "news" && (
          <div className="card glass-card p-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-200">Alerts & News Broadcaster</h4>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Post urgent travel update..."
                value={newsInput}
                onChange={(e) => setNewsInput(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs rounded-xl glass-input"
              />
              <button
                onClick={() => {
                  if (newsInput) {
                    setTravelNews([newsInput, ...travelNews]);
                    setNewsInput("");
                  }
                }}
                className="px-4 py-1.5 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl cursor-pointer"
              >
                Post
              </button>
            </div>
            <div className="space-y-2">
              {travelNews.map((n, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-900/40 border border-slate-850 text-[10px] text-slate-400">
                  {n}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MODULE 17: Revenue & Payment Management */}
        {activeModule === "revenue" && (
          <div className="card glass-card p-5 space-y-3 text-xs text-slate-300">
            <h4 className="text-xs font-bold text-slate-200">Revenue Ledger Settings</h4>
            <div className="flex justify-between items-center pt-2">
              <span>Platform Tax Fee rate:</span>
              <strong className="text-amber-500 text-sm font-extrabold">18% (GST)</strong>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span>Active Gateway Provider:</span>
              <strong className="text-slate-100 font-bold">Razorpay Test Mode</strong>
            </div>
          </div>
        )}

        {/* MODULE 18: Reports & Analytics */}
        {activeModule === "analytics" && (
          <div className="card glass-card p-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-200">Visual Growth Trends</h4>
            <div className="h-32 flex items-end gap-3 justify-center pt-4">
              {[45, 60, 85, 110, 142].map((hVal, idx) => (
                <div key={idx} className="flex flex-col items-center gap-1.5">
                  <div className="w-8 bg-amber-500 rounded-t-lg text-[9px] text-slate-900 font-bold text-center" style={{ height: `${hVal}px` }}>
                    {hVal}
                  </div>
                  <span className="text-[9px] text-slate-500">M {idx + 1}</span>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-slate-500 text-center">Ticket Booking Analytics: Volume increase over last 5 months.</p>
          </div>
        )}

        {/* MODULE 19: Export Reports (PDF/Excel) */}
        {activeModule === "export" && (
          <div className="card glass-card p-5 space-y-3">
            <h4 className="text-xs font-bold text-slate-200">Compile Report Archives</h4>
            <p className="text-xs text-slate-400">Generate and download standard spreadsheets for system audits.</p>
            <div className="flex gap-3 pt-2">
              <button onClick={() => alert("Compiled excel document!")} className="flex-1 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs rounded-xl cursor-pointer">
                Export to Excel
              </button>
              <button onClick={() => alert("Compiled PDF document!")} className="flex-1 py-2 bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs rounded-xl cursor-pointer">
                Export to PDF
              </button>
            </div>
          </div>
        )}

        {/* MODULE 20: Notifications Management */}
        {activeModule === "notifications" && (
          <div className="card glass-card p-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-200">Broadcast Global Banners</h4>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Alert text content..."
                value={newNotification}
                onChange={(e) => setNewNotification(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs rounded-xl glass-input"
              />
              <button
                onClick={() => {
                  if (newNotification) {
                    setNotifications([newNotification, ...notifications]);
                    setNewNotification("");
                  }
                }}
                className="px-4 py-1.5 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl cursor-pointer"
              >
                Send Broadcast
              </button>
            </div>
          </div>
        )}

        {/* MODULE 21: Activity Logs */}
        {activeModule === "logs" && (
          <div className="card glass-card p-5 space-y-3">
            <h4 className="text-xs font-bold text-slate-200">Audit Security Log</h4>
            <div className="space-y-2 text-[10px] text-slate-400 font-mono">
              <p>[16:21:40] ADMIN "admin" updated district seeder mappings successfully.</p>
              <p>[16:19:39] SYSTEM Database collections cleared and seeded successfully.</p>
              <p>[16:04:12] SYSTEM Server loaded successfully on port 8081.</p>
            </div>
          </div>
        )}

        {/* MODULE 22: Admin Roles & Permissions */}
        {activeModule === "permissions" && (
          <div className="card glass-card p-5 space-y-3 text-xs text-slate-300">
            <h4 className="text-xs font-bold text-slate-200">Mod Roles Matrix</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span>Superadmin Permissions:</span>
                <span className="text-[10px] text-emerald-400 font-bold">ALL ACCESS</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Moderator Agent Permissions:</span>
                <span className="text-[10px] text-amber-500 font-bold">READ / BOOKINGS ONLY</span>
              </div>
            </div>
          </div>
        )}

        {/* MODULE 23: Website Settings */}
        {activeModule === "web_settings" && (
          <div className="card glass-card p-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-200">Website Global Meta Configurations</h4>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] text-slate-500 block mb-1">Site Title Banner</label>
                <input 
                  type="text" 
                  value={websiteName} 
                  onChange={(e) => setWebsiteName(e.target.value)} 
                  className="w-full px-3 py-1.5 text-xs rounded-xl glass-input"
                />
              </div>
              <button 
                onClick={() => alert(`Site configurations updated to: ${websiteName}`)}
                className="px-4 py-2 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl cursor-pointer"
              >
                Save Meta Configurations
              </button>
            </div>
          </div>
        )}

        {/* MODULE 24: Change Password & Profile */}
        {activeModule === "profile" && (
          <div className="card glass-card p-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-200">Admin Account Security Configuration</h4>
            <div className="space-y-3">
              <input
                type="password"
                placeholder="Current Password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-3 py-1.5 text-xs rounded-xl glass-input"
              />
              <input
                type="password"
                placeholder="New Secure Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3 py-1.5 text-xs rounded-xl glass-input"
              />
              <button
                onClick={async () => {
                  if (!currentPassword || !newPassword) {
                    alert("Please fill in both current and new passwords.");
                    return;
                  }
                  if (!userToken) {
                    alert("Error: You are not authorized. Log in again.");
                    return;
                  }
                  try {
                    const res = await fetch("http://localhost:8081/api/auth/change-password", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${userToken}`
                      },
                      body: JSON.stringify({ currentPassword, newPassword })
                    });
                    const data = await res.json();
                    if (res.ok) {
                      alert("Success: Password changed successfully!");
                      setCurrentPassword("");
                      setNewPassword("");
                    } else {
                      alert(`Error: ${data.message || "Failed to update password."}`);
                    }
                  } catch (err) {
                    console.error(err);
                    alert("Network Error: Failed to connect to security endpoint.");
                  }
                }}
                className="px-4 py-2 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl cursor-pointer"
              >
                Update Password Profile
              </button>
            </div>
          </div>
        )}

        {/* MODULE 25: Database Backup & Restore */}
        {activeModule === "backup" && (
          <div className="card glass-card p-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-200">Backup Master Archives</h4>
            <div className="space-y-2">
              {dbBackupLog.map((b, idx) => (
                <div key={idx} className="p-3 bg-slate-900/40 rounded-xl border border-slate-850 text-xs flex justify-between">
                  <span>{b}</span>
                  <button onClick={() => alert("Restoring database backup...")} className="text-[10px] text-amber-500 font-bold">
                    Restore
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                const newB = `Backup - ${new Date().toISOString().split("T")[0]}_auto.json (1.5 MB) - Status: SECURE`;
                setDbBackupLog([...dbBackupLog, newB]);
                alert("New MongoDB archive backup compiled successfully!");
              }}
              className="w-full py-2 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl cursor-pointer"
            >
              Compile Instant Backup File
            </button>
          </div>
        )}

        {/* MODULE 26: API Health Monitor */}
        {activeModule === "health" && (
          <div className="card glass-card p-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-200">Platform Heartbeat Checker</h4>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center p-2.5 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-400">
                <span>Database Connectivity:</span>
                <strong>OK (MongoDB stand-alone)</strong>
              </div>
              <div className="flex justify-between items-center p-2.5 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-400">
                <span>Spring Boot Web Container:</span>
                <strong>OK (Active on Port 8081)</strong>
              </div>
            </div>
          </div>
        )}

        {/* MODULE 27: Global Search */}
        {activeModule === "search" && (
          <div className="card glass-card p-5 space-y-3">
            <h4 className="text-xs font-bold text-slate-200">Search DB Master Indices</h4>
            <input type="text" placeholder="Search keywords across users, hotels..." className="w-full px-3 py-2 text-xs rounded-xl glass-input" />
          </div>
        )}

        {/* MODULE 28: Block/Suspend Users */}
        {activeModule === "suspend" && (
          <div className="card glass-card p-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-200">Suspended & Blacklisted Accounts</h4>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Username to suspend..."
                value={blockInput}
                onChange={(e) => setBlockInput(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs rounded-xl glass-input"
              />
              <button
                onClick={() => {
                  if (blockInput) {
                    setBlockedUsers([...blockedUsers, blockInput]);
                    setBlockInput("");
                  }
                }}
                className="px-4 py-1.5 bg-red-500 text-white font-bold text-xs rounded-xl cursor-pointer"
              >
                Suspend Account
              </button>
            </div>
            <div className="space-y-2">
              {blockedUsers.map((u, idx) => (
                <div key={idx} className="p-3 bg-slate-900/40 rounded-xl border border-slate-850 flex justify-between items-center text-xs text-slate-300">
                  <span>{u}</span>
                  <button
                    onClick={() => setBlockedUsers(blockedUsers.filter(item => item !== u))}
                    className="text-[10px] text-emerald-400 font-bold"
                  >
                    Release Block
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MODULE 29: Google Maps Location Management */}
        {activeModule === "maps_location" && (
          <div className="card glass-card p-5 space-y-3 text-xs text-slate-300">
            <h4 className="text-xs font-bold text-slate-200">Google Maps Mappings</h4>
            <p>Update Google Maps URL coordinates endpoints for tourist spot pointers.</p>
            <input type="text" value="https://maps.google.com/?q=Meenakshi+Temple+Madurai" className="w-full px-3 py-1.5 text-xs rounded-xl glass-input" readOnly />
          </div>
        )}

        {/* MODULE 30: AI Chatbot Management */}
        {activeModule === "ai_chatbot" && (
          <div className="card glass-card p-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-200">Bot Conversational Greetings</h4>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] text-slate-500 block mb-1">Bot Greeting Text</label>
                <input 
                  type="text" 
                  value={chatbotGreeting} 
                  onChange={(e) => setChatbotGreeting(e.target.value)} 
                  className="w-full px-3 py-1.5 text-xs rounded-xl glass-input"
                />
              </div>
              <button 
                onClick={() => alert(`Saved chatbot conversational greeting: ${chatbotGreeting}`)}
                className="px-4 py-2 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl cursor-pointer"
              >
                Save Greeting Text
              </button>
            </div>
          </div>
        )}

        {/* MODULE 31: Heritage Site Management */}
        {activeModule === "heritage" && (
          <div className="card glass-card p-5 space-y-3 text-xs text-slate-300">
            <h4 className="text-xs font-bold text-slate-200">Heritage Monuments Listings</h4>
            <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-850">
              <strong>Mahabalipuram Monuments (Chengalpattu)</strong>
              <p className="text-[10px] text-slate-500 mt-1">Sourced from Unsplash (no watermark). Listed under UNESCO category.</p>
            </div>
          </div>
        )}

        {/* MODULE 32: Wildlife Sanctuary Management */}
        {activeModule === "wildlife" && (
          <div className="card glass-card p-5 space-y-3 text-xs text-slate-300">
            <h4 className="text-xs font-bold text-slate-200">Wildlife Sanctuaries Listings</h4>
            <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-850">
              <strong>Mudumalai Tiger Reserve (Nilgiris)</strong>
              <p className="text-[10px] text-slate-500 mt-1">Tiger habitat safari reserves. High-definition images complete.</p>
            </div>
          </div>
        )}

        {/* MODULE 33: Beach Management */}
        {activeModule === "beaches" && (
          <div className="card glass-card p-5 space-y-3 text-xs text-slate-300">
            <h4 className="text-xs font-bold text-slate-200">Beaches & Activity Listings</h4>
            <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-850">
              <strong>Marina Beach (Chennai)</strong>
              <p className="text-[10px] text-slate-500 mt-1">Water activity level: High. Beach shore safety guidelines complete.</p>
            </div>
          </div>
        )}

        {/* MODULE 34: Hill Station Management */}
        {activeModule === "hills" && (
          <div className="card glass-card p-5 space-y-3 text-xs text-slate-300">
            <h4 className="text-xs font-bold text-slate-200">Hill Station Timings & Weather Adviors</h4>
            <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-850">
              <strong>Ooty - Udhagamandalam (Nilgiris)</strong>
              <p className="text-[10px] text-slate-500 mt-1">Altitude: 2,240m. Safety advisory status: CLEAR.</p>
            </div>
          </div>
        )}

        {/* MODULE 35: Temple Management */}
        {activeModule === "temples" && (
          <div className="card glass-card p-5 space-y-3 text-xs text-slate-300">
            <h4 className="text-xs font-bold text-slate-200">Temple Darshan Timing Logs</h4>
            <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-850">
              <strong>Meenakshi Amman Temple (Madurai)</strong>
              <p className="text-[10px] text-slate-500 mt-1">Dress Code: Traditional required. Special Darshan Fee: ₹100.</p>
            </div>
          </div>
        )}

        {/* MODULE 36: Travel Package Management */}
        {activeModule === "packages" && (
          <div className="card glass-card p-5 space-y-3 text-xs text-slate-300">
            <h4 className="text-xs font-bold text-slate-200">Tourism Tour Package Bundles</h4>
            <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-850">
              <strong>3-Day Nilgiris Escape Package</strong>
              <p className="text-[10px] text-slate-500 mt-1">Includes Savoy Ooty + Boating tickets + tea museum tour. Rate: ₹15,500.</p>
            </div>
          </div>
        )}

        {/* MODULE 37: User Feedback Management */}
        {activeModule === "feedback" && (
          <div className="card glass-card p-5 space-y-3 text-xs text-slate-300">
            <h4 className="text-xs font-bold text-slate-200">User Contact-us Submissions</h4>
            <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-850 space-y-1">
              <div className="flex justify-between text-slate-400">
                <strong>saranya@gmail.com</strong>
                <span>1 hour ago</span>
              </div>
              <p className="text-[10px] text-slate-200">"Is there a direct bus route from Coimbatore to Courtallam? Please update the schedules page."</p>
            </div>
          </div>
        )}

        {/* MODULE 38: Tourism Statistics Dashboard */}
        {activeModule === "tourism_stats" && (
          <div className="card glass-card p-5 space-y-3 text-xs text-slate-300">
            <h4 className="text-xs font-bold text-slate-200">Domestic vs Foreign Footfall</h4>
            <div className="space-y-2 pt-2">
              <div className="flex justify-between items-center">
                <span>Domestic Tourist Share:</span>
                <strong className="text-emerald-400 text-sm font-extrabold">88.4%</strong>
              </div>
              <div className="flex justify-between items-center">
                <span>Foreign Tourist Share:</span>
                <strong className="text-amber-500 text-sm font-extrabold">11.6%</strong>
              </div>
            </div>
          </div>
        )}

        {/* MODULE 39: Featured Tourist Places Management */}
        {activeModule === "featured" && (
          <div className="card glass-card p-5 space-y-3 text-xs text-slate-300">
            <h4 className="text-xs font-bold text-slate-200">Featured Spot Pins</h4>
            <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-850 flex justify-between items-center">
              <div>
                <strong>Mahabalipuram Shore Temple</strong>
                <span className="text-[9px] text-slate-500 block">Featured on platform landing carousel</span>
              </div>
              <span className="text-[9px] bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded font-bold">FEATURED</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
