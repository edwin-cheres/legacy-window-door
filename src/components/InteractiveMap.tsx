import React, { useState } from "react";
import { MapPin, Phone, ShieldCheck, Clock, CheckCircle } from "lucide-react";

interface CityInfo {
  name: string;
  county: string;
  zip: string;
  responseTime: string;
  highlights: string;
  recentProject: string;
}

const CITIES: Record<string, CityInfo> = {
  belleville: {
    name: "Belleville",
    county: "St. Clair County",
    zip: "62220, 62221, 62223",
    responseTime: "Immediate / Co-Headquarters",
    highlights: "Our central hub. Specialists in historic parsonages and massive custom 500lb glass adjustments.",
    recentProject: "500lb triple-pane panoramic sashes and heavy co-extruded vinyl grids"
  },
  ofallon: {
    name: "O'Fallon",
    county: "St. Clair County",
    zip: "62269",
    responseTime: "Under 25 minutes",
    highlights: "High demand for bold black-exterior modern farmhouse casements and slim-profile grids.",
    recentProject: "18 double-hung black exterior grids and sliding composite patio gates"
  },
  swansea: {
    name: "Swansea",
    county: "St. Clair County",
    zip: "62226",
    responseTime: "Under 15 minutes",
    highlights: "Popular destination for custom panoramic multi-slide sills and structural composite frames.",
    recentProject: "12-foot zero-barrier sliding garden portal with argon thermal glaze"
  },
  fairview: {
    name: "Fairview Heights",
    county: "St. Clair County",
    zip: "62208",
    responseTime: "Under 20 minutes",
    highlights: "Specialists in security-hardened entry doors with dense oak composite outer skins.",
    recentProject: "Rust-proof iron-core double entry gates with vertical accent lite panels"
  },
  collinsville: {
    name: "Collinsville",
    county: "Madison County",
    zip: "62234",
    responseTime: "Under 30 minutes",
    highlights: "Addressing sagging draft sills on local historic siding houses with heavy polyurethane insulation.",
    recentProject: "8 tilt-and-clean composite double-hung windows with exterior brick moldings"
  },
  edwardsville: {
    name: "Edwardsville",
    county: "Madison County",
    zip: "62025",
    responseTime: "Under 35 minutes",
    highlights: "Frequent elevations requiring advanced pick-board scaffoldings and heavy multi-pane wraps.",
    recentProject: "3rd story custom casement arrays fitted with warm-edge steel spacers"
  },
  shiloh: {
    name: "Shiloh",
    county: "St. Clair County",
    zip: "62221, 62269",
    responseTime: "Under 15 minutes",
    highlights: "Local farm renovators seeking premium dual colorways and honest direct estimations.",
    recentProject: "Custom wooden-head structural lintels and triple-glaze sashes"
  },
  mascoutah: {
    name: "Mascoutah",
    county: "St. Clair County",
    zip: "62258",
    responseTime: "Under 22 minutes",
    highlights: "Upgrading thermal insulation for agricultural and suburban households alike.",
    recentProject: "Whole-house vinyl double-hung upgrade with low-E weather resistant sealants"
  }
};

export default function InteractiveMap() {
  const [selectedKey, setSelectedKey] = useState<keyof typeof CITIES>("belleville");
  const city = CITIES[selectedKey];

  return (
    <div id="interactive-service-map" className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-white">
      {/* SVG Interactive Map */}
      <div className="lg:col-span-7 bg-slate-950/80 p-6 rounded-2xl border border-slate-855 flex flex-col justify-between shadow-xl min-h-[400px]">
        <div className="space-y-1.5">
          <span className="text-blue-400 font-mono text-[10px] tracking-widest font-bold block uppercase">Metro East Illinois Service Range</span>
          <h3 className="text-white text-lg font-bold">Interactive Service Grid Map</h3>
          <p className="text-slate-400 text-xs font-sans">Click on any community sector below to verify local engineering statistics.</p>
        </div>

        {/* Map Representation (Stylized UI Coordinates Grid with circular hubs) */}
        <div className="relative border border-slate-900 bg-slate-950 rounded-xl my-6 p-4 h-[280px] flex items-center justify-center overflow-hidden">
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c1524_1px,transparent_1px),linear-gradient(to_bottom,#0c1524_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
          
          {/* Glowing center Belleville anchor line connections */}
          <svg className="absolute inset-0 w-full h-full text-blue-500/20 pointer-events-none stroke-current stroke-1">
            <line x1="50%" y1="65%" x2="48%" y2="40%" /> {/* Swansea */}
            <line x1="50%" y1="65%" x2="68%" y2="35%" /> {/* O'Fallon */}
            <line x1="50%" y1="65%" x2="35%" y2="45%" /> {/* Fairview */}
            <line x1="50%" y1="65%" x2="28%" y2="25%" /> {/* Collinsville */}
            <line x1="50%" y1="65%" x2="52%" y2="15%" /> {/* Edwardsville */}
            <line x1="50%" y1="65%" x2="72%" y2="60%" /> {/* Shiloh */}
            <line x1="50%" y1="65%" x2="84%" y2="75%" /> {/* Mascoutah */}
          </svg>

          {/* Belleville Headquarters Anchor */}
          <button 
            onClick={() => setSelectedKey("belleville")}
            className="absolute top-[65%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group z-10"
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${selectedKey === "belleville" ? "bg-blue-600 scale-110 shadow-[0_0_15px_rgba(59,130,246,0.8)]" : "bg-blue-950 hover:bg-blue-900"} border border-blue-400`}>
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <span className="text-[10px] font-mono mt-1 font-bold bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">BELLEVILLE (HQ)</span>
          </button>

          {/* O'Fallon Hub */}
          <button 
            onClick={() => setSelectedKey("ofallon")}
            className="absolute top-[35%] left-[68%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group z-10"
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${selectedKey === "ofallon" ? "bg-blue-600 scale-110 shadow-[0_0_15px_rgba(59,130,246,0.8)]" : "bg-slate-900 group-hover:bg-slate-800"} border border-blue-500/50`}>
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
            </div>
            <span className="text-[9px] font-mono mt-1 font-semibold bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">O'FALLON</span>
          </button>

          {/* Swansea Hub */}
          <button 
            onClick={() => setSelectedKey("swansea")}
            className="absolute top-[40%] left-[48%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group z-10"
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${selectedKey === "swansea" ? "bg-blue-600 scale-110 shadow-[0_0_15px_rgba(59,130,246,0.8)]" : "bg-slate-900 group-hover:bg-slate-800"} border border-blue-500/50`}>
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
            </div>
            <span className="text-[9px] font-mono mt-1 font-semibold bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">SWANSEA</span>
          </button>

          {/* Fairview Heights Hub */}
          <button 
            onClick={() => setSelectedKey("fairview")}
            className="absolute top-[45%] left-[35%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group z-10"
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${selectedKey === "fairview" ? "bg-blue-600 scale-110 shadow-[0_0_15px_rgba(59,130,246,0.8)]" : "bg-slate-900 group-hover:bg-slate-800"} border border-blue-500/50`}>
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
            </div>
            <span className="text-[9px] font-mono mt-1 font-semibold bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">FAIRVIEW</span>
          </button>

          {/* Collinsville Hub */}
          <button 
            onClick={() => setSelectedKey("collinsville")}
            className="absolute top-[25%] left-[28%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group z-10"
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${selectedKey === "collinsville" ? "bg-blue-600 scale-110 shadow-[0_0_15px_rgba(59,130,246,0.8)]" : "bg-slate-900 group-hover:bg-slate-800"} border border-blue-500/50`}>
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
            </div>
            <span className="text-[9px] font-mono mt-1 font-semibold bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">COLLINSVILLE</span>
          </button>

          {/* Edwardsville Hub */}
          <button 
            onClick={() => setSelectedKey("edwardsville")}
            className="absolute top-[15%] left-[52%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group z-10"
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${selectedKey === "edwardsville" ? "bg-blue-600 scale-110 shadow-[0_0_15px_rgba(59,130,246,0.8)]" : "bg-slate-900 group-hover:bg-slate-800"} border border-blue-500/50`}>
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
            </div>
            <span className="text-[9px] font-mono mt-1 font-semibold bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">EDWARDSVILLE</span>
          </button>

          {/* Shiloh Hub */}
          <button 
            onClick={() => setSelectedKey("shiloh")}
            className="absolute top-[60%] left-[72%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group z-10"
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${selectedKey === "shiloh" ? "bg-blue-600 scale-110 shadow-[0_0_15px_rgba(59,130,246,0.8)]" : "bg-slate-900 group-hover:bg-slate-800"} border border-blue-500/50`}>
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
            </div>
            <span className="text-[9px] font-mono mt-1 font-semibold bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">SHILOH</span>
          </button>

          {/* Mascoutah Hub */}
          <button 
            onClick={() => setSelectedKey("mascoutah")}
            className="absolute top-[75%] left-[84%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group z-10"
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${selectedKey === "mascoutah" ? "bg-blue-600 scale-110 shadow-[0_0_15px_rgba(59,130,246,0.8)]" : "bg-slate-900 group-hover:bg-slate-800"} border border-blue-500/50`}>
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
            </div>
            <span className="text-[9px] font-mono mt-1 font-semibold bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">MASCOUTAH</span>
          </button>
        </div>

        <div className="flex gap-4 p-3 bg-slate-900/60 rounded-xl border border-slate-850 text-xs text-slate-305">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>Fully licensed, bonded, and local St. Clair County general contractor sills certification.</span>
        </div>
      </div>

      {/* Selected City Details Panel */}
      <div className="lg:col-span-5 space-y-5">
        <div className="bg-slate-950 border border-slate-850 p-6 rounded-2xl shadow-xl space-y-4">
          <div className="flex items-center space-x-3 pb-3 border-b border-slate-850">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-blue-400 animate-pulse" />
            </div>
            <div>
              <h4 className="text-white font-extrabold text-lg">{city.name}</h4>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">{city.county}</span>
            </div>
          </div>

          <div className="space-y-3.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400 font-mono">SERVICED ZIP CODES:</span>
              <span className="text-white font-mono font-semibold">{city.zip}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400 font-mono flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                EST. RESPONSE RANGE:
              </span>
              <span className="text-blue-400 font-bold font-mono">{city.responseTime}</span>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-mono text-slate-450 uppercase block tracking-wider">LOCAL AREA SUMMARY:</span>
              <p className="text-xs text-slate-300 leading-relaxed font-sans italic bg-slate-900/50 p-3 rounded-lg border border-slate-850">
                "{city.highlights}"
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-mono text-slate-450 uppercase block tracking-wider">RECENT COMPLETED DEED:</span>
              <p className="text-xs text-white leading-relaxed font-sans font-semibold flex items-center gap-1.5 bg-blue-950/20 px-3 py-2.5 rounded-lg border border-blue-900/35">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                {city.recentProject}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <a 
              href="tel:618-310-5195" 
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md shadow-blue-950/50"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Local Hub (618-310-5195)</span>
            </a>
          </div>
        </div>

        {/* Local SEO keywords checklist */}
        <div className="p-4 bg-slate-900/40 rounded-2xl border border-slate-850 space-y-1.5">
          <span className="text-[10px] font-mono tracking-widest uppercase text-slate-450 block">Target Territory Keywords:</span>
          <div className="flex flex-wrap gap-1.5">
            <span className="text-[10px] bg-slate-950 border border-slate-850 px-2 py-1 rounded text-slate-350">Window installation Belleville IL</span>
            <span className="text-[10px] bg-slate-950 border border-slate-850 px-2 py-1 rounded text-slate-350">O'Fallon IL replacement windows</span>
            <span className="text-[10px] bg-slate-950 border border-slate-850 px-2 py-1 rounded text-slate-350">Edwardsville custom picture doors</span>
            <span className="text-[10px] bg-slate-950 border border-slate-850 px-2 py-1 rounded text-slate-350">Swansea emergency repair near me</span>
          </div>
        </div>
      </div>
    </div>
  );
}
