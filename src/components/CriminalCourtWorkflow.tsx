import React, { useState, useMemo, useEffect } from "react";
import {
  Scale,
  ShieldAlert,
  FileText,
  Search,
  CheckCircle2,
  AlertTriangle,
  Info,
  ExternalLink,
  Bot,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Layers,
  Sparkles,
  BookOpen,
  Calendar,
  Building2,
  Lock,
  ArrowRight,
  ShieldCheck,
  HelpCircle,
  Award,
  ListFilter,
  Check,
  RotateCcw,
  Copy,
  FileCode,
  Gavel,
  Users
} from "lucide-react";
import { criminalWorkflowStages, WorkflowStage } from "../data/criminalWorkflowData";
import { sampleCourtDocs, SampleCourtDoc } from "../data/courtSampleDocs";
import { matchesSearchQuery, getStageAiQuestions } from "../utils/courtSearch";
import { Section190Module } from "./Section190Module";
import { FramingOfChargeModule } from "./FramingOfChargeModule";
import { ProsecutionEvidenceModule } from "./ProsecutionEvidenceModule";
import { StatementOfAccusedModule } from "./StatementOfAccusedModule";
import { JudgmentModule } from "./JudgmentModule";
import { AppealRevisionModule } from "./AppealRevisionModule";

interface CriminalCourtWorkflowProps {
  onNavigateToGuide?: (guideId: string) => void;
  onAskAi?: (prompt: string) => void;
}

export const CriminalCourtWorkflow: React.FC<CriminalCourtWorkflowProps> = ({
  onNavigateToGuide,
  onAskAi
}) => {
  const [activeStageId, setActiveStageId] = useState<string>("stage-1-complaint");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [langMode, setLangMode] = useState<"en" | "ur" | "roman">("en");
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);
  const [statusFilter, setStatusFilter] = useState<"all" | "completed" | "pending">("all");

  // Track completed stages in localStorage for interactive progress indicator
  const [completedStageIds, setCompletedStageIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("pakguide_completed_stages");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sample Documents modal/drawer state
  const [showDocModal, setShowDocModal] = useState<boolean>(false);
  const [selectedDoc, setSelectedDoc] = useState<SampleCourtDoc | null>(null);
  const [copiedDoc, setCopiedDoc] = useState<boolean>(false);

  // Practice Quiz State
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Section 190 Specialization View State
  const [showSec190Full, setShowSec190Full] = useState<boolean>(true);
  // Charge Framing Specialization View State
  const [showChargeFull, setShowChargeFull] = useState<boolean>(true);
  // Prosecution Evidence Specialization View State
  const [showEvidenceFull, setShowEvidenceFull] = useState<boolean>(true);
  // Statement of Accused & Defence Specialization View State
  const [showAccusedStatementFull, setShowAccusedStatementFull] = useState<boolean>(true);
  // Judgment & Decision Specialization View State
  const [showJudgmentFull, setShowJudgmentFull] = useState<boolean>(true);
  // Appeal & Revision Specialization View State
  const [showAppealRevisionFull, setShowAppealRevisionFull] = useState<boolean>(true);

  useEffect(() => {
    try {
      localStorage.setItem("pakguide_completed_stages", JSON.stringify(completedStageIds));
    } catch (e) {
      console.error("Failed to save progress to localStorage", e);
    }
  }, [completedStageIds]);

  const toggleStageCompletion = (id: string) => {
    setCompletedStageIds((prev) =>
      prev.includes(id) ? prev.filter((sId) => sId !== id) : [...prev, id]
    );
  };

  const resetProgress = () => {
    if (window.confirm("Are you sure you want to reset your stage completion progress?")) {
      setCompletedStageIds([]);
    }
  };

  // Filter stages based on category, search query, and completion status
  const filteredStages = useMemo(() => {
    return criminalWorkflowStages.filter((stage) => {
      // Category filter
      if (selectedCategory !== "All" && stage.category !== selectedCategory) {
        return false;
      }

      // Status filter
      const isDone = completedStageIds.includes(stage.id);
      if (statusFilter === "completed" && !isDone) return false;
      if (statusFilter === "pending" && isDone) return false;

      // Smart Search filter
      if (!searchQuery.trim()) return true;

      return matchesSearchQuery(searchQuery, [
        stage.stepNumber.toString(),
        stage.titleEn,
        stage.titleUr,
        stage.titleRoman,
        stage.sectionRef,
        stage.purposeEn,
        stage.purposeUr,
        stage.purposeRoman,
        stage.responsibleEn,
        ...stage.requiredDocuments.map((d) => `${d.nameEn} ${d.nameUr}`),
        ...stage.relatedSections.map((s) => `${s.section} ${s.title}`)
      ]);
    });
  }, [selectedCategory, searchQuery, statusFilter, completedStageIds]);

  // Currently selected active stage object & index
  const activeIndex = useMemo(() => {
    const idx = criminalWorkflowStages.findIndex((s) => s.id === activeStageId);
    return idx >= 0 ? idx : 0;
  }, [activeStageId]);

  const activeStage = criminalWorkflowStages[activeIndex];

  // Navigation handlers for Prev / Next stage
  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < criminalWorkflowStages.length - 1;

  const goToPrevStage = () => {
    if (hasPrev) {
      setActiveStageId(criminalWorkflowStages[activeIndex - 1].id);
      setExpandedFaqIndex(null);
      setUserAnswers({});
      setQuizSubmitted(false);
    }
  };

  const goToNextStage = () => {
    if (hasNext) {
      setActiveStageId(criminalWorkflowStages[activeIndex + 1].id);
      setExpandedFaqIndex(null);
      setUserAnswers({});
      setQuizSubmitted(false);
    }
  };

  // Helper function to pick correct localized text
  const getLocalized = (en: string, ur: string, roman: string) => {
    if (langMode === "ur") return ur;
    if (langMode === "roman") return roman;
    return en;
  };

  // Contextual AI questions
  const aiQuestions = useMemo(() => {
    return getStageAiQuestions(
      activeStage.stepNumber,
      activeStage.titleEn,
      activeStage.sectionRef
    );
  }, [activeStage]);

  // Sample document related to active stage
  const relatedSampleDoc = useMemo(() => {
    return sampleCourtDocs.find((doc) => doc.relatedStageId === activeStage.id) || sampleCourtDocs[0];
  }, [activeStage]);

  const progressPercent = Math.round(
    (completedStageIds.length / criminalWorkflowStages.length) * 100
  );

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-sans">
      {/* Top Banner Header */}
      <div
        id="criminal-workflow-header"
        className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-emerald-700/30 relative overflow-hidden"
      >
        <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
          <Scale size={280} className="text-white" />
        </div>

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-xs font-semibold rounded-full flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5" />
                PakGuide Judicial Workflow
              </span>
              <span className="px-3 py-1 bg-amber-500/20 text-amber-200 border border-amber-400/30 text-xs font-semibold rounded-full flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" />
                Verifiable Legal Data (CrPC 1898)
              </span>
            </div>

            {/* Language Selector */}
            <div className="flex items-center gap-1 bg-emerald-950/80 p-1 rounded-lg border border-emerald-600/40">
              <button
                onClick={() => setLangMode("en")}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                  langMode === "en"
                    ? "bg-emerald-500 text-slate-950 shadow-xs"
                    : "text-emerald-200 hover:text-white"
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLangMode("ur")}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                  langMode === "ur"
                    ? "bg-emerald-500 text-slate-950 shadow-xs"
                    : "text-emerald-200 hover:text-white"
                }`}
              >
                اردو
              </button>
              <button
                onClick={() => setLangMode("roman")}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                  langMode === "roman"
                    ? "bg-emerald-500 text-slate-950 shadow-xs"
                    : "text-emerald-200 hover:text-white"
                }`}
              >
                Roman Urdu
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              {langMode === "ur"
                ? "پاکستان کا مکمل 22 مرحلہ وار فوجداری عدالتی پروسیجر"
                : langMode === "roman"
                ? "Pakistan Criminal Court Procedure & 22-Stage Judicial Workflow"
                : "Pakistan Criminal Court Procedure & Judicial Workflow"}
            </h1>
            <p className="text-emerald-100 text-sm sm:text-base max-w-3xl leading-relaxed">
              {langMode === "ur"
                ? "شکایت کی وصولی اور ایف آئی آر سے لے کر چالان، فردِ جرم، شہادتوں اور حتمی اپیل تک تمام 22 مراحل کی تفصیلی اور مستند گائیڈ۔"
                : langMode === "roman"
                ? "Complaints, FIR, Taftish, Challan, Charge Framing, Shahadat, Faisla aur Appeal tak tamam 22 stages ki complete legal workflow guide."
                : "A complete, step-by-step educational guide covering all 22 legal stages of Pakistan's Criminal Justice System — from complaint filing to investigation, charge framing, evidence, trial judgment, and appeals."}
            </p>
          </div>

          {/* Interactive Progress Indicator Bar */}
          <div className="bg-emerald-950/60 p-4 rounded-xl border border-emerald-700/50 space-y-2 pt-3">
            <div className="flex items-center justify-between text-xs font-bold text-emerald-200">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                {langMode === "ur" ? "آپ کی پیش رفت:" : "Workflow Study Progress:"}{" "}
                <span className="text-white">
                  {completedStageIds.length} of {criminalWorkflowStages.length} Stages Completed ({progressPercent}%)
                </span>
              </span>
              {completedStageIds.length > 0 && (
                <button
                  onClick={resetProgress}
                  className="text-[11px] text-emerald-300 hover:text-white flex items-center gap-1 underline transition"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              )}
            </div>
            <div className="w-full bg-emerald-950 rounded-full h-2.5 overflow-hidden border border-emerald-800">
              <div
                className="bg-gradient-to-r from-emerald-400 to-teal-300 h-2.5 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Verification Trust Badge */}
          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-emerald-200/90 border-t border-emerald-700/50">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>
                <strong>Source:</strong> {activeStage.trustMetadata.officialSource}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span>
                <strong>Verified:</strong> {activeStage.trustMetadata.lastVerifiedDate} ({activeStage.trustMetadata.versionNumber})
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-emerald-400" />
              <span>
                <strong>Scope:</strong> {activeStage.trustMetadata.applicableScope}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Control Bar: Search, Category Filters, Progress Filter */}
      <div id="workflow-controls" className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Enhanced Search Box */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                langMode === "ur"
                  ? "مرحلہ، دفعہ (154, 161, 173, 497)، یا اصطلاح (Challan, Bail, FIR) تلاش کریں..."
                  : "Search stages, sections (154, 161, 173, 497, 302), legal terms (FIR, Challan, Remand, Bail)..."
              }
              className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 px-1 py-0.5"
              >
                Clear
              </button>
            )}
          </div>

          {/* Status Progress Filter */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg self-start md:self-auto border border-slate-200 text-xs">
            <span className="text-slate-500 font-medium px-2 flex items-center gap-1">
              <ListFilter className="w-3.5 h-3.5" /> Filter:
            </span>
            <button
              onClick={() => setStatusFilter("all")}
              className={`px-2.5 py-1 rounded-md font-semibold transition ${
                statusFilter === "all" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              All (22)
            </button>
            <button
              onClick={() => setStatusFilter("completed")}
              className={`px-2.5 py-1 rounded-md font-semibold transition ${
                statusFilter === "completed" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Done ({completedStageIds.length})
            </button>
            <button
              onClick={() => setStatusFilter("pending")}
              className={`px-2.5 py-1 rounded-md font-semibold transition ${
                statusFilter === "pending" ? "bg-amber-600 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Pending ({criminalWorkflowStages.length - completedStageIds.length})
            </button>
          </div>
        </div>

        {/* Phase Category Filters */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <span className="text-xs font-medium text-slate-500 flex items-center gap-1 mr-1">
            <Layers className="w-3.5 h-3.5" />
            {langMode === "ur" ? "مراحل فلٹر:" : "Phase Filter:"}
          </span>
          {[
            { id: "All", labelEn: "All 22 Stages", labelUr: "تمام 22 مراحل", labelRoman: "Tamam 22 Stages" },
            { id: "Police Investigation Phase", labelEn: "1. Police Investigation (1-13)", labelUr: "1. پولیس تفتیشی مرحلہ (1-13)", labelRoman: "1. Police Investigation (1-13)" },
            { id: "Judicial Trial Phase", labelEn: "2. Judicial Trial (14-19)", labelUr: "2. عدالتی ٹرائل (14-19)", labelRoman: "2. Judicial Trial (14-19)" },
            { id: "Post-Trial & Remedies", labelEn: "3. Appeals & Post-Trial (20-22)", labelUr: "3. اپیلیں و حتمی مرحلہ (20-22)", labelRoman: "3. Appeals & Post-Trial (20-22)" }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                selectedCategory === cat.id
                  ? "bg-emerald-100 text-emerald-800 border border-emerald-300 font-semibold shadow-xs"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {getLocalized(cat.labelEn, cat.labelUr, cat.labelRoman)}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Left = Interactive Timeline Index (1-22), Right = Selected Stage Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Stage Cards / Timeline Navigator */}
        <div id="workflow-timeline-index" className="lg:col-span-5 bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-5 space-y-3 max-h-[850px] overflow-y-auto sticky top-20">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              <h2 className="text-sm font-bold text-slate-900">
                {langMode === "ur"
                  ? `فوجداری مراحل کی فہرست (${filteredStages.length})`
                  : `Criminal Stages Index (${filteredStages.length})`}
              </h2>
            </div>
            <span className="text-[11px] text-slate-400 font-mono">
              Click stage to open
            </span>
          </div>

          {filteredStages.length === 0 ? (
            <div className="text-center py-8 space-y-2">
              <Info className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-xs text-slate-500">
                {langMode === "ur" ? "کوئی مرحلہ نہیں ملا۔" : "No stages match your search query or filter."}
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                  setStatusFilter("all");
                }}
                className="text-xs text-emerald-600 font-medium underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="relative space-y-3 pl-2">
              {/* Connecting vertical line */}
              <div className="absolute left-6 top-3 bottom-3 w-0.5 bg-slate-200 z-0 pointer-events-none" />

              {filteredStages.map((stage) => {
                const isActive = stage.id === activeStageId;
                const isCompleted = completedStageIds.includes(stage.id);
                const title = getLocalized(stage.titleEn, stage.titleUr, stage.titleRoman);

                return (
                  <div
                    key={stage.id}
                    onClick={() => {
                      setActiveStageId(stage.id);
                      setExpandedFaqIndex(null);
                      setUserAnswers({});
                      setQuizSubmitted(false);
                    }}
                    className={`relative z-10 cursor-pointer p-3.5 rounded-xl border transition-all duration-150 flex items-start gap-3 ${
                      isActive
                        ? "bg-emerald-50/90 border-emerald-500 shadow-md ring-1 ring-emerald-400/50"
                        : isCompleted
                        ? "bg-emerald-50/30 border-slate-200 hover:border-emerald-300"
                        : "bg-white border-slate-200 hover:border-emerald-300 hover:bg-slate-50/80 shadow-xs"
                    }`}
                  >
                    {/* Circle Step Badge with Completion Checkmark */}
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleStageCompletion(stage.id);
                      }}
                      title={isCompleted ? "Mark as Incomplete" : "Mark as Completed"}
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 transition-all ${
                        isCompleted
                          ? "bg-emerald-600 text-white shadow-xs ring-2 ring-emerald-300"
                          : isActive
                          ? "bg-emerald-700 text-white shadow-sm ring-2 ring-emerald-200"
                          : "bg-slate-100 text-slate-700 border border-slate-300 hover:bg-emerald-100"
                      }`}
                    >
                      {isCompleted ? <Check className="w-4 h-4" /> : stage.stepNumber}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded-full uppercase tracking-wider truncate max-w-[140px]">
                          {stage.sectionRef}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {isCompleted && (
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                              ✓ Done
                            </span>
                          )}
                          <span className="text-[10px] text-slate-400 shrink-0 font-mono">
                            {stage.stepNumber}/22
                          </span>
                        </div>
                      </div>

                      <h3
                        className={`text-xs sm:text-sm font-bold leading-snug line-clamp-2 ${
                          isActive ? "text-emerald-950" : "text-slate-800"
                        }`}
                      >
                        {title}
                      </h3>

                      <p className="text-[11px] text-slate-500 line-clamp-1">
                        {getLocalized(stage.purposeEn, stage.purposeUr, stage.purposeRoman)}
                      </p>
                    </div>

                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isActive ? "text-emerald-600 translate-x-0.5" : "text-slate-300"
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Detailed View of Active Stage */}
        <div id="workflow-stage-details" className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-6">
            {/* Stage Title Header with Stage Prev/Next Nav Controls & Completion Button */}
            <div className="space-y-4 pb-6 border-b border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full border border-emerald-300 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  {getLocalized(activeStage.category, activeStage.categoryUr, activeStage.categoryRoman)}
                </span>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-extrabold rounded-full border border-amber-300 font-mono">
                    {activeStage.sectionRef}
                  </span>

                  {/* Mark Stage as Completed Toggle Button */}
                  <button
                    onClick={() => toggleStageCompletion(activeStage.id)}
                    className={`px-3 py-1 text-xs font-bold rounded-full border transition flex items-center gap-1.5 ${
                      completedStageIds.includes(activeStage.id)
                        ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-300"
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{completedStageIds.includes(activeStage.id) ? "Stage Completed ✓" : "Mark Completed"}</span>
                  </button>
                </div>
              </div>

              {/* Step Title */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black text-base shrink-0 shadow-sm mt-0.5">
                  #{activeStage.stepNumber}
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
                    {getLocalized(activeStage.titleEn, activeStage.titleUr, activeStage.titleRoman)}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                    {activeStage.titleEn !== activeStage.titleUr && (
                      <span className="text-emerald-700 font-normal">
                        {activeStage.titleUr} &bull; {activeStage.titleRoman}
                      </span>
                    )}
                  </p>
                </div>
              </div>

              {/* PREVIOUS / NEXT STAGE NAVIGATION BAR */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                <button
                  onClick={goToPrevStage}
                  disabled={!hasPrev}
                  className={`px-3 py-1.5 rounded-lg border flex items-center gap-1.5 font-bold transition ${
                    hasPrev
                      ? "bg-slate-100 hover:bg-emerald-100 text-slate-800 border-slate-300 hover:border-emerald-300"
                      : "bg-slate-50 text-slate-300 border-slate-200 cursor-not-allowed"
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous Stage</span>
                </button>

                <span className="font-semibold text-slate-500 text-[11px] font-mono">
                  Stage {activeStage.stepNumber} of {criminalWorkflowStages.length}
                </span>

                <button
                  onClick={goToNextStage}
                  disabled={!hasNext}
                  className={`px-3 py-1.5 rounded-lg border flex items-center gap-1.5 font-bold transition ${
                    hasNext
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600 shadow-xs"
                      : "bg-slate-50 text-slate-300 border-slate-200 cursor-not-allowed"
                  }`}
                >
                  <span>Next Stage</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* SPECIAL SECTION 190 CrPC MODULE PROMINENT BANNER FOR STAGE 14 */}
            {activeStage.id === "stage-14-cognizance" && (
              <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-2xl p-5 border border-emerald-700/60 shadow-md space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 bg-amber-400 text-slate-950 font-black text-[10px] uppercase rounded tracking-wider">
                      Specialization Module Included
                    </span>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Gavel className="w-4 h-4 text-emerald-400" />
                      Section 190 Cr.P.C. Cognizance Module & Interactive Tools
                    </h3>
                    <p className="text-xs text-emerald-100/90">
                      Explore the full statutory provisions, 173 → 190 workflow, positive/negative report rules, 3 police examples & Section 190 Readiness Checklist.
                    </p>
                  </div>

                  <button
                    onClick={() => setShowSec190Full(!showSec190Full)}
                    className="px-4 py-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-extrabold rounded-xl shadow transition shrink-0 flex items-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4 text-slate-950" />
                    <span>{showSec190Full ? "Collapse Sec 190 View" : "Expand Full Sec 190 Module"}</span>
                  </button>
                </div>

                {showSec190Full && (
                  <div className="pt-3 border-t border-emerald-800/80">
                    <Section190Module
                      language={langMode}
                      onNavigateToLaw={(id) => onNavigateToGuide?.(`statute-${id}`)}
                      onAskAi={onAskAi}
                    />
                  </div>
                )}
              </div>
            )}

            {/* SPECIAL CHARGE / FRAMING OF CHARGE MODULE PROMINENT BANNER FOR STAGE 15 */}
            {activeStage.id === "stage-15-charge-framing" && (
              <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 text-white rounded-2xl p-5 border border-purple-700/60 shadow-md space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 bg-amber-400 text-slate-950 font-black text-[10px] uppercase rounded tracking-wider">
                      Specialization Module Included
                    </span>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Gavel className="w-4 h-4 text-purple-400" />
                      Charge / Framing of Charge Module & Interactive Tools
                    </h3>
                    <p className="text-xs text-purple-100/90">
                      Explore form & contents of charge, joinder rules, alteration under Sec 227 CrPC, Magistrate vs Sessions comparison & Police Pre-Charge Checklist.
                    </p>
                  </div>

                  <button
                    onClick={() => setShowChargeFull(!showChargeFull)}
                    className="px-4 py-2 bg-purple-400 hover:bg-purple-300 text-slate-950 text-xs font-extrabold rounded-xl shadow transition shrink-0 flex items-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4 text-slate-950" />
                    <span>{showChargeFull ? "Collapse Charge View" : "Expand Full Charge Module"}</span>
                  </button>
                </div>

                {showChargeFull && (
                  <div className="pt-3 border-t border-purple-800/80">
                    <FramingOfChargeModule
                      language={langMode}
                      onNavigateToLaw={(id) => onNavigateToGuide?.(`statute-${id}`)}
                      onAskAi={onAskAi}
                    />
                  </div>
                )}
              </div>
            )}

            {/* SPECIAL PROSECUTION EVIDENCE MODULE PROMINENT BANNER FOR STAGE 16 */}
            {activeStage.id === "stage-16-prosecution-evidence" && (
              <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white rounded-2xl p-5 border border-blue-700/60 shadow-md space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 bg-amber-400 text-slate-950 font-black text-[10px] uppercase rounded tracking-wider">
                      Specialization Module Included
                    </span>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Users className="w-4 h-4 text-amber-400" />
                      Prosecution Evidence & Witness Examination Module
                    </h3>
                    <p className="text-xs text-blue-100/90">
                      Explore Examination-in-Chief, Jarah (Cross-Examination), Re-Exam, Witness categories, 161 vs 164 vs Evidence, IO & Medical evidence, Art 140 QSO confrontation & Readiness Checklist.
                    </p>
                  </div>

                  <button
                    onClick={() => setShowEvidenceFull(!showEvidenceFull)}
                    className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold rounded-xl shadow transition shrink-0 flex items-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4 text-slate-950" />
                    <span>{showEvidenceFull ? "Collapse Evidence View" : "Expand Full Evidence Module"}</span>
                  </button>
                </div>

                {showEvidenceFull && (
                  <div className="pt-3 border-t border-blue-800/80">
                    <ProsecutionEvidenceModule
                      language={langMode}
                      onNavigateToLaw={(id) => onNavigateToGuide?.(`statute-${id}`)}
                      onAskAi={onAskAi}
                    />
                  </div>
                )}
              </div>
            )}

            {/* SPECIAL STATEMENT OF ACCUSED & DEFENCE MODULE PROMINENT BANNER FOR STAGE 17 */}
            {activeStage.id === "stage-17-defence-evidence" && (
              <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white rounded-2xl p-5 border border-amber-500/50 shadow-md space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 bg-amber-400 text-slate-950 font-black text-[10px] uppercase rounded tracking-wider">
                      Specialization Module Included
                    </span>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Users className="w-4 h-4 text-amber-400" />
                      Statement of Accused (Sec 342) & Defence Evidence Module
                    </h3>
                    <p className="text-xs text-blue-100/90">
                      Explore Sec 342 Examination, Sec 340(2) Sworn Evidence, Defence Witnesses (DWs), Defence Documents, Alibi (Art 11 QSO), Comparison Matrix & Trial Readiness Checklist.
                    </p>
                  </div>

                  <button
                    onClick={() => setShowAccusedStatementFull(!showAccusedStatementFull)}
                    className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold rounded-xl shadow transition shrink-0 flex items-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4 text-slate-950" />
                    <span>{showAccusedStatementFull ? "Collapse Statement View" : "Expand Full Statement & Defence Module"}</span>
                  </button>
                </div>

                {showAccusedStatementFull && (
                  <div className="pt-3 border-t border-blue-800/80">
                    <StatementOfAccusedModule
                      language={langMode}
                      onNavigateToLaw={(id) => onNavigateToGuide?.(`statute-${id}`)}
                      onAskAi={onAskAi}
                    />
                  </div>
                )}
              </div>
            )}

            {/* SPECIAL JUDGMENT / DECISION MODULE PROMINENT BANNER FOR STAGE 19 */}
            {activeStage.id === "stage-19-judgment" && (
              <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white rounded-2xl p-5 border border-amber-500/50 shadow-md space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 bg-amber-400 text-slate-950 font-black text-[10px] uppercase rounded tracking-wider">
                      Specialization Module Included
                    </span>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Gavel className="w-4 h-4 text-amber-400" />
                      Judgment & Decision Module (عدالتی فیصلہ / بریت و سزا)
                    </h3>
                    <p className="text-xs text-blue-100/90">
                      Explore Sec 366/367 CrPC, Proof of Offence Ingredients, Presumption of Innocence, Benefit of Doubt, Conviction, Acquittal, Sentencing (PPC 53 & Sec 382-B) & Appeals.
                    </p>
                  </div>

                  <button
                    onClick={() => setShowJudgmentFull(!showJudgmentFull)}
                    className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold rounded-xl shadow transition shrink-0 flex items-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4 text-slate-950" />
                    <span>{showJudgmentFull ? "Collapse Judgment View" : "Expand Full Judgment & Decision Module"}</span>
                  </button>
                </div>

                {showJudgmentFull && (
                  <div className="pt-3 border-t border-blue-800/80">
                    <JudgmentModule
                      language={langMode}
                      onNavigateToLaw={(id) => onNavigateToGuide?.(`statute-${id}`)}
                      onAskAi={onAskAi}
                    />
                  </div>
                )}
              </div>
            )}

            {/* SPECIAL APPEAL / REVISION MODULE PROMINENT BANNER FOR STAGE 20 & STAGE 21 */}
            {(activeStage.id === "stage-20-appeal" || activeStage.id === "stage-21-revision") && (
              <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 text-white rounded-2xl p-5 border border-amber-500/50 shadow-md space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 bg-amber-400 text-slate-950 font-black text-[10px] uppercase rounded tracking-wider">
                      Specialization Module Included
                    </span>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Scale className="w-4 h-4 text-amber-400" />
                      Appeal, Revision & Post-Judgment Remedies Module
                    </h3>
                    <p className="text-xs text-blue-100/90">
                      Explore Conviction Appeals (408/410), Acquittal Remedies (417), Revisional Powers (435/439), Sentence Suspension (426), Limitation Rules, 6 Examples & Filing Checklist.
                    </p>
                  </div>

                  <button
                    onClick={() => setShowAppealRevisionFull(!showAppealRevisionFull)}
                    className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold rounded-xl shadow transition shrink-0 flex items-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4 text-slate-950" />
                    <span>{showAppealRevisionFull ? "Collapse Appeal/Revision View" : "Expand Full Appeal & Revision Module"}</span>
                  </button>
                </div>

                {showAppealRevisionFull && (
                  <div className="pt-3 border-t border-blue-800/80">
                    <AppealRevisionModule
                      language={langMode}
                      onNavigateToLaw={(id) => onNavigateToGuide?.(`statute-${id}`)}
                      onAskAi={onAskAi}
                    />
                  </div>
                )}
              </div>
            )}

            {/* Purpose & Responsible Authority */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-wider">
                  <Info className="w-4 h-4 text-emerald-600" />
                  {langMode === "ur" ? "مقصد (Purpose)" : "Purpose & Scope"}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {getLocalized(activeStage.purposeEn, activeStage.purposeUr, activeStage.purposeRoman)}
                </p>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-wider">
                  <Building2 className="w-4 h-4 text-emerald-600" />
                  {langMode === "ur" ? "پابند افسر / اتھارٹی" : "Responsible Authority"}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-semibold">
                  {getLocalized(activeStage.responsibleEn, activeStage.responsibleUr, activeStage.responsibleRoman)}
                </p>
              </div>
            </div>

            {/* Required Documents */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-600" />
                {langMode === "ur" ? "ضروری دستاویزات و فارمز" : "Required Documents & Memos"}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeStage.requiredDocuments.map((doc, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-200/80 flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="text-xs space-y-0.5">
                      <p className="font-bold text-slate-800">
                        {getLocalized(doc.nameEn, doc.nameUr, doc.nameRoman)}
                      </p>
                      {doc.descEn && (
                        <p className="text-[11px] text-slate-600 leading-snug">
                          {doc.descEn}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step-by-Step Procedure */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-600" />
                {langMode === "ur" ? "مرحلہ وار پروسیجر" : "Step-by-Step Legal Process"}
              </h3>
              <div className="space-y-2.5">
                {activeStage.stepByStepProcess.map((step) => (
                  <div
                    key={step.stepNo}
                    className="p-3.5 bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition space-y-1"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px] flex items-center justify-center shrink-0">
                        {step.stepNo}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                        {getLocalized(step.titleEn, step.titleUr, step.titleRoman)}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-600 pl-7 leading-relaxed">
                      {getLocalized(step.descEn, step.descUr, step.descRoman)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Educational Sample Document Preview Action Banner */}
            {relatedSampleDoc && (
              <div className="bg-slate-100 border border-slate-300 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <div className="space-y-1">
                  <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[10px]">
                    Educational Template Available
                  </span>
                  <h4 className="font-bold text-slate-900">{relatedSampleDoc.titleEn}</h4>
                  <p className="text-slate-600 text-[11px]">{relatedSampleDoc.descriptionEn}</p>
                </div>
                <button
                  onClick={() => {
                    setSelectedDoc(relatedSampleDoc);
                    setShowDocModal(true);
                  }}
                  className="px-3 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg shadow-xs flex items-center gap-1.5 shrink-0 transition"
                >
                  <FileCode className="w-4 h-4" /> View Sample Template
                </button>
              </div>
            )}

            {/* Possible Outcomes */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <ChevronRight className="w-4 h-4 text-emerald-600" />
                {langMode === "ur" ? "ممکنہ نتائج (Possible Outcomes)" : "Possible Legal Outcomes"}
              </h3>
              <div className="space-y-2">
                {activeStage.possibleOutcomes.map((outcome, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2 text-xs font-medium text-slate-800"
                  >
                    <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <span>{getLocalized(outcome.outcomeEn, outcome.outcomeUr, outcome.outcomeRoman)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Common Mistakes & Proactive Solutions */}
            <div className="bg-amber-50/80 rounded-xl p-4 border border-amber-200/80 space-y-3">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-xs uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                {langMode === "ur" ? "عام غلطیاں اور ان کا قانونی حل" : "Common Mistakes & Proactive Solutions"}
              </div>

              {activeStage.commonMistakes.map((item, idx) => (
                <div key={idx} className="space-y-1.5 text-xs">
                  <p className="text-amber-900 font-semibold flex items-start gap-1.5">
                    <span className="text-amber-600 font-bold">&bull;</span>
                    <strong>Mistake:</strong> {getLocalized(item.mistakeEn, item.mistakeUr, item.mistakeRoman)}
                  </p>
                  <p className="text-emerald-900 font-semibold bg-emerald-100/60 p-2.5 rounded-lg border border-emerald-200/80 flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Solution:</strong> {getLocalized(item.solutionEn, item.solutionUr, item.solutionRoman)}
                    </span>
                  </p>
                </div>
              ))}
            </div>

            {/* Important Notes & Statutory Rights */}
            <div className="bg-emerald-950 text-emerald-100 rounded-xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-300 uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4 text-emerald-400" />
                {langMode === "ur" ? "اہم قانونی نکات و آئینی حقوق" : "Key Legal Notes & Constitutional Protections"}
              </div>
              <ul className="space-y-1.5 text-xs text-emerald-200/90 leading-relaxed list-disc list-inside">
                {activeStage.importantNotes.map((note, idx) => (
                  <li key={idx}>
                    {getLocalized(note.noteEn, note.noteUr, note.noteRoman)}
                  </li>
                ))}
              </ul>
            </div>

            {/* Related Statutory Sections & Laws */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-600" />
                {langMode === "ur" ? "متعلقہ قانون و دفعات" : "Related Statutory Sections"}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeStage.relatedSections.map((sec, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                      {sec.section}
                    </span>
                    <p className="text-xs text-slate-700 font-medium">
                      {langMode === "ur" ? sec.descriptionUr : sec.descriptionEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Smart Cross-Linking: Related Guides & FAQs Accordion */}
            <div className="space-y-4 pt-2 border-t border-slate-200">
              {/* Related Guides Links */}
              {activeStage.relatedGuides.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                    {langMode === "ur" ? "متعلقہ تفصیلی گائیڈز:" : "Related Detailed Guides:"}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeStage.relatedGuides.map((guide) => (
                      <button
                        key={guide.id}
                        onClick={() => onNavigateToGuide?.(guide.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-900 text-xs font-medium rounded-lg border border-slate-200 hover:border-emerald-300 transition"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{langMode === "ur" ? guide.titleUr : guide.titleEn}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQs Accordion */}
              {activeStage.relatedFaqs.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                    {langMode === "ur" ? "ہمیشہ پوچھے جانے والے سوالات (FAQs):" : "Frequently Asked Questions:"}
                  </h4>
                  <div className="space-y-2">
                    {activeStage.relatedFaqs.map((faq, idx) => {
                      const isExpanded = expandedFaqIndex === idx;
                      return (
                        <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                          <button
                            onClick={() => setExpandedFaqIndex(isExpanded ? null : idx)}
                            className="w-full p-3 bg-slate-50 hover:bg-slate-100 text-left flex items-center justify-between text-xs font-bold text-slate-800 transition"
                          >
                            <span>
                              Q: {getLocalized(faq.questionEn, faq.questionUr, faq.questionRoman)}
                            </span>
                            {isExpanded ? (
                              <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                            ) : (
                              <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                            )}
                          </button>
                          {isExpanded && (
                            <div className="p-3 bg-white text-xs text-slate-700 leading-relaxed border-t border-slate-200">
                              {getLocalized(faq.answerEn, faq.answerUr, faq.answerRoman)}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* AI ASSISTANT INTEGRATION PANEL */}
            <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white rounded-xl p-5 space-y-4 shadow-md">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1 text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs font-bold text-emerald-300">
                    <Sparkles className="w-4 h-4" />
                    PakGuide AI Assistant Integration
                  </div>
                  <h4 className="text-sm font-bold text-white">
                    {langMode === "ur"
                      ? `اس مرحلے (${activeStage.sectionRef}) پر مزید سوالات AI سے پوچھیں`
                      : `Have a specific legal question about Stage ${activeStage.stepNumber} (${activeStage.sectionRef})?`}
                  </h4>
                  <p className="text-xs text-emerald-200/90">
                    Ask PakGuide AI for custom clarification, section references, or procedural guidance under Pakistani law.
                  </p>
                </div>

                <button
                  onClick={() => {
                    const prompt = `Explain Stage ${activeStage.stepNumber}: ${activeStage.titleEn} (${activeStage.sectionRef}) under Pakistani Criminal Procedure Code in simple terms with practical legal advice for a citizen.`;
                    onAskAi?.(prompt);
                  }}
                  className="px-4 py-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-extrabold rounded-lg shadow-sm transition flex items-center gap-2 shrink-0"
                >
                  <Bot className="w-4 h-4" />
                  <span>Ask AI Assistant</span>
                </button>
              </div>

              {/* Contextual Suggested Questions Chips */}
              <div className="space-y-1.5 pt-2 border-t border-emerald-700/60">
                <span className="text-[11px] font-bold text-emerald-200 block uppercase tracking-wider">
                  Suggested Context-Aware Questions:
                </span>
                <div className="flex flex-wrap gap-2">
                  {aiQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => onAskAi?.(q)}
                      className="text-left text-xs bg-emerald-900/80 hover:bg-emerald-700 text-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-600/50 transition flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3 h-3 text-emerald-300 shrink-0" />
                      <span>{q}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* TRUST PANEL (Mandatory Metadata & Disclaimer) */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs space-y-2 text-slate-600">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Verified Legal Data Trust Panel
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-medium pt-1">
                <div>
                  <span className="text-slate-400 block">Official Source:</span>
                  <span className="text-slate-800 font-bold">{activeStage.trustMetadata.officialSource}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Last Verified:</span>
                  <span className="text-slate-800 font-bold">{activeStage.trustMetadata.lastVerifiedDate}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Version:</span>
                  <span className="text-slate-800 font-bold">{activeStage.trustMetadata.versionNumber}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Scope:</span>
                  <span className="text-slate-800 font-bold">{activeStage.trustMetadata.applicableScope}</span>
                </div>
              </div>

              <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-200 leading-relaxed italic">
                <strong>Educational Disclaimer:</strong> PakGuide is an educational legal awareness platform. The workflows, statutory references (CrPC, PPC), and procedures described are provided for legal literacy and academic reference only. For specific litigation, please consult a registered Advocate of High Court.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SAMPLE LEGAL DOCUMENT TEMPLATE MODAL */}
      {showDocModal && selectedDoc && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 space-y-4 shadow-2xl border border-slate-200 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 font-bold text-xs rounded">
                  {selectedDoc.category} &bull; {selectedDoc.applicableLaw}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">{selectedDoc.titleEn}</h3>
                <p className="text-xs text-slate-500 font-urdu">{selectedDoc.titleUr}</p>
              </div>
              <button
                onClick={() => setShowDocModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-lg px-2"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">{selectedDoc.descriptionEn}</p>

            {/* Template Box */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 uppercase">English Template Draft:</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(selectedDoc.templateTextEn);
                    setCopiedDoc(true);
                    setTimeout(() => setCopiedDoc(false), 2000);
                  }}
                  className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded flex items-center gap-1 transition"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedDoc ? "Copied to Clipboard!" : "Copy Template"}</span>
                </button>
              </div>
              <pre className="p-4 bg-slate-900 text-slate-100 rounded-xl text-xs font-mono whitespace-pre-wrap overflow-x-auto leading-relaxed border border-slate-800 max-h-60">
                {selectedDoc.templateTextEn}
              </pre>

              <span className="text-xs font-bold text-slate-700 uppercase block pt-2">Urdu Draft:</span>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-urdu text-slate-900 whitespace-pre-wrap leading-loose">
                {selectedDoc.templateTextUr}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setShowDocModal(false)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs rounded-lg transition"
              >
                Close Template
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
