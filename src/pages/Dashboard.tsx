import React, { useState, useEffect } from "react";
import { Sparkles, Users, Calendar, DollarSign, MessageSquare, Bot, FileText, CheckCircle, Smartphone, AlertCircle, Copy, HelpCircle, Laptop } from "lucide-react";
import { Lead } from "../types";

export default function Dashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [activeTab, setActiveTab] = useState<"leads" | "ai" | "schedule" | "staff">("leads");

  // AI Review Generator states
  const [inputProj, setInputProj] = useState("Triple Pane Black Casements Upgrades");
  const [inputName, setInputName] = useState("Vance Brothers Residence");
  const [inputChallenge, setInputChallenge] = useState("Hoisting 500lb picture frame, laying out triple-layer tarps to shield white sills");
  
  const [aiLoading, setAiLoading] = useState(false);
  const [socialPost, setSocialPost] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [followUpMessage, setFollowUpMessage] = useState("");
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Default mock leads if local storage is blank
  const defaultLeads: Lead[] = [
    {
      id: "9211",
      name: "Pastor Thomas Mercer",
      phone: "618-555-0122",
      email: "t.mercer@shilohchurch.org",
      address: "109 parsonage lane, Shiloh, IL",
      city: "Shiloh",
      projectType: "Historic Double-Hung configuration sashes",
      budget: 14500,
      urgency: "high",
      status: "scheduled",
      timestamp: "May 29, 2026",
      score: 95,
      scoreTier: "A",
      aiSummary: "Historic wooden structure. Homeowner is very concerned about matching the original parsonage brick siding. Needs 12 sashes."
    },
    {
      id: "4410",
      name: "Matthew K.",
      phone: "618-555-0144",
      email: "matthew.k@edwardsville.net",
      address: "402 Forest Ridge St",
      city: "Edwardsville",
      projectType: "Casement Replacements",
      budget: 9500,
      urgency: "medium",
      status: "new",
      timestamp: "May 28, 2026",
      score: 78,
      scoreTier: "B",
      aiSummary: "User interested in co-extruded slim black vinyl frames inside white wood sills."
    },
    {
      id: "7705",
      name: "Richard & Deborah Vance",
      phone: "618-555-0195",
      email: "r.vance@belleville.net",
      address: "104 North Oak St, Belleville, IL",
      city: "Belleville",
      projectType: "Massive Custom 500lb Glass",
      budget: 18500,
      urgency: "emergency",
      status: "sold",
      timestamp: "May 26, 2026",
      score: 98,
      scoreTier: "A",
      aiSummary: "Monster project. Requires heavy steel dual load-bearing lintels to shield structural brick layers. Spotless execution required."
    }
  ];

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const res = await fetch("/api/leads");
        const serverLeads = await res.json();
        // If server is empty, use defaults for visual beauty, otherwise show real leads
        setLeads(serverLeads.length > 0 ? serverLeads : defaultLeads);
      } catch (err) {
        console.error("Failed to sync with CRM pipeline:", err);
        const saved = JSON.parse(localStorage.getItem("legacy_crm_leads") || "[]");
        setLeads(saved.length > 0 ? saved : defaultLeads);
      }
    };
    fetchLeads();
  }, []);

  const handleCreateAIReviewText = async (e: React.FormEvent) => {
    e.preventDefault();
    setAiLoading(true);

    try {
      const res = await fetch("/api/ai/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectType: inputProj,
          clientName: inputName,
          challenge: inputChallenge,
        }),
      });
      const data = await res.json();
      setSocialPost(data.socialPost);
      setSeoDescription(data.seoDescription);
      setFollowUpMessage(data.followUpMessage);
    } catch (err) {
      console.error("AI review generator error:", err);
      // fallback mock values
    } finally {
      setAiLoading(false);
    }
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 1500);
  };

  // Staff checklist
  const employees = [
    { name: "Christopher Moeser", role: "Owner & Lead Installer", status: "Active (HQ Belleville)" },
    { name: "Sgt. Caleb Vance", role: "Junior Carpentry Specialist", status: "Active (O'Fallon sills)" },
    { name: "Deacon Isaiah Mercer", role: "Site Preparer & Floor protector", status: "Standby (Swansea)" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-white space-y-12 animate-fade-in">
      {/* 1. Dashboard Heading */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pb-6 border-b border-slate-805/85 text-left">
        <div className="space-y-1">
          <div className="flex items-center space-x-1.5 text-blue-450 font-mono text-xs font-bold uppercase tracking-wider">
            <Laptop className="w-5 h-5 text-blue-400" />
            <span>Legacy Management Console v4.2</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Contractor SaaS Pipeline</h1>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-xs text-slate-450 font-mono">ST. CLAIR PIPELINE STATUS:</span>
          <span className="text-xs text-white bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-bold font-mono">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
            LIVE LINK ACTIVE
          </span>
        </div>
      </div>

      {/* 2. Metrics Block */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-left">
        <div className="p-5 bg-slate-955 border border-slate-850/80 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-mono tracking-widest uppercase">Registered Pipeline Leads</span>
            <Users className="w-4 h-4 text-blue-400" />
          </div>
          <h3 className="text-2xl font-extrabold text-white font-mono">{leads.length} Active</h3>
          <span className="text-[10px] text-slate-500 font-mono">Source checks compiled</span>
        </div>

        <div className="p-5 bg-slate-955 border border-slate-850/80 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-mono tracking-widest uppercase">Prequallified Tier A</span>
            <Sparkles className="w-4 h-4 text-emerald-400" />
          </div>
          <h3 className="text-2xl font-extrabold text-white font-mono">
            {leads.filter(l => l.scoreTier === "A").length} Leads
          </h3>
          <span className="text-[10px] text-emerald-400 font-mono">Over 85% intent rate</span>
        </div>

        <div className="p-5 bg-slate-955 border border-slate-850/80 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-mono tracking-widest uppercase">Estimated Volume</span>
            <DollarSign className="w-4 h-4 text-blue-400" />
          </div>
          <h3 className="text-2xl font-extrabold text-white font-mono">
            ${leads.reduce((sum, l) => sum + (l.budget || 0), 0).toLocaleString()}
          </h3>
          <span className="text-[10px] text-slate-500 font-mono">Pipeline estimate totals</span>
        </div>

        <div className="p-5 bg-slate-955 border border-slate-850/80 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-mono tracking-widest uppercase">Crew Availability</span>
            <CheckCircle className="w-4 h-4 text-blue-400" />
          </div>
          <h3 className="text-2xl font-extrabold text-white font-mono">HQ Active</h3>
          <span className="text-[10px] text-slate-500 font-mono">St. Clair crew ready</span>
        </div>
      </div>

      {/* 3. Tab Buttons Navigation */}
      <div className="flex border-b border-slate-850 gap-4">
        <button
          onClick={() => setActiveTab("leads")}
          className={`pb-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
            activeTab === "leads" ? "border-blue-500 text-white" : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          Leads & CRM sills
        </button>
        <button
          onClick={() => {
            setActiveTab("ai");
            // Auto draft initial to show full system beauty immediately
            if (!socialPost) {
              const fakeEvent = { preventDefault: () => {} } as React.FormEvent;
              handleCreateAIReviewText(fakeEvent);
            }
          }}
          className={`pb-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all flex items-center gap-1.5 ${
            activeTab === "ai" ? "border-blue-500 text-white" : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <Bot className="w-4 h-4 text-blue-400" />
          <span>AI Review Marketer Tool</span>
        </button>
        <button
          onClick={() => setActiveTab("staff")}
          className={`pb-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
            activeTab === "staff" ? "border-blue-500 text-white" : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          Installer Staff & Helpers
        </button>
      </div>

      {/* 4. Active tab panel view */}
      <div className="text-left mt-6">
        
        {/* LEADS & CRM VIEW TAB */}
        {activeTab === "leads" && (
          <div className="space-y-6">
            <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-1">
              <span className="text-xs font-bold text-white block">CRM Core Pipeline logs</span>
              <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                These records are saved directly in local sills browser storage, simulated to represent full real-time CRM server integrations.
              </p>
            </div>

            <div className="overflow-x-auto border border-slate-850/80 rounded-2xl bg-slate-955 shadow-md">
              <table className="w-full text-xs font-mono text-slate-300">
                <thead>
                  <tr className="bg-slate-950/80 border-b border-slate-850 text-slate-400 uppercase tracking-widest text-[9px]">
                    <th className="py-3.5 px-4 text-left">Lead Info</th>
                    <th className="py-3.5 px-4 text-left">Contact info</th>
                    <th className="py-3.5 px-4 text-left">Project Range</th>
                    <th className="py-3.5 px-4 text-center">AI Qualification Score</th>
                    <th className="py-3.5 px-4 text-right">Budget</th>
                    <th className="py-3.5 px-4 text-center">Pipeline Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-slate-900/40 transition-colors">
                      <td className="py-4 px-4 font-sans">
                        <span className="text-white font-bold block">{lead.name}</span>
                        <span className="text-[10px] text-slate-500 font-mono uppercase">ID: {lead.id} | {lead.city}</span>
                      </td>
                      <td className="py-4 px-4 font-mono">
                        <span className="text-white block">{lead.phone}</span>
                        <span className="text-[10px] text-slate-450 block">{lead.email}</span>
                      </td>
                      <td className="py-4 px-4 font-sans">
                        <span className="text-white font-medium block">{lead.projectType}</span>
                        <span className="text-[10px] text-slate-500 font-mono">Urgency: {lead.urgency.toUpperCase()}</span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <div className="inline-flex items-center space-x-1 bg-slate-950 border border-slate-850 px-2 py-1 rounded">
                          <span className={`${lead.score && lead.score > 85 ? "text-emerald-400" : "text-yellow-405"} font-bold`}>
                            {lead.score || 70}%
                          </span>
                          <span className="text-slate-450">/ Tier {lead.scoreTier || "B"}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right font-bold text-white">
                        ${lead.budget ? lead.budget.toLocaleString() : "950"}
                      </td>
                      <td className="py-4 px-4 text-center font-sans">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          lead.status === "sold" 
                            ? "bg-emerald-950 border border-emerald-900 text-emerald-300"
                            : lead.status === "scheduled"
                            ? "bg-blue-950 border border-blue-900 text-blue-300"
                            : "bg-slate-900 border border-slate-800 text-slate-450"
                        }`}>
                          {lead.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* AI REVIEW GENERATOR & MARKETER TAB */}
        {activeTab === "ai" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Input form parameters side */}
            <form onSubmit={handleCreateAIReviewText} className="md:col-span-5 bg-slate-955 p-6 rounded-2xl border border-slate-850/80 space-y-4">
              <div className="space-y-1 pb-2 border-b border-slate-900">
                <span className="text-blue-400 font-mono text-[9px] tracking-widest font-extrabold uppercase">Legacy Marketer Core</span>
                <h4 className="text-white text-sm font-bold">Review Generator parameters</h4>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-400 uppercase block">Selected Project Type</label>
                <input
                  type="text"
                  value={inputProj}
                  onChange={(e) => setInputProj(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500/60"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-400 uppercase block">Client House Name</label>
                <input
                  type="text"
                  value={inputName}
                  onChange={(e) => setInputName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500/60"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-400 uppercase block">Difficulties / Key highlights</label>
                <textarea
                  value={inputChallenge}
                  onChange={(e) => setInputChallenge(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500/60"
                />
              </div>

              <button
                type="submit"
                disabled={aiLoading}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-505 disabled:bg-blue-800 text-white font-bold rounded-xl text-xs uppercase font-mono tracking-wider transition-all shadow"
              >
                {aiLoading ? "AI Calculating indexes..." : "Generate Portfolios Outlines"}
              </button>
            </form>

            {/* Generated results details pane */}
            <div className="md:col-span-7 space-y-5">
              {/* Facebook project story */}
              <div className="p-5 bg-slate-950 border border-slate-850 rounded-2xl space-y-3 relative">
                <div className="flex justify-between items-center bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-850">
                  <span className="text-blue-400 font-mono text-[9px] tracking-wider uppercase font-bold flex items-center gap-1">
                    <Smartphone className="w-3.5 h-3.5 text-blue-400" />
                    1. Facebook Project Story Draft
                  </span>
                  <button 
                    onClick={() => handleCopy(socialPost, "social")}
                    className="text-[10px] font-mono text-slate-450 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3 text-slate-450" />
                    <span>{copiedText === "social" ? "Copied!" : "Copy"}</span>
                  </button>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-sans whitespace-pre-wrap bg-slate-955 p-3 rounded-xl border border-slate-900">
                  {socialPost || "Story calculation outlines appear here..."}
                </p>
              </div>

              {/* Local SEO portfoli description */}
              <div className="p-5 bg-slate-950 border border-slate-850 rounded-2xl space-y-3">
                <div className="flex justify-between items-center bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-850">
                  <span className="text-blue-400 font-mono text-[9px] tracking-wider uppercase font-bold flex items-center gap-1">
                    <Laptop className="w-3.5 h-3.5 text-blue-400" />
                    2. Keyword-Optimized SEO Description
                  </span>
                  <button 
                    onClick={() => handleCopy(seoDescription, "seo")}
                    className="text-[10px] font-mono text-slate-450 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3 text-slate-450" />
                    <span>{copiedText === "seo" ? "Copied!" : "Copy"}</span>
                  </button>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-sans whitespace-pre-wrap bg-slate-955 p-3 rounded-xl border border-slate-900">
                  {seoDescription || "SEO outlines appear here..."}
                </p>
              </div>

              {/* Followup text template */}
              <div className="p-5 bg-slate-950 border border-slate-850 rounded-2xl space-y-3">
                <div className="flex justify-between items-center bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-850">
                  <span className="text-blue-400 font-mono text-[9px] tracking-wider uppercase font-bold flex items-center gap-1 font-sans">
                    ✉ 3. Customer Review Outreach Email
                  </span>
                  <button 
                    onClick={() => handleCopy(followUpMessage, "email")}
                    className="text-[10px] font-mono text-slate-450 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3 text-slate-450" />
                    <span>{copiedText === "email" ? "Copied!" : "Copy"}</span>
                  </button>
                </div>
                <p className="text-xs text-slate-305 leading-relaxed font-sans whitespace-pre-wrap bg-slate-955 p-3 rounded-xl border border-slate-900">
                  {followUpMessage || "Email outlines appear here..."}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STAFF LISTS VIEW TAB */}
        {activeTab === "staff" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {employees.map((emp, i) => (
              <div key={i} className="p-5 bg-slate-955 border border-slate-850 rounded-2xl space-y-3">
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <h4 className="text-white text-md font-bold font-sans block">{emp.name}</h4>
                  <span className="text-[9px] font-mono bg-blue-950 border border-blue-900 text-blue-300 px-2 py-0.5 rounded">
                    {emp.status}
                  </span>
                </div>
                <span className="text-xs text-slate-400 font-mono block uppercase tracking-wider">{emp.role}</span>
                <p className="text-[11px] text-slate-455 font-sans leading-relaxed">
                  Certified, fully insured installer helper crew. Adheres directly to our strict 'boots coverings sills protection' system on residential timber and vinyl projects.
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
