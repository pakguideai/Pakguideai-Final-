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
  Sparkle
} from "lucide-react";

interface StatementOfAccusedModuleProps {
  language?: "en" | "ur" | "roman";
  onNavigateToLaw?: (lawId: string) => void;
  onAskAi?: (prompt: string) => void;
}

export const StatementOfAccusedModule: React.FC<StatementOfAccusedModuleProps> = ({
  language = "en",
  onNavigateToLaw,
  onAskAi
}) => {
  const [activeTab, setActiveTab] = useState<
    | "overview"
    | "accused_vs_pw"
    | "defence_evidence"
    | "defence_witnesses"
    | "defence_documents"
    | "comparison_table"
    | "alibi_defences"
    | "burden_proof"
    | "roles_misconceptions"
    | "examples_checklist"
  >("overview");

  // Interactive Checklist state for 342 Statement & Defence Evidence Readiness
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    chk1: true,
    chk2: true,
    chk3: false,
    chk4: true,
    chk5: false,
    chk6: false,
    chk7: false,
    chk8: true,
    chk9: false,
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
    "What is Section 342 CrPC statement of accused in Pakistan?",
    "What happens after prosecution evidence is closed in a criminal trial?",
    "Is a Section 342 statement recorded on oath in Pakistani courts?",
    "What is the difference between Section 342 statement and Section 340(2) sworn evidence?",
    "Does the accused have to produce defence evidence if prosecution case is weak?",
    "How to prove Plea of Alibi under Article 11 Qanun-e-Shahadat Order 1984?"
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden my-4">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-md flex items-center gap-1 shadow-sm">
                <Gavel className="w-3.5 h-3.5" /> Stage 17 Module
              </span>
              <span className="px-3 py-1 bg-blue-800/80 text-blue-100 font-semibold text-xs rounded-md border border-blue-600/40">
                Sec 342 & 340(2) Cr.P.C. | Qanun-e-Shahadat 1984
              </span>
              <span className="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-300 font-medium text-xs rounded-full border border-emerald-500/30">
                Pakistan Jurisdiction Only
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-3">
              <UserCheck className="w-7 h-7 text-amber-400" />
              Statement of Accused & Defence Evidence
            </h2>
            <p className="text-sm md:text-base text-blue-100/90 max-w-3xl leading-relaxed">
              {language === "ur"
                ? "ملزم کا بیان زیرِ دفعہ 342 ضابطہ فوجداری، حلفیہ بیان زیرِ دفعہ 340(2)، دفاعی شہادت (گواہانِ صفائی)، علیبی (Alibi)، اور استغاثہ و وکیلِ صفائی کے حقوق و ذمہ داریوں کا مکمل رہنما۔"
                : language === "roman"
                ? "Sec 342 CrPC ke tehat accused ka statement, Sec 340(2) sworn evidence, Defence Witnesses (DWs), Alibi, aur Defence Evidence ka mukammal legal guide."
                : "Comprehensive legal guide covering Examination of Accused under Section 342 Cr.P.C., Sworn Evidence under Section 340(2) Cr.P.C., Defence Witnesses (DWs), Documentary Evidence, Alibi & Burden of Proof."}
            </p>
          </div>

          <div className="shrink-0 flex flex-col gap-2">
            <button
              onClick={() => onNavigateToLaw?.("crpc-sec-342")}
              className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold rounded-xl shadow transition flex items-center justify-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>{language === "ur" ? "دفعہ 342 CrPC دیکھیں" : "View Sec 342 CrPC"}</span>
            </button>
            <button
              onClick={() => onNavigateToLaw?.("crpc-sec-340-2")}
              className="px-4 py-2 bg-blue-800/90 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 border border-blue-600/50"
            >
              <Scale className="w-4 h-4 text-amber-300" />
              <span>{language === "ur" ? "دفعہ 340(2) CrPC پڑھیں" : "View Sec 340(2) CrPC"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-slate-200 bg-slate-50/80 overflow-x-auto scrollbar-thin">
        <div className="flex items-center min-w-max px-4">
          {[
            { id: "overview", labelEn: "1. Sec 342 Statement", labelUr: "1. بیانِ ملزم (342)", icon: BookOpen },
            { id: "accused_vs_pw", labelEn: "2. Accused vs Witness", labelUr: "2. ملزم اور گواہ کا فرق", icon: ShieldCheck },
            { id: "defence_evidence", labelEn: "3. Defence Evidence", labelUr: "3. صفائی کی شہادت", icon: Scale },
            { id: "defence_witnesses", labelEn: "4. Defence Witnesses (DWs)", labelUr: "4. گواہانِ صفائی", icon: Users },
            { id: "defence_documents", labelEn: "5. Defence Material", labelUr: "5. دفاعی دستاویزات", icon: FileText },
            { id: "comparison_table", labelEn: "6. 342 vs Defence Table", labelUr: "6. موازنہ جدول", icon: Layers },
            { id: "alibi_defences", labelEn: "7. Alibi & Defences", labelUr: "7. علیبی و قانونی دفاع", icon: ShieldAlert },
            { id: "burden_proof", labelEn: "8. Burden & No-Defence", labelUr: "8. بوجھِ اثبات و عدم شہادت", icon: Zap },
            { id: "roles_misconceptions", labelEn: "9. Roles & Myths", labelUr: "9. کردار و غلط فہمیاں", icon: HelpCircle },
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
        {/* TAB 1: OVERVIEW & SECTION 342 CrPC */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-slate-900 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-amber-500 text-slate-950 rounded-lg">
                  <UserCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {language === "ur"
                      ? "دفعہ 342 ضابطہ فوجداری: ملزم سے سوالات کا عدالتی طریقہ"
                      : "Section 342 Cr.P.C. — Examination of the Accused"}
                  </h3>
                  <p className="text-xs text-slate-600">
                    {language === "ur"
                      ? "استغاثہ کی شہادت (Prosecution Evidence) مکمل ہونے کے فوراً بعد عدالت بغیر حلف کے ملزم کو اپنے خلاف آنے والے شواہد پر وضاحت کا موقع دیتی ہے۔"
                      : "Mandatory statutory stage immediately following the closure of Prosecution Evidence where the Trial Judge examines the accused without oath to explain incriminating circumstances."}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Key Legal Features of Section 342 Statement
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                    <span><strong>Stage:</strong> Comes immediately after prosecution finishes examining all its witnesses (PWs) and closes evidence under Sec 265-F / 244 CrPC.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                    <span><strong>No Oath Administered:</strong> Under Sec 342(2) CrPC, no oath is administered to the accused during this examination.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                    <span><strong>Who Questions:</strong> The Trial Judge / Magistrate frames a questionnaire putting every incriminating piece of evidence to the accused.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                    <span><strong>No Cross-Examination:</strong> Neither the Public Prosecutor nor the Court cross-examines the accused on their 342 answers.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                    <span><strong>No Punishment for False Answers:</strong> Under Sec 342(2), the accused is not liable to punishment for giving false answers or refusing to answer.</span>
                  </li>
                </ul>
              </div>

              <div className="border border-red-200 bg-red-50/50 rounded-xl p-5 space-y-3">
                <h4 className="text-sm font-bold text-red-900 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  The "Un-Put Evidence" Doctrine (Supreme Court Rule)
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  It is a settled principle of Pakistani criminal jurisprudence (PLD / SCMR settled precedent) that:
                </p>
                <div className="p-3 bg-white border border-red-200 rounded-lg text-xs text-red-900 font-semibold space-y-1">
                  <p>"Any piece of incriminating evidence which was NOT specifically put to the accused in their Section 342 CrPC questionnaire CANNOT be relied upon by the Court to record a conviction."</p>
                </div>
                <p className="text-xs text-slate-600">
                  {language === "ur"
                    ? "اگر جج کسی گواہ کا اہم ترین بیان یا رپورٹر کی برآمدگی ملزم کے سامنے 342 کے سوالنامے میں نہیں رکھتا، تو وہ ثبوت ملزم کو سزا دینے کے لیے استعمال نہیں ہو سکتا۔"
                    : "If a medical report or recovery is omitted from the 342 questionnaire, the defense can argue at final arguments that such omitted piece of evidence must be excluded from judicial consideration."}
                </p>
              </div>
            </div>

            {/* Trial Workflow Progression Bar */}
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-600 flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-700" />
                Procedural Location in Pakistani Criminal Trial
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2 text-[11px] font-bold text-center">
                <div className="p-2 bg-slate-200 text-slate-700 rounded-lg opacity-75">FIR & Investigation</div>
                <div className="p-2 bg-slate-200 text-slate-700 rounded-lg opacity-75">Section 173 Challan</div>
                <div className="p-2 bg-slate-200 text-slate-700 rounded-lg opacity-75">Cognizance & Charge</div>
                <div className="p-2 bg-slate-200 text-slate-700 rounded-lg opacity-75">Prosecution Evidence</div>
                <div className="p-2 bg-amber-400 text-slate-950 rounded-lg ring-2 ring-amber-500 shadow-sm flex items-center justify-center gap-1">
                  <UserCheck className="w-3.5 h-3.5" /> Stage 17: 342 & Defence
                </div>
                <div className="p-2 bg-slate-200 text-slate-600 rounded-lg opacity-75">Arguments & Judgment</div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ACCUSED IS NOT A PROSECUTION WITNESS */}
        {activeTab === "accused_vs_pw" && (
          <div className="space-y-6">
            <div className="border border-blue-200 bg-blue-50/60 rounded-xl p-5 space-y-3">
              <h3 className="text-base font-bold text-blue-950 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-700" />
                Accused Is NOT a Prosecution Witness & Right Against Self-Incrimination
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Under Article 13(b) of the Constitution of Pakistan, 1973, no person accused of an offence shall be compelled to be a witness against himself.
                The statutory examination under Section 342 CrPC is an opportunity for explanation, NOT ordinary prosecution evidence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                <div className="flex items-center gap-2 text-xs font-black uppercase text-blue-800">
                  <UserCheck className="w-4 h-4 text-blue-600" />
                  1. Accused (Sec 342)
                </div>
                <ul className="text-xs text-slate-600 space-y-1.5">
                  <li>• Examined by Judge without oath.</li>
                  <li>• Cannot be cross-examined by prosecutor.</li>
                  <li>• Answers serve to explain incriminating evidence.</li>
                  <li>• Cannot be punished for false answers.</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                <div className="flex items-center gap-2 text-xs font-black uppercase text-slate-800">
                  <Users className="w-4 h-4 text-slate-600" />
                  2. Prosecution Witness (PW)
                </div>
                <ul className="text-xs text-slate-600 space-y-1.5">
                  <li>• Takes oath before testifying.</li>
                  <li>• Examined-in-chief by Prosecutor.</li>
                  <li>• Mandatory Cross-Examination by Defence Counsel.</li>
                  <li>• Subject to perjury laws (Sec 193 PPC) if lying.</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                <div className="flex items-center gap-2 text-xs font-black uppercase text-amber-800">
                  <Scale className="w-4 h-4 text-amber-600" />
                  3. Defence Witness (DW)
                </div>
                <ul className="text-xs text-slate-600 space-y-1.5">
                  <li>• Takes oath before giving testimony.</li>
                  <li>• Examined-in-chief by Defence Counsel.</li>
                  <li>• Cross-examined by Public Prosecutor.</li>
                  <li>• Called voluntarily by accused to support defence.</li>
                </ul>
              </div>
            </div>

            {/* Accused's Statutory Right to Defend */}
            <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-slate-50">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Accused's Constitutional & Procedural Scope of Defence
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-700">
                <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                  <span className="font-bold text-slate-900">1. Explain Incriminating Evidence</span>
                  <p className="text-slate-600">Provide natural, innocent explanations for recoveries, presence near scene, or enmity with complainant.</p>
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                  <span className="font-bold text-slate-900">2. Challenge Prosecution Evidence</span>
                  <p className="text-slate-600">Expose contradictions between 161 statements and court testimonies during cross-examination.</p>
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                  <span className="font-bold text-slate-900">3. Call Defence Witnesses (DWs)</span>
                  <p className="text-slate-600">Request court summons under Sec 265-F(7) / 244(2) CrPC for alibi or expert witnesses.</p>
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                  <span className="font-bold text-slate-900">4. Produce Defence Documents</span>
                  <p className="text-slate-600">Submit attendance logs, medical records, ticket stubs, CCTV footage, or bank statements.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DEFENCE EVIDENCE & SEC 340(2) CrPC */}
        {activeTab === "defence_evidence" && (
          <div className="space-y-6">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-600 text-white rounded-lg">
                  <Scale className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    What is Defence Evidence? (Sec 340(2) & Sec 265-F(4) Cr.P.C.)
                  </h3>
                  <p className="text-xs text-slate-600">
                    Defence evidence consists of oral witness testimonies (DWs) or documentary exhibits produced by the accused to disprove the prosecution charge or raise reasonable doubt.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <BookMarked className="w-4 h-4 text-blue-700" />
                  Option for Sworn Statement under Section 340(2) CrPC
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Under Section 340(2) Cr.P.C., the accused person is a competent witness for defence and may give evidence on oath in disproof of the charges.
                </p>
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-slate-800 space-y-1">
                  <p className="font-bold text-amber-900">Critical Tactical Difference:</p>
                  <p>• If accused chooses to testify under <strong>340(2) CrPC</strong>, they take an oath and MUST face cross-examination by the Public Prosecutor.</p>
                  <p>• Their sworn testimony becomes substantive evidence subject to perjury penalties if false.</p>
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-indigo-700" />
                  Summonsing Defence Witnesses (Sec 265-F(7) / Sec 244(2) CrPC)
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  If the accused intends to produce defence witnesses or documents, they submit a written application to the Court under Section 265-F(7) CrPC (Sessions) or Section 244(2) CrPC (Magistrate).
                </p>
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-950 space-y-1">
                  <p className="font-bold">Court Discretion Rule:</p>
                  <p>The Court must issue summonses to defence witnesses unless it considers that the application is made for the purpose of vexation, delay, or defeating the ends of justice.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: DEFENCE WITNESSES (DWs) */}
        {activeTab === "defence_witnesses" && (
          <div className="space-y-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-600" />
                Who Can Be a Defence Witness (DW)?
              </h3>
              <p className="text-xs text-slate-600">
                A Defence Witness (DW) is any person produced by the defence to give oral testimony under oath supporting the accused's innocence, alibi, or good character.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold rounded">Category 1</span>
                <h4 className="text-xs font-bold text-slate-900">Alibi Witness</h4>
                <p className="text-[11px] text-slate-600">Co-worker, family member, or hotel manager testifying that accused was physically present elsewhere during the crime time.</p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded">Category 2</span>
                <h4 className="text-xs font-bold text-slate-900">Official / Record Witness</h4>
                <p className="text-[11px] text-slate-600">Bank officer, NADRA official, hospital record keeper, or cellular company Nodal Officer producing official logs.</p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded">Category 3</span>
                <h4 className="text-xs font-bold text-slate-900">Expert Witness</h4>
                <p className="text-[11px] text-slate-600">Private handwriting expert, ballistic consultant, or medical doctor called to contradict prosecution expert findings.</p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                <span className="px-2 py-0.5 bg-purple-100 text-purple-800 text-[10px] font-bold rounded">Category 4</span>
                <h4 className="text-xs font-bold text-slate-900">Independent Eye-Witness</h4>
                <p className="text-[11px] text-slate-600">Neutral shopkeeper or resident of the spot who testifies that the alleged incident occurred differently or accused was absent.</p>
              </div>
            </div>

            {/* Steps in Examining a Defence Witness */}
            <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-700" />
                Three Examination Stages for Defence Witnesses (Art 132 QSO)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                  <span className="font-bold text-blue-900">Step 1: Examination-in-Chief</span>
                  <p className="text-slate-600">Defence lawyer questions DW under oath to state facts supporting defence line. No leading questions allowed without Court permission.</p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                  <span className="font-bold text-amber-900">Step 2: Prosecutor Cross-Exam</span>
                  <p className="text-slate-600">Public Prosecutor cross-examines DW to challenge credibility, expose relationship/bias, or uncover gaps in testimony.</p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                  <span className="font-bold text-emerald-900">Step 3: Re-Examination</span>
                  <p className="text-slate-600">Defence lawyer clarifies any ambiguous points or new matters brought out during prosecution's cross-examination.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: DEFENCE DOCUMENTS & MATERIAL */}
        {activeTab === "defence_documents" && (
          <div className="space-y-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" />
                Defence Documents & Proof Requirements
              </h3>
              <p className="text-xs text-slate-600">
                Documents produced by defence (Exhibits Ex. D1, Ex. D2) must comply with standard rules of relevancy, admissibility, and formal proof under Qanun-e-Shahadat Order, 1984.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-emerald-600" />
                  Common Admissible Defence Material
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0"></span>
                    <span><strong>Official Records:</strong> Passport entry/exit stamps, NADRA family registration certificates, police Roznamcha entries.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0"></span>
                    <span><strong>Employment / Attendance Logs:</strong> Biometric attendance records, official duty rosters, office dispatch registers.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0"></span>
                    <span><strong>Medical Records:</strong> Emergency admission register, OPD slips, private hospital certificates disproving presence.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0"></span>
                    <span><strong>Electronic / Digital Data (Art 164 QSO):</strong> CCTV footage, CDR (Call Detail Record), WhatsApp chats certified under Art 164.</span>
                  </li>
                </ul>
              </div>

              <div className="border border-amber-200 bg-amber-50/50 rounded-xl p-5 space-y-3">
                <h4 className="text-sm font-bold text-amber-950 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-700" />
                  Golden Rule: Production ≠ Automated Proof
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Merely placing a document on the court file or attaching it to a statement does NOT automatically prove its contents in a Pakistani court trial.
                </p>
                <div className="p-3 bg-white border border-amber-200 rounded-lg text-xs text-slate-800 space-y-1">
                  <p className="font-bold text-slate-900">Proof Requirement:</p>
                  <p>The author, issuer, or record-keeper must be examined in court to prove execution, signature, and contents under Articles 72-79 QSO 1984.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: COMPARISON TABLE - 342 STATEMENT VS DEFENCE EVIDENCE */}
        {activeTab === "comparison_table" && (
          <div className="space-y-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-2">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-5 h-5 text-blue-700" />
                Comparison Matrix: Section 342 Statement vs Defence Evidence
              </h3>
              <p className="text-xs text-slate-600">
                Clear legal distinction between the unsworn statutory examination of the accused and voluntary Defence Evidence.
              </p>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white font-bold">
                    <th className="p-3 border.b border-slate-700">Legal Feature</th>
                    <th className="p-3 border-b border-slate-700 text-amber-300">Section 342 Statement</th>
                    <th className="p-3 border-b border-slate-700 text-emerald-300">Defence Evidence (Sec 340(2) / DWs)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Legal Provision</td>
                    <td className="p-3">Section 342 Cr.P.C.</td>
                    <td className="p-3">Sec 340(2), 265-F(4), 244(2) Cr.P.C.</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Administration of Oath</td>
                    <td className="p-3 font-semibold text-red-700">NO Oath administered (Unsworn)</td>
                    <td className="p-3 font-semibold text-emerald-700">YES, on Oath (Sworn testimony)</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Who Initiates / Questions</td>
                    <td className="p-3">Court / Trial Judge puts questions</td>
                    <td className="p-3">Defence Lawyer examines DWs / Accused</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Cross-Examination</td>
                    <td className="p-3 font-semibold text-red-700">NO Cross-Examination permitted</td>
                    <td className="p-3 font-semibold text-emerald-700">YES, Prosecutor cross-examines</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Evidentiary Value</td>
                    <td className="p-3">Explanatory / Consideration material</td>
                    <td className="p-3">Substantive Evidence on record</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Penalty for False Answers</td>
                    <td className="p-3 font-semibold text-blue-700">Not liable to punishment (Sec 342(2))</td>
                    <td className="p-3 font-semibold text-red-700">Liable for Perjury (Sec 193 PPC) if lying on oath</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Mandatory / Voluntary</td>
                    <td className="p-3 font-semibold text-amber-700">Mandatory duty of Court</td>
                    <td className="p-3 font-semibold text-blue-700">Voluntary right of Accused</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 7: ALIBI & RECOGNIZED LEGAL DEFENCES */}
        {activeTab === "alibi_defences" && (
          <div className="space-y-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-2">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-red-700" />
                Plea of Alibi & Recognized Legal Defences in Pakistan
              </h3>
              <p className="text-xs text-slate-600">
                Informational overview of general and special legal defences recognized under Pakistani statutory law and court precedents.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Plea of Alibi */}
              <div className="border border-amber-300 bg-amber-50/60 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-700" />
                    Plea of Alibi (Article 11 QSO 1984)
                  </h4>
                  <span className="px-2 py-0.5 bg-amber-200 text-amber-900 font-bold text-[10px] rounded">Art 11 QSO</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  "Alibi" is a Latin term meaning "elsewhere". Under Article 11 of Qanun-e-Shahadat Order 1984, the plea of alibi means that the accused was physically present at another place so far distant from the crime scene that participation was impossible.
                </p>
                <div className="p-3 bg-white border border-amber-200 rounded-lg text-xs space-y-1">
                  <p className="font-bold text-amber-950">Proof Requirements:</p>
                  <p className="text-slate-700">• Must be raised at earliest opportunity (e.g., during investigation or 342 statement).</p>
                  <p className="text-slate-700">• Supported by solid documentary evidence (CCTV, airport departure, hospital record) or credible DWs.</p>
                </div>
              </div>

              {/* Other PPC Recognized Defences */}
              <div className="border border-slate-200 bg-white rounded-xl p-5 space-y-3">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Scale className="w-4 h-4 text-blue-700" />
                  Other Statutory Defences (PPC & General Exceptions)
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="p-2 bg-slate-50 rounded border border-slate-200">
                    <strong>Right of Private Defence (Sec 96-106 PPC):</strong> Accused acted to protect body or property against imminent unlawful harm.
                  </li>
                  <li className="p-2 bg-slate-50 rounded border border-slate-200">
                    <strong>Mistaken Identity / Misidentification:</strong> Crime occurred in darkness or mass brawl where complainant misidentified accused.
                  </li>
                  <li className="p-2 bg-slate-50 rounded border border-slate-200">
                    <strong>Lack of Mens Rea / Accident (Sec 80 PPC):</strong> Act was committed by accident or misfortune without criminal intention.
                  </li>
                  <li className="p-2 bg-slate-50 rounded border border-slate-200">
                    <strong>False Implication / Enmity:</strong> Offence never occurred or complainant falsely nominated accused due to prior civil/land rivalry.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 8: BURDEN OF PROOF & NO DEFENCE EVIDENCE */}
        {activeTab === "burden_proof" && (
          <div className="space-y-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-2">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-600" />
                Burden of Proof & What If Accused Produces No Defence Evidence?
              </h3>
              <p className="text-xs text-slate-600">
                Understanding why defence evidence is NOT compulsory and how burden of proof remains on the prosecution.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Defence Evidence Is NOT Mandatory
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  The accused is under NO legal obligation to produce defence witnesses or testify on oath. An accused person can simply state in Section 342:
                </p>
                <div className="p-3 bg-slate-100 border border-slate-300 rounded-lg text-xs italic text-slate-800">
                  "I am innocent. The prosecution witnesses are interested and false. I do not wish to produce defence evidence."
                </div>
                <p className="text-xs text-slate-600">
                  If prosecution evidence suffers from material contradictions, delays, or lack of corroboration, the defence can win the case purely on argument.
                </p>
              </div>

              <div className="border border-blue-200 bg-blue-50/50 rounded-xl p-5 space-y-3">
                <h4 className="text-sm font-bold text-blue-950 flex items-center gap-2">
                  <Scale className="w-4 h-4 text-blue-700" />
                  Fundamental Evidentiary Rules
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                    <span><strong>Presumption of Innocence:</strong> Every accused person is presumed innocent until proven guilty beyond reasonable doubt.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                    <span><strong>Prosecution Burden Never Shifts:</strong> The prosecution must stand on its own legs and cannot derive advantage from defence weaknesses.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                    <span><strong>Benefit of Doubt:</strong> If a single circumstance creates reasonable doubt, the benefit MUST go to the accused as a matter of right.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 9: ROLES & MISCONCEPTIONS */}
        {activeTab === "roles_misconceptions" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Police Role */}
              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-slate-700" />
                  Police & IO Perspective During Defence Stage
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li>• Police / IO does NOT control or dictate the accused's 342 statement or defence.</li>
                  <li>• Police cannot force accused to produce or withhold defence witnesses.</li>
                  <li>• If Court summons IO as a defence witness or calls official police records (Roznamcha/Case Diary), IO must appear impartially.</li>
                  <li>• Judicial trial is strictly controlled by the Trial Judge, not police.</li>
                </ul>
              </div>

              {/* Prosecution Role */}
              <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Scale className="w-4 h-4 text-blue-700" />
                  Public Prosecutor's Role During Defence Stage
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li>• Prosecutor represents the State and cross-examines DWs to test credibility.</li>
                  <li>• Prosecutor cannot shift the legal burden of proof onto the accused.</li>
                  <li>• Prosecutor must act as an officer of the Court, ensuring fair trial under Article 10-A.</li>
                </ul>
              </div>
            </div>

            {/* 8 Common Misconceptions */}
            <div className="border border-red-200 bg-red-50/30 rounded-xl p-5 space-y-4">
              <h4 className="text-sm font-bold text-red-900 flex items-center gap-2">
                <XCircle className="w-4 h-4 text-red-600" />
                8 Common Legal Misconceptions & Correct Legal Position
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {[
                  {
                    myth: "Accused must always produce defence evidence.",
                    truth: "False. Defence evidence is voluntary. Accused can rely on prosecution weaknesses."
                  },
                  {
                    myth: "Accused statement under 342 is witness testimony.",
                    truth: "False. 342 statement is unsworn explanatory material, not sworn testimony."
                  },
                  {
                    myth: "Accused automatically becomes a prosecution witness.",
                    truth: "False. Constitution Art 13(b) prohibits compelling accused to witness against self."
                  },
                  {
                    myth: "If accused remains silent, guilt is automatically proved.",
                    truth: "False. Silence or refusal to answer cannot be sole basis of conviction."
                  },
                  {
                    myth: "Defence evidence automatically creates reasonable doubt.",
                    truth: "False. Court evaluates DW credibility just like PW credibility."
                  },
                  {
                    myth: "Plea of alibi is accepted merely because accused claims it.",
                    truth: "False. Alibi must be proved with convincing evidence by defence."
                  },
                  {
                    myth: "Police can dictate the accused's defence line.",
                    truth: "False. Court alone conducts 342 examination; police have no role."
                  },
                  {
                    myth: "Statement of accused equals a confession.",
                    truth: "False. Denying allegations or offering innocent explanation is not a confession."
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

        {/* TAB 10: PRACTICAL EXAMPLES & TRIAL READINESS CHECKLIST */}
        {activeTab === "examples_checklist" && (
          <div className="space-y-6">
            {/* 5 Practical Examples */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-700" />
                5 Practical Pakistani Court Examples
              </h3>

              <div className="flex gap-2 overflow-x-auto pb-2">
                {[
                  "Ex 1: Incriminating Circumstance Explanation",
                  "Ex 2: No Defence Evidence Case",
                  "Ex 3: Producing Defence Witness (DW)",
                  "Ex 4: Documentary Defence Material",
                  "Ex 5: Alibi Defence under Art 11 QSO"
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
              <div className="p-5 border border-slate-200 bg-slate-50 rounded-xl space-y-3">
                {activeExampleIndex === 0 && (
                  <div className="space-y-2 text-xs">
                    <h4 className="font-bold text-blue-900 text-sm">Example 1: Incriminating Recovery Explanation in 342 Statement</h4>
                    <p className="text-slate-700"><strong>Scenario:</strong> Prosecution alleged a pistol was recovered from accused's house under Section 103 CrPC. In 342 statement, Judge asks: "It has come in evidence that Ex. P1 pistol was recovered from your room. What do you say?"</p>
                    <p className="text-slate-700"><strong>Accused Explanation:</strong> "I am innocent. The police planted the un-licensed weapon during an illegal night raid without local witnesses. I filed a petition under Sec 22-A against SHO prior to FIR."</p>
                    <p className="text-slate-600"><strong>Court Consideration:</strong> Court compares 342 answer with cross-examination of recovery witnesses. Since no independent local witnesses were associated under Sec 103, recovery becomes doubtful.</p>
                  </div>
                )}

                {activeExampleIndex === 1 && (
                  <div className="space-y-2 text-xs">
                    <h4 className="font-bold text-blue-900 text-sm">Example 2: Accused Denies Allegations & Produces No Defence Witnesses</h4>
                    <p className="text-slate-700"><strong>Scenario:</strong> In a 489-F PPC bounced cheque case, prosecution eye-witnesses gave contradictory dates regarding cheque delivery. In 342 statement, accused denies giving cheque for debt.</p>
                    <p className="text-slate-700"><strong>Accused Strategy:</strong> Accused states: "I do not wish to give evidence on oath or produce DWs. The cheque was lost and reported in Roznamcha."</p>
                    <p className="text-slate-600"><strong>Court Consideration:</strong> Court holds that since prosecution failed to prove consideration beyond doubt, accused is acquitted without needing defence evidence.</p>
                  </div>
                )}

                {activeExampleIndex === 2 && (
                  <div className="space-y-2 text-xs">
                    <h4 className="font-bold text-blue-900 text-sm">Example 3: Accused Produces a Defence Witness (DW1)</h4>
                    <p className="text-slate-700"><strong>Scenario:</strong> Accused summoned DW1 (a shopkeeper adjacent to crime spot) under Section 265-F(7) CrPC.</p>
                    <p className="text-slate-700"><strong>Testimony:</strong> DW1 takes oath and testifies that complainant was injured in a motorcycle accident, not by accused's assault. Prosecutor cross-examines DW1.</p>
                    <p className="text-slate-600"><strong>Court Consideration:</strong> Court evaluates DW1's neutral standing. Combining DW1 testimony with medical officer's cross-examination, reasonable doubt is established.</p>
                  </div>
                )}

                {activeExampleIndex === 3 && (
                  <div className="space-y-2 text-xs">
                    <h4 className="font-bold text-blue-900 text-sm">Example 4: Documentary Defence Material (Biometric Attendance)</h4>
                    <p className="text-slate-700"><strong>Scenario:</strong> Complainant alleged accused committed robbery in Lahore at 10:00 AM. Accused was an employee at a government office in Rawalpindi.</p>
                    <p className="text-slate-700"><strong>Defence Action:</strong> Defence summons Departmental Nodal Officer with biometric attendance log and duty roster marked Ex. D1.</p>
                    <p className="text-slate-600"><strong>Court Consideration:</strong> Official biometric record disproves physical presence in Lahore, establishing complete defence.</p>
                  </div>
                )}

                {activeExampleIndex === 4 && (
                  <div className="space-y-2 text-xs">
                    <h4 className="font-bold text-blue-900 text-sm">Example 5: Plea of Alibi under Article 11 QSO 1984</h4>
                    <p className="text-slate-700"><strong>Scenario:</strong> Accused charged under Section 302 PPC. Accused raised plea of alibi in 342 statement stating he was abroad in Dubai on the incident date.</p>
                    <p className="text-slate-700"><strong>Evidence Produced:</strong> Original Passport with FIA exit/entry stamps, airline boarding pass, and UAE visa verified by FIA immigration officer.</p>
                    <p className="text-slate-600"><strong>Court Consideration:</strong> Absolute physical impossibility of presence. Accused acquitted with honour.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Interactive Trial Readiness Checklist */}
            <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <ListChecks className="w-4 h-4 text-emerald-600" />
                  Trial Readiness Checklist: 342 Statement & Defence Evidence
                </h4>
                <span className="text-xs text-slate-500 font-medium">
                  {Object.values(checklist).filter(Boolean).length} / 12 Steps Ready
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                {[
                  { key: "chk1", label: "Verify Prosecution Evidence is formally closed before 342 examination." },
                  { key: "chk2", label: "Inspect 342 questionnaire to ensure all incriminating evidence is included." },
                  { key: "chk3", label: "Identify any un-put incriminating evidence for final argument objections." },
                  { key: "chk4", label: "Prepare natural, innocent explanation for every question posed." },
                  { key: "chk5", label: "Decide whether accused should testify on oath under Sec 340(2) CrPC." },
                  { key: "chk6", label: "Evaluate risks of prosecution cross-examination if 340(2) is opted." },
                  { key: "chk7", label: "Draft list of Defence Witnesses (DWs) with brief summary of testimony." },
                  { key: "chk8", label: "File written application under Sec 265-F(7) / 244(2) for DW summons." },
                  { key: "chk9", label: "Prepare documentary exhibits (Ex. D1, Ex. D2) with formal author witnesses." },
                  { key: "chk10", label: "If raising Alibi, ensure documentary proof under Art 11 QSO is attached." },
                  { key: "chk11", label: "Confirm burden of proof remains on prosecution beyond reasonable doubt." },
                  { key: "chk12", label: "Organize written arguments highlighting benefit of doubt grounds." }
                ].map((item) => (
                  <label
                    key={item.key}
                    onClick={() => toggleChecklistItem(item.key)}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer transition ${
                      checklist[item.key]
                        ? "bg-emerald-50/70 border-emerald-300 text-slate-900"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checklist[item.key]}
                      onChange={() => {}}
                      className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-[11px] leading-tight font-medium">{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Quick AI Prompts Bar */}
            <div className="border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50/60 rounded-xl p-5 space-y-3">
              <h4 className="text-xs font-black uppercase text-blue-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Ask PakGuide AI Assistant About Section 342 & Defence Evidence
              </h4>
              <div className="flex flex-wrap gap-2">
                {quickAiPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => onAskAi?.(prompt)}
                    className="px-3 py-1.5 bg-white hover:bg-blue-100 text-blue-900 text-xs font-semibold rounded-lg border border-blue-200 shadow-sm transition flex items-center gap-1.5 text-left"
                  >
                    <span>{prompt}</span>
                    <ArrowRight className="w-3 h-3 text-blue-600 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
