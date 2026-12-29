import React, { useState } from "react";
import {
  FileText,
  Gavel,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Users,
  ShieldCheck,
  Search,
  Sparkles,
  ChevronRight,
  ArrowRight,
  Scale,
  FileCheck,
  UserCheck,
  Layers,
  Zap,
  Activity,
  ListChecks,
  ShieldAlert,
  Clock,
  Briefcase,
  HelpCircle as QuestionIcon,
  BookMarked,
  XCircle,
  Check,
  Award,
  Lock,
  ArrowUpRight
} from "lucide-react";

interface JudgmentModuleProps {
  language?: "en" | "ur" | "roman";
  onNavigateToLaw?: (lawId: string) => void;
  onAskAi?: (prompt: string) => void;
}

export const JudgmentModule: React.FC<JudgmentModuleProps> = ({
  language = "en",
  onNavigateToLaw,
  onAskAi
}) => {
  const [activeTab, setActiveTab] = useState<
    | "overview"
    | "assessment_ingredients"
    | "benefit_of_doubt"
    | "conviction_sentencing"
    | "acquittal_types"
    | "judgment_structure"
    | "comparison_tables"
    | "police_and_appeals"
    | "myths_and_roles"
    | "examples_checklist"
  >("overview");

  // Interactive Checklist state for Judgment Assessment Readiness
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
    "What is the difference between Conviction and Acquittal in Pakistan?",
    "What is the 'Benefit of Doubt' rule under Pakistani criminal jurisprudence?",
    "What are the essential contents of a valid criminal judgment under Sec 367 CrPC?",
    "What is Section 382-B CrPC regarding detention period deduction from sentence?",
    "What is the difference between Discharge (Sec 249-A) and Acquittal (Sec 245/265-H)?",
    "What is the limitation period for filing an Appeal against conviction under Sec 410 CrPC?"
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden my-4">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-md flex items-center gap-1 shadow-sm">
                <Gavel className="w-3.5 h-3.5" /> Stage 19 Module
              </span>
              <span className="px-3 py-1 bg-blue-800/80 text-blue-100 font-semibold text-xs rounded-md border border-blue-600/40">
                Sec 366, 367, 369 Cr.P.C. | PPC 1860 & QSO 1984
              </span>
              <span className="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-300 font-medium text-xs rounded-full border border-emerald-500/30">
                Pakistan Jurisdiction Only
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-3">
              <Award className="w-7 h-7 text-amber-400" />
              Judgment & Decision (عدالتی فیصلہ / بریت و سزا)
            </h2>
            <p className="text-sm md:text-base text-blue-100/90 max-w-3xl leading-relaxed">
              {language === "ur"
                ? "دفعہ 366 اور 367 ضابطہ فوجداری کے تحت حتمی عدالتی فیصلہ، شواہد کا باضابطہ جائزہ، ارکانِ جرم کا ثبوت، بریت (Acquittal)، سزایابی (Conviction)، شک کا فائدہ (Benefit of Doubt)، اور تعزیراتِ پاکستان کے تحت سزاؤں کی تعمیل کا مکمل رہنما۔"
                : language === "roman"
                ? "Sec 366 & 367 CrPC ke tehat Criminal Court Judgment, Proof of Ingredients, Benefit of Doubt, Conviction, Acquittal, Sec 382-B benefit aur Appeal remedies ka complete guide."
                : "Comprehensive legal guide covering Judicial Assessment under Sections 366 & 367 Cr.P.C., Proof of Offence Ingredients, Presumption of Innocence, Benefit of Doubt, Conviction, Acquittal, Sentencing & Post-Judgment Remedies."}
            </p>
          </div>

          <div className="shrink-0 flex flex-col gap-2">
            <button
              onClick={() => onNavigateToLaw?.("crpc-sec-366")}
              className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold rounded-xl shadow transition flex items-center justify-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>{language === "ur" ? "دفعہ 366 CrPC دیکھیں" : "View Sec 366 CrPC"}</span>
            </button>
            <button
              onClick={() => onNavigateToLaw?.("crpc-sec-367")}
              className="px-4 py-2 bg-blue-800/90 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 border border-blue-600/50"
            >
              <Scale className="w-4 h-4 text-amber-300" />
              <span>{language === "ur" ? "دفعہ 367 CrPC پڑھیں" : "View Sec 367 CrPC"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-slate-200 bg-slate-50/80 overflow-x-auto scrollbar-thin">
        <div className="flex items-center min-w-max px-4">
          {[
            { id: "overview", labelEn: "1. What is Judgment?", labelUr: "1. فیصلہ کیا ہے؟", icon: BookOpen },
            { id: "assessment_ingredients", labelEn: "2. Assessment & Ingredients", labelUr: "2. جائزہ و ارکانِ جرم", icon: Activity },
            { id: "benefit_of_doubt", labelEn: "3. Benefit of Doubt", labelUr: "3. شک کا فائدہ", icon: ShieldAlert },
            { id: "conviction_sentencing", labelEn: "4. Conviction & Sentence", labelUr: "4. سزایابی و تعزیرات", icon: Zap },
            { id: "acquittal_types", labelEn: "5. Acquittal & Discharge", labelUr: "5. بریت و ڈسچارج", icon: CheckCircle2 },
            { id: "judgment_structure", labelEn: "6. Judgment Structure", labelUr: "6. فیصلے کی باضابطہ ساخت", icon: Layers },
            { id: "comparison_tables", labelEn: "7. Comparison Matrices", labelUr: "7. موازنہ جدول", icon: Scale },
            { id: "police_and_appeals", labelEn: "8. Police Role & Appeals", labelUr: "8. پولس کردار و اپیل", icon: Briefcase },
            { id: "myths_and_roles", labelEn: "9. Common Misconceptions", labelUr: "9. غلط فہمیاں", icon: HelpCircle },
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

      {/* Main Tab Content Container */}
      <div className="p-6 md:p-8">
        {/* TAB 1: OVERVIEW & WHAT IS A JUDGMENT? */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-slate-900 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-amber-500 text-slate-950 rounded-lg">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {language === "ur"
                      ? "عدالتی فیصلہ کیا ہے؟ (Sections 366 & 367 Cr.P.C.)"
                      : "What is a Judicial Judgment? (Sections 366 & 367 Cr.P.C.)"}
                  </h3>
                  <p className="text-xs text-slate-600">
                    {language === "ur"
                      ? "عدالتی فیصلہ ٹرائل کورٹ کا حتمی تحریری حکم ہوتا ہے جو کھلی عدالت میں سنایا جاتا ہے اور جس میں تمام شواہد اور دلائل کی روشنی میں ملزم کی بریت یا سزا کا تعین کیا جاتا ہے۔"
                      : "A Judgment is the final judicial determination of a Criminal Court pronounced in open court, containing the points for determination, decision thereon, and the reasons for the decision under Section 367 Cr.P.C."}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Statutory Requirements under Sec 366 & 367 CrPC
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                    <span><strong>Pronounced in Open Court:</strong> Judgment must be pronounced in open court in the presence of the accused (Sec 366 CrPC).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                    <span><strong>Written & Signed:</strong> Written in the language of the court, dated, and signed by the Presiding Officer at the time of pronouncing it.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                    <span><strong>Points for Determination:</strong> Must explicitly state the issues to be decided, the decision on each point, and legal reasons.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                    <span><strong>No Alteration (Sec 369 CrPC):</strong> Once signed, no court can alter or review its judgment, except to correct a clerical error.</span>
                  </li>
                </ul>
              </div>

              <div className="border border-blue-200 bg-blue-50/50 rounded-xl p-5 space-y-3">
                <h4 className="text-sm font-bold text-blue-950 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-700" />
                  What Judgment Is NOT
                </h4>
                <div className="space-y-2 text-xs text-slate-700">
                  <div className="p-2 bg-white rounded border border-blue-200">
                    <strong>Judgment ≠ FIR:</strong> FIR is merely initial information; it is NOT evidence or a verdict.
                  </div>
                  <div className="p-2 bg-white rounded border border-blue-200">
                    <strong>Judgment ≠ Police Report (173 Challan):</strong> Challan is a police opinion; court is not bound by police findings.
                  </div>
                  <div className="p-2 bg-white rounded border border-blue-200">
                    <strong>Judgment ≠ Charge Framing:</strong> Charge is a preliminary accusation; judgment is the final judicial decision.
                  </div>
                  <div className="p-2 bg-white rounded border border-blue-200">
                    <strong>Judgment ≠ Arguments:</strong> Arguments are advocate submissions; judgment is the independent judicial finding.
                  </div>
                </div>
              </div>
            </div>

            {/* Complete Procedural Progression Bar */}
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-600 flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-700" />
                The Complete 11-Stage Criminal Trial Workflow in Pakistan
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-1 text-[10px] font-bold text-center">
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded opacity-75">1. FIR</div>
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded opacity-75">2. Investigation</div>
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded opacity-75">3. 173 Challan</div>
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded opacity-75">4. Cognizance</div>
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded opacity-75">5. Charge</div>
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded opacity-75">6. Plea</div>
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded opacity-75">7. Pros Evidence</div>
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded opacity-75">8. 342 Statement</div>
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded opacity-75">9. Def Evidence</div>
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded opacity-75">10. Arguments</div>
                <div className="p-1.5 bg-amber-400 text-slate-950 font-black rounded ring-2 ring-amber-500 shadow-sm flex items-center justify-center">
                  11. Judgment
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: JUDICIAL ASSESSMENT & INGREDIENTS OF OFFENCE */}
        {activeTab === "assessment_ingredients" && (
          <div className="space-y-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Activity className="w-5 h-5 text-indigo-600" />
                Judicial Assessment & Proof of Offence Ingredients
              </h3>
              <p className="text-xs text-slate-600">
                A Trial Judge does not decide a case on sentiment, police opinion, or media reports. The Court must evaluate whether the prosecution has proved each statutory ingredient of the charged offence beyond reasonable doubt.
              </p>
            </div>

            {/* Analytical Flow: Offence -> Ingredients -> Assessment -> Verdict */}
            <div className="p-5 border border-blue-200 bg-blue-50/40 rounded-xl space-y-3">
              <h4 className="text-xs font-black uppercase text-blue-900 tracking-wider flex items-center gap-2">
                <Scale className="w-4 h-4 text-blue-700" />
                The Judicial Evaluation Pipeline
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-xs text-center font-bold">
                <div className="p-3 bg-white border border-blue-200 rounded-lg space-y-1">
                  <span className="text-blue-900">1. Charged Offence</span>
                  <p className="text-[11px] font-normal text-slate-600">e.g. Sec 489-F PPC or Sec 302 PPC</p>
                </div>
                <div className="p-3 bg-white border border-blue-200 rounded-lg space-y-1">
                  <span className="text-blue-900">2. Statutory Ingredients</span>
                  <p className="text-[11px] font-normal text-slate-600">e.g. Dishonest intention + Bounced cheque</p>
                </div>
                <div className="p-3 bg-white border border-blue-200 rounded-lg space-y-1">
                  <span className="text-blue-900">3. Material Evidence</span>
                  <p className="text-[11px] font-normal text-slate-600">PW testimonies, Bank memo, 342 statement</p>
                </div>
                <div className="p-3 bg-white border border-blue-200 rounded-lg space-y-1">
                  <span className="text-blue-900">4. Judicial Scrutiny</span>
                  <p className="text-[11px] font-normal text-slate-600">Credibility check & Corroboration</p>
                </div>
                <div className="p-3 bg-amber-400 text-slate-950 rounded-lg space-y-1 shadow-sm">
                  <span>5. Final Verdict</span>
                  <p className="text-[11px] font-bold text-slate-900">Conviction OR Acquittal</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  What the Court Evaluates in Evidence
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0"></span>
                    <span><strong>Witness Credibility:</strong> Natural eye-witness vs interested/inimical witness.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0"></span>
                    <span><strong>Promptness of FIR:</strong> Whether FIR was lodged promptly or after unexplained delay/deliberation.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0"></span>
                    <span><strong>Medical / Forensic Corroboration:</strong> Alignment between ocular testimony and Medical / PFSA report.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0"></span>
                    <span><strong>Recovery Proof:</strong> Safe custody and transmission of recovered crime weapons / articles.</span>
                  </li>
                </ul>
              </div>

              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-blue-700" />
                  Evaluating Accused Statement & Defence Evidence
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Under Pakistani law, the Court must consider the defence plea alongside prosecution evidence. If the defence version creates a reasonable probability of truth, the accused gets the benefit.
                </p>
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-slate-800 space-y-1">
                  <p className="font-bold text-amber-900">Supreme Court Rule on Defence Plea:</p>
                  <p>"Accused is not required to prove defence beyond reasonable doubt; if defence creates a reasonable doubt in prosecution case, accused is entitled to acquittal."</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: REASONABLE DOUBT & BENEFIT OF DOUBT */}
        {activeTab === "benefit_of_doubt" && (
          <div className="space-y-6">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-600 text-white rounded-lg">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    The Benefit of Doubt Principle (شک کا فائدہ)
                  </h3>
                  <p className="text-xs text-slate-600">
                    A cardinal rule of Pakistani criminal jurisprudence established by the Supreme Court of Pakistan: "Golden Thread of Criminal Law".
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Core Rules of Benefit of Doubt
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                    <span><strong>Single Reasonable Circumstance:</strong> The Supreme Court has repeatedly held that a single circumstance creating reasonable doubt is sufficient to acquit the accused.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                    <span><strong>Right, Not Grace:</strong> Benefit of doubt is NOT a matter of grace or judicial favor; it is an absolute statutory right of the accused.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                    <span><strong>Presumption of Innocence:</strong> Presumption of innocence remains intact until guilt is proved beyond reasonable doubt.</span>
                  </li>
                </ul>
              </div>

              <div className="border border-amber-200 bg-amber-50/50 rounded-xl p-5 space-y-3">
                <h4 className="text-sm font-bold text-amber-950 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-700" />
                  What Constitutes Reasonable Doubt vs Minor Contradiction
                </h4>
                <div className="space-y-2 text-xs text-slate-700">
                  <div className="p-2 bg-white border border-amber-200 rounded">
                    <strong className="text-emerald-800">Genuine Reasonable Doubt:</strong> Material contradiction between eye-witnesses and medical evidence, unexplained FIR delay, dishonesty in recovery memo.
                  </div>
                  <div className="p-2 bg-white border border-amber-200 rounded">
                    <strong className="text-red-800">Minor Discrepancy (Not Doubt):</strong> Minor variations in time estimate (10 mins difference), minor memory slips on trivial facts due to lapse of time.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: CONVICTION & SENTENCING */}
        {activeTab === "conviction_sentencing" && (
          <div className="space-y-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-600" />
                Conviction & Sentencing under Pakistan Penal Code 1860
              </h3>
              <p className="text-xs text-slate-600">
                When prosecution proves guilt beyond reasonable doubt, the Court passes a judgment of Conviction and awards sentence under PPC and special penal laws.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                <span className="px-2 py-0.5 bg-red-100 text-red-800 font-bold rounded text-[10px]">PPC Sec 53</span>
                <h4 className="font-bold text-slate-900">Types of Legal Punishments</h4>
                <ul className="text-slate-600 space-y-1">
                  <li>• Qisas (قصاص) & Diyat (دیت)</li>
                  <li>• Arsh (عرش) & Daman (ضمان)</li>
                  <li>• Death Sentence (سزائے موت)</li>
                  <li>• Imprisonment for Life (عمر قید)</li>
                  <li>• Rigorous / Simple Imprisonment</li>
                  <li>• Fine & Forfeiture of Property</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/50 space-y-2">
                <span className="px-2 py-0.5 bg-blue-200 text-blue-900 font-bold rounded text-[10px]">Sec 382-B CrPC</span>
                <h4 className="font-bold text-blue-950">Benefit of Undertrial Detention</h4>
                <p className="text-slate-700 leading-relaxed">
                  Under Section 382-B CrPC, the period spent by the convict in jail as an undertrial prisoner MUST be deducted from the total sentence of imprisonment awarded.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                <span className="px-2 py-0.5 bg-amber-100 text-amber-900 font-bold rounded text-[10px]">Sec 35 CrPC</span>
                <h4 className="font-bold text-slate-900">Concurrent vs Consecutive Sentences</h4>
                <p className="text-slate-600 leading-relaxed">
                  Where an accused is convicted of two or more offences, sentences run consecutively unless the Court explicitly directs under Sec 35 CrPC that sentences run concurrently.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: ACQUITTAL & DISCHARGE */}
        {activeTab === "acquittal_types" && (
          <div className="space-y-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                Acquittal (بریت) & Premature Acquittal (Sec 249-A / 265-K CrPC)
              </h3>
              <p className="text-xs text-slate-600">
                Understanding full acquittal after complete trial versus premature acquittal during trial.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  1. Regular Acquittal (Sec 245 / 265-H CrPC)
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Delivered after full trial including prosecution evidence, 342 statement, defence evidence, and final arguments. Accused is declared innocent/not proven guilty and set at liberty immediately.
                </p>
              </div>

              <div className="border border-indigo-200 bg-indigo-50/50 rounded-xl p-5 space-y-3">
                <h4 className="text-sm font-bold text-indigo-950 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-indigo-700" />
                  2. Premature Acquittal (Sec 249-A / 265-K CrPC)
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  The Magistrate (Sec 249-A) or Sessions Judge (Sec 265-K) may acquit the accused AT ANY STAGE of the case if the Court considers that the charge is groundless or there is no probability of conviction.
                </p>
              </div>
            </div>

            {/* Difference: Acquittal vs Discharge */}
            <div className="p-4 border border-slate-200 rounded-xl bg-slate-50 text-xs space-y-2">
              <h4 className="font-bold text-slate-900 flex items-center gap-2">
                <Scale className="w-4 h-4 text-blue-700" />
                Legal Distinction: Acquittal vs Discharge
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-700">
                <div className="p-3 bg-white rounded border border-slate-200 space-y-1">
                  <strong className="text-emerald-800">Acquittal (بریت):</strong> Final judicial verdict barri-ing accused. Double jeopardy applies (Art 13 Constitution / Sec 403 CrPC). Accused cannot be retried for same offence.
                </div>
                <div className="p-3 bg-white rounded border border-slate-200 space-y-1">
                  <strong className="text-amber-800">Discharge (ڈسچارج):</strong> Procedural release at inquiry/cancellation stage before charge or trial. Does not bar fresh investigation or trial if new evidence surfaces.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: PRACTICAL STRUCTURE OF A JUDGMENT */}
        {activeTab === "judgment_structure" && (
          <div className="space-y-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-2">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-5 h-5 text-blue-700" />
                The 14-Point Practical Structure of a Criminal Judgment
              </h3>
              <p className="text-xs text-slate-600">
                Educational layout reflecting standard judgment drafting practices in Pakistani Sessions & Magistrate Courts.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              {[
                { step: "1. Header & Case Title", desc: "Court Name, Case No., FIR No., Police Station, State vs Accused." },
                { step: "2. Brief Facts of Case", desc: "Summary of FIR allegations and prosecution story." },
                { step: "3. Formal Charge", desc: "Sections of PPC/special law framed against accused." },
                { step: "4. Plea of Accused", desc: "Recording whether accused pleaded guilty or claimed trial." },
                { step: "5. Prosecution Evidence Summary", desc: "List of PWs examined, exhibits (Ex. P1, P2) produced." },
                { step: "6. Section 342 Statement", desc: "Summary of accused's examination and explanations." },
                { step: "7. Defence Evidence (if any)", desc: "List of DWs examined and defence documents (Ex. D1)." },
                { step: "8. Final Arguments Summary", desc: "Main contentions of Public Prosecutor and Defence Counsel." },
                { step: "9. Points for Determination", desc: "Specific legal issues framed by Judge for decision." },
                { step: "10. Scrutiny of Evidence", desc: "Judicial evaluation of witness credibility & medical/forensics." },
                { step: "11. Judicial Findings", desc: "Reasoned conclusions on each point for determination." },
                { step: "12. Verdict (Conviction / Acquittal)", desc: "Formal finding of guilty or not guilty." },
                { step: "13. Quantum of Sentence", desc: "If convicted: imprisonment, fine, and Sec 382-B benefit." },
                { step: "14. Operative Part & Signatures", desc: "Directions to jail, release order, date, and Judge signature." }
              ].map((item, idx) => (
                <div key={idx} className="p-3 bg-white border border-slate-200 rounded-lg space-y-1">
                  <span className="font-bold text-blue-900">{item.step}</span>
                  <p className="text-slate-600 text-[11px]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: COMPARISON MATRICES */}
        {activeTab === "comparison_tables" && (
          <div className="space-y-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-2">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Scale className="w-5 h-5 text-blue-700" />
                Comparison Matrix 1: Judgment vs Order
              </h3>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white font-bold">
                    <th className="p-3 border-b border-slate-700">Legal Feature</th>
                    <th className="p-3 border-b border-slate-700 text-amber-300">Judgment (عدالتی فیصلہ)</th>
                    <th className="p-3 border-b border-slate-700 text-blue-300">Order (عدالتی حکم)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Definition & Nature</td>
                    <td className="p-3">Final judicial determination of guilt or innocence ending trial.</td>
                    <td className="p-3">Interlocutory or procedural direction during case pendency.</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Statutory Provision</td>
                    <td className="p-3 font-semibold text-amber-700">Sec 366 & 367 Cr.P.C.</td>
                    <td className="p-3 font-semibold text-blue-700">Various CrPC sections (e.g. Bail order)</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Remedy Against It</td>
                    <td className="p-3">Statutory Appeal (Sec 408 / 410 / 417 CrPC)</td>
                    <td className="p-3">Revision (Sec 435/439 CrPC) or Appeal where specified</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-2">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Scale className="w-5 h-5 text-blue-700" />
                Comparison Matrix 2: Judgment vs Conviction vs Sentence vs Acquittal
              </h3>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white font-bold">
                    <th className="p-3 border-b border-slate-700">Term</th>
                    <th className="p-3 border-b border-slate-700">Legal Meaning</th>
                    <th className="p-3 border-b border-slate-700">Consequence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Judgment</td>
                    <td className="p-3">Complete written judicial decision containing facts, evidence analysis, and decision.</td>
                    <td className="p-3">Concludes the trial stage in trial court.</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-red-700">Conviction</td>
                    <td className="p-3">Judicial finding that accused is guilty of the offence.</td>
                    <td className="p-3">Leads immediately to awarding of sentence.</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-amber-700">Sentence</td>
                    <td className="p-3">Punishment imposed on convict (imprisonment, fine, death).</td>
                    <td className="p-3">Executed by Jail Superintendent or Collector.</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-emerald-700">Acquittal</td>
                    <td className="p-3">Judicial finding that accused is not guilty / charge not proved.</td>
                    <td className="p-3">Immediate release of accused; double jeopardy protection.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 8: POLICE ROLE & APPEALS */}
        {activeTab === "police_and_appeals" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Police Role */}
              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-slate-700" />
                  Police Role After Judgment
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li>• Police does NOT deliver or dictate the judicial judgment.</li>
                  <li>• Police strictly executes judicial release orders (Robkar) or commitment warrants.</li>
                  <li>• Police updates character roll / Criminal Record Office (CRO) records following acquittal or conviction.</li>
                  <li>• If State appeals an acquittal under Sec 417 CrPC, police assists Public Prosecutor with records.</li>
                </ul>
              </div>

              {/* Appeal Remedies */}
              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <ArrowUpRight className="w-4 h-4 text-blue-700" />
                  Post-Judgment Appeals (Sec 408, 410, 417 CrPC)
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li>• <strong>Appeal Against Conviction (Sec 410 CrPC):</strong> Convict can appeal to Sessions Court or High Court within prescribed limitation (30/60 days).</li>
                  <li>• <strong>Appeal Against Acquittal (Sec 417 CrPC):</strong> State or Complainant can file appeal against acquittal before High Court.</li>
                  <li>• <strong>Suspension of Sentence (Sec 426 CrPC):</strong> Appellate court can suspend sentence and release convict on bail pending appeal.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 9: COMMON MISCONCEPTIONS */}
        {activeTab === "myths_and_roles" && (
          <div className="space-y-6">
            <div className="border border-red-200 bg-red-50/30 rounded-xl p-5 space-y-4">
              <h4 className="text-sm font-bold text-red-900 flex items-center gap-2">
                <XCircle className="w-4 h-4 text-red-600" />
                8 Common Misconceptions About Criminal Judgments
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {[
                  {
                    myth: "Challan submission means conviction.",
                    truth: "False. Challan is police opinion; conviction requires full trial and judicial proof."
                  },
                  {
                    myth: "Charge framing means guilt is proved.",
                    truth: "False. Charge is just formal accusation starting trial; accused is presumed innocent."
                  },
                  {
                    myth: "Final arguments decide the case.",
                    truth: "False. Arguments guide the Court, but the Court independently decides on recorded evidence."
                  },
                  {
                    myth: "Acquittal means FIR was automatically false.",
                    truth: "False. Acquittal can result from failure of prosecution proof, benefit of doubt, or technical gaps."
                  },
                  {
                    myth: "Conviction always means imprisonment.",
                    truth: "False. Sentences can include fine-only, probation, or period already undergone."
                  },
                  {
                    myth: "Police can change or modify a Court judgment.",
                    truth: "False. Judgment is final judicial verdict; police has no authority to alter it."
                  },
                  {
                    myth: "Every acquittal is automatically final with no remedy.",
                    truth: "False. Acquittal can be challenged through Appeal against Acquittal under Sec 417 CrPC."
                  },
                  {
                    myth: "Every minor contradiction requires acquittal.",
                    truth: "False. Minor discrepancies due to memory lapse do not shatter prosecution case."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="p-3 bg-white border border-red-100 rounded-lg space-y-1">
                    <p className="font-bold text-red-700 flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5" /> Myth: {item.myth}
                    </p>
                    <p className="text-slate-700 font-medium flex items-center gap-1">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> {item.truth}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 10: PRACTICAL EXAMPLES & CHECKLIST */}
        {activeTab === "examples_checklist" && (
          <div className="space-y-6">
            {/* 5 Practical Examples */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-700" />
                5 Realistic Judgment Examples
              </h3>

              <div className="flex gap-2 overflow-x-auto pb-2">
                {[
                  "Ex 1: Conviction (Proof of Ingredients)",
                  "Ex 2: Acquittal on Benefit of Doubt",
                  "Ex 3: Partial Conviction & Partial Acquittal",
                  "Ex 4: Conviction & Sec 382-B Deduction",
                  "Ex 5: Conflicting Ocular vs Forensic Evidence"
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

              {/* Example Display Card */}
              <div className="p-5 border border-slate-200 bg-slate-50 rounded-xl space-y-3 text-xs">
                {activeExampleIndex === 0 && (
                  <div className="space-y-2">
                    <h4 className="font-bold text-blue-900 text-sm">Example 1: All Offence Ingredients Proved → Judgment of Conviction</h4>
                    <p className="text-slate-700"><strong>Scenario:</strong> Accused was tried under Sec 489-F PPC for issuing a bounced cheque. Prosecution produced Bank Return Memo, Cheque, and demand notice. Accused gave no explanation in 342 statement.</p>
                    <p className="text-slate-700"><strong>Judicial Assessment:</strong> Dishonest intention and cheque issuance proved beyond doubt.</p>
                    <p className="text-emerald-800 font-bold"><strong>Outcome:</strong> Conviction awarded (1 year imprisonment + Fine).</p>
                  </div>
                )}

                {activeExampleIndex === 1 && (
                  <div className="space-y-2">
                    <h4 className="font-bold text-blue-900 text-sm">Example 2: Material Doubt in Eye-Witness Testimony → Acquittal</h4>
                    <p className="text-slate-700"><strong>Scenario:</strong> Accused tried for hurt. Eye-witnesses contradicted medical doctor on time of injury, and FIR was delayed by 24 hours without explanation.</p>
                    <p className="text-slate-700"><strong>Judicial Assessment:</strong> Reasonable doubt created regarding presence of eye-witnesses.</p>
                    <p className="text-emerald-800 font-bold"><strong>Outcome:</strong> Accused acquitted on Benefit of Doubt.</p>
                  </div>
                )}

                {activeExampleIndex === 2 && (
                  <div className="space-y-2">
                    <h4 className="font-bold text-blue-900 text-sm">Example 3: Partial Proof → Conviction on Minor Offence, Acquittal on Major Offence</h4>
                    <p className="text-slate-700"><strong>Scenario:</strong> Accused charged under Sec 302/324/337-A PPC. Evidence proved simple hurt but failed to establish intention to cause death.</p>
                    <p className="text-slate-700"><strong>Judicial Assessment:</strong> Offence under Sec 302 not proved, but offence under Sec 337-A established.</p>
                    <p className="text-emerald-800 font-bold"><strong>Outcome:</strong> Convicted under Sec 337-A PPC, acquitted of Sec 302 PPC.</p>
                  </div>
                )}

                {activeExampleIndex === 3 && (
                  <div className="space-y-2">
                    <h4 className="font-bold text-blue-900 text-sm">Example 4: Conviction with Benefit of Sec 382-B CrPC</h4>
                    <p className="text-slate-700"><strong>Scenario:</strong> Accused convicted and sentenced to 3 years imprisonment. Accused remained in jail as undertrial for 1 year and 2 months.</p>
                    <p className="text-slate-700"><strong>Judicial Order:</strong> Benefit of Sec 382-B CrPC extended.</p>
                    <p className="text-emerald-800 font-bold"><strong>Outcome:</strong> 1 year 2 months deducted from 3 years; remaining sentence to be served is 1 year 10 months.</p>
                  </div>
                )}

                {activeExampleIndex === 4 && (
                  <div className="space-y-2">
                    <h4 className="font-bold text-blue-900 text-sm">Example 5: Ocular Evidence Contradicted by Digital & Forensic Evidence</h4>
                    <p className="text-slate-700"><strong>Scenario:</strong> Complainant claimed accused fired pistol at scene. Defence produced CCTV footage and PFSA ballistic report showing pistol was unfired.</p>
                    <p className="text-slate-700"><strong>Judicial Assessment:</strong> Ocular testimony completely shattered by objective digital evidence.</p>
                    <p className="text-emerald-800 font-bold"><strong>Outcome:</strong> Full Acquittal of accused.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Trial Readiness Checklist */}
            <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-emerald-600" />
                Judgment & Post-Verdict Assessment Checklist
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                {[
                  { id: "chk1", label: "Judgment pronounced in open court in presence of accused (Sec 366)" },
                  { id: "chk2", label: "Written in court language, dated, and signed by Trial Judge (Sec 367)" },
                  { id: "chk3", label: "Contains specific points for determination and reasoned judicial findings" },
                  { id: "chk4", label: "Evaluated whether every statutory ingredient of offence was proved" },
                  { id: "chk5", label: "Extended benefit of single reasonable doubt to accused if doubt existed" },
                  { id: "chk6", label: "If convicted, specified exact PPC section and quantum of sentence" },
                  { id: "chk7", label: "Explicitly granted benefit of Section 382-B CrPC for undertrial detention" },
                  { id: "chk8", label: "Provided free certified copy of judgment to convict immediately (Sec 371)" },
                  { id: "chk9", label: "Issued Release Order (Robkar) immediately if accused was acquitted" },
                  { id: "chk10", label: "Checked limitation period for filing Appeal (30 days Session / 60 days High Court)" },
                  { id: "chk11", label: "Checked applicability of Section 426 CrPC for sentence suspension during appeal" },
                  { id: "chk12", label: "Updated police Criminal Record Office (CRO) register regarding case disposal" }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => toggleChecklistItem(item.id)}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg border text-left transition ${
                      checklist[item.id]
                        ? "bg-emerald-50/80 border-emerald-300 text-emerald-950 font-medium"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded mt-0.5 shrink-0 flex items-center justify-center border transition ${
                        checklist[item.id]
                          ? "bg-emerald-600 border-emerald-600 text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {checklist[item.id] && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Quick AI Prompts & Assistant Guidance */}
        <div className="mt-8 border-t border-slate-200 pt-6 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" />
              Ask AI Assistant About Judgment & Post-Trial Procedure
            </h4>
            <span className="text-[10px] text-slate-500">Source-Grounded in Pakistani Law</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {quickAiPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => onAskAi?.(prompt)}
                className="p-2.5 text-left bg-slate-50 hover:bg-amber-50 border border-slate-200 hover:border-amber-300 rounded-xl text-xs text-slate-700 hover:text-slate-900 transition flex items-center justify-between group"
              >
                <span className="line-clamp-2">{prompt}</span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 shrink-0 ml-1" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
