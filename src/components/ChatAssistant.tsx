import React, { useState, useRef, useEffect } from "react";
import { 
  MessageSquare, Send, Bot, User, Copy, Check, AlertCircle, Trash2, 
  ArrowRight, Sparkles, Scale, FileText, ChevronDown, ChevronUp, 
  ShieldCheck, HelpCircle, PhoneCall, RefreshCw, CheckCircle2, Briefcase, BookMarked
} from "lucide-react";
import { Language, translations } from "../data/translations";
import { guidesData } from "../data/guides";

interface Message {
  role: "user" | "model";
  content: string;
}

interface ChatAssistantProps {
  lang: Language;
  initialPrompt?: string;
  onClearInitialPrompt?: () => void;
}

const systemGreetings = {
  en: "Assalam-o-Alaikum! I am your **PakGuide AI Legal & Procedural Assistant**.\n\nI can help you understand police laws, FIR registrations, bails, court trials, NADRA updates, and public procedures in Pakistan.\n\n*Please type a question below or select one of the suggested topics to begin.*",
  ur: "السلام علیکم! میں آپ کا **پاک گائیڈ اے آئی قانونی اور طریقہ کار کا معاون** ہوں۔\n\nمیں آپ کو پاکستان میں پولیس قوانین، ایف آئی آر کے اندراج، ضمانتوں، عدالتی ٹرائلز، نادرا کی تفصیلات اور دیگر عوامی طریقہ کار کو سمجھنے میں مدد کر سکتا ہوں۔\n\n*براہ کرم نیچے ایک سوال لکھیں یا شروع کرنے کے لیے تجویز کردہ موضوعات میں سے کسی ایک کا انتخاب کریں۔*"
};

const suggestedQuestionsDict = {
  en: [
    "What are my rights if police arrest me without a warrant?",
    "How do I file an FIR and obtain a free copy?",
    "What is physical remand and its maximum duration?",
    "How can I apply for pre-arrest bail under Section 498?",
    "What is the difference between Talaq and Khula?",
    "How do I correct my date of birth on my NADRA CNIC?",
  ],
  ur: [
    "اگر پولیس مجھے بغیر وارنٹ کے گرفتار کرے تو میرے حقوق کیا ہیں؟",
    "میں ایف آئی آر کیسے درج کروں اور مفت کاپی کیسے حاصل کروں؟",
    "جسمانی ریمانڈ کیا ہے اور اس کا زیادہ سے زیادہ دورانیہ کتنا ہے؟",
    "میں دفعہ 498 کے تحت قبل از گرفتاری ضمانت کے لیے کیسے درخواست دے سکتا ہوں؟",
    "طلاق اور خلع میں کیا فرق ہے؟",
    "میں اپنے نادرا شناختی کارڈ پر اپنی تاریخ پیدائش کیسے درست کروں؟",
  ]
};

class ChatErrorBoundary extends React.Component<{ children: React.ReactNode; lang: Language }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("ChatAssistant Error Boundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 text-center space-y-4" id="chat-boundary-error">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400">
            <AlertCircle className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">
              {this.props.lang === "en" ? "Service temporarily unavailable" : "سروس عارضی طور پر غیر دستیاب ہے"}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {this.props.lang === "en"
                ? "Service temporarily unavailable, please try again later."
                : "سروس عارضی طور پر غیر دستیاب ہے، براہ کرم کچھ دیر بعد دوبارہ کوشش کریں۔"}
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function ChatAssistant({ lang, initialPrompt, onClearInitialPrompt }: ChatAssistantProps) {
  return (
    <ChatErrorBoundary lang={lang}>
      <ChatAssistantContent lang={lang} initialPrompt={initialPrompt} onClearInitialPrompt={onClearInitialPrompt} />
    </ChatErrorBoundary>
  );
}

function ChatAssistantContent({ lang, initialPrompt, onClearInitialPrompt }: ChatAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [expandedIndices, setExpandedIndices] = useState<Record<number, boolean>>({});
  const [activeMode, setActiveMode] = useState<"professional" | "learning">("professional");
  const [selectedMcqs, setSelectedMcqs] = useState<Record<string, number>>({});

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize or sync first welcome message
  useEffect(() => {
    if (messages.length <= 1) {
      setMessages([
        {
          role: "model",
          content: systemGreetings[lang],
        },
      ]);
    }
  }, [lang]);

  // Handle initial auto-prompt trigger from other modules
  useEffect(() => {
    if (initialPrompt && initialPrompt.trim() && !isLoading) {
      const promptToSend = initialPrompt;
      onClearInitialPrompt?.();
      handleSendMessage(promptToSend);
    }
  }, [initialPrompt]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const toggleExpand = (index: number) => {
    setExpandedIndices(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const suggestedQuestions = suggestedQuestionsDict[lang];

  // Resilient fetch wrapper with retry mechanism, timeouts, and structured error handling
  const resilientGeminiFetch = async (messagesPayload: Message[], retries = 2, delayMs = 1000): Promise<any> => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 seconds timeout

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: messagesPayload }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        if ((response.status >= 500 && response.status <= 504) && retries > 0) {
          console.warn(`Transient server error ${response.status}. Retrying in ${delayMs}ms... (${retries} retries left)`);
          await new Promise((resolve) => setTimeout(resolve, delayMs));
          return resilientGeminiFetch(messagesPayload, retries - 1, delayMs * 1.5);
        }
        
        throw new Error(`server_status_${response.status}`);
      }

      const data = await response.json();
      if (data.error) {
        console.error("Backend returned error inside payload:", data.error);
        throw new Error("backend_payload_error");
      }

      return data;
    } catch (error: any) {
      clearTimeout(timeoutId);

      if (error.name === "AbortError") {
        throw new Error("request_timeout");
      }

      if (error.message === "Failed to fetch" && retries > 0) {
        console.warn(`Network fetch failed. Retrying in ${delayMs}ms... (${retries} retries left)`);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
        return resilientGeminiFetch(messagesPayload, retries - 1, delayMs * 1.5);
      }

      throw error;
    }
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    setErrorText(null);
    const userMessage: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const payloadMessage: Message = {
        role: "user",
        content: activeMode === "learning" ? `${text}\n\n[System Note: User is in Learning / Exam Study Mode. Please include learningPack with Quick Revision, Important Concepts, Common Mistakes, and Practice MCQs.]` : text
      };
      const data = await resilientGeminiFetch([...messages, payloadMessage]);
      setMessages((prev) => [...prev, { role: "model", content: data.content }]);
    } catch (err: any) {
      console.error("Resilient ChatAssistant fetch failed:", err);
      
      const friendlyError = lang === "en"
        ? "Unable to generate a response right now due to a temporary network connection issue. Please try again."
        : "نیٹ ورک کنیکشن کی عارضی خرابی کی وجہ سے جواب تیار کرنے میں ناکامی ہوئی۔ براہ کرم دوبارہ کوشش کریں۔";
      
      setErrorText(friendlyError);
    } finally {
      setIsLoading(false);
    }
  };

  const formatCopyableText = (msgContent: string) => {
    const parsed = parseMessageContent(msgContent);
    if (!parsed) return msgContent;

    let text = "";
    if (parsed.title) text += `${parsed.title}\n\n`;
    if (parsed.shortDirectAnswer) text += `ANSWER:\n${parsed.shortDirectAnswer}\n\n`;
    if (parsed.importantPoints && parsed.importantPoints.length > 0) {
      text += `KEY POINTS:\n` + parsed.importantPoints.map((p: string) => `• ${p}`).join("\n") + "\n\n";
    }
    if (parsed.nextSteps && parsed.nextSteps.length > 0) {
      text += `NEXT STEPS:\n` + parsed.nextSteps.map((s: string, i: number) => `${i + 1}. ${s}`).join("\n") + "\n\n";
    }
    if (parsed.references && parsed.references.length > 0) {
      text += `LEGAL REFERENCES:\n` + parsed.references.map((r: any) => `- ${r.statute}: ${r.context}`).join("\n") + "\n\n";
    }
    if (parsed.officialSource) text += `OFFICIAL SOURCE: ${parsed.officialSource}\n`;
    if (parsed.answer && (!parsed.shortDirectAnswer && !parsed.importantPoints)) {
      text += `${parsed.answer}\n`;
    }
    return text.trim();
  };

  const copyToClipboard = (content: string, index: number) => {
    const textToCopy = formatCopyableText(content);
    navigator.clipboard.writeText(textToCopy);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const clearChat = () => {
    const confirmMsg = lang === "en"
      ? "Are you sure you want to clear your current conversation history?"
      : "کیا آپ واقعی اپنی موجودہ گفتگو کی ہسٹری صاف کرنا چاہتے ہیں؟";
    if (window.confirm(confirmMsg)) {
      setMessages([
        {
          role: "model",
          content: systemGreetings[lang],
        },
      ]);
      setErrorText(null);
      setExpandedIndices({});
    }
  };

  // Helper to parse potential JSON content in model replies robustly
  const parseMessageContent = (content: string) => {
    try {
      let trimmed = content.trim();
      if (trimmed.startsWith("```")) {
        trimmed = trimmed.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
      }
      
      if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
        const parsed = JSON.parse(trimmed);
        if (parsed && typeof parsed === "object" && (parsed.title || parsed.answer || parsed.shortDirectAnswer)) {
          return parsed;
        }
      }

      const firstCurly = trimmed.indexOf("{");
      const lastCurly = trimmed.lastIndexOf("}");
      if (firstCurly !== -1 && lastCurly !== -1 && lastCurly > firstCurly) {
        const potentialJson = trimmed.substring(firstCurly, lastCurly + 1);
        const parsed = JSON.parse(potentialJson);
        if (parsed && typeof parsed === "object" && (parsed.title || parsed.answer || parsed.shortDirectAnswer)) {
          return parsed;
        }
      }
    } catch (e) {
      // Fallback to null for non-JSON text
    }
    return null;
  };

  // Helper to deduplicate recommendation items by id
  const dedupeItems = (items: any[]) => {
    if (!Array.isArray(items)) return [];
    const seen = new Set<string>();
    return items.filter(item => {
      const id = item.id || item.title || JSON.stringify(item);
      if (seen.has(id)) return false;
      seen.add(id);
      return true;
    });
  };

  // Render a beautifully structured RAG Knowledge Assistant message
  const renderKnowledgeAssistantMessage = (parsed: any, index: number) => {
    const { 
      title,
      mode: responseMode,
      detectedDomains,
      primaryDomain,
      sourceConfidence,
      shortDirectAnswer, 
      importantPoints, 
      nextSteps, 
      answer, 
      officialSource, 
      educationalDisclaimer, 
      timeline, 
      references, 
      learningPack,
      relatedRecommendations,
      suggestedGuideIds,
      followUpQuestions
    } = parsed;

    const isExpanded = !!expandedIndices[index];

    return (
      <div className="space-y-4" id={`rag-response-${index}`}>
        
        {/* Intent Domains, Mode & Source Verification Badge Bar */}
        {(detectedDomains || sourceConfidence || responseMode) && (
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1 border-b border-slate-100 dark:border-slate-800/80">
            {/* Detected Domains & Mode Badge */}
            <div className="flex flex-wrap items-center gap-1.5">
              {responseMode && (
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                  responseMode === "learning"
                    ? "bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300 border border-purple-200 dark:border-purple-800"
                    : "bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                }`}>
                  <Sparkles className="h-3 w-3" />
                  {responseMode === "learning" ? (lang === "en" ? "Learning Mode" : "تعلیمی موڈ") : (lang === "en" ? "Professional Mode" : "پیشہ ورانہ موڈ")}
                </span>
              )}
              {detectedDomains && Array.isArray(detectedDomains) && detectedDomains.length > 0 && (
                <>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500 mr-1">
                    {lang === "en" ? "Domain:" : "شعبہ:"}
                  </span>
                  {detectedDomains.map((domain: string, dIdx: number) => (
                    <span
                      key={dIdx}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-[10px] font-bold text-emerald-800 dark:text-emerald-300 border border-emerald-200/50 dark:border-emerald-800/50"
                    >
                      <Scale className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                      {domain}
                    </span>
                  ))}
                </>
              )}
            </div>

            {/* Source Confidence Badge */}
            {sourceConfidence && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100/70 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 border border-emerald-300/60 dark:border-emerald-700/60 shadow-2xs">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{lang === "ur" && sourceConfidence.labelUr ? sourceConfidence.labelUr : sourceConfidence.labelEn}</span>
              </div>
            )}
          </div>
        )}

        {/* Title Header with Official Source Pill */}
        {title && (
          <div className="pb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>{title}</span>
            </h3>
            {officialSource && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shrink-0">
                <PhoneCall className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                {officialSource}
              </span>
            )}
          </div>
        )}

        {/* Short Direct Answer Banner */}
        {shortDirectAnswer && (
          <div className="p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40 text-slate-850 dark:text-slate-150 text-sm leading-relaxed font-medium">
            <p className="text-[11px] font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
              <span>{lang === "en" ? "Short Direct Answer" : "مختصر اور براست جواب"}</span>
            </p>
            <p>{shortDirectAnswer}</p>
          </div>
        )}

        {/* Important Points List */}
        {importantPoints && importantPoints.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5 pt-1">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>{lang === "en" ? "Important Points" : "اہم نکات"}</span>
            </h4>
            <ul className="space-y-1.5 pl-1">
              {importantPoints.map((point: string, pIdx: number) => (
                <li key={pIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                  <span>{parseBold(point)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Actionable Next Steps */}
        {nextSteps && nextSteps.length > 0 && (
          <div className="space-y-2 pt-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <ArrowRight className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>{lang === "en" ? "Practical Next Steps" : "عملی اگلا اقدام"}</span>
            </h4>
            <div className="grid grid-cols-1 gap-2">
              {nextSteps.map((step: string, sIdx: number) => (
                <div key={sIdx} className="p-2.5 rounded-xl bg-slate-100/70 dark:bg-slate-850 border border-slate-200/60 dark:border-slate-800/60 text-xs text-slate-750 dark:text-slate-250 flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-600 text-white text-[11px] font-bold">
                    {sIdx + 1}
                  </span>
                  <span className="mt-0.5 leading-relaxed">{parseBold(step)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Read More / Full Detailed Explanation Toggle */}
        {answer && (
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800/60">
            <button
              onClick={() => toggleExpand(index)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline py-1"
            >
              <span>
                {isExpanded
                  ? (lang === "en" ? "Hide Detailed Explanation" : "تفصیلی وضاحت چھپائیں")
                  : (lang === "en" ? "Read Full Explanation" : "مکمل تفصیل دیکھیں")}
              </span>
              {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>

            {isExpanded && (
              <div className="mt-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-850/80 border border-slate-200/60 dark:border-slate-800 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap animate-fadeIn">
                {formatMessage(answer)}
              </div>
            )}
          </div>
        )}

        {/* Step-by-Step Vertical Stepper Timeline */}
        {timeline && timeline.length > 0 && (
          <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-emerald-50/20 dark:bg-emerald-950/5 border border-emerald-100/50 dark:border-emerald-900/30 shadow-xs" id="timeline-stepper">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-4 flex items-center gap-1.5 border-b border-emerald-100/30 pb-2">
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>{lang === "en" ? "Procedure Timeline" : "طریقہ کار کی ٹائم لائن"}</span>
            </h4>
            <div className="relative border-l-2 border-emerald-500/20 dark:border-emerald-500/10 ml-3.5 pl-5 space-y-4">
              {timeline.map((step: any, sIdx: number) => (
                <div key={sIdx} className="relative">
                  <span className="absolute -left-[33px] top-0 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 dark:bg-emerald-500 text-[11px] font-bold text-white shadow-xs ring-4 ring-white dark:ring-slate-900">
                    {step.stepNumber || sIdx + 1}
                  </span>
                  <div className="bg-white/80 dark:bg-slate-900/40 border border-slate-100/80 dark:border-slate-800/40 rounded-xl p-3 shadow-2xs">
                    <h5 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white mb-0.5">
                      {step.title}
                    </h5>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Legal Citation Cards Grid */}
        {references && references.length > 0 && (
          <div className="mt-4 space-y-2.5" id="legal-references">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5 pl-1">
              <Scale className="h-4 w-4 shrink-0 text-slate-400" />
              <span>{lang === "en" ? "Legal & Statutory References" : "قانونی اور طریقہ کار کے حوالے"}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {references.map((ref: any, rIdx: number) => (
                <div key={rIdx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200/60 dark:border-slate-800 hover:border-slate-300 transition-colors shadow-2xs flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-450 uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md mb-1.5 border border-emerald-100/30">
                      <Scale className="h-3 w-3" />
                      {ref.statute}
                    </span>
                    <p className="text-xs text-slate-650 dark:text-slate-300 leading-relaxed">
                      {ref.context}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Learning Mode Study & Revision Pack */}
        {learningPack && (
          <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-purple-50/40 dark:bg-purple-950/20 border border-purple-200/60 dark:border-purple-900/40 space-y-4 shadow-xs" id={`learning-pack-${index}`}>
            <div className="flex items-center justify-between border-b border-purple-200/50 dark:border-purple-900/40 pb-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-purple-900 dark:text-purple-300 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-purple-600 dark:text-purple-400 shrink-0" />
                <span>{lang === "en" ? "Interactive Learning & Exam Pack" : "تعلیمی اور امتحانی مواد"}</span>
              </h4>
              <span className="text-[10px] font-semibold text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-900/50 px-2 py-0.5 rounded-md">
                {lang === "en" ? "Exam Revision" : "امتحانی دوہرائی"}
              </span>
            </div>

            {/* Quick Revision Bullets */}
            {learningPack.quickRevision && learningPack.quickRevision.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold text-purple-900 dark:text-purple-300 uppercase tracking-wider">
                  {lang === "en" ? "Quick Memory Points:" : "فوری اہم نکات:"}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {learningPack.quickRevision.map((point: string, revIdx: number) => (
                    <div key={revIdx} className="p-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-purple-100 dark:border-purple-900/30 text-xs text-slate-800 dark:text-slate-200 flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
                      <span>{parseBold(point)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Important Concepts & Common Mistakes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {learningPack.importantConcepts && learningPack.importantConcepts.length > 0 && (
                <div className="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/40 space-y-1">
                  <p className="text-[10px] font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider">
                    {lang === "en" ? "Core Legal Concepts" : "بنیادی مفاہیم"}
                  </p>
                  <ul className="space-y-1">
                    {learningPack.importantConcepts.map((concept: string, cIdx: number) => (
                      <li key={cIdx} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>{concept}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {learningPack.commonMistakes && learningPack.commonMistakes.length > 0 && (
                <div className="p-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/40 space-y-1">
                  <p className="text-[10px] font-bold text-amber-800 dark:text-amber-400 uppercase tracking-wider">
                    {lang === "en" ? "Common Exam / Legal Pitfalls" : "عام غلط فہمیاں"}
                  </p>
                  <ul className="space-y-1">
                    {learningPack.commonMistakes.map((mistake: string, mIdx: number) => (
                      <li key={mIdx} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                        <span>{mistake}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Practice MCQs with Interactive Option Buttons */}
            {learningPack.practiceMCQs && learningPack.practiceMCQs.length > 0 && (
              <div className="space-y-3 pt-2" id={`mcqs-section-${index}`}>
                <p className="text-[11px] font-bold text-purple-900 dark:text-purple-300 uppercase tracking-wider flex items-center gap-1.5">
                  <HelpCircle className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
                  <span>{lang === "en" ? "Self-Assessment Practice MCQs:" : "خود تشخیصی ایم سی کیوز:"}</span>
                </p>

                <div className="space-y-3">
                  {learningPack.practiceMCQs.map((mcq: any, mcqIdx: number) => {
                    const mcqKey = `${index}-${mcqIdx}`;
                    const selectedOpt = selectedMcqs[mcqKey];
                    const isAnswered = selectedOpt !== undefined;

                    return (
                      <div key={mcqIdx} className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-purple-200/70 dark:border-purple-900/50 space-y-2.5 shadow-2xs">
                        <p className="text-xs font-bold text-slate-900 dark:text-white leading-relaxed">
                          {mcqIdx + 1}. {mcq.question}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {mcq.options && mcq.options.map((opt: string, optIdx: number) => {
                            let btnStyle = "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-purple-400";
                            
                            if (isAnswered) {
                              if (optIdx === mcq.correctOptionIndex) {
                                btnStyle = "bg-emerald-100 dark:bg-emerald-950/80 text-emerald-900 dark:text-emerald-200 border-emerald-500 font-bold";
                              } else if (optIdx === selectedOpt) {
                                btnStyle = "bg-rose-100 dark:bg-rose-950/80 text-rose-900 dark:text-rose-200 border-rose-400";
                              } else {
                                btnStyle = "bg-slate-50 dark:bg-slate-850/50 text-slate-400 border-slate-200 opacity-60";
                              }
                            }

                            return (
                              <button
                                key={optIdx}
                                onClick={() => {
                                  if (!isAnswered) {
                                    setSelectedMcqs(prev => ({ ...prev, [mcqKey]: optIdx }));
                                  }
                                }}
                                disabled={isAnswered}
                                className={`p-2 rounded-lg text-xs text-left border transition-all flex items-start justify-between gap-2 ${btnStyle}`}
                              >
                                <span>{opt}</span>
                                {isAnswered && optIdx === mcq.correctOptionIndex && (
                                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Explanation box after selection */}
                        {isAnswered && mcq.explanation && (
                          <div className={`p-2.5 rounded-lg text-[11px] leading-relaxed animate-fadeIn ${
                            selectedOpt === mcq.correctOptionIndex
                              ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-300 border border-emerald-200/60"
                              : "bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 border border-amber-200/60"
                          }`}>
                            <span className="font-bold">
                              {selectedOpt === mcq.correctOptionIndex
                                ? (lang === "en" ? "Correct! " : "درست! ")
                                : (lang === "en" ? "Incorrect! " : "غلط! ")}
                            </span>
                            {mcq.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Related Topics Chips */}
            {learningPack.relatedTopics && learningPack.relatedTopics.length > 0 && (
              <div className="pt-1 flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-bold text-purple-700 dark:text-purple-400 uppercase tracking-wider mr-1">
                  {lang === "en" ? "Topics:" : "موضوعات:"}
                </span>
                {learningPack.relatedTopics.map((topic: string, tIdx: number) => (
                  <button
                    key={tIdx}
                    onClick={() => handleSendMessage(`Tell me more about ${topic}`)}
                    className="px-2.5 py-1 rounded-md bg-purple-100 hover:bg-purple-200 dark:bg-purple-900/40 dark:hover:bg-purple-900/60 text-[10px] font-medium text-purple-900 dark:text-purple-200 border border-purple-200/60 dark:border-purple-800 transition-colors"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Educational Notice */}
        {educationalDisclaimer && (
          <div className="p-3.5 rounded-xl bg-amber-500/10 dark:bg-amber-500/5 border border-amber-500/20 text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed flex gap-2.5 shadow-2xs" id="disclaimer-infobox">
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-500 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-bold text-xs text-amber-900 dark:text-amber-200">
                {lang === "en" ? "Educational Notice" : "تعلیمی نوٹس"}
              </p>
              <p>{educationalDisclaimer}</p>
            </div>
          </div>
        )}

        {/* Cross-Platform Intelligent Recommendations */}
        {relatedRecommendations && typeof relatedRecommendations === "object" && (
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800/60 space-y-3" id="related-recommendations">
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider pl-1 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{lang === "en" ? "Recommended Platform Content" : "تجویز کردہ مواد"}</span>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {/* Laws & Statutes */}
              {relatedRecommendations.laws && dedupeItems(relatedRecommendations.laws).map((law: any, lIdx: number) => (
                <a
                  key={`law-${lIdx}`}
                  href={`#/statute/${law.id}`}
                  className="group flex items-center justify-between p-2.5 bg-slate-50 hover:bg-emerald-50/50 dark:bg-slate-850 dark:hover:bg-emerald-950/20 border border-slate-200/60 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 rounded-xl transition-all"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Scale className="h-4 w-4 text-emerald-600 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-850 dark:text-white truncate group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                        {law.section} - {law.title}
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase">{law.type || "Statute"}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-emerald-600 shrink-0" />
                </a>
              ))}

              {/* Police Practical */}
              {relatedRecommendations.policePractical && dedupeItems(relatedRecommendations.policePractical).map((doc: any, pIdx: number) => (
                <a
                  key={`police-${pIdx}`}
                  href={`#/police-practical/${doc.id}`}
                  className="group flex items-center justify-between p-2.5 bg-slate-50 hover:bg-emerald-50/50 dark:bg-slate-850 dark:hover:bg-emerald-950/20 border border-slate-200/60 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 rounded-xl transition-all"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-850 dark:text-white truncate group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                        {doc.title}
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase">{doc.category || "Police Practical"}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-emerald-600 shrink-0" />
                </a>
              ))}

              {/* Government Services */}
              {relatedRecommendations.governmentServices && dedupeItems(relatedRecommendations.governmentServices).map((srv: any, sIdx: number) => (
                <a
                  key={`srv-${sIdx}`}
                  href="#/services"
                  className="group flex items-center justify-between p-2.5 bg-slate-50 hover:bg-emerald-50/50 dark:bg-slate-850 dark:hover:bg-emerald-950/20 border border-slate-200/60 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 rounded-xl transition-all"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <PhoneCall className="h-4 w-4 text-emerald-600 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-850 dark:text-white truncate group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                        {srv.title}
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase">{srv.type || "Govt Service"}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-emerald-600 shrink-0" />
                </a>
              ))}

              {/* General Knowledge & Current Affairs */}
              {relatedRecommendations.knowledge && dedupeItems(relatedRecommendations.knowledge).map((k: any, kIdx: number) => (
                <a
                  key={`gk-${kIdx}`}
                  href={`#/article/${k.id}`}
                  className="group flex items-center justify-between p-2.5 bg-slate-50 hover:bg-emerald-50/50 dark:bg-slate-850 dark:hover:bg-emerald-950/20 border border-slate-200/60 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 rounded-xl transition-all"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="h-4 w-4 text-emerald-600 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-850 dark:text-white truncate group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                        {k.title}
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase">{k.category === "ca" ? "Current Affairs" : "General Knowledge"}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-emerald-600 shrink-0" />
                </a>
              ))}

              {/* Court Procedures & Petitions */}
              {relatedRecommendations.courtProcedures && dedupeItems(relatedRecommendations.courtProcedures).map((cp: any, cIdx: number) => (
                <a
                  key={`court-${cIdx}`}
                  href="#/court"
                  className="group flex items-center justify-between p-2.5 bg-slate-50 hover:bg-emerald-50/50 dark:bg-slate-850 dark:hover:bg-emerald-950/20 border border-slate-200/60 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 rounded-xl transition-all"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Scale className="h-4 w-4 text-emerald-600 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-850 dark:text-white truncate group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                        {cp.title}
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase">{cp.type || "Court Procedure"}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-emerald-600 shrink-0" />
                </a>
              ))}

              {/* IO Guide */}
              {relatedRecommendations.ioGuide && dedupeItems(relatedRecommendations.ioGuide).map((ioSec: any, ioIdx: number) => (
                <a
                  key={`iog-rec-${ioIdx}`}
                  href={`#/io-guide/${ioSec.id}`}
                  className="group flex items-center justify-between p-2.5 bg-slate-50 hover:bg-emerald-50/50 dark:bg-slate-850 dark:hover:bg-emerald-950/20 border border-slate-200/60 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 rounded-xl transition-all"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Briefcase className="h-4 w-4 text-emerald-600 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-850 dark:text-white truncate group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                        {ioSec.title}
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase">IO Professional Guide</p>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-emerald-600 shrink-0" />
                </a>
              ))}

              {/* Roznamcha & Registers */}
              {relatedRecommendations.roznamcha && dedupeItems(relatedRecommendations.roznamcha).map((rozSec: any, rIdx: number) => (
                <a
                  key={`roz-rec-${rIdx}`}
                  href={`#/roznamcha/${rozSec.id}`}
                  className="group flex items-center justify-between p-2.5 bg-slate-50 hover:bg-emerald-50/50 dark:bg-slate-850 dark:hover:bg-emerald-950/20 border border-slate-200/60 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 rounded-xl transition-all"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <BookMarked className="h-4 w-4 text-emerald-600 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-850 dark:text-white truncate group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                        {rozSec.title}
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase">Roznamcha & Registers</p>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-emerald-600 shrink-0" />
                </a>
              ))}

              {/* Investigation SOPs & Workflows */}
              {relatedRecommendations.sops && dedupeItems(relatedRecommendations.sops).map((sopItem: any, sIdx: number) => (
                <a
                  key={`sop-rec-${sIdx}`}
                  href={`#/sops/${sopItem.id}`}
                  className="group flex items-center justify-between p-2.5 bg-slate-50 hover:bg-emerald-50/50 dark:bg-slate-850 dark:hover:bg-emerald-950/20 border border-slate-200/60 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 rounded-xl transition-all"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-850 dark:text-white truncate group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                        {sopItem.title}
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase">Investigation SOPs</p>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-emerald-600 shrink-0" />
                </a>
              ))}

              {/* Helplines */}
              {relatedRecommendations.helplines && dedupeItems(relatedRecommendations.helplines).map((hl: any, hIdx: number) => (
                <a
                  key={`hl-${hIdx}`}
                  href="#/services"
                  className="group flex items-center justify-between p-2.5 bg-slate-50 hover:bg-emerald-50/50 dark:bg-slate-850 dark:hover:bg-emerald-950/20 border border-slate-200/60 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 rounded-xl transition-all"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <PhoneCall className="h-4 w-4 text-emerald-600 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-850 dark:text-white truncate group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                        {hl.department || hl.title} ({hl.number})
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase">Emergency Helpline</p>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-emerald-600 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Clickable Suggested Guides Cards */}
        {suggestedGuideIds && suggestedGuideIds.length > 0 && (
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800/60" id="suggested-guides">
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 mb-2 uppercase tracking-wider pl-1">
              {lang === "en" ? "Suggested Portal Guides" : "تجویز کردہ پورٹل گائیڈز"}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {suggestedGuideIds.map((id: string) => {
                const guide = guidesData.find(g => g.id === id);
                if (!guide) return null;
                return (
                  <a
                    key={id}
                    href={`#/article/${id}`}
                    className="group flex items-center justify-between p-3 bg-white hover:bg-slate-50 dark:bg-slate-800/40 dark:hover:bg-slate-800 border border-slate-200/50 dark:border-slate-800 hover:border-emerald-500/35 rounded-xl transition-all duration-200 shadow-2xs hover:shadow-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="p-1.5 rounded-lg bg-emerald-50 dark:bg-slate-900 text-emerald-700 dark:text-emerald-450 shrink-0 border border-emerald-100/10">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                          {guide.title}
                        </p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate mt-0.5">
                          {guide.category}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                  </a>
                );
              })}
            </div>
          </div>
        )}

        {/* Dynamic Follow-Up Questions Chips */}
        {followUpQuestions && followUpQuestions.length > 0 && (
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800/60" id="followup-questions">
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 mb-2 uppercase tracking-wider pl-1 flex items-center gap-1">
              <HelpCircle className="h-3 w-3 text-emerald-600" />
              <span>{lang === "en" ? "Suggested Follow-up Questions" : "متعلقہ سوالات"}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {followUpQuestions.map((fq: string, fIdx: number) => (
                <button
                  key={fIdx}
                  onClick={() => handleSendMessage(fq)}
                  disabled={isLoading}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 dark:bg-slate-800 dark:hover:bg-emerald-950/30 text-xs text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 border border-slate-200/60 dark:border-slate-700 transition-colors text-left disabled:opacity-50"
                >
                  {fq}
                </button>
              ))}
            </div>
          </div>
        )}

      </div>
    );
  };

  // Helper to render simple markdown-like formatting (bold, bullet points)
  const formatMessage = (text: string) => {
    if (!text) return null;
    return text.split("\n").map((line, idx) => {
      let content: React.ReactNode = line;

      if (line.trim().startsWith("* ") || line.trim().startsWith("- ")) {
        const itemText = line.trim().substring(2);
        content = (
          <li className="ml-4 list-disc pl-1 mb-1 text-slate-800 dark:text-slate-200">
            {parseBold(itemText)}
          </li>
        );
      } else {
        content = <p className="mb-2 leading-relaxed text-slate-800 dark:text-slate-200">{parseBold(line)}</p>;
      }

      return <React.Fragment key={idx}>{content}</React.Fragment>;
    });
  };

  const parseBold = (text: string) => {
    if (!text) return "";
    const parts = text.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, i) => {
      if (i % 2 === 1) {
        return <strong key={i} className="font-semibold text-slate-900 dark:text-white">{part}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6" id="ai-assistant-page">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
            <MessageSquare className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {lang === "en" ? "AI Legal & Civic Assistant" : "اے آئی قانونی اور شہری مددگار"}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === "en" 
                ? "Instant responses about Pakistani legal provisions, police rules, and government workflows."
                : "پاکستانی قانونی دفعات، پولیس قوانین اور سرکاری طریقہ کار کے بارے میں فوری جوابات۔"}
            </p>
          </div>
        </div>

        {/* Mode Switcher & Clear Chat */}
        <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
          <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold">
            <button
              onClick={() => setActiveMode("professional")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeMode === "professional"
                  ? "bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-2xs font-bold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Scale className="h-3.5 w-3.5" />
              <span>{lang === "en" ? "Professional Mode" : "پیشہ ورانہ موڈ"}</span>
            </button>
            <button
              onClick={() => setActiveMode("learning")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeMode === "learning"
                  ? "bg-white dark:bg-slate-900 text-purple-700 dark:text-purple-400 shadow-2xs font-bold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-purple-600" />
              <span>{lang === "en" ? "Learning Mode" : "تعلیمی موڈ"}</span>
            </button>
          </div>

          {messages.length > 1 && (
            <button
              onClick={clearChat}
              id="btn-clear-chat"
              className="flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 px-3 py-1.5 rounded-lg border border-rose-200/40 dark:border-rose-900/40 transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" />
              {lang === "en" ? "Clear History" : "ہسٹری صاف کریں"}
            </button>
          )}
        </div>
      </div>

      {/* Main Educational Disclaimer Alert */}
      <div className="p-3.5 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/30 text-amber-850 dark:text-amber-300 text-xs leading-relaxed mb-6 flex gap-2.5" id="chat-alert-disclaimer">
        <AlertCircle className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-500" />
        <div>
          <span className="font-bold">
            {lang === "en" ? "Educational Advisor Only:" : "صرف تعلیمی رہنمائی:"}
          </span>{" "}
          {lang === "en" 
            ? "This assistant provides automated explanations based on standard Pakistani codes (CrPC, PPC). It is NOT a substitute for formal legal consultation or certified lawyers. Answers are compiled for citizen awareness."
            : "یہ اسسٹنٹ معیاری پاکستانی ضوابط (CrPC، PPC) کی بنیاد پر خودکار وضاحتی جوابات فراہم کرتا ہے۔ یہ رسمی قانونی مشاورت یا لائسنس یافتہ وکلاء کا متبادل نہیں ہے۔ جوابات شہریوں کی آگاہی کے لیے مرتب کیے گئے ہیں۔"}
        </div>
      </div>

      {/* Chat Container */}
      <div className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden min-h-[500px]" id="chat-frame">
        
        {/* Messages List Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 max-h-[550px] min-h-[400px]">
          {messages.map((msg, index) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={index}
                className={`flex gap-4 ${isUser ? "justify-end" : "justify-start"}`}
                id={`chat-msg-${index}`}
              >
                {!isUser && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm dark:bg-emerald-500">
                    <Bot className="h-4.5 w-4.5" />
                  </div>
                )}

                <div className="relative group max-w-[88%]">
                  <div
                    className={`px-4.5 py-3.5 rounded-2xl text-sm leading-relaxed ${
                      isUser
                        ? "bg-emerald-600 text-white rounded-tr-none"
                        : "bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200/60 dark:border-slate-800/40"
                    }`}
                  >
                    {isUser ? (
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    ) : (
                      (() => {
                        const parsed = parseMessageContent(msg.content);
                        return parsed ? renderKnowledgeAssistantMessage(parsed, index) : formatMessage(msg.content);
                      })()
                    )}
                  </div>

                  {!isUser && (
                    <button
                      onClick={() => copyToClipboard(msg.content, index)}
                      className="absolute right-2 -bottom-7 opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 p-1 rounded-md shadow-sm text-slate-500 dark:text-slate-400 flex items-center gap-1 text-[10px] font-medium z-10"
                      title="Copy response"
                    >
                      {copiedIndex === index ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {isUser && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-350">
                    <User className="h-4.5 w-4.5" />
                  </div>
                )}
              </div>
            );
          })}

          {/* Typing Animation */}
          {isLoading && (
            <div className="flex gap-4 justify-start" id="chat-loading-typing">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white dark:bg-emerald-500">
                <Bot className="h-4.5 w-4.5" />
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800/40 px-5 py-3.5 rounded-2xl rounded-tl-none flex items-center gap-2 shadow-sm">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {lang === "en" ? "Consulting PakGuide Legal AI..." : "پاک گائیڈ لیگل اے آئی تحریر کر رہا ہے..."}
                </span>
                <div className="flex items-center gap-1 ml-1">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-bounce" style={{ animationDelay: "0ms" }}></div>
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-bounce" style={{ animationDelay: "150ms" }}></div>
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-bounce" style={{ animationDelay: "300ms" }}></div>
                </div>
              </div>
            </div>
          )}

          {/* User-friendly Error Message Box */}
          {errorText && (
            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/60 dark:border-rose-950/40 dark:bg-rose-950/20 text-rose-800 dark:text-rose-300 text-sm flex gap-3" id="chat-error-msg">
              <AlertCircle className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" />
              <div className="space-y-1">
                <span className="font-semibold block text-xs uppercase tracking-wider text-rose-900 dark:text-rose-200">
                  {lang === "en" ? "Unable to generate response" : "جواب نہیں مل سکا"}
                </span>
                <p className="text-xs text-rose-700 dark:text-rose-300">{errorText}</p>
                <button 
                  onClick={() => handleSendMessage(messages[messages.length - 1].content)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-rose-800 dark:text-rose-300 underline hover:text-rose-950 pt-1"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>{lang === "en" ? "Retry request" : "دوبارہ کوشش کریں"}</span>
                </button>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Form area */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputValue);
          }}
          className="border-t border-slate-150 dark:border-slate-800 p-4 bg-slate-50/50 dark:bg-slate-900/50"
          id="chat-input-form"
        >
          <div className="relative flex items-center">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={lang === "en" ? "Ask me something, e.g., 'What is Section 154 CrPC?'..." : "مجھ سے کچھ پوچھیں، جیسے 'دفعہ 154 ضابطہ فوجداری کیا ہے؟'..."}
              disabled={isLoading}
              className="w-full pr-12 pl-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/35 focus:border-emerald-500 disabled:opacity-60 transition-all shadow-sm"
              id="chat-input-field"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="absolute right-2 p-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-450 text-white transition-colors"
              id="btn-chat-send"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>

      {/* Suggested Questions Grid */}
      <div className="mt-8" id="chat-suggestions-container">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
          {lang === "en" ? "Popular Inquiries (Click to Ask)" : "مقبول سوالات (پوچھنے کے لیے کلک کریں)"}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              id={`chat-suggestion-${idx}`}
              onClick={() => handleSendMessage(q)}
              disabled={isLoading}
              className="flex items-center justify-between text-left p-3 rounded-xl border border-slate-150 dark:border-slate-800/80 bg-white dark:bg-slate-850 hover:bg-emerald-50 dark:hover:bg-emerald-950/20 hover:border-emerald-200 dark:hover:border-emerald-900/30 text-xs text-slate-650 dark:text-slate-300 transition-all font-medium disabled:opacity-65"
            >
              <span className="pr-2">{q}</span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
