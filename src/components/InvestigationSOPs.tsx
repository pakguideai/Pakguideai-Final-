import React, { useState, useEffect } from "react";
import { 
  FileCheck, ShieldCheck, CheckSquare, AlertTriangle, BookOpen, 
  Search, ArrowLeft, ArrowRight, Check, Info, FileText, Scale, 
  HelpCircle, ExternalLink, Printer, Share2, Filter, Layers, 
  Award, RefreshCw, ChevronRight, UserCheck, Shield, Bookmark
} from "lucide-react";
import { Language } from "../data/translations";
import { sopsSectionsData, SOPSection, EducationalFormTemplate } from "../data/sopsData";

interface InvestigationSOPsProps {
  language: Language;
  selectedSopId?: string;
  onSelectSop?: (id: string) => void;
  onNavigateToLaw?: (lawId: string) => void;
  onNavigateToIOGuide?: (guideId: string) => void;
}

export const InvestigationSOPs: React.FC<InvestigationSOPsProps> = ({
  language,
  selectedSopId,
  onSelectSop,
  onNavigateToLaw,
  onNavigateToIOGuide
}) => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentSopId, setCurrentSopId] = useState<string | null>(selectedSopId || null);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<"workflow" | "mistakes" | "laws" | "forms" | "faqs">("workflow");
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [previewTemplate, setPreviewTemplate] = useState<EducationalFormTemplate | null>(null);

  useEffect(() => {
    if (selectedSopId) {
      setCurrentSopId(selectedSopId);
    }
  }, [selectedSopId]);

  const categories = [
    "All",
    "FIR-wise Investigation Workflows",
    "Crime Scene & Evidence Checklists",
    "Witness & Arrest Proceedings",
    "Medical & Forensic Coordination",
    "Challan & Court Appearance"
  ];

  const currentSop = sopsSectionsData.find(s => s.id === currentSopId);

  const filteredSops = sopsSectionsData.filter(sop => {
    const matchesCategory = activeCategory === "All" || sop.category === activeCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q || 
      sop.title.toLowerCase().includes(q) || 
      sop.titleUr.includes(q) || 
      sop.titleRomanUr.toLowerCase().includes(q) || 
      sop.objective.toLowerCase().includes(q) ||
      sop.keywords.some(k => k.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const toggleStep = (stepIdx: number) => {
    if (!currentSopId) return;
    const key = `${currentSopId}-${stepIdx}`;
    setCompletedSteps(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleShare = () => {
    if (currentSopId) {
      const url = `${window.location.origin}${window.location.pathname}#/sops/${currentSopId}`;
      navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 dir-auto">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-medium mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{language === "ur" ? "سرکاری و تعلیمی گائیڈ" : "Educational & Police Standards"}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {language === "ur" 
                ? "انوسٹی گیشن ایس او پیز، چیک لسٹس و ورک فلو"
                : "Investigation SOPs, Checklists & Workflows"}
            </h1>
            <p className="mt-2 text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
              {language === "ur"
                ? "پاکستان پولیس افسران و تفتیشی ٹیموں کے لیے تفتیش، موقعِ واردات، شواہد کی حفاظت اور چالان کی تیاری کے معیاری طریقہ کار کا تعلیمی انسائیکلوپیڈیا۔"
                : "Comprehensive SOPs, FIR workflows, crime scene checklists, legal coordination, and educational templates for Pakistani Police Officers and Law Practitioners."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-slate-800/80 backdrop-blur border border-slate-700/60 rounded-xl px-4 py-3 text-center min-w-[120px]">
              <div className="text-xl font-bold text-emerald-400">{sopsSectionsData.length}</div>
              <div className="text-xs text-slate-400">{language === "ur" ? "مکمل ایس او پیز" : "Total SOP Modules"}</div>
            </div>
            <div className="bg-slate-800/80 backdrop-blur border border-slate-700/60 rounded-xl px-4 py-3 text-center min-w-[120px]">
              <div className="text-xl font-bold text-teal-400">100%</div>
              <div className="text-xs text-slate-400">{language === "ur" ? "قانونی توثیق" : "CrPC & Police Rules"}</div>
            </div>
          </div>
        </div>
      </div>

      {currentSop ? (
        /* Detailed SOP View */
        <div className="space-y-6">
          {/* Top Bar with Back & Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <button
              onClick={() => {
                setCurrentSopId(null);
                if (onSelectSop) onSelectSop("");
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{language === "ur" ? "تمام ایس او پیز کی فہرست" : "Back to SOPs List"}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg transition-colors"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copiedLink ? (language === "ur" ? "لنک کاپی ہو گیا" : "Link Copied") : (language === "ur" ? "شیئر کریں" : "Share")}</span>
              </button>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{language === "ur" ? "پرنٹ" : "Print SOP"}</span>
              </button>
            </div>
          </div>

          {/* SOP Main Details Card */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
              <Layers className="w-4 h-4" />
              <span>{currentSop.category}</span>
            </div>
            
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {language === "ur" ? currentSop.titleUr : currentSop.title}
            </h2>
            <div className="text-sm font-medium text-emerald-700 dark:text-emerald-300 mt-1 mb-4 font-mono">
              {currentSop.titleRomanUr}
            </div>

            {/* Objective & Practical Importance Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
              <div className="bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-xl border border-emerald-100 dark:border-emerald-800/50">
                <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-semibold text-sm mb-1.5">
                  <Info className="w-4 h-4 text-emerald-600" />
                  <span>{language === "ur" ? "تفتیشی مقصد (Objective)" : "Investigation Objective"}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {language === "ur" ? currentSop.objectiveUr : currentSop.objective}
                </p>
              </div>

              <div className="bg-amber-50 dark:bg-amber-950/40 p-4 rounded-xl border border-amber-100 dark:border-amber-800/50">
                <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-semibold text-sm mb-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>{language === "ur" ? "عملی و عدالتی اہمیت (Practical Importance)" : "Practical & Legal Importance"}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {language === "ur" ? currentSop.practicalImportanceUr : currentSop.practicalImportance}
                </p>
              </div>
            </div>

            {/* Required Documents & Required Coordination */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-slate-100 dark:border-slate-700/60">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
                  <FileText className="w-4 h-4 text-teal-600" />
                  <span>{language === "ur" ? "ضروری دستاویزات و فارمز" : "Required Documents & Memos"}</span>
                </h4>
                <ul className="space-y-2">
                  {currentSop.requiredDocuments.map((doc, idx) => (
                    <li key={idx} className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs sm:text-sm">
                      <span className="font-semibold text-slate-900 dark:text-white block">
                        {language === "ur" ? doc.docNameUr : doc.docName}
                      </span>
                      <span className="text-slate-600 dark:text-slate-400 text-xs block mt-0.5">
                        {language === "ur" ? doc.purposeUr : doc.purpose}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  <span>{language === "ur" ? "محکمانہ و عدالتی رابطہ" : "Required Inter-Agency Coordination"}</span>
                </h4>
                <ul className="space-y-2">
                  {currentSop.requiredCoordination.map((co, idx) => (
                    <li key={idx} className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs sm:text-sm">
                      <span className="font-semibold text-slate-900 dark:text-white block">
                        {language === "ur" ? co.agencyUr : co.agency}
                      </span>
                      <span className="text-slate-600 dark:text-slate-400 text-xs block mt-0.5">
                        {language === "ur" ? co.roleUr : co.role}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Navigation Tabs inside SOP view */}
          <div className="flex border-b border-slate-200 dark:border-slate-700 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab("workflow")}
              className={`px-4 py-3 font-medium text-sm border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
                activeTab === "workflow"
                  ? "border-emerald-600 text-emerald-600 dark:text-emerald-400 dark:border-emerald-400 font-semibold"
                  : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              <CheckSquare className="w-4 h-4" />
              <span>{language === "ur" ? "مرحلہ وار ورک فلو" : "Step-by-Step Workflow"}</span>
              <span className="ml-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs px-2 py-0.5 rounded-full">
                {currentSop.stepByStepWorkflow.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("mistakes")}
              className={`px-4 py-3 font-medium text-sm border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
                activeTab === "mistakes"
                  ? "border-emerald-600 text-emerald-600 dark:text-emerald-400 dark:border-emerald-400 font-semibold"
                  : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              <AlertTriangle className="w-4 h-4" />
              <span>{language === "ur" ? "غلطیاں و احتیاط" : "Common Mistakes & Best Practices"}</span>
            </button>

            <button
              onClick={() => setActiveTab("laws")}
              className={`px-4 py-3 font-medium text-sm border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
                activeTab === "laws"
                  ? "border-emerald-600 text-emerald-600 dark:text-emerald-400 dark:border-emerald-400 font-semibold"
                  : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              <Scale className="w-4 h-4" />
              <span>{language === "ur" ? "قوانین و لاء ریفرنس" : "Related Laws & Rules"}</span>
            </button>

            <button
              onClick={() => setActiveTab("forms")}
              className={`px-4 py-3 font-medium text-sm border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
                activeTab === "forms"
                  ? "border-emerald-600 text-emerald-600 dark:text-emerald-400 dark:border-emerald-400 font-semibold"
                  : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>{language === "ur" ? "تعلیمی فارمز و ٹیمپلیٹس" : "Educational Form Templates"}</span>
              <span className="ml-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs px-2 py-0.5 rounded-full">
                {currentSop.educationalFormTemplates.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("faqs")}
              className={`px-4 py-3 font-medium text-sm border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
                activeTab === "faqs"
                  ? "border-emerald-600 text-emerald-600 dark:text-emerald-400 dark:border-emerald-400 font-semibold"
                  : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>{language === "ur" ? "سوال و جواب (FAQs)" : "SOP FAQs"}</span>
            </button>
          </div>

          {/* Tab 1: Workflow Steps */}
          {activeTab === "workflow" && (
            <div className="space-y-4">
              <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                  {language === "ur" ? "تفتیشی پروسیس کو چیک لسٹ کے طور پر استعمال کریں:" : "Interactive Step Progress Checklist:"}
                </span>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  {Object.keys(completedSteps).filter(k => k.startsWith(currentSop.id) && completedSteps[k]).length} / {currentSop.stepByStepWorkflow.length} {language === "ur" ? "مراحل مکمل" : "Completed"}
                </span>
              </div>

              {currentSop.stepByStepWorkflow.map((step, idx) => {
                const isChecked = completedSteps[`${currentSop.id}-${idx}`] || false;
                return (
                  <div 
                    key={idx}
                    className={`p-5 rounded-xl border transition-all ${
                      isChecked 
                        ? "bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800" 
                        : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <button
                        onClick={() => toggleStep(idx)}
                        className={`mt-0.5 flex-shrink-0 w-6 h-6 rounded-md border flex items-center justify-center transition-colors ${
                          isChecked
                            ? "bg-emerald-600 border-emerald-600 text-white"
                            : "border-slate-300 dark:border-slate-600 hover:border-emerald-500"
                        }`}
                      >
                        {isChecked && <Check className="w-4 h-4" />}
                      </button>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                            {language === "ur" ? `مرحلہ ${step.stepNumber}` : `Step ${step.stepNumber}`}
                          </span>
                          <h4 className={`text-base font-bold ${isChecked ? "line-through text-slate-500 dark:text-slate-400" : "text-slate-900 dark:text-white"}`}>
                            {language === "ur" ? step.titleUr : step.title}
                          </h4>
                        </div>

                        <p className="text-sm text-slate-700 dark:text-slate-300 mt-2 leading-relaxed">
                          {language === "ur" ? step.detailUr : step.detail}
                        </p>

                        {(step.keyCheck || step.keyCheckUr) && (
                          <div className="mt-3 inline-flex items-center gap-2 bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 px-3 py-1.5 rounded-lg border border-amber-200/60 text-xs font-medium">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                            <span>{language === "ur" ? step.keyCheckUr : step.keyCheck}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Tab 2: Mistakes & Best Practices */}
          {activeTab === "mistakes" && (
            <div className="space-y-6">
              {/* Common Mistakes */}
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-5 h-5 text-rose-500" />
                  <span>{language === "ur" ? "عام غلطیاں اور قانونی نقصان" : "Common Investigation Mistakes"}</span>
                </h3>
                <div className="space-y-3">
                  {currentSop.commonMistakes.map((m, idx) => (
                    <div key={idx} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
                      <div>
                        <span className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider block mb-1">
                          {language === "ur" ? "غلطی" : "Procedural Mistake"}
                        </span>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {language === "ur" ? m.mistakeUr : m.mistake}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-700/60 text-xs">
                        <div className="bg-rose-50 dark:bg-rose-950/30 p-3 rounded-lg border border-rose-100 dark:border-rose-900/40">
                          <span className="font-bold text-rose-800 dark:text-rose-300 block mb-0.5">
                            {language === "ur" ? "عدالتی و قانونی نقصان" : "Legal Impact in Trial"}
                          </span>
                          <span className="text-slate-700 dark:text-slate-300">
                            {language === "ur" ? m.legalImpactUr : m.legalImpact}
                          </span>
                        </div>

                        <div className="bg-emerald-50 dark:bg-emerald-950/30 p-3 rounded-lg border border-emerald-100 dark:border-emerald-900/40">
                          <span className="font-bold text-emerald-800 dark:text-emerald-300 block mb-0.5">
                            {language === "ur" ? "بچاؤ اور احتیاط" : "How to Prevent"}
                          </span>
                          <span className="text-slate-700 dark:text-slate-300">
                            {language === "ur" ? m.preventionUr : m.prevention}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Best Practices */}
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
                  <Award className="w-5 h-5 text-emerald-500" />
                  <span>{language === "ur" ? "بہترین تفتیشی طریقے (Best Practices)" : "Recommended Best Practices"}</span>
                </h3>
                <div className="space-y-3">
                  {currentSop.bestPractices.map((bp, idx) => (
                    <div key={idx} className="bg-emerald-50/50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-100 dark:border-emerald-800/40 text-xs sm:text-sm">
                      <div className="font-bold text-emerald-900 dark:text-emerald-300 mb-1">
                        {language === "ur" ? bp.practiceUr : bp.practice}
                      </div>
                      <div className="text-slate-700 dark:text-slate-300">
                        {language === "ur" ? bp.explanationUr : bp.explanation}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Laws & Rules */}
          {activeTab === "laws" && (
            <div className="space-y-6">
              {/* Related Laws */}
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
                  <Scale className="w-5 h-5 text-teal-600" />
                  <span>{language === "ur" ? "متعلقہ قوانین (PPC / CrPC / QSO)" : "Statutory Laws & Provisions"}</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {currentSop.relatedLaws.map((law, idx) => (
                    <div key={idx} className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full">
                            {law.sectionRef}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                          {law.name}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                          {language === "ur" ? law.descriptionUr : law.description}
                        </p>
                      </div>

                      {onNavigateToLaw && (
                        <button
                          onClick={() => onNavigateToLaw(law.id)}
                          className="mt-3 text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 self-start"
                        >
                          <span>{language === "ur" ? "مکمل قانون دیکھیں" : "View Full Statute"}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Police Rules */}
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
                  <BookOpen className="w-5 h-5 text-indigo-600" />
                  <span>{language === "ur" ? "پولیس رولز 1934 (Police Rules)" : "Police Rules References"}</span>
                </h3>
                <div className="space-y-3">
                  {currentSop.relatedPoliceRules.map((pr, idx) => (
                    <div key={idx} className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 px-2 py-0.5 rounded">
                          {pr.ruleRef}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                          {language === "ur" ? pr.titleUr : pr.title}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                        {language === "ur" ? pr.summaryUr : pr.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Court Procedures */}
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
                  <Shield className="w-5 h-5 text-slate-600" />
                  <span>{language === "ur" ? "عدالتی کارروائی و کٹہرا پروٹوکول" : "Related Court Procedures"}</span>
                </h3>
                <div className="space-y-3">
                  {currentSop.relatedCourtProcedures.map((cp, idx) => (
                    <div key={idx} className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {language === "ur" ? cp.titleUr : cp.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                        {language === "ur" ? cp.detailUr : cp.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Educational Form Templates */}
          {activeTab === "forms" && (
            <div className="space-y-6">
              <div className="bg-blue-50 dark:bg-blue-950/40 p-4 rounded-xl border border-blue-200/60 dark:border-blue-900/50 text-xs text-blue-900 dark:text-blue-300 flex items-start gap-2">
                <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>
                  {language === "ur"
                    ? "نوٹ: یہ فارمز صرف تعلیمی مقصد اور مشق کے لیے تیار کیے گئے ہیں۔ سرکاری کارروائی کے لیے محکمہ پولیس کے طے شدہ دفتری فارمز استعمال کریں۔"
                    : "Educational Note: These form structures are designed for training, self-audit, and student practice. Always use official Police Department printed stationery for legal filings."}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {currentSop.educationalFormTemplates.map((tmpl, idx) => (
                  <div key={idx} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                        <FileText className="w-4 h-4" />
                        <span>{language === "ur" ? "تعلیمی ٹیمپلیٹ" : "Educational Structure"}</span>
                      </div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">
                        {language === "ur" ? tmpl.titleUr : tmpl.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        {language === "ur" ? tmpl.descriptionUr : tmpl.description}
                      </p>

                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 space-y-2">
                        {tmpl.fields.map((f, fIdx) => (
                          <div key={fIdx} className="bg-slate-50 dark:bg-slate-900/50 p-2.5 rounded border border-slate-200/60 dark:border-slate-700 text-xs">
                            <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                              {language === "ur" ? f.fieldNameUr : f.fieldName}
                            </span>
                            <span className="text-slate-500 dark:text-slate-400 text-[11px] block mt-0.5">
                              {language === "ur" ? f.guideNoteUr : f.guideNote}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => setPreviewTemplate(tmpl)}
                      className="mt-4 w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>{language === "ur" ? "تعلیمی فارم کا پرنٹ پریویو" : "Preview Educational Sheet"}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 5: FAQs */}
          {activeTab === "faqs" && (
            <div className="space-y-4">
              {currentSop.relatedFaqs.map((faq, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
                    <HelpCircle className="w-4 h-4 text-emerald-600" />
                    <span>{language === "ur" ? faq.questionUr : faq.question}</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700/50">
                    {language === "ur" ? faq.answerUr : faq.answer}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Trust System Bar */}
          <div className="bg-slate-900 text-slate-300 p-4 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>
                <strong>{language === "ur" ? "سرکاری ماخذ:" : "Official Source:"}</strong> {currentSop.trustSystem.officialSource}
              </span>
            </div>

            <div className="flex items-center gap-4 text-slate-400">
              <span><strong>{language === "ur" ? "دائرہ اختیار:" : "Jurisdiction:"}</strong> {language === "ur" ? currentSop.trustSystem.applicableJurisdictionUr : currentSop.trustSystem.applicableJurisdiction}</span>
              <span><strong>{language === "ur" ? "ورژن:" : "Ver:"}</strong> {currentSop.trustSystem.version}</span>
              <span><strong>{language === "ur" ? "آخری تصدیق:" : "Last Verified:"}</strong> {currentSop.trustSystem.lastVerified}</span>
            </div>
          </div>
        </div>
      ) : (
        /* SOP List View */
        <div className="space-y-6">
          {/* Search & Category Filter */}
          <div className="bg-white dark:bg-slate-800 p-4 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === "ur"
                    ? "ایس او پی، ایف آئی آر ورک فلو یا شواہد چیک لسٹ تلاش کریں..."
                    : "Search SOPs, FIR workflows, crime scene checklists, laws..."
                }
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 dark:text-white"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1 flex-shrink-0 mr-1">
                <Filter className="w-3.5 h-3.5" />
                <span>{language === "ur" ? "زمرہ جات:" : "Category:"}</span>
              </span>
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    activeCategory === cat
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-slate-100 dark:bg-slate-700/70 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
                  }`}
                >
                  {cat === "All" ? (language === "ur" ? "تمام زمرے" : "All SOPs") : cat}
                </button>
              ))}
            </div>
          </div>

          {/* SOP Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSops.map((sop) => (
              <div
                key={sop.id}
                onClick={() => {
                  setCurrentSopId(sop.id);
                  if (onSelectSop) onSelectSop(sop.id);
                }}
                className="group bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-emerald-500/50 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/50 dark:border-emerald-800/50">
                      {sop.category}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      {sop.trustSystem.version}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {language === "ur" ? sop.titleUr : sop.title}
                  </h3>
                  <div className="text-xs font-medium text-emerald-700 dark:text-emerald-300 mt-0.5 mb-3 font-mono">
                    {sop.titleRomanUr}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
                    {language === "ur" ? sop.objectiveUr : sop.objective}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {sop.requiredDocuments.slice(0, 2).map((doc, dIdx) => (
                      <span key={dIdx} className="bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 text-[11px] px-2 py-0.5 rounded">
                        {language === "ur" ? doc.docNameUr : doc.docName}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs">
                  <span className="text-slate-500 dark:text-slate-400">
                    {sop.stepByStepWorkflow.length} {language === "ur" ? "تفتیشی مراحل" : "Workflow Steps"}
                  </span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>{language === "ur" ? "ایس او پی کھولیں" : "Explore SOP"}</span>
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filteredSops.length === 0 && (
            <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
              <Search className="w-8 h-8 mx-auto text-slate-400 mb-2" />
              <h3 className="text-base font-bold text-slate-700 dark:text-slate-300">
                {language === "ur" ? "کوئی ایس او پی نہیں ملا" : "No SOP matching search criteria"}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {language === "ur" ? "سرچ الفاظ کو تبدیل کر کے دوبارہ کوشش کریں۔" : "Try searching with different keywords like 302, evidence, or challan."}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Educational Form Printable Modal */}
      {previewTemplate && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto space-y-6 border border-slate-200 dark:border-slate-700 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-4">
              <div>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                  {language === "ur" ? "تعلیمی مشق کی چادر" : "Educational Exercise Sheet"}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === "ur" ? previewTemplate.titleUr : previewTemplate.title}
                </h3>
              </div>
              <button
                onClick={() => setPreviewTemplate(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold p-1 text-lg"
              >
                ✕
              </button>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl space-y-4 font-mono text-xs">
              <div className="text-center border-b border-slate-300 dark:border-slate-600 pb-3">
                <div className="font-bold text-sm text-slate-900 dark:text-white uppercase">
                  PAKISTAN POLICE INVESTIGATION EDUCATIONAL TEMPLATE
                </div>
                <div className="text-slate-500 text-[11px] mt-0.5">
                  FOR TRAINING & SELF-AUDIT PURPOSES ONLY
                </div>
              </div>

              {previewTemplate.fields.map((field, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between font-bold text-slate-800 dark:text-slate-200">
                    <span>{field.fieldName} ({field.fieldNameUr})</span>
                    <span className="text-slate-400 font-normal">Line #{idx + 1}</span>
                  </div>
                  <div className="border-b border-dashed border-slate-300 dark:border-slate-600 py-3 text-slate-400 italic">
                    [ Write / Inspect details here ... ]
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    Rule Guidance: {field.guideNote}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setPreviewTemplate(null)}
                className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-xs font-medium"
              >
                {language === "ur" ? "بند کریں" : "Close"}
              </button>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-medium flex items-center gap-1.5 hover:bg-emerald-700"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{language === "ur" ? "پرنٹ ٹیمپلیٹ" : "Print Sheet"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
