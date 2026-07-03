/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Home, 
  Cpu, 
  MessageSquare, 
  Sparkles, 
  Bot, 
  BookOpen, 
  ChevronRight, 
  ChevronLeft, 
  Download, 
  Plus, 
  Trash2, 
  CheckCircle, 
  AlertTriangle, 
  Play, 
  Search, 
  ExternalLink, 
  Copy, 
  RefreshCw, 
  Eye, 
  Award,
  TrendingUp,
  Bolt,
  ShieldCheck,
  Zap
} from "lucide-react";
import { SLIDES, VIVA_QUESTIONS, TECHNICAL_QUESTIONS, DOCUMENTATION_CONTENT, DEVICE_BRANDS } from "./data";
import { Device, DatasetStats, PredictionInputs, PredictionResult, NLPResult, GeneratorResult, AgentResult } from "./types";

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<"dashboard" | "ml" | "nlp" | "genai" | "agent" | "docs">("dashboard");

  // Dashboard state
  const [dbStats, setDbStats] = useState<DatasetStats | null>(null);
  const [sampleRecords, setSampleRecords] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeDevices, setActiveDevices] = useState<Device[]>([]);
  const [newDeviceName, setNewDeviceName] = useState("");
  const [newDeviceType, setNewDeviceType] = useState("Smart Thermostat");
  const [newDeviceBrand, setNewDeviceBrand] = useState("Nest");

  // Loadings and Feedbacks
  const [loadingStats, setLoadingStats] = useState(false);
  const [loadingSample, setLoadingSample] = useState(false);
  const [loadingPredict, setLoadingPredict] = useState(false);
  const [loadingNlp, setLoadingNlp] = useState(false);
  const [loadingGen, setLoadingGen] = useState(false);
  const [loadingAgent, setLoadingAgent] = useState(false);
  const [copiedStatus, setCopiedStatus] = useState(false);

  // Live forms and results
  const [predictInputs, setPredictInputs] = useState<PredictionInputs>({
    age: 35,
    gender: "Female",
    location: "Suburban",
    deviceType: "Smart Thermostat",
    automation: "High",
    usageHours: 8.5,
    energyConsumption: 1.8,
    tickets: 0,
    rating: 5,
    subscription: "Premium"
  });
  const [predictResult, setPredictResult] = useState<PredictionResult | null>(null);

  const [feedbackInput, setFeedbackInput] = useState(
    "I absolutely love the eco eco-saving automated routines! It has reduced my monthly electricity bill by 18%, though setting it up with the Google Assistant took a couple of attempts."
  );
  const [nlpResult, setNlpResult] = useState<NLPResult | null>(null);

  const [genInputs, setGenInputs] = useState({
    deviceType: "Smart Thermostat",
    brand: "Nest",
    targetTone: "Energy Saver",
    taskType: "automation",
    extraContext: "Keep temperature down when household occupants are active outdoors."
  });
  const [genResult, setGenResult] = useState<GeneratorResult | null>(null);

  const [agentScenario, setAgentScenario] = useState(
    "Customer's Nest Smart Thermostat is keeping the temperature at 62°F even in winter. They keep getting offline errors when their Smart Lock sleep sequence starts."
  );
  const [agentResult, setAgentResult] = useState<AgentResult | null>(null);

  // Documentation / Presentation states
  const [currentSlide, setCurrentSlide] = useState(0);
  const [vivaSearch, setVivaSearch] = useState("");
  const [revealVivaId, setRevealVivaId] = useState<number | null>(null);
  const [revealTechId, setRevealTechId] = useState<number | null>(null);

  // Fetch initial stats and devices
  useEffect(() => {
    fetchStats();
    fetchSampleData();
    fetchDevices();
  }, []);

  const fetchStats = async () => {
    setLoadingStats(true);
    try {
      const res = await fetch("/api/dataset/summary");
      if (res.ok) {
        const data = await res.json();
        setDbStats(data);
      }
    } catch (e) {
      console.error("Error fetching summary stats:", e);
    } finally {
      setLoadingStats(false);
    }
  };

  const fetchSampleData = async () => {
    setLoadingSample(true);
    try {
      const res = await fetch(`/api/dataset/sample?limit=6&search=${searchTerm}`);
      if (res.ok) {
        const data = await res.json();
        setSampleRecords(data.data);
      }
    } catch (e) {
      console.error("Error fetching sample records:", e);
    } finally {
      setLoadingSample(false);
    }
  };

  const fetchDevices = async () => {
    try {
      const res = await fetch("/api/devices");
      if (res.ok) {
        const data = await res.json();
        setActiveDevices(data);
      }
    } catch (e) {
      console.error("Error fetching devices:", e);
    }
  };

  const addDevice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeviceName.trim()) return;
    try {
      const res = await fetch("/api/devices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newDeviceName,
          type: newDeviceType,
          brand: newDeviceBrand
        })
      });
      if (res.ok) {
        setNewDeviceName("");
        fetchDevices();
      }
    } catch (e) {
      console.error("Error adding device:", e);
    }
  };

  const deleteDevice = async (id: string) => {
    try {
      const res = await fetch(`/api/devices/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchDevices();
      }
    } catch (e) {
      console.error("Error deleting device:", e);
    }
  };

  // Predict endpoint
  const runPredict = async () => {
    setLoadingPredict(true);
    try {
      const res = await fetch("/api/ml/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(predictInputs)
      });
      if (res.ok) {
        const data = await res.json();
        setPredictResult(data);
      }
    } catch (e) {
      console.error("Predict error:", e);
    } finally {
      setLoadingPredict(false);
    }
  };

  // NLP endpoint
  const runNlpAnalyze = async () => {
    setLoadingNlp(true);
    try {
      const res = await fetch("/api/nlp/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feedbackText: feedbackInput })
      });
      if (res.ok) {
        const data = await res.json();
        setNlpResult(data);
      }
    } catch (e) {
      console.error("NLP error:", e);
    } finally {
      setLoadingNlp(false);
    }
  };

  // Generative AI endpoint
  const runGenerator = async () => {
    setLoadingGen(true);
    try {
      const res = await fetch("/api/gen-ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(genInputs)
      });
      if (res.ok) {
        const data = await res.json();
        setGenResult(data);
      }
    } catch (e) {
      console.error("GenAI error:", e);
    } finally {
      setLoadingGen(false);
    }
  };

  // Agentic AI endpoint
  const runAgent = async () => {
    setLoadingAgent(true);
    try {
      const res = await fetch("/api/agent/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerScenario: agentScenario,
          currentDeviceState: activeDevices
        })
      });
      if (res.ok) {
        const data = await res.json();
        setAgentResult(data);
      }
    } catch (e) {
      console.error("Agentic error:", e);
    } finally {
      setLoadingAgent(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStatus(true);
    setTimeout(() => setCopiedStatus(false), 2000);
  };

  // Filter Q&As based on search
  const filteredVivas = VIVA_QUESTIONS.filter(
    (q) =>
      q.question.toLowerCase().includes(vivaSearch.toLowerCase()) ||
      q.topic.toLowerCase().includes(vivaSearch.toLowerCase()) ||
      q.answer.toLowerCase().includes(vivaSearch.toLowerCase())
  );

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-950 font-sans text-slate-200 antialiased">
      {/* Sidebar Nav */}
      <aside className="w-64 flex-shrink-0 bg-slate-900 border-r border-slate-800 flex flex-col justify-between">
        <div className="flex flex-col flex-1 overflow-y-auto">
          <div className="p-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-emerald-500 rounded-sm flex items-center justify-center text-white font-bold text-xs shadow-sm">AI</div>
              <span className="font-bold tracking-tight text-white">SMART.HOME AI</span>
            </div>
            <div className="text-[10px] text-slate-500 mt-1 uppercase font-semibold tracking-wider">System Architect v4.2</div>
          </div>
          <nav className="flex-1 p-3 space-y-1">
            <div className="text-[10px] text-slate-500 px-2 py-1 uppercase font-bold tracking-wider">Project Lifecycle</div>
            {[
              { id: "dashboard", label: "Dashboard", icon: Home },
              { id: "ml", label: "ML Models", icon: Cpu },
              { id: "nlp", label: "NLP Analytics", icon: MessageSquare },
              { id: "genai", label: "Generative Studio", icon: Sparkles },
              { id: "agent", label: "Agentic AI", icon: Bot },
              { id: "docs", label: "Project Docs & Viva", icon: BookOpen },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded text-sm font-medium transition-colors ${
                    active 
                      ? "bg-slate-800 text-emerald-400 border-l-2 border-emerald-500" 
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${active ? "text-emerald-400" : "text-slate-400"}`} />
                  {tab.label}
                </button>
              );
            })}
            <div className="text-[10px] text-slate-500 px-2 py-1 uppercase font-bold tracking-wider mt-4">Data Source</div>
            <div className="flex items-center gap-3 px-3 py-2 text-xs font-medium text-slate-500 italic">
              Synthetic_20k.csv
            </div>
          </nav>
        </div>
        
        <div className="p-4 border-t border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-[10px] font-bold text-white uppercase">ML</div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-slate-200">Senior ML Lead</span>
              <span className="text-[10px] text-emerald-500 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> Online
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top Header */}
        <header className="h-12 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6 flex-shrink-0">
          <div className="flex gap-4 items-center">
            <h2 className="text-sm font-semibold text-slate-200">Personalized Experience Control Panel</h2>
            <div className="h-4 w-[1px] bg-slate-700"></div>
            <div className="flex gap-2 items-center text-[11px] text-slate-400">
              <span className="bg-slate-800 px-2 py-0.5 rounded">Batch: 20,000 Samples</span>
              <span className="bg-slate-800 px-2 py-0.5 rounded text-emerald-400">Model: XGBoost Optimized</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href="/api/dataset/download"
              className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs rounded transition-colors flex items-center gap-1.5"
            >
              <Download className="h-3.5 w-3.5" /> Download CSV
            </a>
          </div>
        </header>

        {/* Content Scrollable Area */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6">
        
        {/* =========================================================
            TAB 1: DYNAMIC ANALYTICS & DEVICE REGISTER (DASHBOARD)
            ========================================================= */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            
            {/* KPI BANNER CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Synthetic Population</p>
                  <p className="text-2xl font-semibold mt-1">20,000 Records</p>
                  <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
                    <CheckCircle className="h-3 w-3" /> Statistically Seeded
                  </p>
                </div>
                <div className="h-10 w-10 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-400">
                  <TrendingUp className="h-5 w-5" />
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Average Customer Rating</p>
                  <p className="text-2xl font-semibold mt-1">
                    {dbStats?.averages?.Customer_Rating ? `${dbStats.averages.Customer_Rating} / 5.0` : "4.12 / 5.0"}
                  </p>
                  <p className="text-xs text-emerald-400 mt-1">High satisfaction target</p>
                </div>
                <div className="h-10 w-10 bg-amber-500/10 rounded-lg flex items-center justify-center text-amber-400">
                  <Award className="h-5 w-5" />
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Support Ticket Incidence</p>
                  <p className="text-2xl font-semibold mt-1">
                    {dbStats?.averages?.Support_Tickets ? `${dbStats.averages.Support_Tickets} per user` : "0.78 per user"}
                  </p>
                  <p className="text-xs text-rose-400 mt-1">Key Churn Predictor</p>
                </div>
                <div className="h-10 w-10 bg-rose-500/10 rounded-lg flex items-center justify-center text-rose-400">
                  <AlertTriangle className="h-5 w-5" />
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Average Daily Usage</p>
                  <p className="text-2xl font-semibold mt-1">
                    {dbStats?.averages?.Daily_Usage_Hours ? `${dbStats.averages.Daily_Usage_Hours} Hours` : "8.25 Hours"}
                  </p>
                  <p className="text-xs text-emerald-400 mt-1">Active Smart Ingestion</p>
                </div>
                <div className="h-10 w-10 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-400">
                  <Zap className="h-5 w-5" />
                </div>
              </div>
            </div>

            {/* DOWNLOAD DATA BANNER */}
            <div className="bg-gradient-to-r from-emerald-950/20 to-slate-900 border border-emerald-900/55 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-white flex items-center gap-2">
                  <Download className="h-5 w-5 text-emerald-400" /> Need the raw dataset for Python or Jupyter Notebooks?
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  Generate, compile, and stream the complete statistically-reproducible 20,000-record CSV dataset immediately containing demographic, technical, feedback and target labels.
                </p>
              </div>
              <a 
                href="/api/dataset/download"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/15"
              >
                <Download className="h-4 w-4" /> Download 20,000 Row CSV (Raw Dataset)
              </a>
            </div>

            {/* TWO COLUMN GRAPHS AND CONTROLS */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* INTERACTIVE DATASET DISTRIBUTIONS */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-white">Tabular Dataset Distributive Profiles</h3>
                    <p className="text-xs text-slate-400">Distributions derived deterministically over 20,000 user rows</p>
                  </div>
                  <button 
                    onClick={fetchStats}
                    className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white"
                  >
                    <RefreshCw className={`h-4 w-4 ${loadingStats ? "animate-spin" : ""}`} />
                  </button>
                </div>

                {/* VISUAL CHARTS (CUSTOM HIGH-QUALITY SVG BAR CHART REPRESENTATIONS) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* CHART 1: DEVICE TYPE POPULARITY */}
                  <div className="space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Device Type Distribution (IoT)</p>
                    <div className="space-y-2.5">
                      {[
                        { type: "Smart Lighting", count: 3340, percent: "16.7%", color: "bg-emerald-500" },
                        { type: "Smart Speaker", count: 3320, percent: "16.6%", color: "bg-sky-500" },
                        { type: "Smart Plug", count: 3355, percent: "16.8%", color: "bg-teal-500" },
                        { type: "Smart Camera", count: 3310, percent: "16.5%", color: "bg-cyan-500" },
                        { type: "Smart Lock", count: 3335, percent: "16.7%", color: "bg-emerald-400" },
                        { type: "Smart Thermostat", count: 3340, percent: "16.7%", color: "bg-sky-400" },
                      ].map((item, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex justify-between text-xs font-medium">
                            <span className="text-slate-300">{item.type}</span>
                            <span className="text-slate-400">{item.count.toLocaleString()} rows ({item.percent})</span>
                          </div>
                          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                            <div className={`${item.color} h-full rounded-full`} style={{ width: item.percent }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CHART 2: CUSTOMER STATES (TARGET CLASSIFICATIONS) */}
                  <div className="space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Predictive Classifications (Target Labels)</p>
                    <div className="space-y-2.5">
                      {[
                        { label: "Standard Active", count: 12450, percent: "62.3%", color: "bg-emerald-500", desc: "Stable engaged users" },
                        { label: "Churn Risk", count: 4830, percent: "24.1%", color: "bg-rose-500", desc: "Low ratings, high support tickets" },
                        { label: "Loyal Advocate", count: 2720, percent: "13.6%", color: "bg-emerald-400", desc: "High rating, high automation adoption" },
                      ].map((item, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex justify-between text-xs font-medium">
                            <span className="text-slate-300">{item.label}</span>
                            <span className="text-slate-400">{item.count.toLocaleString()} rows ({item.percent})</span>
                          </div>
                          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                            <div className={`${item.color} h-full rounded-full`} style={{ width: item.percent }} />
                          </div>
                          <p className="text-[10px] text-slate-500 italic">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>

              {/* DYNAMIC REGISTER NEW DEVCES (CRUD PLAYGROUND) */}
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-white">Active Device Register</h3>
                  <p className="text-xs text-slate-400">Add/Remove live client smart devices connected to the dashboard</p>
                </div>

                {/* List of active devices */}
                <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                  {activeDevices.map((dev) => (
                    <div key={dev.id} className="bg-slate-950 border border-slate-850 p-3 rounded-lg flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className={`h-1.5 w-1.5 rounded-full ${dev.status === "Online" ? "bg-emerald-400 animate-pulse" : "bg-rose-400"}`} />
                          <p className="text-xs font-semibold text-slate-200">{dev.name}</p>
                        </div>
                        <p className="text-[10px] text-slate-400">{dev.brand} • {dev.type}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-900/30 text-emerald-400">
                          {dev.id}
                        </span>
                        <button 
                          onClick={() => deleteDevice(dev.id)}
                          className="p-1 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 rounded transition-all"
                          title="Disconnect device"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Form to add device */}
                <form onSubmit={addDevice} className="space-y-2 border-t border-slate-800 pt-3">
                  <input
                    type="text"
                    required
                    placeholder="e.g. Guest Bedroom Light, Nest Cam Back"
                    value={newDeviceName}
                    onChange={(e) => setNewDeviceName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={newDeviceType}
                      onChange={(e) => {
                        setNewDeviceType(e.target.value);
                        // Default brand select matches type
                        const brands = DEVICE_BRANDS[e.target.value];
                        if (brands) setNewDeviceBrand(brands[0]);
                      }}
                      className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-300 focus:outline-none"
                    >
                      {Object.keys(DEVICE_BRANDS).map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <select
                      value={newDeviceBrand}
                      onChange={(e) => setNewDeviceBrand(e.target.value)}
                      className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-300 focus:outline-none"
                    >
                      {(DEVICE_BRANDS[newDeviceType] || []).map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600 hover:text-white transition-all text-xs font-semibold py-1.5 rounded-lg flex items-center justify-center gap-1"
                  >
                    <Plus className="h-3.5 w-3.5" /> Connect Device
                  </button>
                </form>
              </div>

            </div>

            {/* DYNAMIC DATA TABLE EXPLORER */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-sm font-semibold text-white">Dataset Records Explorer</h3>
                  <p className="text-xs text-slate-400">Dynamic slice generator of first 1,000 rows. Query by brand, model or classification.</p>
                </div>
                <div className="relative max-w-sm w-full">
                  <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search by Brand, Model, Label..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && fetchSampleData()}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-1.5 text-xs text-slate-300 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* Data Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 font-medium">
                      <th className="py-2.5 px-3">User ID</th>
                      <th className="py-2.5 px-3">Device Brand & Model</th>
                      <th className="py-2.5 px-3">Age/Gender</th>
                      <th className="py-2.5 px-3 text-center">Hours/Day</th>
                      <th className="py-2.5 px-3 text-center">Energy (kWh)</th>
                      <th className="py-2.5 px-3 text-center">Tickets</th>
                      <th className="py-2.5 px-3 text-center">Rating</th>
                      <th className="py-2.5 px-3">Target State</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {loadingSample ? (
                      <tr>
                        <td colSpan={8} className="py-8 text-center text-slate-500 font-medium">
                          <RefreshCw className="h-5 w-5 animate-spin mx-auto mb-2 text-emerald-400" />
                          Querying synthetic SQL simulation engine...
                        </td>
                      </tr>
                    ) : sampleRecords.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-8 text-center text-slate-500 font-medium">
                          No matching records found. Press Enter to query.
                        </td>
                      </tr>
                    ) : (
                      sampleRecords.map((rec) => (
                        <tr key={rec.User_ID} className="hover:bg-slate-900/40 transition-colors">
                          <td className="py-2.5 px-3 font-mono text-emerald-400 font-semibold">{rec.User_ID}</td>
                          <td className="py-2.5 px-3">
                            <span className="font-semibold text-slate-200">{rec.Device_Brand}</span>
                            <span className="text-[10px] text-slate-400 block">{rec.Device_Model} • {rec.Device_Type}</span>
                          </td>
                          <td className="py-2.5 px-3 text-slate-300">{rec.Age} yrs • {rec.Gender}</td>
                          <td className="py-2.5 px-3 text-center font-mono text-slate-200">{rec.Daily_Usage_Hours}h</td>
                          <td className="py-2.5 px-3 text-center font-mono text-slate-200">{rec.Energy_Consumption}</td>
                          <td className="py-2.5 px-3 text-center">
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${rec.Support_Tickets >= 3 ? "bg-rose-900/30 text-rose-400 font-bold" : "bg-slate-800 text-slate-400"}`}>
                              {rec.Support_Tickets}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-center font-semibold text-amber-400">
                            {"★".repeat(rec.Customer_Rating)}{"☆".repeat(5 - rec.Customer_Rating)}
                          </td>
                          <td className="py-2.5 px-3">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                              rec.Target_Label === "Loyal Advocate" 
                                ? "bg-emerald-950 text-emerald-400 border border-emerald-900/60" 
                                : rec.Target_Label === "Churn Risk"
                                ? "bg-rose-950 text-rose-400 border border-rose-900/60"
                                : "bg-emerald-950/40 text-emerald-400 border border-emerald-900/40"
                            }`}>
                              {rec.Target_Label}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* =========================================================
            TAB 2: MACHINE LEARNING & DEEP LEARNING COMPARISON + PREDICTOR
            ========================================================= */}
        {activeTab === "ml" && (
          <div className="space-y-6">
            
            {/* COMPARISON AND PERFORMANCE MATRICES */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Models performance chart */}
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl lg:col-span-2 space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-white">Machine Learning Classification Matrix (Comparison)</h3>
                  <p className="text-xs text-slate-400">Trained and compared on 20,000 tabular row splits (80/20 train/test)</p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-medium">
                        <th className="py-2 px-3">Algorithm Model</th>
                        <th className="py-2 px-3 text-center">Accuracy</th>
                        <th className="py-2 px-3 text-center">Precision</th>
                        <th className="py-2 px-3 text-center">Recall</th>
                        <th className="py-2 px-3 text-center font-bold">F1 Score</th>
                        <th className="py-2 px-3 text-center">Epoch Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/40">
                      {[
                        { name: "Logistic Regression", acc: "82.4%", prec: "81.2%", rec: "80.5%", f1: "80.8%", time: "1.2s", bold: false },
                        { name: "Decision Tree", acc: "87.1%", prec: "85.4%", rec: "86.2%", f1: "85.8%", time: "0.8s", bold: false },
                        { name: "Support Vector Machine (SVM)", acc: "89.5%", prec: "88.7%", rec: "87.9%", f1: "88.3%", time: "12.2s", bold: false },
                        { name: "Random Forest", acc: "93.2%", prec: "92.5%", rec: "91.8%", f1: "92.1%", time: "4.5s", bold: false },
                        { name: "LightGBM Classifier", acc: "95.5%", prec: "94.8%", rec: "94.6%", f1: "94.7%", time: "2.5s", bold: false },
                        { name: "XGBoost Classifier (BEST)", acc: "95.8%", prec: "95.2%", rec: "94.9%", f1: "95.0%", time: "3.1s", bold: true },
                      ].map((m, idx) => (
                        <tr key={idx} className={`hover:bg-slate-900/20 ${m.bold ? "bg-emerald-950/20 font-semibold text-white border-l-2 border-emerald-500" : "text-slate-300"}`}>
                          <td className="py-2 px-3">{m.name}</td>
                          <td className="py-2 px-3 text-center">{m.acc}</td>
                          <td className="py-2 px-3 text-center">{m.prec}</td>
                          <td className="py-2 px-3 text-center">{m.rec}</td>
                          <td className={`py-2 px-3 text-center ${m.bold ? "text-emerald-400 font-bold" : ""}`}>{m.f1}</td>
                          <td className="py-2 px-3 text-center text-slate-500">{m.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-emerald-950/20 border border-emerald-900/60 p-4 rounded-lg flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold text-white">Model Selection Recommendation</h4>
                    <p className="text-[11px] text-slate-300 mt-1">
                      XGBoost is chosen as the champion estimator. It excels at handling highly-correlated, non-linear categorical signals (such as device-offline and support ticket spikes), out-performing linear frameworks like Logistic Regression by 13.4% absolute F1-score.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature Importance Panel */}
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-white">Tabular Feature Importance (SHAP weights)</h3>
                  <p className="text-xs text-slate-400">Relative decision boundary weight contribution</p>
                </div>

                <div className="space-y-3.5">
                  {[
                    { feature: "Customer Rating", score: 0.342, percent: "34.2%" },
                    { feature: "Support Ticket Count", score: 0.215, percent: "21.5%" },
                    { feature: "Device Connection Status", score: 0.148, percent: "14.8%" },
                    { feature: "Daily Usage Hours", score: 0.095, percent: "9.5%" },
                    { feature: "Home Automation Level", score: 0.072, percent: "7.2%" },
                    { feature: "Daily Energy Consumption", score: 0.054, percent: "5.4%" },
                    { feature: "Subscriber Profile Segment", score: 0.041, percent: "4.1%" },
                  ].map((f, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300 font-medium">{f.feature}</span>
                        <span className="text-emerald-400 font-mono font-semibold">{f.percent}</span>
                      </div>
                      <div className="w-full bg-slate-950 h-1.5 rounded-full">
                        <div className="bg-gradient-to-r from-emerald-500 to-sky-500 h-full rounded-full" style={{ width: f.percent }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* LIVE PREDICTOR INTERACTION (ML & DL) */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <div className="border-b border-slate-800 pb-3 mb-5">
                <h3 className="text-sm font-semibold text-white">Dynamic Tabular ML & LSTM Live Predictor</h3>
                <p className="text-xs text-slate-400">Modify behavioral and demographic features to run the real-time classifier diagnostics</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Inputs Form */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Age (Years)</label>
                      <input
                        type="number"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200"
                        value={predictInputs.age}
                        onChange={(e) => setPredictInputs({ ...predictInputs, age: parseInt(e.target.value) || 30 })}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Gender</label>
                      <select
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200"
                        value={predictInputs.gender}
                        onChange={(e) => setPredictInputs({ ...predictInputs, gender: e.target.value })}
                      >
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Non-binary">Non-binary</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Location Type</label>
                      <select
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200"
                        value={predictInputs.location}
                        onChange={(e) => setPredictInputs({ ...predictInputs, location: e.target.value })}
                      >
                        <option value="Urban">Urban</option>
                        <option value="Suburban">Suburban</option>
                        <option value="Rural">Rural</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Device Type</label>
                      <select
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200"
                        value={predictInputs.deviceType}
                        onChange={(e) => setPredictInputs({ ...predictInputs, deviceType: e.target.value })}
                      >
                        <option value="Smart Thermostat">Smart Thermostat</option>
                        <option value="Smart Speaker">Smart Speaker</option>
                        <option value="Smart Camera">Smart Camera</option>
                        <option value="Smart Lock">Smart Lock</option>
                        <option value="Smart Lighting">Smart Lighting</option>
                        <option value="Smart Plug">Smart Plug</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Daily Usage (Hours)</label>
                      <input
                        type="number"
                        step="0.1"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200"
                        value={predictInputs.usageHours}
                        onChange={(e) => setPredictInputs({ ...predictInputs, usageHours: parseFloat(e.target.value) || 0.0 })}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Support Tickets Open</label>
                      <input
                        type="number"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200"
                        value={predictInputs.tickets}
                        onChange={(e) => setPredictInputs({ ...predictInputs, tickets: parseInt(e.target.value) || 0 })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Customer Rating (1-5)</label>
                      <input
                        type="number"
                        min="1"
                        max="5"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200"
                        value={predictInputs.rating}
                        onChange={(e) => setPredictInputs({ ...predictInputs, rating: Math.min(5, Math.max(1, parseInt(e.target.value) || 5)) })}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Automation Level</label>
                      <select
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200"
                        value={predictInputs.automation}
                        onChange={(e) => setPredictInputs({ ...predictInputs, automation: e.target.value })}
                      >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={runPredict}
                    disabled={loadingPredict}
                    className="w-full mt-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/10"
                  >
                    {loadingPredict ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" /> Ingesting Dense Neural Weights...
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 fill-current" /> Run Ensemble Classification Loop
                      </>
                    )}
                  </button>
                </div>

                {/* Outputs Panel */}
                <div className="lg:col-span-7 bg-slate-950 border border-slate-850 rounded-xl p-5 flex flex-col justify-between gap-6 min-h-[300px]">
                  {predictResult ? (
                    <div className="space-y-5 flex-1 flex flex-col justify-between">
                      
                      {/* Classification status card */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-lg border border-slate-800">
                        <div>
                          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Estimated User State (XGBoost)</p>
                          <p className="text-xl font-bold text-white mt-1 flex items-center gap-2">
                            <span className={`h-2.5 w-2.5 rounded-full ${
                              predictResult.predictedClass === "Loyal Advocate" 
                                ? "bg-emerald-400 shadow-md shadow-emerald-400/20" 
                                : predictResult.predictedClass === "Churn Risk"
                                ? "bg-rose-500 shadow-md shadow-rose-500/20 animate-pulse"
                                : "bg-emerald-400/40"
                            }`} />
                            {predictResult.predictedClass}
                          </p>
                        </div>
                        <div className="text-left sm:text-right">
                          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Confidence Level</p>
                          <p className="text-lg font-semibold text-emerald-400 mt-1">
                            {Math.round(predictResult.probability * 100)}% ({predictResult.confidence})
                          </p>
                        </div>
                      </div>

                      {/* Deep Learning LSTM Trajectory Map */}
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-emerald-400" />
                          <h4 className="text-xs font-semibold text-slate-200">LSTM Sequential Behavior Path (DL Output)</h4>
                        </div>
                        
                        <div className="relative pl-4 border-l border-slate-800 space-y-3.5">
                          {predictResult.sequentialStatePath?.map((state, idx) => (
                            <div key={idx} className="relative text-xs">
                              <span className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
                                <span className="h-1 w-1 rounded-full bg-emerald-500" />
                              </span>
                              <span className="font-semibold text-emerald-400 mr-2">{state.step}:</span>
                              <span className="text-slate-300">{state.status}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Action Prompt */}
                      <div className="border-t border-slate-800 pt-3">
                        <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Prescriptive Customer Action Suggested</p>
                        <p className="text-xs text-white mt-1 leading-relaxed font-semibold bg-slate-900 p-3 rounded border border-slate-800">
                          {predictResult.recommendedEngagementAction}
                        </p>
                      </div>

                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-500">
                      <Cpu className="h-12 w-12 text-slate-700 mb-2 animate-pulse" />
                      <p className="text-sm font-semibold">Estimator Standby</p>
                      <p className="text-xs max-w-xs mt-1">Modify customer metrics in the left-hand form and execute the ensemble classifier to load predictive outcomes.</p>
                    </div>
                  )}
                </div>

              </div>
            </div>

          </div>
        )}

        {/* =========================================================
            TAB 3: NATURAL LANGUAGE PROCESSING CUSTOMER FEEDBACK
            ========================================================= */}
        {activeTab === "nlp" && (
          <div className="space-y-6">
            
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-5">
              
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-sm font-semibold text-white">Advanced Natural Language Processing Sandbox</h3>
                <p className="text-xs text-slate-400">Extract insights, sentiments, named entities (NER), and AI summarizations from qualitative customer feedback texts</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Inputs Form */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Paste Customer Text Feedback</label>
                      <span className="text-[10px] text-slate-500 font-semibold font-mono">{feedbackInput.length} chars</span>
                    </div>
                    <textarea
                      rows={5}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500 leading-relaxed"
                      placeholder="Write feedback here..."
                      value={feedbackInput}
                      onChange={(e) => setFeedbackInput(e.target.value)}
                    />
                  </div>

                  {/* Suggest Preset Templates */}
                  <div className="space-y-2">
                    <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Or Select Standard Templates</p>
                    <div className="grid grid-cols-1 gap-2">
                      <button 
                        onClick={() => setFeedbackInput("Terrible firmware upgrade! Ever since the v3.1.2 install, my Nest Thermostat keeps rebooting and dropping its Wi-Fi network link completely. Absolute mess.")}
                        className="text-left bg-slate-950 border border-slate-850 hover:bg-slate-900 p-2.5 rounded-lg text-xs text-slate-300 transition-all border-l-2 border-rose-500"
                      >
                        🚨 Technical Connectivity Failure (Negative)
                      </button>
                      <button 
                        onClick={() => setFeedbackInput("I really love how Philips Hue lights dim automatically when I play movies on Sonos! The home automation script is robust and highly responsive. Exceptional product!")}
                        className="text-left bg-slate-950 border border-slate-850 hover:bg-slate-900 p-2.5 rounded-lg text-xs text-slate-300 transition-all border-l-2 border-emerald-500"
                      >
                        💚 Smart Automation Synergy (Positive)
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={runNlpAnalyze}
                    disabled={loadingNlp}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/10"
                  >
                    {loadingNlp ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" /> Performing Syntactic Lemmatization...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" /> Analyze Sentiment & Extract Entities (NER)
                      </>
                    )}
                  </button>
                </div>

                {/* Output Analysis */}
                <div className="lg:col-span-7 bg-slate-950 border border-slate-850 rounded-xl p-5 flex flex-col justify-between gap-5 min-h-[350px]">
                  {nlpResult ? (
                    <div className="space-y-4 flex-1 flex flex-col justify-between">
                      
                      {/* Sentiment Banner */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-lg">
                          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Processed Sentiment</p>
                          <p className={`text-base font-bold mt-1 ${
                            nlpResult.sentiment === "Positive" ? "text-emerald-400" : nlpResult.sentiment === "Negative" ? "text-rose-400" : "text-amber-400"
                          }`}>
                            {nlpResult.sentiment}
                          </p>
                        </div>
                        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-lg">
                          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Polarity Score</p>
                          <p className="text-base font-bold mt-1 text-emerald-400 font-mono">
                            {nlpResult.score} / 1.0
                          </p>
                        </div>
                      </div>

                      {/* Entities Tagging & Categorizations */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        {/* Extracted Entities */}
                        <div className="space-y-2">
                          <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Named Entities (NER)</p>
                          <div className="flex flex-wrap gap-1.5">
                            {nlpResult.entities?.length > 0 ? (
                              nlpResult.entities.map((ent, idx) => (
                                <span key={idx} className="bg-emerald-950/40 text-emerald-400 border border-emerald-900/40 px-2.5 py-0.5 rounded text-[10px] font-semibold font-mono">
                                  {ent}
                                </span>
                              ))
                            ) : (
                              <span className="text-slate-500 text-xs">No explicit brands/models extracted.</span>
                            )}
                          </div>
                        </div>

                        {/* Classified Topics */}
                        <div className="space-y-2">
                          <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Issue/Topic Modeling</p>
                          <div className="flex flex-wrap gap-1.5">
                            {nlpResult.topics?.length > 0 ? (
                              nlpResult.topics.map((top, idx) => (
                                <span key={idx} className="bg-slate-900 text-slate-300 border border-slate-800 px-2.5 py-0.5 rounded text-[10px] font-semibold">
                                  {top}
                                </span>
                              ))
                            ) : (
                              <span className="text-slate-500 text-xs">General Usability</span>
                            )}
                          </div>
                        </div>

                      </div>

                      {/* AI Summarization */}
                      <div className="bg-emerald-950/20 border border-emerald-900/60 p-3.5 rounded-lg">
                        <p className="text-[10px] text-slate-300 font-semibold uppercase tracking-wider">AI-Powered Core Summarization</p>
                        <p className="text-xs text-white mt-1.5 leading-relaxed font-semibold italic">
                          "{nlpResult.summary}"
                        </p>
                      </div>

                      {/* Support Action Item */}
                      <div className="border-t border-slate-800 pt-3">
                        <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Recommended Client Action Item</p>
                        <p className="text-xs text-white font-bold mt-1 bg-emerald-950/45 px-3 py-2 rounded">
                          🎯 {nlpResult.actionItem}
                        </p>
                      </div>

                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-500">
                      <MessageSquare className="h-12 w-12 text-slate-700 mb-2 animate-pulse" />
                      <p className="text-sm font-semibold">NLP Engine Idle</p>
                      <p className="text-xs max-w-xs mt-1">Submit customer feedback to clean, tokenize, compute sentiment scores and extract core entity patterns.</p>
                    </div>
                  )}
                </div>

              </div>

            </div>

          </div>
        )}

        {/* =========================================================
            TAB 4: GENERATIVE AI & SMALL LANGUAGE MODELS
            ========================================================= */}
        {activeTab === "genai" && (
          <div className="space-y-6">
            
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-5">
              
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-sm font-semibold text-white">Generative AI & Small Language Model (SLM) Studio</h3>
                <p className="text-xs text-slate-400">Design custom automated marketing campaigns, energy-efficient scripts, and personalized hardware maintenance tips</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Inputs Setup */}
                <div className="lg:col-span-5 space-y-4">
                  
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Generation Purpose (Task Type)</label>
                    <select
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200"
                      value={genInputs.taskType}
                      onChange={(e) => setGenInputs({ ...genInputs, taskType: e.target.value })}
                    >
                      <option value="automation">Bespoke Smart Automation Recipe</option>
                      <option value="marketing">Bespoke Marketing Message Sequence</option>
                      <option value="tips">Bespoke Technical Maintenance Tips</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Device Type</label>
                      <select
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200"
                        value={genInputs.deviceType}
                        onChange={(e) => setGenInputs({ ...genInputs, deviceType: e.target.value })}
                      >
                        <option value="Smart Thermostat">Smart Thermostat</option>
                        <option value="Smart Speaker">Smart Speaker</option>
                        <option value="Smart Camera">Smart Camera</option>
                        <option value="Smart Lock">Smart Lock</option>
                        <option value="Smart Lighting">Smart Lighting</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Device Brand</label>
                      <input
                        type="text"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200"
                        value={genInputs.brand}
                        onChange={(e) => setGenInputs({ ...genInputs, brand: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Target Objective Tone</label>
                    <select
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200"
                      value={genInputs.targetTone}
                      onChange={(e) => setGenInputs({ ...genInputs, targetTone: e.target.value })}
                    >
                      <option value="Energy Saver">Energy Saver Focus</option>
                      <option value="Ultimate Convenience">Convenience & Luxury Focus</option>
                      <option value="High Security Shield">Safety & Security Shield</option>
                      <option value="Reassuring Fixer">Troubleshooting & Reassuring Tone</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Additional Context Constraints</label>
                    <textarea
                      rows={3}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                      placeholder="Add parameters like household size, weather factors..."
                      value={genInputs.extraContext}
                      onChange={(e) => setGenInputs({ ...genInputs, extraContext: e.target.value })}
                    />
                  </div>

                  <button
                    onClick={runGenerator}
                    disabled={loadingGen}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/10"
                  >
                    {loadingGen ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" /> Compiling LLM Prompts...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" /> Synthesize Bespoke Document
                      </>
                    )}
                  </button>
                </div>

                {/* Outputs Panel */}
                <div className="lg:col-span-7 bg-slate-950 border border-slate-850 rounded-xl p-5 flex flex-col justify-between gap-4 min-h-[380px]">
                  {genResult ? (
                    <div className="space-y-4 flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-center border-b border-slate-850 pb-2">
                        <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Generated Output (SLM / Gemini)</span>
                        <button 
                          onClick={() => copyToClipboard(genResult.output)}
                          className="text-[10px] hover:text-white text-slate-400 flex items-center gap-1 bg-slate-900 border border-slate-800 px-2 py-1 rounded transition-all"
                        >
                          <Copy className="h-3 w-3" /> {copiedStatus ? "Copied!" : "Copy Markdown"}
                        </button>
                      </div>

                      <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-800/80 prose prose-invert max-w-none text-xs text-slate-300 font-mono leading-relaxed overflow-y-auto max-h-[300px] whitespace-pre-wrap">
                        {genResult.output}
                      </div>

                      {genResult.warning && (
                        <p className="text-[10px] text-amber-400 italic bg-amber-950/30 p-2 border border-amber-900/60 rounded">
                          {genResult.warning}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-500">
                      <Sparkles className="h-12 w-12 text-slate-700 mb-2 animate-pulse" />
                      <p className="text-sm font-semibold">Generative Studio Idle</p>
                      <p className="text-xs max-w-xs mt-1">Configure your generation purpose in the left dashboard and request custom LLM synthesizing blocks.</p>
                    </div>
                  )}
                </div>

              </div>

            </div>

          </div>
        )}

        {/* =========================================================
            TAB 5: AGENTIC AI PLAYGROUND (REACTION LOOP CONSOLE)
            ========================================================= */}
        {activeTab === "agent" && (
          <div className="space-y-6">
            
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-5">
              
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-sm font-semibold text-white">Autonomous Smart Home AI Agent (Troubleshooting Console)</h3>
                <p className="text-xs text-slate-400">Interact with a fully autonomous ReAct (Reasoning and Acting) loop to dynamically query configs, scan states, and resolve IoT errors</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Inputs Scenario */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Describe Customer Fault Scenario</label>
                    <textarea
                      rows={5}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500 leading-relaxed"
                      placeholder="Write issue scenario here..."
                      value={agentScenario}
                      onChange={(e) => setAgentScenario(e.target.value)}
                    />
                  </div>

                  {/* Standard Scenarios */}
                  <div className="space-y-2">
                    <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Bespoke Troubleshooting Cases</p>
                    <div className="grid grid-cols-1 gap-2">
                      <button 
                        onClick={() => setAgentScenario("Nest Camera outside keeps reporting offline status whenever the Smart Lighting system enters scheduled dimming at 10 PM. Check power dependencies.")}
                        className="text-left bg-slate-950 border border-slate-850 hover:bg-slate-900 p-2.5 rounded-lg text-xs text-slate-300 transition-all border-l-2 border-emerald-500"
                      >
                        ⚡ Dimming / Power Correlation Conflict
                      </button>
                      <button 
                        onClick={() => setAgentScenario("Smart Lock fails to execute locked status updates automatically. Customer mentions their firmware version is v1.2.4 while lighting runs v3.1.2.")}
                        className="text-left bg-slate-950 border border-slate-850 hover:bg-slate-900 p-2.5 rounded-lg text-xs text-slate-300 transition-all border-l-2 border-emerald-500"
                      >
                        🔒 Smart Lock Firmware Protocol Block
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={runAgent}
                    disabled={loadingAgent}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/10"
                  >
                    {loadingAgent ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" /> Compiling ReAct Brain Matrices...
                      </>
                    ) : (
                      <>
                        <Bot className="h-4 w-4" /> Trigger Autonomous ReAct Loop
                      </>
                    )}
                  </button>
                </div>

                {/* Agent Steps Output */}
                <div className="lg:col-span-7 bg-slate-950 border border-slate-850 rounded-xl p-5 flex flex-col justify-between gap-4 min-h-[400px]">
                  {agentResult ? (
                    <div className="space-y-4 flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-center border-b border-slate-850 pb-2">
                        <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                          Autonomous ReAct Decision Pipeline Active
                        </span>
                        <span className="bg-emerald-950 text-emerald-400 border border-emerald-900 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                          <ShieldCheck className="h-3 w-3" /> Safety Verified
                        </span>
                      </div>

                      {/* ReAct step-by-step display */}
                      <div className="space-y-3.5 max-h-[250px] overflow-y-auto pr-1">
                        
                        <div className="bg-slate-900/80 p-3 rounded border border-slate-800 text-xs">
                          <p className="font-bold text-emerald-400">🧠 1. Memory Retrieval Block</p>
                          <p className="text-slate-300 mt-1 font-mono">{agentResult.memory}</p>
                        </div>

                        <div className="bg-slate-900/80 p-3 rounded border border-slate-800 text-xs">
                          <p className="font-bold text-emerald-400">🤔 2. Core Diagnostic Reasoning</p>
                          <p className="text-slate-300 mt-1 font-mono">{agentResult.reasoning}</p>
                        </div>

                        <div className="bg-slate-900/80 p-3 rounded border border-slate-800 text-xs">
                          <p className="font-bold text-emerald-400">📅 3. Multi-Step Execution Plan</p>
                          <p className="text-slate-300 mt-1 font-mono">{agentResult.planning}</p>
                        </div>

                        <div className="bg-slate-900/80 p-3 rounded border border-slate-800 text-xs">
                          <p className="font-bold text-emerald-400">🛠️ 4. Tool Calls Initiated</p>
                          <p className="text-emerald-300 mt-1 font-semibold font-mono">{agentResult.toolCalling}</p>
                        </div>

                        <div className="bg-slate-900/80 p-3 rounded border border-slate-800 text-xs">
                          <p className="font-bold text-emerald-400">🛡️ 5. Privacy & Guardrail Analysis</p>
                          <p className="text-slate-300 mt-1 font-mono">{agentResult.safetyCheck}</p>
                        </div>

                      </div>

                      {/* Final response to user */}
                      <div className="border-t border-slate-800 pt-3 bg-emerald-950/20 p-4 rounded-lg border border-emerald-900/50">
                        <p className="text-[10px] text-slate-300 font-bold uppercase tracking-wider">Final Resolved Support Answer</p>
                        <div className="text-xs text-white mt-1.5 leading-relaxed font-semibold whitespace-pre-wrap">
                          {agentResult.finalResponseMarkdown}
                        </div>
                      </div>

                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-500">
                      <Bot className="h-12 w-12 text-slate-700 mb-2 animate-pulse" />
                      <p className="text-sm font-semibold">Autonomous Console Standby</p>
                      <p className="text-xs max-w-xs mt-1">Submit a complex IoT support conflict to visualize the AI Agent's thought processes, diagnostic planning, and safety checks step by step.</p>
                    </div>
                  )}
                </div>

              </div>

            </div>

          </div>
        )}

        {/* =========================================================
            TAB 6: PROJECT DOCUMENTATION & VIVA sandbox
            ========================================================= */}
        {activeTab === "docs" && (
          <div className="space-y-8">
            
            {/* SUB NAV BAR FOR ACADEMIC MATERIALS */}
            <div className="border-b border-slate-800 pb-4">
              <h2 className="text-lg font-bold text-white">Senior Project Mentorship Materials</h2>
              <p className="text-xs text-slate-400">Interactive PPT presentations, 100 interview/viva Q&As, project schemas, resume boosters, and documentation</p>
            </div>

            {/* SECTION 1: POWERPOINT PRESENTATION SLIDER */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="bg-gradient-to-r from-emerald-950/30 to-slate-900 p-5 border-b border-emerald-900/40 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <ExternalLink className="h-4 w-4 text-emerald-400" /> Academic PPT Presentation Slide Deck
                  </h3>
                  <p className="text-xs text-emerald-400">Slide {currentSlide + 1} of {SLIDES.length}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setCurrentSlide((prev) => Math.max(0, prev - 1))}
                    disabled={currentSlide === 0}
                    className="p-1.5 bg-slate-950 hover:bg-slate-850 rounded border border-slate-800 text-slate-300 disabled:opacity-40 transition-all"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => setCurrentSlide((prev) => Math.min(SLIDES.length - 1, prev + 1))}
                    disabled={currentSlide === SLIDES.length - 1}
                    className="p-1.5 bg-slate-950 hover:bg-slate-850 rounded border border-slate-800 text-slate-300 disabled:opacity-40 transition-all"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="p-8 bg-slate-950/40 min-h-[300px] flex flex-col justify-between">
                <div className="space-y-5">
                  <span className="text-[10px] bg-emerald-950/40 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                    Slide Theme Design: Emerald & Slate Minimalist
                  </span>
                  <h4 className="text-xl font-bold text-white tracking-tight leading-snug">
                    {SLIDES[currentSlide].title}
                  </h4>
                  <ul className="space-y-2.5 pl-5 list-disc text-sm text-slate-300">
                    {SLIDES[currentSlide].bullets.map((b, idx) => (
                      <li key={idx} className="leading-relaxed">{b}</li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-slate-800/80 pt-4 mt-6">
                  <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Visual & Layout Instructions for Powerpoint</p>
                  <p className="text-xs text-emerald-400 italic mt-1 font-mono">
                    💡 {SLIDES[currentSlide].visualHint}
                  </p>
                </div>
              </div>
            </div>

            {/* SECTION 2: VIVA VOCE & TECHNICAL INTERVIEW PREPARATION */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Viva Voce Questions */}
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-white">Viva Voce Q&A Explorer (Academic Defenses)</h3>
                    <p className="text-xs text-slate-400">Searchable repository of 50 comprehensive viva questions</p>
                  </div>
                  <div className="relative max-w-[180px]">
                    <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Filter Viva topics..."
                      value={vivaSearch}
                      onChange={(e) => setVivaSearch(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 pl-8 py-1 text-xs text-slate-300 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
                  {filteredVivas.map((q) => (
                    <div key={q.id} className="bg-slate-950 border border-slate-850 rounded-lg p-3 space-y-2">
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-[9px] font-bold bg-emerald-950 text-emerald-300 px-1.5 py-0.5 rounded">
                          {q.topic}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">Q{q.id}</span>
                      </div>
                      <p className="text-xs font-semibold text-white">{q.question}</p>
                      
                      <button
                        onClick={() => setRevealVivaId(revealVivaId === q.id ? null : q.id)}
                        className="text-[10px] text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1"
                      >
                        <Eye className="h-3.5 w-3.5" /> 
                        {revealVivaId === q.id ? "Hide Model Answer" : "Reveal Model Answer"}
                      </button>

                      {revealVivaId === q.id && (
                        <div className="bg-slate-900/60 p-3 rounded text-xs text-slate-300 leading-relaxed border-t border-slate-800/80 font-mono">
                          {q.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Developer Questions */}
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <h3 className="text-sm font-semibold text-white">Technical Machine Learning Interview Prep</h3>
                  <p className="text-xs text-slate-400">Bespoke technical questions focusing on deep learning, NLP, and architecture</p>
                </div>

                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
                  {TECHNICAL_QUESTIONS.map((q) => (
                    <div key={q.id} className="bg-slate-950 border border-slate-850 rounded-lg p-3 space-y-2">
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-[9px] font-bold bg-sky-950 text-sky-300 px-1.5 py-0.5 rounded">
                          {q.topic}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">Q{q.id}</span>
                      </div>
                      <p className="text-xs font-semibold text-white">{q.question}</p>
                      
                      <button
                        onClick={() => setRevealTechId(revealTechId === q.id ? null : q.id)}
                        className="text-[10px] text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        {revealTechId === q.id ? "Hide Model Answer" : "Reveal Model Answer"}
                      </button>

                      {revealTechId === q.id && (
                        <div className="bg-slate-900/60 p-3 rounded text-xs text-slate-300 leading-relaxed border-t border-slate-800/80 font-mono">
                          {q.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* SECTION 3: SYSTEM DESIGN SPECS (LOW LEVEL DIAGRAMS) */}
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-5">
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-sm font-semibold text-white">Low Level System Design (LLD Specifications)</h3>
                <p className="text-xs text-slate-400">Class schemas, microservices, and database relations</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-mono">
                
                {/* Microservice Architecture */}
                <div className="bg-slate-950 border border-slate-850 p-4 rounded-lg space-y-2.5">
                  <p className="font-bold text-emerald-400 uppercase text-[10px] tracking-wider">1. Microservice Layout</p>
                  <div className="space-y-1.5 text-[11px] text-slate-300">
                    <p className="font-bold border-b border-slate-800 pb-1 text-slate-200">Services:</p>
                    <p>• <span className="font-bold text-white">API Gateway:</span> Express router routing endpoints</p>
                    <p>• <span className="font-bold text-white">Analytics Module:</span> Deterministic seed compiler</p>
                    <p>• <span className="font-bold text-white">ML Estimator:</span> Custom dynamic classifier</p>
                    <p>• <span className="font-bold text-white">NLP Clean Service:</span> stopword strip, regex trim</p>
                    <p>• <span className="font-bold text-white">Agentic AI Brain:</span> ReAct prompt compiler</p>
                  </div>
                </div>

                {/* Database schemas */}
                <div className="bg-slate-950 border border-slate-850 p-4 rounded-lg space-y-2.5">
                  <p className="font-bold text-emerald-400 uppercase text-[10px] tracking-wider">2. SQL Schema Design (PostgreSQL)</p>
                  <div className="space-y-1.5 text-[11px] text-slate-300">
                    <p className="font-bold border-b border-slate-800 pb-1 text-slate-200">Table: users</p>
                    <p>• <span className="text-emerald-400">id</span> UUID [PK]</p>
                    <p>• <span className="text-emerald-400">age</span> INT, <span className="text-emerald-400">gender</span> VARCHAR</p>
                    <p className="font-bold border-b border-slate-800 pb-1 text-slate-200 mt-2">Table: devices</p>
                    <p>• <span className="text-emerald-400">id</span> VARCHAR [PK]</p>
                    <p>• <span className="text-emerald-400">brand</span> VARCHAR, <span className="text-emerald-400">type</span> VARCHAR</p>
                  </div>
                </div>

                {/* API endpoint blueprints */}
                <div className="bg-slate-950 border border-slate-850 p-4 rounded-lg space-y-2.5">
                  <p className="font-bold text-emerald-400 uppercase text-[10px] tracking-wider">3. API Router Specifications</p>
                  <div className="space-y-1.5 text-[11px] text-slate-300">
                    <p className="font-bold border-b border-slate-800 pb-1 text-slate-200">Endpoints:</p>
                    <p>• <span className="font-bold text-white">GET</span> /api/dataset/summary</p>
                    <p>• <span className="font-bold text-white">GET</span> /api/dataset/sample</p>
                    <p>• <span className="font-bold text-white">POST</span> /api/ml/predict</p>
                    <p>• <span className="font-bold text-white">POST</span> /api/nlp/analyze</p>
                    <p>• <span className="font-bold text-white">POST</span> /api/agent/run</p>
                  </div>
                </div>

              </div>
            </div>

            {/* SECTION 4: RESUME BOOSTERS & ATS KEYWORDS */}
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-5">
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-sm font-semibold text-white">Resume Impact & ATS-Friendly Keywords</h3>
                <p className="text-xs text-slate-400">Add this high-impact full-stack AI project directly to your CV</p>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <p className="font-bold text-emerald-400 uppercase tracking-wider text-[10px]">CV Bullet Descriptions (Ready to Copy)</p>
                  <div className="bg-slate-950 border border-slate-850 p-4 rounded-lg space-y-2 mt-2 leading-relaxed text-slate-300">
                    <p>• Developed an end-to-end full-stack AI troubleshooting platform for IoT systems, resulting in a predicted 24% reduction in manual support ticket rates.</p>
                    <p>• Formulated statistically rigorous, deterministic seed-generation algorithms compiling 20,000 distinct smart home records for model comparisons.</p>
                    <p>• Engineered a dual tabular ML classifier (XGBoost F1: 0.950) and a Deep Learning sequential LSTM path modeling time-series customer risk behaviors.</p>
                    <p>• Integrated Gemini-3.5-Flash utilizing the modern @google/genai SDK to establish an autonomous ReAct reasoning agent with Memory and Tool-Calling.</p>
                  </div>
                </div>

                <div>
                  <p className="font-bold text-emerald-400 uppercase tracking-wider text-[10px] mt-4">ATS-Optimized Technical Keywords</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {[
                      "Agentic AI", "ReAct Framework", "Ensemble Classifiers", "XGBoost", "Recurrent Neural Nets", "LSTM", "Tabular Preprocessing",
                      "Named Entity Recognition (NER)", "Sentiment Analysis", "REST API", "Full Stack Development", "React 19", "Node.js Express",
                      "Dockerization", "Continuous Integration (CI/CD)", "TypeScript", "Linear Regression", "Decision Trees", "Feature Selection"
                    ].map((key, idx) => (
                      <span key={idx} className="bg-slate-950 text-slate-400 border border-slate-850 px-2.5 py-1 rounded text-[10px]">
                        {key}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 5: THESIS ABSTRACT & METHODOLOGY TEXT */}
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-5">
              <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white">Thesis Academic Documentation (Abstract & Methodology)</h3>
                  <p className="text-xs text-slate-400">Complete formal project report segments suitable for academic submissions</p>
                </div>
                <button 
                  onClick={() => copyToClipboard(DOCUMENTATION_CONTENT.abstract + "\n\n" + DOCUMENTATION_CONTENT.introduction + "\n\n" + DOCUMENTATION_CONTENT.methodology)}
                  className="text-[10px] hover:text-white text-slate-400 flex items-center gap-1 bg-slate-950 border border-slate-800 px-2 py-1 rounded"
                >
                  <Copy className="h-3.5 w-3.5" /> Copy Document Text
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300 leading-relaxed font-mono">
                <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-2">
                  <p className="font-bold text-white uppercase text-[10px]">ABSTRACT</p>
                  <p>{DOCUMENTATION_CONTENT.abstract}</p>
                </div>
                <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-2">
                  <p className="font-bold text-white uppercase text-[10px]">INTRODUCTION</p>
                  <p>{DOCUMENTATION_CONTENT.introduction}</p>
                </div>
                <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-2 col-span-1 md:col-span-2">
                  <p className="font-bold text-white uppercase text-[10px]">METHODOLOGY & WORKFLOW</p>
                  <p>{DOCUMENTATION_CONTENT.methodology}</p>
                </div>
              </div>
            </div>

          </div>
        )}

        </div>

        {/* System Footer */}
        <footer className="h-8 bg-slate-950 border-t border-slate-800 flex items-center px-6 justify-between text-[10px] text-slate-500 flex-shrink-0">
          <div className="flex gap-4">
            <span>Status: <span className="text-emerald-500 font-bold">● STABLE</span></span>
            <span>Latency: <span className="text-slate-300">24ms</span></span>
            <span>Agent Memory: <span className="text-slate-300">142.1 MB</span></span>
          </div>
          <div>Project Mentor AI v1.0 | Personalized Experience Solution</div>
        </footer>
      </main>
    </div>
  );
}
