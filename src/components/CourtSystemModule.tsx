import React, { useState, useMemo } from "react";
import {
  Scale,
  Search,
  BookOpen,
  Building2,
  GitFork,
  HelpCircle,
  FileText,
  Gavel,
  ShieldAlert,
  GraduationCap,
  Sparkles,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Info,
  Clock,
  ShieldCheck,
  UserCheck,
  Award,
  Layers,
  BookMarked,
  Copy,
  FileCode,
  HelpCircle as QuizIcon
} from "lucide-react";
import {
  pakistanCourtsData,
  courtHierarchyData,
  glossaryTerms,
  CourtTypeData,
  GlossaryTerm
} from "../data/courtsData";
import { sampleCourtDocs, SampleCourtDoc } from "../data/courtSampleDocs";
import { matchesSearchQuery, getCourtAiQuestions } from "../utils/courtSearch";

interface CourtSystemModuleProps {
  onNavigateToGuide?: (guideId: string) => void;
  onAskAi?: (query: string) => void;
}

type ActiveTab = "courts" | "hierarchy" | "glossary" | "role" | "sample-docs";
type RoleType = "citizen" | "police" | "student" | "aspirant";

export const CourtSystemModule: React.FC<CourtSystemModuleProps> = ({
  onNavigateToGuide,
  onAskAi
}) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>("courts");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedCourtId, setSelectedCourtId] = useState<string>(pakistanCourtsData[0].id);
  const [activeRole, setActiveRole] = useState<RoleType>("citizen");
  const [glossaryCategory, setGlossaryCategory] = useState<string>("All");
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);

  // Sample Documents modal state
  const [showDocModal, setShowDocModal] = useState<boolean>(false);
  const [selectedDoc, setSelectedDoc] = useState<SampleCourtDoc | null>(null);
  const [copiedDoc, setCopiedDoc] = useState<boolean>(false);

  // Categories list
  const categories = ["All", "Judicial Courts", "Special Courts & Tribunals"];

  // Filtered Courts using Smart Search matching
  const filteredCourts = useMemo(() => {
    return pakistanCourtsData.filter((court) => {
      const matchesCategory =
        selectedCategory === "All" || court.category === selectedCategory;
      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;

      return matchesSearchQuery(searchQuery, [
        court.nameEn,
        court.nameUr,
        court.nameRoman,
        court.purposeEn,
        court.purposeUr,
        court.purposeRoman,
        court.jurisdictionEn,
        ...court.casesHeardEn,
        ...court.relatedLaws
      ]);
    });
  }, [searchQuery, selectedCategory]);

  // Selected Court Object
  const selectedCourt = useMemo(() => {
    return (
      pakistanCourtsData.find((c) => c.id === selectedCourtId) ||
      pakistanCourtsData[0]
    );
  }, [selectedCourtId]);

  // Contextual AI Questions for Selected Court
  const aiQuestions = useMemo(() => {
    return getCourtAiQuestions(selectedCourt.nameEn, selectedCourt.category);
  }, [selectedCourt]);

  // Related Sample Document for Selected Court
  const relatedSampleDoc = useMemo(() => {
    return sampleCourtDocs.find((doc) => doc.relatedCourtId === selectedCourt.id) || sampleCourtDocs[3]; // Vakalatnama
  }, [selectedCourt]);

  // Filtered Glossary Terms using Smart Search
  const filteredGlossary = useMemo(() => {
    return glossaryTerms.filter((item) => {
      const matchesCat =
        glossaryCategory === "All" || item.category === glossaryCategory;
      if (!matchesCat) return false;

      if (!searchQuery.trim()) return true;

      return matchesSearchQuery(searchQuery, [
        item.termEn,
        item.termUr,
        item.termRoman,
        item.meaningEn,
        item.meaningUr,
        item.meaningRoman
      ]);
    });
  }, [searchQuery, glossaryCategory]);

  // Unique Glossary Categories
  const glossaryCategories = useMemo(() => {
    const cats = Array.from(new Set(glossaryTerms.map((t) => t.category)));
    return ["All", ...cats];
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-800 to-slate-900 rounded-2xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 opacity-10 pointer-events-none">
          <Scale className="w-96 h-96 text-emerald-300" />
        </div>
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 rounded-full text-xs font-semibold text-emerald-300 backdrop-blur-md">
            <Scale className="w-3.5 h-3.5" /> Official Judicial Educational Portal
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Pakistan Court System <span className="text-emerald-400 font-normal text-2xl sm:text-3xl block sm:inline font-urdu">عَدالتی نِظامِ پاکستان</span>
          </h1>
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
            Comprehensive guide to Civil, Family, Sessions, Magistrate, and Special Courts in Pakistan.
            Understand court jurisdictions, appeal hierarchies, filing procedures, and legal terminology in English, Urdu, and Roman Urdu.
          </p>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="bg-white/10 backdrop-blur-md border border-white/10 p-3 rounded-xl text-center">
              <span className="block text-xl font-bold text-emerald-300">13+</span>
              <span className="text-xs text-slate-300">Court Types</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/10 p-3 rounded-xl text-center">
              <span className="block text-xl font-bold text-emerald-300">4 Tier</span>
              <span className="text-xs text-slate-300">Appellate Hierarchy</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/10 p-3 rounded-xl text-center">
              <span className="block text-xl font-bold text-emerald-300">4 Roles</span>
              <span className="text-xs text-slate-300">Tailored Views</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/10 p-3 rounded-xl text-center">
              <span className="block text-xl font-bold text-emerald-300">3 Langs</span>
              <span className="text-xs text-slate-300">EN / UR / Roman</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setActiveTab("courts")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
            activeTab === "courts"
              ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Court Directory & Jurisdictions</span>
        </button>

        <button
          onClick={() => setActiveTab("hierarchy")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
            activeTab === "hierarchy"
              ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          <GitFork className="w-4 h-4" />
          <span>Court Hierarchy & Appeal Flow</span>
        </button>

        <button
          onClick={() => setActiveTab("glossary")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
            activeTab === "glossary"
              ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          <BookMarked className="w-4 h-4" />
          <span>Searchable Glossary</span>
        </button>

        <button
          onClick={() => setActiveTab("role")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
            activeTab === "role"
              ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>Role-Based Guide</span>
        </button>

        <button
          onClick={() => setActiveTab("sample-docs")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
            activeTab === "sample-docs"
              ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          <FileCode className="w-4 h-4" />
          <span>Sample Forms & Drafts</span>
        </button>
      </div>

      {/* SEARCH BAR (Visible across Court Directory, Glossary, Sample Docs) */}
      {(activeTab === "courts" || activeTab === "glossary" || activeTab === "sample-docs") && (
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by court name, legal term (bail, FIR, khula, challan), section, or law (English, اردو, Roman Urdu)..."
              className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
            />
          </div>

          {/* Categories Filter for Court Directory */}
          {activeTab === "courts" && (
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="font-semibold text-slate-500">Filter Category:</span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg border font-medium transition-all ${
                    selectedCategory === cat
                      ? "bg-emerald-50 border-emerald-500 text-emerald-800 font-semibold"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {/* Categories Filter for Glossary */}
          {activeTab === "glossary" && (
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="font-semibold text-slate-500">Category Filter:</span>
              {glossaryCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setGlossaryCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg border font-medium transition-all ${
                    glossaryCategory === cat
                      ? "bg-emerald-50 border-emerald-500 text-emerald-800 font-semibold"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 1: COURT TYPES & DETAILS */}
      {activeTab === "courts" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left List of Courts */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between px-1">
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                Court Directory ({filteredCourts.length})
              </h3>
            </div>

            <div className="space-y-2 max-h-[700px] overflow-y-auto pr-1">
              {filteredCourts.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-sm bg-white rounded-xl border border-dashed border-slate-300 p-4">
                  No court matching "{searchQuery}" found. Try searching by English, Urdu or Roman terms.
                </div>
              ) : (
                filteredCourts.map((court) => {
                  const isSelected = court.id === selectedCourtId;
                  return (
                    <button
                      key={court.id}
                      onClick={() => {
                        setSelectedCourtId(court.id);
                        setExpandedFaqIndex(null);
                      }}
                      className={`w-full text-left p-4 rounded-xl border transition-all flex flex-col gap-1.5 ${
                        isSelected
                          ? "bg-emerald-50 border-emerald-600 shadow-sm"
                          : "bg-white border-slate-200 hover:border-emerald-300 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                          {court.category}
                        </span>
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                        )}
                      </div>
                      <h4 className="font-bold text-slate-900 text-sm leading-snug">
                        {court.nameEn}
                      </h4>
                      <p className="text-xs font-semibold text-emerald-800 font-urdu leading-snug">
                        {court.nameUr}
                      </p>
                      <p className="text-xs text-slate-500 line-clamp-2">
                        {court.purposeEn}
                      </p>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Selected Court Detail View */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-8 shadow-sm">
            {/* Title Header */}
            <div className="space-y-3 border-b border-slate-100 pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
                  {selectedCourt.category}
                </span>
                <button
                  onClick={() =>
                    onAskAi?.(`Explain the procedure, jurisdiction, and citizen rights in ${selectedCourt.nameEn} under Pakistani law.`)
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 px-3 py-1.5 rounded-lg transition-all shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Ask AI About This Court
                </button>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {selectedCourt.nameEn}
                </h2>
                <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-slate-700 font-medium">
                  <span className="font-urdu text-lg text-emerald-800">{selectedCourt.nameUr}</span>
                  <span className="text-xs text-slate-500 self-center">({selectedCourt.nameRoman})</span>
                </div>
              </div>
            </div>

            {/* Purpose & Jurisdiction */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                  <Gavel className="w-4 h-4" /> Primary Purpose
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {selectedCourt.purposeEn}
                </p>
                <p className="text-xs font-urdu text-slate-800 leading-relaxed pt-1">
                  {selectedCourt.purposeUr}
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                  <Building2 className="w-4 h-4" /> Territorial & Legal Jurisdiction
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {selectedCourt.jurisdictionEn}
                </p>
                <p className="text-xs font-urdu text-slate-800 leading-relaxed pt-1">
                  {selectedCourt.jurisdictionUr}
                </p>
              </div>
            </div>

            {/* Cases Heard */}
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-600" /> Key Cases Heard
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedCourt.casesHeardEn.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-emerald-50/50 border border-emerald-100 rounded-lg text-xs space-y-0.5"
                  >
                    <div className="font-medium text-slate-900">• {item}</div>
                    {selectedCourt.casesHeardUr[idx] && (
                      <div className="font-urdu text-emerald-900 font-medium">
                        {selectedCourt.casesHeardUr[idx]}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Who Can File */}
            <div className="bg-amber-50/80 border border-amber-200 p-4 rounded-xl space-y-1">
              <h4 className="font-bold text-amber-900 text-sm flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-amber-700" /> Who Can File A Case?
              </h4>
              <p className="text-xs text-amber-950">{selectedCourt.whoCanFileEn}</p>
              <p className="text-xs font-urdu text-amber-950 pt-0.5">{selectedCourt.whoCanFileUr}</p>
            </div>

            {/* Basic Step-by-Step Procedure */}
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-600" /> Basic Court Procedure
              </h3>
              <div className="space-y-2">
                {selectedCourt.basicProcedureEn.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  >
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <div className="space-y-0.5 pt-0.5">
                      <p className="font-medium text-slate-900">{step}</p>
                      {selectedCourt.basicProcedureUr[idx] && (
                        <p className="font-urdu text-slate-800">{selectedCourt.basicProcedureUr[idx]}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Educational Sample Document Preview Banner */}
            {relatedSampleDoc && (
              <div className="bg-slate-100 border border-slate-300 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <div className="space-y-1">
                  <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[10px]">
                    Educational Sample Document Available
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

            {/* Important Documents & Possible Outcomes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-600" /> Important Documents Required
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {selectedCourt.importantDocumentsEn.map((doc, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-slate-50 p-2 rounded border border-slate-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-600" /> Possible Court Outcomes
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {selectedCourt.possibleOutcomesEn.map((out, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-slate-50 p-2 rounded border border-slate-200">
                      <Info className="w-3.5 h-3.5 text-teal-600 flex-shrink-0 mt-0.5" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Appeal Process Box */}
            <div className="bg-emerald-900 text-white p-4 rounded-xl space-y-1.5 shadow-sm">
              <h4 className="font-bold text-sm text-emerald-300 flex items-center gap-2">
                <GitFork className="w-4 h-4" /> Appeal & Revision Forum
              </h4>
              <p className="text-xs text-slate-100 leading-relaxed">
                {selectedCourt.appealProcessEn}
              </p>
              <p className="text-xs font-urdu text-emerald-200 leading-relaxed pt-1">
                {selectedCourt.appealProcessUr}
              </p>
            </div>

            {/* Related Laws Chips */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Applicable Statutory Laws & Acts:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedCourt.relatedLaws.map((law, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md font-medium border border-slate-200"
                  >
                    {law}
                  </span>
                ))}
              </div>
            </div>

            {/* Smart Cross-Linking: Related Guides */}
            {selectedCourt.relatedGuides.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                  Related Educational Guides:
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedCourt.relatedGuides.map((guide) => (
                    <button
                      key={guide.id}
                      onClick={() => onNavigateToGuide?.(guide.id)}
                      className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 text-xs px-3 py-1.5 rounded-lg font-semibold transition-all"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{guide.titleEn}</span>
                      <ExternalLink className="w-3 h-3 text-emerald-600" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Related FAQs Accordion */}
            {selectedCourt.relatedFaqs.length > 0 && (
              <div className="space-y-3 pt-2">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-emerald-600" /> Frequently Asked Questions
                </h4>
                <div className="space-y-2">
                  {selectedCourt.relatedFaqs.map((faq, idx) => {
                    const isExpanded = expandedFaqIndex === idx;
                    return (
                      <div key={idx} className="border border-slate-200 rounded-lg overflow-hidden text-xs">
                        <button
                          onClick={() => setExpandedFaqIndex(isExpanded ? null : idx)}
                          className="w-full text-left p-3 bg-slate-50 hover:bg-slate-100 font-semibold text-slate-900 flex justify-between items-center gap-2"
                        >
                          <span>{faq.questionEn}</span>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-slate-500 flex-shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-slate-500 flex-shrink-0" />
                          )}
                        </button>
                        {isExpanded && (
                          <div className="p-3 bg-white border-t border-slate-200 space-y-1.5 text-slate-700">
                            <p>{faq.answerEn}</p>
                            <p className="font-urdu text-slate-800">{faq.answerUr}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* AI Assistant Contextual Integration Box */}
            <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white rounded-xl p-5 space-y-3 shadow-md">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                    <Sparkles className="w-4 h-4" />
                    PakGuide AI Court Intelligence
                  </div>
                  <h4 className="text-sm font-bold text-white">Ask AI about {selectedCourt.nameEn}</h4>
                </div>
                <button
                  onClick={() => onAskAi?.(`Explain the procedure and rights in ${selectedCourt.nameEn} under Pakistani law.`)}
                  className="px-3.5 py-1.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-xs rounded-lg shadow-xs transition flex items-center gap-1.5 shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Launch AI Prompt
                </button>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-emerald-700/60">
                <span className="text-[11px] font-bold text-emerald-200 block uppercase tracking-wider">
                  Suggested Context Questions:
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

            {/* Mandatory Trust Metadata & Disclaimer Panel */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-500 space-y-2">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> Official Judicial Data Trust Panel
                </div>
                <span className="bg-slate-200 text-slate-800 px-2 py-0.5 rounded text-[10px] font-mono">
                  {selectedCourt.trustMetadata.versionNumber}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                <div>
                  <span className="text-slate-400 block">Official Source:</span>
                  <span className="text-slate-800 font-bold">{selectedCourt.trustMetadata.officialSource}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Last Verified:</span>
                  <span className="text-slate-800 font-bold">{selectedCourt.trustMetadata.lastVerifiedDate}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Last Updated:</span>
                  <span className="text-slate-800 font-bold">{selectedCourt.trustMetadata.lastUpdatedDate}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Scope:</span>
                  <span className="text-slate-800 font-bold">{selectedCourt.trustMetadata.applicableScope}</span>
                </div>
              </div>

              <p className="text-[11px] text-slate-500 italic pt-1 leading-relaxed">
                <strong>Educational Disclaimer:</strong> This portal provides verified legal information for educational literacy in Pakistan. It is not formal legal representation or legal advice.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: COURT HIERARCHY & APPEAL FLOW */}
      {activeTab === "hierarchy" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-8 shadow-sm">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Judicial Hierarchy & Appeal Flow in Pakistan
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Interactive structural breakdown from Trial Courts up to the Supreme Court of Pakistan.
            </p>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {courtHierarchyData.map((level, idx) => (
              <div key={level.level} className="relative">
                {/* Visual Arrow Connecting Steps */}
                {idx > 0 && (
                  <div className="flex justify-center -mt-3 -mb-3 relative z-10">
                    <div className="bg-emerald-600 text-white p-1 rounded-full shadow-md">
                      <ChevronUp className="w-5 h-5" />
                    </div>
                  </div>
                )}

                <div className="bg-slate-50 border-2 border-slate-200 hover:border-emerald-500 transition-all rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-emerald-800 text-white font-bold text-sm flex items-center justify-center">
                        {level.level}
                      </span>
                      <div>
                        <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">
                          {level.titleEn}
                        </h3>
                        <p className="font-urdu text-xs text-emerald-800 font-semibold">{level.titleUr}</p>
                      </div>
                    </div>
                    <span className="text-xs bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-bold">
                      Tier {level.level}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {level.descriptionEn}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {level.courtTypes.map((type, tIdx) => (
                      <span
                        key={tIdx}
                        className="bg-white border border-slate-300 text-slate-800 px-3 py-1 rounded-lg text-xs font-semibold shadow-2xs"
                      >
                        • {type}
                      </span>
                    ))}
                  </div>

                  <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl flex items-center justify-between text-xs text-emerald-900">
                    <div className="flex items-center gap-2">
                      <GitFork className="w-4 h-4 text-emerald-600" />
                      <span>
                        <strong>Appellate Jurisdiction:</strong> Next Appeal lies to <u>{level.appealToEn}</u>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: SEARCHABLE GLOSSARY */}
      {activeTab === "glossary" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Court Terminology & Legal Glossary
              </h2>
              <p className="text-xs text-slate-500">
                Searchable legal dictionary explaining terms in English, Urdu, and Roman Urdu.
              </p>
            </div>
            <span className="text-xs bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-lg border border-emerald-200 font-bold">
              {filteredGlossary.length} Terms
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredGlossary.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200 hover:border-emerald-300 rounded-xl p-4 space-y-2 transition-all flex flex-col justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">{item.termEn}</h3>
                  <div className="font-urdu font-semibold text-emerald-800 text-sm">{item.termUr}</div>
                  <div className="text-xs text-slate-500 font-medium">{item.termRoman}</div>
                </div>

                <div className="border-t border-slate-200 pt-2 space-y-1 text-xs">
                  <p className="text-slate-700 leading-relaxed">{item.meaningEn}</p>
                  <p className="font-urdu text-slate-900 leading-relaxed">{item.meaningUr}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: ROLE-BASED VIEWS */}
      {activeTab === "role" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-8 shadow-sm">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Role-Based Educational Perspectives
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Tailored guidance for Citizens, Police Officers, Law Students, and Competitive Exam Aspirants.
            </p>
          </div>

          {/* Role Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: "citizen", label: "Citizen View", icon: UserCheck },
              { id: "police", label: "Police Officer View", icon: ShieldAlert },
              { id: "student", label: "Law Student View", icon: BookOpen },
              { id: "aspirant", label: "Exam Aspirant View", icon: GraduationCap }
            ].map((r) => {
              const Icon = r.icon;
              const isActive = activeRole === r.id;
              return (
                <button
                  key={r.id}
                  onClick={() => setActiveRole(r.id as RoleType)}
                  className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                    isActive
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-md"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-bold">{r.label}</span>
                </button>
              );
            })}
          </div>

          {/* Role Advice Breakdown Grid */}
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 text-base">
              Key Focus Areas for {activeRole.toUpperCase()} across Pakistan Courts
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pakistanCourtsData.map((court) => {
                const view = court.roleViews[activeRole];
                if (!view) return null;
                return (
                  <div
                    key={court.id}
                    className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs"
                  >
                    <div className="flex justify-between items-center">
                      <h4 className="font-extrabold text-slate-900 text-sm">
                        {court.nameEn}
                      </h4>
                      <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-600 font-semibold">
                        {court.category}
                      </span>
                    </div>

                    <p className="text-slate-700 leading-relaxed">{view.overviewEn}</p>
                    <p className="font-urdu text-slate-900 leading-relaxed">{view.overviewUr}</p>

                    <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded-lg text-emerald-950 font-medium">
                      <strong>Pro Tip:</strong> {view.tipEn}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: SAMPLE FORMS & DRAFTS (FUTURE-READY EDUCATIONAL TEMPLATES) */}
      {activeTab === "sample-docs" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="border-b border-slate-200 pb-4">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Educational Court Forms & Sample Legal Drafts
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Standard legal petition formats, complaint forms, bail draft applications, and Vakalatnama for academic awareness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sampleCourtDocs.map((doc) => (
              <div
                key={doc.id}
                className="bg-slate-50 border border-slate-200 hover:border-emerald-300 rounded-xl p-5 space-y-3 transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold text-[10px] rounded">
                    {doc.category}
                  </span>
                  <h3 className="font-bold text-slate-900 text-sm leading-snug">{doc.titleEn}</h3>
                  <p className="text-xs font-urdu text-emerald-900 font-semibold">{doc.titleUr}</p>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{doc.descriptionEn}</p>
                </div>

                <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-400 font-mono">{doc.applicableLaw}</span>
                  <button
                    onClick={() => {
                      setSelectedDoc(doc);
                      setShowDocModal(true);
                    }}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow-xs transition flex items-center gap-1"
                  >
                    <FileCode className="w-3.5 h-3.5" /> View Form
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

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
                <span className="text-xs font-bold text-slate-700 uppercase">English Draft Template:</span>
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
