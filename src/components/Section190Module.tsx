import React, { useState } from "react";
import {
  ShieldCheck,
  Scale,
  BookOpen,
  FileText,
  CheckSquare,
  GitCommit,
  AlertTriangle,
  HelpCircle,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Gavel,
  CheckCircle2,
  XCircle,
  FileCode,
  ListChecks,
  ExternalLink,
  Bot,
  Info,
  ShieldAlert,
  Building2,
  Users,
  Search
} from "lucide-react";

interface Section190ModuleProps {
  language?: "en" | "ur" | "roman";
  onNavigateToLaw?: (statuteId: string) => void;
  onNavigateToIOGuide?: (guideId: string) => void;
  onAskAi?: (query: string) => void;
}

export const Section190Module: React.FC<Section190ModuleProps> = ({
  language = "en",
  onNavigateToLaw,
  onNavigateToIOGuide,
  onAskAi
}) => {
  const [activeTab, setActiveTab] = useState<
    "overview" | "workflow" | "positive-negative" | "examples" | "checklist" | "comparison" | "misconceptions"
  >("overview");
  const [langMode, setLangMode] = useState<"en" | "ur" | "roman">(
    language === "ur" ? "ur" : language === "roman" ? "roman" : "en"
  );

  // Interactive Checklist State
  const [checklistItems, setChecklistItems] = useState<Record<string, boolean>>({
    firVerified: true,
    sectionsChecked: true,
    accusedStatus: true,
    bailStatus: true,
    witnessList: true,
    docsAttached: false,
    medicalAttached: false,
    pfsaAttached: false,
    expertReports: false,
    seizureMemo: true,
    casePropertyMalkhana: true,
    absconderStatus: true,
    remainingInvestigation: true,
    sec173ColumnsDone: true,
    prosecutorForwarded: true,
    courtIdentified: true
  });

  const toggleCheck = (id: string) => {
    setChecklistItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(checklistItems).filter(Boolean).length;
  const totalCount = Object.keys(checklistItems).length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-2 sm:px-4 py-4">
      {/* HEADER BANNER */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-emerald-800/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono text-xs font-bold rounded-full uppercase tracking-wider flex items-center gap-1.5">
                <Gavel className="w-3.5 h-3.5 text-emerald-400" />
                Code of Criminal Procedure 1898 (Pakistan)
              </span>
              <span className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold rounded-full">
                Section 190 Cr.P.C.
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
              {langMode === "ur"
                ? "دفعہ 190 ضابطہ فوجداری — مجسٹریٹ کا باضابطہ ادراکِ جرم (Cognizance of Offences)"
                : langMode === "roman"
                ? "Section 190 CrPC — Magistrate Ka Cognizance Lena"
                : "Section 190 Cr.P.C. — Cognizance of Offences by Magistrates"}
            </h1>

            <p className="text-sm text-emerald-100/90 leading-relaxed">
              {langMode === "ur"
                ? "تفتیش سے ٹرائل کا عدالتی دروازہ: پولیس رپورٹ (چالان)، نجی شکایت یا اطلاع پر مجسٹریٹ کا باضابطہ عدالتی نوٹس اور کارروائی۔"
                : langMode === "roman"
                ? "Police report (challan), private complaint ya ittilah par Magistrate ka judicial mind apply karke trial shuru karne ka qanoon."
                : "The statutory gateway from executive police investigation to judicial trial. Explaining the three statutory modes of cognizance, Magistrate's judicial mind, and Court of Session committal."}
            </p>

            {/* Keyword tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                "190 CrPC",
                "Magistrate Cognizance",
                "173 ke baad cognizance", "Police Report Cognizance",
                "دفعہ 190", "جرم کا نوٹس", "چالان پر ادراک"
              ].map((kw, i) => (
                <span key={i} className="text-[10px] bg-slate-800/80 text-emerald-200 border border-emerald-700/40 px-2 py-0.5 rounded">
                  #{kw}
                </span>
              ))}
            </div>
          </div>

          {/* Language toggle buttons */}
          <div className="flex items-center gap-1 bg-slate-800/90 p-1.5 rounded-xl border border-slate-700 shrink-0 self-start md:self-center">
            <button
              onClick={() => setLangMode("en")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                langMode === "en"
                  ? "bg-emerald-500 text-slate-950 shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLangMode("ur")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                langMode === "ur"
                  ? "bg-emerald-500 text-slate-950 shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              اردو
            </button>
            <button
              onClick={() => setLangMode("roman")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                langMode === "roman"
                  ? "bg-emerald-500 text-slate-950 shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Roman Urdu
            </button>
          </div>
        </div>
      </div>

      {/* MODULE NAVIGATION TABS */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 overflow-x-auto pb-2 scrollbar-none">
        {[
          { id: "overview", label: "Legal Overview & Provisions", icon: BookOpen },
          { id: "workflow", label: "Sec 173 → Sec 190 Workflow", icon: GitCommit },
          { id: "positive-negative", label: "Challan vs Cancellation Report", icon: FileText },
          { id: "examples", label: "3 Realistic Police Examples", icon: ShieldCheck },
          { id: "checklist", label: "Sec 190 Readiness Checklist", icon: ListChecks },
          { id: "comparison", label: "Comparison Tables", icon: Scale },
          { id: "misconceptions", label: "Common Misconceptions", icon: HelpCircle }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW & STATUTORY PROVISIONS */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* Statutory Provision Box */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm uppercase tracking-wider">
                <Scale className="w-4 h-4" />
                <span>Statutory Legal Provision (Pakistan Code)</span>
              </div>
              <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2.5 py-1 rounded-md font-mono">
                Act V of 1898
              </span>
            </div>

            {/* Original Text */}
            <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Original Text of Section 190(1) Cr.P.C.:
              </span>
              <p className="text-xs font-mono text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                {`Section 190. Cognizance of offences by Magistrates.—
(1) Except as hereinafter provided, any Magistrate of the first class, and any other Magistrate specially empowered in this behalf under sub-section (2) or sub-section (3), may take cognizance of any offence—
  (a) upon receiving a complaint of facts which constitute such offence;
  (b) upon a report in writing of such facts made by any police officer;
  (c) upon information received from any person other than a police officer, or upon his own knowledge or suspicion, that such offence has been committed.`}
              </p>
            </div>

            {/* Urdu Text */}
            <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/40 rounded-xl space-y-2">
              <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider block">
                دفعہ 190 کا مکمل اردو ترجمہ:
              </span>
              <p className="text-sm font-urdu text-slate-900 dark:text-slate-100 leading-loose whitespace-pre-line">
                {`دفعہ 190 ضابطہ فوجداری — مجسٹریٹ کے ذریعے جرائم کا ادراک:
(1) درج ذیل استثنیٰ کے علاوہ، فرسٹ کلاس مجسٹریٹ یا کوئی بھی مجسٹریٹ جسے ذیلی دفعہ (2) یا (3) کے تحت خاص اختیار دیا گیا ہو، کسی بھی جرم کا باقاعدہ ادراک (نوٹس) لے سکتا ہے—
  (الف) ایسے حقائق پر مبنی نجی شکایت (استغاثہ) موصول ہونے پر جن سے جرم سرزد ہونا ظاہر ہوتا ہو؛
  (ب) کسی پولیس افسر کی طرف سے تحریری طور پر جمع کروائی گئی تفتیشی رپورٹ (چالان/پولیس رپورٹ) پر؛
  (ج) پولیس افسر کے علاوہ کسی دوسرے شخص سے ملنے والی اطلاع پر، یا مجسٹریٹ کے اپنے علم یا شبہ کی بنیاد پر کہ ایسا جرم سرزد ہوا ہے۔`}
              </p>
            </div>
          </div>

          {/* THREE MODES OF COGNIZANCE UNDER SEC 190(1) */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              The Three Statutory Modes of Cognizance under Section 190(1) Cr.P.C.
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Mode A */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3 shadow-sm hover:border-emerald-500 transition">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 font-extrabold flex items-center justify-center text-sm">
                  190(1)(a)
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Private Complaint (Istighasa)
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  <strong>Cognizance upon receiving a complaint:</strong> When a citizen directly files a private criminal complaint (Istighasa) in court setting out facts constituting an offence. The Magistrate records preliminary statements under Section 200 CrPC.
                </p>
                <div className="text-[11px] font-urdu text-emerald-800 dark:text-emerald-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                  نجی شکایت / استغاثہ پر ادراک: جب شہری راست عدالت میں استغاثہ دائر کرے۔
                </div>
              </div>

              {/* Mode B */}
              <div className="bg-white dark:bg-slate-900 border-2 border-emerald-500/80 rounded-xl p-5 space-y-3 shadow-md relative">
                <span className="absolute -top-2.5 right-4 bg-emerald-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                  Most Common Police Route
                </span>
                <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white font-extrabold flex items-center justify-center text-sm">
                  190(1)(b)
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Police Report (Section 173 Challan)
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  <strong>Cognizance upon a police report in writing:</strong> Submitted by the Investigating Officer (IO) under Section 173 CrPC. The Magistrate examines the Challan file, Zimnis, and evidence to judicially decide whether to take cognizance.
                </p>
                <div className="text-[11px] font-urdu text-emerald-800 dark:text-emerald-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                  پولیس چالان رپورٹ پر ادراک: تفتیشی افسر کی جمع کردہ دفعہ 173 چالان رپورٹ پر عدالتی ادراک۔
                </div>
              </div>

              {/* Mode C */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3 shadow-sm hover:border-emerald-500 transition">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 font-extrabold flex items-center justify-center text-sm">
                  190(1)(c)
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Information / Own Knowledge & Suspicion
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  <strong>Cognizance upon information or own knowledge:</strong> Received from any person other than a police officer, or upon the Magistrate's own personal judicial knowledge or suspicion that an offence has been committed.
                </p>
                <div className="text-[11px] font-urdu text-emerald-800 dark:text-emerald-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                  اطلاع یا ذاتی علم و شبہ پر ادراک: کسی شہری کی اطلاع یا مجسٹریٹ کے اپنے عدالتی علم پر۔
                </div>
              </div>
            </div>
          </div>

          {/* KEY CONCEPTS CARDS */}
          <div className="bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Info className="w-4 h-4 text-emerald-600" />
              Core Legal Principles Governing Section 190 Cr.P.C.
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Gavel className="w-4 h-4 text-emerald-600" />
                  What "Cognizance" Really Means
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  "Cognizance" is not defined in CrPC, but authoritative Pakistani judicial precedents establish that it means <em>"the judicial application of mind by a Magistrate to the facts of a case to decide if proceedings should be initiated against accused."</em>
                </p>
              </div>

              <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-emerald-600" />
                  Independent Judicial Mind (Not Bound by IO)
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  The Magistrate acts judicially, not administratively. The Magistrate is <strong>NOT</strong> bound by the Investigating Officer's opinion in Column 2 (innocent) or Column 3/4 (guilty). The Magistrate independently assesses the facts.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: WORKFLOW (SECTION 173 -> SECTION 190 -> COURT) */}
      {activeTab === "workflow" && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <GitCommit className="w-5 h-5 text-emerald-600" />
                Complete Progression: Investigation → Police Report (173) → Cognizance (190) → Trial
              </h3>
              <p className="text-xs text-slate-500">
                Visualizing the exact legal chain connecting police investigation with judicial court cognizance under Pakistani law.
              </p>
            </div>

            {/* Visual Steps Flow */}
            <div className="space-y-3 pt-2">
              {[
                {
                  step: 1,
                  title: "FIR Registration (Sec 154 CrPC)",
                  titleUr: "ایف آئی آر کا اندراج",
                  desc: "Informant reports cognizable offence at police station. Set criminal procedure in motion.",
                  ref: "Sec 154 CrPC"
                },
                {
                  step: 2,
                  title: "Police Investigation & Collection of Evidence",
                  titleUr: "پولیس تفتیش و جمع آوریِ شواہد",
                  desc: "IO visits spot, records Sec 161 statements, prepares site plan, collects forensics & medical reports.",
                  ref: "Sec 156, 161, 103 CrPC"
                },
                {
                  step: 3,
                  title: "Case Diary Record (Zimnis)",
                  titleUr: "کیس ڈائری (ضمنیجات)",
                  desc: "IO logs day-to-day progress into Zimni diaries under Sec 172 CrPC.",
                  ref: "Sec 172 CrPC"
                },
                {
                  step: 4,
                  title: "Submission of Section 173 Police Report (Challan)",
                  titleUr: "دفعہ 173 پولیس رپورٹ / چالان کا جمع ہونا",
                  desc: "IO completes investigation (within 14 days) and forwards Police Report through Public Prosecutor to competent Magistrate.",
                  ref: "Sec 173 CrPC"
                },
                {
                  step: 5,
                  title: "Judicial Scrutiny by Magistrate & Section 190 Cognizance",
                  titleUr: "مجسٹریٹ کی عدالتی جانچ اور دفعہ 190 ادراک",
                  desc: "Magistrate applies judicial mind to the Police Report. If satisfied prima facie case exists, Magistrate takes formal Cognizance under Sec 190(1)(b).",
                  ref: "Sec 190 CrPC",
                  highlight: true
                },
                {
                  step: 6,
                  title: "Further Judicial Proceedings (Summons / Warrants or Committal)",
                  titleUr: "مزید عدالتی کارروائی (سمن/وارنٹ یا سیشن میں منتقلی)",
                  desc: "Court issues process (Summons/Warrants) under Sec 204 CrPC to secure accused presence. If offence is Session-triable, file is committed to Sessions Court.",
                  ref: "Sec 204 / 190(3) CrPC"
                }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                    item.highlight
                      ? "bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-500 shadow-sm"
                      : "bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        item.highlight
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200"
                      }`}
                    >
                      {item.step}
                    </div>
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </h4>
                        <span className="text-[10px] font-urdu text-emerald-800 dark:text-emerald-300">
                          ({item.titleUr})
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <span className="text-[11px] font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded shrink-0">
                    {item.ref}
                  </span>
                </div>
              ))}
            </div>

            <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/40 rounded-xl text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
              <strong>CRITICAL LEGAL RULE:</strong> The submission of a Section 173 police report does <strong>NOT</strong> mean that the Magistrate is legally compelled to blindly accept the IO's opinion. The IO's report is merely an executive recommendation; the Magistrate holds full judicial authority under Section 190 to agree, disagree, order further investigation, or take cognizance independently.
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: POSITIVE VS NEGATIVE POLICE REPORT */}
      {activeTab === "positive-negative" && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600" />
                Positive vs. Negative Police Reports (Challan vs. Cancellation)
              </h3>
              <p className="text-xs text-slate-500">
                Understanding how Magistrates handle positive challans and negative cancellation/untraced reports submitted under Section 173 CrPC.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* POSITIVE REPORT */}
              <div className="p-5 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/40 rounded-xl space-y-3">
                <div className="flex items-center justify-between border-b border-emerald-200 dark:border-emerald-800/40 pb-2">
                  <h4 className="text-xs font-bold text-emerald-900 dark:text-emerald-200 uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Positive Police Report (Challan)
                  </h4>
                  <span className="text-[10px] bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-100 font-bold px-2 py-0.5 rounded">
                    Column No. 3 & 4
                  </span>
                </div>

                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong>When IO finds sufficient evidence:</strong> The police place accused persons in Column No. 3 (On Bail) or Column No. 4 (In Jail / Arrested) and recommend trial.
                </p>

                <div className="space-y-1 text-xs">
                  <span className="font-bold text-slate-900 dark:text-white block">Magistrate's Action:</span>
                  <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-1">
                    <li>Takes formal cognizance under Section 190(1)(b) CrPC.</li>
                    <li>Issues summons or warrants under Section 204 CrPC.</li>
                    <li>Schedules supply of copies under Section 241-A / 265-C CrPC.</li>
                  </ul>
                </div>
              </div>

              {/* NEGATIVE REPORT */}
              <div className="p-5 bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40 rounded-xl space-y-3">
                <div className="flex items-center justify-between border-b border-rose-200 dark:border-rose-800/40 pb-2">
                  <h4 className="text-xs font-bold text-rose-900 dark:text-rose-200 uppercase tracking-wider flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 text-rose-600" />
                    Negative Report / Cancellation (اخراج)
                  </h4>
                  <span className="text-[10px] bg-rose-200 dark:bg-rose-900 text-rose-900 dark:text-rose-100 font-bold px-2 py-0.5 rounded">
                    Column No. 2 (Innocent)
                  </span>
                </div>

                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong>When IO recommends cancellation:</strong> The police report states that no offence was committed, or accused is found innocent (placed in Column 2), or case is untraced.
                </p>

                <div className="space-y-1 text-xs">
                  <span className="font-bold text-slate-900 dark:text-white block">Magistrate's 3 Judicial Options:</span>
                  <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-1">
                    <li><strong>Option A:</strong> Agree with IO and accept cancellation / agree to discharge accused.</li>
                    <li><strong>Option B:</strong> Disagree with IO, reject cancellation report, and take cognizance under Sec 190(1)(b) directly against accused.</li>
                    <li><strong>Option C:</strong> Order further investigation under Sec 156(3) CrPC if investigation was defective.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* NO ABSOLUTE RULE BOX */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl space-y-2 text-xs">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                No Automatic Acceptance/Rejection Rule:
              </span>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Under Pakistani jurisprudence (Supreme Court of Pakistan), there is <strong>no absolute rule</strong> that every cancellation report must automatically be accepted or rejected. The Magistrate must issue notice to the complainant, hear objections, examine the material gathered in Zimnis, and pass a reasoned judicial order.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: 3 REALISTIC POLICE EXAMPLES */}
      {activeTab === "examples" && (
        <div className="space-y-6">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              Realistic Practical Police Examples under Pakistani Legal System
            </h3>
            <p className="text-xs text-slate-500">
              Examining three standard practical scenarios illustrating Section 190 CrPC execution in trial courts.
            </p>
          </div>

          <div className="space-y-4">
            {/* Example 1 */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span className="px-2.5 py-0.5 bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 text-xs font-bold rounded">
                  Practical Scenario 1
                </span>
                <span className="text-xs font-mono text-slate-500">PPC 392 Robbery Case</span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Standard Investigation Completed → Section 173 Final Challan → Cognizance Taken
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong>Situation:</strong> Police complete investigation in a highway robbery FIR (PPC 392). The IO recovers stolen cash and weapon of offence in presence of witnesses under Section 103 CrPC. Police place 2 accused in Column No. 4 (In Jail) and submit the final Section 173 Challan file to the Magistrate.
              </p>
              <div className="p-3 bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/40 rounded-xl text-xs text-emerald-950 dark:text-emerald-200">
                <strong>Section 190 Action:</strong> The Judicial Magistrate scrutinizes the Challan file, Zimnis, and recovery memos. Finding a prima facie case, the Magistrate takes formal cognizance under Section 190(1)(b) CrPC and directs production of jailed accused for supply of copies.
              </div>
            </div>

            {/* Example 2 */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span className="px-2.5 py-0.5 bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200 text-xs font-bold rounded">
                  Practical Scenario 2
                </span>
                <span className="text-xs font-mono text-slate-500">PPC 420/468 Cheating FIR</span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                IO Recommends Cancellation (Column 2) → Magistrate Disagrees & Takes Cognizance
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong>Situation:</strong> In a fake property deed FIR (PPC 420/468), the IO colludes with accused and submits a Cancellation Report (اخراج رپورٹ) declaring the accused innocent in Column No. 2.
              </p>
              <div className="p-3 bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/40 rounded-xl text-xs text-amber-950 dark:text-amber-200">
                <strong>Section 190 Action:</strong> The Magistrate issues notice to the complainant. The complainant presents bank payment receipts and forensic handwriting reports. The Magistrate judicially disagrees with the IO's opinion, rejects the cancellation report, and takes direct cognizance under Section 190(1)(b) CrPC, summoning the accused to face trial.
              </div>
            </div>

            {/* Example 3 */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span className="px-2.5 py-0.5 bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-200 text-xs font-bold rounded">
                  Practical Scenario 3
                </span>
                <span className="text-xs font-mono text-slate-500">PPC 302 Murder Case</span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Offence Exclusively Triable by Court of Session → Cognizance & Committal Route
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong>Situation:</strong> Investigation completed in a murder FIR (PPC 302). Under Schedule II CrPC, PPC 302 is exclusively triable by the Court of Session. The IO submits the Section 173 report before the Area Magistrate.
              </p>
              <div className="p-3 bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800/40 rounded-xl text-xs text-blue-950 dark:text-blue-200">
                <strong>Section 190 Action:</strong> The Magistrate takes formal administrative cognizance on the police report under Section 190 CrPC, completes initial formal requirements, and immediately sends/commits the case file to the learned Sessions Judge for formal trial under Chapter XXII-A CrPC.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: PRACTICAL POLICE CHECKLIST */}
      {activeTab === "checklist" && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-wider">
                  <ListChecks className="w-4 h-4" />
                  Practical Operational Tool
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Section 190 Readiness Checklist
                </h3>
                <p className="text-xs text-slate-500">
                  Operational verification checklist for Investigating Officers (IOs), Prosecutors, and Judicial Officers prior to Section 190 submission.
                </p>
              </div>

              {/* Progress counter */}
              <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-right shrink-0">
                <span className="text-xs text-slate-500 block">Checklist Readiness:</span>
                <span className="text-lg font-extrabold text-emerald-600">{progressPercent}%</span>
                <span className="text-[10px] text-slate-400 block">({completedCount} of {totalCount} verified)</span>
              </div>
            </div>

            <div className="p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/40 rounded-xl text-xs text-amber-900 dark:text-amber-200 font-medium">
              ⚠️ <strong>IMPORTANT NOTICE:</strong> This is an operational police & judicial readiness checklist created for practical investigation verification and legal literacy. It is <strong>NOT</strong> a statutory section of text.
            </div>

            {/* Checklist Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {[
                { id: "firVerified", label: "FIR details verified (Number, Date, Police Station, Complainant)" },
                { id: "sectionsChecked", label: "Correct sections of law (PPC / Special Laws) verified" },
                { id: "accusedStatus", label: "Status of all accused clearly specified in Column 2, 3, or 4" },
                { id: "bailStatus", label: "Arrest/bail status orders attached for every accused person" },
                { id: "witnessList", label: "List of Prosecution Witnesses (PWs) with Sec 161 statements attached" },
                { id: "docsAttached", label: "Documentary evidence (site map, recovery memos, fard) attached" },
                { id: "medicalAttached", label: "Medical report / MLC / Post-Mortem report attached" },
                { id: "pfsaAttached", label: "Forensic / PFSA / Fingerprint expert report attached" },
                { id: "expertReports", label: "Ballistics / Chemical Examiner report attached" },
                { id: "seizureMemo", label: "Recovery/seizure material memos signed by witnesses under Sec 103" },
                { id: "casePropertyMalkhana", label: "Case property registered in Register No. 19 (Malkhana)" },
                { id: "absconderStatus", label: "Absconding accused status & proclamation (Sec 87/88) attached" },
                { id: "remainingInvestigation", label: "Remaining investigation status specified where applicable" },
                { id: "sec173ColumnsDone", label: "Section 173 statutory column requirements completed" },
                { id: "prosecutorForwarded", label: "Proper forwarding & scrutiny by District Public Prosecutor" },
                { id: "courtIdentified", label: "Competent Court identified (Magistrate 1st Class / Sessions)" }
              ].map((item) => {
                const checked = !!checklistItems[item.id];
                return (
                  <button
                    key={item.id}
                    onClick={() => toggleCheck(item.id)}
                    className={`p-3 rounded-xl border text-left transition flex items-start gap-3 ${
                      checked
                        ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800"
                        : "bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded border mt-0.5 flex items-center justify-center shrink-0 transition ${
                        checked
                          ? "bg-emerald-600 border-emerald-600 text-white"
                          : "border-slate-400 bg-white dark:bg-slate-900"
                      }`}
                    >
                      {checked && <CheckSquare className="w-3.5 h-3.5" />}
                    </div>
                    <span
                      className={`text-xs ${
                        checked
                          ? "font-bold text-slate-900 dark:text-white"
                          : "text-slate-600 dark:text-slate-400"
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: COMPARISON TABLES */}
      {activeTab === "comparison" && (
        <div className="space-y-6">
          {/* Table 1: Section 173 vs Section 190 */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Scale className="w-5 h-5 text-emerald-600" />
              Comparison Table: Section 173 Cr.P.C. vs. Section 190 Cr.P.C.
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold border-b border-slate-200 dark:border-slate-700">
                    <th className="p-3 border-r border-slate-200 dark:border-slate-700">Feature</th>
                    <th className="p-3 border-r border-slate-200 dark:border-slate-700 bg-teal-50/50 dark:bg-teal-950/30 text-teal-950 dark:text-teal-200">
                      Section 173 Cr.P.C. (Police Report)
                    </th>
                    <th className="p-3 bg-emerald-50/50 dark:bg-emerald-950/30 text-emerald-950 dark:text-emerald-200">
                      Section 190 Cr.P.C. (Cognizance)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  <tr>
                    <td className="p-3 font-bold bg-slate-50 dark:bg-slate-850 border-r border-slate-200 dark:border-slate-800">Primary Authority</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800">Police Officer / Investigating Officer (IO)</td>
                    <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">Judicial Magistrate First Class</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold bg-slate-50 dark:bg-slate-850 border-r border-slate-200 dark:border-slate-800">Nature of Function</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800">Executive Investigation & Fact-Finding</td>
                    <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">Judicial Application of Mind</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold bg-slate-50 dark:bg-slate-850 border-r border-slate-200 dark:border-slate-800">Document / Output</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800">Challan / Police Inspection Report</td>
                    <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">Judicial Cognizance Order / Process Issuance</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold bg-slate-50 dark:bg-slate-850 border-r border-slate-200 dark:border-slate-800">Binding Status</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800">Police opinion is NOT binding on Court</td>
                    <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">Judicial order initiates trial or committal</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 2: 5-Stage Criminal Justice Progression */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <GitCommit className="w-5 h-5 text-emerald-600" />
              The 5 Stages of Criminal Justice Progression
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold border-b border-slate-200 dark:border-slate-700">
                    <th className="p-3 border-r border-slate-200 dark:border-slate-700">Stage</th>
                    <th className="p-3 border-r border-slate-200 dark:border-slate-700">Legal Section</th>
                    <th className="p-3 border-r border-slate-200 dark:border-slate-700">Authority</th>
                    <th className="p-3">Core Action / Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  <tr>
                    <td className="p-3 font-bold text-slate-900 dark:text-white">1. Investigation</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800 font-mono">Sec 156 / 161 CrPC</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800">Police IO</td>
                    <td className="p-3">Collection of evidence, statements, and recoveries.</td>
                  </tr>
                  <tr className="bg-emerald-50/50 dark:bg-emerald-950/20 font-bold">
                    <td className="p-3 text-emerald-900 dark:text-emerald-300">2. Cognizance</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800 font-mono text-emerald-800 dark:text-emerald-300">Sec 190 CrPC</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800 text-emerald-800 dark:text-emerald-300">Judicial Magistrate</td>
                    <td className="p-3 text-emerald-900 dark:text-emerald-200">Judicial mind applied to initiate formal court proceedings.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-slate-900 dark:text-white">3. Charge Framing</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800 font-mono">Sec 242 / 265-D CrPC</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800">Trial Judge</td>
                    <td className="p-3">Specific statutory charges read out to accused in open court.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-slate-900 dark:text-white">4. Trial / Evidence</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800 font-mono">Sec 244 / 265-F CrPC</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800">Trial Court</td>
                    <td className="p-3">Examination of Prosecution Witnesses (PWs) and Defense evidence.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-slate-900 dark:text-white">5. Judgment</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800 font-mono">Sec 245 / 265-H CrPC</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800">Trial Court Judge</td>
                    <td className="p-3">Final verdict of Acquittal (Bari) or Conviction (Saza).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: COMMON MISCONCEPTIONS */}
      {activeTab === "misconceptions" && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-emerald-600" />
                Common Legal Misconceptions vs. True Legal Reality
              </h3>
              <p className="text-xs text-slate-500">
                Correcting common public and legal misunderstandings regarding Section 190 CrPC under Pakistani law.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {[
                {
                  fake: "❌ Misconception 1: Section 173 Police Challan means automatic conviction.",
                  fact: "✔️ Correct Reality: Challan is merely the police officer's opinion. The court is not bound by it, and innocence or guilt is determined solely during the judicial trial."
                },
                {
                  fake: "❌ Misconception 2: Taking Cognizance means charge has been framed against accused.",
                  fact: "✔️ Correct Reality: Cognizance is merely taking notice of the offence to start court proceedings. Charge framing occurs much later under Section 242 or 265-D CrPC."
                },
                {
                  fake: "❌ Misconception 3: Magistrate must blindly accept the IO's opinion in Column 2 or Column 4.",
                  fact: "✔️ Correct Reality: The Magistrate acts as an independent judicial authority and can reject a cancellation report or agree to discharge an accused based on independent judicial assessment."
                },
                {
                  fake: "❌ Misconception 4: Investigation and Cognizance are the exact same thing.",
                  fact: "✔️ Correct Reality: Investigation is an executive police function (collecting evidence); Cognizance is a judicial court function (applying judicial mind to facts)."
                },
                {
                  fake: "❌ Misconception 5: Taking Cognizance means the accused has been found guilty by the court.",
                  fact: "✔️ Correct Reality: Taking cognizance simply means the court has decided to hear the case. The accused remains 100% innocent until proven guilty beyond reasonable doubt."
                }
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                  <div className="font-bold text-rose-700 dark:text-rose-400">{item.fake}</div>
                  <div className="text-emerald-800 dark:text-emerald-300 font-medium pl-4 border-l-2 border-emerald-500">
                    {item.fact}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* AI ASSISTANT INTEGRATION PANEL */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white rounded-2xl p-6 shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs font-bold text-emerald-300 uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              Ask PakGuide AI Assistant
            </div>
            <h4 className="text-base font-bold text-white">
              Need Instant Answers on Section 190 Cr.P.C.?
            </h4>
            <p className="text-xs text-emerald-100/90 max-w-2xl">
              Ask PakGuide AI for custom legal queries regarding Magistrate cognizance, 173 challan submission, or Court of Session committal under Pakistani law.
            </p>
          </div>

          <button
            onClick={() => onAskAi?.("Explain Section 190 CrPC in Pakistan in simple terms and what happens after Section 173 police report is submitted to Magistrate.")}
            className="px-5 py-2.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-extrabold rounded-xl shadow-md transition flex items-center gap-2 shrink-0"
          >
            <Bot className="w-4 h-4" />
            <span>Ask AI Assistant</span>
          </button>
        </div>

        {/* Suggested AI Question Chips */}
        <div className="pt-3 border-t border-emerald-700/60 space-y-2">
          <span className="text-[11px] font-bold text-emerald-200 uppercase tracking-wider block">
            Suggested Context-Aware Questions:
          </span>
          <div className="flex flex-wrap gap-2">
            {[
              "What is Section 190 CrPC in Pakistan?",
              "173 ke baad kya hota hai?",
              "Police report par cognizance kis section mein hota hai?",
              "Magistrate cognizance kya hota hai?",
              "190 aur 173 CrPC mein kya farq hai?",
              "Can a Magistrate blindly accept the IO opinion?"
            ].map((q, idx) => (
              <button
                key={idx}
                onClick={() => onAskAi?.(q)}
                className="text-xs bg-emerald-900/90 hover:bg-emerald-700 text-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-600/50 transition flex items-center gap-1.5 text-left"
              >
                <Sparkles className="w-3 h-3 text-emerald-300 shrink-0" />
                <span>{q}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section190Module;
