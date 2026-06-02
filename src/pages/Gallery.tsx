import React, { useState } from "react";
import { GALLERY_PROJECTS } from "../data/gallery";
import { GalleryProject } from "../types";
import { Star, Sparkles, Filter, X, ArrowLeft, ArrowRight, Eye, Layers } from "lucide-react";
import AIWindowVisualizer from "../components/AIWindowVisualizer";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<GalleryProject | null>(null);
  
  // Slide view category matches
  const filteredProjects = GALLERY_PROJECTS.filter((proj) => {
    if (activeCategory === "all") return true;
    return proj.category === activeCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-white space-y-16">
      {/* 1. Page Header */}
      <div className="text-center space-y-3">
        <span className="text-blue-400 font-mono text-xs font-bold tracking-widest uppercase">Verified Work Portfolio</span>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Our Master Craftsmanship Gallery</h1>
        <p className="text-slate-400 text-xs max-w-xl mx-auto leading-relaxed">
          From massive 500lb thermal picture glass to precarious third-story scaffolding details. Every frame is hand levels, sealed twice, and meticulously cleaned.
        </p>
      </div>

      {/* 2. LIVE BEFORE/AFTER COMPARISON SLIDER ROW */}
      <section className="bg-slate-950/40 p-8 rounded-3xl border border-slate-850/80 space-y-8">
        <div className="flex items-center space-x-2">
          <Layers className="w-5 h-5 text-blue-400" />
          <h3 className="text-white font-bold font-mono text-xs uppercase tracking-widest">Interactive Slashes & Styles Visualizer</h3>
        </div>
        <AIWindowVisualizer />
      </section>

      {/* 3. Category Filter buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 bg-slate-950/30 p-2 border border-slate-850 rounded-xl max-w-md mx-auto">
        {(["all", "windows", "doors", "monster"] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              activeCategory === cat
                ? "bg-blue-600 font-extrabold text-white"
                : "bg-transparent text-slate-400 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 4. Masonry Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
        {filteredProjects.map((proj) => (
          <div
            key={proj.id}
            onClick={() => setSelectedProject(proj)}
            className="group cursor-pointer bg-slate-955 border border-slate-850/80 hover:border-blue-500/50 rounded-2xl overflow-hidden transition-all shadow-md relative flex flex-col justify-between"
          >
            <div className="relative h-56 w-full overflow-hidden bg-slate-950">
              <img
                src={proj.afterImg}
                alt={proj.title}
                className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 pointer-events-none" />
              
              <div className="absolute top-3 left-3 bg-slate-950/95 border border-slate-800 text-[9px] font-mono tracking-widest text-slate-300 font-bold px-2 py-1 rounded-md uppercase">
                {proj.category}
              </div>

              {proj.weight && (
                <div className="absolute bottom-3 right-3 bg-red-950/90 hover:bg-red-900 border border-red-800/60 text-[9px] font-mono tracking-wider font-bold text-red-200 px-2 py-1 rounded flex items-center gap-1">
                  ⚖ {proj.weight}
                </div>
              )}
            </div>

            <div className="p-5 space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono text-blue-400">
                <span>📍 {proj.location}</span>
                <span className="font-semibold text-emerald-400">Difficulty: {proj.difficulty}</span>
              </div>
              <h3 className="text-white text-md font-bold leading-tight group-hover:text-blue-400 transition-colors">{proj.title}</h3>
              <p className="text-[11px] text-slate-405 leading-relaxed line-clamp-2">
                {proj.description}
              </p>
            </div>

            <div className="px-5 pb-5 pt-2 border-t border-slate-900/60 flex items-center text-[10px] font-mono text-slate-500 group-hover:text-blue-300 transition-colors">
              <Eye className="w-3.5 h-3.5 mr-1" />
              <span>Inspect specs & comparison sills</span>
            </div>
          </div>
        ))}
      </div>

      {/* 5. FULL SCREEN DETAILS POPUP MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
          <div className="bg-slate-900 border border-slate-800/80 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative p-6 sm:p-8 space-y-6 text-left">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 bg-slate-950 border border-slate-800 rounded-full hover:border-slate-700 hover:bg-slate-900 text-slate-300 transition-all cursor-pointer z-10"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Heading */}
            <div className="border-b border-slate-800/80 pb-4 space-y-1.5 pt-4">
              <span className="text-blue-400 text-xs font-mono font-bold block uppercase">PROJECT RECORD: {selectedProject.id.toUpperCase()}</span>
              <h2 className="text-2xl font-extrabold text-white pr-8">{selectedProject.title}</h2>
              <span className="text-xs text-slate-400">Completed onsite in **{selectedProject.location}**</span>
            </div>

            {/* Split Images display row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-450 block font-semibold uppercase">Initial Condition (Original):</span>
                <div className="h-64 rounded-xl overflow-hidden bg-slate-950 border border-slate-850">
                  <img src={selectedProject.beforeImg} alt="Before Legacy work" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-blue-400 block font-semibold uppercase flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-blue-400" /> Finished Mastery (Legacy):
                </span>
                <div className="h-64 rounded-xl overflow-hidden bg-slate-950 border border-slate-850">
                  <img src={selectedProject.afterImg} alt="Finished custom installation" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>

            {/* Detail copy breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
              <div className="md:col-span-7 space-y-4">
                <h4 className="text-white font-bold font-sans text-sm block">Installer Technical Log:</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {selectedProject.description}
                </p>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-850 text-xs text-slate-400 leading-relaxed font-mono">
                  🚩 Dual layers of weather and silicon sealant wraps complete. All perimeter brick molding level checked and locked.
                </div>
              </div>

              {/* Specs array */}
              <div className="md:col-span-5 bg-slate-950/60 p-5 rounded-2xl border border-slate-850 space-y-3">
                <span className="text-[10px] font-mono text-slate-450 block uppercase tracking-wider">STRUCTURAL SPECIFICATIONS:</span>
                <div className="space-y-2 text-xs font-mono text-slate-300">
                  {selectedProject.specs.map((spec, i) => (
                    <div key={i} className="flex gap-2 items-start">
                      <span className="text-blue-400">✓</span>
                      <span>{spec}</span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-slate-900 flex justify-between">
                    <span>Elevation Difficulty:</span>
                    <span className="text-emerald-450 font-bold">{selectedProject.difficulty}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
