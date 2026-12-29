import React, { useState, useEffect } from "react";
import { legalDatabase, LegalStatute, getLegalRelationships, getTimelineForStatute } from "../data/legalDatabase";
import { guidesData } from "../data/guides";
import { translations, Language } from "../data/translations";
import { 
  Shield, Scale, BookOpen, User, Bookmark, Share2, Printer, Link2, Twitter, 
  ArrowLeft, ArrowRight, MessageSquare, AlertCircle, BookMarked, Sparkles, 
  Clock, CheckCircle2, History, FileText, FileCode, GraduationCap, Gavel, 
  ListChecks, Info, ChevronRight, Hash
} from "lucide-react";

interface StatuteReaderProps {
  statute: LegalStatute;
  onNavigateToStatute: (id: string) => void;
  onNavigateToTab: (tab: string) => void;
  lang: Language;
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
}

export default function StatuteReader({
  statute,
  onNavigateToStatute,
  onNavigateToTab,
  lang,
  bookmarks,
  onToggleBookmark,
}: StatuteReaderProps) {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSubTab, setActiveSubTab] = useState<"text" | "timeline" | "relationships" | "education">("text");

  const t = translations[lang];

  // Calculate Reading Progress
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top when statute changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveSubTab("text");
  }, [statute]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  const handleCopyLink = () => {
    const url = `${window.location.origin}/#/statute/${statute.id}`;
    navigator.clipboard.writeText(url);
    triggerToast(t.copyLink + "!");
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(`Pakistani Legal Database - ${statute.section}: ${statute.title}. Read details: `);
    const url = encodeURIComponent(`${window.location.origin}/#/statute/${statute.id}`);
    window.open(`https://api.whatsapp.com/send?text=${text}${url}`, "_blank");
  };

  const handleShareTwitter = () => {
    const text = encodeURIComponent(`Studying Pakistani Law ${statute.section}: ${statute.title}.`);
    const url = encodeURIComponent(`${window.location.origin}/#/statute/${statute.id}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank");
  };

  const handlePrint = () => {
    window.print();
  };

  const isBookmarked = bookmarks.includes(statute.id);

  // Find other sections in same chapter
  const getChapterSiblings = (): LegalStatute[] => {
    if (!statute.chapter) return [];
    return legalDatabase
      .filter((item) => item.chapter === statute.chapter && item.id !== statute.id)
      .slice(0, 5);
  };

  const siblings = getChapterSiblings();
  const relationships = getLegalRelationships(statute);
  const timelineSteps = getTimelineForStatute(statute.id);

  // Find related primary guide
  const matchingGuide = guidesData.find(g => g.parentSection === statute.parentSection);

  const getSectionIcon = () => {
    switch (statute.type) {
      case "ppc": return <BookOpen className="h-4.5 w-4.5" />;
      case "crpc": return <Gavel className="h-4.5 w-4.5" />;
      case "qso": return <Scale className="h-4.5 w-4.5 text-blue-500" />;
      case "constitution": return <Scale className="h-4.5 w-4.5 text-purple-600" />;
      case "police": return <Shield className="h-4.5 w-4.5" />;
      case "prison": return <FileText className="h-4.5 w-4.5" />;
      case "traffic": return <User className="h-4.5 w-4.5" />;
      default: return <BookMarked className="h-4.5 w-4.5" />;
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 relative" id="statute-reader-container">
      
      {/* Reading Progress Bar */}
      <div 
        className="fixed top-16 left-0 right-0 h-1 bg-emerald-500 z-50 transition-all duration-100" 
        style={{ width: `${scrollProgress}%` }}
        id="statute-progress-bar"
      />

      {/* Toast Popup */}
      {showToast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-lg dark:bg-emerald-600 transition-all animate-bounce" id="statute-toast">
          <Link2 className="h-4 w-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Breadcrumb row */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <button onClick={() => onNavigateToTab("home")} className="hover:text-emerald-600 dark:hover:text-emerald-400">{t.breadcrumbsHome}</button>
          <span>/</span>
          <span className="uppercase text-slate-400">{statute.type}</span>
          <span>/</span>
          <span className="text-slate-800 dark:text-slate-200 truncate max-w-xs">{statute.section}</span>
        </nav>

        {/* Back Button */}
        <button
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {lang === "en" ? "Back" : "واپس"}
        </button>
      </div>

      {/* Grid structure */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Main Statute Card */}
        <div className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
          
          {/* Official Verification Header Header */}
          <div className="border-b border-slate-100 dark:border-slate-800 pb-6 mb-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider border border-emerald-100/30">
                {getSectionIcon()}
                {statute.section}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                  {lang === "en" ? "OFFICIALLY ENACTED & AMENDED" : "آفیشل لا - نفاذ شدہ ورژ " + (statute.version || "2026.1")}
                </span>
                <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">
                  {lang === "ur" && statute.actNameUr ? statute.actNameUr : statute.actName}
                </span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-snug">
              {lang === "ur" && statute.titleUr ? statute.titleUr : statute.title}
            </h1>

            {/* Purpose Box */}
            {(statute.purpose || statute.purposeUr) && (
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-start gap-3">
                <Info className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-1">
                    {lang === "en" ? "Purpose & Legal Intent" : "مقصود اور قانونی روح"}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lang === "ur" && statute.purposeUr ? statute.purposeUr : statute.purpose}
                  </p>
                </div>
              </div>
            )}

            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
              {lang === "ur" && statute.descriptionUr ? statute.descriptionUr : statute.description}
            </p>

            {/* Badges Matrix: Bailable, Cognizable, Compoundable */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2" id="statute-badge-matrix">
              
              {/* Bailable badge */}
              <div className={`p-3 rounded-xl border flex flex-col justify-between ${
                statute.bailable 
                  ? "bg-emerald-500/5 border-emerald-500/10 text-emerald-800 dark:text-emerald-400" 
                  : "bg-rose-500/5 border-rose-500/10 text-rose-800 dark:text-rose-400"
              }`}>
                <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                  {lang === "en" ? "Bail Category" : "ضمانت کی قسم"}
                </span>
                <span className="text-sm font-black mt-1 flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${statute.bailable ? "bg-emerald-500" : "bg-rose-500"}`}></span>
                  {statute.bailable ? t.bailable : t.nonBailable}
                </span>
                <p className="text-[10px] text-slate-500 mt-1 leading-snug">
                  {statute.bailable 
                    ? (lang === "en" ? "Bail is a matter of statutory right." : "ضمانت ایک قانونی حق ہے۔")
                    : (lang === "en" ? "Bail is a judicial discretion of the court." : "ضمانت عدالت کا صوابدیدی اختیار ہے۔")}
                </p>
              </div>

              {/* Cognizable badge */}
              <div className={`p-3 rounded-xl border flex flex-col justify-between ${
                statute.cognizable 
                  ? "bg-blue-500/5 border-blue-500/10 text-blue-800 dark:text-blue-400" 
                  : "bg-amber-500/5 border-amber-500/10 text-amber-800 dark:text-amber-400"
              }`}>
                <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                  {lang === "en" ? "Police Jurisdiction" : "پولیس کا دائرہ اختیار"}
                </span>
                <span className="text-sm font-black mt-1 flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${statute.cognizable ? "bg-blue-500" : "bg-amber-500"}`}></span>
                  {statute.cognizable ? t.cognizable : t.nonCognizable}
                </span>
                <p className="text-[10px] text-slate-500 mt-1 leading-snug">
                  {statute.cognizable 
                    ? (lang === "en" ? "Arrest without warrant & immediate FIR." : "بغیر وارنٹ گرفتاری و فوری ایف آئی آر۔")
                    : (lang === "en" ? "Requires judicial warrant from Magistrate." : "مجسٹریٹ کے وارنٹ لازمی ہیں۔")}
                </p>
              </div>

              {/* Compoundable badge */}
              <div className={`p-3 rounded-xl border flex flex-col justify-between ${
                statute.compoundable 
                  ? "bg-purple-500/5 border-purple-500/10 text-purple-800 dark:text-purple-400" 
                  : "bg-slate-500/5 border-slate-150/15 text-slate-800 dark:text-slate-300"
              }`}>
                <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                  {lang === "en" ? "Compromise Eligibility" : "راضی نامہ اہلیت"}
                </span>
                <span className="text-sm font-black mt-1 flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${statute.compoundable ? "bg-purple-500" : "bg-slate-400"}`}></span>
                  {statute.compoundable ? t.compoundable : t.nonCompoundable}
                </span>
                <p className="text-[10px] text-slate-500 mt-1 leading-snug">
                  {statute.compoundable 
                    ? (lang === "en" ? "Compromise is legally permissible." : "فریقین میں راضی نامہ جائز ہے۔")
                    : (lang === "en" ? "Non-compoundable; full trial required." : "راضی نامہ ممنوع؛ حتمی ٹرائل لازمی ہے۔")}
                </p>
              </div>

            </div>

            {/* Sub-navigation bar inside reader */}
            <div className="flex border-b border-slate-200 dark:border-slate-800 pt-4 gap-2">
              <button
                onClick={() => setActiveSubTab("text")}
                className={`pb-3 px-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all ${
                  activeSubTab === "text"
                    ? "border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-400"
                    : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                <FileText className="h-4 w-4" />
                <span>{lang === "en" ? "Statutory Text & Details" : "متن اور تفصیلات"}</span>
              </button>
              <button
                onClick={() => setActiveSubTab("timeline")}
                className={`pb-3 px-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all ${
                  activeSubTab === "timeline"
                    ? "border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-400"
                    : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                <Clock className="h-4 w-4" />
                <span>{lang === "en" ? "Procedural Timeline" : "عدالتی و قانونی ٹائم لائن"}</span>
              </button>
              <button
                onClick={() => setActiveSubTab("relationships")}
                className={`pb-3 px-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all ${
                  activeSubTab === "relationships"
                    ? "border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-400"
                    : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                <Hash className="h-4 w-4" />
                <span>{lang === "en" ? "Related Laws & Guides" : "مربوط قوانین اور طریقہ کار"}</span>
              </button>
            </div>

            {/* Action bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 print:hidden">
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => {
                    onToggleBookmark(statute.id);
                    triggerToast(isBookmarked ? t.bookmarkRemove : t.bookmarkSuccess);
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl border transition-all ${
                    isBookmarked 
                      ? "bg-amber-500/10 border-amber-500/30 text-amber-600" 
                      : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-650 hover:bg-slate-100"
                  }`}
                  id="btn-statute-bookmark"
                >
                  <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`} />
                  {isBookmarked ? (lang === "en" ? "Saved Statute" : "محفوظ کردہ قانون") : (lang === "en" ? "Bookmark Section" : "بک مارک کریں")}
                </button>

                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-650 dark:text-slate-300 hover:bg-slate-100 transition-colors"
                >
                  <Printer className="h-4 w-4" />
                  {t.printGuide}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button onClick={handleCopyLink} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 text-slate-500 hover:text-emerald-500 transition-colors" title="Copy Link"><Link2 className="h-4 w-4" /></button>
                <button onClick={handleShareWhatsApp} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 text-slate-500 hover:text-emerald-500 transition-colors" title="Share WhatsApp"><Share2 className="h-4 w-4" /></button>
                <button onClick={handleShareTwitter} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 text-slate-500 hover:text-emerald-500 transition-colors" title="Share Twitter"><Twitter className="h-4 w-4" /></button>
              </div>
            </div>

          </div>

          {/* SubTab Content Rendering */}
          {activeSubTab === "text" && (
            <div className="space-y-8">
              
              {/* Exact Statutory Legal Text (Verbatim Enacted Statutory Wording) */}
              {(statute.legalText || statute.legalTextUr) && (
                <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-3 border border-slate-800 shadow-md">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-1.5">
                      <FileCode className="h-4 w-4" />
                      {lang === "en" ? "VERBATIM STATUTORY TEXT (OFFICIAL ENACTMENT)" : "قانون کا اصل نافذ شدہ متن"}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {statute.officialSourceReference || "Pakistan Gazette"}
                    </span>
                  </div>
                  
                  {statute.legalTextUr && (
                    <p className="text-sm font-semibold leading-loose text-emerald-100 text-right dir-rtl font-serif">
                      "{statute.legalTextUr}"
                    </p>
                  )}

                  {statute.legalText && (
                    <p className="text-xs text-slate-300 font-mono leading-relaxed pt-2 border-t border-slate-800">
                      "{statute.legalText}"
                    </p>
                  )}
                </div>
              )}

              {/* Statutory punishment & law details */}
              {statute.punishment && (
                <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-amber-850 dark:text-amber-400 flex items-center gap-2">
                    <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                    {t.punishment}
                  </h3>
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white leading-relaxed">
                    {lang === "ur" && statute.punishmentUr ? statute.punishmentUr : statute.punishment}
                  </p>
                </div>
              )}

              {/* Practical Importance & Application */}
              {(statute.practicalImportance || statute.practicalImportanceUr) && (
                <div className="p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40 space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
                    <GraduationCap className="h-4.5 w-4.5 shrink-0" />
                    {lang === "en" ? "Practical Court & Police Importance" : "عملی عدالتی و پولیس اہمیت"}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                    {lang === "ur" && statute.practicalImportanceUr ? statute.practicalImportanceUr : statute.practicalImportance}
                  </p>
                </div>
              )}

              {/* Key Points */}
              {((statute.keyPoints && statute.keyPoints.length > 0) || (statute.keyPointsUr && statute.keyPointsUr.length > 0)) && (
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-2">
                    <ListChecks className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    {lang === "en" ? "Key Legal Takeaways" : "اہم قانونی نکات"}
                  </h3>
                  <ul className="grid grid-cols-1 gap-2.5">
                    {(lang === "ur" && statute.keyPointsUr ? statute.keyPointsUr : statute.keyPoints || []).map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-150 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Core textual details */}
              <div className="space-y-4">
                <h2 className="text-base font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider">
                  {lang === "en" ? "Procedural Explanation & Statutory Scope" : "طریقہ کار کی تفصیلات اور قانونی وسعت"}
                </h2>
                <div className="text-sm sm:text-base text-slate-600 dark:text-slate-350 leading-relaxed whitespace-pre-line space-y-3">
                  <p>{lang === "ur" && statute.detailedContentUr ? statute.detailedContentUr : statute.detailedContent}</p>
                </div>
              </div>

              {/* Amendments log if available */}
              {statute.amendments && statute.amendments.length > 0 && (
                <div className="p-5 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-blue-800 dark:text-blue-400 flex items-center gap-2">
                    <History className="h-4 w-4" />
                    {lang === "en" ? "Legislative Amendments & History" : "ترامیم اور قانونی تاریخ"}
                  </h3>
                  {statute.amendments.map((am, idx) => (
                    <div key={idx} className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-blue-100 dark:border-blue-900/40 text-xs space-y-1">
                      <div className="flex justify-between font-bold text-slate-800 dark:text-slate-200">
                        <span>{am.version}</span>
                        <span className="font-mono text-[11px] text-blue-600 dark:text-blue-400">{am.date}</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400">{lang === "ur" && am.summaryUr ? am.summaryUr : am.summary}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Section AI Quick lookup widget */}
              <div className="p-6 rounded-2xl border border-purple-500/20 bg-purple-50/10 dark:border-purple-800/10 dark:bg-purple-950/10 space-y-4 print:hidden">
                <div className="flex items-center gap-2 text-purple-700 dark:text-purple-400">
                  <Sparkles className="h-5 w-5 animate-pulse shrink-0" />
                  <h3 className="text-sm sm:text-base font-black">
                    {lang === "en" ? `Consult AI Assistant regarding ${statute.section}` : `اے آئی اسسٹنٹ سے ${statute.section} پر سوال کریں`}
                  </h3>
                </div>
                <p className="text-xs text-slate-500">
                  {lang === "en"
                    ? "Get real-time case law interpretations, precedents, or tailored practical guidance for this section."
                    : "اس قانون سے متعلق عدالتی نظائر اور تفصیلی اے آئی رہنمائی حاصل کریں۔"}
                </p>
                <button
                  onClick={() => onNavigateToTab("ai")}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-md"
                >
                  <MessageSquare className="h-4 w-4" />
                  {lang === "en" ? "Consult AI Assistant" : "اے آئی اسسٹنٹ سے رجوع کریں"}
                </button>
              </div>

            </div>
          )}

          {/* Timeline SubTab */}
          {activeSubTab === "timeline" && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30">
                <h3 className="text-xs font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider mb-1">
                  {lang === "en" ? "Standard Procedural Workflow in Courts & Police" : "پولیس اور عدالتوں کا باقاعدہ قانونی طریقہ کار"}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {lang === "en"
                    ? "Chronological step-by-step sequence enforced under Pakistan Penal Code and Criminal Procedure Code."
                    : "تعزیراتِ پاکستان اور ضابطہ فوجداری کے تحت مرحلہ وار عدالتی اور تفتیشی مراحل۔"}
                </p>
              </div>

              <div className="relative border-l-2 border-emerald-500/30 ml-4 space-y-6 py-2">
                {timelineSteps.map((step) => (
                  <div key={step.stepNumber} className="relative pl-6">
                    <span className="absolute -left-[17px] top-0 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white font-bold text-xs shadow-md">
                      {step.stepNumber}
                    </span>
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
                      <div className="flex flex-wrap justify-between items-center gap-2">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                          {lang === "ur" ? step.titleUr : step.titleEn}
                        </h4>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                          {lang === "ur" ? step.authorityUr : step.authorityEn}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {lang === "ur" ? step.descUr : step.descEn}
                      </p>
                      {step.relevantSection && (
                        <p className="text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400">
                          {step.relevantSection}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Relationships SubTab */}
          {activeSubTab === "relationships" && (
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                {lang === "en" ? "Cross-Referenced Statutes & Statutory Guides" : "مربوط قوانین اور مفصل گائیڈز"}
              </h3>

              {/* Related Statutes */}
              {relationships.relatedStatutes.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relationships.relatedStatutes.map((relStat) => (
                    <button
                      key={relStat.id}
                      onClick={() => onNavigateToStatute(relStat.id)}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500 transition-all text-left flex justify-between items-start group"
                    >
                      <div>
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase">
                          {relStat.section}
                        </span>
                        <h4 className="text-xs font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-500 mt-1">
                          {lang === "ur" && relStat.titleUr ? relStat.titleUr : relStat.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">
                          {lang === "ur" && relStat.descriptionUr ? relStat.descriptionUr : relStat.description}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-400 group-hover:translate-x-1 transition-transform shrink-0 mt-1" />
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  {lang === "en" ? "No cross-referenced statutes found for this section." : "اس قانون سے متعلق کوئی دوسرے ریکارڈ موجود نہیں ہیں۔"}
                </p>
              )}
            </div>
          )}

        </div>

        {/* Sidebar */}
        <div className="space-y-6 print:hidden">
          
          {/* Official Verification & Trust System Box */}
          <div className="bg-slate-900 text-white p-5 rounded-2xl space-y-3.5 border border-slate-800 shadow-sm">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
              <Shield className="h-4 w-4 text-emerald-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                {lang === "en" ? "Verification & Trust Metadata" : "حتمی قانونی تصدیقی پیرامیٹرز"}
              </h3>
            </div>
            
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-[11px]">{lang === "en" ? "Official Source:" : "سرکاری ماخذ:"}</span>
                <span className="font-semibold text-slate-200 text-right truncate max-w-[150px]" title={statute.officialSourceReference || "Pakistan Legal Gazette"}>
                  {statute.officialSourceReference || "Official Law Gazette"}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-[11px]">{lang === "en" ? "Jurisdiction Scope:" : "دائرہ اختیار:"}</span>
                <span className="font-semibold text-emerald-300 text-right">
                  {lang === "ur" && statute.applicableScopeUr ? statute.applicableScopeUr : statute.applicableScope || "Whole of Pakistan"}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-[11px]">{lang === "en" ? "Audit Status:" : "حالیہ تصدیق:"}</span>
                <span className="font-mono text-[11px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                  ✓ {statute.lastVerified || statute.lastUpdated || "2026-03-01"}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-[11px]">{lang === "en" ? "Database Version:" : "ڈیٹا بیس ورژن:"}</span>
                <span className="font-mono text-[11px] text-slate-300">
                  v{statute.version || "2026.1"}
                </span>
              </div>
            </div>
          </div>

          {/* Chapter info */}
          {statute.chapter && (
            <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-150 dark:border-slate-850 p-5 rounded-2xl space-y-3">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                {lang === "en" ? "Statutory Chapter" : "قانونی باب"}
              </h3>
              <p className="text-xs font-black text-slate-900 dark:text-white leading-relaxed">
                {lang === "ur" && statute.chapterUr ? statute.chapterUr : statute.chapter}
              </p>
            </div>
          )}

          {/* Sibling statutes list */}
          {siblings.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-5 rounded-2xl space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {lang === "en" ? "In This Chapter" : "اس باب میں"}
              </h3>
              <div className="flex flex-col gap-2.5">
                {siblings.map((sib) => (
                  <button
                    key={sib.id}
                    onClick={() => onNavigateToStatute(sib.id)}
                    className="text-left p-2.5 rounded-xl border border-slate-50 hover:bg-slate-50 dark:border-slate-850 dark:hover:bg-slate-800 transition-colors flex justify-between items-center group"
                  >
                    <div className="pr-1 truncate">
                      <h4 className="text-xs font-black text-slate-900 dark:text-white group-hover:text-emerald-500 truncate">{lang === "ur" && sib.sectionUr ? sib.sectionUr : sib.section}</h4>
                      <p className="text-[10px] text-slate-400 truncate mt-0.5">{lang === "ur" && sib.titleUr ? sib.titleUr : sib.title}</p>
                    </div>
                    <ArrowRight className="h-3 w-3 text-slate-450 group-hover:translate-x-0.5 transition-transform shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Matching parent guide card */}
          {matchingGuide && (
            <div className="bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-850 border border-slate-150 dark:border-slate-800 p-5 rounded-2xl space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {lang === "en" ? "Core Procedural Guide" : "بنیادی طریقہ کار گائیڈ"}
              </h3>
              <h4 className="text-xs font-black text-slate-900 dark:text-white">{lang === "ur" && matchingGuide.titleUr ? matchingGuide.titleUr : matchingGuide.title}</h4>
              <p className="text-[10px] text-slate-500 leading-relaxed">{lang === "ur" && matchingGuide.shortDescUr ? matchingGuide.shortDescUr : matchingGuide.shortDesc}</p>
              <button
                onClick={() => onNavigateToTab(matchingGuide.parentSection)}
                className="w-full inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg border border-emerald-150 hover:bg-emerald-50 dark:border-emerald-900/30 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 transition-all"
              >
                <span>{lang === "en" ? "Read Full Guide" : "مکمل گائیڈ پڑھیں"}</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
