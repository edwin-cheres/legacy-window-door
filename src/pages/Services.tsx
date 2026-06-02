import React from "react";
import { ArrowRight, Hammer, Flame, Shield, HelpCircle, PhoneCall, Gauge } from "lucide-react";

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-white space-y-16">
      {/* 1. Header banner */}
      <div className="text-center space-y-3">
        <span className="text-blue-400 font-mono text-xs font-bold tracking-widest uppercase">Our Core Specializations</span>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Window, Door & Structural Repairs</h1>
        <p className="text-slate-400 text-xs max-w-xl mx-auto leading-relaxed">
          We install custom, high-end, co-extruded frames and heavy steel entry portals with double-lifetime warranties. Clean work lanes and floor protections on every job.
        </p>
      </div>

      {/* 2. Core Service List Cards */}
      <div className="space-y-8 text-left">
        {/* Windows */}
        <div className="p-8 bg-slate-950/80 border border-slate-850 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-blue-950 px-2.5 py-1 rounded text-blue-400 text-xs font-mono font-bold border border-blue-900/40">
              <Hammer className="w-3.5 h-3.5" />
              SPECIALTIES
            </div>
            <h3 className="text-white text-2xl font-bold">Window Installation & Replacements</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Legacy specializes in retrofitting double-hung, rolling sliders, modern casement window sashes, and architectural picture frames. Our window units feature double low-E shielding, warm-edge spacers, and heavy co-extruded vinyl frames engineered specifically to reflect southern Illinois heat signals.
            </p>
            <div className="flex flex-wrap gap-2 text-[10px] font-mono text-slate-400">
              <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800">✓ Black Exterior Casements</span>
              <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800">✓ Tilt-and-Clean Double-Hung</span>
              <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800">✓ Custom Picture Arches</span>
            </div>
          </div>
          <div className="md:col-span-4 bg-slate-900/40 p-5 rounded-xl border border-slate-850 text-center space-y-3">
            <span className="text-[10px] font-mono text-slate-500 block">ESTIMATED TIMELINE</span>
            <span className="text-white text-lg font-bold font-mono">1 - 2 Days (Typical Home)</span>
            <button onClick={() => onNavigate("estimate")} className="w-full py-2 bg-blue-600 hover:bg-blue-505 text-white font-semibold text-xs rounded-lg transition-all flex items-center justify-center gap-1.5">
              <span>Request Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Custom Picture Heavy windows */}
        <div className="p-8 bg-slate-950/80 border border-slate-850 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-blue-950 px-2.5 py-1 rounded text-blue-400 text-xs font-mono font-bold border border-blue-900/40">
              <Gauge className="w-3.5 h-3.5" />
              HEAVY DUTY
            </div>
            <h3 className="text-white text-2xl font-bold">Monster Window & Glass Installation</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Many contractors run dry when sashes weigh more than 300lbs. We maintain specialist rigging, pneumatic suction handles, and high hoisting cranes to slide massive 500lb architectural picture glass into brick or cedar headers with millimetric safety checks. Standard floor protections fully installed prior to work.
            </p>
            <div className="flex flex-wrap gap-2 text-[10px] font-mono text-slate-400">
              <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800">✓ Structural Header Reinforcements</span>
              <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800">✓ Specialty Suction Hoists</span>
              <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800">✓ Triple-pane Security Laminations</span>
            </div>
          </div>
          <div className="md:col-span-4 bg-slate-900/40 p-5 rounded-xl border border-slate-850 text-center space-y-3">
            <span className="text-[10px] font-mono text-slate-500 block">MAX CAPACITY</span>
            <span className="text-white text-lg font-bold font-mono">Up to 650 lbs Per Unit</span>
            <button onClick={() => onNavigate("contact")} className="w-full py-2 bg-slate-850 hover:bg-slate-750 text-slate-205 border border-slate-755 font-semibold text-xs rounded-lg transition-all flex items-center justify-center gap-1.5">
              <span>View Construction Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Entry and Patio sliding doors */}
        <div className="p-8 bg-slate-950/80 border border-slate-850 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-blue-950 px-2.5 py-1 rounded text-blue-400 text-xs font-mono font-bold border border-blue-900/40">
              <Shield className="w-3.5 h-3.5" />
              SECURITY-GLASS
            </div>
            <h3 className="text-white text-2xl font-bold">Panoramic Sliding Patio & Entry Portals</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Deteriorating door thresholds let in heavy seasonal drafts. Legacy builds custom high-density wood-grain entry composites and Panoramic Multi-Slide sliding patio glass doors. We fully restructure timber balances under sills, adding dual weatherproofing sealants to repel soil dampness and high winter drafts.
            </p>
            <div className="flex flex-wrap gap-2 text-[10px] font-mono text-slate-400">
              <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800">✓ Grained fiberglass composite</span>
              <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800">✓ Panoramic Multi-Slide Panels</span>
              <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800">✓ Satin-finished security latch cams</span>
            </div>
          </div>
          <div className="md:col-span-4 bg-slate-900/40 p-5 rounded-xl border border-slate-850 text-center space-y-3">
            <span className="text-[10px] font-mono text-slate-500 block">SECURITY RATING</span>
            <span className="text-white text-lg font-bold font-mono">Iron-Core Grade 4 Casing</span>
            <button onClick={() => onNavigate("contact")} className="w-full py-2 bg-blue-600 hover:bg-blue-505 text-white font-semibold text-xs rounded-lg transition-all flex items-center justify-center gap-1.5">
              <span>Call Sales Engineer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
