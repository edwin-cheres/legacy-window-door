import React, { useState } from "react";
import { Sparkles, Hammer, ShieldCheck, PhoneCall, Menu, X, Landmark, Heart, Star, MapPin, Layers, Bot, BookOpen, Clock, ChevronRight } from "lucide-react";
import { Lead } from "./types";

// Page Imports
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Financing from "./pages/Financing";
import Testimonials from "./pages/Testimonials";
import ServiceAreas from "./pages/ServiceAreas";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Careers from "./pages/Careers";
import FreeEstimate from "./pages/FreeEstimate";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync leads back to Admin dashboard if created locally
  const handleLeadCreatedInApp = (newLead: Lead) => {
    console.log("Registered lead inside CRM logs pipeline:", newLead);
  };

  const handlePageNavigation = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-300 flex flex-col justify-between selection:bg-blue-650 selection:text-white relative overflow-x-hidden">
      
      {/* Background Gradients from Sleek Interface Theme */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40 z-0">
        <div className="absolute -top-[10%] -left-[10%] w-[600px] h-[600px] bg-blue-600 rounded-full blur-[150px]"></div>
        <div className="absolute top-[40%] -right-[10%] w-[500px] h-[500px] bg-indigo-950 rounded-full blur-[120px]"></div>
      </div>

      {/* 1. TOP STICKY BAR */}
      <div className="w-full bg-slate-900/40 backdrop-blur-md border border-white/5 py-2 px-4 z-50 text-center flex flex-col sm:flex-row items-center justify-between gap-2 max-w-7xl mx-auto rounded-b-[20px] relative z-20 shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
        <div className="flex items-center space-x-2 text-xs font-mono font-bold text-slate-400">
          <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0" />
          <span>Serving Belleville & surrounding Metro East St. Clair towns</span>
        </div>
        <div className="flex items-center space-x-4 text-xs font-mono">
          <span className="text-emerald-400 font-bold">✓ 0% Interest for 18 Mos Available</span>
          <span className="text-slate-700 hidden sm:inline">|</span>
          <a href="tel:618-310-5195" className="text-white hover:text-blue-400 font-extrabold flex items-center gap-1 transition-colors">
            <PhoneCall className="w-3 h-3 text-blue-500" />
            <span>618-310-5195</span>
          </a>
        </div>
      </div>

      {/* 2. MAIN HEADER NAVIGATION BAR (SLEEK COMPOSITE) */}
      <header className="sticky top-0 z-40 w-full bg-slate-950/45 backdrop-blur-xl border-b border-white/5 relative z-10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand Header & Beautiful Italic L Block */}
          <button 
            onClick={() => handlePageNavigation("home")}
            className="flex items-center gap-3 transition-all text-left hover:scale-[1.02]"
          >
            <div className="w-10 h-10 rounded-lg shadow-[0_0_20px_rgba(37,99,235,0.4)] border border-blue-400/30 relative overflow-hidden bg-slate-900">
              <img src="/logo.jpg" alt="Legacy Logo" className="w-full h-full object-cover" />
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold tracking-tighter uppercase leading-none text-white">Legacy</h1>
              <p className="text-[10px] text-blue-450 font-medium tracking-[0.2em] uppercase">Window & Door</p>
            </div>
          </button>

          {/* Desktop Nav menu items - Capitalized, tight letters, thin modern lines */}
          <nav className="hidden lg:flex items-center space-x-1.5 font-display">
            <button 
              onClick={() => handlePageNavigation("home")}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest transition-all duration-200 border-b-2 hover:text-white ${
                currentPage === "home" ? "text-white border-blue-500" : "text-slate-400 border-transparent"
              }`}
            >
              Home
            </button>
            <button 
              onClick={() => handlePageNavigation("about")}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest transition-all duration-200 border-b-2 hover:text-white ${
                currentPage === "about" ? "text-white border-blue-500" : "text-slate-400 border-transparent"
              }`}
            >
              About
            </button>
            <button 
              onClick={() => handlePageNavigation("services")}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest transition-all duration-200 border-b-2 hover:text-white ${
                currentPage === "services" ? "text-white border-blue-500" : "text-slate-400 border-transparent"
              }`}
            >
              Services
            </button>
            <button 
              onClick={() => handlePageNavigation("gallery")}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest transition-all duration-200 border-b-2 hover:text-white ${
                currentPage === "gallery" ? "text-white border-blue-500" : "text-slate-400 border-transparent"
              }`}
            >
              Gallery
            </button>
            <button 
              onClick={() => handlePageNavigation("financing")}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest transition-all duration-200 border-b-2 hover:text-white ${
                currentPage === "financing" ? "text-white border-blue-500" : "text-slate-400 border-transparent"
              }`}
            >
              Financing
            </button>
            <button 
              onClick={() => handlePageNavigation("testimonials")}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest transition-all duration-200 border-b-2 hover:text-white ${
                currentPage === "testimonials" ? "text-white border-blue-500" : "text-slate-400 border-transparent"
              }`}
            >
              Testimonials
            </button>
            <button 
              onClick={() => handlePageNavigation("serviceareas")}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest transition-all duration-200 border-b-2 hover:text-white ${
                currentPage === "serviceareas" ? "text-white border-blue-500" : "text-slate-400 border-transparent"
              }`}
            >
              Service Areas
            </button>
            <button 
              onClick={() => handlePageNavigation("blog")}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest transition-all duration-200 border-b-2 hover:text-white ${
                currentPage === "blog" ? "text-white border-blue-500" : "text-slate-400 border-transparent"
              }`}
            >
              Blog
            </button>
            <button 
              onClick={() => handlePageNavigation("careers")}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest transition-all duration-200 border-b-2 hover:text-white ${
                currentPage === "careers" ? "text-white border-blue-500" : "text-slate-400 border-transparent"
              }`}
            >
              Careers
            </button>
            <button 
              onClick={() => handlePageNavigation("contact")}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest transition-all duration-200 border-b-2 hover:text-white ${
                currentPage === "contact" ? "text-white border-blue-500" : "text-slate-400 border-transparent"
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Core premium CTA */}
          <div className="hidden lg:flex items-center space-x-6">
            <a href="tel:618-310-5195" className="text-sm font-display font-bold border-r border-slate-800 pr-6 hover:text-white transition-colors">
              618.310.5195
            </a>
            <button 
              onClick={() => handlePageNavigation("estimate")}
              className="bg-blue-600 px-6 py-2.5 rounded-full text-xs font-bold font-display uppercase tracking-wider hover:bg-blue-500 transition-all shadow-[0_0_25px_rgba(37,99,235,0.45)] hover:shadow-[0_0_35px_rgba(37,99,235,0.65)] hover:scale-[1.03] text-white flex items-center gap-1.5 duration-300 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Free AI Estimate</span>
            </button>
          </div>

          {/* Mobile hamburger icon */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 px-2.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-300 hover:text-white transition-all cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

        </div>

        {/* 3. MOBILE MENU COLLAPSIBLE DROPDOWN */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-950 border-b border-slate-900 px-4 py-3.5 space-y-2 text-left animate-slide-down">
            {(["home", "about", "services", "gallery", "financing", "testimonials", "serviceareas", "blog", "careers", "contact", "estimate", "dashboard"] as const).map((page) => (
              <button
                key={page}
                onClick={() => handlePageNavigation(page)}
                className="w-full text-left py-2 px-3 text-xs uppercase tracking-wider font-bold block rounded-lg hover:bg-slate-900 text-slate-300 hover:text-white transition-all"
              >
                {page === "serviceareas" ? "Service Areas" : page === "estimate" ? "Book Free Estimate" : page === "dashboard" ? "Admin Portal" : page}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* 4. MAIN CENTRAL ROUTER PAGE VIEWS */}
      <main className="flex-1 my-10 relative">
        {currentPage === "home" && <Home onNavigate={handlePageNavigation} />}
        {currentPage === "about" && <About onNavigate={handlePageNavigation} />}
        {currentPage === "services" && <Services onNavigate={handlePageNavigation} />}
        {currentPage === "gallery" && <Gallery />}
        {currentPage === "financing" && <Financing />}
        {currentPage === "testimonials" && <Testimonials />}
        {currentPage === "serviceareas" && <ServiceAreas onNavigate={handlePageNavigation} />}
        {currentPage === "blog" && <Blog />}
        {currentPage === "careers" && <Careers />}
        {currentPage === "contact" && <Contact onLeadCreated={handleLeadCreatedInApp} />}
        {currentPage === "estimate" && <FreeEstimate onLeadCreated={handleLeadCreatedInApp} />}
        {currentPage === "dashboard" && <Dashboard />}
      </main>      {/* 5. LUXURY BRAND FOOTER (SLEEK THEME) */}
      <footer className="bg-black/40 border-t border-white/5 pt-16 pb-8 text-left text-xs text-slate-450 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-white/5 pb-10 mb-8">
          
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg border border-blue-400/30 overflow-hidden bg-slate-900">
                <img src="/logo.jpg" alt="Legacy Logo" className="w-full h-full object-cover" />
              </div>
              <span className="text-white font-bold tracking-tight font-display text-sm">LEGACY WINDOW & DOOR</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Specialists in high-end co-extruded frames, historic parsonage replacements, and heavy 500lb picture glass assemblies. Committed to honest values and pristine floor protections.
            </p>
            <div className="text-[10px] font-mono space-y-1">
              <span className="block text-slate-500 uppercase tracking-widest font-bold">General Headquarters:</span>
              <span className="block text-white font-sans font-medium">Belleville, Illinois and Metro East sills</span>
            </div>
          </div>

          {/* Quick links Col */}
          <div className="md:col-span-2 space-y-3.5 font-display">
            <span className="text-white font-bold text-[10px] uppercase tracking-widest block">Portals</span>
            <ul className="space-y-2 text-[11px]">
              <li><button onClick={() => handlePageNavigation("home")} className="hover:text-white text-slate-400 transition-colors">Home</button></li>
              <li><button onClick={() => handlePageNavigation("about")} className="hover:text-white text-slate-400 transition-colors">About</button></li>
              <li><button onClick={() => handlePageNavigation("services")} className="hover:text-white text-slate-400 transition-colors">Services Scope</button></li>
              <li><button onClick={() => handlePageNavigation("gallery")} className="hover:text-white text-slate-400 transition-colors">Work Gallery</button></li>
            </ul>
          </div>

          {/* Value links Col */}
          <div className="md:col-span-3 space-y-3.5 font-display">
            <span className="text-white font-bold text-[10px] uppercase tracking-widest block">Local SEO Sills Grid</span>
            <ul className="space-y-2 text-[11px]">
              <li><button onClick={() => handlePageNavigation("serviceareas")} className="hover:text-white text-slate-400 transition-colors">Belleville Windows</button></li>
              <li><button onClick={() => handlePageNavigation("serviceareas")} className="hover:text-white text-slate-400 transition-colors">O'Fallon Casements</button></li>
              <li><button onClick={() => handlePageNavigation("serviceareas")} className="hover:text-white text-slate-400 transition-colors">Edwardsville 3rd Story</button></li>
              <li><button onClick={() => handlePageNavigation("serviceareas")} className="hover:text-white text-slate-400 transition-colors">Swansea Patio Sliders</button></li>
            </ul>
          </div>

          {/* Direct call banner col */}
          <div className="md:col-span-3 bg-white/5 border border-white/10 rounded-2xl p-5 shadow-2xl backdrop-blur-md flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] tracking-widest font-mono text-slate-400 uppercase">OFFICE CONSOLE LINK:</span>
              <button 
                onClick={() => handlePageNavigation("dashboard")}
                className="w-full text-left font-mono font-bold text-blue-400 hover:text-blue-300 text-[11px] flex items-center gap-1.5 transition-colors"
              >
                <Bot className="w-3.5 h-3.5 text-blue-500" />
                <span>Admin CRM Console</span>
              </button>
            </div>
            <a 
              href="tel:618-310-5195" 
              className="mt-4 w-full py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold font-mono text-[10px] text-center rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-[0_4px_12px_rgba(37,99,235,0.3)]"
            >
              <PhoneCall className="w-3 h-3 text-blue-200" />
              <span>Call 618-310-5195</span>
            </a>
          </div>

        </div>

        {/* Brand highlights, certification status alignment & trust badges */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6 border-b border-white/5 pb-8 mb-8">
          <div className="flex flex-wrap gap-x-12 gap-y-4">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-slate-500 mb-0.5 tracking-widest">Energy Efficiency</span>
              <span className="text-white text-xs font-semibold">ROI Calculated Locally</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-slate-500 mb-0.5 tracking-widest">Protection</span>
              <span className="text-white text-xs font-semibold">Dust-Free Clean Install</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-slate-500 mb-0.5 tracking-widest">Project Types</span>
              <span className="text-white text-xs font-semibold italic uppercase">Large 500lb Specialist</span>
            </div>
          </div>
          <div className="flex gap-4 opacity-75">
            <div className="flex items-center gap-2 border border-white/10 px-3 py-1.5 rounded bg-white/5">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
              <span className="text-[9px] font-bold tracking-wider uppercase text-white">Fully Insured</span>
            </div>
            <div className="flex items-center gap-2 border border-white/10 px-3 py-1.5 rounded bg-white/5">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
              <span className="text-[9px] font-bold tracking-wider uppercase text-white">Certified Master</span>
            </div>
          </div>
        </div>

        {/* Outer credit */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-[10px] text-slate-500 font-mono flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 Legacy Window & Door Installation. All Rights Reserved. Double Lifetime Warrantied.</span>
          <span className="text-slate-400">Pristine Workmanship • Spotless Finish</span>
        </div>
      </footer>

    </div>
  );
}
