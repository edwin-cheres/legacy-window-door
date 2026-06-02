import React, { useState, useRef, MouseEvent, TouchEvent } from "react";
import { Sliders, Sparkles, AlertCircle, Camera, Check, HelpCircle, Eye } from "lucide-react";

interface HousePreset {
  id: string;
  name: string;
  before: string;
  after: {
    black_casement: string;
    white_double: string;
    picture_satin: string;
    patio_multi: string;
    entry_grained: string;
  };
  aiTips: {
    black_casement: string;
    white_double: string;
    picture_satin: string;
    patio_multi: string;
    entry_grained: string;
  };
}

const VISUAL_PRESETS: HousePreset[] = [
  {
    id: "suburb",
    name: "Red Brick Custom Residence",
    before: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
    after: {
      black_casement: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
      white_double: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
      picture_satin: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
      patio_multi: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
      entry_grained: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1000&q=80"
    },
    aiTips: {
      black_casement: "Co-extruded slim black casements provide gorgeous contrast against old brick. Best thermal rating under 95°F summers.",
      white_double: "Double-hung white grids represent the quintessential Illinois parsonage look. Features double low-E barrier spacers.",
      picture_satin: "Our heavy-duty picture glass brings massive daylight while carrying a dual 4.1 aspect ratio and extreme wind shielding.",
      patio_multi: "By swapping out small double-hung partitions for a 12-foot multi-slide patio system, your brick deck expands seamlessly.",
      entry_grained: "Stained oak composite entry system features heavy structural reinforcements and dual security deadlocking cams."
    }
  },
  {
    id: "modern",
    name: "Architectural Craftsman Home",
    before: "https://images.unsplash.com/photo-1527030280862-64139fbe04ca?auto=format&fit=crop&w=1000&q=80",
    after: {
      black_casement: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80",
      white_double: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
      picture_satin: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
      patio_multi: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
      entry_grained: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1000&q=80"
    },
    aiTips: {
      black_casement: "Clean black framing eliminates bulky trims. Thermal co-extrusion reflects 80% of heat wave signals.",
      white_double: "Traditional grid lines. These represent our quick-tilt sashes allowing painless indoor cleaning routines.",
      picture_satin: "Ideal for maximizing forest views or high-ceiling living areas. Replaces old drafty vertical sliders.",
      patio_multi: "Maximizes light on covered porches with narrow steel tracking and high-strength rollers.",
      entry_grained: "Heavy iron-core entry wood skin shields against moisture warp and freezing winter draft channels."
    }
  }
];

export default function AIWindowVisualizer() {
  const [activePreset, setActivePreset] = useState<HousePreset>(VISUAL_PRESETS[0]);
  const [activeStyle, setActiveStyle] = useState<keyof HousePreset["after"]>("black_casement");
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [customFile, setCustomFile] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const styleLabels: Record<keyof HousePreset["after"], string> = {
    black_casement: "Black Casement Window",
    white_double: "White Double-Hung sashes",
    picture_satin: "Custom Large Picture Window",
    patio_multi: "Panoramic Multi-Slide Patio Door",
    entry_grained: "Grained Composite Entry Door"
  };

  const handleSliderUpdate = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (e.buttons === 1 || e.buttons === 0) { // Support simple hover/click-drag
      handleSliderUpdate(e.clientX);
    }
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (e.touches[0]) {
      handleSliderUpdate(e.touches[0].clientX);
    }
  };

  const handlePresetSelect = (preset: HousePreset) => {
    setIsLoading(true);
    setActivePreset(preset);
    setCustomFile(null);
    setTimeout(() => setIsLoading(false), 600);
  };

  const handleSimulatedUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setIsLoading(true);
      const url = URL.createObjectURL(e.target.files[0]);
      setTimeout(() => {
        setCustomFile(url);
        setIsLoading(false);
      }, 700);
    }
  };

  return (
    <div id="ai-visualizer-main" className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-white">
      {/* Visual Canvas Block */}
      <div className="lg:col-span-8 space-y-4">
        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          className="relative h-[480px] w-full rounded-2xl overflow-hidden border border-slate-805/80 shadow-2xl cursor-ew-resize bg-slate-950 select-none animate-fade-in"
        >
          {isLoading ? (
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md flex flex-col items-center justify-center space-y-3 z-30">
              <Sparkles className="w-8 h-8 text-blue-400 animate-spin" />
              <span className="text-sm font-mono text-slate-300">Rendering high-precision structural overlay...</span>
            </div>
          ) : null}

          {/* After View */}
          <div className="absolute inset-0 w-full h-full">
            <img 
              src={customFile || activePreset.after[activeStyle]} 
              alt="Legacy Premium Upgrade" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 bg-blue-600/90 text-white font-mono uppercase text-[10px] tracking-widest px-3 py-1.5 rounded-md border border-blue-400/30 z-10 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 fill-white/10" />
              Upgrade Preview
            </div>
          </div>

          {/* Before view (masked via slider position) */}
          <div 
            className="absolute inset-y-0 left-0 overflow-hidden"
            style={{ width: `${sliderPos}%` }}
          >
            <img 
              src={activePreset.before} 
              alt="Home before legacy replacement" 
              className="absolute inset-y-0 left-0 h-full object-cover"
              style={{ width: containerRef.current?.getBoundingClientRect().width || 800, maxW: "none" }}
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4 bg-slate-950/90 text-slate-400 font-mono uppercase text-[10px] tracking-widest px-3 py-1.5 rounded-md border border-slate-800 z-10">
              Original Drafty Structure
            </div>
          </div>

          {/* Slideline divider bar */}
          <div 
            className="absolute inset-y-0 w-[3px] bg-gradient-to-b from-blue-400 via-sky-300 to-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)] z-20 pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-slate-950 border border-blue-400 text-blue-400 shadow-xl flex items-center justify-center">
              <Sliders className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Help Overlay Tag */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-950/80 backdrop-blur px-4 py-1.5 rounded-full text-[11px] text-slate-300 border border-slate-800 font-mono pointer-events-none flex items-center gap-1.5 select-none">
            <Eye className="w-3.5 h-3.5 text-blue-400" />
            Swipe or Hover left & right to compare
          </div>
        </div>

        {/* Home Preset Selector Toggles */}
        <div className="flex flex-wrap items-center gap-3 bg-slate-950/60 p-3 rounded-xl border border-slate-800/60">
          <span className="text-xs font-mono text-slate-400">SELECT HOME MODEL:</span>
          {VISUAL_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => handlePresetSelect(preset)}
              className={`px-3 py-1.5 rounded-lg text-xs font-sans font-semibold transition-all ${
                activePreset.id === preset.id && !customFile
                  ? "bg-blue-600/90 text-white"
                  : "bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700"
              }`}
            >
              {preset.name}
            </button>
          ))}
          <div className="ml-auto">
            <label className="cursor-pointer bg-slate-900 border border-slate-800 hover:border-blue-500/50 text-slate-300 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all">
              <Camera className="w-3.5 h-3.5 text-blue-400" />
              <span>Simulate Upload Photo</span>
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handleSimulatedUpload}
              />
            </label>
          </div>
        </div>
      </div>

      {/* Control Adjustments Sidebar */}
      <div className="lg:col-span-4 space-y-5">
        <div className="bg-slate-950/80 border border-slate-850 p-5 rounded-2xl shadow-xl space-y-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-1.5">
              <Sliders className="w-4 h-4 text-blue-400" />
              <h4 className="text-white text-sm font-semibold tracking-wider font-mono uppercase">Window & Door Styles</h4>
            </div>
            <p className="text-xs text-slate-400">Select model configuration sashes to render instantly.</p>
          </div>

          <div className="space-y-2">
            {(Object.keys(activePreset.after) as Array<keyof HousePreset["after"]>).map((key) => {
              const active = activeStyle === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveStyle(key)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                    active 
                      ? "bg-blue-950/70 border-blue-500 text-white" 
                      : "bg-slate-900/60 border-slate-800/80 text-slate-300 hover:bg-slate-900"
                  }`}
                >
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold leading-none block">{styleLabels[key]}</span>
                    {active && <span className="text-[10px] text-blue-400 font-mono">Premium double-lifetime seal</span>}
                  </div>
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                    active ? "bg-blue-600 border-blue-400" : "border-slate-700 bg-slate-900"
                  }`}>
                    {active && <Check className="w-3 h-3 text-white" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* AI Recommendations Box */}
        <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-850 space-y-3.5">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-full bg-blue-600/30 border border-blue-500/50 flex items-center justify-center shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-blue-400 fill-blue-400/25" />
            </div>
            <h4 className="text-white text-xs font-bold font-mono tracking-wider uppercase">AI Upgrade Recommendation</h4>
          </div>

          <div className="p-3.5 bg-slate-950/70 border border-slate-800 rounded-xl space-y-2">
            <p className="text-slate-200 text-xs leading-relaxed font-sans italic">
              Legacy computer vision logs: "{customFile ? "Custom client framing mapped. Recommending dense dual-layer sealant wrap." : activePreset.aiTips[activeStyle]}"
            </p>
          </div>

          <div className="flex gap-2 p-3 bg-blue-950/30 rounded-xl border border-blue-800/40 text-[11px] text-blue-300 font-mono">
            <AlertCircle className="w-4 h-4 text-blue-400 shrink-0" />
            <span>Black Co-extruded models feature heat reflective pigments to prevent splaying in southern IL sun.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
