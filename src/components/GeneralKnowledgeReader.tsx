import React, { useState, useEffect } from "react";
import { GeneralKnowledgeItem, generalKnowledgeCategories, getGeneralKnowledgeById } from "../data/knowledgeBaseData";
import { Language, translations } from "../data/translations";
import { guidesData } from "../data/guides";
import { legalDatabase } from "../data/legalDatabase";
import {
  ArrowLeft,
  GraduationCap,
  Globe,
  BookOpen,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Calendar,
  Award,
  Share2,
  Printer,
  Link2,
  Bookmark,
  Sparkles,
  ChevronRight,
  FileText,
  HelpCircle,
  ExternalLink,
  Copy,
  Check,
  X,
  MessageSquare,
  Search,
  Tag,
  AlertTriangle,
  Info,
  Layers,
  CheckCircle,
  XCircle,
  BookMarked,
  Lightbulb,
  Shield,
  Zap,
  History,
  Target,
  AlertOctagon
} from "lucide-react";

interface GeneralKnowledgeReaderProps {
  item: GeneralKnowledgeItem;
  onNavigateToGk: (id: string) => void;
  onNavigateToGuide?: (id: string) => void;
  onNavigateToStatute?: (id: string) => void;
  onNavigateToTab: (tab: string) => void;
  onAskAi: (prompt: string) => void;
  lang: Language;
  bookmarks?: string[];
  onToggleBookmark?: (id: string) => void;
}

export default function GeneralKnowledgeReader({
  item,
  onNavigateToGk,
  onNavigateToGuide,
  onNavigateToStatute,
  onNavigateToTab,
  onAskAi,
  lang,
  bookmarks = [],
  onToggleBookmark
}: GeneralKnowledgeReaderProps) {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  
  // MCQ state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showFeedback, setShowFeedback] = useState<Record<string, boolean>>({});

  // AI Prompt custom input
  const [customAiQuery, setCustomAiQuery] = useState("");

  const t = translations[lang];
  const isBookmarked = bookmarks.includes(item.id);

  // Scroll to top on item change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setSelectedAnswers({});
    setShowFeedback({});
  }, [item.id]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleCopyLink = () => {
    const shareUrl = `${window.location.origin}/#/gk/${item.id}`;
    navigator.clipboard.writeText(shareUrl);
    triggerToast(lang === "ur" ? "لنک کاپی ہو گیا!" : "Article link copied to clipboard!");
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(`PakGuide AI - General Knowledge: ${item.title}\n`);
    const url = encodeURIComponent(`${window.location.origin}/#/gk/${item.id}`);
    window.open(`https://api.whatsapp.com/send?text=${text}${url}`, "_blank");
  };

  const handleShareTwitter = () => {
    const text = encodeURIComponent(`PakGuide AI General Knowledge: ${item.title}`);
    const url = encodeURIComponent(`${window.location.origin}/#/gk/${item.id}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleMcqSelect = (mcqId: string, optionIdx: number) => {
    setSelectedAnswers(prev => ({ ...prev, [mcqId]: optionIdx }));
    setShowFeedback(prev => ({ ...prev, [mcqId]: true }));
  };

  const handleAskAiPreset = (presetQuestion: string) => {
    const fullPrompt = `Regarding the General Knowledge article "${item.title}" (${item.titleUr}):\n\n${presetQuestion}`;
    onAskAi(fullPrompt);
  };

  const handleCustomAiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customAiQuery.trim()) return;
    const fullPrompt = `Regarding General Knowledge "${item.title}": ${customAiQuery}`;
    onAskAi(fullPrompt);
    setCustomAiQuery("");
  };

  // Find Category info
  const categoryInfo = generalKnowledgeCategories.find(c => c.id === item.category) || {
    id: item.category,
    labelEn: item.category.toUpperCase().replace("_", " "),
    labelUr: item.category
  };

  // Related Guides & Statutes
  const relatedGuides = guidesData.filter(g => item.relatedGuideIds?.includes(g.id));
  const relatedStatutes = legalDatabase.filter(s => item.relatedStatuteIds?.includes(s.id));

  // Related GK Items
  const relatedGkItems = (item.relatedGkIds || [])
    .map(id => getGeneralKnowledgeById(id))
    .filter((g): g is GeneralKnowledgeItem => Boolean(g));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8" id="gk-reader-view">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-xl transition-all animate-bounce" id="gk-reader-toast">
          <Link2 className="h-4 w-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Breadcrumb & Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5 mb-8">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigateToTab("knowledge")}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-xs"
          >
            <ArrowLeft className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span>{lang === "ur" ? "معلوماتِ عامہ ڈائریکٹری" : "Back to Directory"}</span>
          </button>
          
          <span className="text-slate-300 dark:text-slate-700">|</span>
          
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/60 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
            <GraduationCap className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            {lang === "ur" ? categoryInfo.labelUr : categoryInfo.labelEn}
          </span>
        </div>

        {/* Toolbar Actions */}
        <div className="flex items-center gap-2">
          {onToggleBookmark && (
            <button
              onClick={() => onToggleBookmark(item.id)}
              className={`p-2 rounded-xl border transition-all ${
                isBookmarked
                  ? "bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-600 dark:text-amber-400"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
              title={isBookmarked ? "Bookmarked" : "Bookmark this item"}
            >
              <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`} />
            </button>
          )}

          <button
            onClick={handleCopyLink}
            className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            title="Copy Share Link"
          >
            <Share2 className="h-4 w-4" />
          </button>

          <button
            onClick={handleShareWhatsApp}
            className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition-colors"
            title="Share via WhatsApp"
          >
            <MessageSquare className="h-4 w-4" />
          </button>

          <button
            onClick={handlePrint}
            className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            title="Print Article"
          >
            <Printer className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Title & Trust Metadata Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs mb-8">
        
        {/* Verification Tag */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          {item.isVerifiedFact && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 text-xs font-bold">
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              {lang === "ur" ? "تصدیق شدہ حقیقت" : "Verified Official Fact"}
            </span>
          )}

          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-mono font-medium">
            Version: {item.version || "v2.0"}
          </span>
        </div>

        {/* English Title */}
        <h1 className="text-2xl sm:text-3.5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug mb-3">
          {item.title}
        </h1>

        {/* Urdu Title */}
        <h2 className="text-xl sm:text-2xl font-bold text-emerald-800 dark:text-emerald-300 font-serif leading-relaxed text-right dir-rtl mb-6 border-r-4 border-emerald-500 pr-4 bg-emerald-50/50 dark:bg-emerald-950/20 py-2 rounded-r-lg">
          {item.titleUr}
        </h2>

        {/* Trust & Source Metadata Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-150 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
          
          {/* Source Reference */}
          <div className="space-y-1">
            <span className="font-semibold text-slate-400 uppercase tracking-wider text-[10px] block">
              {lang === "ur" ? "سرکاری ماخذ" : "Official Source"}
            </span>
            <div className="flex items-start gap-1.5 font-medium text-slate-800 dark:text-slate-200">
              <BookOpen className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{lang === "ur" ? item.sourceReferenceUr || item.sourceReference : item.sourceReference}</span>
            </div>
          </div>

          {/* Authoritative Body */}
          <div className="space-y-1">
            <span className="font-semibold text-slate-400 uppercase tracking-wider text-[10px] block">
              {lang === "ur" ? "مختیار ادارہ" : "Authoritative Body"}
            </span>
            <div className="flex items-start gap-1.5 font-medium text-slate-800 dark:text-slate-200">
              <Award className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{item.authoritativeBody || (lang === "ur" ? "حکومتِ پاکستان / فیڈرل بورڈ" : "Government of Pakistan / Federal Board")}</span>
            </div>
          </div>

          {/* Last Verified Date */}
          <div className="space-y-1">
            <span className="font-semibold text-slate-400 uppercase tracking-wider text-[10px] block">
              {lang === "ur" ? "آخری تصدیق" : "Last Verified Date"}
            </span>
            <div className="flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{item.lastVerifiedDate || item.date}</span>
            </div>
          </div>

          {/* Last Updated Date */}
          <div className="space-y-1">
            <span className="font-semibold text-slate-400 uppercase tracking-wider text-[10px] block">
              {lang === "ur" ? "آخری تحدید" : "Last Updated"}
            </span>
            <div className="flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
              <Clock className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{item.lastUpdated || item.date}</span>
            </div>
          </div>

        </div>
      </div>

      {/* Grid Layout: Main Article Content (2 Cols) + Sidebar Tools (1 Col) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content Area (2 Cols) */}
        <div className="lg:col-span-2 space-y-8">

          {/* Overview / Summary Box */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
              <Info className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <span>{lang === "ur" ? "خلاصہ و جائزہ" : "Summary & Overview"}</span>
            </h3>
            <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
              {item.summary}
            </p>
            {item.summaryUr && (
              <div className="bg-emerald-50/60 dark:bg-emerald-950/30 border-r-4 border-emerald-500 p-4 rounded-r-xl text-right dir-rtl">
                <p className="text-emerald-900 dark:text-emerald-200 text-sm sm:text-base font-serif leading-relaxed">
                  {item.summaryUr}
                </p>
              </div>
            )}
          </section>

          {/* Verified "Did You Know?" Authentic Facts Banner */}
          {item.didYouKnow && item.didYouKnow.length > 0 && (
            <section className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-emerald-500/10 dark:from-amber-500/20 dark:to-emerald-500/20 border border-amber-300/80 dark:border-amber-700/60 rounded-2xl p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400">
                  <Lightbulb className="h-5 w-5 animate-pulse" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {lang === "ur" ? "کیا آپ جانتے ہیں؟ (تصدیق شدہ حقائق)" : "Did You Know? (Authentic Verified Facts)"}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {item.didYouKnow.map((factItem, fIdx) => (
                  <div key={fIdx} className="p-4 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-amber-200/60 dark:border-amber-900/40 space-y-2">
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-relaxed flex items-start gap-2">
                      <span className="text-amber-500 font-bold shrink-0">✦</span>
                      <span>{factItem.text}</span>
                    </p>
                    {factItem.textUr && (
                      <p className="text-xs font-serif text-slate-700 dark:text-slate-300 text-right dir-rtl pt-1 border-t border-amber-200/40 dark:border-slate-800">
                        {factItem.textUr}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Key Highlights / Core Points */}
          {item.keyPoints && item.keyPoints.length > 0 && (
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                <span>{lang === "ur" ? "بنیادی اہم نکات" : "Key Knowledge Highlights"}</span>
              </h3>

              <div className="space-y-4">
                {item.keyPoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-150 dark:border-slate-750">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold mt-0.5">
                      {idx + 1}
                    </span>
                    <div className="space-y-1">
                      <p className="text-slate-800 dark:text-slate-200 text-sm font-medium leading-relaxed">
                        {point}
                      </p>
                      {item.keyPointsUr && item.keyPointsUr[idx] && (
                        <p className="text-slate-600 dark:text-slate-400 text-xs font-serif leading-relaxed text-right dir-rtl pt-1 border-t border-slate-200/60 dark:border-slate-700/60">
                          {item.keyPointsUr[idx]}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Verified Facts & Figures Callout Grid */}
          {item.importantFacts && item.importantFacts.length > 0 && (
            <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 sm:p-8 shadow-md">
              <div className="flex items-center gap-2 mb-6">
                <Award className="h-6 w-6 text-amber-400" />
                <h3 className="text-xl font-extrabold text-white">
                  {lang === "ur" ? "تصدیق شدہ امتحانی حقائق و اعداد و شمار" : "Verified Exam Facts & Key Figures"}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {item.importantFacts.map((fact, idx) => (
                  <div key={idx} className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-4 space-y-2">
                    <div className="flex items-center gap-2 text-amber-400 font-bold text-xs">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{lang === "ur" ? `حقیقت #${idx + 1}` : `Fact #${idx + 1}`}</span>
                    </div>
                    <p className="text-slate-200 text-sm leading-snug font-medium">
                      {fact}
                    </p>
                    {item.importantFactsUr && item.importantFactsUr[idx] && (
                      <p className="text-amber-200/80 text-xs font-serif leading-relaxed text-right dir-rtl pt-1.5 border-t border-slate-700/50">
                        {item.importantFactsUr[idx]}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Exam Mode: One-Liners, Memory Tricks & Common Mistakes */}
          {item.examHighlights && (
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-6">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <Target className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {lang === "ur" ? "امتحانی کیپسول: ون لائنرز و یاد دہانی کی ترکیبیں" : "Exam Preparation Capsule (CSS / PMS / PPSC)"}
                </h3>
              </div>

              {/* One-Liner Revision Notes */}
              {item.examHighlights.oneLiners && item.examHighlights.oneLiners.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                    <Zap className="h-4 w-4" />
                    <span>{lang === "ur" ? "ایک لکیر پر مشتمل اہم نوٹس" : "One-Liner Quick Revision Notes"}</span>
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {item.examHighlights.oneLiners.map((liner, oIdx) => (
                      <div key={oIdx} className="p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/60 dark:border-indigo-800/60 text-xs sm:text-sm font-medium text-indigo-950 dark:text-indigo-200 flex items-start gap-2">
                        <span className="text-indigo-500 font-bold shrink-0">•</span>
                        <div className="w-full">
                          <p>{liner}</p>
                          {item.examHighlights?.oneLinersUr && item.examHighlights.oneLinersUr[oIdx] && (
                            <p className="text-xs font-serif text-right dir-rtl mt-1 pt-1 border-t border-indigo-200/40 dark:border-indigo-900/40 text-indigo-800 dark:text-indigo-300">
                              {item.examHighlights.oneLinersUr[oIdx]}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Memory Tricks */}
              {item.examHighlights.memoryTricks && item.examHighlights.memoryTricks.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4" />
                    <span>{lang === "ur" ? "یاد دہانی کی کیپسول ترکیبیں (Mnemonics)" : "Memory Tricks & Mnemonics"}</span>
                  </h4>
                  <div className="space-y-2">
                    {item.examHighlights.memoryTricks.map((trick, tIdx) => (
                      <div key={tIdx} className="p-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-800/60 text-xs sm:text-sm font-medium text-amber-950 dark:text-amber-200">
                        <p>{trick}</p>
                        {item.examHighlights?.memoryTricksUr && item.examHighlights.memoryTricksUr[tIdx] && (
                          <p className="text-xs font-serif text-right dir-rtl mt-1 pt-1 border-t border-amber-200/40 dark:border-amber-900/40 text-amber-900 dark:text-amber-300">
                            {item.examHighlights.memoryTricksUr[tIdx]}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Common Exam Mistakes */}
              {item.examHighlights.commonMistakes && item.examHighlights.commonMistakes.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                    <AlertOctagon className="h-4 w-4" />
                    <span>{lang === "ur" ? "امتحان میں کثرت سے ہونے والی غلطیاں" : "Common Exam Mistakes to Avoid"}</span>
                  </h4>
                  <div className="space-y-2">
                    {item.examHighlights.commonMistakes.map((mistake, mIdx) => (
                      <div key={mIdx} className="p-3 rounded-xl bg-rose-50/60 dark:bg-rose-950/30 border border-rose-200/60 dark:border-rose-800/60 text-xs sm:text-sm text-rose-950 dark:text-rose-200">
                        <p className="font-semibold">{mistake}</p>
                        {item.examHighlights?.commonMistakesUr && item.examHighlights.commonMistakesUr[mIdx] && (
                          <p className="text-xs font-serif text-right dir-rtl mt-1 pt-1 border-t border-rose-200/40 dark:border-rose-900/40 text-rose-900 dark:text-rose-300">
                            {item.examHighlights.commonMistakesUr[mIdx]}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Police & Legal System Relevance Section */}
          {item.policeLawRelevance && (
            <section className="bg-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800 space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-800">
                <Shield className="h-6 w-6 text-emerald-400" />
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {lang === "ur" ? "پولیس و عدالتی نظام میں عملی اہمیت" : "Police & Legal System Practical Relevance"}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {lang === "ur" ? "تعزیراتِ پاکستان، ضابطہ فوجداری اور آئینی عملداری سے تعلق" : "PPC, CrPC, Police Rules & Constitutional Enforcement"}
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed font-medium">
                {item.policeLawRelevance.summary}
              </p>

              {item.policeLawRelevance.summaryUr && (
                <div className="bg-slate-850 p-3.5 rounded-xl border border-slate-800 text-right dir-rtl">
                  <p className="text-xs sm:text-sm font-serif text-emerald-300 leading-relaxed">
                    {item.policeLawRelevance.summaryUr}
                  </p>
                </div>
              )}

              {item.policeLawRelevance.sections && item.policeLawRelevance.sections.length > 0 && (
                <div className="pt-2 flex flex-wrap gap-2">
                  {item.policeLawRelevance.sections.map((sec, sIdx) => (
                    <span key={sIdx} className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-950 border border-emerald-800 text-emerald-300 text-xs font-mono font-bold">
                      <BookMarked className="h-3.5 w-3.5" />
                      {sec}
                    </span>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Historical Background & Practical Importance */}
          {(item.historicalBackground || item.practicalImportance) && (
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {item.historicalBackground && (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-2">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <History className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>{lang === "ur" ? "تاریخی پس منظر" : "Historical Background"}</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {item.historicalBackground}
                  </p>
                  {item.historicalBackgroundUr && (
                    <p className="text-xs font-serif text-emerald-800 dark:text-emerald-300 text-right dir-rtl pt-1 border-t border-slate-100 dark:border-slate-800">
                      {item.historicalBackgroundUr}
                    </p>
                  )}
                </div>
              )}

              {item.practicalImportance && (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-2">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>{lang === "ur" ? "عملی اہمیت و روزمرہ افادیت" : "Practical Importance"}</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {item.practicalImportance}
                  </p>
                  {item.practicalImportanceUr && (
                    <p className="text-xs font-serif text-emerald-800 dark:text-emerald-300 text-right dir-rtl pt-1 border-t border-slate-100 dark:border-slate-800">
                      {item.practicalImportanceUr}
                    </p>
                  )}
                </div>
              )}
            </section>
          )}

          {/* Detailed Content (if present) */}
          {(item.detailedContent || item.detailedContentUr) && (
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                <FileText className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                <span>{lang === "ur" ? "تفصیلی معلوماتی مواد" : "In-Depth Study Material"}</span>
              </h3>
              {item.detailedContent && (
                <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                  {item.detailedContent}
                </div>
              )}
              {item.detailedContentUr && (
                <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-xl border border-slate-200 dark:border-slate-800 text-right dir-rtl">
                  <p className="text-slate-800 dark:text-slate-200 font-serif text-base leading-loose">
                    {item.detailedContentUr}
                  </p>
                </div>
              )}
            </section>
          )}

          {/* Interactive MCQs / Self-Assessment Quiz */}
          {item.mcqs && item.mcqs.length > 0 && (
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  <span>{lang === "ur" ? "خود آزمائی کثیر الانتخابی سوالات (MCQs)" : "Self-Assessment Practice Quiz (MCQs)"}</span>
                </h3>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                  {item.mcqs.length} {lang === "ur" ? "سوالات" : "Questions"}
                </span>
              </div>

              <div className="space-y-6">
                {item.mcqs.map((mcq, qIdx) => {
                  const isAnswered = selectedAnswers[mcq.id] !== undefined;
                  const selectedIdx = selectedAnswers[mcq.id];
                  const isCorrect = selectedIdx === mcq.answerIndex;

                  return (
                    <div key={mcq.id} className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-750 space-y-4">
                      {/* Question */}
                      <div>
                        <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
                          Question {qIdx + 1}
                        </span>
                        <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                          {mcq.question}
                        </h4>
                        {mcq.questionUr && (
                          <h5 className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 font-serif text-right dir-rtl mt-1">
                            {mcq.questionUr}
                          </h5>
                        )}
                      </div>

                      {/* Options Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {mcq.options.map((option, optIdx) => {
                          let btnStyle = "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20";
                          
                          if (isAnswered) {
                            if (optIdx === mcq.answerIndex) {
                              btnStyle = "bg-emerald-600 text-white border-emerald-600 shadow-xs font-bold";
                            } else if (optIdx === selectedIdx && !isCorrect) {
                              btnStyle = "bg-rose-600 text-white border-rose-600 shadow-xs font-bold";
                            } else {
                              btnStyle = "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600 opacity-60";
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              onClick={() => handleMcqSelect(mcq.id, optIdx)}
                              disabled={isAnswered}
                              className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between ${btnStyle}`}
                            >
                              <div className="flex items-center gap-2">
                                <span className="h-5 w-5 rounded-full border border-current flex items-center justify-center text-[10px] font-mono shrink-0">
                                  {String.fromCharCode(65 + optIdx)}
                                </span>
                                <span>{option}</span>
                              </div>
                              {mcq.optionsUr && mcq.optionsUr[optIdx] && (
                                <span className="text-[11px] font-serif opacity-80 dir-rtl ml-2">
                                  {mcq.optionsUr[optIdx]}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Feedback Explanation Callout */}
                      {isAnswered && (
                        <div className={`p-4 rounded-xl border transition-all ${
                          isCorrect
                            ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200"
                            : "bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200"
                        }`}>
                          <div className="flex items-center gap-2 font-bold text-xs sm:text-sm mb-1">
                            {isCorrect ? (
                              <>
                                <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                                <span>{lang === "ur" ? "درست جواب!" : "Correct Answer!"}</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                                <span>{lang === "ur" ? "غیر درست جواب" : "Incorrect Answer"}</span>
                              </>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm leading-relaxed">
                            {mcq.explanation}
                          </p>
                          {mcq.explanationUr && (
                            <p className="text-xs font-serif text-right dir-rtl mt-1.5 pt-1.5 border-t border-current/20">
                              {mcq.explanationUr}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Frequently Asked Questions (FAQs) */}
          {item.faqs && item.faqs.length > 0 && (
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                <HelpCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                <span>{lang === "ur" ? "اکثر پوچھے گئے سوالات" : "Frequently Asked Questions (FAQs)"}</span>
              </h3>

              <div className="space-y-4">
                {item.faqs.map((faq, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-750 space-y-2">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-start gap-2">
                      <span className="text-emerald-600 dark:text-emerald-400 shrink-0">Q{idx + 1}:</span>
                      <span>{faq.question}</span>
                    </h4>
                    {faq.questionUr && (
                      <h5 className="text-xs font-bold text-slate-700 dark:text-slate-300 font-serif text-right dir-rtl pr-6">
                        {faq.questionUr}
                      </h5>
                    )}
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 pl-6 leading-relaxed pt-1">
                      {faq.answer}
                    </p>
                    {faq.answerUr && (
                      <p className="text-xs text-slate-600 dark:text-slate-400 font-serif text-right dir-rtl pt-1.5 border-t border-slate-200/60 dark:border-slate-700/60">
                        {faq.answerUr}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>

        {/* Sidebar Tools & AI Panel (1 Col) */}
        <div className="space-y-6">

          {/* AI Integration Card */}
          <div className="bg-gradient-to-br from-emerald-900 via-slate-900 to-emerald-950 text-white rounded-2xl p-6 shadow-lg border border-emerald-800/50 space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-emerald-500/20 border border-emerald-500/30">
                <Sparkles className="h-5 w-5 text-emerald-400 animate-pulse" />
              </div>
              <div>
                <h4 className="font-bold text-base text-white">
                  {lang === "ur" ? "اے آئی گائیڈ اسسٹنٹ" : "Ask PakGuide AI"}
                </h4>
                <p className="text-xs text-emerald-300/80">
                  {lang === "ur" ? "امتحانی و آئینی سوالات پوچھیں" : "Instant AI assistance for competitive exams & laws"}
                </p>
              </div>
            </div>

            {/* Quick Presets */}
            <div className="space-y-2 pt-2">
              <button
                onClick={() => handleAskAiPreset("Explain this topic for CSS/PMS competitive examination syllabus.")}
                className="w-full text-left p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-medium text-slate-200 transition-colors flex items-center justify-between"
              >
                <span>{lang === "ur" ? "سی ایس ایس / پی ایم ایس کی تیاری" : "CSS/PMS Exam Preparation Breakdown"}</span>
                <ChevronRight className="h-4 w-4 text-emerald-400 shrink-0" />
              </button>

              <button
                onClick={() => handleAskAiPreset("What are the key constitutional or legal precedents related to this subject?")}
                className="w-full text-left p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-medium text-slate-200 transition-colors flex items-center justify-between"
              >
                <span>{lang === "ur" ? "آئینی و قانونی پس منظر" : "Constitutional & Legal Precedents"}</span>
                <ChevronRight className="h-4 w-4 text-emerald-400 shrink-0" />
              </button>

              <button
                onClick={() => handleAskAiPreset("Generate 5 practice MCQs with explanations on this topic.")}
                className="w-full text-left p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-medium text-slate-200 transition-colors flex items-center justify-between"
              >
                <span>{lang === "ur" ? "5 مزید مشقی سوالات تیار کریں" : "Generate 5 Practice Quiz Questions"}</span>
                <ChevronRight className="h-4 w-4 text-emerald-400 shrink-0" />
              </button>
            </div>

            {/* Custom Query Input Form */}
            <form onSubmit={handleCustomAiSubmit} className="pt-2 space-y-2">
              <input
                type="text"
                value={customAiQuery}
                onChange={(e) => setCustomAiQuery(e.target.value)}
                placeholder={lang === "ur" ? "اپنا سوال یہاں ٹائپ کریں..." : "Type custom question here..."}
                className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors shadow-xs flex items-center justify-center gap-1.5"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{lang === "ur" ? "سوال پوچھیں" : "Ask Question"}</span>
              </button>
            </form>
          </div>

          {/* Related Articles Card */}
          {relatedGkItems.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-3">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                <BookOpen className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>{lang === "ur" ? "متعلقہ معلوماتِ عامہ مضامین" : "Related Knowledge Articles"}</span>
              </h4>

              <div className="space-y-2">
                {relatedGkItems.map(rel => (
                  <button
                    key={rel.id}
                    onClick={() => onNavigateToGk(rel.id)}
                    className="w-full text-left p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 border border-slate-150 dark:border-slate-750 transition-colors group"
                  >
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 line-clamp-2">
                      {lang === "ur" && rel.titleUr ? rel.titleUr : rel.title}
                    </span>
                    <span className="text-[10px] text-slate-400 uppercase font-mono block mt-1">
                      {rel.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Related Guides & Legal Statutes Card */}
          {(relatedGuides.length > 0 || relatedStatutes.length > 0) && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-3">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                <BookMarked className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>{lang === "ur" ? "متعلقہ قانونی گائیڈز و دفعات" : "Related Laws & Public Guides"}</span>
              </h4>

              <div className="space-y-2">
                {relatedGuides.map(guide => (
                  <button
                    key={guide.id}
                    onClick={() => onNavigateToGuide && onNavigateToGuide(guide.id)}
                    className="w-full text-left p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 border border-slate-150 dark:border-slate-750 transition-colors group"
                  >
                    <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[9px] font-bold uppercase mb-1">
                      Guide
                    </span>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 line-clamp-1">
                      {lang === "ur" ? guide.titleUr : guide.title}
                    </p>
                  </button>
                ))}

                {relatedStatutes.map(statute => (
                  <button
                    key={statute.id}
                    onClick={() => onNavigateToStatute && onNavigateToStatute(statute.id)}
                    className="w-full text-left p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-purple-50 dark:hover:bg-purple-950/30 border border-slate-150 dark:border-slate-750 transition-colors group"
                  >
                    <span className="inline-block px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300 text-[9px] font-bold uppercase mb-1">
                      {statute.type.toUpperCase()} Section {statute.section}
                    </span>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-purple-700 dark:group-hover:text-purple-400 line-clamp-1">
                      {lang === "ur" ? statute.titleUr : statute.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick Categories Navigation */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-3">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
              <Layers className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span>{lang === "ur" ? "شعبہ جات ایکسپلور کریں" : "Explore Categories"}</span>
            </h4>

            <div className="flex flex-wrap gap-1.5">
              {generalKnowledgeCategories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => onNavigateToTab("knowledge")}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-700 dark:hover:text-emerald-300 text-[11px] font-medium text-slate-600 dark:text-slate-400 transition-colors"
                >
                  {lang === "ur" ? cat.labelUr : cat.labelEn}
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
