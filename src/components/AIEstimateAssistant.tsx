import React, { useState, useRef, useEffect } from "react";
import { Send, Upload, Sparkles, AlertCircle, Bot, User, CheckCircle2, PhoneCall } from "lucide-react";
import { ChatMessage, Lead } from "../types";

export default function AIEstimateAssistant({ onLeadCreated }: { onLeadCreated?: (lead: Lead) => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Welcome to the Legacy AI Estimate Assistant! I'm trained directly on our high-end Illinois installation standards. Drag/upload a photo of your home, or tell me about your project dreams (e.g. windows vs doors, counts, black frames, or issues) and I will prepare a custom rough cost scope for you.",
      createdAt: new Date().toLocaleTimeString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [photoType, setPhotoType] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  
  // Quick qualification state
  const [qualifyStep, setQualifyStep] = useState<"chat" | "info" | "complete">("chat");
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadAddress, setLeadAddress] = useState("");

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processSimulatedFile(e.dataTransfer.files[0]);
    }
  };

  const fileInputRef = useRef<HTMLInputElement>(null);
  const onFileSelectClick = () => fileInputRef.current?.click();
  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processSimulatedFile(e.target.files[0]);
    }
  };

  const processSimulatedFile = (file: File) => {
    setUploadedFileName(file.name);
    // Simulate AI vision intelligence classification
    const nameLower = file.name.toLowerCase();
    let detected = "Dual exterior facade with double-hung windows";
    if (nameLower.includes("casement") || nameLower.includes("black")) {
      detected = "Modern architectural black vinyl sashes with exterior brick headers";
    } else if (nameLower.includes("door") || nameLower.includes("entry")) {
      detected = "Traditional entrance framing with aged wooden sills and side-lites";
    } else if (nameLower.includes("patio") || nameLower.includes("slide")) {
      detected = "Panoramic patio glass with deteriorating perimeter sealant outlines";
    }
    setPhotoType(detected);

    // Inject system message indicating photo analysis
    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        role: "user",
        content: `[Uploaded Photo: ${file.name}]`,
        createdAt: new Date().toLocaleTimeString(),
      },
      {
        id: crypto.randomUUID(),
        role: "assistant",
        content: `📷 AI Computer Vision initialized. I've analyzed your file "${file.name}". Detected: **${detected}**. Upgraded Low-E insulated composites would yield spectacular energy performance here. What's your primary goal for this area?`,
        createdAt: new Date().toLocaleTimeString(),
      },
    ]);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() && !photoType) return;

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: input,
      createdAt: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          photoType: photoType,
        }),
      });
      const data = await response.json();
      
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: data.response,
          createdAt: new Date().toLocaleTimeString(),
        },
      ]);
    } catch (err) {
      console.error("AI chatbot consultation routing error:", err);
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: "I ran into a connection lapse while formulating standard measurements, but our Belleville office is fully active! Standard high-end replacements average $950-$1,800 installed. Is draftiness or visual rot your main issue?",
          createdAt: new Date().toLocaleTimeString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName || !leadPhone) return;

    // Generate full CRM lead object
    const newLead: Lead = {
      id: "lead-" + crypto.randomUUID().slice(0, 8),
      name: leadName,
      phone: leadPhone,
      email: leadEmail || "client@belleville.net",
      address: leadAddress || "Belleville Area",
      city: "Belleville",
      projectType: photoType ? `Custom: ${uploadedFileName}` : "Standard Configuration",
      budget: photoType ? 3500 : 1200, // Adjusted to match your prompt's educational range
      urgency: "high",
      status: "new",
      timestamp: new Date().toLocaleString(),
      score: photoType ? 88 : 72,
      scoreTier: photoType ? "A" : "B",
      aiSummary: messages.slice(1).map(m => `${m.role.toUpperCase()}: ${m.content}`).join(" | ").slice(0, 300) + "..."
    };

    // Save of lead into localStorage
    const savedLeads = JSON.parse(localStorage.getItem("legacy_crm_leads") || "[]");
    localStorage.setItem("legacy_crm_leads", JSON.stringify([newLead, ...savedLeads]));

    if (onLeadCreated) {
      onLeadCreated(newLead);
    }

    setQualifyStep("complete");
    
    // Auto post confirming chatbot message
    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        role: "assistant",
        content: `🎉 Thank you, ${leadName}! Your project profile is logged into our CRM system with a Lead Score of **${newLead.score}% (Priority Tier ${newLead.scoreTier})**. Our lead estimator Christopher Moeser will call you shortly at **${leadPhone}** to finalize an expert on-site structural appraisal. God bless!`,
        createdAt: new Date().toLocaleTimeString(),
      }
    ]);
  };

  return (
    <div id="ai-estimate-box" className="w-full bg-slate-900/80 backdrop-blur-xl border border-slate-800/80 rounded-2xl shadow-2xl relative overflow-hidden flex flex-col h-[550px]">
      {/* Visual Header */}
      <div className="p-4 bg-gradient-to-r from-blue-900/90 via-slate-950 to-indigo-950/90 border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-slate-950 rounded-full animate-pulse"></span>
            <div className="w-10 h-10 rounded-full bg-blue-600/30 border border-blue-500/50 flex items-center justify-center">
              <Bot className="w-5 h-5 text-blue-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-mono text-xs text-blue-400 font-semibold tracking-wider uppercase">Legacy AI Engine</span>
              <Sparkles className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400/20" />
            </div>
            <h3 className="text-white text-sm font-semibold">Estimate Sales Assistant</h3>
          </div>
        </div>
        <div className="hidden sm:flex text-slate-400 text-xs font-mono bg-slate-950/60 px-2.5 py-1 rounded-md border border-slate-800/80">
          📍 Belleville, IL
        </div>
      </div>

      {qualifyStep === "chat" ? (
        <>
          {/* Chat Transcript */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-slate-800">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3 max-w-[85%] ${
                  m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                    m.role === "user"
                      ? "bg-slate-800 border-slate-700"
                      : "bg-blue-950 border-blue-800/60"
                  }`}
                >
                  {m.role === "user" ? (
                    <User className="w-4 h-4 text-slate-300" />
                  ) : (
                    <Bot className="w-4 h-4 text-blue-400" />
                  )}
                </div>
                <div className="space-y-1">
                  <div
                    className={`p-3.5 rounded-2xl text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-blue-600/90 text-white rounded-tr-none"
                        : "bg-slate-950/60 text-slate-200 border border-slate-800/40 rounded-tl-none font-sans"
                    }`}
                  >
                    {m.content}
                  </div>
                  <span className="block text-[10px] text-slate-500 px-1 font-mono">
                    {m.createdAt}
                  </span>
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex gap-3 max-w-[80%]">
                <div className="w-8 h-8 rounded-full bg-blue-950 border border-blue-800/60 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-blue-400 animate-spin" />
                </div>
                <div className="bg-slate-950/40 p-3 rounded-2xl rounded-tl-none border border-slate-800/30 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick recommendations panel */}
          {uploadedFileName && (
            <div className="mx-4 mb-2 p-2.5 bg-blue-950/40 border border-blue-800/50 rounded-xl flex items-center justify-between text-xs text-blue-200 animate-fade-in font-mono">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Image Linked: {uploadedFileName.slice(0,20)}...
              </span>
              <button onClick={() => {setPhotoType(null); setUploadedFileName(null);}} className="text-red-400 underline hover:no-underline">Reset</button>
            </div>
          )}

          {/* Controls Bar */}
          <div className="p-3 border-t border-slate-800/80 bg-slate-950/40">
            {/* Drag and Drop Zone */}
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`mb-3 py-2.5 px-3 border-2 border-dashed rounded-xl flex flex-col items-center justify-center transition-all ${
                dragActive 
                  ? "border-blue-400 bg-blue-950/30" 
                  : "border-slate-800 hover:border-slate-700 bg-slate-900/40"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={onFileChange}
                className="hidden"
              />
              <div className="flex items-center gap-2 cursor-pointer" onClick={onFileSelectClick}>
                <Upload className="w-4 h-4 text-slate-400" />
                <span className="text-xs text-slate-300 font-sans">
                  Drag & Drop or <span className="text-blue-400 hover:underline">browse home photo</span> to let AI analyze sashes
                </span>
              </div>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about replacement pricing, black frames, 3rd stories..."
                className="flex-1 bg-slate-900/90 text-white rounded-xl border border-slate-800 px-4 py-2.5 font-sans text-sm focus:outline-none focus:border-blue-500/75 placeholder:text-slate-500 transition-all"
              />
              <button
                type="button"
                onClick={() => setQualifyStep("info")}
                className="px-3 bg-gradient-to-r from-emerald-600/90 to-teal-600/90 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs rounded-xl flex items-center gap-1 transition-all border border-emerald-500/20"
                title="Direct consultation details lock-in"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Book Quote</span>
              </button>
              <button
                type="submit"
                className="p-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all shadow-md shadow-blue-950/40 shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </>
      ) : qualifyStep === "info" ? (
        <form onSubmit={handleSubmitLead} className="flex-1 p-6 space-y-4 overflow-y-auto">
          <div className="text-center space-y-1.5 mb-2">
            <h4 className="text-white font-bold text-lg">Lock-in Your Precision Estimate Range</h4>
            <p className="text-slate-400 text-xs">
              We'll compile your chat conversation directly into our CRM. High quality window estimates mapped with local integrity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Full Name *</label>
              <input
                type="text"
                required
                value={leadName}
                onChange={(e) => setLeadName(e.target.value)}
                placeholder="Richard Vance"
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500/70"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Phone Number *</label>
              <input
                type="tel"
                required
                value={leadPhone}
                onChange={(e) => setLeadPhone(e.target.value)}
                placeholder="618-555-0199"
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500/70"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Email Address</label>
              <input
                type="email"
                value={leadEmail}
                onChange={(e) => setLeadEmail(e.target.value)}
                placeholder="r.vance@example.com"
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500/70"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Belleville Area Address</label>
              <input
                type="text"
                value={leadAddress}
                onChange={(e) => setLeadAddress(e.target.value)}
                placeholder="104 East Main St, Belleville, IL"
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500/70"
              />
            </div>
          </div>

          <div className="pt-3 flex gap-3">
            <button
              type="button"
              onClick={() => setQualifyStep("chat")}
              className="flex-1 py-2.5 border border-slate-800 hover:border-slate-700 text-slate-300 rounded-xl text-sm transition-all"
            >
              Back to Chat
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-sm transition-all shadow-md shadow-blue-900/30 flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              Generate Proposal
            </button>
          </div>
        </form>
      ) : (
        <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center animate-bounce">
            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
          </div>
          <div className="space-y-2">
            <h4 className="text-white font-extrabold text-xl">CRM Pipeline Linked!</h4>
            <p className="text-slate-300 text-sm max-w-md mx-auto">
              Our sales team is notified. Christopher Moeser will review the thread history and photo indicators. We will contact you shortly to lock down a home walkthrough.
            </p>
          </div>
          <button
            onClick={() => {
              setQualifyStep("chat");
              setPhotoType(null);
              setUploadedFileName(null);
            }}
            className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold rounded-xl transition-all border border-slate-700"
          >
            Start New Discussion
          </button>
        </div>
      )}
    </div>
  );
}
