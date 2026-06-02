import React, { useState, useMemo } from "react";
import { Landmark, ShieldClose, ShieldCheck, HelpCircle, Star, ArrowRight, DollarSign, Wallet } from "lucide-react";

export default function Financing() {
  const [projectCost, setProjectCost] = useState<number>(12000);
  const [termMonths, setTermMonths] = useState<number>(36); // months
  const interestRate = 4.99; // average premium plan

  const results = useMemo(() => {
    // Standard amortization calculation
    const monthlyRate = (interestRate / 100) / 12;
    const numerator = monthlyRate * Math.pow(1 + monthlyRate, termMonths);
    const denominator = Math.pow(1 + monthlyRate, termMonths) - 1;
    const monthlyPayment = Math.round(projectCost * (numerator / denominator));

    // Also simulate 18 months interest free
    const interestFreePayment = Math.round(projectCost / 18);

    return {
      monthlyPayment,
      interestFreePayment,
    };
  }, [projectCost, termMonths]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-white space-y-16">
      {/* 1. Header banner */}
      <div className="text-center space-y-3">
        <span className="text-blue-400 font-mono text-xs font-bold tracking-widest uppercase">Affordable Luxury upgrades</span>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Flexible Financing Built with Trust</h1>
        <p className="text-slate-400 text-xs max-w-xl mx-auto leading-relaxed">
          Upgrade your home's envelope immediately while spreading payments over predictable low-interest options. 0% Interest for 18 Months available on approved portfolios.
        </p>
      </div>

      {/* 2. Main Calc layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start text-left">
        <div className="md:col-span-5 bg-slate-950/80 p-6 rounded-2xl border border-slate-855 shadow-xl space-y-6">
          <div className="space-y-1">
            <div className="flex items-center space-x-1.5 text-blue-450 font-mono text-xs font-bold uppercase tracking-wider">
              <Wallet className="w-5 h-5 text-blue-400" />
              <span>Investment Planner</span>
            </div>
            <p className="text-xs text-slate-400 font-sans">Tune values to estimate structural monthly offsets.</p>
          </div>

          {/* Project cost helper */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span>ESTIMATED PROJECT COST:</span>
              <span className="text-blue-450 font-bold">${projectCost.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="2000"
              max="50000"
              step="1000"
              value={projectCost}
              onChange={(e) => setProjectCost(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <span className="text-[10px] text-slate-500 font-mono tracking-wide block">
              Typical whole house: $8,000 - $22,000. Custom sliders: $3,500 - $7,000.
            </span>
          </div>

          {/* Term months selector sashes */}
          <div className="space-y-2.5">
            <span className="text-xs font-mono text-slate-350 block">CHOOSE INSTALLMENT TERM:</span>
            <div className="grid grid-cols-3 gap-2">
              {[12, 36, 60].map((term) => (
                <button
                  key={term}
                  onClick={() => setTermMonths(term)}
                  className={`py-2 p bg-slate-900 rounded-lg text-xs font-mono border font-semibold transition-all ${
                    termMonths === term 
                      ? "bg-blue-600/20 border-blue-500 text-white" 
                      : "border-slate-800 text-slate-400 hover:border-slate-700"
                  }`}
                >
                  {term} Mos
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results layout */}
        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Main Plan option */}
          <div className="p-6 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 border border-slate-800 rounded-2xl flex flex-col justify-between shadow-lg">
            <div className="space-y-3">
              <span className="text-blue-400 font-mono text-[9px] tracking-widest font-extrabold uppercase">OPTION A: LOW INSTALLMENT PLAN</span>
              <h4 className="text-white font-bold font-sans text-sm block">Flexible Low Interest</h4>
              <h2 className="text-4xl font-extrabold text-white tracking-tight">${results.monthlyPayment} <span className="text-xs text-slate-500 font-normal">/ mo</span></h2>
              <p className="text-[10px] text-slate-405 leading-relaxed">
                Spreads project out securely over {termMonths} months at `{interestRate}% APR`. Soft credit screening options protect your rating.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-850 mt-4 text-[10px] text-slate-505 font-mono">
              ★ NO INSTALLMENT PENALTY ON PREPAYMENTS
            </div>
          </div>

          {/* Interest Free Option */}
          <div className="p-6 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950/20 border border-slate-800 rounded-2xl flex flex-col justify-between shadow-lg">
            <div className="space-y-3">
              <span className="text-emerald-400 font-mono text-[9px] tracking-widest font-extrabold uppercase">OPTION B: Interest-Free</span>
              <h4 className="text-white font-bold font-sans text-sm block">0% Interest For 18 Mos</h4>
              <h2 className="text-4xl font-extrabold text-white tracking-tight">${results.interestFreePayment} <span className="text-xs text-slate-500 font-normal">/ mo</span></h2>
              <p className="text-[10px] text-slate-405 leading-relaxed">
                Pay divided installments interest-free over 18 calendar months. Ideal for buyers managing multi-phase renovations safely.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-850 mt-4 text-[10px] text-slate-505 font-mono">
              ★ 0% INTEREST CHARGES IF DEBT IS PAID FULLY IN 18 MOS
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
