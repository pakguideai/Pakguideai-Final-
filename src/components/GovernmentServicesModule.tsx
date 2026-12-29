import React, { useState, useMemo } from "react";
import {
  Smartphone,
  PhoneCall,
  FileText,
  Search,
  Shield,
  Building2,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Copy,
  Info,
  Clock,
  ShieldCheck,
  AlertTriangle,
  UserCheck,
  ChevronDown,
  ChevronUp,
  Download,
  HelpCircle,
  BookOpen,
  ArrowRight,
  Globe,
  Tag,
  Layers,
  Phone,
  Filter
} from "lucide-react";
import {
  officialGovernmentApps,
  OfficialApp
} from "../data/governmentAppsData";
import {
  verifiedHelplinesData,
  VerifiedHelpline
} from "../data/verifiedHelplinesData";
import {
  officialServiceGuides,
  OfficialServiceGuide
} from "../data/officialServiceGuidesData";
import {
  searchGovernmentApps,
  searchVerifiedHelplines,
  searchOfficialServiceGuides,
  getGovAiQuestions
} from "../utils/governmentServicesSearch";

interface GovernmentServicesModuleProps {
  onNavigateToGuide?: (guideId: string) => void;
  onNavigateToStatute?: (statuteId: string) => void;
  onAskAi?: (prompt: string) => void;
  lang?: "en" | "ur";
}

type MainTab = "apps" | "helplines" | "service-guides";

export const GovernmentServicesModule: React.FC<GovernmentServicesModuleProps> = ({
  onNavigateToGuide,
  onNavigateToStatute,
  onAskAi,
  lang = "en"
}) => {
  const [activeTab, setActiveTab] = useState<MainTab>("apps");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedScope, setSelectedScope] = useState<string>("All");

  // Selection states for Modals / Deep View
  const [selectedApp, setSelectedApp] = useState<OfficialApp | null>(null);
  const [selectedHelpline, setSelectedHelpline] = useState<VerifiedHelpline | null>(null);
  const [selectedGuide, setSelectedGuide] = useState<OfficialServiceGuide | null>(null);

  // Copied Helpline or link toast feedback
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);

  // Categories list
  const categories = [
    "All",
    "Police & Public Safety",
    "Identity & Civil Records",
    "Excise, Taxation & Revenue",
    "Land Records & Housing",
    "Emergency & Disaster Services",
    "Health & Social Welfare",
    "Public Grievances & Ombudsman",
    "Education & Learning"
  ];

  // Scopes list
  const scopes = ["All", "Federal", "Punjab", "Multi-Provincial"];

  // Filtered Apps
  const filteredApps = useMemo(() => {
    return searchGovernmentApps(searchQuery, selectedCategory, "All");
  }, [searchQuery, selectedCategory]);

  // Filtered Helplines
  const filteredHelplines = useMemo(() => {
    return searchVerifiedHelplines(searchQuery, selectedScope);
  }, [searchQuery, selectedScope]);

  // Filtered Service Guides
  const filteredGuides = useMemo(() => {
    return searchOfficialServiceGuides(searchQuery, selectedCategory);
  }, [searchQuery, selectedCategory]);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8" id="government-services-hub">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-emerald-950 via-teal-900 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden border border-emerald-800/40">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 opacity-10 pointer-events-none">
          <Building2 className="w-96 h-96 text-emerald-300" />
        </div>
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400/30 px-3.5 py-1 rounded-full text-xs font-semibold text-emerald-300 backdrop-blur-md">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Verified Official Government Portal & Directory
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Government Services Hub <span className="text-emerald-400 font-normal text-2xl sm:text-3xl block sm:inline font-urdu">حکومتی خِدمات پورٹل</span>
          </h1>
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
            Verified repository of official mobile applications, 24/7 public emergency helplines, and step-by-step service guides across Pakistan. Access real-time download links, official department contact lines, and statutory laws in English, Urdu, and Roman Urdu.
          </p>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="bg-white/10 backdrop-blur-md border border-white/10 p-3 rounded-xl text-center">
              <span className="block text-xl font-bold text-emerald-300">12+ Apps</span>
              <span className="text-xs text-slate-300">Official Mobile Portals</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/10 p-3 rounded-xl text-center">
              <span className="block text-xl font-bold text-emerald-300">10 Helplines</span>
              <span className="text-xs text-slate-300">Verified 24/7 Emergency</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/10 p-3 rounded-xl text-center">
              <span className="block text-xl font-bold text-emerald-300">100% Verified</span>
              <span className="text-xs text-slate-300">Official Department Data</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/10 p-3 rounded-xl text-center">
              <span className="block text-xl font-bold text-emerald-300">3 Languages</span>
              <span className="text-xs text-slate-300">EN / UR / Roman Urdu</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab("apps")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all ${
            activeTab === "apps"
              ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200"
          }`}
        >
          <Smartphone className="w-4 h-4" />
          <span>Official Mobile Applications ({officialGovernmentApps.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("helplines")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all ${
            activeTab === "helplines"
              ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200"
          }`}
        >
          <PhoneCall className="w-4 h-4" />
          <span>Verified Helplines Directory ({verifiedHelplinesData.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("service-guides")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all ${
            activeTab === "service-guides"
              ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200"
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Step-by-Step Service Guides ({officialServiceGuides.length})</span>
        </button>
      </div>

      {/* SEARCH & FILTERS BAR */}
      <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by department name, app name, service, helpline (15, 1122, 1717, 1991), CNIC, passport, e-pay, or law..."
            className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3.5 top-3.5 text-xs text-slate-400 hover:text-slate-600 bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded-full"
            >
              Clear
            </button>
          )}
        </div>

        {/* Categories Pills */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="font-bold text-slate-500 dark:text-slate-400 mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-emerald-600" /> Category:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg border font-medium transition-all ${
                selectedCategory === cat
                  ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-800 dark:text-emerald-300 font-bold"
                  : "bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION 1: OFFICIAL MOBILE APPLICATIONS */}
      {activeTab === "apps" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-emerald-600" />
              Verified Official Mobile Applications ({filteredApps.length})
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Only official government developer portals
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredApps.map((app) => (
              <div
                key={app.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 rounded-2xl p-6 shadow-xs flex flex-col justify-between transition-all group"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="px-2.5 py-0.5 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold text-[10px] rounded-full border border-emerald-200 dark:border-emerald-800">
                      {app.category}
                    </span>
                    <div className="flex gap-1">
                      {app.supportedPlatforms.map((p) => (
                        <span key={p} className="text-[9px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-1.5 py-0.5 rounded font-mono">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-base group-hover:text-emerald-600 transition-colors">
                      {app.nameEn}
                    </h3>
                    <p className="text-xs font-urdu text-emerald-800 dark:text-emerald-400 font-bold pt-0.5">
                      {app.nameUr}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {app.purposeEn}
                  </p>

                  <div className="text-[11px] bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-lg border border-slate-150 dark:border-slate-700/60 space-y-1">
                    <div className="text-slate-500 dark:text-slate-400">
                      <strong>Department:</strong> {app.departmentEn}
                    </div>
                    <div className="text-slate-500 dark:text-slate-400">
                      <strong>Developer:</strong> {app.officialDeveloper}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-4 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <button
                      onClick={() => setSelectedApp(app)}
                      className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                    >
                      <span>Full Features & Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <a
                      href={app.officialDownloadSource}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-xs flex items-center gap-1 transition"
                    >
                      <Download className="w-3.5 h-3.5" /> Official App
                    </a>
                  </div>

                  {/* Trust Badge Bar */}
                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-dashed border-slate-200 dark:border-slate-800">
                    <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                      <ShieldCheck className="w-3 h-3" /> Verified: {app.trustMetadata.lastVerifiedDate}
                    </span>
                    <span className="font-mono">{app.trustMetadata.scope}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 2: VERIFIED HELPLINES DIRECTORY */}
      {activeTab === "helplines" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <PhoneCall className="w-5 h-5 text-emerald-600" />
                Verified Emergency & Public Helplines ({filteredHelplines.length})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Latest officially verified emergency response and helpline numbers in Pakistan
              </p>
            </div>

            {/* Scope filter */}
            <div className="flex items-center gap-1.5 text-xs">
              <span className="font-bold text-slate-500">Scope:</span>
              {scopes.map((sc) => (
                <button
                  key={sc}
                  onClick={() => setSelectedScope(sc)}
                  className={`px-2.5 py-1 rounded-lg border font-medium text-xs transition ${
                    selectedScope === sc
                      ? "bg-emerald-600 text-white border-emerald-600 font-bold"
                      : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {sc}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredHelplines.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-4 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold text-[10px] rounded-full border border-emerald-200 dark:border-emerald-800">
                      {item.coverageAreaEn}
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded">
                      {item.availabilityEn}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-base">
                      {item.departmentEn}
                    </h3>
                    <p className="text-xs font-urdu text-emerald-800 dark:text-emerald-400 font-bold">
                      {item.departmentUr}
                    </p>
                  </div>

                  {/* Prominent Number Box */}
                  <div className="bg-emerald-950 text-white p-4 rounded-xl flex items-center justify-between shadow-inner">
                    <div>
                      <span className="text-[10px] text-emerald-300 uppercase tracking-wider block font-semibold">
                        OFFICIAL EMERGENCY NUMBER
                      </span>
                      <span className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono tracking-wider">
                        {item.officialNumber}
                      </span>
                      {item.alternativeNumbers && (
                        <span className="block text-[11px] text-slate-300 font-mono mt-0.5">
                          Alt: {item.alternativeNumbers.join(" | ")}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <a
                        href={`tel:${item.officialNumber}`}
                        className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-lg shadow-xs transition flex items-center gap-1 justify-center"
                      >
                        <Phone className="w-3.5 h-3.5" /> Dial
                      </a>
                      <button
                        onClick={() => handleCopy(item.officialNumber, item.id)}
                        className="px-3 py-1 bg-emerald-900 hover:bg-emerald-800 text-emerald-200 text-[11px] rounded font-semibold transition flex items-center gap-1"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copiedText === item.id ? "Copied!" : "Copy"}</span>
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.purposeEn}
                  </p>

                  <div className="space-y-1.5 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-150 dark:border-slate-700/60 text-xs">
                    <span className="font-bold text-slate-900 dark:text-slate-200 block text-[11px] uppercase tracking-wider">
                      When to Call:
                    </span>
                    <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                      {item.whenToCallEn.slice(0, 2).map((w, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{w}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <button
                    onClick={() => setSelectedHelpline(item)}
                    className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                  >
                    <span>When to call & Info needed</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() =>
                      onAskAi?.(`What are my rights and exact steps when calling ${item.departmentEn} helpline ${item.officialNumber}?`)
                    }
                    className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-bold text-[11px] rounded border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 transition flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" /> Ask AI
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 3: STEP-BY-STEP SERVICE GUIDES */}
      {activeTab === "service-guides" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-600" />
              Practical Step-by-Step Service Guides ({filteredGuides.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredGuides.map((guide) => (
              <div
                key={guide.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-4 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold text-[10px] rounded-full border border-emerald-200 dark:border-emerald-800">
                      {guide.category}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                      {guide.trustMetadata.officialSource}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-base">
                      {guide.titleEn}
                    </h3>
                    <p className="text-xs font-urdu text-emerald-800 dark:text-emerald-400 font-bold pt-0.5">
                      {guide.titleUr}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {guide.shortSummaryEn}
                  </p>

                  {/* Documents required snippet */}
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-150 dark:border-slate-700/60 space-y-1.5 text-xs">
                    <span className="font-bold text-slate-900 dark:text-slate-200 block text-[11px] uppercase tracking-wider">
                      Required Documents Summary:
                    </span>
                    <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                      {guide.requiredDocumentsEn.slice(0, 2).map((doc, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-500 font-medium">
                    Processing: {guide.processingTimeEn}
                  </span>

                  <button
                    onClick={() => setSelectedGuide(guide)}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow-xs transition flex items-center gap-1"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> Read Complete Guide
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL 1: OFFICIAL APP DETAILS MODAL */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 dark:border-slate-800 my-8 max-h-[90vh] overflow-y-auto text-slate-900 dark:text-white">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <span className="px-2.5 py-0.5 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold text-xs rounded-full">
                  {selectedApp.category} &bull; {selectedApp.trustMetadata.scope}
                </span>
                <h3 className="text-2xl font-black mt-1">{selectedApp.nameEn}</h3>
                <p className="text-sm text-emerald-700 dark:text-emerald-400 font-urdu font-bold">
                  {selectedApp.nameUr}
                </p>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold text-xl px-2"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase">
                  <span>Official Department & Developer</span>
                </div>
                <p className="text-slate-800 dark:text-slate-200">
                  <strong>Department:</strong> {selectedApp.departmentEn} ({selectedApp.departmentUr})
                </p>
                <p className="text-slate-800 dark:text-slate-200">
                  <strong>Developer:</strong> {selectedApp.officialDeveloper}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-sm uppercase text-emerald-700 dark:text-emerald-400">
                  Main Features & Services
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedApp.mainFeaturesEn.map((feat, idx) => (
                    <div key={idx} className="p-3 bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/40 rounded-xl space-y-0.5">
                      <p className="font-medium text-slate-900 dark:text-slate-100">• {feat}</p>
                      {selectedApp.mainFeaturesUr[idx] && (
                        <p className="font-urdu text-emerald-800 dark:text-emerald-300 font-bold text-xs">
                          {selectedApp.mainFeaturesUr[idx]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {selectedApp.eligibilityEn && (
                <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 p-4 rounded-xl space-y-1">
                  <h4 className="font-bold text-amber-900 dark:text-amber-300 text-xs uppercase flex items-center gap-1.5">
                    <UserCheck className="w-4 h-4 text-amber-700" /> Eligibility Criteria
                  </h4>
                  <p className="text-amber-950 dark:text-amber-200 text-xs">{selectedApp.eligibilityEn}</p>
                  <p className="font-urdu text-amber-950 dark:text-amber-200 text-xs pt-0.5">{selectedApp.eligibilityUr}</p>
                </div>
              )}

              {/* Action Downloads */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-100 dark:bg-slate-800 rounded-xl">
                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block font-bold">
                    Official Download Source & Portal:
                  </span>
                  <a
                    href={selectedApp.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 font-semibold"
                  >
                    <Globe className="w-3.5 h-3.5" /> {selectedApp.officialWebsite}
                  </a>
                </div>

                <a
                  href={selectedApp.officialDownloadSource}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" /> Download Official App
                </a>
              </div>

              {/* Related Guides Links */}
              {selectedApp.relatedGuides.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                    Related Procedural Guides:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedApp.relatedGuides.map((g) => (
                      <button
                        key={g.id}
                        onClick={() => {
                          setSelectedApp(null);
                          onNavigateToGuide?.(g.id);
                        }}
                        className="inline-flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs px-3 py-1.5 rounded-lg font-semibold transition"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{g.titleEn}</span>
                        <ExternalLink className="w-3 h-3 text-emerald-600" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* AI Context Prompts */}
              <div className="bg-emerald-950 text-white p-4 rounded-xl space-y-2">
                <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-400" /> Ask PakGuide AI About This App:
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedApp.aiQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setSelectedApp(null);
                        onAskAi?.(q);
                      }}
                      className="text-xs bg-emerald-900/80 hover:bg-emerald-800 text-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-700 transition flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3 h-3 text-emerald-300 shrink-0" />
                      <span>{q}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Trust Metadata Footer */}
              <div className="bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400 space-y-1">
                <div className="flex items-center justify-between font-bold text-slate-800 dark:text-slate-200">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" /> Official Source: {selectedApp.trustMetadata.officialSource}
                  </span>
                  <span className="font-mono">{selectedApp.trustMetadata.versionNumber}</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span>Last Verified: {selectedApp.trustMetadata.lastVerifiedDate}</span>
                  <span>Scope: {selectedApp.trustMetadata.scope}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedApp(null)}
                className="px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: VERIFIED HELPLINE MODAL */}
      {selectedHelpline && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 dark:border-slate-800 my-8 max-h-[90vh] overflow-y-auto text-slate-900 dark:text-white">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <span className="px-2.5 py-0.5 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold text-xs rounded-full">
                  {selectedHelpline.coverageAreaEn} &bull; {selectedHelpline.availabilityEn}
                </span>
                <h3 className="text-2xl font-black mt-1">{selectedHelpline.departmentEn}</h3>
                <p className="text-sm text-emerald-700 dark:text-emerald-400 font-urdu font-bold">
                  {selectedHelpline.departmentUr}
                </p>
              </div>
              <button
                onClick={() => setSelectedHelpline(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold text-xl px-2"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm">
              {/* Emergency Banner */}
              <div className="bg-emerald-950 text-white p-5 rounded-2xl flex items-center justify-between shadow-lg">
                <div>
                  <span className="text-xs text-emerald-300 font-bold uppercase tracking-wider block">
                    Verified Emergency Helpline
                  </span>
                  <span className="text-3xl font-black text-emerald-400 font-mono tracking-wider">
                    {selectedHelpline.officialNumber}
                  </span>
                </div>
                <a
                  href={`tel:${selectedHelpline.officialNumber}`}
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm rounded-xl transition flex items-center gap-1.5 shadow-md"
                >
                  <Phone className="w-4 h-4" /> Dial Now
                </a>
              </div>

              {/* When to Call */}
              <div className="space-y-2">
                <h4 className="font-bold text-sm text-emerald-700 dark:text-emerald-400 uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> When Should You Call?
                </h4>
                <ul className="space-y-1.5">
                  {selectedHelpline.whenToCallEn.map((w, idx) => (
                    <li key={idx} className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 text-xs space-y-0.5">
                      <p className="font-medium text-slate-900 dark:text-slate-100">• {w}</p>
                      {selectedHelpline.whenToCallUr[idx] && (
                        <p className="font-urdu text-emerald-800 dark:text-emerald-300 font-semibold text-xs">
                          {selectedHelpline.whenToCallUr[idx]}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Information Required */}
              <div className="space-y-2">
                <h4 className="font-bold text-sm text-amber-700 dark:text-amber-400 uppercase flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-amber-600" /> What Information Should Be Ready?
                </h4>
                <ul className="space-y-1.5">
                  {selectedHelpline.whatInfoReadyEn.map((inf, idx) => (
                    <li key={idx} className="p-2.5 bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 rounded-xl text-xs space-y-0.5">
                      <p className="font-medium text-slate-900 dark:text-slate-100">• {inf}</p>
                      {selectedHelpline.whatInfoReadyUr[idx] && (
                        <p className="font-urdu text-amber-900 dark:text-amber-300 font-semibold text-xs">
                          {selectedHelpline.whatInfoReadyUr[idx]}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* AI Context Prompts */}
              <div className="bg-emerald-950 text-white p-4 rounded-xl space-y-2">
                <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-400" /> Ask PakGuide AI About This Helpline:
                </span>
                <div className="flex flex-wrap gap-2">
                  {getGovAiQuestions(selectedHelpline.departmentEn, "helpline").map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setSelectedHelpline(null);
                        onAskAi?.(q);
                      }}
                      className="text-xs bg-emerald-900/80 hover:bg-emerald-800 text-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-700 transition flex items-center gap-1.5 text-left"
                    >
                      <Sparkles className="w-3 h-3 text-emerald-300 shrink-0" />
                      <span>{q}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Trust Metadata */}
              <div className="bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400 space-y-1">
                <div className="flex items-center justify-between font-bold text-slate-800 dark:text-slate-200">
                  <span>Official Source: {selectedHelpline.trustMetadata.officialSource}</span>
                  <span className="font-mono">{selectedHelpline.trustMetadata.versionNumber}</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span>Last Verified: {selectedHelpline.trustMetadata.lastVerifiedDate}</span>
                  <span>Scope: {selectedHelpline.trustMetadata.scope}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedHelpline(null)}
                className="px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: STEP-BY-STEP SERVICE GUIDE MODAL */}
      {selectedGuide && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 dark:border-slate-800 my-8 max-h-[90vh] overflow-y-auto text-slate-900 dark:text-white">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <span className="px-2.5 py-0.5 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold text-xs rounded-full">
                  {selectedGuide.category} &bull; {selectedGuide.departmentEn}
                </span>
                <h3 className="text-2xl font-black mt-1">{selectedGuide.titleEn}</h3>
                <p className="text-sm text-emerald-700 dark:text-emerald-400 font-urdu font-bold">
                  {selectedGuide.titleUr}
                </p>
              </div>
              <button
                onClick={() => setSelectedGuide(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold text-xl px-2"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6 text-xs sm:text-sm">
              {/* Summary & Processing Time */}
              <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{selectedGuide.shortSummaryEn}</p>
                <p className="font-urdu text-slate-800 dark:text-slate-200 leading-relaxed">{selectedGuide.shortSummaryUr}</p>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  <span>Official Processing Time: {selectedGuide.processingTimeEn}</span>
                  <span className="font-urdu">{selectedGuide.processingTimeUr}</span>
                </div>
              </div>

              {/* Required Documents Checklist */}
              <div className="space-y-2">
                <h4 className="font-bold text-sm text-emerald-700 dark:text-emerald-400 uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Mandatory Required Documents
                </h4>
                <div className="grid grid-cols-1 gap-2">
                  {selectedGuide.requiredDocumentsEn.map((doc, idx) => (
                    <div key={idx} className="p-3 bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/40 rounded-xl space-y-0.5">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">• {doc}</p>
                      {selectedGuide.requiredDocumentsUr[idx] && (
                        <p className="font-urdu text-emerald-800 dark:text-emerald-300 font-bold text-xs">
                          {selectedGuide.requiredDocumentsUr[idx]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Step-by-Step Procedure */}
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-emerald-700 dark:text-emerald-400 uppercase flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-emerald-600" /> Step-by-Step Application Process
                </h4>
                <div className="space-y-3">
                  {selectedGuide.stepByStepProcessEn.map((st) => (
                    <div key={st.stepNumber} className="flex gap-3 p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs">
                      <span className="w-7 h-7 rounded-full bg-emerald-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                        {st.stepNumber}
                      </span>
                      <div className="space-y-1">
                        <h5 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">{st.title}</h5>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{st.detail}</p>
                        {selectedGuide.stepByStepProcessUr[st.stepNumber - 1] && (
                          <div className="pt-1 font-urdu text-emerald-800 dark:text-emerald-300 font-semibold">
                            <strong>{selectedGuide.stepByStepProcessUr[st.stepNumber - 1].title}: </strong>
                            {selectedGuide.stepByStepProcessUr[st.stepNumber - 1].detail}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Fees Table */}
              <div className="space-y-2">
                <h4 className="font-bold text-sm text-emerald-700 dark:text-emerald-400 uppercase">
                  Official Verified Fee Structure
                </h4>
                <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold uppercase">
                      <tr>
                        <th className="p-3">Category</th>
                        <th className="p-3">Fee (PKR)</th>
                        <th className="p-3">Official Delivery Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {selectedGuide.officialFeesEn.map((fee, idx) => (
                        <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="p-3 font-semibold text-slate-900 dark:text-slate-100">{fee.category}</td>
                          <td className="p-3 font-bold text-emerald-600 dark:text-emerald-400">{fee.amountPKR}</td>
                          <td className="p-3 text-slate-600 dark:text-slate-400">{fee.deliveryTime}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Common Mistakes & Practical Tips */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 p-4 rounded-xl space-y-2 text-xs">
                  <h5 className="font-bold text-rose-900 dark:text-rose-300 flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4 text-rose-600" /> Common Mistakes to Avoid
                  </h5>
                  <ul className="space-y-1 text-rose-950 dark:text-rose-200">
                    {selectedGuide.commonMistakesEn.map((m, idx) => (
                      <li key={idx}>• {m}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40 p-4 rounded-xl space-y-2 text-xs">
                  <h5 className="font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Pro Tips
                  </h5>
                  <ul className="space-y-1 text-emerald-950 dark:text-emerald-200">
                    {selectedGuide.practicalTipsEn.map((t, idx) => (
                      <li key={idx}>• {t}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Related Laws Chips */}
              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                  Applicable Statutory Laws:
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedGuide.relatedLaws.map((law, idx) => (
                    <span key={idx} className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3 py-1 rounded-lg text-xs font-semibold">
                      {law}
                    </span>
                  ))}
                </div>
              </div>

              {/* AI Context Prompts */}
              <div className="bg-emerald-950 text-white p-4 rounded-xl space-y-2">
                <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-400" /> Ask PakGuide AI About This Service Guide:
                </span>
                <div className="flex flex-wrap gap-2">
                  {getGovAiQuestions(selectedGuide.titleEn, "guide").map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setSelectedGuide(null);
                        onAskAi?.(q);
                      }}
                      className="text-xs bg-emerald-900/80 hover:bg-emerald-800 text-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-700 transition flex items-center gap-1.5 text-left"
                    >
                      <Sparkles className="w-3 h-3 text-emerald-300 shrink-0" />
                      <span>{q}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Trust Metadata */}
              <div className="bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400 space-y-1">
                <div className="flex items-center justify-between font-bold text-slate-800 dark:text-slate-200">
                  <span>Official Source: {selectedGuide.trustMetadata.officialSource}</span>
                  <span className="font-mono">{selectedGuide.trustMetadata.versionNumber}</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span>Last Verified: {selectedGuide.trustMetadata.lastVerifiedDate}</span>
                  <span>Scope: {selectedGuide.trustMetadata.scope}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedGuide(null)}
                className="px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
