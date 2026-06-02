import React, { useState, useMemo } from "react";
import { Calculator, Sparkles, Flame, Snowflake, Landmark, TrendingUp } from "lucide-react";

export default function SmartCalculator() {
  const [homeSize, setHomeSize] = useState<number>(2000); // sq ft
  const [windowCount, setWindowCount] = useState<number>(15);
  const [monthlyBill, setMonthlyBill] = useState<number>(220); // dollars
  
  // Issues state
  const [issues, setIssues] = useState({
    foggyGlass: true,
    rottingFrames: false,
    draftyRooms: true,
    hardToOpen: false,
  });

  const toggleIssue = (key: keyof typeof issues) => {
    setIssues((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Performance calculations
  const results = useMemo(() => {
    const annualEnergyCost = monthlyBill * 12;
    
    // Core savings multiplier is based on counts of checked draft issues
    let savingsMultiplier = 0.15; // base 15% savings with double-layer
    if (issues.draftyRooms) savingsMultiplier += 0.08;
    if (issues.foggyGlass) savingsMultiplier += 0.05;
    if (issues.rottingFrames) savingsMultiplier += 0.04;
    
    // Max capped at 38%
    savingsMultiplier = Math.min(0.38, savingsMultiplier);

    const annualSavings = Math.round(annualEnergyCost * savingsMultiplier);
    const tenYearSavings = Math.round(annualSavings * 10);
    
    // Structural valuation increase averages $550 per window sashes installed under IL statutes
    const equityIncrease = windowCount * 650;
    
    // Comfort level is a derived visual percent
    let comfortRank = 60;
    if (issues.draftyRooms) comfortRank -= 20;
    if (issues.foggyGlass) comfortRank -= 10;
    const projectComfortGain = 100 - comfortRank;

    // ROI computation: estimated project cost is windowCount * 1150
    const estimatedCost = windowCount * 1150;
    const immediateROI = Math.round((equityIncrease / estimatedCost) * 100);

    return {
      annualSavings,
      tenYearSavings,
      equityIncrease,
      projectComfortGain,
      immediateROI,
      estimatedCost,
    };
  }, [homeSize, windowCount, monthlyBill, issues]);

  return (
    <div id="savings-calculator-block" className="grid grid-cols-1 md:grid-cols-12 gap-8 text-white">
      {/* Parameters Sidebar Form */}
      <div className="md:col-span-5 space-y-6 bg-slate-950/80 p-6 rounded-2xl border border-slate-855 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center space-x-1.5 text-blue-400">
            <Calculator className="w-5 h-5" />
            <h3 className="text-white font-bold leading-none uppercase font-mono text-sm tracking-wider">Savings Calculator</h3>
          </div>
          <p className="text-xs text-slate-400">Configure parameters to generate an ROI outline.</p>
        </div>

        {/* Home size slider */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono text-slate-300">
            <span>HOME SIZE:</span>
            <span className="text-blue-400 font-semibold">{homeSize.toLocaleString()} SQFT</span>
          </div>
          <input
            type="range"
            min="800"
            max="6000"
            step="100"
            value={homeSize}
            onChange={(e) => setHomeSize(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>

        {/* Window count slider */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono text-slate-300">
            <span>NUMBER OF WINDOWS:</span>
            <span className="text-blue-400 font-semibold">{windowCount} UNITS</span>
          </div>
          <input
            type="range"
            min="4"
            max="45"
            step="1"
            value={windowCount}
            onChange={(e) => setWindowCount(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>

        {/* Current monthly bill */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono text-slate-300">
            <span>EST. MONTHLY ENERGY BILL:</span>
            <span className="text-blue-400 font-semibold">${monthlyBill} / MO</span>
          </div>
          <input
            type="range"
            min="60"
            max="700"
            step="10"
            value={monthlyBill}
            onChange={(e) => setMonthlyBill(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>

        {/* Current Issues Checkboxes */}
        <div className="space-y-2.5 pt-2">
          <span className="text-xs font-mono text-slate-400 block uppercase tracking-wider">CHECK ALL APPLICABLE ISSUES:</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              onClick={() => toggleIssue("draftyRooms")}
              className={`text-left p-2.5 rounded-lg border text-xs font-semibold transition-all flex items-center justify-between ${
                issues.draftyRooms 
                  ? "bg-red-950/20 border-red-800 text-red-300" 
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
              }`}
            >
              <span>Drafty Rooms</span>
              <span className={`w-2 h-2 rounded-full ${issues.draftyRooms ? "bg-red-400 animate-ping" : "bg-slate-700"}`} />
            </button>
            <button
              onClick={() => toggleIssue("foggyGlass")}
              className={`text-left p-2.5 rounded-lg border text-xs font-semibold transition-all flex items-center justify-between ${
                issues.foggyGlass 
                  ? "bg-amber-950/20 border-amber-800 text-amber-300" 
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
              }`}
            >
              <span>Foggy / Condensation</span>
              <span className={`w-2 h-2 rounded-full ${issues.foggyGlass ? "bg-amber-400 animate-ping" : "bg-slate-700"}`} />
            </button>
            <button
              onClick={() => toggleIssue("rottingFrames")}
              className={`text-left p-2.5 rounded-lg border text-xs font-semibold transition-all flex items-center justify-between ${
                issues.rottingFrames 
                  ? "bg-amber-950/20 border-amber-800 text-amber-300" 
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
              }`}
            >
              <span>Rotting / Wood Softness</span>
              <span className={`w-2 h-2 rounded-full ${issues.rottingFrames ? "bg-amber-400 animate-ping" : "bg-slate-700"}`} />
            </button>
            <button
              onClick={() => toggleIssue("hardToOpen")}
              className={`text-left p-2.5 rounded-lg border text-xs font-semibold transition-all flex items-center justify-between ${
                issues.hardToOpen 
                  ? "bg-blue-950/20 border-blue-800 text-blue-300" 
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
              }`}
            >
              <span>Hard To Open/Lock</span>
              <span className={`w-2 h-2 rounded-full ${issues.hardToOpen ? "bg-blue-400 animate-ping" : "bg-slate-700"}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Numerical and graphical calculation outputs */}
      <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Estimated Annual Savings */}
        <div className="p-6 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 border border-slate-800/80 rounded-2xl flex flex-col justify-between shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-all pointer-events-none" />
          <div className="space-y-2">
            <div className="flex items-center space-x-1.5 text-blue-400">
              <Snowflake className="w-4 h-4 animate-spin-slow text-sky-400" />
              <span className="text-[10px] font-mono tracking-widest font-bold uppercase">Estimated Annual Savings</span>
            </div>
            <h4 className="text-3xl font-extrabold text-white tracking-tight">${results.annualSavings} <span className="text-xs text-slate-500 font-normal">/ yr</span></h4>
          </div>
          <p className="text-[11px] text-slate-400 font-sans pt-3 border-t border-slate-850">
            Averages **${results.tenYearSavings} saved** over 10 years inside the Madison & St. Clair County utility sectors.
          </p>
        </div>

        {/* Immediate valuation impact */}
        <div className="p-6 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950/25 border border-slate-800/80 rounded-2xl flex flex-col justify-between shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-all pointer-events-none" />
          <div className="space-y-2">
            <div className="flex items-center space-x-1.5 text-emerald-400">
              <Landmark className="w-4 h-4 text-emerald-400" />
              <span className="text-[10px] font-mono tracking-widest font-bold uppercase">Home Value Increase</span>
            </div>
            <h4 className="text-3xl font-extrabold text-white tracking-tight">+${results.equityIncrease.toLocaleString()}</h4>
          </div>
          <p className="text-[11px] text-slate-400 font-sans pt-3 border-t border-slate-850">
            Represents an immediate **{results.immediateROI}% cost recovery** in home equity appreciation.
          </p>
        </div>

        {/* Winter comfort index slider mockup */}
        <div className="p-6 bg-slate-950/60 border border-slate-800/80 rounded-2xl flex flex-col justify-between shadow-md">
          <div className="space-y-3.5">
            <div className="flex items-center space-x-1.5 text-orange-400">
              <Flame className="w-4 h-4 text-orange-400" />
              <span className="text-[10px] font-mono tracking-widest font-bold uppercase">Winter Draft Protection</span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-300">
                <span>Thermal Comfort Gain</span>
                <span className="text-orange-400 font-bold">+{results.projectComfortGain}% Improved</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-orange-500 to-amber-400 h-2 rounded-full transition-all duration-550"
                  style={{ width: `${results.projectComfortGain}%` }}
                />
              </div>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 font-mono mt-3">
            LOW-E shielding eliminates perimeter draft chill loops during Illinois freezing cycles.
          </p>
        </div>

        {/* Investment parameters summary */}
        <div className="p-6 bg-slate-950/60 border border-slate-800/80 rounded-2xl flex flex-col justify-between shadow-md">
          <div className="space-y-3">
            <div className="flex items-center space-x-1.5 text-blue-400">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <span className="text-[10px] font-mono tracking-widest font-bold uppercase">Estimated Project Scope</span>
            </div>
            <h4 className="text-white font-extrabold text-lg">
              Double-Lifetime Security
            </h4>
            <p className="text-xs text-slate-300">
              Legacy models utilize high-density polyurethane insulative foam sashes and co-extruded frames representing standard luxury standards.
            </p>
          </div>
          <div className="flex items-center justify-between pt-2.5 border-t border-slate-850">
            <span className="text-[10px] font-mono text-slate-450">ESTIMATED RANGE:</span>
            <span className="text-white text-md font-extrabold">${Math.round(results.estimatedCost * 0.9).toLocaleString()} - ${Math.round(results.estimatedCost * 1.15).toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
