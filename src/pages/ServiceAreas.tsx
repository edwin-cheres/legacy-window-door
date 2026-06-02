import React from "react";
import InteractiveMap from "../components/InteractiveMap";
import { ShieldCheck, MapPin, PhoneCall, ArrowRight } from "lucide-react";

interface ServiceAreasProps {
  onNavigate: (page: string) => void;
}

export default function ServiceAreas({ onNavigate }: ServiceAreasProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-white space-y-16">
      {/* 1. Page Header */}
      <div className="text-center space-y-3">
        <span className="text-blue-400 font-mono text-xs font-bold tracking-widest uppercase">Madison & St. Clair County Range</span>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Our Metro East Service Range</h1>
        <p className="text-slate-400 text-xs max-w-xl mx-auto leading-relaxed">
          From our main headquarters in Belleville, we serve home sashes and heavy glass installations across all surrounding communities with spotless, high-precision results.
        </p>
      </div>

      {/* 2. Embedded Interactive Map Core */}
      <section className="bg-slate-950/40 p-8 rounded-3xl border border-slate-850/70">
        <InteractiveMap />
      </section>

      {/* 3. SEO Location Grid checklist */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
        <div className="space-y-4">
          <h3 className="text-white text-xl font-bold">Why Hire Local Belleville Specialists?</h3>
          <p className="text-xs text-slate-350 leading-relaxed font-sans">
            Southern Illinois experiences extreme weather swings—intense high-humidity summers and bitter, freezing winter wind tunnels. Off-the-shelf bulk window sashes warp and twist under these intense microclimatic loads. 
          </p>
          <p className="text-xs text-slate-350 leading-relaxed font-sans">
            At Legacy, we co-extrude our vinyl frames with baked-on solar-reflective pigments that expand minimally, protecting structural frame geometries and ensuring seal longevity for a full double-lifetime duration.
          </p>
        </div>

        <div className="p-6 bg-slate-955 border border-slate-850 rounded-2xl flex flex-col justify-between">
          <div className="space-y-3">
            <span className="text-blue-400 font-mono text-[10px] tracking-widest uppercase">Consult with Local Estimator</span>
            <h4 className="text-white font-bold text-sm">Schedule a Laser Measurement:</h4>
            <p className="text-xs text-slate-400">
              We'll deploy a local renovator sills inspector to your residence to record millimetric measurements of rough framing. Secure an honest advice quote.
            </p>
          </div>
          <div className="pt-4 flex gap-3 flex-wrap">
            <button
              onClick={() => onNavigate("estimate")}
              className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-505 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all"
            >
              <span>Arrange Appraisal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <a
              href="tel:618-310-5195"
              className="flex-1 py-2.5 border border-slate-800 text-slate-300 font-mono text-xs rounded-xl flex items-center justify-center gap-1.5 hover:text-white"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>618-310-5195</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
