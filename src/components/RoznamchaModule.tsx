import React, { useState } from "react";
import {
  roznamchaSectionsData,
  policeRegistersData,
  RoznamchaSection,
  PoliceRegisterOverview
} from "../data/roznamchaData";
import { Language, translations } from "../data/translations";
import {
  BookOpen,
  ShieldCheck,
  Search,
  Printer,
  Sparkles,
  ChevronRight,
  Clock,
  HelpCircle,
  FileText,
  Scale,
  Briefcase,
  AlertTriangle,
  CheckCircle2,
  ListTodo,
  FileCheck,
  Shield,
  BookMarked,
  Layers,
  Compass,
  Award,
  Lock,
  SearchCode,
  Check,
  Gavel,
  Database
} from "lucide-react";

interface RoznamchaModuleProps {
  lang: Language;
  onNavigateToStatute?: (id: string) => void;
  onNavigateToTab?: (tab: string) => void;
  onAskAi?: (prompt: string) => void;
  initialSectionId?: string | null;
}

export default function RoznamchaModule({
  lang,
  onNavigateToStatute,
  onNavigateToTab,
  onAskAi,
  initialSectionId
}: RoznamchaModuleProps) {
  const [selectedSectionId, setSelectedSectionId] = useState<string>(
    initialSectionId || "roznamcha-overview"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<
    "overview" | "workflow" | "requirements" | "mistakes" | "laws" | "registers" | "faqs"
  >("overview");

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const t = translations[lang];

  const filteredSections = roznamchaSectionsData.filter((sec) => {
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      sec.title.toLowerCase().includes(query) ||
      sec.titleUr.includes(query) ||
      sec.titleRomanUr.toLowerCase().includes(query) ||
      sec.purpose.toLowerCase().includes(query) ||
      sec.keywords.some((k) => k.toLowerCase().includes(query));

    const matchesCat = selectedCategory === "all" || sec.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const activeSection =
    roznamchaSectionsData.find((s) => s.id === selectedSectionId) || roznamchaSectionsData[0];

  const categories = [
    { id: "all", labelEn: "All Topics", labelUr: "تمام موضوعات" },
    { id: "Daily Diary (Roznamcha)", labelEn: "Daily Diary (Roznamcha)", labelUr: "روزنامچہ (ڈیلی ڈائری)" },
    { id: "Rapat & Entries", labelEn: "Rapat & Entries", labelUr: "رپٹ آمد و روانگی" },
    { id: "Case & Investigation Documentation", labelEn: "Case Documentation", labelUr: "تفتیشی پرچے و گرفتاری" },
    { id: "Custody & Property", labelEn: "Custody & Property", labelUr: "مالخانہ و سمن" }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8" id="roznamcha-module-container">
      
      {/* Header Banner */}
      <div className="rounded-3xl bg-slate-900 text-white p-6 sm:p-8 relative overflow-hidden shadow-xl border border-slate-800">
        <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
          <BookMarked className="w-96 h-96 text-emerald-400" />
        </div>

        <div className="relative z-10 space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold uppercase tracking-widest">
            <Award className="h-4 w-4" />
            <span>Official Police Documentation & Record Management</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            {lang === "ur"
              ? "روزنامچہ، پولیس دستاویزی کارروائی اور رجسٹرز کا تعلیمی رکارڈ"
              : "Roznamcha, Police Station Documentation & Official Registers Manual"}
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {lang === "ur"
              ? "پولیس افسران، محررین، تفتیشی، ٹرینیز اور قانون کے طلباء کے لیے روزنامچہ (رجسٹر 2)، رپٹ، مالخانہ (رجسٹر 19) اور 22 پولیس رجسٹروں کی جامع عملی و تعلیمی گائیڈ۔"
              : "Comprehensive educational manual covering Police Act 1861, Police Rules 1934 (Chapter 22), PSRMS e-tagging, Rapat Rawangi/Aamdad, FIR logging, and station register custody."}
          </p>

          {/* Educational Disclaimer Pill */}
          <div className="pt-2 flex flex-wrap items-center gap-3 text-[11px] text-slate-300 font-medium">
            <span className="flex items-center gap-1 bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded-lg border border-amber-500/30">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{lang === "ur" ? "صرف تعلیمی و قانونی رہنمائی (سرکاری ریکارڈ نہ بنائے)" : "Educational Purpose Only (Non-Automated)"}</span>
            </span>
            <span className="flex items-center gap-1 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700">
              <Compass className="h-3.5 w-3.5 text-blue-400" />
              <span>Scope: {lang === "ur" ? activeSection.trustSystem.applicableJurisdictionUr : activeSection.trustSystem.applicableJurisdiction}</span>
            </span>
            <span className="flex items-center gap-1 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700">
              <Clock className="h-3.5 w-3.5 text-emerald-400" />
              <span>Verified: {activeSection.trustSystem.lastVerified}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sidebar Topics & Filters */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Search Box */}
          <div className="relative">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === "ur" ? "روزنامچہ، رپٹ روانگی سرچ کریں..." : "Search Roznamcha, Rapat, Register XIX..."}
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

          {/* Topics List */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-2 space-y-1.5 max-h-[600px] overflow-y-auto">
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

          {/* Educational Quick Overview Box of 22 Police Registers */}
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Database className="h-4 w-4 text-emerald-500" />
              <span>{lang === "ur" ? "تھانہ کے اہم 22 رجسٹرز (مختصر جائزہ)" : "Police Station Registers (22 Total)"}</span>
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {lang === "ur"
                ? "پولیس رولز 1934 کے باب 22 کے تحت تھانے میں کل 22 سرکاری رجسٹرز رکھے جاتے ہیں۔ مکمل دیکھنے کے لیے 'Police Registers Overview' ٹیب پر کلک کریں۔"
                : "Police Rules Chapter 22 prescribes 22 station registers for crime tracking, malkhana, absconders, and diary entries."}
            </p>
            <button
              onClick={() => setActiveTab("registers")}
              className="w-full py-2 px-3 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-emerald-600 hover:text-white font-bold text-xs transition-colors text-slate-800 dark:text-slate-200 text-center"
            >
              {lang === "ur" ? "رجسٹرز کا مکمل جائزہ دیکھیں" : "Explore Station Registers Overview"}
            </button>
          </div>

        </div>

        {/* Right Detail Content View */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5 shadow-xs">
            
            {/* Active Header & Actions */}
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

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold flex items-center gap-1.5"
                  title="Print Documentation Manual"
                >
                  <Printer className="h-4 w-4" />
                  <span className="hidden sm:inline">{lang === "ur" ? "پرنٹ کریں" : "Print"}</span>
                </button>

                {onAskAi && (
                  <button
                    onClick={() => onAskAi(`Explain the police station Roznamcha entry rules for: ${activeSection.title}`)}
                    className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-all"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>{lang === "ur" ? "ایسوسی ایٹ اے آئی سے مدد لیں" : "Ask AI Assistant"}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Sub Tabs Navigation */}
            <div className="flex items-center gap-1 overflow-x-auto border-b border-slate-100 dark:border-slate-800 pb-2 text-xs font-bold">
              {[
                { id: "overview", labelEn: "Purpose & Importance", labelUr: "مقصد و اہمیت", icon: Compass },
                { id: "workflow", labelEn: "Step-by-Step Workflow", labelUr: "مراحل و طریقہ کار", icon: ListTodo },
                { id: "requirements", labelEn: "Required Fields", labelUr: "ضروری معلومات", icon: FileText },
                { id: "mistakes", labelEn: "Mistakes & Prevention", labelUr: "غلطیاں و احتیاط", icon: AlertTriangle },
                { id: "laws", labelEn: "Laws & Police Rules", labelUr: "قوانین و رولز", icon: Scale },
                { id: "registers", labelEn: "Police Registers Overview", labelUr: "پولیس رجسٹرز", icon: Database },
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

            {/* Tab 1: Purpose & Importance */}
            {activeTab === "overview" && (
              <div className="space-y-6 pt-2">
                
                {/* Purpose */}
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-2">
                  <h3 className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-widest flex items-center gap-1.5">
                    <Compass className="h-4 w-4" />
                    {lang === "ur" ? "مقصد (Statutory Purpose)" : "Statutory Purpose"}
                  </h3>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-relaxed">
                    {lang === "ur" ? activeSection.purposeUr : activeSection.purpose}
                  </p>
                </div>

                {/* Practical Importance */}
                <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 space-y-2">
                  <h3 className="text-xs font-bold text-blue-800 dark:text-blue-300 uppercase tracking-widest flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4" />
                    {lang === "ur" ? "عملی و عدالتی اہمیت (Practical Importance)" : "Practical & Evidential Value"}
                  </h3>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-relaxed">
                    {lang === "ur" ? activeSection.practicalImportanceUr : activeSection.practicalImportance}
                  </p>
                </div>

                {/* Responsible Officer & Timing */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Responsible Officer</span>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                      {lang === "ur" ? activeSection.responsibleOfficerUr : activeSection.responsibleOfficer}
                    </h4>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">When Used</span>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                      {lang === "ur" ? activeSection.whenUsedUr : activeSection.whenUsed}
                    </h4>
                  </div>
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

            {/* Tab 2: Workflow */}
            {activeTab === "workflow" && (
              <div className="space-y-4 pt-2">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                  {lang === "ur" ? "قدم بہ قدم عملی طریقہ کار" : "Sequential Documentation Protocol"}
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
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: Required Fields */}
            {activeTab === "requirements" && (
              <div className="space-y-4 pt-2">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                  {lang === "ur" ? "روزنامچہ کے لیے لازمی کالمز اور معلومات" : "Required Log Information & Fields"}
                </h3>

                <div className="grid grid-cols-1 gap-3">
                  {activeSection.requiredInformation.map((req, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                          {lang === "ur" ? req.fieldNameUr : req.fieldName}
                        </h4>
                        <p className="text-xs text-slate-700 dark:text-slate-300">
                          {lang === "ur" ? req.requirementUr : req.requirement}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 4: Common Mistakes & Best Practices */}
            {activeTab === "mistakes" && (
              <div className="space-y-6 pt-2">
                
                {/* Mistakes */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-widest flex items-center gap-1.5">
                    <AlertTriangle className="h-4 w-4" />
                    {lang === "ur" ? "روزنامچہ کے اندراج میں عام غلطیاں" : "Fatal Documentation Mistakes"}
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
                            <strong>Prevention:</strong> {lang === "ur" ? m.preventionUr : m.prevention}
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
                    {lang === "ur" ? "بہترین پیشہ ورانہ اصول (Best Practices)" : "Operational Best Practices"}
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

            {/* Tab 5: Laws & Police Rules */}
            {activeTab === "laws" && (
              <div className="space-y-6 pt-2">
                
                {/* Laws */}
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
                      </div>
                    ))}
                  </div>
                </div>

                {/* Police Rules */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                    <Shield className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                    {lang === "ur" ? "پولیس رولز 1934 کی دفعات" : "Police Rules 1934 Provisions"}
                  </h3>

                  <div className="space-y-3">
                    {activeSection.relatedPoliceRules.map((rule, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl border border-purple-100 dark:border-purple-900/40 bg-purple-50/20 dark:bg-purple-950/20 space-y-1"
                      >
                        <h4 className="text-xs font-bold text-purple-900 dark:text-purple-300 font-mono">
                          {rule.ruleRef} - {lang === "ur" ? rule.titleUr : rule.title}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          {lang === "ur" ? rule.summaryUr : rule.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* Tab 6: Police Registers Overview */}
            {activeTab === "registers" && (
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                    <Database className="h-4 w-4 text-emerald-500" />
                    {lang === "ur" ? "تھانہ کے اہم 22 سرکاری رجسٹروں کا تعلیمی جائزہ" : "Official Police Station Registers (Chapter 22)"}
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {policeRegistersData.map((reg) => (
                    <div
                      key={reg.registerNumber}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-2"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-200 dark:border-slate-700/60 pb-2">
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                          {reg.registerNumber}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-mono">
                          {reg.ruleRef}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {lang === "ur" ? reg.registerNameUr : reg.registerName}
                      </h4>

                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {lang === "ur" ? reg.purposeSummaryUr : reg.purposeSummary}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1 text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800">
                        <div>
                          <strong>Custodian:</strong> {lang === "ur" ? reg.custodianUr : reg.custodian}
                        </div>
                        <div>
                          <strong>Retention Period:</strong> {lang === "ur" ? reg.retentionPeriodUr : reg.retentionPeriod}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 7: FAQs & AI Trigger */}
            {activeTab === "faqs" && (
              <div className="space-y-6 pt-2">
                
                {/* FAQs */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                    <HelpCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    {lang === "ur" ? "اکثر پوچھے گئے سوالات و جوابات" : "Frequently Asked Practical Documentation Questions"}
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

                {/* AI Assistant Banner */}
                {onAskAi && (
                  <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white space-y-3 shadow-md">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-amber-300 animate-pulse" />
                      <h4 className="text-sm font-bold">
                        {lang === "ur"
                          ? "روزنامچہ و دستاویزی قوانین پر اے آئی اسسٹنٹ سے مزید معلومات لیں"
                          : "PakGuide AI Documentation Assistant"}
                      </h4>
                    </div>
                    <p className="text-xs text-emerald-100 leading-relaxed">
                      {lang === "ur"
                        ? "روزنامچہ کے اوقات، پی ایس آر ایم ایس اندراج یا مالخانہ روبکار کے متعلق تفصیلی قانونی جوابات حاصل کریں۔"
                        : "Ask specific questions about Roznamcha log timing, Police Rule 22.48, or PSRMS tagging."}
                    </p>
                    <button
                      onClick={() =>
                        onAskAi(
                          `Please explain the complete documentation procedure, police rules, and legal requirements for: ${activeSection.title}`
                        )
                      }
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-emerald-800 hover:bg-emerald-50 text-xs font-bold shadow-xs transition-all"
                    >
                      <Sparkles className="h-4 w-4 text-emerald-600" />
                      <span>{lang === "ur" ? "اے آئی سے سوال کریں" : "Get AI Documentation Guidance"}</span>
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
