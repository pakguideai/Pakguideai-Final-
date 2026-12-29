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
  Microscope,
  UserCheck,
  Layers,
  Zap,
  Activity,
  FileCode,
  ListChecks,
  Eye,
  Building,
  Award,
  BookMarked
} from "lucide-react";

interface ProsecutionEvidenceModuleProps {
  language?: "en" | "ur" | "roman";
  onNavigateToLaw?: (lawId: string) => void;
  onAskAi?: (prompt: string) => void;
}

export const ProsecutionEvidenceModule: React.FC<ProsecutionEvidenceModuleProps> = ({
  language = "en",
  onNavigateToLaw,
  onAskAi
}) => {
  const [activeTab, setActiveTab] = useState<
    "overview" | "witnesses" | "examinations" | "statements" | "forensic" | "io_witness" | "legal_principles" | "flow_checklist" | "examples" | "misconceptions"
  >("overview");

  // Checklist state for practical interactive checklist
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    item1: true,
    item2: true,
    item3: false,
    item4: true,
    item5: false,
    item6: false,
    item7: false,
    item8: false,
    item9: true,
    item10: false,
    item11: false,
    item12: false
  });

  const toggleChecklistItem = (key: string) => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const [activeExampleIndex, setActiveExampleIndex] = useState<number>(0);

  // Quick AI Prompts
  const quickAiPrompts = [
    "What is prosecution evidence under Section 265-F CrPC?",
    "What is the difference between Examination-in-Chief and Cross-Examination?",
    "Is a Section 161 CrPC statement substantive evidence in Court?",
    "How to confront a witness with contradictions under Article 140 QSO 1984?",
    "What happens when a prosecution witness turns hostile in Pakistan?"
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden my-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 text-white p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-md flex items-center gap-1 shadow-sm">
                <Gavel className="w-3.5 h-3.5" /> Stage 16 Module
              </span>
              <span className="px-3 py-1 bg-blue-800/80 text-blue-100 font-semibold text-xs rounded-md border border-blue-600/40">
                Sec 244 & 265-F Cr.P.C. | Qanun-e-Shahadat 1984
              </span>
              <span className="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-300 font-medium text-xs rounded-full border border-emerald-500/30">
                Pakistan Jurisdiction Only
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-3">
              <Users className="w-7 h-7 text-amber-400" />
              Prosecution Evidence & Examination of Witnesses
            </h2>
            <p className="text-sm md:text-base text-blue-100/90 max-w-3xl leading-relaxed">
              {language === "ur"
                ? "استغاثہ کی شہادت، گواہان کے بیانات (معائنہِ اول)، وکیلِ صفائی کی جرح (Cross-Examination)، اور قانونِ شہادت آرڈر 1984 کی روشنی میں عدالتی کارروائی کا تفصیلی گائیڈ۔"
                : language === "roman"
                ? "Istighasa ki Shahadat, PWs ke bayanat, Jarah (Cross-Examination), aur Qanun-e-Shahadat 1984 ke tehat adalti karwai ka mukammal guide."
                : "Complete legal guide to Prosecution Evidence, witness statements (Examination-in-Chief), Defence Cross-Examination (Jarah), and evidentiary principles under Cr.P.C. & Qanun-e-Shahadat Order, 1984."}
            </p>
          </div>

          <div className="shrink-0 flex flex-col gap-2">
            <button
              onClick={() => onNavigateToLaw?.("crpc-sec-265f")}
              className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold rounded-xl shadow transition flex items-center justify-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>{language === "ur" ? "دفعہ 265-F پڑھیں" : "View Sec 265-F CrPC"}</span>
            </button>
            <button
              onClick={() => onNavigateToLaw?.("qso-art-132")}
              className="px-4 py-2 bg-blue-800/90 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 border border-blue-600/50"
            >
              <Scale className="w-4 h-4 text-amber-300" />
              <span>{language === "ur" ? "آرٹیکل 132 QSO دیکھیں" : "View Art 132 QSO"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-slate-200 bg-slate-50/80 overflow-x-auto scrollbar-thin">
        <div className="flex items-center min-w-max px-4">
          {[
            { id: "overview", labelEn: "1. Overview & Concept", labelUr: "1. تعارف و مفهوم", icon: BookOpen },
            { id: "witnesses", labelEn: "2. Prosecution Witnesses", labelUr: "2. استغاثہ کے گواہان", icon: Users },
            { id: "examinations", labelEn: "3. Chief, Cross & Re-Exam", labelUr: "3. بیان، جرح و جائزہ", icon: Scale },
            { id: "statements", labelEn: "4. 161 vs 164 vs Evidence", labelUr: "4. 161، 164 اور شہادت", icon: FileText },
            { id: "forensic", labelEn: "5. Documents & Forensics", labelUr: "5. دستاویزی و میڈیکل ثبوت", icon: Microscope },
            { id: "io_witness", labelEn: "6. IO as Witness", labelUr: "6. تفتیشی افسر کا بیان", icon: UserCheck },
            { id: "legal_principles", labelEn: "7. Hostile, Contradictions & Proof", labelUr: "7. تضادات و بوجھِ اثبات", icon: AlertTriangle },
            { id: "flow_checklist", labelEn: "8. Flow & Checklist", labelUr: "8. عمل اور چیک لسٹ", icon: ListChecks },
            { id: "examples", labelEn: "9. Practical Examples", labelUr: "9. عملی مثالیں", icon: Activity },
            { id: "misconceptions", labelEn: "10. Misconceptions", labelUr: "10. غلط فہمیاں", icon: HelpCircle }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3.5 text-xs font-bold transition border-b-2 whitespace-nowrap ${
                  isActive
                    ? "border-blue-700 text-blue-900 bg-white"
                    : "border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100/60"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-blue-700" : "text-slate-400"}`} />
                <span>{language === "ur" ? tab.labelUr : tab.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Body */}
      <div className="p-6 md:p-8">
        {/* TAB 1: OVERVIEW & CONCEPT */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="bg-blue-50/70 rounded-xl p-5 border border-blue-200/80 space-y-3">
              <h3 className="text-lg font-bold text-blue-950 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-700" />
                {language === "ur" ? "استغاثہ کی شہادت کیا ہے؟" : "What is Prosecution Evidence?"}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {language === "ur"
                  ? "جب ملزم پر عدالت میں فردِ جرم (Charge) عائد کر دی جاتی ہے اور وہ صحتِ جرم سے انکار کرتا ہے، تو عدالتی ٹرائل کا سب سے اہم مرحلہ شروع ہوتا ہے جس میں استغاثہ (پراسیکیوشن) اپنے گواہان (Prosecution Witnesses - PWs) اور ثبوت عدالت میں پیش کرتا ہے۔"
                  : "After the Court formally frames the Charge under Section 242 or 265-D Cr.P.C. and the accused pleads 'Not Guilty', the trial enters the Prosecution Evidence stage. Under Section 244 (Magistrate Trial) or Section 265-F (Sessions Trial) Cr.P.C., the Prosecution holds the sole burden of producing all ocular, documentary, medical, and forensic evidence in open court to prove the allegations beyond reasonable doubt."}
              </p>
            </div>

            {/* Crucial Distinction Card */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50/60 rounded-xl p-5 border border-amber-200/90 space-y-4">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-base">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                <span>Crucial Legal Distinction: Police Investigation vs. Court Evidence</span>
              </div>
              <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
                A foundational principle of Pakistani criminal jurisprudence is that <strong>material collected during police investigation is NOT automatically substantive evidence before the Court</strong>.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="bg-white p-4 rounded-lg border border-amber-200 shadow-sm space-y-2">
                  <span className="px-2.5 py-0.5 bg-slate-100 text-slate-800 text-[11px] font-bold rounded uppercase">
                    Police Investigation Material
                  </span>
                  <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                    <li>Statements recorded by police under Section 161 Cr.P.C.</li>
                    <li>Police Case Diaries (Zimnis) under Section 172 Cr.P.C.</li>
                    <li>Police opinions in Section 173 Report (Challan).</li>
                    <li><em>Legal Status:</em> Non-substantive. Cannot be used to convict the accused; used only for confrontation or refreshing memory.</li>
                  </ul>
                </div>

                <div className="bg-white p-4 rounded-lg border border-emerald-200 shadow-sm space-y-2">
                  <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-900 text-[11px] font-bold rounded uppercase">
                    Substantive Court Evidence
                  </span>
                  <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                    <li>Witness testimony given under solemn oath before the Judge.</li>
                    <li>Subjected to adversarial Cross-Examination (Jarah) by Defence Counsel.</li>
                    <li>Formally marked Exhibits (Ex. P1 weapon, Ex. PA document).</li>
                    <li><em>Legal Status:</em> Substantive evidence upon which judicial judgment is rendered.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Key Roles in Recording Evidence */}
            <div className="space-y-3">
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-600" />
                Key Roles During Prosecution Evidence Stage
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-xs font-bold text-blue-900 block">Public Prosecutor</span>
                  <p className="text-xs text-slate-600">
                    Represents the State. Examines prosecution witnesses (PWs) through Examination-in-Chief and produces physical/documentary exhibits.
                  </p>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-xs font-bold text-indigo-900 block">Prosecution Witnesses (PWs)</span>
                  <p className="text-xs text-slate-600">
                    Complainants, eye-witnesses, recovery witnesses, medical doctors, and experts who testify on facts under oath.
                  </p>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-xs font-bold text-purple-900 block">Defence Counsel</span>
                  <p className="text-xs text-slate-600">
                    Conducts Cross-Examination (Jarah) to test witness credibility, expose contradictions with Section 161 statements, and establish innocence.
                  </p>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-xs font-bold text-emerald-900 block">Trial Court / Judge</span>
                  <p className="text-xs text-slate-600">
                    Records evidence verbatim under Section 356 Cr.P.C., rules on objections, maintains decorum, and protects witnesses from intimidation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PROSECUTION WITNESSES */}
        {activeTab === "witnesses" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-700" />
                Categories of Prosecution Witnesses (PWs) in Pakistan
              </h3>
              <p className="text-xs md:text-sm text-slate-600">
                In Pakistani trial practice, prosecution witnesses are assigned sequential numbers (PW-1, PW-2, PW-3...). Note that <strong>witness categories depend on case facts and do not form a mandatory universal list for every trial</strong>.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  code: "Complainant (Mustaghis)",
                  ur: "مدعیِ مقدمہ",
                  desc: "The person who lodged the FIR or filing complaint. Usually testifies as PW-1, narrating the incident and lodging of FIR.",
                  badge: "Primary Fact Witness"
                },
                {
                  code: "Eye-Witness (Chashmdid Gawah)",
                  ur: "چشم دید گواہ",
                  desc: "Persons who directly saw or heard the occurrence. Their ocular testimony forms the primary backbone of violent crime cases (PPC 302/324).",
                  badge: "Ocular Evidence"
                },
                {
                  code: "Recovery Witness (Mashir / Fard Witness)",
                  ur: "گواہِ برآمدگی / مشیر",
                  desc: "Attesting witness to the recovery memo (Fard-e-Mqbuzgi) under Section 103 Cr.P.C. for weapons, stolen property, or illicit items.",
                  badge: "Corroborative Evidence"
                },
                {
                  code: "Investigating Officer (IO / Taftishi)",
                  ur: "تفتیشی افسر",
                  desc: "Police officer who conducted investigation, inspected site, recorded 161 statements, dispatched parcels, and submitted Section 173 report.",
                  badge: "Procedural Witness"
                },
                {
                  code: "Medical Officer (Doctor)",
                  ur: "طبی افسر / لیڈی ڈاکٹر",
                  desc: "Doctor who conducted Medico-Legal Examination (MLC) of injured or Post-Mortem of deceased, producing formal medical reports.",
                  badge: "Medical Expert"
                },
                {
                  code: "PFSA / Forensic Expert",
                  ur: "فارنزک سائنسدان / ماہر",
                  desc: "Experts from Punjab Forensic Science Agency (PFSA) or chemical examiners testifying on DNA, fingerprints, ballistics, or narcotics.",
                  badge: "Forensic Expert"
                },
                {
                  code: "Formal / Chain of Custody Witness",
                  ur: "فارمل گواہ / محرر",
                  desc: "Police Moharrir (Malkhana keeper) or constable who safely carried sealed parcels to PFSA, establishing un-tampered chain of custody.",
                  badge: "Chain of Custody"
                },
                {
                  code: "Record Keeper / Official Witness",
                  ur: "ریکارڈ کیپر / سرکاری افسر",
                  desc: "Bank officer, revenue official (Patwari for site plan), NADRA officer, or telecom nodal officer testifying on official documents.",
                  badge: "Documentary Proof"
                }
              ].map((w, idx) => (
                <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 hover:border-blue-300 transition">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900">{w.code}</span>
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-900 text-[10px] font-bold rounded">
                      {w.badge}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-blue-800 block">{w.ur}</span>
                  <p className="text-xs text-slate-600 leading-relaxed">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: CHIEF, CROSS & RE-EXAM */}
        {activeTab === "examinations" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Scale className="w-5 h-5 text-blue-700" />
                The Three Modes of Examination (Articles 132 & 133 QSO 1984)
              </h3>
              <p className="text-xs md:text-sm text-slate-600">
                Under Article 132 & 133 of Qanun-e-Shahadat Order, 1984, witness examination follows a strict statutory three-step sequence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Step 1: Chief */}
              <div className="p-5 bg-blue-50/60 rounded-xl border border-blue-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-blue-700 text-white font-bold text-xs rounded">Stage 1</span>
                  <span className="text-xs font-bold text-blue-900">معائنہِ اول</span>
                </div>
                <h4 className="font-bold text-base text-blue-950">Examination-in-Chief</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Conducted by Public Prosecutor. The witness narrates the facts under oath.
                </p>
                <div className="text-xs text-slate-600 space-y-1 bg-white p-3 rounded-lg border border-blue-100">
                  <p><strong>Leading Questions:</strong> Prohibited without leave of Court (Art 136 QSO).</p>
                  <p><strong>Exhibits:</strong> Documents/weapons are formally produced & marked (Ex. P1, Ex. PA).</p>
                </div>
              </div>

              {/* Step 2: Cross */}
              <div className="p-5 bg-purple-50/60 rounded-xl border border-purple-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-purple-700 text-white font-bold text-xs rounded">Stage 2</span>
                  <span className="text-xs font-bold text-purple-900">جرح (Jarah)</span>
                </div>
                <h4 className="font-bold text-base text-purple-950">Cross-Examination</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Conducted by Defence Counsel. Crucial tool to test credibility, discover bias, and expose contradictions.
                </p>
                <div className="text-xs text-slate-600 space-y-1 bg-white p-3 rounded-lg border border-purple-100">
                  <p><strong>Leading Questions:</strong> Fully permitted (Art 138 QSO).</p>
                  <p><strong>Scope:</strong> Not confined to facts testified in Chief; covers all relevant facts (Art 133 QSO).</p>
                </div>
              </div>

              {/* Step 3: Re-Exam */}
              <div className="p-5 bg-emerald-50/60 rounded-xl border border-emerald-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-emerald-700 text-white font-bold text-xs rounded">Stage 3</span>
                  <span className="text-xs font-bold text-emerald-900">دوبارہ معائنہ</span>
                </div>
                <h4 className="font-bold text-base text-emerald-950">Re-Examination</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Conducted by Public Prosecutor after Cross-Examination, if necessary.
                </p>
                <div className="text-xs text-slate-600 space-y-1 bg-white p-3 rounded-lg border border-emerald-100">
                  <p><strong>Purpose:</strong> Strictly limited to explaining matters referred to in Cross-Examination.</p>
                  <p><strong>New Matters:</strong> Cannot introduce new matters without explicit permission of Court.</p>
                </div>
              </div>
            </div>

            {/* Legal Limits on Cross-Examination */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Legal Limitations on Cross-Examination Under Qanun-e-Shahadat 1984
              </h4>
              <ul className="text-xs text-slate-600 space-y-1 list-disc pl-5">
                <li>Questions must be relevant to the matters in issue (Art 133 QSO).</li>
                <li>Indecent, scandalous, or insulting questions are forbidden unless going directly to facts in issue (Arts 146 & 147 QSO).</li>
                <li>Questions intended to annoy or needlessly offend the witness must be disallowed by Court (Art 148 QSO).</li>
              </ul>
            </div>
          </div>
        )}

        {/* TAB 4: 161 vs 164 vs COURT EVIDENCE */}
        {activeTab === "statements" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-700" />
                Witness Statement vs. Judicial Record vs. Court Evidence
              </h3>
              <p className="text-xs md:text-sm text-slate-600">
                Understanding the distinct legal hierarchy between police statements (161 CrPC), judicial Magistrate statements (164 CrPC), and substantive Court Evidence.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-300 text-slate-800">
                    <th className="p-3 font-bold">Feature</th>
                    <th className="p-3 font-bold">Sec 161 CrPC Statement</th>
                    <th className="p-3 font-bold">Sec 164 CrPC Statement</th>
                    <th className="p-3 font-bold">Court Trial Evidence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Recorded By</td>
                    <td className="p-3 text-slate-600">Police Officer during investigation</td>
                    <td className="p-3 text-slate-600">Judicial Magistrate</td>
                    <td className="p-3 text-slate-600">Trial Judge in open court</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Recorded On Oath?</td>
                    <td className="p-3 text-slate-600 font-bold text-rose-600">NO (Unsworn)</td>
                    <td className="p-3 text-slate-600 font-bold text-emerald-600">YES (Sworn)</td>
                    <td className="p-3 text-slate-600 font-bold text-emerald-600">YES (Sworn)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Cross-Examined?</td>
                    <td className="p-3 text-slate-600 font-bold text-rose-600">NO</td>
                    <td className="p-3 text-slate-600">Generally NO (at investigation stage)</td>
                    <td className="p-3 text-slate-600 font-bold text-emerald-600">YES (Mandatory)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Substantive Value?</td>
                    <td className="p-3 text-slate-600">
                      <span className="px-2 py-0.5 bg-rose-100 text-rose-800 font-bold rounded">NO SUBSTANTIVE VALUE</span>
                      <br />Used solely for confrontation under Art 140 QSO.
                    </td>
                    <td className="p-3 text-slate-600">
                      <span className="px-2 py-0.5 bg-amber-100 text-amber-900 font-bold rounded">SOLEMN RECORD</span>
                      <br />Corroborative & permanent record.
                    </td>
                    <td className="p-3 text-slate-600">
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-900 font-bold rounded">PRIMARY SUBSTANTIVE</span>
                      <br />Forms direct basis of conviction/acquittal.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Lawyer Impeachment Method</td>
                    <td className="p-3 text-slate-600">Confront witness with specific sentences in 161 statement during Jarah under Art 140 QSO.</td>
                    <td className="p-3 text-slate-600">Confront witness with sworn statement given before Magistrate.</td>
                    <td className="p-3 text-slate-600">Test veracity, demeanor, logic, and contradictions.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: DOCUMENTS & FORENSICS */}
        {activeTab === "forensic" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Microscope className="w-5 h-5 text-blue-700" />
                Documentary, Medical & Forensic Evidence
              </h3>
              <p className="text-xs md:text-sm text-slate-600">
                In addition to ocular witnesses, Pakistani trial courts examine documentary records and scientific forensic evidence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Documentary Evidence */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <h4 className="font-bold text-sm text-blue-900 flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-blue-700" />
                  Documentary Evidence & Marking Exhibits
                </h4>
                <ul className="text-xs text-slate-600 space-y-2">
                  <li className="flex items-start gap-1.5">
                    <ChevronRight className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                    <span><strong>FIR & Recovery Memos:</strong> Lodged FIR (Ex. PA), Fard-e-Mqbuzgi (Ex. PB) for recovered weapons/articles.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <ChevronRight className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                    <span><strong>Site Plan (Naqsha Mauqa):</strong> Drafted by Patwari or IO showing distances and position of witnesses/accused.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <ChevronRight className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                    <span><strong>Production vs Proving Contents:</strong> Merely producing a document does NOT prove its contents. The author/signatory must testify under oath.</span>
                  </li>
                </ul>
              </div>

              {/* Medical & Forensic Evidence */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <h4 className="font-bold text-sm text-indigo-900 flex items-center gap-2">
                  <Microscope className="w-4 h-4 text-indigo-700" />
                  Medical & Forensic Evidence (PFSA)
                </h4>
                <ul className="text-xs text-slate-600 space-y-2">
                  <li className="flex items-start gap-1.5">
                    <ChevronRight className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                    <span><strong>Medico-Legal & Post-Mortem:</strong> Medical Officer testifies on nature of injuries (PPC 337 series), weapon type, and cause of death.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <ChevronRight className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                    <span><strong>PFSA Reports:</strong> Punjab Forensic Science Agency reports on DNA, ballistics matching crime empty cartridges, fire-arm marks, and fingerprints.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <ChevronRight className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                    <span><strong>Article 59 QSO Expert Opinion:</strong> Forensic evidence is corroborative scientific expert opinion evaluated alongside ocular testimony.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: IO AS WITNESS */}
        {activeTab === "io_witness" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-blue-700" />
                Evidence of Investigating Officer (IO)
              </h3>
              <p className="text-xs md:text-sm text-slate-600">
                The Investigating Officer is a critical prosecution witness who connects the investigation trail, recoveries, and procedural documentation.
              </p>
            </div>

            <div className="bg-indigo-50/70 p-5 rounded-xl border border-indigo-200 space-y-3">
              <h4 className="font-bold text-sm text-indigo-950">Role & Scope of IO Testimony in Court</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                When the IO testifies in Court, he narrates the step-by-step chronology of the investigation: receiving FIR copy, visiting crime scene, preparing site plan, recording Section 161 statements, effecting recoveries under Section 103 Cr.P.C., arresting the accused, and dispatching crime parcels to PFSA.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-white p-3 rounded-lg border border-indigo-100 text-xs space-y-1">
                  <span className="font-bold text-indigo-900 block">Case Diaries (Zimnis)</span>
                  <p className="text-slate-600 text-[11px]">
                    Under Section 172 Cr.P.C., the IO may use police case diaries to refresh memory while testifying, but diaries are not substantive evidence.
                  </p>
                </div>

                <div className="bg-white p-3 rounded-lg border border-indigo-100 text-xs space-y-1">
                  <span className="font-bold text-indigo-900 block">Recoveries (Sec 103 CrPC)</span>
                  <p className="text-slate-600 text-[11px]">
                    IO must testify regarding recovery memo, location, attesting mashir witnesses, and un-tampered sealing of parcel.
                  </p>
                </div>

                <div className="bg-white p-3 rounded-lg border border-indigo-100 text-xs space-y-1">
                  <span className="font-bold text-indigo-900 block">Defence Cross-Exam</span>
                  <p className="text-slate-600 text-[11px]">
                    Defence lawyer questions IO on procedural flaws, delay in FIR, unsealed parcels, non-joining of private witnesses, and gaps in investigation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: HOSTILE, CONTRADICTIONS & PROOF */}
        {activeTab === "legal_principles" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-blue-700" />
                Hostile Witnesses, Contradictions & Burden of Proof
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Hostile Witness */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <span className="px-2 py-0.5 bg-rose-100 text-rose-800 font-bold text-[10px] rounded uppercase">
                  Article 150 QSO 1984
                </span>
                <h4 className="font-bold text-sm text-slate-900">Hostile / Unfavourable Witness</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  When a prosecution witness resiles (turns back) from their earlier statement, the Court under Article 150 QSO may permit the Prosecutor to cross-examine their own witness.
                </p>
                <div className="text-[11px] text-slate-500 bg-white p-2.5 rounded border border-slate-200">
                  <strong>Legal Effect:</strong> Hostile testimony is NOT automatically discarded completely. The Court can accept trustworthy parts corroborated by independent evidence.
                </div>
              </div>

              {/* Contradictions */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <span className="px-2 py-0.5 bg-amber-100 text-amber-800 font-bold text-[10px] rounded uppercase">
                  Article 140 QSO 1984
                </span>
                <h4 className="font-bold text-sm text-slate-900">Contradictions & Omissions</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Difference between court testimony and 161 statement. Under Article 140 QSO, defence counsel MUST confront the witness with the specific previous written portion during Jarah.
                </p>
                <div className="text-[11px] text-slate-500 bg-white p-2.5 rounded border border-slate-200">
                  <strong>Major Improvements:</strong> Unexplained material improvements created for the first time in Court erode witness credibility.
                </div>
              </div>

              {/* Burden of Proof */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold text-[10px] rounded uppercase">
                  Arts 117-121 QSO & Art 10A
                </span>
                <h4 className="font-bold text-sm text-slate-900">Burden & Benefit of Doubt</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Prosecution carries sole burden to prove guilt beyond reasonable doubt. The accused is presumed innocent until proven guilty under Article 10A Constitution.
                </p>
                <div className="text-[11px] text-slate-500 bg-white p-2.5 rounded border border-slate-200">
                  <strong>Benefit of Doubt:</strong> If any single reasonable doubt arises in prosecution evidence, benefit goes to the accused as a matter of right.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 8: FLOW & CHECKLIST */}
        {activeTab === "flow_checklist" && (
          <div className="space-y-6">
            {/* Practical Court Flowchart */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-5 h-5 text-blue-700" />
                Practical Trial Flowchart: From Charge to Closing Evidence
              </h3>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 p-4 bg-slate-900 text-white rounded-xl overflow-x-auto text-center text-xs font-semibold">
                <div className="p-2 bg-slate-800 rounded border border-slate-700">Framing of Charge</div>
                <ArrowRight className="w-4 h-4 text-amber-400 shrink-0 rotate-90 sm:rotate-0" />
                <div className="p-2 bg-slate-800 rounded border border-slate-700">Plea of Not Guilty</div>
                <ArrowRight className="w-4 h-4 text-amber-400 shrink-0 rotate-90 sm:rotate-0" />
                <div className="p-2 bg-blue-900 text-amber-300 rounded border border-blue-600 font-bold">Prosecution Evidence Opens</div>
                <ArrowRight className="w-4 h-4 text-amber-400 shrink-0 rotate-90 sm:rotate-0" />
                <div className="p-2 bg-slate-800 rounded border border-slate-700">PWs Examination & Jarah</div>
                <ArrowRight className="w-4 h-4 text-amber-400 shrink-0 rotate-90 sm:rotate-0" />
                <div className="p-2 bg-slate-800 rounded border border-slate-700">IO & Experts Testimony</div>
                <ArrowRight className="w-4 h-4 text-amber-400 shrink-0 rotate-90 sm:rotate-0" />
                <div className="p-2 bg-emerald-950 text-emerald-300 rounded border border-emerald-700 font-bold">Evidence Closes → 342 CrPC</div>
              </div>
            </div>

            {/* Practical Checklist */}
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-base text-slate-900 flex items-center gap-2">
                    <ListChecks className="w-5 h-5 text-blue-700" />
                    Investigation-to-Trial Evidence Readiness Checklist
                  </h4>
                  <p className="text-xs text-slate-600">
                    Practical operational checklist for Public Prosecutors, Defence Lawyers, and Investigating Officers.
                  </p>
                </div>
                <span className="px-3 py-1 bg-blue-100 text-blue-900 text-xs font-bold rounded-full">
                  {Object.values(checklist).filter(Boolean).length} / 12 Verified
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  { key: "item1", label: "Witness List Verified (Names & Complete Addresses in Sec 173 Report)" },
                  { key: "item2", label: "Witness Summons / Warrants Properly Served for Trial Dates" },
                  { key: "item3", label: "Section 161 Cr.P.C. Statements Available in File for Confrontation" },
                  { key: "item4", label: "Recovery Memos (Fard-e-Mqbuzgi) with Mashir Witness Signatures" },
                  { key: "item5", label: "Medico-Legal Certificate (MLC) / Post-Mortem Report on Record" },
                  { key: "item6", label: "PFSA Forensic Reports (DNA, Ballistics, Chemical) Received & Submitted" },
                  { key: "item7", label: "Material Objects (Weapons, Clothes, Parcels) Preserved in Malkhana" },
                  { key: "item8", label: "Chain of Custody Witnesses (Moharrir & Parcel Carrying Constable) Ready" },
                  { key: "item9", label: "Site Plan (Naqsha Mauqa) Drafted by Patwari / IO in File" },
                  { key: "item10", label: "Investigating Officer (IO) Prepared with Case Diary Record" },
                  { key: "item11", label: "Article 140 QSO Confrontation Sentences Pre-Marked by Defence Lawyer" },
                  { key: "item12", label: "Exhibits List Ready for Marking (Ex. P1, Ex. P2, Ex. PA...)" }
                ].map((item) => (
                  <label
                    key={item.key}
                    onClick={() => toggleChecklistItem(item.key)}
                    className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition select-none text-xs ${
                      checklist[item.key]
                        ? "bg-blue-50/80 border-blue-300 text-blue-950 font-medium"
                        : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100/50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checklist[item.key]}
                      onChange={() => {}}
                      className="mt-0.5 rounded text-blue-700 focus:ring-blue-500"
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 9: PRACTICAL EXAMPLES */}
        {activeTab === "examples" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-700" />
                5 Realistic Practical Trial Court Examples
              </h3>
              <p className="text-xs text-slate-600">
                Realistic courtroom scenarios illustrating witness examination, cross-examination, and expert testimony in Pakistani trial courts.
              </p>
            </div>

            {/* Example Selectors */}
            <div className="flex flex-wrap gap-2">
              {[
                "1. Eye-Witness Ocular Examination",
                "2. Medical Officer Expert Evidence",
                "3. IO Recovery & Parcel Custody",
                "4. Art 140 QSO Contradiction",
                "5. PFSA Forensic Expert Testimony"
              ].map((exTitle, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveExampleIndex(idx)}
                  className={`px-3 py-2 text-xs font-bold rounded-xl transition ${
                    activeExampleIndex === idx
                      ? "bg-blue-800 text-white shadow"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {exTitle}
                </button>
              ))}
            </div>

            {/* Selected Example Detail */}
            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
              {activeExampleIndex === 0 && (
                <div className="space-y-2">
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-900 font-bold text-[10px] rounded uppercase">
                    Scenario 1: Eye-Witness Ocular Testimony
                  </span>
                  <h4 className="font-bold text-base text-slate-900">Eye-Witness Examination & Cross-Examination on Distance & Source of Light</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong>Chief Examination:</strong> PW-2 testifies under oath: "I saw accused firing pistol at victim near shop at 9:00 PM."<br />
                    <strong>Defence Cross-Examination (Jarah):</strong> Defence lawyer questions: "Was it pitch dark? Where were you standing? What was the exact distance?" PW admits standing 80 feet away across a unlit alley. Defence counsel establishes doubt regarding visibility and identification at night without electricity.
                  </p>
                </div>
              )}

              {activeExampleIndex === 1 && (
                <div className="space-y-2">
                  <span className="px-2.5 py-0.5 bg-indigo-100 text-indigo-900 font-bold text-[10px] rounded uppercase">
                    Scenario 2: Medical Officer Evidence
                  </span>
                  <h4 className="font-bold text-base text-slate-900">Medical Officer Testifying on Injury & Weapon Conflict</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong>Chief Examination:</strong> Medical doctor produces MLC (Ex. PA) showing blunt weapon lacerated wound on victim's scalp.<br />
                    <strong>Defence Cross-Examination:</strong> Defence counsel asks: "Can a sharp hatchet produce a lacerated blunt wound with margins?" Doctor confirms: "No, sharp hatchet creates incised wound. This wound was caused by blunt weapon." Defence counsel uses this medical conflict to contradict prosecution's claim of sharp hatchet attack.
                  </p>
                </div>
              )}

              {activeExampleIndex === 2 && (
                <div className="space-y-2">
                  <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-900 font-bold text-[10px] rounded uppercase">
                    Scenario 3: Investigating Officer Recovery Testimony
                  </span>
                  <h4 className="font-bold text-base text-slate-900">IO Testifying on Recovery (Fard-e-Mqbuzgi) & Safe Parcel Transmission</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong>Chief Examination:</strong> IO testifies he recovered 30 bore pistol on accused's pointation, prepared recovery memo (Ex. PB), and sent parcel to PFSA.<br />
                    <strong>Defence Cross-Examination:</strong> Defence lawyer questions delay: "Recovery was made on 5th March, but parcel was dispatched to PFSA on 20th March. Who kept the key to Malkhana for 15 days?" IO's inability to account for delay creates doubt on parcel tampering.
                  </p>
                </div>
              )}

              {activeExampleIndex === 3 && (
                <div className="space-y-2">
                  <span className="px-2.5 py-0.5 bg-amber-100 text-amber-900 font-bold text-[10px] rounded uppercase">
                    Scenario 4: Article 140 QSO Contradiction
                  </span>
                  <h4 className="font-bold text-base text-slate-900">Confronting Witness with Section 161 Cr.P.C. Statement</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    In Court, PW-1 states accused fired 3 shots. In police statement (161 CrPC), PW-1 had stated accused fired 1 shot in the air.<br />
                    <strong>Article 140 QSO Procedure:</strong> Defence lawyer reads out the exact line from 161 statement and asks witness: "Did you state to police that accused fired 1 shot in air?" Witness answers "Yes/No". Defence lawyer gets the contradiction recorded verbatim to destroy witness credibility.
                  </p>
                </div>
              )}

              {activeExampleIndex === 4 && (
                <div className="space-y-2">
                  <span className="px-2.5 py-0.5 bg-purple-100 text-purple-900 font-bold text-[10px] rounded uppercase">
                    Scenario 5: PFSA Forensic Expert Evidence
                  </span>
                  <h4 className="font-bold text-base text-slate-900">PFSA Ballistic Expert Testifying on Crime Empty Match</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong>Chief Examination:</strong> PFSA Ballistics expert produces scientific report (Ex. PK) testifying that crime empty cartridge recovered from spot matched test firings from pistol.<br />
                    <strong>Defence Cross-Examination:</strong> Defence lawyer questions whether crime empty was sent to PFSA BEFORE pistol was recovered. If crime empty was sent AFTER pistol recovery, weapon plant doubt is established.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 10: MISCONCEPTIONS */}
        {activeTab === "misconceptions" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-blue-700" />
                8 Common Legal Misconceptions Clarified
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  m: "❌ Misconception: The FIR itself automatically proves the criminal charge.",
                  c: "✅ Reality: FIR is merely an initial information report lodged under Sec 154 CrPC to set police machinery in motion. FIR is NOT substantive evidence in court."
                },
                {
                  m: "❌ Misconception: Police 161 statements are substantive court evidence.",
                  c: "✅ Reality: Statements recorded by police under Section 161 CrPC are unsworn and non-substantive. They are used ONLY for confronting witness contradictions under Art 140 QSO."
                },
                {
                  m: "❌ Misconception: Every document in police file automatically becomes evidence.",
                  c: "✅ Reality: Documents in police file are NOT evidence until formally produced, testified under oath by witness, and marked as Exhibits by Trial Court."
                },
                {
                  m: "❌ Misconception: Any contradiction automatically destroys the entire prosecution case.",
                  c: "✅ Reality: Trivial or minor discrepancies due to memory fade do not destroy case. Only material, foundational contradictions or improvements affect core truthfulness."
                },
                {
                  m: "❌ Misconception: If a witness turns hostile, their entire testimony is worthless.",
                  c: "✅ Reality: Under Pakistani law, hostile witness testimony is not completely discarded. Truthful parts corroborated by independent evidence can still be relied upon."
                },
                {
                  m: "❌ Misconception: Medical or forensic evidence alone is always conclusive proof.",
                  c: "✅ Reality: Medical/PFSA reports are opinion-based corroborative evidence. They must be evaluated alongside ocular testimony and surrounding circumstances."
                },
                {
                  m: "❌ Misconception: Police investigation and Court evidence are identical.",
                  c: "✅ Reality: Police investigation is administrative fact-finding; Court evidence is solemn judicial examination under oath subject to cross-examination."
                },
                {
                  m: "❌ Misconception: Cross-examination means the witness has been proven false.",
                  c: "✅ Reality: Cross-examination is the legal testing of witness statement. The Judge decides in final judgment whether testimony stood unshaken or failed."
                }
              ].map((item, idx) => (
                <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs">
                  <p className="font-bold text-rose-700">{item.m}</p>
                  <p className="text-slate-700 font-medium leading-relaxed">{item.c}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick AI Retrieval Assistant Footer */}
        <div className="mt-8 pt-6 border-t border-slate-200 bg-slate-50 rounded-2xl p-5 border shadow-inner space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" /> Ask PakGuide AI About Prosecution Evidence
            </span>
            <span className="text-[11px] text-slate-500">Source-Grounded Answers</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {quickAiPrompts.map((promptText, pIdx) => (
              <button
                key={pIdx}
                onClick={() => onAskAi?.(promptText)}
                className="px-3 py-1.5 bg-white hover:bg-blue-50 text-slate-800 text-xs font-medium rounded-lg border border-slate-200 hover:border-blue-300 transition text-left flex items-center gap-1"
              >
                <span>{promptText}</span>
                <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
