import React from "react";
import { ShieldCheck, Hammer, Users, Star, ArrowRight, Heart } from "lucide-react";

interface AboutProps {
  onNavigate: (page: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 py-12 text-white relative z-10">
      {/* 1. Header Banner */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 bg-blue-900/30 border border-blue-500/30 px-3 py-1.5 rounded-full w-fit mx-auto">
          <Heart className="w-4 h-4 text-blue-400 fill-blue-400/25 animate-pulse" />
          <span className="text-[10px] text-blue-300 font-mono tracking-widest font-bold uppercase">Family & Community Roots</span>
        </div>
        <h1 className="text-4xl font-display font-extrabold text-white tracking-tight uppercase">Built on Craftsmanship. Guided by Integrity.</h1>
        <p className="text-slate-400 text-sm max-w-xl mx-auto leading-relaxed">
          The story of Legacy Window & Door is one of hard work, family values, and a commitment to protecting Illinois homeowners' environments with standard perfection.
        </p>
      </div>

      {/* 2. Core Narrative / Owner Profile Block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl max-h-[400px] group">
          <img
            src="/christopher.jpg"
            alt="Christopher Moeser and wife"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-103"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md border border-white/10 p-4 rounded-xl">
            <span className="text-[10px] text-blue-400 font-mono font-bold tracking-widest block mb-0.5">OUR FOUNDING STANDARD</span>
            <span className="text-xs font-bold text-white block">Christopher Moeser, Master Installer & Owner</span>
          </div>
        </div>

        <div className="space-y-5 text-left">
          <div className="flex items-center space-x-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
            ))}
            <span className="text-[10px] text-slate-400 font-mono ml-2">Voted 5.0 Star Rated St. Clair County Installer</span>
          </div>

          <h3 className="text-2xl font-display font-bold text-white uppercase">An Honest, Direct Approach</h3>
          <p className="text-xs text-slate-300 leading-relaxed font-sans">
            "I founded Legacy with a clean principle: home renovations should be an investment built on trust, not sales targets. Other companies use high-pressure tactics and hidden margins to push off-the-shelf bulk, but we operate with standard biblical integrity."
          </p>
          <p className="text-xs text-slate-300 leading-relaxed font-sans">
            Our crews treat your residence as a temple—covering entire rooms with drop cloths, wearing protective sills footwear, handles multi-scaffolding ladders with complete safety, and vacuuming every speck of trim dust before we shake your hand. No shortcuts. Just exceptional, double-lifetime workmanship.
          </p>

          <div className="pt-2">
            <button
              onClick={() => onNavigate("estimate")}
              className="bg-blue-650 hover:bg-blue-550 px-5 py-3 rounded-full text-[10px] font-bold font-display uppercase tracking-wider text-white transition-all shadow-[0_0_15px_rgba(37,99,235,0.35)] hover:shadow-[0_0_25px_rgba(37,99,235,0.55)] hover:scale-[1.01] duration-300 flex items-center gap-1.5"
            >
              <span>Chat with Christopher Moeser's AI Estimator</span>
              <ArrowRight className="w-4 h-4 text-blue-200" />
            </button>
          </div>
        </div>
      </div>

      {/* 3. Value Pillars Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-md space-y-3 text-left">
          <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-500/20 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-blue-400" />
          </div>
          <h4 className="text-white text-sm font-display font-medium uppercase tracking-wide">Biblical Work Ethic</h4>
          <p className="text-[11px] text-slate-405 leading-relaxed">
            We value clean transparency, hard labor, and respect for elders and households above our bottom margins. Honest advice always.
          </p>
        </div>

        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-md space-y-3 text-left">
          <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-500/20 flex items-center justify-center">
            <Hammer className="w-5 h-5 text-blue-400" />
          </div>
          <h4 className="text-white text-sm font-display font-medium uppercase tracking-wide">Precision Craftsmen</h4>
          <p className="text-[11px] text-slate-405 leading-relaxed">
            From 3rd story ladders to heavy 500lb windows, our crew is certified in heavy lifting and structural leveling methodologies.
          </p>
        </div>

        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-md space-y-3 text-left">
          <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-500/20 flex items-center justify-center">
            <Users className="w-5 h-5 text-blue-400" />
          </div>
          <h4 className="text-white text-sm font-display font-medium uppercase tracking-wide">Community Support</h4>
          <p className="text-[11px] text-slate-405 leading-relaxed">
            By employing local Illinois helpers and supporting area historic restorations, our business belongs wholly to Belleville.
          </p>
        </div>
      </div>
    </div>
  );
}
