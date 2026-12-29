import React, { useState } from "react";
import {
  Gavel,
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
  CheckCircle2,
  XCircle,
  ListChecks,
  Info,
  ShieldAlert,
  ShieldCheck,
  Building2,
  Users,
  Search,
  FileCheck2,
  Bookmark
} from "lucide-react";

interface FramingOfChargeModuleProps {
  language?: "en" | "ur" | "roman";
  onNavigateToLaw?: (statuteId: string) => void;
  onNavigateToIOGuide?: (guideId: string) => void;
  onAskAi?: (query: string) => void;
}

export const FramingOfChargeModule: React.FC<FramingOfChargeModuleProps> = ({
  language = "en",
  onNavigateToLaw,
  onNavigateToIOGuide,
  onAskAi
}) => {
  const [activeTab, setActiveTab] = useState<
    "overview" | "form-content" | "joinder-alteration" | "plea-comparison" | "police-role" | "examples" | "misconceptions"
  >("overview");
  
  const [langMode, setLangMode] = useState<"en" | "ur" | "roman">(
    language === "ur" ? "ur" : language === "roman" ? "roman" : "en"
  );

  // Pre-charge Verification Checklist State
  const [checklistItems, setChecklistItems] = useState<Record<string, boolean>>({
    accusedParticulars: true,
    offenceSectionsVerified: true,
    completeInvestigation: true,
    witness161Statements: true,
    documentaryEvidence: true,
    medicalEvidence: true,
    pfsaForensicReport: false,
    recoverySeizureMemos: true,
    expertReports: false,
    sec173ChallanSubmitted: true,
    casePropertyMalkhana: true,
    mandatoryCopiesSupplied: true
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
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-indigo-800/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-purple-500/20 text-purple-300 border border-purple-500/30 font-mono text-xs font-bold rounded-full uppercase tracking-wider flex items-center gap-1.5">
                <Gavel className="w-3.5 h-3.5 text-purple-400" />
                Code of Criminal Procedure 1898 (Pakistan)
              </span>
              <span className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold rounded-full">
                Chapter XIX & Sec 242 / 265-D Cr.P.C.
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
              {langMode === "ur"
                ? "فردِ جرم / الزام عائد کرنا (Charge / Framing of Charge)"
                : langMode === "roman"
                ? "Charge / Framing of Charge (Fard-e-Jurm Aaid Karna)"
                : "Charge / Framing of Charge in Pakistani Criminal Law"}
            </h1>

            <p className="text-sm text-indigo-100/90 leading-relaxed">
              {langMode === "ur"
                ? "عدالتی ٹرائل کا بنیادی ستون: ملزم کو اس پر عائد مخصوص جرم، دفعہ اور تفصیلات کا تحریری نوٹس دینا اور صحتِ جرم کا بیان ریکارڈ کرنا۔"
                : langMode === "roman"
                ? "Court dwara accused ko specific offence, section aur particulars ki written notice dena aur plea (guilty / claim trial) record karna."
                : "The judicial foundation of criminal trial in Pakistan. Written notice to the accused detailing specific penal sections, time, place, and recorded plea under Article 10A Constitution & CrPC 1898."}
            </p>

            {/* Keyword tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                "Charge Framing",
                "Fard-e-Jurm",
                "Sec 221 CrPC",
                "Sec 242 CrPC",
                "Sec 265-D CrPC",
                "Plea of Accused",
                "Joinder of Charges"
              ].map((kw, i) => (
                <span key={i} className="text-[10px] bg-slate-800/80 text-purple-200 border border-purple-700/40 px-2 py-0.5 rounded">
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
                  ? "bg-purple-500 text-white shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLangMode("ur")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                langMode === "ur"
                  ? "bg-purple-500 text-white shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              اردو
            </button>
            <button
              onClick={() => setLangMode("roman")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                langMode === "roman"
                  ? "bg-purple-500 text-white shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Roman Urdu
            </button>
          </div>
        </div>
      </div>

      {/* CRIMINAL TRIAL PROGRESSION BAR */}
      <div className="bg-slate-900 text-white p-4 rounded-2xl border border-slate-800 shadow-md">
        <div className="text-[11px] font-bold text-purple-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <GitCommit className="w-4 h-4 text-purple-400" />
          Criminal Trial Progression (Pakistan Cr.P.C. 1898)
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-slate-300">
          <span className="px-2 py-0.5 bg-slate-800 rounded">1. FIR</span>
          <ArrowRight className="w-3 h-3 text-slate-600" />
          <span className="px-2 py-0.5 bg-slate-800 rounded">2. Investigation</span>
          <ArrowRight className="w-3 h-3 text-slate-600" />
          <span className="px-2 py-0.5 bg-slate-800 rounded">3. Sec 173 Police Report</span>
          <ArrowRight className="w-3 h-3 text-slate-600" />
          <span className="px-2 py-0.5 bg-slate-800 rounded">4. Sec 190 Cognizance</span>
          <ArrowRight className="w-3 h-3 text-slate-600" />
          <span className="px-2 py-0.5 bg-purple-600 text-white font-extrabold rounded shadow ring-2 ring-purple-400">
            5. Charge / Framing
          </span>
          <ArrowRight className="w-3 h-3 text-purple-400" />
          <span className="px-2 py-0.5 bg-slate-800 rounded">6. Plea of Accused</span>
          <ArrowRight className="w-3 h-3 text-slate-600" />
          <span className="px-2 py-0.5 bg-slate-800 rounded">7. Prosecution Evidence</span>
          <ArrowRight className="w-3 h-3 text-slate-600" />
          <span className="px-2 py-0.5 bg-slate-800 rounded">8. Defence</span>
          <ArrowRight className="w-3 h-3 text-slate-600" />
          <span className="px-2 py-0.5 bg-slate-800 rounded">9. Judgment</span>
        </div>
      </div>

      {/* MODULE NAVIGATION TABS */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 overflow-x-auto pb-2 scrollbar-none">
        {[
          { id: "overview", label: "What is Charge & Provisions", icon: BookOpen },
          { id: "form-content", label: "Form & Mandatory Contents", icon: FileCheck2 },
          { id: "joinder-alteration", label: "Joinder & Alteration of Charge", icon: GitCommit },
          { id: "plea-comparison", label: "Plea of Accused & Trial Modes", icon: Scale },
          { id: "police-role", label: "Police Pre-Charge Checklist", icon: ListChecks },
          { id: "examples", label: "4 Realistic Practical Examples", icon: ShieldCheck },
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
                  ? "bg-purple-600 text-white shadow-md shadow-purple-600/20"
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
          {/* Conceptual Definition Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-purple-700 dark:text-purple-400 font-bold text-xs uppercase tracking-wider">
                <Gavel className="w-4 h-4" />
                What is a Judicial Charge?
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                A <strong>Charge (فردِ جرم)</strong> is a formal written notice framed by the trial court giving the accused precise information of the offence they are alleged to have committed, including the law section, date, time, place, and particulars. It satisfies Article 10A of the Constitution of Pakistan (Right to Fair Trial).
              </p>
              <div className="text-[11px] font-urdu text-purple-900 dark:text-purple-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                فردِ جرم عدالت کا تحریری نوٹس ہے جس میں ملزم کو اس پر عائد الزام اور دفعہ کی واضح اطلاع دی جاتی ہے۔
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-xs uppercase tracking-wider">
                <XCircle className="w-4 h-4" />
                What a Charge IS NOT ❌
              </div>
              <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-1.5 list-disc list-inside">
                <li><strong className="text-rose-600">NOT Conviction:</strong> Framing of charge does not mean the accused is guilty.</li>
                <li><strong className="text-rose-600">NOT Final Judgment:</strong> It merely opens the trial for evidence.</li>
                <li><strong className="text-rose-600">NOT Proof of Guilt:</strong> Prosecution must still prove guilt beyond doubt.</li>
                <li><strong className="text-rose-600">NOT Prosecution Evidence:</strong> Evidence comes after charge.</li>
              </ul>
            </div>
          </div>

          {/* Distinction Table: Cognizance vs Charge vs Evidence vs Judgment */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Scale className="w-5 h-5 text-purple-600" />
              Legal Distinction: Cognizance vs. Charge vs. Evidence vs. Judgment
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold border-b border-slate-200 dark:border-slate-700">
                    <th className="p-3 border-r border-slate-200 dark:border-slate-700">Stage</th>
                    <th className="p-3 border-r border-slate-200 dark:border-slate-700">Cr.P.C. Section</th>
                    <th className="p-3 border-r border-slate-200 dark:border-slate-700">Authority</th>
                    <th className="p-3">Core Legal Function</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  <tr>
                    <td className="p-3 font-bold text-slate-900 dark:text-white">1. Cognizance</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800 font-mono">Sec 190 CrPC</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800">Magistrate First Class</td>
                    <td className="p-3">Taking formal judicial notice of facts to initiate court process.</td>
                  </tr>
                  <tr className="bg-purple-50/60 dark:bg-purple-950/30 font-bold">
                    <td className="p-3 text-purple-900 dark:text-purple-200">2. Charge Framing</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800 font-mono text-purple-900 dark:text-purple-200">Sec 221 / 242 / 265-D CrPC</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800 text-purple-900 dark:text-purple-200">Trial Court Judge</td>
                    <td className="p-3 text-purple-950 dark:text-purple-100">Reading specific penal sections and particulars to accused & recording plea.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-slate-900 dark:text-white">3. Prosecution Evidence</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800 font-mono">Sec 244 / 265-F CrPC</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800">Trial Court</td>
                    <td className="p-3">Examining witnesses under oath & cross-examination by defense counsel.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-slate-900 dark:text-white">4. Final Judgment</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800 font-mono">Sec 245 / 265-H CrPC</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800">Trial Judge</td>
                    <td className="p-3">Final verdict of Acquittal (Bari) or Conviction (Saza).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Statutory Provisions Overview */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-purple-600" />
              Pakistani Cr.P.C. 1898 Statutory Framework for Charge
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                <span className="font-bold text-purple-700 dark:text-purple-400 block">Chapter XIX Cr.P.C. (Sec 221-240)</span>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  General rules governing form of charge, particulars, joinder of charges, separate charges, and court's power to alter charges.
                </p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                <span className="font-bold text-purple-700 dark:text-purple-400 block">Magistrate Trial (Sec 241-A, 242, 243)</span>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Mandatory supply of copies 7 days prior (241-A), formal charge reading (242), and guilty plea conviction (243).
                </p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                <span className="font-bold text-purple-700 dark:text-purple-400 block">Sessions Trial (Sec 265-C, 265-D, 265-E)</span>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Supply of statements 7 days prior (265-C), framing of charge by Sessions Court (265-D), and plea recording (265-E).
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: FORM AND MANDATORY CONTENTS OF CHARGE */}
      {activeTab === "form-content" && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FileCheck2 className="w-5 h-5 text-purple-600" />
                Form & Mandatory Statutory Contents of Charge (Sections 221-223 Cr.P.C.)
              </h3>
              <p className="text-xs text-slate-500">
                Every charge framed by a Pakistani criminal trial court must contain these legally required particulars:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {[
                {
                  section: "Sec 221(1) & (4)",
                  title: "Specific Offence & Penal Section",
                  titleUr: "مخصوص جرم اور قانونی دفعہ",
                  desc: "Must explicitly state the offence and exact section of PPC or Special Law (e.g. Section 302 PPC, Section 379 PPC)."
                },
                {
                  section: "Sec 222(1)",
                  title: "Particulars as to Time and Place",
                  titleUr: "وقت اور جگہ کی تفصیلات",
                  desc: "Must specify the alleged time and place of the offence so the accused can establish an alibi if available."
                },
                {
                  section: "Sec 222(1)",
                  title: "Person Against Whom Offence Committed",
                  titleUr: "متاثرہ شخص کا نام",
                  desc: "Must name the victim/complainant or property against which the offence was committed."
                },
                {
                  section: "Sec 223",
                  title: "Manner of Committing Offence",
                  titleUr: "جرم کا طریقہ کار",
                  desc: "When nature of case requires, charge must state the specific manner in which offence was committed to give accused sufficient notice."
                }
              ].map((item, idx) => (
                <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 dark:text-white">{item.title}</span>
                    <span className="text-[10px] font-mono bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200 px-2 py-0.5 rounded font-bold">
                      {item.section}
                    </span>
                  </div>
                  <span className="text-[11px] font-urdu text-purple-800 dark:text-purple-300 block">
                    ({item.titleUr})
                  </span>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Legal Text Extract */}
            <div className="p-4 bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800/40 rounded-xl space-y-2">
              <span className="text-xs font-bold text-purple-900 dark:text-purple-300 uppercase tracking-wider block">
                Statutory Mandate — Section 221(5) Cr.P.C.:
              </span>
              <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed italic">
                "The fact that the charge is made is equivalent to a statement that every legal condition required by law to constitute the offence charged was fulfilled in the particular case."
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: JOINDER OF CHARGES & ALTERATION */}
      {activeTab === "joinder-alteration" && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <GitCommit className="w-5 h-5 text-purple-600" />
                Separate Charges vs. Joinder of Charges (Sec 233-239 Cr.P.C.)
              </h3>
              <p className="text-xs text-slate-500">
                Understanding when multiple offences can be tried together and when separate charges are required.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* General Rule */}
              <div className="p-5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl space-y-3">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 dark:border-slate-700 pb-2">
                  <ShieldAlert className="w-4 h-4 text-amber-600" />
                  General Rule: Separate Charges (Sec 233 CrPC)
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  For every distinct offence of which any person is accused, there shall be a <strong>separate charge</strong>, and every such charge shall be tried separately, except in the cases mentioned in Sections 234, 235, 236 and 239.
                </p>
                <span className="text-[11px] font-urdu text-purple-800 dark:text-purple-300 block">
                  عمومی اصول: ہر الگ جرم کی الگ فردِ جرم اور الگ ٹرائل ہوگا۔
                </span>
              </div>

              {/* Statutory Exceptions */}
              <div className="p-5 bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800/40 rounded-xl space-y-3">
                <h4 className="text-xs font-bold text-purple-900 dark:text-purple-200 uppercase tracking-wider flex items-center gap-1.5 border-b border-purple-200 dark:border-purple-800/40 pb-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-600" />
                  Statutory Exceptions for Joint Trial
                </h4>
                <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-1.5 list-disc list-inside">
                  <li><strong>Sec 234 CrPC:</strong> Up to 3 offences of same kind committed within 12 months may be charged together.</li>
                  <li><strong>Sec 235 CrPC:</strong> Multiple offences committed in the <em>same transaction</em> (e.g., Robbery + Assault + Trespass).</li>
                  <li><strong>Sec 239 CrPC:</strong> Joinder of co-accused persons accused of same offence in same transaction.</li>
                </ul>
              </div>
            </div>

            {/* Alteration or Addition of Charge */}
            <div className="p-5 bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/40 rounded-xl space-y-3">
              <h4 className="text-xs font-bold text-amber-900 dark:text-amber-200 uppercase tracking-wider flex items-center gap-1.5">
                <Gavel className="w-4 h-4 text-amber-600" />
                Alteration or Addition of Charge (Section 227 Cr.P.C.)
              </h4>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                Any Court may <strong>alter or add to any charge at any time before judgment is pronounced</strong>. Every such alteration or addition shall be read and explained to the accused.
              </p>

              <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-amber-200 dark:border-amber-800/40 text-xs text-slate-600 dark:text-slate-400 space-y-1">
                <strong>Safeguard for Accused (Sec 231 CrPC):</strong> Whenever a charge is altered or added by the Court after the commencement of trial, the prosecutor and accused shall be allowed to <strong>recall or re-examine any witness</strong> who has been examined.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: PLEA OF ACCUSED & TRIAL MODES COMPARISON */}
      {activeTab === "plea-comparison" && (
        <div className="space-y-6">
          {/* Step-by-Step Plea Procedure */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Scale className="w-5 h-5 text-purple-600" />
              Plea of Accused Procedure (صحتِ جرم یا انکار)
            </h3>

            <div className="space-y-3">
              {[
                {
                  step: "Step 1: Reading Charge",
                  desc: "Trial Judge reads written charge out loud in open court in Urdu or language understood by accused."
                },
                {
                  step: "Step 2: Formal Questioning",
                  desc: "Judge asks accused: 'Do you plead guilty or claim trial?' ('کیا آپ صحتِ جرم کا اعتراف کرتے ہیں یا ٹرائل چاہتے ہیں؟')"
                },
                {
                  step: "Step 3: Plea of Guilty (Sec 243 / 265-E)",
                  desc: "If accused admits guilt, Court records exact words. Court MAY convict accused on confession, but in capital cases (302), courts usually proceed with trial."
                },
                {
                  step: "Step 4: Claim Trial / Plea of Not Guilty (Sec 244 / 265-F)",
                  desc: "If accused denies charge, Court records 'Not Guilty' plea and fixes date for Prosecution Evidence (PWs)."
                }
              ].map((item, idx) => (
                <div key={idx} className="p-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl flex items-start gap-3 text-xs">
                  <div className="w-6 h-6 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center text-xs shrink-0">
                    {idx + 1}
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">{item.step}</span>
                    <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Magistrate vs Sessions Trial Comparison Table */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-purple-600" />
              Comparison Table: Magistrate Trial vs. Sessions Trial
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold border-b border-slate-200 dark:border-slate-700">
                    <th className="p-3 border-r border-slate-200 dark:border-slate-700">Feature</th>
                    <th className="p-3 border-r border-slate-200 dark:border-slate-700 bg-teal-50/50 dark:bg-teal-950/30 text-teal-950 dark:text-teal-200">
                      Magistrate Trial (Chapter XX)
                    </th>
                    <th className="p-3 bg-purple-50/50 dark:bg-purple-950/30 text-purple-950 dark:text-purple-200">
                      Sessions Trial (Chapter XXII-A)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  <tr>
                    <td className="p-3 font-bold bg-slate-50 dark:bg-slate-850 border-r border-slate-200 dark:border-slate-800">Judicial Officer</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800">Judicial Magistrate First Class</td>
                    <td className="p-3 font-bold text-purple-700 dark:text-purple-400">Sessions Judge / Additional Sessions Judge</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold bg-slate-50 dark:bg-slate-850 border-r border-slate-200 dark:border-slate-800">Supply of Copies Provision</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800 font-mono">Sec 241-A CrPC (7 days free)</td>
                    <td className="p-3 font-mono text-purple-700 dark:text-purple-400 font-bold">Sec 265-C CrPC (7 days free)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold bg-slate-50 dark:bg-slate-850 border-r border-slate-200 dark:border-slate-800">Charge Framing Section</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800 font-mono">Sec 242 CrPC</td>
                    <td className="p-3 font-mono text-purple-700 dark:text-purple-400 font-bold">Sec 265-D CrPC</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold bg-slate-50 dark:bg-slate-850 border-r border-slate-200 dark:border-slate-800">Plea of Guilty Section</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800 font-mono">Sec 243 CrPC</td>
                    <td className="p-3 font-mono text-purple-700 dark:text-purple-400 font-bold">Sec 265-E CrPC</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold bg-slate-50 dark:bg-slate-850 border-r border-slate-200 dark:border-slate-800">Pre-Trial Acquittal Section</td>
                    <td className="p-3 border-r border-slate-200 dark:border-slate-800 font-mono">Sec 249-A CrPC</td>
                    <td className="p-3 font-mono text-purple-700 dark:text-purple-400 font-bold">Sec 265-K CrPC</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: PRACTICAL POLICE ROLE & CHECKLIST */}
      {activeTab === "police-role" && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-purple-600 font-bold text-xs uppercase tracking-wider">
                  <ListChecks className="w-4 h-4" />
                  Police & Prosecutor Role at Charge Stage
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Police Pre-Charge Verification Checklist
                </h3>
                <p className="text-xs text-slate-500">
                  What Investigating Officers (IOs) and Public Prosecutors must verify before submitting the file for judicial charge framing.
                </p>
              </div>

              {/* Progress counter */}
              <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-right shrink-0">
                <span className="text-xs text-slate-500 block">Checklist Readiness:</span>
                <span className="text-lg font-extrabold text-purple-600">{progressPercent}%</span>
                <span className="text-[10px] text-slate-400 block">({completedCount} of {totalCount} verified)</span>
              </div>
            </div>

            <div className="p-3.5 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/40 rounded-xl text-xs text-amber-900 dark:text-amber-200 font-medium leading-relaxed">
              <strong>CRITICAL NOTICE:</strong> The police do <strong>NOT</strong> frame the judicial charge. The trial Court frames the charge according to law based on judicial evaluation.
            </div>

            {/* Checklist Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {[
                { id: "accusedParticulars", label: "Correct accused particulars (Name, Parentage, Address, CNIC) verified" },
                { id: "offenceSectionsVerified", label: "Correct offence sections (PPC / Special Laws) verified in report" },
                { id: "completeInvestigation", label: "Investigation fully completed and site map attached" },
                { id: "witness161Statements", label: "Witness statements under Sec 161 CrPC recorded & signed by IO" },
                { id: "documentaryEvidence", label: "All documentary evidence (Deeds, Receipts, Letters) attached" },
                { id: "medicalEvidence", label: "Medical evidence / MLC / Post-Mortem report attached where applicable" },
                { id: "pfsaForensicReport", label: "Forensic / PFSA / Fingerprint report attached" },
                { id: "recoverySeizureMemos", label: "Recovery/seizure memos signed by witnesses under Sec 103 CrPC" },
                { id: "expertReports", label: "Ballistics / Chemical Examiner report attached" },
                { id: "sec173ChallanSubmitted", label: "Section 173 final report properly submitted through Prosecutor" },
                { id: "casePropertyMalkhana", label: "Case property registered in Register No. 19 (Malkhana)" },
                { id: "mandatoryCopiesSupplied", label: "Free copies prepared for supply under Sec 241-A / 265-C CrPC" }
              ].map((item) => {
                const checked = !!checklistItems[item.id];
                return (
                  <button
                    key={item.id}
                    onClick={() => toggleCheck(item.id)}
                    className={`p-3 rounded-xl border text-left transition flex items-start gap-3 ${
                      checked
                        ? "bg-purple-50/70 dark:bg-purple-950/30 border-purple-300 dark:border-purple-800"
                        : "bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded border mt-0.5 flex items-center justify-center shrink-0 transition ${
                        checked
                          ? "bg-purple-600 border-purple-600 text-white"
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

      {/* TAB 6: 4 REALISTIC PRACTICAL EXAMPLES */}
      {activeTab === "examples" && (
        <div className="space-y-6">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-purple-600" />
              4 Realistic Practical Examples under Pakistani Law
            </h3>
            <p className="text-xs text-slate-500">
              Examining four standard practical court scenarios illustrating charge framing in Pakistani criminal procedure.
            </p>
          </div>

          <div className="space-y-4">
            {/* Example 1 */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span className="px-2.5 py-0.5 bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200 text-xs font-bold rounded">
                  Example 1: Single Offence Case
                </span>
                <span className="text-xs font-mono text-slate-500">PPC 379 Theft Case</span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Simple Single Offence Charge Framing in Magistrate Court
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong>Situation:</strong> Accused caught stealing a motorcycle (PPC 379). Police submit Sec 173 report. Magistrate takes cognizance under Sec 190(1)(b) and supplies free copies under Sec 241-A CrPC.
              </p>
              <div className="p-3 bg-purple-50/60 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800/40 rounded-xl text-xs text-purple-950 dark:text-purple-200">
                <strong>Charge Procedure:</strong> After 7 days, Judicial Magistrate frames charge under Sec 242 CrPC stating exact date, place, and theft of vehicle. Accused pleads Not Guilty and claims trial. Court fixes date for Prosecution Evidence.
              </div>
            </div>

            {/* Example 2 */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span className="px-2.5 py-0.5 bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200 text-xs font-bold rounded">
                  Example 2: Multiple Offences (Same Transaction)
                </span>
                <span className="text-xs font-mono text-slate-500">PPC 392 + 337-F + Arms Ordinance</span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Joinder of Charges for Offences Committed in Same Transaction (Sec 235 CrPC)
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong>Situation:</strong> Accused committed armed robbery (PPC 392), injured victim during robbery (PPC 337-F), and possessed unlicensed pistol (Arms Ordinance).
              </p>
              <div className="p-3 bg-indigo-50/60 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800/40 rounded-xl text-xs text-indigo-950 dark:text-indigo-200">
                <strong>Charge Procedure:</strong> Because all three offences arose out of the <em>same transaction</em>, the Court applies Sec 235 CrPC and frames a joint charge containing heads for PPC 392, PPC 337-F, and Arms Ordinance in a single trial.
              </div>
            </div>

            {/* Example 3 */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span className="px-2.5 py-0.5 bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200 text-xs font-bold rounded">
                  Example 3: Evidence Differs from FIR Section
                </span>
                <span className="text-xs font-mono text-slate-500">FIR PPC 302 → Charge PPC 322/304</span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Court Judicial Determination Overriding Police FIR Section
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong>Situation:</strong> FIR registered under murder (PPC 302). Medical evidence and witness statements reveal accidental death due to rash driving without intent to murder (PPC 322/304).
              </p>
              <div className="p-3 bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/40 rounded-xl text-xs text-amber-950 dark:text-amber-200">
                <strong>Charge Procedure:</strong> The Sessions Judge independently evaluates the documents and rejects the IO's PPC 302 proposal. The Court frames charge under PPC 322/304 based on actual evidence, demonstrating that charge determination is judicial, not police-driven.
              </div>
            </div>

            {/* Example 4 */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span className="px-2.5 py-0.5 bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200 text-xs font-bold rounded">
                  Example 4: Alteration of Charge During Trial
                </span>
                <span className="text-xs font-mono text-slate-500">PPC 337-A → PPC 302 (Sec 227 CrPC)</span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Charge Alteration Following Subsequent Event During Trial
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong>Situation:</strong> Accused initially charged under PPC 337-A (hurt). During trial, the injured victim succumbs to injuries in hospital.
              </p>
              <div className="p-3 bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40 rounded-xl text-xs text-rose-950 dark:text-rose-200">
                <strong>Charge Procedure:</strong> The Court invokes Section 227 CrPC and alters the charge to PPC 302. Under Section 231 CrPC, the Court grants full opportunity to the defense to recall and re-examine medical witnesses.
              </div>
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
                <HelpCircle className="w-5 h-5 text-purple-600" />
                6 Common Misconceptions Regarding Charge Framing
              </h3>
              <p className="text-xs text-slate-500">
                Correcting common public and procedural errors regarding the charge stage in Pakistani criminal courts.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              {[
                {
                  myth: "1. FIR section automatically becomes the final charge.",
                  truth: "FALSE. The FIR section is merely an initial police entry. The trial Court independently determines the charge based on the complete Sec 173 report and evidence."
                },
                {
                  myth: "2. The Police Officer or IO frames the charge.",
                  truth: "FALSE. Police officers NEVER frame charges. Charge framing is an exclusive judicial function performed by the Magistrate or Sessions Judge in open court."
                },
                {
                  myth: "3. Framing of charge means the accused has been proven guilty.",
                  truth: "FALSE. Framing of charge is merely a formal written notice outlining the accusation. The prosecution must prove guilt beyond doubt through evidence."
                },
                {
                  myth: "4. Cognizance under Sec 190 and Charge Framing are the same thing.",
                  truth: "FALSE. Cognizance is taking judicial notice of facts to start court process; Charge Framing comes later after supply of free copies under Sec 241-A/265-C."
                },
                {
                  myth: "5. Charge can be framed without giving copies to the accused.",
                  truth: "FALSE. Mandatory supply of free copies at least 7 days prior under Sec 241-A / 265-C CrPC is a strict legal prerequisite."
                },
                {
                  myth: "6. Any number of unrelated offences can be joined in one charge.",
                  truth: "FALSE. Sec 233 CrPC mandates separate charges for distinct offences. Joint trials are restricted to statutory exceptions (Sec 234, 235, 239)."
                }
              ].map((item, idx) => (
                <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl space-y-1.5">
                  <span className="font-bold text-rose-600 dark:text-rose-400 block">{item.myth}</span>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    <strong className="text-emerald-600 dark:text-emerald-400">CORRECT LAW: </strong>
                    {item.truth}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
