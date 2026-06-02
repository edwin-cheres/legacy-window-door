import React from "react";
import { Hammer, Briefcase, Hand, Star, ShieldCheck, Mail, ArrowRight } from "lucide-react";

export default function Careers() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-white space-y-16">
      
      {/* 1. Header banner */}
      <div className="text-center space-y-3">
        <span className="text-blue-400 font-mono text-xs font-bold tracking-widest uppercase">Join Our Precision team</span>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Workmanship Built on Legacy</h1>
        <p className="text-slate-400 text-xs max-w-xl mx-auto leading-relaxed">
          We don't do sloppy work. We employ master renovators who protect floor boards sills, respect homeowners, handle complex heavy glass, and operate under biblical integrity values.
        </p>
      </div>

      {/* 2. Job listings cards list */}
      <div className="space-y-6 text-left">
        {/* Master window installer */}
        <div className="p-6 bg-slate-955 border border-slate-850 rounded-2xl flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center">
          <div className="space-y-3.5">
            <div className="flex items-center space-x-2">
              <span className="text-[10px] bg-blue-950 border border-blue-900/40 text-blue-300 font-bold font-mono px-2 py-0.5 rounded uppercase">Full Time Position</span>
              <span className="text-xs text-slate-500 font-mono">📍 Belleville Hub</span>
            </div>
            <h3 className="text-white text-lg font-bold">Master Window & Patio Door Installer</h3>
            <p className="text-xs text-slate-400 max-w-2xl leading-relaxed font-sans">
              Min 5 years custom residential carpentry. Certified in heavy material rigging techniques (500lb vacuum lifts), proper wood flashing moisture checks, exterior trim wrapping, and managing complex sills drafts.
            </p>
            <div className="flex gap-2 text-[10px] font-mono text-slate-505">
              <span>✓ Pay: $28 - $38 / Hour</span>
              <span>•</span>
              <span>✓ Double-lifetime workmanship standards</span>
            </div>
          </div>
          <a
            href="mailto:careers@legacywooddoor.com?subject=Application:%20Master%20Installer"
            className="w-full sm:w-auto px-4 py-2.5 bg-blue-600 hover:bg-blue-505 text-white font-semibold text-xs rounded-lg transition-all text-center flex items-center justify-center gap-1 shrink-0"
          >
            <span>Submit Resume</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Apprentice installer helper */}
        <div className="p-6 bg-slate-955 border border-slate-850 rounded-2xl flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center">
          <div className="space-y-3.5">
            <div className="flex items-center space-x-2">
              <span className="text-[10px] bg-emerald-950 border border-emerald-900/40 text-emerald-300 font-bold font-mono px-2 py-0.5 rounded uppercase">Apprentice entry</span>
              <span className="text-xs text-slate-500 font-mono">📍 Belleville Area</span>
            </div>
            <h3 className="text-white text-lg font-bold">Installation Carpenter Apprentice Helper</h3>
            <p className="text-xs text-slate-400 max-w-2xl leading-relaxed font-sans">
              Learn precision leveling sills procedures under our master renovators. Must display incredible respect (tarping hardwood floors, cleaning vacuum fibers, assisting crane rigs). Hard worker with high values.
            </p>
            <div className="flex gap-2 text-[10px] font-mono text-slate-550">
              <span>✓ Pay: $18 - $24 / Hour</span>
              <span>•</span>
              <span>✓ We train you fully on advanced flashing wraps</span>
            </div>
          </div>
          <a
            href="mailto:careers@legacywooddoor.com?subject=Application:%20Carpenter%20Apprentice"
            className="w-full sm:w-auto px-4 py-2.5 bg-slate-805 hover:bg-slate-755 text-slate-200 border border-slate-705 font-semibold text-xs rounded-lg transition-all text-center flex items-center justify-center gap-1 shrink-0"
          >
            <span>Submit Resume</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
