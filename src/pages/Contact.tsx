import React, { useState } from "react";
import { Mail, Phone, MapPin, Calendar, Upload, CheckCircle2, AlertTriangle, ArrowRight, Clock } from "lucide-react";
import { Lead } from "../types";

export default function Contact({ onLeadCreated }: { onLeadCreated?: (lead: Lead) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  
  // Simulated Calendar
  const [activeDate, setActiveDate] = useState<string | null>(null);
  const [activeTime, setActiveTime] = useState<string | null>(null);

  // File states
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFileName(e.target.files[0].name);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    // Create lead
    const newContactLead: Lead = {
      id: "cnt-" + Date.now().toString().slice(-4),
      name: name,
      email: email || "client@belleville.org",
      phone: phone,
      address: address || "Belleville Area",
      city: "Belleville",
      projectType: "Custom Home Inspection",
      budget: 8500,
      urgency: activeDate ? "high" : "medium",
      notes: `${notes}${activeDate ? ` | Appt Scheduled: ${activeDate} @ ${activeTime}` : ""}`,
      status: "new",
      timestamp: new Date().toLocaleString(),
      score: activeDate ? 94 : 68,
      scoreTier: activeDate ? "A" : "B",
      aiSummary: "Form submitted directly via core contact portal. User chose appointment date: " + activeDate
    };

    // Store in LocalStorage
    const savedLeads = JSON.parse(localStorage.getItem("legacy_crm_leads") || "[]");
    localStorage.setItem("legacy_crm_leads", JSON.stringify([newContactLead, ...savedLeads]));

    if (onLeadCreated) {
      onLeadCreated(newContactLead);
    }

    setIsSuccess(true);
  };

  const daysAhead = [
    { label: "Mon", code: "May 31" },
    { label: "Tue", code: "Jun 01" },
    { label: "Wed", code: "Jun 02" },
    { label: "Thu", code: "Jun 03" },
    { label: "Fri", code: "Jun 04" }
  ];

  const timeSlots = ["08:00 AM", "10:30 AM", "01:00 PM", "03:30 PM"];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-white space-y-16">
      
      {/* 1. Header banner */}
      <div className="text-center space-y-3">
        <span className="text-blue-400 font-mono text-xs font-bold tracking-widest uppercase">Contact General Offices</span>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Initiate Your Legacy Project</h1>
        <p className="text-slate-400 text-xs max-w-xl mx-auto leading-relaxed">
          Call us directly for direct, honest advice. Complete our secure form below to log your measurements and reserve a local laserconsultation calendar block.
        </p>
      </div>

      {isSuccess ? (
        <div className="p-8 bg-slate-950 border border-emerald-500/30 rounded-2xl text-center max-w-md mx-auto space-y-4 animate-fade-in">
          <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
          </div>
          <h2 className="text-emerald-400 font-extrabold text-xl font-sans">Lead Pipeline Activated!</h2>
          <p className="text-slate-350 text-xs leading-relaxed">
            Thank you, {name}. Your walkthrough request is successfully registered in our local Belleville St. Clair database. Christopher Moeser or a core estimator will call you at **{phone}** to finalize schedules.
          </p>
          <button
            onClick={() => {
              setIsSuccess(false);
              setName("");
              setEmail("");
              setPhone("");
              setAddress("");
              setNotes("");
              setActiveDate(null);
              setActiveTime(null);
            }}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold font-sans"
          >
            Submit Another Request
          </button>
        </div>
      ) : (
        /* Detailed Contact Form & sidebar details grid */
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start text-left">
          {/* Form Side */}
          <form onSubmit={handleContactSubmit} className="md:col-span-7 bg-slate-955 p-6 rounded-2xl border border-slate-850/80 space-y-5">
            <h3 className="text-white font-bold font-sans text-sm block">1. Personal & Property Coordinates</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-400 uppercase">First & Last Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Richard Vance"
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500/60"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-400 uppercase">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="618-555-0199"
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500/60"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-400 uppercase">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="r.vance@example.com"
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500/60"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-400 uppercase">Local Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="104 East Main St, Belleville, IL"
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500/60"
                />
              </div>
            </div>

            {/* Custom Interactive Schedule Appointment slot */}
            <div className="space-y-3.5 pt-2">
              <div className="flex items-center space-x-1.5 text-blue-400">
                <Calendar className="w-4.5 h-4.5 text-blue-400" />
                <h4 className="text-white font-bold font-sans text-xs uppercase tracking-wider">2. OPTIONAL: Lock down a Calendar Consulting block</h4>
              </div>

              {/* Day selection */}
              <div className="grid grid-cols-5 gap-2">
                {daysAhead.map((day) => (
                  <button
                    type="button"
                    key={day.code}
                    onClick={() => { setActiveDate(day.code); if (!activeTime) setActiveTime(timeSlots[0]); }}
                    className={`p-2 rounded-lg text-center border font-mono transition-all flex flex-col items-center justify-center ${
                      activeDate === day.code
                        ? "bg-blue-600/20 border-blue-500 text-white"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                    }`}
                  >
                    <span className="text-[10px] font-bold block">{day.label}</span>
                    <span className="text-[9px] block text-slate-500">{day.code}</span>
                  </button>
                ))}
              </div>

              {/* Time slot highlights */}
              {activeDate && (
                <div className="grid grid-cols-4 gap-2 pt-1 animate-fade-in">
                  {timeSlots.map((ts) => (
                    <button
                      type="button"
                      key={ts}
                      onClick={() => setActiveTime(ts)}
                      className={`p-2 rounded bg-slate-900 text-[10px] font-mono border transition-all ${
                        activeTime === ts
                          ? "bg-blue-600/30 border-blue-400 text-white font-bold"
                          : "border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-350"
                      }`}
                    >
                      {ts}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Simulated uploader */}
            <div className="space-y-1.5 pt-1">
              <label className="text-xs font-mono text-slate-400 block uppercase">3. FACADE / SASH PICTURE LINK (SIMULATED UPLOAD):</label>
              <div className="border border-dashed border-slate-800 bg-slate-950 rounded-xl p-4 text-center cursor-pointer hover:border-slate-700 transition-all relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <div className="flex flex-col items-center space-y-1">
                  <Upload className="w-5 h-5 text-slate-500" />
                  <span className="text-xs text-slate-300 font-sans">
                    {selectedFileName ? `Selected: ${selectedFileName}` : "Select property photo sashes for computer vision appraisal"}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-1 pt-1">
              <label className="text-xs font-mono text-slate-400 uppercase">Special Scope Notes / Sills details</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. '3 sashes fogged. Desiring co-extruded black framing on the front facings...'"
                rows={3}
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500/60"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-md shadow-blue-900/30 text-xs uppercase font-mono tracking-wider"
            >
              Log Project In Lead Pipeline
            </button>
          </form>

          {/* Quick info panel */}
          <div className="md:col-span-5 space-y-6">
            <div className="bg-slate-950 border border-slate-850 p-6 rounded-2xl space-y-4">
              <h4 className="text-white font-extrabold text-sm border-b border-slate-900 pb-2">Direct office contact</h4>
              <div className="space-y-3.5 text-xs text-slate-350">
                <div className="flex items-center space-x-3">
                  <Phone className="w-4.5 h-4.5 text-blue-400 shrink-0" />
                  <a href="tel:618-310-5195" className="hover:underline font-mono text-white font-bold">618-310-5195</a>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4.5 h-4.5 text-blue-400 shrink-0" />
                  <a href="mailto:office@legacywooddoor.com" className="hover:underline text-white font-semibold">office@legacywooddoor.com</a>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4.5 h-4.5 text-blue-400 shrink-0" />
                  <span>Belleville, Illinois and surrounding Metro East</span>
                </div>
              </div>
            </div>

            {/* Emergency alert banner */}
            <div className="p-5 bg-gradient-to-r from-red-950/20 via-slate-950 to-red-950/20 border border-red-900/40 rounded-2xl space-y-2.5">
              <div className="flex items-center space-x-2 text-red-400 font-bold font-sans text-xs uppercase tracking-wider">
                <AlertTriangle className="w-4.5 h-4.5 text-red-400 animate-pulse shrink-0" />
                <span>Storm / Shattered glass repairs</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                Aged timber frame balances decayed? Cracked picture glass sashes? Call office dispatchers on standby at **618-310-5195** for emergency weatherproofing wraps.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
