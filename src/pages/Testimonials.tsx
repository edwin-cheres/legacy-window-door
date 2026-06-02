import React, { useState } from "react";
import { TESTIMONIALS_DATA } from "../data/reviews";
import { Star, Sparkles, Sliders, ShieldCheck, Quote } from "lucide-react";

export default function Testimonials() {
  const [filterRating, setFilterRating] = useState<number | null>(null);

  const filtered = TESTIMONIALS_DATA.filter((test) => {
    if (filterRating === null) return true;
    return test.rating === filterRating;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-white space-y-16">
      {/* 1. Header Banner */}
      <div className="text-center space-y-3">
        <span className="text-blue-400 font-mono text-xs font-bold tracking-widest uppercase font-mono">Homeowner Verifications</span>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Genuine Belleville Experience Stories</h1>
        <p className="text-slate-400 text-xs max-w-xl mx-auto leading-relaxed">
          We pride ourselves on direct, honest advice, clean work lanes, and keeping houses spotless. Learn what our clients say about our biblical work ethic.
        </p>
      </div>

      {/* 2. Highlight Testimonial Quotes layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {TESTIMONIALS_DATA.map((t) => (
          t.highlightedQuote && (
            <div key={t.id} className="p-5 bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-855 rounded-xl text-left relative flex flex-col justify-between">
              <Quote className="w-8 h-8 text-blue-500/10 absolute top-4 right-4 pointer-events-none" />
              <p className="text-xs font-bold text-white leading-relaxed italic z-10 pr-4">
                "{t.highlightedQuote}"
              </p>
              <div className="pt-4 border-t border-slate-900 mt-4 flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span>- {t.author.split(" ")[0]}</span>
                <span className="text-blue-400">{t.projectTag}</span>
              </div>
            </div>
          )
        ))}
      </div>

      {/* 3. Detailed reviews cards list */}
      <div className="space-y-6 text-left">
        {filtered.map((test) => (
          <div key={test.id} className="p-6 sm:p-8 bg-slate-955 border border-slate-850 rounded-2xl space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                ))}
                <span className="text-xs text-slate-400 font-mono ml-2">{test.date}</span>
              </div>
              <span className="text-[10px] font-mono bg-blue-950 border border-blue-900/40 text-blue-300 px-3 py-1 rounded-full uppercase tracking-wider font-semibold">
                {test.projectTag}
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-sans italic bg-slate-900/30 p-4 rounded-xl border border-slate-850/40">
              "{test.text}"
            </p>

            <div className="flex items-center space-x-3 pt-2">
              {/* Avatar circle with initials */}
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-900/40 to-slate-950 border border-blue-800/40 flex items-center justify-center font-mono text-sm font-extrabold text-blue-400">
                {test.avatarLetter}
              </div>
              <div>
                <h4 className="text-white text-xs font-bold leading-none">{test.author}</h4>
                <span className="text-[10px] text-slate-500 font-mono">📍 Verified Client | {test.location}</span>
              </div>
              <div className="ml-auto hidden sm:flex items-center gap-1.5 text-slate-400 text-xs font-mono">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Job Verified Spotless</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
