import React from "react";
import AIEstimateAssistant from "../components/AIEstimateAssistant";
import SmartCalculator from "../components/SmartCalculator";
import { Sparkles, Calculator, Bot, ListChecks } from "lucide-react";
import { Lead } from "../types";

export default function FreeEstimate({ onLeadCreated }: { onLeadCreated?: (lead: Lead) => void }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-white space-y-16">
      
      {/* 1. Page Header */}
      <div className="text-center space-y-3">
        <span className="text-blue-400 font-mono text-xs font-bold tracking-widest uppercase">Priced on Integrity</span>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Free Smart Cost Appraisal</h1>
        <p className="text-slate-400 text-xs max-w-xl mx-auto leading-relaxed">
          Estimate annual low-E thermal insulating offsets with our smart calculator. Have our custom AI Assistant draft a rough pricing score safely stored inside Belleville CRM pipelines.
        </p>
      </div>

      {/* 2. Side-by-Side Dual panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Chat side / Assistant */}
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-center space-x-2 text-blue-400">
            <Bot className="w-5 h-5 animate-pulse" />
            <h3 className="text-white font-extrabold text-sm uppercase tracking-wider font-mono">1. Chat with cost assistant</h3>
          </div>
          <AIEstimateAssistant onLeadCreated={onLeadCreated} />
        </div>

        {/* Calculator side */}
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-center space-x-2 text-emerald-400">
            <Calculator className="w-5 h-5 text-emerald-400" />
            <h3 className="text-white font-extrabold text-sm uppercase tracking-wider font-mono">2. Calculate insulation savings</h3>
          </div>
          <div className="bg-slate-955 p-3 rounded-2xl border border-slate-850/60 shadow-xl">
            <SmartCalculator />
          </div>
        </div>
      </div>
    </div>
  );
}
