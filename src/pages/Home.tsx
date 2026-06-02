import React, { useState, useEffect } from "react";
import { Sparkles, ArrowRight, ShieldCheck, Hammer, Gauge, Users, MessageSquare, DollarSign, HelpCircle, PhoneCall, Star, Plus, X } from "lucide-react";
import AIEstimateAssistant from "../components/AIEstimateAssistant";
import AIWindowVisualizer from "../components/AIWindowVisualizer";
import SmartCalculator from "../components/SmartCalculator";
import InteractiveMap from "../components/InteractiveMap";
import { TESTIMONIALS_DATA } from "../data/reviews";
import { Review } from "../types";

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [allReviews, setAllReviews] = useState<Review[]>(TESTIMONIALS_DATA);
  const [showReviewModal, setShowReviewModal] = useState(false);
  
  // Form state
  const [newReview, setNewReview] = useState({
    author: "",
    location: "Belleville, IL",
    rating: 5,
    text: "",
    projectTag: "Window Replacement"
  });

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch("/api/reviews");
        const serverReviews = await res.json();
        setAllReviews([...serverReviews, ...TESTIMONIALS_DATA]);
      } catch (err) {
        // Fallback to local storage if server fails
        const saved = JSON.parse(localStorage.getItem("legacy_user_reviews") || "[]");
        setAllReviews([...saved, ...TESTIMONIALS_DATA]);
      }
    };
    fetchReviews();
  }, []);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const reviewToAdd: Review = {
      id: "user-" + Date.now(),
      ...newReview,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      avatarLetter: newReview.author.charAt(0).toUpperCase() || "L"
    };

    try {
      await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reviewToAdd),
      });
    } catch (err) {
      // Backup: still save to local storage if server is down
      const saved = JSON.parse(localStorage.getItem("legacy_user_reviews") || "[]");
      localStorage.setItem("legacy_user_reviews", JSON.stringify([reviewToAdd, ...saved]));
    }
    
    setAllReviews([reviewToAdd, ...allReviews]);
    setShowReviewModal(false);
    setNewReview({ author: "", location: "Belleville, IL", rating: 5, text: "", projectTag: "Window Replacement" });
  };

  return (
    <div className="space-y-24 pb-16 relative z-10">
      {/* Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-md shadow-2xl relative">
            <button onClick={() => setShowReviewModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-display font-bold text-white mb-4 uppercase">Leave a Testimony</h3>
            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-400 uppercase">Your Name</label>
                <input required type="text" value={newReview.author} onChange={e => setNewReview({...newReview, author: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500" placeholder="e.g. Sarah Jenkins" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 uppercase">Location</label>
                  <input type="text" value={newReview.location} onChange={e => setNewReview({...newReview, location: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 uppercase">Project Type</label>
                  <input type="text" value={newReview.projectTag} onChange={e => setNewReview({...newReview, projectTag: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-400 uppercase">Experience</label>
                <textarea required rows={3} value={newReview.text} onChange={e => setNewReview({...newReview, text: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500" placeholder="Tell others about our integrity and workmanship..." />
              </div>
              <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs uppercase tracking-widest transition-all">Post My Testimony</button>
            </form>
          </div>
        </div>
      )}

      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-12">
        {/* Soft floating background light shapes */}
        <div className="absolute top-[20%] left-[10%] w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-[10%] right-[10%] w-[350px] h-[350px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Hero Text */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div className="inline-flex items-center gap-2 bg-blue-900/30 border border-blue-500/30 px-3 py-1.5 rounded-full w-fit">
              <span className="w-2 h-2 bg-blue-550 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-bold font-mono uppercase tracking-widest text-blue-300">Elite High-End Contractor</span>
            </div>

            <h1 className="text-[52px] sm:text-[68px] lg:text-[76px] leading-[0.9] font-black tracking-tighter uppercase font-display text-white">
              PRECISION.<br />
              <span className="text-blue-500 bg-clip-text bg-gradient-to-r from-blue-400 via-sky-400 to-blue-600">CRAFTSMANSHIP.</span><br />
              LEGACY.
            </h1>

            <p className="text-lg text-slate-400 max-w-lg leading-relaxed">
              Specializing in monster 500lb windows, 3rd-story precision installs, and luxury black-frame upgrades. Built with a biblical work ethic in Belleville, IL.
            </p>

            {/* Flat Sleek Stats Blocks */}
            <div className="flex flex-wrap gap-8 py-3.5 border-y border-white/5 max-w-lg">
              <div className="flex flex-col">
                <span className="text-3xl font-display font-extrabold text-white">$14k+</span>
                <span className="text-[9px] uppercase text-slate-500 font-bold tracking-widest">Avg. Annual ROI</span>
              </div>
              <div className="w-px bg-white/5 self-stretch"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-display font-extrabold text-white">500lb</span>
                <span className="text-[9px] uppercase text-slate-500 font-bold tracking-widest">Custom Installs</span>
              </div>
              <div className="w-px bg-white/5 self-stretch"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-display font-extrabold text-white">A+</span>
                <span className="text-[9px] uppercase text-slate-500 font-bold tracking-widest">Trust Rating</span>
              </div>
            </div>

            {/* Glowing CTA Clusters */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => onNavigate("estimate")}
                className="bg-blue-650 hover:bg-blue-550 px-6 py-3.5 rounded-full text-xs font-bold font-display uppercase tracking-wider text-white transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] hover:scale-[1.02] duration-300 flex items-center gap-2"
              >
                <span>Free AI Estimate</span>
                <ArrowRight className="w-4 h-4 text-blue-200" />
              </button>
              <button
                onClick={() => onNavigate("financing")}
                className="px-6 py-3.5 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 text-slate-200 font-bold font-display text-xs uppercase tracking-widest rounded-full transition-all duration-300"
              >
                0% Financing
              </button>
              <a
                href="tel:618-310-5195"
                className="px-6 py-3.5 bg-slate-900/60 border border-white/5 text-slate-300 hover:text-white font-mono text-xs font-bold rounded-full flex items-center gap-2 transition-all hover:bg-slate-900"
              >
                <PhoneCall className="w-4 h-4 text-blue-400" />
                <span>618-310-5195</span>
              </a>
            </div>

            {/* Clean Trust Endorsers */}
            <div className="flex items-center space-x-6 pt-2">
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                ))}
                <span className="text-white text-xs font-mono font-bold leading-none ml-2">5.0 Star Rated</span>
              </div>
              <span className="text-slate-800">|</span>
              <div className="text-slate-400 text-xs font-mono flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <span>Licensed, Bonded & Insured</span>
              </div>
            </div>
          </div>

          {/* Right Column: AI Visuals & Widgets */}
          <div className="lg:col-span-5 relative flex flex-col justify-center">
            <div className="absolute inset-0 bg-blue-500/10 rounded-2xl blur-2xl pointer-events-none" />
            
            {/* AI Glassmorphism Card */}
            <div className="relative bg-white/5 border border-white/10 rounded-3xl p-5 backdrop-blur-xl shadow-2xl overflow-hidden group">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-bold tracking-widest text-blue-400 uppercase font-mono">Completed Portfolio Spotlight</span>
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                  <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                  <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                </div>
              </div>
              
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-inner group">
                <img
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1024&auto=format&fit=crop"
                  alt="Legacy premium replacement"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-black/60 px-2.5 py-1 text-[9px] font-mono uppercase tracking-wider font-extrabold rounded-md border border-white/5">
                  ★ Belleville Upgrade
                </div>
                <div className="absolute bottom-4 right-4 bg-blue-600/90 text-white text-[9px] font-mono py-1 px-2.5 rounded-md border border-white/10 uppercase tracking-widest font-extrabold">
                  Double Lifetime
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs font-mono text-slate-300 bg-black/40 p-3 rounded-xl border border-white/5">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>📍 Metro East Sills</span>
                </span>
                <span className="text-emerald-400">98% Energy Match</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONFIDENCE LOGO BADGES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-6 px-10 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md grid grid-cols-2 md:grid-cols-4 gap-6 items-center justify-items-center text-center">
          <div className="space-y-1">
            <span className="text-white font-display font-extrabold text-3xl block">100%</span>
            <span className="text-[9px] font-mono tracking-widest text-slate-400 uppercase">Homeowner Trust</span>
          </div>
          <div className="space-y-1">
            <span className="text-white font-display font-extrabold text-3xl block">618+</span>
            <span className="text-[9px] font-mono tracking-widest text-slate-400 uppercase">Illinois Installs</span>
          </div>
          <div className="space-y-1">
            <span className="text-white font-display font-extrabold text-3xl block">Double</span>
            <span className="text-[9px] font-mono tracking-widest text-slate-400 uppercase">Lifetime Warranty</span>
          </div>
          <div className="space-y-1">
            <span className="text-white font-display font-extrabold text-3xl block">Spotless</span>
            <span className="text-[9px] font-mono tracking-widest text-slate-400 uppercase">Floor Protection</span>
          </div>
        </div>
      </section>

      {/* 3. FEATURED SERVICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-blue-400 font-mono text-[10px] tracking-widest uppercase block font-bold">Expert Specialty Services</span>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight uppercase">Window & Door Renovation</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            We handle difficult installations that other contractor firms turn dry on sills. Clean borders and double seal wrap on every job.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Windows replacement card */}
          <div className="bg-white/5 border border-white/10 hover:border-blue-500/40 hover:shadow-[0_0_20px_rgba(37,99,235,0.15)] rounded-2xl p-6 backdrop-blur-md transition-all duration-300 group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center">
                <Hammer className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-white text-lg font-display font-medium">Premium Windows Installation</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Replacement Double-Hung sashes, Casements, sliding glass, and thermal systems built to deflect winter chills.
              </p>
            </div>
            <button onClick={() => onNavigate("services")} className="mt-6 text-xs font-mono font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors">
              <span>View details</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Heavy Custom picture window */}
          <div className="bg-white/5 border border-white/10 hover:border-blue-500/40 hover:shadow-[0_0_20px_rgba(37,99,235,0.15)] rounded-2xl p-6 backdrop-blur-md transition-all duration-300 group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center">
                <Gauge className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-white text-lg font-display font-medium">Heavy 500lb Custom Picture Windows</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Heavy custom architecture. Dual steel support reinforcements to preserve load-bearing brick lintels safely.
              </p>
            </div>
            <button onClick={() => onNavigate("services")} className="mt-6 text-xs font-mono font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors">
              <span>View details</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Patio door replacements */}
          <div className="bg-white/5 border border-white/10 hover:border-blue-500/40 hover:shadow-[0_0_20px_rgba(37,99,235,0.15)] rounded-2xl p-6 backdrop-blur-md transition-all duration-300 group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-white text-lg font-display font-medium">Panoramic Multi-Slide Doors</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Rebuilding decayed sill rails to mount multi-slide patio systems. Glass borders with custom tight insulation overlays.
              </p>
            </div>
            <button onClick={() => onNavigate("services")} className="mt-6 text-xs font-mono font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors">
              <span>View details</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. VISUALIZER SECTOR */}
      <section className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 sm:p-12 rounded-3xl max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 shadow-2xl">
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pb-6 border-b border-white/5">
            <div className="space-y-1.5 text-left">
              <span className="text-blue-400 font-mono text-[10px] tracking-widest uppercase block font-bold">AI Design Platform</span>
              <h2 className="text-3xl font-display font-bold text-white tracking-tight uppercase">AI Window Visualizer</h2>
              <p className="text-slate-400 text-xs">Compare sashes and black frame casements against original weathered framing options.</p>
            </div>
            <button onClick={() => onNavigate("gallery")} className="px-5 py-2 bg-blue-600/10 hover:bg-blue-600/20 text-blue-300 border border-blue-500/35 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all duration-350">
              <span>Enter Portfolio Gallery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <AIWindowVisualizer />
        </div>
      </section>

      {/* 5. MONSTER WINDOW PROJECTS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-6 text-left">
          <span className="text-blue-400 font-mono text-[10px] tracking-widest uppercase block font-bold">Project Stories: Real Integrity</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight uppercase">
            Tackling local 500-pound massive window installs.
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Legacy owner Christopher Moeser specializes in highly challenging, heavy structural window upgrades that standard retail companies turn dry on. From third-story scaffolding scaffold sills to heavy steel-enforced entry arches, we protect hardwood floors, vacuum details, and keep clients safe.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-white/5 rounded-xl border border-white/10 backdrop-blur-md space-y-1">
              <span className="text-blue-400 font-bold font-mono text-lg block">3rd Story</span>
              <span className="text-xs text-slate-400">Scaffolding scaffolding expertise</span>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/10 backdrop-blur-md space-y-1">
              <span className="text-blue-400 font-bold font-mono text-lg block">Spotless</span>
              <span className="text-xs text-slate-400">Laid-out interior tarp lanes</span>
            </div>
          </div>
          <div className="pt-2">
            <button onClick={() => onNavigate("gallery")} className="px-6 py-3 bg-blue-600 hover:bg-blue-550 text-white font-semibold font-display text-xs tracking-wider uppercase rounded-full transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)] flex items-center gap-1 transition-all duration-300">
              <span>Inspect Gallery Stories</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl max-h-[380px] group">
          <img
            src="https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=800&q=80"
            alt="Pristine trim work"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-103"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* 6. CALCULATOR SECTOR */}
      <section className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 sm:p-12 rounded-3xl max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 shadow-2xl">
        <div className="space-y-8">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-blue-400 font-mono text-[10px] tracking-widest uppercase block font-bold">Energy Auditing Tool</span>
            <h2 className="text-3xl font-display font-bold text-white tracking-tight uppercase">Smart Thermal Calculator</h2>
            <p className="text-slate-400 text-xs font-sans">
              Evaluate real winter heating and summer cooling offsets utilizing low-E insulated composite spacers.
            </p>
          </div>
          <SmartCalculator />
        </div>
      </section>

      {/* 7. CHATBOT AND QUOTE ASSISTANT SECTOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        <div className="lg:col-span-4 space-y-6 text-left">
          <span className="text-blue-400 font-mono text-[10px] tracking-widest uppercase block font-bold">Live Automation</span>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight leading-snug uppercase">
            Acquire an Instant Cost Appraisal.
          </h2>
          <p className="text-slate-450 text-sm leading-relaxed">
            Our specialized AI companion calculates sashes structures, estimates pricing scales, and submits custom specifications safely into our local St. Clair CRM system. 
          </p>
          <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-2">
            <span className="text-[10px] font-mono text-slate-500 uppercase block">CRM Pipeline status:</span>
            <span className="text-xs text-white font-mono flex items-center gap-1.5 font-bold">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
              CRM active & ready
            </span>
          </div>
        </div>

        <div className="lg:col-span-8 w-full relative z-10">
          <AIEstimateAssistant />
        </div>
      </section>

      {/* 8. SERVICE AREAS SECTOR */}
      <section className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 sm:p-12 rounded-3xl max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 shadow-2xl">
        <div className="space-y-8">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-blue-400 font-mono text-[10px] tracking-widest uppercase block font-bold">Illinois Local Network</span>
            <h2 className="text-3xl font-display font-bold text-white tracking-tight uppercase">Communities We Seal</h2>
            <p className="text-slate-400 text-xs font-sans">
              Click any community portal to check response rates and recent window deployments.
            </p>
          </div>
          <InteractiveMap />
        </div>
      </section>

      {/* 9. TESTIMONIAL SPOTLIGHTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6 border-b border-white/5 pb-8">
          <div className="text-center md:text-left space-y-2 max-w-md">
            <span className="text-blue-400 font-mono text-[10px] tracking-widest uppercase block font-bold">Client Testimonials</span>
            <h2 className="text-3xl font-display font-bold text-white tracking-tight uppercase">Voted 5.0 Stars Local</h2>
          </div>
          <button 
            onClick={() => setShowReviewModal(true)}
            className="bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/5 px-6 py-3 rounded-full text-[10px] font-bold text-white uppercase tracking-widest transition-all flex items-center gap-2"
          >
            <Plus className="w-3.5 h-3.5 text-blue-400" />
            <span>Leave a Review</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {allReviews.slice(0, 4).map((test) => (
            <div key={test.id} className="p-6 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl space-y-4">
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed italic">
                "{test.text}"
              </p>
              <div className="flex items-center space-x-3 pt-3 border-t border-white/5">
                <div className="w-8 h-8 rounded-full bg-blue-900/30 border border-blue-500/30 flex items-center justify-center font-mono text-xs font-bold text-blue-400">
                  {test.avatarLetter}
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold leading-none">{test.author}</h4>
                  <span className="text-[10px] text-slate-500 font-mono">{test.location}</span>
                </div>
                <span className="ml-auto bg-white/5 border border-white/10 text-[10px] font-mono px-2.5 py-0.5 rounded text-blue-300">{test.projectTag}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
        <div className="text-center space-y-2">
          <span className="text-blue-400 font-mono text-[10px] tracking-widest uppercase block font-bold">Direct Answers</span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight uppercase">Homeowner FAQ</h2>
        </div>

        <div className="space-y-4 text-left">
          <div className="p-5 bg-white/5 border border-white/10 rounded-xl space-y-2 backdrop-blur-md">
            <h4 className="text-white text-sm font-display font-medium">Why are my windows fogging up between the panes?</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Condensation or moisture fog inside double-pane glass represents standard seal fracture. The inert insulating argon has departed, dropping thermal isolation. Legacy window systems feature double-lifetime warm-edge spacer locks guaranteed against seal breakdowns.
            </p>
          </div>
          <div className="p-5 bg-white/5 border border-white/10 rounded-xl space-y-2 backdrop-blur-md">
            <h4 className="text-white text-sm font-display font-medium">Should I swap out all windows at once or in phases?</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Replacing all units in one sweep guarantees structural styling harmony and optimizes labor costs. However, phasing them (e.g., front of home first, then back facade) easily aligns with strict monthly budget restrictions. We suggest custom multi-phase grids with low monthly financing.
            </p>
          </div>
          <div className="p-5 bg-white/5 border border-white/10 rounded-xl space-y-2 backdrop-blur-md">
            <h4 className="text-white text-sm font-display font-medium">Can Legacy handle old historic brick sills and non-standard sizing?</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Indeed. Christopher Moeser and our team are renowned specialists in matching heavy historic headers, rotting timber moldings, and irregular brick openings without leaving a single speck of masonry debris. We custom-engineer every sashes fit.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
