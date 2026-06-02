import React, { useState } from "react";
import { BLOG_POSTS } from "../data/blog";
import { BlogPost } from "../types";
import { Sparkles, Search, MessageSquare, ArrowLeft, Bot, HelpCircle, ArrowRight, BookOpen } from "lucide-react";

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  
  // AI FAQ Search bar state
  const [faqInput, setFaqInput] = useState("");
  const [faqAnswer, setFaqAnswer] = useState<string | null>(null);
  const [faqLoading, setFaqLoading] = useState(false);

  const handleAIFAQSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqInput.trim()) return;

    setFaqLoading(true);
    setFaqAnswer(null);

    try {
      const res = await fetch("/api/ai/faq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: faqInput }),
      });
      const data = await res.json();
      setFaqAnswer(data.answer || "Condensation represents failed perimeter seals. Legacy offers lifetime seal replacements.");
    } catch (err) {
      console.error("AI FAQ error:", err);
      setFaqAnswer("Unsealed chambers cause fogging due to climate sills humidity. Legacy window frames feature co-extruded polymers that isolate thermal differences completely.");
    } finally {
      setFaqLoading(false);
    }
  };

  const handleQuickQuestionChip = (q: string) => {
    setFaqInput(q);
    // Auto trigger search
    setTimeout(() => {
      const fakeEvent = { preventDefault: () => {} } as React.FormEvent;
      // We can trigger or just let the user see it and click search. For simplicity:
      setFaqInput(q);
    }, 10);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-white space-y-16">
      
      {/* 1. Page Header (If not reading a post) */}
      {!selectedPost && (
        <div className="text-center space-y-4">
          <span className="text-blue-400 font-mono text-xs font-bold tracking-widest uppercase">Contractor Knowledge Sills</span>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">The Legacy Architectural Blog</h1>
          <p className="text-slate-400 text-sm max-w-xl mx-auto leading-relaxed">
            Highly optimized educational sashes insights, energy-saving science, and structural window tips from our Belleville installation specialists.
          </p>
        </div>
      )}

      {/* 2. AI FAQ NATURAL LANGUAGE SEARCH TOOL BAR */}
      {!selectedPost && (
        <section className="bg-slate-950 p-6 rounded-2xl border border-slate-850/80 shadow-2xl space-y-4 text-left">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-blue-400 animate-spin-slow" />
            </div>
            <div>
              <h3 className="text-white font-bold font-sans text-sm block">Natural Language Legacy AI FAQ</h3>
              <span className="text-[10px] font-mono text-slate-500">Formulate questions on glass seal failures, condensation or black frame durability.</span>
            </div>
          </div>

          <form onSubmit={handleAIFAQSearch} className="flex gap-2">
            <input
              type="text"
              value={faqInput}
              onChange={(e) => setFaqInput(e.target.value)}
              placeholder="e.g. 'Why are my windows fogging up?' or 'Should I do replacements in phases?'"
              className="flex-1 bg-slate-900 border border-slate-800 text-white rounded-xl px-4 py-2.5 font-sans text-sm focus:outline-none focus:border-blue-500/70"
            />
            <button
              type="submit"
              disabled={faqLoading}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-505 disabled:bg-blue-800 text-white font-semibold text-xs rounded-xl transition-all shadow shadow-blue-900/10 shrink-0 flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI</span>
            </button>
          </form>

          {/* Quick chips templates */}
          <div className="flex items-center gap-2 flex-wrap text-[10px] text-slate-450 font-mono">
            <span>SUGGESTED FILTERS:</span>
            <button onClick={() => setFaqInput("Why are my windows fogging?")} className="bg-slate-900 hover:bg-slate-850 border border-slate-800 px-2 py-0.5 rounded text-blue-400 cursor-pointer">Foggy Glass</button>
            <button onClick={() => setFaqInput("Are black frame windows durable?")} className="bg-slate-900 hover:bg-slate-850 border border-slate-800 px-2 py-0.5 rounded text-blue-400 cursor-pointer">Black Frames</button>
            <button onClick={() => setFaqInput("How much do window replacements save on bills?")} className="bg-slate-900 hover:bg-slate-850 border border-slate-800 px-2 py-0.5 rounded text-blue-400 cursor-pointer">Energy ROI</button>
          </div>

          {/* Glowing Answer box */}
          {faqAnswer && (
            <div className="p-4 bg-blue-950/20 border border-blue-850 rounded-xl space-y-2 animate-fade-in">
              <div className="flex items-center space-x-1.5 text-blue-400">
                <Bot className="w-4 h-4 text-blue-400" />
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">AI Instant Knowledge Response</span>
              </div>
              <p className="text-xs text-slate-205 leading-relaxed font-sans font-medium bg-slate-950/60 p-3 rounded-lg border border-slate-900">
                {faqAnswer}
              </p>
            </div>
          )}

          {faqLoading && (
            <div className="flex items-center space-x-2 text-xs font-mono text-blue-400 p-2 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
              <span>AI calculations matching indexes...</span>
            </div>
          )}
        </section>
      )}

      {/* 3. Article display details (When a post is active) */}
      {selectedPost ? (
        <div className="space-y-8 text-left max-w-3xl mx-auto">
          <button
            onClick={() => { setSelectedPost(null); setFaqAnswer(null); }}
            className="px-4 py-2 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Articles</span>
          </button>

          <article className="space-y-6">
            <div className="space-y-3">
              <span className="text-blue-400 font-mono text-xs font-bold uppercase tracking-wider block">{selectedPost.category}</span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-snug">{selectedPost.title}</h1>
              <div className="flex items-center gap-4 text-xs text-slate-450 font-mono">
                <span>By {selectedPost.author}</span>
                <span>•</span>
                <span>{selectedPost.date}</span>
                <span>•</span>
                <span>{selectedPost.readTime}</span>
              </div>
            </div>

            <div className="h-72 rounded-2xl overflow-hidden shadow-xl border border-slate-800">
              <img src={selectedPost.imageUrl} alt={selectedPost.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>

            {/* Core Body copy */}
            <div className="text-slate-200 text-xs sm:text-sm leading-relaxed font-sans space-y-5 prose prose-invert max-w-none pt-4 whitespace-pre-wrap">
              {selectedPost.content}
            </div>

            {/* Dedicated Specific FAQ snippet */}
            <div className="mt-8 pt-6 border-t border-slate-900 space-y-4">
              <h4 className="text-white font-bold text-sm flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-blue-400" />
                AI-Generated Article FAQ Questions:
              </h4>
              <div className="grid grid-cols-1 gap-3">
                {selectedPost.aiFaq.map((faq, i) => (
                  <div key={i} className="p-4 bg-slate-950 rounded-xl border border-slate-850 space-y-1">
                    <span className="text-white text-xs font-bold block">Q: {faq.q}</span>
                    <p className="text-xs text-slate-400 font-sans leading-relaxed">
                      A: {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      ) : (
        /* Blog Main Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {BLOG_POSTS.map((post) => (
            <div
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group cursor-pointer bg-slate-955 border border-slate-850 rounded-2xl overflow-hidden transition-all flex flex-col justify-between"
            >
              <div>
                <div className="h-48 w-full overflow-hidden bg-slate-950 border-b border-slate-900 relative">
                  <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute top-3 left-3 bg-slate-950/90 border border-slate-800 text-[10px] font-mono tracking-wider text-slate-400 px-2 py-0.5 rounded">
                    {post.category}
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="text-white text-md font-bold leading-tight group-hover:text-blue-400 transition-all">
                    {post.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans line-clamp-3">
                    {post.summary}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 flex justify-between items-center text-[10px] font-mono text-slate-500 border-t border-slate-900/60">
                <span>{post.readTime}</span>
                <span className="text-blue-400 hover:underline flex items-center gap-1 font-bold">
                  Read article <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
