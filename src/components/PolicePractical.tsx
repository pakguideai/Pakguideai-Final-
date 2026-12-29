import React, { useState, useEffect } from "react";
import {
  policePracticalDocuments,
  PolicePracticalDocument,
  getPolicePracticalDocumentById,
  searchPolicePracticalDocuments,
  POLICE_PRACTICAL_TOP_SECTIONS,
  PoliceTopSection
} from "../data/policePracticalData";
import { guidesData } from "../data/guides";
import { legalDatabase } from "../data/legalDatabase";
import { Language, translations } from "../data/translations";
import {
  Shield,
  FileText,
  FileCode,
  Gavel,
  BookOpen,
  Search,
  Printer,
  HelpCircle,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  Info,
  Sparkles,
  Layers,
  Compass,
  Eye,
  Bookmark,
  Share2,
  Clock,
  User,
  Scale,
  FileCheck,
  ClipboardList,
  Check,
  X,
  Image as ImageIcon
} from "lucide-react";

interface PolicePracticalProps {
  lang: Language;
  onNavigateToGuide?: (id: string) => void;
  onNavigateToStatute?: (id: string) => void;
  onNavigateToTab?: (tab: string) => void;
  initialDocId?: string | null;
}

export default function PolicePractical({
  lang,
  onNavigateToGuide,
  onNavigateToStatute,
  onNavigateToTab,
  initialDocId
}: PolicePracticalProps) {
  const [selectedDocId, setSelectedDocId] = useState<string | null>(initialDocId || null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showTopSections, setShowTopSections] = useState<boolean>(true);
  const [expandedSectionCode, setExpandedSectionCode] = useState<string | null>(null);
  const [activeSubTab, setActiveSubTab] = useState<"sample" | "breakdown" | "flowchart" | "tips" | "mcqs" | "related">("sample");
  const [userMcqAnswers, setUserMcqAnswers] = useState<Record<string, number>>({});
  const [showMcqFeedback, setShowMcqFeedback] = useState<Record<string, boolean>>({});

  const t = translations[lang];

  useEffect(() => {
    if (initialDocId) {
      setSelectedDocId(initialDocId);
    }
  }, [initialDocId]);

  // Filter documents based on search query & category
  const filteredDocs = searchPolicePracticalDocuments(searchQuery, lang).filter(doc => {
    if (selectedCategory === "all") return true;
    return doc.category === selectedCategory;
  });

  const activeDoc = selectedDocId ? getPolicePracticalDocumentById(selectedDocId) : null;

  const handlePrint = () => {
    window.print();
  };

  const handleMcqSelect = (mcqId: string, optionIdx: number) => {
    setUserMcqAnswers(prev => ({ ...prev, [mcqId]: optionIdx }));
    setShowMcqFeedback(prev => ({ ...prev, [mcqId]: true }));
  };

  const getCategoryBadgeColor = (cat: string) => {
    switch (cat) {
      case "registration": return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800";
      case "investigation": return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800";
      case "evidence": return "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800";
      case "custody": return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800";
      case "court_submission": return "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800";
      case "office_work": return "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800";
      default: return "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200";
    }
  };

  const categories = [
    { id: "all", label: lang === "ur" ? "تمام دستاویزات" : "All Documents" },
    { id: "registration", label: lang === "ur" ? "رجسٹریشن و ایف آئی آر" : "Registration & FIR" },
    { id: "investigation", label: lang === "ur" ? "تفتیش و ضمنی" : "Investigation & Diaries" },
    { id: "evidence", label: lang === "ur" ? "شواہد و برآمدگی" : "Evidence & Recovery" },
    { id: "custody", label: lang === "ur" ? "گرفتاری و ریمانڈ" : "Custody & Remand" },
    { id: "court_submission", label: lang === "ur" ? "چالان و عدالتی پیشی" : "Challan & Court" },
    { id: "office_work", label: lang === "ur" ? "روزنامچہ و دفتری امور" : "Office Work & Registers" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8" id="police-practical-container">
      
      {/* Policy Watermark Banner */}
      <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 print:hidden">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-400 shrink-0">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-black text-amber-900 dark:text-amber-200 uppercase tracking-wide">
              {lang === "ur" ? "تعلیمی پالیسی اور وضاحت" : "Educational Policy Disclaimer"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed mt-0.5">
              {lang === "ur"
                ? "تمام نمونہ جات صرف تعلیمی و تدریسی مقاصد کے لیے خود تخلیق کیے گئے ہیں۔ کسی سرکاری فارم، اصل ایف آئی آر یا حقیقی شہری کے ڈیٹا کو استعمال یا کاپی نہیں کیا گیا۔"
                : "All documents are strictly Educational Samples crafted for study and training purposes. No official government forms, real FIRs, or real citizen data are reproduced."}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider shrink-0 shadow-sm">
          <Shield className="h-4 w-4" />
          Educational Sample Only
        </span>
      </div>

      {/* Main Module Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800 print:hidden">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="p-2 rounded-xl bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/10">
              <Shield className="h-5 w-5" />
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              {lang === "ur" ? "پولیس عملی کام و دفتری امور" : "Police Practical Learning Center"}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            {lang === "ur" ? "پولیس عملی کام اور کیس فائلوں کی تعلیمی رہنما" : "Police Practical Work & Educational Sample Files"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-3xl">
            {lang === "ur"
              ? "شہریوں، پولیس افسران، قانون کے طلباء اور حُکام کے لیے ایف آئی آر، چالان، ضمنی، فَرْد برآمدگی اور روزنامچہ کے باقاعدہ فیلڈ وار تعلیمی نمونے اور طریقہ کار۔"
              : "Practical field workflows, sample document breakdowns, step-by-step guides, interactive diagrams, and practice MCQs for students, officers, and citizens."}
          </p>
        </div>

        {selectedDocId && (
          <button
            onClick={() => setSelectedDocId(null)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 transition-all shrink-0 self-start md:self-center shadow-sm"
          >
            <ArrowLeft className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span>{lang === "ur" ? "تمام دستاویزات دیکھیں" : "Back to All Modules"}</span>
          </button>
        )}
      </div>

      {/* VIEW MODE 1: DOCUMENT CATALOG & SEARCH (If no active doc selected) */}
      {!activeDoc && (
        <div className="space-y-6">
          
          {/* Search & Category Filter Controls */}
          <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            
            {/* Search Input Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === "ur"
                    ? "تلاش کریں: ایف آئی آر, چالان, ضمنی, فرد برآمدگی, نقشہ موقع, 173, ریمانڈ..."
                    : "Search sample docs: FIR, Challan 173, Zimni, Recovery Memo, Site Plan, Inquest, Remand..."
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

            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat.id
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

          </div>

          {/* Top-Level Sections Architecture (A to Q Roadmap) */}
          <div className="rounded-2xl bg-slate-900 text-white border border-slate-800 p-5 sm:p-6 shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
                  <Layers className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white uppercase tracking-wide">
                    {lang === "ur" ? "پولیس عملی کام - بنیادی ۱۷ شعبہ جات (Top-Level Architecture A–Q)" : "Police Practical Work — Top-Level Architecture (Sections A to Q)"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {lang === "ur"
                      ? "پاکستانی پولیس کے عملی کام کے تمام ۱۷ شعبہ جات کا ڈھانچہ اور رہنمائی نوٹس۔"
                      : "Comprehensive structural map covering all 17 core domains of police practical work in Pakistan."}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowTopSections(!showTopSections)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 transition-colors flex items-center gap-1.5"
              >
                <span>{showTopSections ? (lang === "ur" ? "اخفا" : "Collapse") : (lang === "ur" ? "دیکھیں" : "Expand All")}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${showTopSections ? "rotate-180" : ""}`} />
              </button>
            </div>

            {showTopSections && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
                {POLICE_PRACTICAL_TOP_SECTIONS.map((sec) => {
                  const isExpanded = expandedSectionCode === sec.code;
                  const hasDocs = sec.implementedDocIds.length > 0;

                  return (
                    <div
                      key={sec.code}
                      className={`p-4 rounded-xl border transition-all ${
                        hasDocs
                          ? "bg-slate-800/90 border-emerald-500/40 hover:border-emerald-400"
                          : "bg-slate-800/40 border-slate-750 opacity-90"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300 font-mono font-black text-xs border border-emerald-500/30 shrink-0">
                            {sec.code}
                          </span>
                          <h4 className="text-xs font-black text-white">
                            {lang === "ur" ? sec.titleUr : sec.title}
                          </h4>
                        </div>
                        {hasDocs && (
                          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold border border-emerald-500/30 shrink-0">
                            Active Guide
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                        {lang === "ur" ? sec.descriptionUr : sec.description}
                      </p>

                      {/* Implemented doc quick links */}
                      {hasDocs && (
                        <div className="mt-3 pt-2.5 border-t border-slate-700/80 flex flex-wrap gap-1.5">
                          {sec.implementedDocIds.map((docId) => {
                            const doc = getPolicePracticalDocumentById(docId);
                            if (!doc) return null;
                            return (
                              <button
                                key={docId}
                                onClick={() => setSelectedDocId(docId)}
                                className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] transition-colors flex items-center gap-1 shadow-sm"
                              >
                                <span>{lang === "ur" ? doc.titleUr : doc.title}</span>
                                <ChevronRight className="h-3 w-3" />
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* Expand Subtopics Button */}
                      <button
                        onClick={() => setExpandedSectionCode(isExpanded ? null : sec.code)}
                        className="mt-2.5 text-[10px] font-bold text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1"
                      >
                        <span>{isExpanded ? (lang === "ur" ? "ذیلی عنوانات چھپائیں" : "Hide subtopics") : (lang === "ur" ? "ذیلی عنوانات دیکھیں" : "View planned subtopics")}</span>
                        <ChevronDown className={`h-3 w-3 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                      </button>

                      {isExpanded && sec.plannedSubtopics.length > 0 && (
                        <ul className="mt-2 space-y-1.5 pt-2 border-t border-slate-700/60 text-[11px]">
                          {sec.plannedSubtopics.map((sub, sIdx) => (
                            <li key={sIdx} className="p-2 rounded bg-slate-900/60 text-slate-300 border border-slate-800">
                              <strong className="text-emerald-400 font-bold block">{lang === "ur" ? sub.titleUr : sub.title}</strong>
                              <span className="text-[10px] text-slate-400">{lang === "ur" ? sub.descriptionUr : sub.description}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Document Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocs.map((doc) => (
              <div
                key={doc.id}
                onClick={() => setSelectedDocId(doc.id)}
                className="group cursor-pointer rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md hover:border-emerald-500/50 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${getCategoryBadgeColor(doc.category)}`}>
                      {doc.category.replace("_", " ")}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500">
                      Educational Sample
                    </span>
                  </div>

                  <h3 className="text-base font-black text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                    {lang === "ur" ? doc.titleUr : doc.title}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {lang === "ur" ? doc.purposeUr : doc.purpose}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] font-mono font-semibold text-emerald-600 dark:text-emerald-400 truncate max-w-[200px]">
                    {lang === "ur" ? doc.relevantLawUr : doc.relevantLaw}
                  </span>
                  <span className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:text-emerald-600 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-950/40 transition-colors shrink-0">
                    <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filteredDocs.length === 0 && (
            <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 space-y-3">
              <Search className="h-10 w-10 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
                {lang === "ur" ? "کوئی متعلقہ تعلیمی دستاویز نہیں ملی" : "No matching educational documents found"}
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                {lang === "ur"
                  ? "براہ کرم تلاش کا لفظ تبدیل کریں یا کیٹیگری کی فلٹر کو تمام دستاویزات پر سیٹ کریں۔"
                  : "Try searching with different keywords like FIR, 173, Zimni, Recovery, or Remand."}
              </p>
              <button
                onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors"
              >
                {lang === "ur" ? "تمام دستاویزات دیکھیں" : "Reset Filters"}
              </button>
            </div>
          )}

        </div>
      )}

      {/* VIEW MODE 2: ACTIVE DOCUMENT READER VIEW */}
      {activeDoc && (
        <div className="space-y-8">
          
          {/* Header Card for Active Document */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
            
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getCategoryBadgeColor(activeDoc.category)}`}>
                  {activeDoc.category.replace("_", " ")}
                </span>
                <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                  {lang === "ur" ? activeDoc.relevantLawUr : activeDoc.relevantLaw}
                </span>
              </div>

              <div className="flex items-center gap-2 print:hidden">
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 text-xs font-bold transition-all"
                  title="Print Educational Document"
                >
                  <Printer className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{t.printGuide}</span>
                </button>
              </div>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                {lang === "ur" ? activeDoc.titleUr : activeDoc.title}
              </h1>
              <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400 mt-1">
                {activeDoc.titleRomanUr}
              </p>
            </div>

            {/* Quick Metadata Box */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">{lang === "ur" ? "مقصد" : "Purpose"}</span>
                <p className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5 leading-snug">
                  {lang === "ur" ? activeDoc.purposeUr : activeDoc.purpose}
                </p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">{lang === "ur" ? "کب استعمال ہوتا ہے" : "When Used"}</span>
                <p className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5 leading-snug">
                  {lang === "ur" ? activeDoc.whenUsedUr : activeDoc.whenUsed}
                </p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">{lang === "ur" ? "مسئول عہدیدار / کردار" : "Responsible Role"}</span>
                <p className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5 leading-snug">
                  {activeDoc.responsibleRole ? (lang === "ur" ? activeDoc.responsibleRoleUr : activeDoc.responsibleRole) : (lang === "ur" ? activeDoc.whoPreparesUr : activeDoc.whoPrepares)}
                </p>
              </div>
            </div>

            {/* Law vs Practice (Statute vs Practical Field Comparison) */}
            {activeDoc.lawVsPractice && (
              <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 text-white border border-slate-800 shadow-md space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Scale className="h-5 w-5 text-emerald-400" />
                    <h3 className="text-sm font-black text-emerald-400 uppercase tracking-wide">
                      {lang === "ur" ? "قانون بمقابلہ عملی طریقہ کار (Statute vs Practice)" : "Statute Law vs Practical Field Work"}
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
                    Jurisdiction: {activeDoc.jurisdiction || "Pakistan"}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  {/* Law Column */}
                  <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 block">
                      {lang === "ur" ? "قانونی تقاضا (Statutory Law)" : "Statutory Law Requirement"}
                    </span>
                    <p className="text-slate-300 leading-relaxed">
                      {lang === "ur" ? activeDoc.lawVsPractice.lawUr : activeDoc.lawVsPractice.law}
                    </p>
                  </div>

                  {/* Practice Column */}
                  <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 block">
                      {lang === "ur" ? "تھانہ جاتی عملی روایت (Police Practice)" : "Common Police Field Practice"}
                    </span>
                    <p className="text-slate-300 leading-relaxed">
                      {lang === "ur" ? activeDoc.lawVsPractice.practiceUr : activeDoc.lawVsPractice.practice}
                    </p>
                  </div>
                </div>

                {/* Practical Checklist */}
                {activeDoc.lawVsPractice.checklist && (
                  <div className="pt-2 space-y-2">
                    <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                      <ClipboardList className="h-4 w-4 text-emerald-400" />
                      {lang === "ur" ? "عملی چیک لسٹ برائے کارروائی" : "Practical Action Checklist"}
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {(lang === "ur" && activeDoc.lawVsPractice.checklistUr ? activeDoc.lawVsPractice.checklistUr : activeDoc.lawVsPractice.checklist).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800/80 text-slate-300">
                          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Practical Example */}
                {activeDoc.lawVsPractice.example && (
                  <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-xs text-emerald-200 leading-relaxed">
                    <strong className="font-bold uppercase tracking-wider block text-[10px] text-emerald-400 mb-0.5">
                      {lang === "ur" ? "عملی مثال:" : "Operational Scenario:"}
                    </strong>
                    {lang === "ur" ? activeDoc.lawVsPractice.exampleUr : activeDoc.lawVsPractice.example}
                  </div>
                )}
              </div>
            )}

            {/* Sub-Navigation Tabs */}
            <div className="flex border-b border-slate-200 dark:border-slate-800 gap-2 sm:gap-4 overflow-x-auto print:hidden">
              <button
                onClick={() => setActiveSubTab("sample")}
                className={`pb-3 px-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all whitespace-nowrap ${
                  activeSubTab === "sample"
                    ? "border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-400"
                    : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                <FileCode className="h-4 w-4" />
                <span>{lang === "ur" ? "تعلیمی نمونہ فارم" : "Educational Sample Form"}</span>
              </button>

              <button
                onClick={() => setActiveSubTab("breakdown")}
                className={`pb-3 px-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all whitespace-nowrap ${
                  activeSubTab === "breakdown"
                    ? "border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-400"
                    : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                <Layers className="h-4 w-4" />
                <span>{lang === "ur" ? "مرحلہ وار طریقہ کار" : "Step-by-Step Breakdown"}</span>
              </button>

              <button
                onClick={() => setActiveSubTab("flowchart")}
                className={`pb-3 px-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all whitespace-nowrap ${
                  activeSubTab === "flowchart"
                    ? "border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-400"
                    : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                <Compass className="h-4 w-4" />
                <span>{lang === "ur" ? "فلوچارٹ و وژول میپ" : "Flowchart & Diagram"}</span>
              </button>

              <button
                onClick={() => setActiveSubTab("tips")}
                className={`pb-3 px-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all whitespace-nowrap ${
                  activeSubTab === "tips"
                    ? "border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-400"
                    : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                <AlertTriangle className="h-4 w-4" />
                <span>{lang === "ur" ? "عملی غلطیاں اور مشورے" : "Mistakes & Practical Tips"}</span>
              </button>

              <button
                onClick={() => setActiveSubTab("mcqs")}
                className={`pb-3 px-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all whitespace-nowrap ${
                  activeSubTab === "mcqs"
                    ? "border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-400"
                    : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                <HelpCircle className="h-4 w-4" />
                <span>{lang === "ur" ? "تمرینی سوالات (MCQs)" : "Practice MCQs"}</span>
              </button>

              <button
                onClick={() => setActiveSubTab("related")}
                className={`pb-3 px-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all whitespace-nowrap ${
                  activeSubTab === "related"
                    ? "border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-400"
                    : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                <BookOpen className="h-4 w-4" />
                <span>{lang === "ur" ? "مربوط قوانین و مواد" : "Related Laws & Content"}</span>
              </button>
            </div>

          </div>

          {/* SUB-TAB 1: EDUCATIONAL SAMPLE FORM */}
          {activeSubTab === "sample" && (
            <div className="space-y-6">
              
              {/* Sample Document Canvas */}
              <div className="bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-6">
                
                {/* Diagonal Watermark Badge */}
                <div className="absolute top-4 right-4 rotate-3 bg-amber-500/20 text-amber-800 dark:text-amber-300 px-4 py-1.5 rounded-xl border border-amber-500/40 font-black text-xs uppercase tracking-widest pointer-events-none">
                  ★ EDUCATIONAL SAMPLE ONLY ★
                </div>

                {/* Form Header */}
                <div className="text-center border-b border-slate-200 dark:border-slate-800 pb-6 space-y-2">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                    {activeDoc.sampleDocumentHeader.officeTitle}
                  </span>
                  <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
                    {lang === "ur" ? activeDoc.sampleDocumentHeader.formNameUr : activeDoc.sampleDocumentHeader.formName}
                  </h2>
                  <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                    {activeDoc.sampleDocumentHeader.sampleReferenceNumber}
                  </p>
                </div>

                {/* Form Fields Explanation Cards */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                    <FileText className="h-4 w-4 text-emerald-600" />
                    {lang === "ur" ? "خانوں کی تفصیلات بمع سائنسی تشریح" : "Field-by-Field Sample & Field Explanations"}
                  </h3>

                  <div className="grid grid-cols-1 gap-4">
                    {activeDoc.sampleFields.map((field) => (
                      <div
                        key={field.fieldId}
                        className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-700 pb-2">
                          <span className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wide">
                            {lang === "ur" ? field.fieldNameUr : field.fieldName}
                          </span>
                          <span className="text-[10px] font-mono bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded font-bold">
                            Field ID: {field.fieldId}
                          </span>
                        </div>

                        {/* Sample Field Value Box */}
                        <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-xs text-emerald-700 dark:text-emerald-400 font-bold">
                          <span className="text-[10px] text-slate-400 uppercase font-sans block mb-0.5">Sample Value:</span>
                          {lang === "ur" ? field.sampleValueUr : field.sampleValue}
                        </div>

                        {/* Educational Explanation */}
                        <div className="space-y-1.5 text-xs">
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            <strong className="text-slate-900 dark:text-white font-bold">{lang === "ur" ? "پڑھائی کی تشریح: " : "Educational Explanation: "}</strong>
                            {lang === "ur" ? field.explanationUr : field.explanation}
                          </p>

                          {field.legalRequirement && (
                            <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                              <strong className="text-emerald-600 dark:text-emerald-400 font-bold">{lang === "ur" ? "قانونی ضرورت: " : "Legal Requirement: "}</strong>
                              {lang === "ur" && field.legalRequirementUr ? field.legalRequirementUr : field.legalRequirement}
                            </p>
                          )}

                          {field.commonMistake && (
                            <p className="text-rose-600 dark:text-rose-400 text-[11px] leading-relaxed">
                              <strong className="font-bold">{lang === "ur" ? "عام غلطی: " : "Common Mistake: "}</strong>
                              {lang === "ur" && field.commonMistakeUr ? field.commonMistakeUr : field.commonMistake}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Signature Line Placeholder */}
                <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-wrap justify-between gap-6 text-xs text-slate-400 font-mono">
                  <div>
                    <p className="font-bold uppercase">{lang === "ur" ? "گواہانِ موقع (دستخط / انگوٹھا)" : "Locality Witnesses (Sign/Thumb)"}</p>
                    <p className="mt-6 border-b border-dashed border-slate-300 w-48"></p>
                  </div>
                  <div>
                    <p className="font-bold uppercase">{lang === "ur" ? "تفتیشی افسر / محرر (دستخط و مہر)" : "Investigating Officer / Moharrir (Sign & Seal)"}</p>
                    <p className="mt-6 border-b border-dashed border-slate-300 w-48"></p>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* SUB-TAB 2: STEP-BY-STEP BREAKDOWN */}
          {activeSubTab === "breakdown" && (
            <div className="space-y-6">
              
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                <h3 className="text-xs font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider">
                  {lang === "ur" ? "عملی و قانونی مرحلہ وار طریقہ کار" : "Standard Procedure & Legal Workflow"}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  {lang === "ur"
                    ? "پولیس افسر اور عدالت کے ذریعے اس دستاویز کو تیار اور ریکارڈ کرنے کے منظم مراحل۔"
                    : "Step-by-step sequence enforced under Police Rules 1934 and Code of Criminal Procedure."}
                </p>
              </div>

              <div className="relative border-l-2 border-emerald-500/30 ml-4 space-y-6 py-2">
                {activeDoc.stepByStepExplanation.map((step) => (
                  <div key={step.stepNumber} className="relative pl-6">
                    <span className="absolute -left-[17px] top-0 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white font-bold text-xs shadow-md">
                      {step.stepNumber}
                    </span>
                    <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 shadow-sm">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {lang === "ur" ? step.titleUr : step.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {lang === "ur" ? step.detailUr : step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* SUB-TAB 3: FLOWCHARTS & DIAGRAMS */}
          {activeSubTab === "flowchart" && (
            <div className="space-y-8">
              
              {/* Interactive Flowchart Diagram */}
              {activeDoc.diagrams && (
                <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6">
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                    <Compass className="h-5 w-5" />
                    <h3 className="text-base font-black">
                      {lang === "ur" ? activeDoc.diagrams.titleUr : activeDoc.diagrams.title}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                    {activeDoc.diagrams.nodes.map((node, idx) => (
                      <div key={node.id} className="relative flex flex-col items-center text-center">
                        <div className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1.5 hover:border-emerald-500 transition-colors">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-white font-bold text-xs">
                            {idx + 1}
                          </span>
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                            {lang === "ur" ? node.titleUr : node.title}
                          </h4>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                            {lang === "ur" ? node.descriptionUr : node.description}
                          </p>
                        </div>
                        {idx < activeDoc.diagrams!.nodes.length - 1 && (
                          <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600 z-10">
                            <ArrowRight className="h-4 w-4" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Educational Image Diagram Placeholder */}
              <div className="p-6 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 text-center space-y-3 print:hidden">
                <div className="p-3 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-500 inline-block">
                  <ImageIcon className="h-8 w-8" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    {lang === "ur" ? "تعلیمی خاکوں اور باقاعدہ وژول ڈایاگرام کے لیے جگہ" : "Educational Diagram & Visual Layout Placeholder"}
                  </h4>
                  <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
                    {lang === "ur"
                      ? "یہ باکس مستقبل کے تعلیمی نقشہ جات اور ڈایاگرام کے باقاعدہ ڈسپلے کے لیے محفوظ ہے۔"
                      : "Designed as an extensible placeholder for future detailed educational illustrations and high-resolution diagrams."}
                  </p>
                </div>
              </div>

            </div>
          )}

          {/* SUB-TAB 4: PRACTICAL TIPS & COMMON MISTAKES */}
          {activeSubTab === "tips" && (
            <div className="space-y-6">
              
              {/* Common Mistakes */}
              {activeDoc.commonMistakes.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-rose-600 dark:text-rose-400 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" />
                    {lang === "ur" ? "عام غلطیاں اور ان کے عدالتی اثرات" : "Common Mistakes & Legal Impacts"}
                  </h3>

                  <div className="grid grid-cols-1 gap-4">
                    {activeDoc.commonMistakes.map((item, idx) => (
                      <div key={idx} className="p-5 rounded-2xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/30 space-y-3">
                        <div className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-rose-500"></span>
                          {lang === "ur" ? item.mistakeUr : item.mistake}
                        </div>
                        <p className="text-xs text-rose-800 dark:text-rose-300 leading-relaxed">
                          <strong>{lang === "ur" ? "عدالتی اثر: " : "Impact in Court: "}</strong>
                          {lang === "ur" ? item.impactUr : item.impact}
                        </p>
                        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800/60 text-xs text-slate-700 dark:text-slate-300">
                          <strong className="text-emerald-600 dark:text-emerald-400">{lang === "ur" ? "اصلاحی مشورہ: " : "Correction Tip: "}</strong>
                          {lang === "ur" ? item.correctionTipUr : item.correctionTip}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Practical Field Tips */}
              {activeDoc.practicalTips.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                    <Sparkles className="h-4 w-4" />
                    {lang === "ur" ? "عملی فیلڈ رہنما نکات" : "Practical Field Tips"}
                  </h3>

                  <ul className="grid grid-cols-1 gap-3">
                    {activeDoc.practicalTips.map((tipItem, idx) => {
                      const tipText = typeof tipItem === "string" 
                        ? tipItem 
                        : (lang === "ur" ? tipItem.tipUr : tipItem.tip);
                      return (
                        <li key={idx} className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-3">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{tipText}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

            </div>
          )}

          {/* SUB-TAB 5: PRACTICE MCQS */}
          {activeSubTab === "mcqs" && (
            <div className="space-y-6">
              
              <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/30">
                <h3 className="text-xs font-bold text-purple-800 dark:text-purple-400 uppercase tracking-wider">
                  {lang === "ur" ? "تمرینی سوالات برائے امتحانات و مقابلہ جاتی ٹیسٹ" : "Educational Practice MCQs & Knowledge Check"}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  {lang === "ur"
                    ? "قانون کے طلباء، جوڈیشل امتحانات، اے ایس آئی / سب انسپکٹر ٹیسٹ برائے تیاری۔"
                    : "Test your understanding of police rules, CrPC sections, and practical court evidence rules."}
                </p>
              </div>

              <div className="space-y-6">
                {activeDoc.mcqs.map((mcq, mcqIdx) => {
                  const selectedOpt = userMcqAnswers[mcq.id];
                  const showFeedback = showMcqFeedback[mcq.id];

                  return (
                    <div key={mcq.id} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
                      
                      <div className="flex items-start gap-3">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-bold text-xs shrink-0 mt-0.5">
                          {mcqIdx + 1}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
                          {lang === "ur" ? mcq.questionUr : mcq.question}
                        </h4>
                      </div>

                      {/* Options */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                        {(lang === "ur" ? mcq.optionsUr : mcq.options).map((opt, optIdx) => {
                          const isSelected = selectedOpt === optIdx;
                          const isCorrect = optIdx === mcq.answerIndex;

                          let btnStyle = "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100";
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
                              className={`p-3 rounded-xl border text-left text-xs transition-all flex items-center justify-between ${btnStyle}`}
                            >
                              <span>{opt}</span>
                              {showFeedback && isCorrect && <Check className="h-4 w-4 text-emerald-500 shrink-0" />}
                              {showFeedback && isSelected && !isCorrect && <X className="h-4 w-4 text-rose-500 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>

                      {/* Instant Explanation Feedback */}
                      {showFeedback && (
                        <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 border-l-4 border-purple-500 space-y-1">
                          <strong className="text-purple-700 dark:text-purple-400 font-bold block">
                            {lang === "ur" ? "تفصیلی وضاحت: " : "Detailed Explanation: "}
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

          {/* SUB-TAB 6: RELATED CONTENT */}
          {activeSubTab === "related" && (
            <div className="space-y-6">
              
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                {lang === "ur" ? "مربوط گائیڈز اور قانونی دفعات" : "Cross-Referenced Guides & Statutory Codes"}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Related Police Procedure */}
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                  <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 tracking-wider">
                    {lang === "ur" ? "تعلیمی پولیس طریقہ کار" : "Police Rule & Procedure"}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    {lang === "ur" ? activeDoc.relatedPoliceProcedureUr : activeDoc.relatedPoliceProcedure}
                  </h4>
                </div>

                {/* Related Court Procedure */}
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                  <span className="text-[10px] uppercase font-bold text-blue-600 dark:text-blue-400 tracking-wider">
                    {lang === "ur" ? "تعلیمی عدالتی طریقہ کار" : "Court Trial Procedure"}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    {lang === "ur" ? activeDoc.relatedCourtProcedureUr : activeDoc.relatedCourtProcedure}
                  </h4>
                </div>

              </div>

              {/* Cross-linked Statutes */}
              {activeDoc.relevantStatuteIds.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {lang === "ur" ? "تعلیمی لیگل ڈیٹا بیس سیکشنز" : "Related Legal Database Sections"}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeDoc.relevantStatuteIds.map((statuteId) => {
                      const stat = legalDatabase.find(s => s.id === statuteId);
                      if (!stat) return null;

                      return (
                        <button
                          key={stat.id}
                          onClick={() => onNavigateToStatute && onNavigateToStatute(stat.id)}
                          className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500 transition-all text-left flex justify-between items-center group"
                        >
                          <div>
                            <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase">
                              {stat.section}
                            </span>
                            <h5 className="text-xs font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-500">
                              {lang === "ur" && stat.titleUr ? stat.titleUr : stat.title}
                            </h5>
                          </div>
                          <ChevronRight className="h-4 w-4 text-slate-400 group-hover:translate-x-1 transition-transform shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
          )}

        </div>
      )}

    </div>
  );
}
