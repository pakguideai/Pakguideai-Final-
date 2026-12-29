import React, { useState } from "react";
import {
  ioSectionsData,
  IOSection,
  getIOSectionById,
  searchIOSections
} from "../data/ioGuideData";
import { Language, translations } from "../data/translations";
import {
  ShieldCheck,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Scale,
  Search,
  Printer,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  UserCheck,
  Clock,
  HelpCircle,
  FileCheck,
  Check,
  Share2,
  Bookmark,
  Layers,
  Compass,
  Briefcase,
  AlertCircle,
  Award,
  ListTodo,
  Microscope,
  FileCode,
  Shield,
  Eye,
  Gavel
} from "lucide-react";

interface IOGuideModuleProps {
  lang: Language;
  onNavigateToGuide?: (id: string) => void;
  onNavigateToStatute?: (id: string) => void;
  onNavigateToTab?: (tab: string) => void;
  onAskAi?: (prompt: string) => void;
  initialSectionId?: string | null;
}

export default function IOGuideModule({
  lang,
  onNavigateToGuide,
  onNavigateToStatute,
  onNavigateToTab,
  onAskAi,
  initialSectionId
}: IOGuideModuleProps) {
  const [selectedSectionId, setSelectedSectionId] = useState<string>(
    initialSectionId || "duties-responsibilities"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<
    "overview" | "workflow" | "documents" | "mistakes" | "laws" | "tools" | "faqs"
  >("overview");

  // Checklists interactive state
  const [checkedChecklistItems, setCheckedChecklistItems] = useState<Record<string, boolean>>({});

  const t = translations[lang];

  const filteredSections = searchIOSections(searchQuery, lang).filter(s => {
    if (selectedCategory === "all") return true;
    return s.category === selectedCategory;
  });

  const activeSection = getIOSectionById(selectedSectionId) || ioSectionsData[0];

  const toggleChecklistItem = (itemId: string) => {
    setCheckedChecklistItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const categories = [
    { id: "all", labelEn: "All 13 Modules", labelUr: "تمام 13 ماڈیولز" },
    { id: "Core Duties", labelEn: "Core Duties ⚖", labelUr: "بنیادی فرائض ⚖" },
    { id: "Field Investigation", labelEn: "Field Investigation 🔍", labelUr: "موقعِ تفتیش 🔍" },
    { id: "Evidence & Custody", labelEn: "Evidence & Custody 📦", labelUr: "شواہد و تحویل 📦" },
    { id: "Case Documentation", labelEn: "Case Documentation 📜", labelUr: "دستاویزات 📜" },
    { id: "Court & Trial", labelEn: "Court & Trial 🏛", labelUr: "عدالتی پیشی 🏛" }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8" id="io-professional-guide-container">
      
      {/* Header Banner */}
      <div className="rounded-3xl bg-slate-900 text-white p-6 sm:p-8 relative overflow-hidden shadow-xl border border-slate-800">
        <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
          <Shield className="w-96 h-96 text-emerald-400" />
        </div>
        
        <div className="relative z-10 space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold uppercase tracking-widest">
            <Award className="h-4 w-4" />
            <span>Investigating Officer (IO) Professional Guide</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            {lang === "ur"
              ? "تفتیشی افسران (IO) کا مکمل پیشہ ورانہ گائیڈ"
              : "Pakistan IO Professional & Educational Investigation Manual"}
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {lang === "ur"
              ? "پولیس افسران، نئے تعینات ہونے والے تفتیشی، سپروائزری افسران، پولیس ٹرینیز اور قانون کے طلباء کے لیے جامع تعلیمی و عملی حوالہ۔"
              : "Comprehensive educational and operational guide covering all 13 core stages of criminal investigation under Pakistan Penal Code (PPC 1860), Code of Criminal Procedure (CrPC 1898), Police Rules 1934, and PFSA Protocols."}
          </p>

          {/* Trust Metadata Pills */}
          <div className="pt-2 flex flex-wrap items-center gap-3 text-[11px] text-slate-300 font-medium">
            <span className="flex items-center gap-1 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>Version: {activeSection.trustSystem.version}</span>
            </span>
            <span className="flex items-center gap-1 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700">
              <Compass className="h-3.5 w-3.5 text-blue-400" />
              <span>Scope: {lang === "ur" ? activeSection.trustSystem.applicableJurisdictionUr : activeSection.trustSystem.applicableJurisdiction}</span>
            </span>
            <span className="flex items-center gap-1 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700">
              <Clock className="h-3.5 w-3.5 text-amber-400" />
              <span>Last Verified: {activeSection.trustSystem.lastVerified}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Left Sidebar Selector + Right Comprehensive Content Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar Column (13 Sections Selector & Search) */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Search Box */}
          <div className="relative">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === "ur" ? "تفتیشی موضوعات سرچ کریں..." : "Search IO topics, zimni, remand..."}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-emerald-500"
                }`}
              >
                {lang === "ur" ? cat.labelUr : cat.labelEn}
              </button>
            ))}
          </div>

          {/* 13 Sections List */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-2 space-y-1.5 max-h-[650px] overflow-y-auto">
            {filteredSections.map((sec) => {
              const isSelected = sec.id === selectedSectionId;
              return (
                <button
                  key={sec.id}
                  onClick={() => {
                    setSelectedSectionId(sec.id);
                    setActiveTab("overview");
                  }}
                  className={`w-full text-left p-3 rounded-xl transition-all flex items-start justify-between gap-2 group ${
                    isSelected
                      ? "bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200"
                      : "hover:bg-slate-50 dark:hover:bg-slate-800/50 border border-transparent text-slate-700 dark:text-slate-300"
                  }`}
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block">
                      {sec.category}
                    </span>
                    <h4 className="text-xs font-bold leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                      {lang === "ur" ? sec.titleUr : sec.title}
                    </h4>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isSelected ? "translate-x-1 text-emerald-600 dark:text-emerald-400" : "text-slate-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>

        </div>

        {/* Right Content Viewer */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Active Section Header Card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-xs">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <span className="inline-flex rounded-full bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 uppercase">
                  {activeSection.category}
                </span>
                <h2 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
                  {lang === "ur" ? activeSection.titleUr : activeSection.title}
                </h2>
                <span className="text-xs font-mono text-slate-400 block mt-0.5">
                  {activeSection.titleRomanUr}
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold flex items-center gap-1.5"
                  title="Print IO Guide Section"
                >
                  <Printer className="h-4 w-4" />
                  <span className="hidden sm:inline">{lang === "ur" ? "پرنٹ کریں" : "Print"}</span>
                </button>

                {onAskAi && (
                  <button
                    onClick={() => onAskAi(`Explain the IO procedure for: ${activeSection.title}`)}
                    className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-all"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>{lang === "ur" ? "ایسوسی ایٹ اے آئی سے پوچھیں" : "Ask AI Assistant"}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Sub Tabs Navigation */}
            <div className="flex items-center gap-1 overflow-x-auto border-b border-slate-100 dark:border-slate-800 pb-2 text-xs font-bold">
              {[
                { id: "overview", labelEn: "Objective & Importance", labelUr: "مقصد و اہمیت", icon: Compass },
                { id: "workflow", labelEn: "Step-by-Step Workflow", labelUr: "تفتیشی مراحل", icon: ListTodo },
                { id: "documents", labelEn: "Required Documents", labelUr: "ضروری فارمز", icon: FileText },
                { id: "mistakes", labelEn: "Mistakes & Best Practices", labelUr: "غلطیاں و احتیاط", icon: AlertTriangle },
                { id: "laws", labelEn: "Laws & Court Procedures", labelUr: "متعلقہ قوانین", icon: Scale },
                { id: "tools", labelEn: "Practical Tools & Checklists", labelUr: "عملی ٹولز و چیک لسٹ", icon: Briefcase },
                { id: "faqs", labelEn: "FAQs & Recommendations", labelUr: "سوالات و جوابات", icon: HelpCircle }
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all whitespace-nowrap ${
                      isActive
                        ? "bg-emerald-600 text-white shadow-xs"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{lang === "ur" ? tab.labelUr : tab.labelEn}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab 1: Overview & Objective */}
            {activeTab === "overview" && (
              <div className="space-y-6 pt-2">
                
                {/* Objective Card */}
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-2">
                  <h3 className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-widest flex items-center gap-1.5">
                    <Compass className="h-4 w-4" />
                    {lang === "ur" ? "تفتیشی مقصد (Objective)" : "Statutory Objective"}
                  </h3>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-relaxed">
                    {lang === "ur" ? activeSection.objectiveUr : activeSection.objective}
                  </p>
                </div>

                {/* Practical Importance */}
                <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 space-y-2">
                  <h3 className="text-xs font-bold text-blue-800 dark:text-blue-300 uppercase tracking-widest flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4" />
                    {lang === "ur" ? "عملی و عدالتی اہمیت (Practical Importance)" : "Practical Importance in Court"}
                  </h3>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-relaxed">
                    {lang === "ur" ? activeSection.practicalImportanceUr : activeSection.practicalImportance}
                  </p>
                </div>

                {/* Trust System Box */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
                  <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-500" />
                    {lang === "ur" ? "قابلِ اعتماد قانونی ماخذ و تصدیق" : "Trust & Legal Verification System"}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Official Source:</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{activeSection.trustSystem.officialSource}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Applicable Jurisdiction:</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {lang === "ur" ? activeSection.trustSystem.applicableJurisdictionUr : activeSection.trustSystem.applicableJurisdiction}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Last Verified:</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{activeSection.trustSystem.lastVerified}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Manual Version:</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{activeSection.trustSystem.version}</span>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* Tab 2: Step-by-Step Workflow */}
            {activeTab === "workflow" && (
              <div className="space-y-4 pt-2">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                  {lang === "ur" ? "تفصیلی قدم بہ قدم طریقہ کار" : "Sequential Investigation Protocol"}
                </h3>
                
                <div className="space-y-4">
                  {activeSection.stepByStepWorkflow.map((step) => (
                    <div
                      key={step.stepNumber}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2.5 shadow-2xs"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold text-xs shrink-0">
                          {step.stepNumber}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                          {lang === "ur" ? step.titleUr : step.title}
                        </h4>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pl-10">
                        {lang === "ur" ? step.detailUr : step.detail}
                      </p>

                      {step.bestPracticeTip && (
                        <div className="ml-10 p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-[11px] font-semibold text-amber-900 dark:text-amber-300 flex items-start gap-1.5">
                          <Sparkles className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
                          <span>
                            {lang === "ur" ? step.bestPracticeTipUr : step.bestPracticeTip}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: Required Documents */}
            {activeTab === "documents" && (
              <div className="space-y-4 pt-2">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                  {lang === "ur" ? "ضروری قانونی فارمز و دستاویزات" : "Statutory Police Forms & Memos"}
                </h3>

                <div className="grid grid-cols-1 gap-3">
                  {activeSection.requiredDocuments.map((doc, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                            {lang === "ur" ? doc.docNameUr : doc.docName}
                          </h4>
                          {doc.formNumber && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-mono">
                              {doc.formNumber}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {lang === "ur" ? doc.purposeUr : doc.purpose}
                        </p>
                      </div>

                      {doc.lawRef && (
                        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 shrink-0 font-mono">
                          {doc.lawRef}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 4: Common Mistakes & Best Practices */}
            {activeTab === "mistakes" && (
              <div className="space-y-6 pt-2">
                
                {/* Common Mistakes */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-widest flex items-center gap-1.5">
                    <AlertTriangle className="h-4 w-4" />
                    {lang === "ur" ? "عام غلطیاں اور قانونی اثرات" : "Common Fatal Errors"}
                  </h3>

                  <div className="space-y-3">
                    {activeSection.commonMistakes.map((m, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/40 dark:bg-rose-950/20 space-y-2"
                      >
                        <h4 className="text-xs font-bold text-rose-900 dark:text-rose-300">
                          ❌ {lang === "ur" ? m.mistakeUr : m.mistake}
                        </h4>
                        <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1 pl-4 border-l-2 border-rose-300 dark:border-rose-800">
                          <p><strong>Legal Impact:</strong> {lang === "ur" ? m.legalImpactUr : m.legalImpact}</p>
                          <p className="text-emerald-700 dark:text-emerald-400 font-medium">
                            <strong>Prevention Strategy:</strong> {lang === "ur" ? m.preventionStrategyUr : m.preventionStrategy}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Best Practices */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" />
                    {lang === "ur" ? "بہترین پیشہ ورانہ طریقے (Best Practices)" : "Recommended Operational Best Practices"}
                  </h3>

                  <div className="space-y-3">
                    {activeSection.bestPractices.map((b, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/30 dark:bg-emerald-950/20 space-y-1.5"
                      >
                        <h4 className="text-xs font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5">
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          {lang === "ur" ? b.practiceUr : b.practice}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-300 pl-5">
                          {lang === "ur" ? b.explanationUr : b.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* Tab 5: Laws & Court Procedures */}
            {activeTab === "laws" && (
              <div className="space-y-6 pt-2">
                
                {/* Related Statutory Laws */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                    <Scale className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    {lang === "ur" ? "متعلقہ قانونی دفعات (Statutory Laws)" : "Governing Statutory Sections"}
                  </h3>

                  <div className="grid grid-cols-1 gap-3">
                    {activeSection.relatedLaws.map((law) => (
                      <div
                        key={law.id}
                        className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between gap-3"
                      >
                        <div>
                          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 font-mono">
                            {law.sectionRef}
                          </span>
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                            {lang === "ur" ? law.descriptionUr : law.description}
                          </p>
                        </div>
                        
                        {onNavigateToStatute && (
                          <button
                            onClick={() => onNavigateToStatute(law.id)}
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 text-xs font-bold text-emerald-600 shrink-0"
                            title="View Legal Code Details"
                          >
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Related Court Procedures */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                    <Gavel className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    {lang === "ur" ? "عدالتی طریقہ کار (Court Procedures)" : "Trial & Judicial Court Rules"}
                  </h3>

                  <div className="space-y-3">
                    {activeSection.relatedCourtProcedures.map((proc) => (
                      <div
                        key={proc.id}
                        className="p-3.5 rounded-xl border border-blue-100 dark:border-blue-900/40 bg-blue-50/20 dark:bg-blue-950/20 space-y-1"
                      >
                        <h4 className="text-xs font-bold text-blue-900 dark:text-blue-300">
                          {lang === "ur" ? proc.titleUr : proc.title}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          {lang === "ur" ? proc.descriptionUr : proc.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Related Police Practical */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                    <FileCheck className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                    {lang === "ur" ? "تھانہ کے عملی فارمز و نمونے" : "Police Station Forms & Registers"}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeSection.relatedPolicePractical.map((pract) => (
                      <div
                        key={pract.id}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-1"
                      >
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                          {lang === "ur" ? pract.docNameUr : pract.docName}
                        </h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {lang === "ur" ? pract.relevanceUr : pract.relevance}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* Tab 6: Practical Tools & Checklists */}
            {activeTab === "tools" && (
              <div className="space-y-6 pt-2">
                
                {/* Interactive Checklists */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                    <ListTodo className="h-4 w-4" />
                    {lang === "ur" ? "تفتیشی تفویض چیک لسٹ (Interactive Checklist)" : "Operational Checklists"}
                  </h3>

                  {activeSection.practicalToolsArchitecture.checklists.map((chk) => (
                    <div
                      key={chk.id}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3"
                    >
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                        {lang === "ur" ? chk.titleUr : chk.title}
                      </h4>
                      <div className="space-y-2">
                        {chk.items.map((item, idx) => {
                          const key = `${chk.id}-${idx}`;
                          const isDone = !!checkedChecklistItems[key];
                          return (
                            <label
                              key={idx}
                              onClick={() => toggleChecklistItem(key)}
                              className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors"
                            >
                              <input
                                type="checkbox"
                                checked={isDone}
                                onChange={() => {}}
                                className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500"
                              />
                              <span
                                className={`text-xs ${
                                  isDone
                                    ? "line-through text-slate-400"
                                    : "text-slate-800 dark:text-slate-200 font-medium"
                                }`}
                              >
                                {lang === "ur" ? item.textUr : item.text}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Evidence Packaging & Lab Targets */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                    <Microscope className="h-4 w-4 text-purple-500" />
                    {lang === "ur" ? "شواہد کی پیکنگ اور لیبارٹری کا انتخاب" : "Evidence Packaging & Lab Standards"}
                  </h3>

                  <div className="space-y-2.5">
                    {activeSection.practicalToolsArchitecture.evidenceChecklist.map((ev, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs"
                      >
                        <div>
                          <span className="text-[10px] text-slate-400 block font-semibold">Evidence Type:</span>
                          <span className="font-bold text-slate-900 dark:text-white">{lang === "ur" ? ev.itemTypeUr : ev.itemType}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 block font-semibold">Packaging Rule:</span>
                          <span className="text-slate-700 dark:text-slate-300">{lang === "ur" ? ev.packagingRuleUr : ev.packagingRule}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 block font-semibold">Lab Target:</span>
                          <span className="font-bold text-purple-600 dark:text-purple-400">{lang === "ur" ? ev.labTargetUr : ev.labTarget}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Statutory Timeline Tracker */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    {lang === "ur" ? "قانونی معیاد اور ٹائم لائن (Statutory Deadlines)" : "Statutory Timeline Tracking"}
                  </h3>

                  <div className="space-y-2.5">
                    {activeSection.practicalToolsArchitecture.timelineTracking.map((tl, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl border border-amber-200 dark:border-amber-900/40 bg-amber-50/20 dark:bg-amber-950/20 space-y-1 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 dark:text-white">{lang === "ur" ? tl.milestoneUr : tl.milestone}</span>
                          <span className="font-mono font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/60 text-amber-900 dark:text-amber-300">
                            {lang === "ur" ? tl.statutoryDeadlineUr : tl.statutoryDeadline}
                          </span>
                        </div>
                        <p className="text-amber-800 dark:text-amber-400 text-[11px] font-medium">
                          ⚠ {lang === "ur" ? tl.warningTipUr : tl.warningTip}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Supervisor Review Checkpoints */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                    <UserCheck className="h-4 w-4 text-emerald-500" />
                    {lang === "ur" ? "سپروائزری افسران کے معائنے کے نکات" : "Supervisory Officer Audit Checkpoints"}
                  </h3>

                  <div className="space-y-2">
                    {activeSection.practicalToolsArchitecture.supervisorReview.map((sr, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 dark:text-white">{lang === "ur" ? sr.checkpointUr : sr.checkpoint}</span>
                          <span className="font-bold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-[10px]">
                            {lang === "ur" ? sr.supervisoryRoleUr : sr.supervisoryRole}
                          </span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 text-[11px]">
                          {lang === "ur" ? sr.requirementUr : sr.requirement}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* Tab 7: FAQs & AI Recommendations */}
            {activeTab === "faqs" && (
              <div className="space-y-6 pt-2">
                
                {/* FAQs */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                    <HelpCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    {lang === "ur" ? "اکثر پوچھے گئے سوالات اور جوابات" : "Frequently Asked Practical Questions"}
                  </h3>

                  <div className="space-y-3">
                    {activeSection.relatedFaqs.map((faq, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-2"
                      >
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-start gap-2">
                          <span className="text-emerald-600 font-bold">Q:</span>
                          <span>{lang === "ur" ? faq.questionUr : faq.question}</span>
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pl-5">
                          {lang === "ur" ? faq.answerUr : faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Assistant Direct Prompt Trigger Banner */}
                {onAskAi && (
                  <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white space-y-3 shadow-md">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-amber-300 animate-pulse" />
                      <h4 className="text-sm font-bold">
                        {lang === "ur"
                          ? "اس تفتیشی مرحلے کے بارے میں اے آئی اسسٹنٹ سے مزید سوال کریں"
                          : "PakGuide AI Recommendation Engine"}
                      </h4>
                    </div>
                    <p className="text-xs text-emerald-100 leading-relaxed">
                      {lang === "ur"
                        ? "ہمارا اے آئی اسسٹنٹ آپ کو اس موضوع پر تعزیراتِ پاکستان، ضابطہ فوجداری، پولیس رولز اور ہائیکورٹ کی نظائر کی روشنی میں فوری جوابات دے گا۔"
                        : "Ask specific questions about laws, court procedures, police forms, and witness handling related to this section."}
                    </p>
                    <button
                      onClick={() =>
                        onAskAi(
                          `Please explain the complete legal requirements, case laws, and investigation checklists for: ${activeSection.title}`
                        )
                      }
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-emerald-800 hover:bg-emerald-50 text-xs font-bold shadow-xs transition-all"
                    >
                      <Sparkles className="h-4 w-4 text-emerald-600" />
                      <span>{lang === "ur" ? "مشورہ مانگیں" : "Get AI Procedural Guidance"}</span>
                    </button>
                  </div>
                )}

              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
