import React, { useState } from "react";
import {
  BookOpen,
  Scale,
  Gavel,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  ShieldCheck,
  Sparkles,
  Layers,
  Activity,
  ListChecks,
  ShieldAlert,
  Briefcase,
  XCircle,
  Check,
  Award,
  ArrowUpRight,
  Clock,
  FileCheck,
  FileText,
  UserCheck
} from "lucide-react";

interface AppealRevisionModuleProps {
  language?: "en" | "ur" | "roman";
  onNavigateToLaw?: (lawId: string) => void;
  onAskAi?: (prompt: string) => void;
}

export const AppealRevisionModule: React.FC<AppealRevisionModuleProps> = ({
  language = "en",
  onNavigateToLaw,
  onAskAi
}) => {
  const [activeTab, setActiveTab] = useState<
    | "overview"
    | "conviction_appeal"
    | "acquittal_remedies"
    | "revision_module"
    | "comparison_matrix"
    | "appellate_powers"
    | "sentence_suspension"
    | "grounds_limitation"
    | "police_and_myths"
    | "examples_checklist"
  >("overview");

  // Checklist for filing Appeal/Revision
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    chk1: true,
    chk2: true,
    chk3: true,
    chk4: true,
    chk5: false,
    chk6: true,
    chk7: false,
    chk8: true,
    chk9: true,
    chk10: false,
    chk11: true,
    chk12: false
  });

  const toggleChecklistItem = (key: string) => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const [activeExampleIndex, setActiveExampleIndex] = useState<number>(0);

  // Quick AI Prompts
  const quickAiPrompts = [
    "What is the difference between Appeal and Revision under Pakistani CrPC?",
    "Which Court has jurisdiction for Appeal against conviction under Sec 410 CrPC?",
    "How can an Acquittal be challenged under Section 417 CrPC in Pakistan?",
    "What is Section 426 CrPC regarding suspension of sentence and post-conviction bail?",
    "What is the limitation period for filing criminal appeal in High Court vs Sessions Court?",
    "Can a Revision Petition directly convert an acquittal into a conviction under Sec 439 CrPC?"
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden my-4">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 text-white p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-md flex items-center gap-1 shadow-sm">
                <ArrowUpRight className="w-3.5 h-3.5" /> Stage 20 & 21 Post-Judgment Remedies
              </span>
              <span className="px-3 py-1 bg-blue-800/80 text-blue-100 font-semibold text-xs rounded-md border border-blue-600/40">
                Sec 404, 408, 410, 417, 423, 426, 435 & 439 Cr.P.C.
              </span>
              <span className="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-300 font-medium text-xs rounded-full border border-emerald-500/30">
                Pakistan Jurisdiction Only
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-3">
              <Scale className="w-7 h-7 text-amber-400" />
              Appeal, Revision & Post-Judgment Remedies (اپیل و نگرانی)
            </h2>
            <p className="text-sm md:text-base text-blue-100/90 max-w-3xl leading-relaxed">
              {language === "ur"
                ? "فوجداری فیصلے کے بعد قانونی چارہ جوئی کا مکمل فریم ورک: سزا کے خلاف اپیل، بریت کے خلاف اپیل، نگرانی (Revision)، سزائے قید کی معطلی (Sec 426 CrPC)، قانونِ میعاد (Limitation Act) اور اپیلیٹ کورٹس کے اختیارات۔"
                : language === "roman"
                ? "Criminal Judgment ke baad Post-Judgment remedies: Conviction Appeal, Acquittal Appeal (Sec 417), Revision (Sec 435/439), Sentence Suspension (Sec 426 CrPC) aur Limitation Rules ka complete guide."
                : "Comprehensive legal guide covering Criminal Appeals (Sec 404, 408, 410, 417 CrPC), Revisional Jurisdiction (Sec 435, 439 CrPC), Suspension of Sentence (Sec 426 CrPC), Limitation Act 1908 & Appellate Court Powers."}
            </p>
          </div>

          <div className="shrink-0 flex flex-col gap-2">
            <button
              onClick={() => onNavigateToLaw?.("crpc-sec-410")}
              className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold rounded-xl shadow transition flex items-center justify-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>{language === "ur" ? "دفعہ 410 CrPC (اپیل)" : "View Sec 410 CrPC (Appeal)"}</span>
            </button>
            <button
              onClick={() => onNavigateToLaw?.("crpc-sec-439")}
              className="px-4 py-2 bg-blue-800/90 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 border border-blue-600/50"
            >
              <Gavel className="w-4 h-4 text-amber-300" />
              <span>{language === "ur" ? "دفعہ 439 CrPC (نگرانی)" : "View Sec 439 CrPC (Revision)"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-slate-200 bg-slate-50/80 overflow-x-auto scrollbar-thin">
        <div className="flex items-center min-w-max px-4">
          {[
            { id: "overview", labelEn: "1. What is Appeal?", labelUr: "1. اپیل کیا ہے؟", icon: BookOpen },
            { id: "conviction_appeal", labelEn: "2. Conviction Appeal", labelUr: "2. سزا کے خلاف اپیل", icon: ShieldCheck },
            { id: "acquittal_remedies", labelEn: "3. Acquittal Remedies", labelUr: "3. بریت کے خلاف اپیل", icon: CheckCircle2 },
            { id: "revision_module", labelEn: "4. Revision (نگرانی)", labelUr: "4. نگرانی اختیار (439)", icon: Gavel },
            { id: "comparison_matrix", labelEn: "5. Appeal vs Revision", labelUr: "5. موازنہ: اپیل بمقابلہ نگرانی", icon: Scale },
            { id: "appellate_powers", labelEn: "6. Appellate Powers (423)", labelUr: "6. عدالتی اختیارات (423)", icon: Layers },
            { id: "sentence_suspension", labelEn: "7. Post-Conviction Bail (426)", labelUr: "7. سزا کی معطلی (426)", icon: ShieldAlert },
            { id: "grounds_limitation", labelEn: "8. Grounds & Limitation", labelUr: "8. قانونی وجوہات و میعاد", icon: Clock },
            { id: "police_and_myths", labelEn: "9. Police & Misconceptions", labelUr: "9. پولیس و غلط فہمیاں", icon: Briefcase },
            { id: "examples_checklist", labelEn: "10. Examples & Checklist", labelUr: "10. مثالیں و چیک لسٹ", icon: ListChecks }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3.5 text-xs font-bold transition border-b-2 whitespace-nowrap ${
                  isActive
                    ? "border-amber-500 text-blue-900 bg-white"
                    : "border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100/60"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-amber-600" : "text-slate-400"}`} />
                <span>{language === "ur" ? tab.labelUr : tab.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Tab Content */}
      <div className="p-6 md:p-8">
        {/* TAB 1: OVERVIEW & WHAT IS AN APPEAL? */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-slate-900 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-amber-500 text-slate-950 rounded-lg">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {language === "ur"
                      ? "اپیل کیا ہے؟ (Section 404 Cr.P.C.)"
                      : "What is a Criminal Appeal? (Section 404 Cr.P.C.)"}
                  </h3>
                  <p className="text-xs text-slate-600">
                    {language === "ur"
                      ? "دفعہ 404 ضابطہ فوجداری کے تحت اپیل ایک قانونی حق ہے جو تحریری قانون میں فراہم کیے جانے پر ہی دائر کیا جا سکتا ہے۔ اپیل میں برتر عدالت پورے کیس کے تمام ثبوتوں اور قانونی نکات کا ازسرِنو جائزہ لیتی ہے۔"
                      : "Under Section 404 Cr.P.C., no appeal lies from any judgment or order of a Criminal Court except as provided for by CrPC or any other law. An Appeal is a statutory creation giving the higher court power to re-examine both facts and law."}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Key Principles of Criminal Appeal
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                    <span><strong>Statutory Creation (Sec 404):</strong> Appeal is NOT an inherent right; it must be explicitly created by express statutory provision.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                    <span><strong>Full Re-appraisal of Evidence:</strong> Unlike Revision, Appellate Court has full jurisdiction to re-read and re-evaluate all ocular, medical, and forensic evidence.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                    <span><strong>Continuation of Trial:</strong> An appeal is considered a continuation of the trial proceedings before a superior court.</span>
                  </li>
                </ul>
              </div>

              <div className="border border-blue-200 bg-blue-50/50 rounded-xl p-5 space-y-3">
                <h4 className="text-sm font-bold text-blue-950 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-700" />
                  Trial Court vs Appellate Court
                </h4>
                <div className="space-y-2 text-xs text-slate-700">
                  <div className="p-2 bg-white rounded border border-blue-200">
                    <strong>Trial Court (میزانِ عدالت):</strong> Records witness testimony, examines exhibits, frames charge, and passes original judgment.
                  </div>
                  <div className="p-2 bg-white rounded border border-blue-200">
                    <strong>Appellate Court (اپیلٹ عدالت):</strong> Examines Lower Court Record (LCR), hears legal arguments, tests trial findings for legality and evidence misreading.
                  </div>
                </div>
              </div>
            </div>

            {/* Complete Post-Judgment Workflow */}
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-600 flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-700" />
                Post-Judgment Legal Progression in Pakistan
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-10 gap-1 text-[10px] font-bold text-center">
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded opacity-75">1. Judgment</div>
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded opacity-75">2. Conviction / Acquittal</div>
                <div className="p-1.5 bg-amber-400 text-slate-950 font-black rounded ring-2 ring-amber-500 shadow-sm">3. Remedy Check</div>
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded opacity-75">4. Certified Copies</div>
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded opacity-75">5. Limitation Check</div>
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded opacity-75">6. Memo Filing</div>
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded opacity-75">7. Sec 426 Bail</div>
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded opacity-75">8. Call LCR</div>
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded opacity-75">9. Final Hearing</div>
                <div className="p-1.5 bg-emerald-600 text-white rounded">10. Final Verdict</div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CONVICTION APPEAL */}
        {activeTab === "conviction_appeal" && (
          <div className="space-y-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-indigo-600" />
                Appeal Against Conviction (Sections 408 & 410 Cr.P.C.)
              </h3>
              <p className="text-xs text-slate-600">
                Any person convicted on a trial held by a Magistrate or Sessions Judge has a statutory right to appeal to the competent appellate forum.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <span className="px-2 py-0.5 bg-blue-100 text-blue-900 font-bold rounded text-[10px]">Sec 408 CrPC</span>
                <h4 className="text-sm font-bold text-slate-900">Appeal from Sentence of Magistrate</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Any person convicted by a Magistrate (Section 30 Judicial Magistrate or 1st Class Magistrate) may appeal to the <strong>Court of Session</strong>.
                </p>
                <div className="p-2.5 bg-slate-50 rounded border border-slate-200 text-[11px] text-slate-600">
                  Limitation: <strong>30 Days</strong> under Article 154 of Limitation Act 1908.
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <span className="px-2 py-0.5 bg-amber-100 text-amber-900 font-bold rounded text-[10px]">Sec 410 CrPC</span>
                <h4 className="text-sm font-bold text-slate-900">Appeal from Sentence of Sessions Court</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Any person convicted on a trial held by a Sessions Judge or Additional Sessions Judge may appeal to the <strong>High Court</strong>.
                </p>
                <div className="p-2.5 bg-slate-50 rounded border border-slate-200 text-[11px] text-slate-600">
                  Limitation: <strong>60 Days</strong> under Article 155 of Limitation Act 1908 (7 days if death sentence under Art 150).
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ACQUITTAL REMEDIES */}
        {activeTab === "acquittal_remedies" && (
          <div className="space-y-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                Remedies Against Acquittal (Section 417 Cr.P.C.)
              </h3>
              <p className="text-xs text-slate-600">
                Pakistani law maintains a strict safeguard around acquittal verdicts. An acquittal cannot be casually interfered with unless the trial court judgment is perverse, arbitrary, or legally unsustainable.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded text-[10px]">Sec 417(1) CrPC</span>
                <h4 className="font-bold text-slate-900">State Appeal Against Acquittal</h4>
                <p className="text-slate-600 leading-relaxed">
                  The Provincial Government or Federal Government may direct the Public Prosecutor to present an appeal to the High Court from an order of acquittal.
                </p>
                <p className="text-[11px] font-bold text-emerald-800">Limitation: 60 Days</p>
              </div>

              <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/50 space-y-2">
                <span className="px-2 py-0.5 bg-blue-200 text-blue-900 font-bold rounded text-[10px]">Sec 417(2) CrPC</span>
                <h4 className="font-bold text-blue-950">Private Complainant Leave to Appeal</h4>
                <p className="text-slate-700 leading-relaxed">
                  In a case instituted upon complaint, if the accused is acquitted, the complainant must first apply to High Court for <strong>Special Leave to Appeal</strong>.
                </p>
                <p className="text-[11px] font-bold text-blue-900">Limitation: 30 Days from acquittal order</p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                <span className="px-2 py-0.5 bg-amber-100 text-amber-900 font-bold rounded text-[10px]">Sec 417(2-A) CrPC</span>
                <h4 className="font-bold text-slate-900">Appeal Against Magistrate Acquittal to Sessions</h4>
                <p className="text-slate-600 leading-relaxed">
                  Aggrieved person against Magistrate acquittal order can file appeal before Sessions Court within 30 days.
                </p>
                <p className="text-[11px] font-bold text-amber-900">Limitation: 30 Days</p>
              </div>
            </div>

            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs space-y-1 text-slate-800">
              <p className="font-bold text-amber-900 flex items-center gap-1">
                <ShieldAlert className="w-4 h-4" /> Supreme Court Rule on Acquittal Interference:
              </p>
              <p>"In an appeal against acquittal, double presumption of innocence attaches to the accused. Interference is justified ONLY if the finding is artificial, shocking, or based on complete misreading of evidence."</p>
            </div>
          </div>
        )}

        {/* TAB 4: REVISION MODULE */}
        {activeTab === "revision_module" && (
          <div className="space-y-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Gavel className="w-5 h-5 text-indigo-600" />
                Criminal Revision (Sections 435, 439 & 439-A Cr.P.C.)
              </h3>
              <p className="text-xs text-slate-600">
                Revisional jurisdiction is a discretionary supervisory power exercised by High Courts and Sessions Courts to correct jurisdictional, legal, and procedural errors in lower court orders.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Scope of Revision under Sec 435 CrPC
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  The High Court or Sessions Judge may call for and examine the record of any inferior Criminal Court for the purpose of satisfying itself as to the <strong>correctness, legality, or propriety</strong> of any finding, sentence, or order.
                </p>
              </div>

              <div className="border border-amber-200 bg-amber-50/50 rounded-xl p-5 space-y-3">
                <h4 className="text-sm font-bold text-amber-950 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-700" />
                  Statutory Limitations on Revision Powers (Sec 439)
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-1.5 shrink-0"></span>
                    <span><strong>No Conviction from Acquittal (Sec 439(4)):</strong> Revisional court CANNOT convert a finding of acquittal into one of conviction directly (it can only order retrial).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-1.5 shrink-0"></span>
                    <span><strong>Bar if Appeal Lay (Sec 439(5)):</strong> Where an appeal lies under CrPC and no appeal is brought, no proceeding by way of revision shall be entertained at the instance of the party who could have appealed.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: COMPARISON MATRIX */}
        {activeTab === "comparison_matrix" && (
          <div className="space-y-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-2">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Scale className="w-5 h-5 text-blue-700" />
                Comprehensive Comparison: Appeal vs Revision
              </h3>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white font-bold">
                    <th className="p-3 border-b border-slate-700">Legal Dimension</th>
                    <th className="p-3 border-b border-slate-700 text-amber-300">Appeal (اپیل)</th>
                    <th className="p-3 border-b border-slate-700 text-blue-300">Revision (نگرانی)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Legal Basis</td>
                    <td className="p-3">Statutory right granted to aggrieved party (Sec 404).</td>
                    <td className="p-3">Discretionary supervisory jurisdiction of superior court (Sec 435/439).</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Scope of Re-appraisal</td>
                    <td className="p-3 font-semibold text-amber-700">Full reappraisal of facts, ocular evidence, and law.</td>
                    <td className="p-3 font-semibold text-blue-700">Limited to legality, correctness, propriety, or jurisdictional error.</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Bar on Remedy</td>
                    <td className="p-3">Lies against final appealable judgments.</td>
                    <td className="p-3">Barred under Sec 439(5) if an appeal was available but not filed.</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Power to Convert Acquittal</td>
                    <td className="p-3">Appellate Court can reverse acquittal under Sec 417.</td>
                    <td className="p-3 font-bold text-red-600">Revisional Court CANNOT convert acquittal into conviction (Sec 439(4)).</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Primary Focus</td>
                    <td className="p-3">Justice to the individual appellant.</td>
                    <td className="p-3">Maintaining judicial discipline and legal correctness of lower courts.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 6: APPELLATE POWERS & OUTCOMES */}
        {activeTab === "appellate_powers" && (
          <div className="space-y-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-5 h-5 text-blue-700" />
                Powers of Appellate Court in Disposing of Appeal (Sec 423 CrPC)
              </h3>
              <p className="text-xs text-slate-600">
                Section 423 CrPC details the wide range of powers available to the Appellate Court upon hearing an appeal.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 bg-white border border-slate-200 rounded-xl space-y-1">
                <span className="font-bold text-red-700">1. Dismiss Appeal</span>
                <p className="text-slate-600 text-[11px]">If no sufficient ground for interfering with trial judgment exists.</p>
              </div>
              <div className="p-3.5 bg-white border border-slate-200 rounded-xl space-y-1">
                <span className="font-bold text-emerald-700">2. Reverse Conviction & Acquit</span>
                <p className="text-slate-600 text-[11px]">Set aside finding and sentence and acquit or discharge the accused.</p>
              </div>
              <div className="p-3.5 bg-white border border-slate-200 rounded-xl space-y-1">
                <span className="font-bold text-blue-700">3. Order Retrial / Remand</span>
                <p className="text-slate-600 text-[11px]">Order retrial by a court of competent jurisdiction if trial was flawed.</p>
              </div>
              <div className="p-3.5 bg-white border border-slate-200 rounded-xl space-y-1">
                <span className="font-bold text-amber-700">4. Alter Finding or Reduce Sentence</span>
                <p className="text-slate-600 text-[11px]">Maintain conviction under minor offence or reduce penalty.</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: POST-CONVICTION BAIL & SENTENCE SUSPENSION */}
        {activeTab === "sentence_suspension" && (
          <div className="space-y-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-amber-600" />
                Suspension of Sentence & Post-Conviction Bail (Sec 426 CrPC)
              </h3>
              <p className="text-xs text-slate-600">
                Pending the hearing of an appeal, Section 426 CrPC empowers the Appellate Court to suspend the execution of sentence and order the release of the convict on bail.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <h4 className="font-bold text-slate-900 text-sm">Grounds for Sec 426 Suspension</h4>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                    <span><strong>Short Sentence:</strong> Sentence of imprisonment is short (e.g., under 3 years) and appeal is unlikely to be heard quickly.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                    <span><strong>Statutory Delay Guidelines (Sec 426(1-A)):</strong>
                      <br />• Convict sentenced up to 3 years in jail for continuous 6 months without appeal decision.
                      <br />• Convict sentenced up to 7 years in jail for continuous 1 year without appeal decision.
                      <br />• Convict sentenced to life imprisonment in jail for continuous 2 years without appeal decision.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="border border-amber-200 bg-amber-50/50 rounded-xl p-5 space-y-3">
                <h4 className="font-bold text-amber-950 text-sm">Pre-Conviction Bail vs Post-Conviction Bail</h4>
                <div className="space-y-2 text-slate-700">
                  <div className="p-2 bg-white rounded border border-amber-200">
                    <strong>Pre-Conviction Bail (Sec 497/498):</strong> Presumption of innocence exists; bail is rule in non-prohibited offences.
                  </div>
                  <div className="p-2 bg-white rounded border border-amber-200">
                    <strong>Post-Conviction Bail (Sec 426):</strong> Conviction has shattered presumption of innocence; suspension is discretionary based on statutory grounds.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 8: GROUNDS & LIMITATION */}
        {activeTab === "grounds_limitation" && (
          <div className="space-y-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-600" />
                Statutory Limitation Rules under Limitation Act 1908
              </h3>
              <p className="text-xs text-slate-600">
                Limitation periods in Pakistan are strictly statutory. Missing a limitation period requires filing an application for Condonation of Delay under Section 5 of the Limitation Act 1908 showing 'sufficient cause'.
              </p>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white font-bold">
                    <th className="p-3 border-b border-slate-700">Remedy / Forum</th>
                    <th className="p-3 border-b border-slate-700">Governing Statute Article</th>
                    <th className="p-3 border-b border-slate-700 text-amber-300">Limitation Period</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Appeal to Sessions Court from Magistrate Conviction</td>
                    <td className="p-3">Limitation Act 1908, Schedule I, Art 154</td>
                    <td className="p-3 font-bold text-amber-700">30 Days</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Appeal to High Court from Sessions Conviction</td>
                    <td className="p-3">Limitation Act 1908, Schedule I, Art 155</td>
                    <td className="p-3 font-bold text-amber-700">60 Days</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Appeal against Death Sentence</td>
                    <td className="p-3">Limitation Act 1908, Schedule I, Art 150</td>
                    <td className="p-3 font-bold text-red-700">7 Days</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">State Appeal against Acquittal (Sec 417(1))</td>
                    <td className="p-3">Section 417(1) CrPC</td>
                    <td className="p-3 font-bold text-amber-700">60 Days</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Private Complainant Special Leave to Appeal (Sec 417(2))</td>
                    <td className="p-3">Section 417(2) CrPC</td>
                    <td className="p-3 font-bold text-amber-700">30 Days</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 9: POLICE & MISCONCEPTIONS */}
        {activeTab === "police_and_myths" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Police Role */}
              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-slate-700" />
                  Police & Investigation Role During Appeal / Revision
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li>• Police does NOT decide whether an appeal or revision succeeds.</li>
                  <li>• Police must strictly comply with Appellate Robkar / release orders or sentence modification warrants.</li>
                  <li>• Investigation Officers must produce case property (Malkhana items) if ordered by Appellate Court.</li>
                  <li>• CRO records and police station registers updated upon appellate judgment.</li>
                </ul>
              </div>

              {/* Myths */}
              <div className="border border-red-200 bg-red-50/30 rounded-xl p-5 space-y-3">
                <h4 className="text-sm font-bold text-red-900 flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-red-600" />
                  8 Common Misconceptions Corrected
                </h4>
                <div className="space-y-2 text-[11px] text-slate-700">
                  <div className="p-2 bg-white rounded border border-red-100">
                    <strong className="text-red-700">Myth:</strong> Every order is automatically appealable.
                    <br /><strong className="text-emerald-700">Fact:</strong> Appeal lies ONLY where explicitly provided by statute (Sec 404 CrPC).
                  </div>
                  <div className="p-2 bg-white rounded border border-red-100">
                    <strong className="text-red-700">Myth:</strong> Filing an appeal automatically cancels conviction.
                    <br /><strong className="text-emerald-700">Fact:</strong> Conviction stands until set aside by Appellate Court; only execution of sentence may be suspended under Sec 426.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 10: EXAMPLES & CHECKLIST */}
        {activeTab === "examples_checklist" && (
          <div className="space-y-6">
            {/* 6 Realistic Examples */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-700" />
                6 Practical Post-Judgment Examples
              </h3>

              <div className="flex gap-2 overflow-x-auto pb-2">
                {[
                  "Ex 1: Conviction Appeal (Sec 410)",
                  "Ex 2: Sentence Reduction",
                  "Ex 3: Revision Against Procedural Flaw",
                  "Ex 4: Leave to Appeal Against Acquittal",
                  "Ex 5: Sec 426 Suspension of Sentence",
                  "Ex 6: Appeal Dismissed & Supreme Court Petition"
                ].map((label, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveExampleIndex(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition ${
                      activeExampleIndex === idx
                        ? "bg-blue-900 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Example Card */}
              <div className="p-5 border border-slate-200 bg-slate-50 rounded-xl space-y-3 text-xs">
                {activeExampleIndex === 0 && (
                  <div className="space-y-2">
                    <h4 className="font-bold text-blue-900 text-sm">Example 1: Conviction Appeal Allowed on Misreading of Ocular Evidence</h4>
                    <p className="text-slate-700"><strong>Scenario:</strong> Appellant convicted under Sec 302 PPC by Sessions Judge. In High Court appeal, defense demonstrated that key eye-witness was proved to be in another city on crime date.</p>
                    <p className="text-emerald-800 font-bold"><strong>Outcome:</strong> High Court allowed appeal under Sec 423 CrPC, set aside conviction, and ordered immediate release.</p>
                  </div>
                )}

                {activeExampleIndex === 1 && (
                  <div className="space-y-2">
                    <h4 className="font-bold text-blue-900 text-sm">Example 2: Sentence Reduction on Mitigating Grounds</h4>
                    <p className="text-slate-700"><strong>Scenario:</strong> Convict awarded 5 years imprisonment under Sec 337-F PPC. Convict filed appeal challenging quantum of sentence, highlighting first-time offender status and compromise/compensation paid.</p>
                    <p className="text-emerald-800 font-bold"><strong>Outcome:</strong> Conviction upheld, but sentence reduced to period already undergone under Sec 423 CrPC.</p>
                  </div>
                )}

                {activeExampleIndex === 2 && (
                  <div className="space-y-2">
                    <h4 className="font-bold text-blue-900 text-sm">Example 3: Revision Petition Granted on Jurisdictional Flaw</h4>
                    <p className="text-slate-700"><strong>Scenario:</strong> Magistrate passed an illegal interlocutory order closing prosecution evidence without giving statutory notices. State filed Revision under Sec 435/439 CrPC before Sessions Judge.</p>
                    <p className="text-emerald-800 font-bold"><strong>Outcome:</strong> Revision allowed, illegal order set aside, and Magistrate directed to grant one final opportunity.</p>
                  </div>
                )}

                {activeExampleIndex === 3 && (
                  <div className="space-y-2">
                    <h4 className="font-bold text-blue-900 text-sm">Example 4: Private Complainant Leave to Appeal Against Acquittal (Sec 417(2))</h4>
                    <p className="text-slate-700"><strong>Scenario:</strong> Accused in private cheque bounce complaint acquitted by Magistrate. Complainant filed application for Special Leave to Appeal before High Court within 30 days.</p>
                    <p className="text-emerald-800 font-bold"><strong>Outcome:</strong> High Court granted Special Leave to Appeal under Sec 417(2) CrPC and admitted appeal for regular hearing.</p>
                  </div>
                )}

                {activeExampleIndex === 4 && (
                  <div className="space-y-2">
                    <h4 className="font-bold text-blue-900 text-sm">Example 5: Post-Conviction Bail under Section 426 CrPC</h4>
                    <p className="text-slate-700"><strong>Scenario:</strong> Convict sentenced to 2 years imprisonment. Appeal filed in Sessions Court. Convict applied for suspension of sentence under Sec 426 CrPC due to short sentence and delay in appeal hearing.</p>
                    <p className="text-emerald-800 font-bold"><strong>Outcome:</strong> Sentence suspended under Sec 426 CrPC and convict released on bail pending appeal decision.</p>
                  </div>
                )}

                {activeExampleIndex === 5 && (
                  <div className="space-y-2">
                    <h4 className="font-bold text-blue-900 text-sm">Example 6: High Court Appeal Dismissed → Supreme Court Petition for Leave to Appeal (CPLA)</h4>
                    <p className="text-slate-700"><strong>Scenario:</strong> Convict's appeal dismissed by High Court. Convict invoked constitutional remedy under Article 185(3) of Constitution of Pakistan by filing CPLA before Supreme Court.</p>
                    <p className="text-emerald-800 font-bold"><strong>Outcome:</strong> Supreme Court granted Leave to Appeal and suspended sentence pending final hearing.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Document & Filing Checklist */}
            <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-emerald-600" />
                Appeal & Revision Filing Preparation Checklist
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                {[
                  { id: "chk1", text: "Obtained certified copy of trial court judgment & charge." },
                  { id: "chk2", text: "Verified correct appellate / revisional forum (Sessions vs High Court)." },
                  { id: "chk3", text: "Checked exact statutory limitation period (30 days / 60 days)." },
                  { id: "chk4", text: "Drafted Memo of Appeal containing specific legal grounds." },
                  { id: "chk5", text: "Attached Sec 5 Limitation application if delay occurred." },
                  { id: "chk6", text: "Attached Sec 426 CrPC application for suspension of sentence." },
                  { id: "chk7", text: "Executed Wakalatnama signed by convict / authorized representative." },
                  { id: "chk8", text: "Verified bar under Sec 439(5) if filing Revision petition." }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => toggleChecklistItem(item.id)}
                    className={`flex items-center gap-2 p-2.5 rounded-lg border text-left transition ${
                      checklist[item.id]
                        ? "border-emerald-300 bg-emerald-50/50 text-emerald-950 font-medium"
                        : "border-slate-200 bg-slate-50 text-slate-600"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                        checklist[item.id]
                          ? "bg-emerald-600 border-emerald-600 text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {checklist[item.id] && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span>{item.text}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Quick AI Prompts Footer */}
        <div className="mt-8 pt-6 border-t border-slate-200 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Ask PakGuide AI about Appeal & Post-Judgment Remedies:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {quickAiPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => onAskAi?.(prompt)}
                className="px-3 py-1.5 bg-slate-100 hover:bg-amber-100 hover:text-amber-900 border border-slate-200 text-slate-700 text-xs font-medium rounded-lg transition text-left"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
