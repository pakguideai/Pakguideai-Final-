import React, { useState, useEffect } from "react";
import {
  CurrentAffairsItem,
  GeneralKnowledgeItem,
  currentAffairsCategories,
  generalKnowledgeCategories,
  currentAffairsData,
  generalKnowledgeData,
  searchCurrentAffairs,
  searchGeneralKnowledge,
  getCurrentAffairsById,
  getGeneralKnowledgeById,
  CurrentAffairsCategory,
  GeneralKnowledgeCategory,
  CurrentAffairsTimeframe
} from "../data/knowledgeBaseData";
import { Language, translations } from "../data/translations";
import { legalDatabase } from "../data/legalDatabase";
import { guidesData } from "../data/guides";
import GeneralKnowledgeReader from "./GeneralKnowledgeReader";
import {
  Globe,
  GraduationCap,
  BookOpen,
  Search,
  Calendar,
  Clock,
  ShieldCheck,
  CheckCircle2,
  FileText,
  HelpCircle,
  Award,
  Filter,
  ArrowLeft,
  ChevronRight,
  Printer,
  Sparkles,
  Layers,
  Check,
  X,
  ExternalLink,
  Tag,
  AlertCircle,
  Share2,
  Bookmark
} from "lucide-react";

interface KnowledgeBaseProps {
  lang: Language;
  onNavigateToGuide?: (id: string) => void;
  onNavigateToStatute?: (id: string) => void;
  onNavigateToTab?: (tab: string) => void;
  onAskAi?: (prompt: string) => void;
  initialArticleId?: string | null;
  initialType?: "ca" | "gk" | null;
  bookmarks?: string[];
  onToggleBookmark?: (id: string) => void;
}

export default function KnowledgeBase({
  lang,
  onNavigateToGuide,
  onNavigateToStatute,
  onNavigateToTab,
  onAskAi,
  initialArticleId,
  initialType,
  bookmarks = [],
  onToggleBookmark
}: KnowledgeBaseProps) {
  const [activeMainTab, setActiveMainTab] = useState<"ca" | "gk">(initialType || "ca");
  const [selectedCaCategory, setSelectedCaCategory] = useState<string>("all");
  const [selectedGkCategory, setSelectedGkCategory] = useState<string>("all");
  const [selectedTimeframe, setSelectedTimeframe] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCaId, setSelectedCaId] = useState<string | null>(initialType === "ca" ? initialArticleId || null : null);
  const [selectedGkId, setSelectedGkId] = useState<string | null>(initialType === "gk" ? initialArticleId || null : null);
  
  // MCQ state
  const [userMcqAnswers, setUserMcqAnswers] = useState<Record<string, number>>({});
  const [showMcqFeedback, setShowMcqFeedback] = useState<Record<string, boolean>>({});

  const t = translations[lang];

  useEffect(() => {
    if (initialArticleId) {
      if (initialType === "gk") {
        setActiveMainTab("gk");
        setSelectedGkId(initialArticleId);
        setSelectedCaId(null);
      } else {
        setActiveMainTab("ca");
        setSelectedCaId(initialArticleId);
        setSelectedGkId(null);
      }
    }
  }, [initialArticleId, initialType]);

  const activeCaItem = selectedCaId ? getCurrentAffairsById(selectedCaId) : null;
  const activeGkItem = selectedGkId ? getGeneralKnowledgeById(selectedGkId) : null;

  // Filtered Current Affairs
  const filteredCaList = searchCurrentAffairs(searchQuery, lang).filter(item => {
    const matchesCat = selectedCaCategory === "all" || item.category === selectedCaCategory;
    const matchesTime = selectedTimeframe === "all" || item.timeframe === selectedTimeframe;
    return matchesCat && matchesTime;
  });

  // Filtered General Knowledge
  const filteredGkList = searchGeneralKnowledge(searchQuery, lang).filter(item => {
    const matchesCat = selectedGkCategory === "all" || item.category === selectedGkCategory;
    return matchesCat;
  });

  const handleMcqSelect = (mcqId: string, optionIdx: number) => {
    setUserMcqAnswers(prev => ({ ...prev, [mcqId]: optionIdx }));
    setShowMcqFeedback(prev => ({ ...prev, [mcqId]: true }));
  };

  const handlePrint = () => {
    window.print();
  };

  const getTimeframeBadge = (tf: CurrentAffairsTimeframe) => {
    switch (tf) {
      case "daily": return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800";
      case "weekly": return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-300 dark:border-blue-800";
      case "monthly": return "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-300 dark:border-purple-800";
      case "yearly": return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-300 dark:border-amber-800";
      default: return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300";
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8" id="knowledge-base-container">
      
      {/* Policy & Fact Assurance Banner */}
      <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 print:hidden">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 shrink-0">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-black text-emerald-950 dark:text-emerald-200 uppercase tracking-wide">
              {lang === "ur" ? "تعلیمی اور تصدیق شدہ معروضی معلومات" : "Verified Educational Knowledge Standard"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed mt-0.5">
              {lang === "ur"
                ? "تمام مواد باضابطہ سرکاری گزٹ، عدالتی فیصلوں اور تسلیم شدہ ماخذات سے حاصل کیا گیا ہے۔ افواہوں، غیر تصدیق شدہ دعوئوں اور ذاتی آرائیوں سے مکمل پرہیز کیا گیا ہے۔"
                : "All articles adhere strictly to verified, fact-checked educational standards sourced from official gazettes, court orders, and public institution publications."}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white font-black text-xs uppercase tracking-wider shrink-0 shadow-sm">
          <CheckCircle2 className="h-4 w-4" />
          100% Fact Verified
        </span>
      </div>

      {/* Main Module Navigation Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800 print:hidden">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="p-2 rounded-xl bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/10">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              {lang === "ur" ? "حالاتِ حاضرہ و معلوماتِ عامہ سنٹر" : "Current Affairs & General Knowledge Hub"}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            {lang === "ur" ? "قومی و بین الاقوامی معلومات کا تعلیمی مرکز" : "Pakistan Current Affairs & Knowledge Management Center"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-3xl">
            {lang === "ur"
              ? "شہریوں، پولیس افسران، قانون کے طلباء اور تمام امتحانات برائے تیاری کے لیے اپ ڈیٹ شدہ معروضی معلومات، نکتہ وار خلاصے اور مشقی سوالات۔"
              : "Structured current events, daily summaries, CSS/PPSC/FPSC exam topics, constitutional timelines, and interactive MCQs."}
          </p>
        </div>

        {/* Back Button if Reading an Article */}
        {(activeCaItem || activeGkItem) && (
          <button
            onClick={() => { setSelectedCaId(null); setSelectedGkId(null); }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/80 transition-all shrink-0 self-start md:self-center shadow-sm"
          >
            <ArrowLeft className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span>{lang === "ur" ? "تمام مضامین کا فہرست دیکھیں" : "Back to Catalog"}</span>
          </button>
        )}
      </div>

      {/* CATALOG VIEW: If no active article selected */}
      {!activeCaItem && !activeGkItem && (
        <div className="space-y-8">
          
          {/* Main Module Switcher Tabs (Current Affairs vs General Knowledge) */}
          <div className="flex border-b border-slate-200 dark:border-slate-800 gap-4 sm:gap-8 overflow-x-auto print:hidden">
            <button
              onClick={() => { setActiveMainTab("ca"); setSearchQuery(""); }}
              className={`pb-4 px-2 text-sm sm:text-base font-extrabold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                activeMainTab === "ca"
                  ? "border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-400"
                  : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              <Globe className="h-5 w-5" />
              <span>{lang === "ur" ? "حالاتِ حاضرہ (Current Affairs)" : "Current Affairs Hub"}</span>
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                {currentAffairsData.length}
              </span>
            </button>

            <button
              onClick={() => { setActiveMainTab("gk"); setSearchQuery(""); }}
              className={`pb-4 px-2 text-sm sm:text-base font-extrabold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                activeMainTab === "gk"
                  ? "border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-400"
                  : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              <BookOpen className="h-5 w-5" />
              <span>{lang === "ur" ? "معلوماتِ عامہ (General Knowledge)" : "General Knowledge Hub"}</span>
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
                {generalKnowledgeData.length}
              </span>
            </button>
          </div>

          {/* Search Bar & Filters Controls */}
          <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            
            {/* Search Input Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  activeMainTab === "ca"
                    ? (lang === "ur" ? "تلاش کریں: سپریم کورٹ, پولیس, سمارٹ پولسنگ, اسٹیٹ بینک, پیکا ایکٹ, کلائمیٹ..." : "Search Current Affairs: Supreme Court, Police SIPS, SBP Policy, PECA, Climate...")
                    : (lang === "ur" ? "تلاش کریں: آئین 1973ء, جغرافیہ, اقوامِ متحدہ, اسلامی فقہ, کمپیوٹر بٹس..." : "Search General Knowledge: Constitution 1973, Rivers, UN ICJ, Fiqh Shariah, Computer...")
                }
                className="w-full pl-12 pr-4 py-3 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-3.5 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  {lang === "ur" ? "صاف کریں" : "Clear"}
                </button>
              )}
            </div>

            {/* Sub-Filters for Current Affairs (Cadence + Categories) */}
            {activeMainTab === "ca" && (
              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                
                {/* Cadence Pills */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
                  <span className="font-bold text-slate-400 shrink-0 text-[11px] uppercase tracking-wider">
                    {lang === "ur" ? "دورانیہ:" : "Cadence:"}
                  </span>
                  {[
                    { id: "all", label: lang === "ur" ? "تمام اپ ڈیٹس" : "All Cadences" },
                    { id: "daily", label: lang === "ur" ? "روزانہ (Daily)" : "Daily Updates" },
                    { id: "weekly", label: lang === "ur" ? "ہفتہ وار (Weekly)" : "Weekly Summaries" },
                    { id: "monthly", label: lang === "ur" ? "ماہانہ (Monthly)" : "Monthly Summaries" },
                    { id: "yearly", label: lang === "ur" ? "سالانہ آرکائیو" : "Yearly Archives" },
                  ].map((tf) => (
                    <button
                      key={tf.id}
                      onClick={() => setSelectedTimeframe(tf.id)}
                      className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap transition-all ${
                        selectedTimeframe === tf.id
                          ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                      }`}
                    >
                      {tf.label}
                    </button>
                  ))}
                </div>

                {/* Categories Pills */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
                  <span className="font-bold text-slate-400 shrink-0 text-[11px] uppercase tracking-wider">
                    {lang === "ur" ? "کیٹیگری:" : "Category:"}
                  </span>
                  <button
                    onClick={() => setSelectedCaCategory("all")}
                    className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap transition-all ${
                      selectedCaCategory === "all"
                        ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                    }`}
                  >
                    {lang === "ur" ? "تمام کیٹیگریز" : "All Categories"}
                  </button>
                  {currentAffairsCategories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCaCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap transition-all ${
                        selectedCaCategory === cat.id
                          ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                      }`}
                    >
                      {lang === "ur" ? cat.labelUr : cat.labelEn}
                    </button>
                  ))}
                </div>

              </div>
            )}

            {/* Sub-Filters for General Knowledge Categories */}
            {activeMainTab === "gk" && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="font-bold text-slate-400 shrink-0 text-[11px] uppercase tracking-wider">
                  {lang === "ur" ? "موضوع:" : "Topic:"}
                </span>
                <button
                  onClick={() => setSelectedGkCategory("all")}
                  className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap transition-all ${
                    selectedGkCategory === "all"
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                  }`}
                >
                  {lang === "ur" ? "تمام موضوعات" : "All Topics"}
                </button>
                {generalKnowledgeCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedGkCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap transition-all ${
                      selectedGkCategory === cat.id
                        ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                    }`}
                  >
                    {lang === "ur" ? cat.labelUr : cat.labelEn}
                  </button>
                ))}
              </div>
            )}

          </div>

          {/* CURRENT AFFAIRS GRID */}
          {activeMainTab === "ca" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCaList.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedCaId(item.id)}
                  className="group cursor-pointer rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md hover:border-emerald-500/50 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${getTimeframeBadge(item.timeframe)}`}>
                        {item.timeframe.toUpperCase()} UPDATE
                      </span>
                      <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                        <Calendar className="h-3 w-3 text-emerald-500" />
                        <span>{item.date}</span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold">
                          {item.version}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-base font-black text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                      {lang === "ur" ? item.titleUr : item.title}
                    </h3>

                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                      {lang === "ur" ? item.summaryUr : item.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {lang === "ur" ? "مصدقہ تعلیمی مضمون" : "Verified Source"}
                    </span>
                    <span className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:text-emerald-600 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-950/40 transition-colors shrink-0">
                      <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* GENERAL KNOWLEDGE GRID */}
          {activeMainTab === "gk" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredGkList.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    setSelectedGkId(item.id);
                    window.location.hash = `#/gk/${item.id}`;
                  }}
                  className="group cursor-pointer rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md hover:border-emerald-500/50 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                        {item.category.replace("_", " ")}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400 font-bold">
                        {item.version}
                      </span>
                    </div>

                    <h3 className="text-base font-black text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                      {lang === "ur" ? item.titleUr : item.title}
                    </h3>

                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                      {lang === "ur" ? item.summaryUr : item.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <Award className="h-3.5 w-3.5" />
                      {lang === "ur" ? "تمرینی و امتحانی مواد" : "Exam Topic & MCQs"}
                    </span>
                    <span className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:text-emerald-600 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-950/40 transition-colors shrink-0">
                      <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Empty Search States */}
          {((activeMainTab === "ca" && filteredCaList.length === 0) || (activeMainTab === "gk" && filteredGkList.length === 0)) && (
            <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 space-y-3">
              <Search className="h-10 w-10 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
                {lang === "ur" ? "کوئی متعلقہ تعلیمی مضمون نہیں ملا" : "No matching knowledge articles found"}
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                {lang === "ur"
                  ? "تلاش کا لفظ تبدیل کریں یا کیٹیگری کی فلٹر کو تمام موضوعات پر سیٹ کریں۔"
                  : "Try searching with keywords like Supreme Court, Constitution, Police, or Computer."}
              </p>
              <button
                onClick={() => { setSearchQuery(""); setSelectedCaCategory("all"); setSelectedGkCategory("all"); setSelectedTimeframe("all"); }}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors"
              >
                {lang === "ur" ? "تمام مضامین کا فہرست دکھائیں" : "Reset Filters"}
              </button>
            </div>
          )}

        </div>
      )}

      {/* ARTICLE READER VIEW: GENERAL KNOWLEDGE DEDICATED READER */}
      {activeGkItem ? (
        <GeneralKnowledgeReader
          item={activeGkItem}
          onNavigateToGk={(id) => {
            setSelectedGkId(id);
            window.location.hash = `#/gk/${id}`;
          }}
          onNavigateToGuide={onNavigateToGuide}
          onNavigateToStatute={onNavigateToStatute}
          onNavigateToTab={onNavigateToTab || (() => {})}
          onAskAi={onAskAi || (() => {})}
          lang={lang}
          bookmarks={bookmarks}
          onToggleBookmark={onToggleBookmark}
        />
      ) : activeCaItem ? (
        <div className="space-y-8">
          
          {/* Active CA Article Header Card */}
          {(() => {
            const item = (activeCaItem || activeGkItem)!;
            const isCa = !!activeCaItem;

            return (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
                
                {/* Top Action & Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
                      {isCa ? "CURRENT AFFAIRS" : "GENERAL KNOWLEDGE"}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {item.category.replace("_", " ").toUpperCase()}
                    </span>
                    {item.isVerifiedFact && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-600 text-white">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        100% Fact Verified
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 print:hidden">
                    <button
                      onClick={handlePrint}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 text-xs font-bold transition-all"
                    >
                      <Printer className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span>{t.printGuide}</span>
                    </button>
                  </div>
                </div>

                {/* Article Titles */}
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                    {lang === "ur" ? item.titleUr : item.title}
                  </h1>
                  {item.titleRomanUr && (
                    <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold mt-1">
                      {item.titleRomanUr}
                    </p>
                  )}
                </div>

                {/* Metadata Details Box */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">{lang === "ur" ? "تاریخِ اشاعت" : "Publish Date"}</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{item.date}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">{lang === "ur" ? "آخری ترمیم" : "Last Updated"}</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{item.lastUpdated}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">{lang === "ur" ? "ورژن" : "Version"}</span>
                    <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{item.version}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">{lang === "ur" ? "مصدقہ ماخذ" : "Source Reference"}</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300 truncate block">
                      {lang === "ur" ? item.sourceReferenceUr : item.sourceReference}
                    </span>
                  </div>
                </div>

                {/* Article Summary Box */}
                <div className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4" />
                    {lang === "ur" ? "تعلیمی خلاصہ (Executive Summary)" : "Executive Summary"}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    {lang === "ur" ? item.summaryUr : item.summary}
                  </p>
                </div>

                {/* Key Points (Bulleted) */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    {lang === "ur" ? "بنیادی تعلیمی نکات" : "Key Bulleted Points"}
                  </h3>
                  <ul className="grid grid-cols-1 gap-2.5">
                    {(lang === "ur" ? item.keyPointsUr : item.keyPoints).map((point, idx) => (
                      <li key={idx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-3">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white font-bold text-[10px] shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Important Facts Callout */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                    <Tag className="h-4 w-4 text-blue-600" />
                    {lang === "ur" ? "اہم معروضی حقائق (Important Verified Facts)" : "Important Verified Facts"}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(lang === "ur" ? item.importantFactsUr : item.importantFacts).map((fact, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/40 text-xs text-slate-800 dark:text-slate-200 flex items-start gap-2.5">
                        <Check className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                        <span className="leading-relaxed font-semibold">{fact}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive FAQs Accordion */}
                {item.faqs.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                      <HelpCircle className="h-4 w-4 text-purple-600" />
                      {lang === "ur" ? "اکثر پوچھے گئے تعلیمی سوالات" : "Frequently Asked Questions (FAQs)"}
                    </h3>
                    <div className="space-y-2">
                      {item.faqs.map((faq, idx) => (
                        <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1.5">
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <span className="text-purple-600 dark:text-purple-400">Q:</span>
                            {lang === "ur" ? faq.questionUr : faq.question}
                          </h4>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pl-5">
                            {lang === "ur" ? faq.answerUr : faq.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Interactive Practice MCQs */}
                {item.mcqs.length > 0 && (
                  <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/30">
                      <h3 className="text-xs font-bold text-purple-800 dark:text-purple-400 uppercase tracking-wider">
                        {lang === "ur" ? "تمرینی معروضی سوالات (Practice MCQs)" : "Practice MCQs & Self-Assessment"}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                        {lang === "ur"
                          ? "سی ایس ایس، پی پی ایس سی، ایف پی ایس سی اور پولیس امتحان کی تیاری کے لیے فوراً جواب پر کلک کر کے جانچ کریں۔"
                          : "Test your knowledge for competitive exams with instant feedback and explanations."}
                      </p>
                    </div>

                    <div className="space-y-4">
                      {item.mcqs.map((mcq, mcqIdx) => {
                        const selectedOpt = userMcqAnswers[mcq.id];
                        const showFeedback = showMcqFeedback[mcq.id];

                        return (
                          <div key={mcq.id} className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3">
                            <div className="flex items-start gap-3">
                              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-purple-600 text-white font-bold text-[10px] shrink-0 mt-0.5">
                                {mcqIdx + 1}
                              </span>
                              <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-relaxed">
                                {lang === "ur" ? mcq.questionUr : mcq.question}
                              </h4>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                              {(lang === "ur" ? mcq.optionsUr : mcq.options).map((opt, optIdx) => {
                                const isSelected = selectedOpt === optIdx;
                                const isCorrect = optIdx === mcq.answerIndex;

                                let btnStyle = "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100";
                                if (showFeedback) {
                                  if (isCorrect) {
                                    btnStyle = "bg-emerald-500/10 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-bold";
                                  } else if (isSelected && !isCorrect) {
                                    btnStyle = "bg-rose-500/10 border-rose-500 text-rose-700 dark:text-rose-300 font-bold";
                                  }
                                }

                                return (
                                  <button
                                    key={optIdx}
                                    onClick={() => handleMcqSelect(mcq.id, optIdx)}
                                    className={`p-2.5 rounded-lg border text-left text-xs transition-all flex items-center justify-between ${btnStyle}`}
                                  >
                                    <span>{opt}</span>
                                    {showFeedback && isCorrect && <Check className="h-4 w-4 text-emerald-500 shrink-0" />}
                                    {showFeedback && isSelected && !isCorrect && <X className="h-4 w-4 text-rose-500 shrink-0" />}
                                  </button>
                                );
                              })}
                            </div>

                            {showFeedback && (
                              <div className="p-3 rounded-lg bg-white dark:bg-slate-900 text-xs text-slate-700 dark:text-slate-300 border-l-4 border-purple-500">
                                <strong className="text-purple-700 dark:text-purple-400 font-bold block mb-0.5">
                                  {lang === "ur" ? "وضاحت: " : "Explanation: "}
                                </strong>
                                <p>{lang === "ur" ? mcq.explanationUr : mcq.explanation}</p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Related Guides & Statutes Cross Links */}
                {(item.relatedGuideIds?.length || item.relatedStatuteIds?.length) ? (
                  <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {lang === "ur" ? "مربوط قانونی گائیڈز اور دفعات" : "Cross-Referenced Guides & Statutes"}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {item.relatedGuideIds?.map((guideId) => {
                        const guide = guidesData.find(g => g.id === guideId);
                        if (!guide) return null;
                        return (
                          <button
                            key={guide.id}
                            onClick={() => onNavigateToGuide && onNavigateToGuide(guide.id)}
                            className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 hover:border-emerald-500 transition-all text-left flex justify-between items-center group"
                          >
                            <div>
                              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase">
                                Legal Guide
                              </span>
                              <h5 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-500">
                                {guide.title}
                              </h5>
                            </div>
                            <ChevronRight className="h-4 w-4 text-slate-400 group-hover:translate-x-1 transition-transform shrink-0" />
                          </button>
                        );
                      })}

                      {item.relatedStatuteIds?.map((statuteId) => {
                        const stat = legalDatabase.find(s => s.id === statuteId);
                        if (!stat) return null;
                        return (
                          <button
                            key={stat.id}
                            onClick={() => onNavigateToStatute && onNavigateToStatute(stat.id)}
                            className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 hover:border-emerald-500 transition-all text-left flex justify-between items-center group"
                          >
                            <div>
                              <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase">
                                {stat.section}
                              </span>
                              <h5 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-500">
                                {lang === "ur" && stat.titleUr ? stat.titleUr : stat.title}
                              </h5>
                            </div>
                            <ChevronRight className="h-4 w-4 text-slate-400 group-hover:translate-x-1 transition-transform shrink-0" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

              </div>
            );
          })()}

        </div>
      ) : null}

    </div>
  );
}
