// PakGuide AI - Police Practical Work Educational Module Data
// IMPORTANT POLICY: Every document is strictly an Educational Sample Only.
// Contains zero real names, zero official copyrighted forms, zero real FIR numbers.

import { normalizeUrdu, normalizeUrduFuzzy } from "../utils/search";

export interface FieldExplanation {
  fieldId: string;
  fieldName: string;
  fieldNameUr: string;
  fieldNameRomanUr?: string;
  sampleValue: string;
  sampleValueUr: string;
  explanation: string;
  explanationUr: string;
  legalRequirement?: string;
  legalRequirementUr?: string;
  commonMistake?: string;
  commonMistakeUr?: string;
}

export interface PracticalMCQ {
  id: string;
  question: string;
  questionUr: string;
  options: string[];
  optionsUr: string[];
  answerIndex: number;
  explanation: string;
  explanationUr: string;
}

export interface PracticalDiagramNode {
  id: string;
  title: string;
  titleUr: string;
  description: string;
  descriptionUr: string;
  category?: string;
}

export interface PoliceTopSection {
  code: string; // e.g. "A", "B", ... "Q"
  id: string;
  title: string;
  titleUr: string;
  titleRomanUr: string;
  description: string;
  descriptionUr: string;
  jurisdiction: "Pakistan" | "Punjab, Pakistan";
  implementedDocIds: string[];
  plannedSubtopics: {
    title: string;
    titleUr: string;
    description: string;
    descriptionUr: string;
  }[];
}

export interface PolicePracticalDocument {
  id: string; // e.g., "fir-sample", "challan-173", "case-diary-zimni", "police-file-misl", etc.
  title: string;
  titleUr: string;
  titleRomanUr: string;
  category: "registration" | "investigation" | "evidence" | "custody" | "court_submission" | "office_work";
  jurisdiction?: "Pakistan" | "Punjab, Pakistan";
  purpose: string;
  purposeUr: string;
  purposeRomanUr?: string;
  whenUsed: string;
  whenUsedUr: string;
  whoPrepares: string;
  whoPreparesUr: string;
  responsibleRole?: string;
  responsibleRoleUr?: string;
  relevantLaw: string;
  relevantLawUr: string;
  relevantStatuteIds: string[]; // e.g., ["crpc-sec-154", "police-rule-24-1"]
  requiredDocuments?: string[];
  requiredDocumentsUr?: string[];

  lawVsPractice?: {
    law: string;
    lawUr: string;
    practice: string;
    practiceUr: string;
    checklist: string[];
    checklistUr?: string[];
    example: string;
    exampleUr: string;
  };

  stepByStepExplanation: {
    stepNumber: number;
    title: string;
    titleUr: string;
    detail: string;
    detailUr: string;
  }[];

  sampleFields: FieldExplanation[];

  sampleDocumentHeader: {
    officeTitle: string;
    officeTitleUr: string;
    formName: string;
    formNameUr: string;
    sampleReferenceNumber: string;
  };

  commonMistakes: {
    mistake: string;
    mistakeUr: string;
    impact: string;
    impactUr: string;
    correctionTip: string;
    correctionTipUr: string;
  }[];

  practicalTips: ({
    tip: string;
    tipUr: string;
  } | string)[];

  submodulesData?: {
    code: string;
    title: string;
    titleUr: string;
    content: string;
    contentUr: string;
    points?: string[];
    pointsUr?: string[];
  }[];

  responsibilityMatrix?: {
    action: string;
    actionUr: string;
    policeRole: string;
    policeRoleUr: string;
    ioRole: string;
    ioRoleUr: string;
    shoRole: string;
    shoRoleUr: string;
    magistrateRole: string;
    magistrateRoleUr: string;
    prosecutorRole: string;
    prosecutorRoleUr: string;
  }[];

  practicalScenarios?: {
    id: string;
    title: string;
    titleUr: string;
    facts: string;
    factsUr: string;
    legalIssue: string;
    legalIssueUr: string;
    correctProcedure: string;
    correctProcedureUr: string;
    policeDocumentation: string;
    policeDocumentationUr: string;
    courtDecision: string;
    courtDecisionUr: string;
  }[];

  diagrams?: {
    title: string;
    titleUr: string;
    nodes: PracticalDiagramNode[];
  };

  mcqs: PracticalMCQ[];

  relatedGuides: string[]; // IDs from guidesData
  relatedPoliceProcedure: string;
  relatedPoliceProcedureUr: string;
  relatedCourtProcedure: string;
  relatedCourtProcedureUr: string;

  keywords: string[];
}

export const POLICE_PRACTICAL_TOP_SECTIONS: PoliceTopSection[] = [
  {
    code: "A",
    id: "fir_complaint_handling",
    title: "FIR & Complaint Handling",
    titleUr: "ایف آئی آر اور درخواست (شکایت) کی باضابطہ کارروائی",
    titleRomanUr: "FIR aur Complaint Processing",
    description: "Practical handling of oral/written complaints, cognizable vs non-cognizable reports under Section 154/155 CrPC, and remedy for FIR refusal.",
    descriptionUr: "زبانی یا تحریری درخواستیں، دفعہ 154 اور 155 کے تحت کارروائی اور عدم اندراج کی صورت میں قانون چارہ جوئی۔",
    jurisdiction: "Pakistan",
    implementedDocIds: ["fir-vs-complaint-practical", "fir-sample"],
    plannedSubtopics: [
      { title: "Complaint vs FIR Legal Test", titleUr: "درخواست بمقابلہ ایف آئی آر کا قانونی معائنہ", description: "Verifying cognizability before registration", descriptionUr: "اندراج سے قبل جرم کی نوعیت جانچنا" },
      { title: "Non-Cognizable Information (Section 155 CrPC)", titleUr: "غیر قابلِ دست اندازی رپورٹ (دفعہ 155)", description: "Roznamcha entry & Magistrate direction", descriptionUr: "روزنامچہ اندراج اور مجسٹریٹ سے رجوع" },
      { title: "Remedies u/s 22-A / 22-B CrPC", titleUr: "دفعہ 22-A / 22-B کے تحت دائر درخواست", description: "Filing before Justice of Peace for FIR order", descriptionUr: "جسٹس آف پیس کے پاس درخواست برائے حکم ایف آئی آر" }
    ]
  },
  {
    code: "B",
    id: "investigation",
    title: "Investigation Workflow",
    titleUr: "تفتیش کا عمومی عملی طریقہ کار",
    titleRomanUr: "Investigation Procedure",
    description: "Chronological investigation roadmap from crime scene inspection, evidence securing, 161 statements to case file assembly.",
    descriptionUr: "موقع معائنہ سے لے کر ثبوتوں کے سیمپلنگ، 161 کے بیانات اور کیس ڈوسیئر کی تیاری تک مکمل عمل۔",
    jurisdiction: "Pakistan",
    implementedDocIds: ["investigation-basic-workflow-practical", "site-plan", "police-file-misl"],
    plannedSubtopics: [
      { title: "Crime Scene Inspection & Site Map", titleUr: "موقع معائنہ اور نقشہ موقع", description: "Drafting site plan with scale & witnesses", descriptionUr: "نقشہ موقع نفاذی انداز میں بنانا" },
      { title: "Investigation Team Roles (IO, Moharrir, Constable)", titleUr: "تفتیشی ٹیم کی ذمہ داریاں", description: "Distribution of duties during field work", descriptionUr: "کارروائی کے دوران فرائض کی تقسیم" }
    ]
  },
  {
    code: "C",
    id: "arrest_custody",
    title: "Arrest & Custody",
    titleUr: "گرفتاری، تحویل اور عدالتی ریمانڈ",
    titleRomanUr: "Giraftari aur Custody Master Guide",
    description: "Complete statutory & practical guide for arrest without warrant (Sec 54), warrant arrest (Sec 75-86), Fard Jama Talashi (Sec 51/52), constitutional rights (Art 10), 24-hr Magistrate production (Sec 61), physical remand (Sec 167), MLC, and safeguards for women & children.",
    descriptionUr: "بغیر وارنٹ گرفتاری (دفعہ 54)، وارنٹ گرفتاری (75-86)، فردِ جامع تلاشی (51/52)، آئینی حقوق (آرٹیکل 10)، ۲۴ گھنٹوں میں پیشی (61)، جسمانی ریمانڈ (167)، طبی معائنہ اور خواتین و بچوں کے قانونی تحفظات کا تفصیلی احاطہ۔",
    jurisdiction: "Pakistan",
    implementedDocIds: ["arrest-custody-guide", "arrest-memo", "remand-papers"],
    plannedSubtopics: [
      { title: "Basic Legal Framework & Authority for Arrest", titleUr: "گرفتاری کی بنیادی قانونی ساخت و اختیارات", description: "Sec 46, 54, 55 CrPC & constitutional limits", descriptionUr: "دفعہ 46، 54، 55 اور آئینی حدود" },
      { title: "Arrest Memo & Family Notification", titleUr: "فردِ گرفتاری و لواحقین کو فوری اطلاع", description: "Fard-e-Giraftari, Jama Talashi & Lockup Register No. 2", descriptionUr: "فردِ گرفتاری، جامع تلاشی اور رجسٹر نمبر 2" },
      { title: "Constitutional Safeguards & 24-Hour Production", titleUr: "آئینی ضمانتیں اور ۲۴ گھنٹوں میں عدالتی پیشی", description: "Articles 4, 9, 10, 10-A & Sec 61 CrPC compliance", descriptionUr: "آرٹیکلز 4، 9، 10 اور دفعہ 61 پر عملدرآمد" },
      { title: "Physical Remand u/s 167 CrPC vs Judicial Remand", titleUr: "جسمانی ریمانڈ بمقابلہ جوڈیشل ریمانڈ", description: "Magistrate oversight, Zimni requirements & 14-day limit", descriptionUr: "عدالتی جائزہ، ضمنی کی نقل اور قانونی حد" },
      { title: "Special Safeguards for Women & Children (JJSA 2018)", titleUr: "خواتین اور بچوں کی گرفتاری کے خصوصی تحفظات", description: "Sec 52 CrPC female search & Juvenile Justice System Act", descriptionUr: "دفعہ 52 کی تلاشی اور جؤنائل جسٹس ایکٹ" }
    ]
  },
  {
    code: "D",
    id: "search_recovery",
    title: "Search, Recovery & Evidence Handling",
    titleUr: "تلاشی، برآمدگی اور تحویلِ شواہد (مالِ مقدمہ)",
    titleRomanUr: "Search, Recovery & Evidence Master Guide",
    description: "Complete statutory & field guide for search with/without warrant (Sec 96, 98, 165 CrPC), house/personal search (Sec 51, 52, 102, 103 CrPC), Recovery & Seizure Memos (Fard-e-Maqboozgi u/Art 40 Qanun-e-Shahadat), independent witnesses, case property (Malkhana Reg 19 [Jurisdiction: Punjab, Pakistan]), chain of custody, PFSA forensic submission, and digital evidence handling (PECA 2016).",
    descriptionUr: "با وارنٹ و بغیر وارنٹ تلاشی (دفعات 96، 98، 165)، مکان و شخص تلاشی (دفعات 51، 52، 102، 103)، فردِ برآمدگی و مقبوضگی (آرٹیکل 40 قانونِ شہادت)، آزاد گواہان، مالِ مقدمہ و مالخانہ (رجسٹر 19)، چین آف کسٹڈی، پی ایف ایس اے فارنزک لیب اور ڈیجیٹل شواہد (پیکا ۲۰۱۶) کا مکمل احاطہ۔",
    jurisdiction: "Pakistan",
    implementedDocIds: ["search-recovery-guide", "recovery-memo"],
    plannedSubtopics: [
      { title: "Search Framework (Warrant vs Warrantless u/s 165 CrPC)", titleUr: "تلاشی کا قانون (با وارنٹ اور بغیر وارنٹ زیر دفعہ 165)", description: "Sec 96, 98, 102, 165 CrPC limits and mandatory grounds", descriptionUr: "دفعات 96، 98، 102، 165 کے تحت تلاشی کے ضوابط" },
      { title: "Search of Premises & Independent Witnesses u/s 103 CrPC", titleUr: "مکان کی تلاشی اور دفعہ 103 کے تحت مقامی معزز گواہان", description: "Sec 103 CrPC compliance, search memo & female privacy u/s 52", descriptionUr: "دفعہ 103 کے گواہان، فردِ تلاشی اور چادر و چار دیواری کا احترام" },
      { title: "Seizure, Recovery & Article 40 Qanun-e-Shahadat 1984", titleUr: "ضبطی، برآمدگی اور آرٹیکل 40 قانونِ شہادت ۱۹۸۴", description: "Fard Maqboozgi/Baramadgi drafting, disclosure statement & weapon recovery", descriptionUr: "فردِ برآمدگی کی تحریر، انکشاف کی روشنی میں آلہ قتل برآمدگی" },
      { title: "Case Property, Malkhana Register 19 & Chain of Custody", titleUr: "مالِ مقدمہ، مالخانہ رجسٹر 19 اور چین آف کسٹڈی", description: "Parcel sealing, Road Certificate, Moharrar custody & PFSA submission", descriptionUr: "پارسل مہر بندی، روڈ سرٹیفکیٹ، محرر کی ذمہ داری اور فارنزک لیب ارسالی" },
      { title: "Digital Evidence & Forensic Handling (PECA 2016 & CCTV)", titleUr: "ڈیجیٹل شواہد اور فارنزک کارروائی (پیکا ۲۰۱۶ و سی سی ٹی وی)", description: "Mobile devices, CCTV DVR preservation, hash value integrity & court admissibility", descriptionUr: "موبائل فون، سی سی ٹی وی ڈیوائسز، ہیش ویلیو کا تحفظ اور عدالتی قبولیت" }
    ]
  },
  {
    code: "E",
    id: "case_diary_zimni",
    title: "Case Diary / Zimni",
    titleUr: "کیس ڈائری (ضمنی نویسی)",
    titleRomanUr: "Case Diary / Zimni Writing",
    description: "Contemporaneous recording of daily investigation progress u/s 172 CrPC, structure of Zimni booklet, and legal limits.",
    descriptionUr: "دفعہ 172 کے تحت روزانہ کی تفتیشی کارروائی کا تحریری ریکارڈ اور ضمنی کے قانون حدود۔",
    jurisdiction: "Pakistan",
    implementedDocIds: ["case-diary-zimni-intro-practical", "case-diary-zimni"],
    plannedSubtopics: [
      { title: "Zimni Booklet Layout & Numbering", titleUr: "ضمنی بوکلیٹ کی ترتیب و نمبر شمار", description: "Carbon copy dispatch & preservation", descriptionUr: "نقل کا ارساال اور تحفظ" },
      { title: "Evidentiary Status u/s 172(2) CrPC", titleUr: "ضمنی کی عدالتی و ثبوتی حیثیت", description: "Aiding court vs inspection rights", descriptionUr: "عدالتی معاونت بمقابلہ معائنہ حق" }
    ]
  },
  {
    code: "F",
    id: "witness_statements",
    title: "Witness Statements (Sec 161 / 164 CrPC)",
    titleUr: "گواہان کے بیانات (دفعہ 161 اور 164 CrPC)",
    titleRomanUr: "Witness Statements 161/164",
    description: "Recording police statements u/s 161 CrPC without signature, and judicial confession/statement recording before Magistrate u/s 164 CrPC.",
    descriptionUr: "دفعہ 161 کے بیانات کا اندراج اور مجسٹریٹ کے سامنے دفعہ 164 کے تحت بیانات/اعترافِ جرم۔",
    jurisdiction: "Pakistan",
    implementedDocIds: ["io-opinion"],
    plannedSubtopics: [
      { title: "Section 161 CrPC Oral Statements", titleUr: "دفعہ 161 کے زبانی بیانات", description: "No signature rule & memory refreshing", descriptionUr: "غیر دستخط شدہ بیانات کا اصول" },
      { title: "Section 164 Judicial Confessions", titleUr: "دفعہ 164 کے عدالتی اعترافی بیانات", description: "Voluntary test & Magistrate warnings", descriptionUr: "رضاکارانہ تصدیق اور مجسٹریٹ تنبیہ" }
    ]
  },
  {
    code: "G",
    id: "identification_parade",
    title: "Identification Parade",
    titleUr: "شناختی پریڈ کا قانونی و عملی ضابطہ",
    titleRomanUr: "Shinaakhti Parade Procedure",
    description: "Conducting identification parade for unknown accused under supervision of Judicial Magistrate with dummy suspects.",
    descriptionUr: "مجسٹریٹ کی نگرانی میں نامعلوم ملزمان کی شناختی پریڈ کے ضروری ضوابط اور فارم۔",
    jurisdiction: "Pakistan",
    implementedDocIds: [],
    plannedSubtopics: [
      { title: "Magistrate Supervision Protocol", titleUr: "جوڈیشل مجسٹریٹ کے فرائض", description: "Mixing dummies & isolation of witnesses", descriptionUr: "مشابہ اشخاص کی شمولیت اور گواہوں کی علیحدگی" },
      { title: "Identification Memo (Fard Shinaakht)", titleUr: "فردِ شناختی پریڈ", description: "Recording exact features & role assigned", descriptionUr: "ملزم کی شناخت کا تفصیلی تحریری خاکہ" }
    ]
  },
  {
    code: "H",
    id: "case_property_malkhana",
    title: "Case Property & Malkhana",
    titleUr: "مالِ مقدمہ اور مالخانہ مینجمنٹ",
    titleRomanUr: "Maal-e-Muqadma aur Malkhana",
    description: "Deposit of weapons, cash, vehicles, and seized contraband into Station Register No. XIX (Malkhana) and safe custody chain.",
    descriptionUr: "برآمد شدہ اسلحہ، گاڑیاں اور اشیاء کا رجسٹر نمبر ۱۹ میں اندراج اور حفاظت۔",
    jurisdiction: "Pakistan",
    implementedDocIds: ["case-property-malkhana-guide"],
    plannedSubtopics: [
      { title: "Register No. 19 (Malkhana Register)", titleUr: "رجسٹر نمبر ۱۹ (مالخانہ رجسٹر)", description: "Item description & Moharrir responsibility", descriptionUr: "تفصیلاتِ مال اور محرر کی ذمہ داری" },
      { title: "Court Production & Superdari", titleUr: "عدالتی پیشی اور سپرداری", description: "Interim release of property to owner", descriptionUr: "مالِ مقدمہ کی مالک کو عارضی سپرداری" }
    ]
  },
  {
    code: "I",
    id: "medical_forensic",
    title: "Medical & Forensic Process",
    titleUr: "طبی معائنہ اور فارنزک سائنس ایجنسی (PFSA) کا طریقہ کار",
    titleRomanUr: "Medical & PFSA Forensic Process",
    description: "Dakhli chitti for Medico-Legal Certificate (MLC), post-mortem requests, and sending crime samples to Punjab Forensic Science Agency (PFSA).",
    descriptionUr: "میڈیکو لیگل، پوسٹ مارٹم اور پی ایف ایس اے کو کیمیائی / فارنزک سیمپل بھیجنے کا طریقہ۔",
    jurisdiction: "Punjab, Pakistan",
    implementedDocIds: ["medical-request"],
    plannedSubtopics: [
      { title: "Medico-Legal Certificate (MLC) Docket", titleUr: "میڈیکو لیگل ڈاکٹ کی تیاری", description: "Requesting MO/WMO for injury assessment", descriptionUr: "ڈاکٹر سے ضربات کا باقاعدہ معائنہ" },
      { title: "PFSA Evidence Parcel Dispatch", titleUr: "پی ایف ایس اے لیبارٹری کو پارسل ارسال", description: "Sealing, road certificate & dead-line compliance", descriptionUr: "پارسل سیلنگ اور روڈ سرٹیفکیٹ" }
    ]
  },
  {
    code: "J",
    id: "challan_173",
    title: "Challan / Section 173 Cr.P.C.",
    titleUr: "پولیس رپورٹ زیرِ دفعہ 173 CrPC (چالان)",
    titleRomanUr: "Police Report / Challan 173",
    description: "Compilation of 7-column final/interim Challan, prosecution scrutiny by DPP, and formal court submission.",
    descriptionUr: "۷ خانوں پر مشتمل حتمی و عبوری چالان، پراسیکیوشن جانچ اور عدالتی پیشی۔",
    jurisdiction: "Pakistan",
    implementedDocIds: ["police-report-173-practical", "challan-173"],
    plannedSubtopics: [
      { title: "7-Column Challan Layout", titleUr: "۷ خانوں والے چالان کا خاکہ", description: "Column 2 discharges & Column 3 accused", descriptionUr: "خانہ ۲ بے گناہ اور خانہ ۳ ملزمان" },
      { title: "Interim Challan Submission in 14 Days", titleUr: "۱۴ ایام کے اندر عبوری چالان", description: "Statutory 14-day rule u/s 173(1)", descriptionUr: "دفعہ 173(1) کی ۱۴ روزہ قانونی مدت" }
    ]
  },
  {
    code: "K",
    id: "court_coordination",
    title: "Court Proceedings Coordination",
    titleUr: "عدالتی کارروائی اور پولیس کورٹ لائزن",
    titleRomanUr: "Court Proceedings Coordination",
    description: "Naib Court duties, service of court summons/warrants, witness production on dates of hearing, and trial assistance.",
    descriptionUr: "نائب کورٹ کے فرائض، سمن / وارنٹ کی تعمیل اور گواہان کو عدالت میں پیش کرنا۔",
    jurisdiction: "Pakistan",
    implementedDocIds: ["court-file"],
    plannedSubtopics: [
      { title: "Role of Naib Court (Police Liaison)", titleUr: "نائب کورٹ پولیس کے فرائض", description: "Court diary management & file tracking", descriptionUr: "عدالتی ڈائری اور فائل کی مسلسل نگرانی" },
      { title: "Summon & Warrant Execution Report", titleUr: "سمن و وارنٹ تعمیلی رپورٹ", description: "Proper execution memo u/s 68-75 CrPC", descriptionUr: "دفعہ 68 تا 75 کے تحت قانونی تعمیل" }
    ]
  },
  {
    code: "L",
    id: "warrants_proclamations",
    title: "Warrants & Proclamations",
    titleUr: "وارنٹِ گرفتاری اور اشتہاری مجرم کی کارروائی",
    titleRomanUr: "Warrant & Proclaimed Offenders",
    description: "Execution of Bailable / Non-Bailable Warrants and proceedings u/s 87 & 88 CrPC to declare Proclaimed Offenders (PO).",
    descriptionUr: "قابلِ ضمانت/ناقابلِ ضمانت وارنٹ کی تعمیل اور دفعہ 87/88 کے تحت اشتہاری کی رقم۔",
    jurisdiction: "Pakistan",
    implementedDocIds: [],
    plannedSubtopics: [
      { title: "Section 87 CrPC Proclamation Notice", titleUr: "دفعہ 87 کے تحت اشہادِ اشتہاری", description: "30-day public notice posting", descriptionUr: "۳۰ روزہ عوامی اشتہار کی آمیزش" },
      { title: "Section 88 CrPC Property Attachment", titleUr: "دفعہ 88 کے تحت جائیداد کی قرقی", description: "Attaching PO's movable/immovable assets", descriptionUr: "روپوش ملزم کی منقولہ/غیر منقولہ جائیداد ضبط کرنا" }
    ]
  },
  {
    code: "M",
    id: "missing_kidnapping",
    title: "Missing / Kidnapping / Abduction Cases",
    titleUr: "مغوی / گمشدہ افراد اور اغوا کے مقدمات",
    titleRomanUr: "Mughwi aur Abduction Cases",
    description: "Immediate investigation steps for kidnapping u/s 365/365-A PPC, call record analysis (CDR), and recovery proceedings.",
    descriptionUr: "اغوا اور تاوان کے مقدمات کی ہنگامی تفتیش، سی ڈی آر تجزیہ اور مغوی کی برآمدگی۔",
    jurisdiction: "Pakistan",
    implementedDocIds: [],
    plannedSubtopics: [
      { title: "CDR & Geofencing Data Collection", titleUr: "سی ڈی آر اور جیو فینسنگ ڈیٹا", description: "Lawful acquisition of telecom data", descriptionUr: "قانونی طریقے سے ٹیلی کام ڈیٹا کا حصول" },
      { title: "Recovery Memo of Abducted Person", titleUr: "مغوی شخص کی برآمدگی رپورٹ", description: "Magistrate 164 statement & medical exam", descriptionUr: "مغوی کا طبی معائنہ اور 164 کا بیان" }
    ]
  },
  {
    code: "N",
    id: "women_child_cases",
    title: "Women & Child Related Cases",
    titleUr: "خواتین اور بچوں کے جرائم سے متعلق خاص ضوابط",
    titleRomanUr: "Women & Child Offences Procedure",
    description: "Special legal protections under Anti-Rape Act, Child Protection Act, female officer presence, and gender-sensitive interrogation.",
    descriptionUr: "زنانی انسپکٹر کی موجودگی، اینٹی ریپ ایکٹ اور صنفی حساسیت کے تحت تفتیشی ضوابط۔",
    jurisdiction: "Pakistan",
    implementedDocIds: [],
    plannedSubtopics: [
      { title: "Female IO / Escort Mandatory Presence", titleUr: "خاتون تفتیشی افسر/اہلکار کی شمولیت", description: "Statutory mandatory female presence during arrest/interrogation", descriptionUr: "خواتین کی گرفتاری/تفتیش میں لیڈی اہلکار کی قانونی پابندی" },
      { title: "Anti-Rape (Investigation & Trial) Act Compliance", titleUr: "اینٹی ریپ ایکٹ کی پاسداری", description: "Medico-legal DNA sampling within 24 hours", descriptionUr: "۲۴ گھنٹے کے اندر ڈی این اے سیمپلنگ" }
    ]
  },
  {
    code: "O",
    id: "police_documentation",
    title: "Police Documentation & Reports",
    titleUr: "پولیس فارمز، رجسٹرز اور رپورٹس کی تیاری",
    titleRomanUr: "Police Documentation & Reports",
    description: "Standard forms under Police Rules Chapter 24 & 25 (Register II, Register 19, Form 24.5, Form 25.56, Misl Index).",
    descriptionUr: "پولیس رولز کے باب ۲۴ اور ۲۵ کے تحت دفتری فارمز اور رجسٹرز کی صحیح رقم بندی۔",
    jurisdiction: "Pakistan",
    implementedDocIds: ["police-file-misl"],
    plannedSubtopics: [
      { title: "Station Register II (Roznamcha Register)", titleUr: "تھانہ رجسٹر نمبر ۲ (روزنامچہ)", description: "Standard layout & maintenance rules", descriptionUr: "بنیادی ساخت اور تحریر کے قوانین" },
      { title: "Inspection of Registers by Magistrate", titleUr: "مجسٹریٹ کی جانب سے رجسٹرز کا معائنہ", description: "Periodic judicial oversight of station books", descriptionUr: "عدالتی افسران کا سالانہ و ماہانہ معائنہ" }
    ]
  },
  {
    code: "P",
    id: "station_daily_work",
    title: "Police Station Daily Practical Work",
    titleUr: "تھانہ کی روزمرہ ڈیوٹی اور دفتری نظام",
    titleRomanUr: "Thana Daily Office Work",
    description: "Daily duties of SHO, Moharrir (Head Clerk), Duty Officer, lockup management (Hawalat), and arms room (Kot) audit.",
    descriptionUr: "ایس ایچ او، محرر اور ڈیوٹی افسر کے روزانہ کے کام، حوالات گنتی اور کوت چابی انتظام۔",
    jurisdiction: "Pakistan",
    implementedDocIds: ["daily-office-work"],
    plannedSubtopics: [
      { title: "Hawalat (Lockup) Strength & Audit", titleUr: "حوالاتِ تھانہ کی گنتی و صفائی", description: "Daily headcount entry in Roznamcha", descriptionUr: "روزنامچہ میں حوالات بندیاں کی گنتی" },
      { title: "Kot (Armory) Issue & Return Log", titleUr: "کوت سے اسلحہ کے اجرا و واپسی کا لاگ", description: "Ammunition accounting & weapon safety", descriptionUr: "اسلحہ و کارتوس کا باقاعدہ باضابطہ لاگ" }
    ]
  },
  {
    code: "Q",
    id: "investigation_quality",
    title: "Investigation Quality & Common Errors",
    titleUr: "تفتیش کے معیاری اصول اور عام سنگین غلطیاں",
    titleRomanUr: "Investigation Quality & Mistakes",
    description: "Analysis of fatal investigation errors that lead to acquittal in courts (defective recovery, missing 161 statements, delayed PFSA dispatch).",
    descriptionUr: "تفتیش کی وہ غلطیاں جن سے عدالت میں کیس خراب ہوتا ہے اور ملزم کو بریت ملتی ہے۔",
    jurisdiction: "Pakistan",
    implementedDocIds: [],
    plannedSubtopics: [
      { title: "Chain of Custody Failures", titleUr: "مالِ مقدمہ کی سنبھال میں ناکامی", description: "Unsealed parcels leading to doubt", descriptionUr: "بغیر سیل کے پارسلز پر عدالت کا شک" },
      { title: "Delay in 161 Statements & Chance Witnesses", titleUr: "بیانات میں تاخیر اور موقع کے گواہان", description: "Why delayed statements are rejected", descriptionUr: "تاخیر سے درج شدہ بیانات کی غیر موثریت" }
    ]
  }
];

export const policePracticalDocuments: PolicePracticalDocument[] = [
  // FOUNDATION GUIDE A: FIR vs Complaint — Practical Difference
  {
    id: "fir-vs-complaint-practical",
    title: "FIR vs Complaint — Practical Difference",
    titleUr: "ایف آئی آر بمقابلہ درخواست (شکایت) - عملی و قانونی فرق",
    titleRomanUr: "FIR aur Complaint / Darkhwast mein Practical Farq",
    category: "registration",
    jurisdiction: "Pakistan",
    purpose: "To explain the operational and legal distinction between a First Information Report (FIR) registered u/s 154 CrPC and a Criminal Complaint u/s 200 CrPC or Non-Cognizable report u/s 155 CrPC.",
    purposeUr: "ضابطہ فوجداری کی دفعہ 154 کے تحت ایف آئی آر اور دفعہ 200 (مستغیث) یا دفعہ 155 (غیر قابلِ دست اندازی رپورٹ) کے درمیان عملی و قانونی فرق واضح کرنا۔",
    purposeRomanUr: "FIR aur Complaint / Darkhwast mein qanooni aur amli farq samajhna.",
    whenUsed: "When deciding whether to approach a Police Station for cognizable FIR registration or file a direct private complaint / complaint before a Magistrate.",
    whenUsedUr: "کسی جرم کے بعد پولیس اسٹیشن رجوع کرنے یا براہِ راست عدالت میں خصوصی استغاثہ (Complaint) دائر کرنے کا فیصلہ کرتے وقت۔",
    whoPrepares: "Informant/Complainant, Police Station Officer (SHO/Duty Officer), or Magistrate/Advocate.",
    whoPreparesUr: "اطلاع دہندہ / مدعی، تھانہ کا محرر/ایس ایچ او، یا مجسٹریٹ/وکیل۔",
    responsibleRole: "Station House Officer (SHO) for FIR; Judicial Magistrate for Private Complaint",
    responsibleRoleUr: "ایس ایچ او (ایف آئی آر کے لیے)؛ جوڈیشل مجسٹریٹ (استغاثہ کے لیے)",
    relevantLaw: "Sections 154, 155, 190(1)(a), 200 CrPC & Police Rules 1934 Chapter 24",
    relevantLawUr: "ضابطہ فوجداری دفعات 154، 155، 190(1)(a)، 200 اور پولیس رولز ۱۹۳۴ باب ۲۴",
    relevantStatuteIds: ["crpc-sec-154", "crpc-sec-155", "crpc-sec-200", "police-rule-24-1"],
    requiredDocuments: ["Complainant CNIC Copy", "Written Complaint Application", "Medical/Damage Evidence (if applicable)", "Witness Contact Details"],
    requiredDocumentsUr: ["شناختی کارڈ کاپی مدعی", "تحریری درخواست/مضمون", "میڈیکل/نقصان کی سند", "گواہان کے رابطے"],

    lawVsPractice: {
      law: "STATUTORY LAW REQUIREMENT: Under Section 154 CrPC, police are legally obligated to record every information relating to a cognizable offence immediately in Register 24.5 without delay. Under Section 200 CrPC, a citizen can file a direct private complaint before a Magistrate.",
      lawUr: "قانونی تقاضا: دفعہ 154 ضابطہ فوجداری کے تحت پولیس پر لازم ہے کہ قابلِ دست اندازی جرم کی اطلاع ملتے ہی فوراً باقاعدہ ایف آئی آر درج کرے۔ جبکہ دفعہ 200 کے تحت شہری براہِ راست مجسٹریٹ کے پاس شکایت درج کرا سکتا ہے۔",
      practice: "COMMON POLICE PRACTICE: Police frequently conduct preliminary verification / inquiry (Tagging / Rapat) before lodging a formal FIR. In non-cognizable cases, police make a Roznamcha entry u/s 155 CrPC and direct the applicant to court.",
      practiceUr: "تھانہ جاتی عملی روایت: پولیس بعض اوقات ایف آئی آر درج کرنے سے قبل ابتدائی پڑتال کرتی ہے یا درخواست گزار کو روزنامچہ میں اندراج کے بعد مجسٹریٹ کے پاس جانے کا مشورہ دیتی ہے۔",
      checklist: [
        "Check whether alleged offence is Cognizable (police can arrest without warrant) or Non-Cognizable.",
        "Obtain Roznamcha entry receipt (Tag / Rapat Number) for every submitted written application at PS.",
        "Obtain a free copy of the FIR under Section 154 CrPC immediately upon registration.",
        "If police refuse FIR registration, file an application u/s 22-A / 22-B CrPC before Justice of Peace (Sessions Judge).",
        "Alternatively, file a direct Private Complaint u/s 200 CrPC before Judicial Magistrate."
      ],
      checklistUr: [
        "دیکھیں کہ آیا جرم قابلِ دست اندازی پولیس (Cognizable) ہے یا غیر قابلِ دست اندازی۔",
        "تھانے میں جمع کروائی گئی تحریری درخواست پر روزنامچہ ٹیگ/رپورٹ نمبر کا باقاعدہ ڈائری نمونہ حاصل کریں۔",
        "ایف آئی آر درج ہوتے ہی دفعہ 154 کے تحت بلا معاوضہ تصدیق شدہ نقل حاصل کریں۔",
        "ایف آئی آر نہ ملنے پر جسٹس آف پیس (سیشن جج) کے پاس دفعہ 22-A/22-B کی درخواست دائر کریں۔",
        "یا جوڈیشل مجسٹریٹ کے پاس براہِ راست دفعہ 200 کے تحت استغاثہ (Direct Complaint) دائر کریں۔"
      ],
      example: "SCENARIO A: Ali's house is burglarized (Cognizable offence u/s 380 PPC) -> Police must register FIR u/s 154 CrPC. SCENARIO B: Bilal receives a mild verbal abuse without breach of peace (Non-cognizable u/s 504 PPC) -> Police enters report in Roznamcha u/s 155 CrPC and directs Bilal to Judicial Magistrate.",
      exampleUr: "مثال ۱: علی کے گھر چوری ہوئی (دفعہ 380 تعزیرات پاکستان) -> پولیس دفعہ 154 کے تحت ایف آئی آر درج کرنے کی پابند ہے۔ مثال ۲: بلال کو گالی گلوچ دی گئی (غیر قابلِ دست اندازی) -> پولیس دفعہ 155 کے تحت روزنامچہ میں داخلہ کر کے بلال کو مجسٹریٹ کے پاس بھیجتی ہے۔"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Submitting Written / Oral Information at Police Station",
        titleUr: "تھانہ میں تحریری یا زبانی اطلاع پیش کرنا",
        detail: "The victim or informant submits the incident details to the Duty Officer at the Police Station.",
        detailUr: "متاثرہ شخص یا اطلاع دہندہ تھانہ کے ڈیوٹی افسر کے پاس واقعہ کی تفصیلات پیش کرتا ہے۔"
      },
      {
        stepNumber: 2,
        title: "Cognizability Assessment by SHO / Duty Officer",
        titleUr: "جرم قابلِ دست اندازی ہونے کا جائزہ",
        detail: "Police verifies if the facts disclose a Cognizable offence listed in CrPC Schedule II.",
        detailUr: "پولیس جائزہ لیتی ہے کہ آیا الزامات ضابطہ فوجداری کے شائڈول ۲ کے تحت قابلِ دست اندازی جرم ہیں۔"
      },
      {
        stepNumber: 3,
        title: "FIR Registration (Sec 154) vs Roznamcha Entry (Sec 155)",
        titleUr: "ایف آئی آر (دفعہ 154) بمقابلہ روزنامچہ رپورٹ (دفعہ 155)",
        detail: "If cognizable -> FIR Form 24.5 registered. If non-cognizable -> Logged in Roznamcha Register II u/s 155 CrPC.",
        detailUr: "قابلِ دست اندازی ہونے پر فارم 24.5 میں ایف آئی آر، جبکہ غیر قابلِ دست اندازی پر روزنامچہ میں رپورٹ درج ہوتی ہے۔"
      },
      {
        stepNumber: 4,
        title: "Remedies in Case of Police Refusal (Sec 22-A/22-B & Sec 200 CrPC)",
        titleUr: "ایف آئی آر نہ ہونے پر قانونی چارہ جوئی (دفعہ 22-A اور 200)",
        detail: "Application to Justice of Peace (Sessions Judge) u/s 22-A/22-B CrPC for FIR direction OR direct private complaint u/s 200 CrPC before Magistrate.",
        detailUr: "سیشن جج/جسٹس آف پیس کو دفعہ 22-A کے تحت درخواست یا مجسٹریٹ کے ہاں دفعہ 200 کا استغاثہ۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "fvc-1",
        fieldName: "Nature of Proceeding",
        fieldNameUr: "کارروائی کی نوعیت",
        sampleValue: "State Case (FIR) vs Private Complaint (Istaghasa u/s 200)",
        sampleValueUr: "سرکاری مقدمہ (ایف آئی آر) بمقابلہ نجٰی استغاثہ (دفعہ 200)",
        explanation: "In FIR, state prosecutes the accused. In private complaint, complainant manages trial.",
        explanationUr: "ایف آئی آر میں ریاست مدعی بنتی ہے، جبکہ استغاثہ میں مدعی خود وکیل کے ذریعے مقدمہ چلاتا ہے۔"
      }
    ],

    sampleDocumentHeader: {
      officeTitle: "POLICE STATION / COURT PROCEDURAL COMPARISON MODEL",
      officeTitleUr: "تھانہ و عدالتی کارروائی تقابلی ماڈل (تعلیمی نمونہ)",
      formName: "FIR (SEC 154) VS COMPLAINT (SEC 200 / SEC 155) COMPARISON",
      formNameUr: "ایف آئی آر (دفعہ 154) بمقابلہ درخواست/استغاثہ (دفعہ 200/155) تقابل",
      sampleReferenceNumber: "COMPARATIVE MODEL 2026-PAK"
    },

    commonMistakes: [
      {
        mistake: "Confusing a Police Diary Application Receipt with a Registered FIR",
        mistakeUr: "تھانے کی درخواست کی وصولی (رپورٹ) کو باقاعدہ ایف آئی آر سمجھنا",
        impact: "No criminal investigation or arrest occurs until FIR is registered in Form 24.5.",
        impactUr: "جب تک فارم 24.5 میں ایف آئی آر نہ کٹے، باقاعدہ چالان یا گرفتاری عمل میں نہیں آتی۔",
        correctionTip: "Always confirm FIR number (e.g., FIR No. 102/2026) printed on official 6-column sheet.",
        correctionTipUr: "ہمیشہ ۶ خانوں والے سرکاری سائز فارم پر درج مقدمہ نمبر کی تصدیق کریں۔"
      }
    ],

    practicalTips: [
      "A citizen has an absolute statutory right to receive a free copy of the FIR under Section 154 CrPC.",
      "In private complaints u/s 200 CrPC, Magistrate records complainant statement on oath before issuing court summons."
    ],

    mcqs: [
      {
        id: "fvc-mcq-1",
        question: "Under which section of CrPC is an FIR registered for cognizable offences?",
        questionUr: "قابلِ دست اندازی جرائم کے لیے ایف آئی آر کس دفعہ کے تحت درج کی جاتی ہے؟",
        options: ["Section 154 CrPC", "Section 155 CrPC", "Section 200 CrPC", "Section 161 CrPC"],
        optionsUr: ["دفعہ 154 CrPC", "دفعہ 155 CrPC", "دفعہ 200 CrPC", "دفعہ 161 CrPC"],
        answerIndex: 0,
        explanation: "Section 154 CrPC explicitly governs First Information Reports for cognizable crimes.",
        explanationUr: "دفعہ 154 صرف قابلِ دست اندازی جرائم کی پہلی اطلاع سے متعلق ہے۔"
      }
    ],

    relatedGuides: ["fir-guide", "police-investigation"],
    relatedPoliceProcedure: "Police Rules 1934 Chapter 24 (Registration of FIR & Roznamcha Entry)",
    relatedPoliceProcedureUr: "پولیس رولز ۱۹۳۴ باب ۲۴ (ایف آئی آر کا اندراج)",
    relatedCourtProcedure: "Justice of Peace orders FIR registration u/s 22-A CrPC or Magistrate takes direct cognizance u/s 190(1)(a) CrPC.",
    relatedCourtProcedureUr: "جسٹس آف پیس دفعہ 22-A کے تحت حکم دیتا ہے یا مجسٹریٹ دفعہ 190(1)(a) کے تحت براہِ راست نوٹس لیتا ہے۔",
    keywords: ["FIR vs complaint", "FIR aur complaint mein farq", "154 CrPC", "155 CrPC", "200 CrPC", "22-A 22-B", "cognizable", "non cognizable", "ایف آئی آر", "درخواست", "شکایت", "پولیس"]
  },

  // FOUNDATION GUIDE B: Investigation — Basic Workflow
  {
    id: "investigation-basic-workflow-practical",
    title: "Investigation — Basic Workflow",
    titleUr: "تفتیش کا بنیادی عملی طریقہ کار",
    titleRomanUr: "Investigation ka Basic Practical Procedure",
    category: "investigation",
    jurisdiction: "Pakistan",
    purpose: "To map out the practical step-by-step investigation sequence from FIR registration, crime scene inspection, evidence recovery to Section 173 report.",
    purposeUr: "ایف آئی آر کے اندراج سے لے کر چالان کی تیاری تک پولیس تفتیش کے تمام عملی مراحل کا خاکہ فراہم کرنا۔",
    purposeRomanUr: "FIR ke baad investigation ka pehla se aakhri step samajhna.",
    whenUsed: "Initiated immediately upon registration of an FIR or Magistrate order u/s 155(2) CrPC.",
    whenUsedUr: "ایف آئی آر کے اندراج کے فوری بعد یا مجسٹریٹ کے حکم کے تحت۔",
    whoPrepares: "Investigating Officer (IO - ASI, Sub-Inspector, or Inspector) with Police Investigation Team.",
    whoPreparesUr: "تفتیشی افسر (IO - اے ایس آئی، سب انسپکٹر یا انسپکٹر) بمع تفتیشی ٹیم۔",
    responsibleRole: "Investigating Officer (IO) under supervision of DSP / SP Investigation",
    responsibleRoleUr: "تفتیشی افسر با زیرِ نگرانی ڈی ایس پی / ایس پی تفتیش",
    relevantLaw: "Sections 156, 157, 160, 161, 164, 165, 167, 172, 173 CrPC & Police Rules Chapter 25",
    relevantLawUr: "ضابطہ فوجداری دفعات 156، 157، 160، 161، 164، 165، 167، 172، 173 اور پولیس رولز باب ۲۵",
    relevantStatuteIds: ["crpc-sec-156", "crpc-sec-157", "crpc-sec-161", "crpc-sec-172", "crpc-sec-173"],
    requiredDocuments: ["Original FIR Copy", "Site Plan (Naksha Moqa)", "Statements u/s 161 CrPC", "Recovery Memos (Fard Baramadgi)", "Case Diaries (Zimnis)", "PFSA / Medical Reports"],
    requiredDocumentsUr: ["اصل نقل ایف آئی آر", "نقشہ موقع", "بیانات زیرِ دفعہ 161", "فردِ برآمدگی/مقبوضگی", "کیس ضمنیاں", "فارنزک/میڈیکل رپورٹس"],

    lawVsPractice: {
      law: "STATUTORY LAW REQUIREMENT: CrPC mandates IO to proceed to crime scene, examine witnesses u/s 161 CrPC without taking signatures, seize physical evidence under Sec 103 CrPC, write daily Case Diaries u/s 172 CrPC, and submit report u/s 173 CrPC.",
      lawUr: "قانونی تقاضا: تفتیشی افسر موقع پر پہنچ کر جائزہ لے، 161 کے تحت گواہوں کے بیانات بلا دستخط ریکارڈ کرے، 103 کے تحت ثبوت ضبط کرے اور 172 کے تحت کیس ڈائری مرتب کرے۔",
      practice: "COMMON POLICE PRACTICE: IO visits crime scene, prepares rough sketch, calls witnesses to police station or spot, records 161 statements, arrests suspect if named, recovers crime weapon, sends samples to PFSA, and submits 173 Challan through Prosecution.",
      practiceUr: "تھانہ جاتی عملی روایت: تفتیشی موقع معائنہ کرتا ہے، گواہوں کے بیانات رقم کرتا ہے، ملزم کی گرفتاری ڈال کر مالِ مقدمہ برآمد کرتا ہے اور پی ایف ایس اے کو نمونے بھجوا کر چالان مرتب کرتا ہے۔",
      checklist: [
        "Was FIR dispatch entry made in Roznamcha before IO departed for Crime Scene?",
        "Was Crime Scene Inspection conducted & Site Map (Naksha Moqa) drafted with marginal witnesses?",
        "Were witness statements recorded under Sec 161 CrPC contemporaneously?",
        "Were physical recoveries documented with Fard Baramadgi u/s 103 CrPC in presence of two witnesses?",
        "Were Case Diaries (Zimnis) written daily and dispatched to supervisory officers?",
        "Were medical / forensic samples (PFSA) dispatched within statutory time frame?"
      ],
      checklistUr: [
        "کیا روانگی از تھانہ کی روپٹ روزنامچہ میں درج کی گئی؟",
        "کیا موقع معائنہ اور نقشہ موقع بلا تاخیر بنایا گیا؟",
        "کیا چشم دید گواہوں کے بیانات دفعہ 161 کے تحت ریکارڈ کیے گئے؟",
        "کیا برآمدگی پر دفعہ 103 کے تحت دو معزز گواہوں کی موجودگی میں فرد بنائی گئی؟",
        "کیا ضمنیاں (کیس ڈائری) روزانہ لکھی اور ارساال کی گئیں؟",
        "کیا فارنزک اور میڈیکل نمونے پی ایف ایس اے کو بروقت بھیجے گئے؟"
      ],
      example: "IN A ROBBERY CASE: IO proceeds to shop, collects finger impressions, drafts site plan, records shopkeeper 161 statement, arrests suspect based on CDR, recovers stolen cash & pistol via Recovery Memo, sends pistol to PFSA, and submits 173 Challan to Court.",
      exampleUr: "ڈکیتی کے مقدمے میں: تفتیشی دکان کا معائنہ کرتا ہے، نقشہ موقع بناتا ہے، دکاندار کا 161 کا بیان لیتا ہے، ملزم کو گرفتار کر کے مسروقہ رقم اور پسٹل کی فرد بناتا ہے اور پی ایف ایس اے رپورٹ کے بعد چالان داخل کرتا ہے۔"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Departure & Crime Scene Inspection (Naksha Moqa)",
        titleUr: "روانگی از تھانہ و موقع معائنہ (نقشہ موقع)",
        detail: "IO logs departure in Roznamcha, proceeds to spot, inspects scene, and drafts scaled site map.",
        detailUr: "تفتیشی روزنامچے میں روانگی درج کر کے موقع پر پہنچتا ہے اور نقشہ موقع تحریر کرتا ہے۔"
      },
      {
        stepNumber: 2,
        title: "Recording Witness Statements u/s 161 CrPC",
        titleUr: "گواہان کے بیانات (دفعہ 161 CrPC)",
        detail: "IO examines eye-witnesses and records oral statements u/s 161 CrPC (no signatures taken on 161 statements).",
        detailUr: "تفتیشی افسر گواہوں سے سوالات کر کے بیانات لکھتا ہے (دفعہ 161 کے بیانات پر گواہ کے دستخط نہیں ہوتے)۔"
      },
      {
        stepNumber: 3,
        title: "Search, Recovery & Seizure Memos u/s 103 CrPC",
        titleUr: "تلاشی و فردِ برآمدگی (دفعہ 103 CrPC)",
        detail: "Seizing crime weapons, contraband, or stolen property via Recovery Memo in presence of 2 respectable witnesses.",
        detailUr: "دو معزز گواہوں کی موجودگی میں آلہ قتل، مسروقہ مال یا برآمدی اشیاء کی فرد تیار کرنا۔"
      },
      {
        stepNumber: 4,
        title: "Arrest, Search Memo (Sec 51) & Physical Remand (Sec 167)",
        titleUr: "گرفتاری، فردِ تلاشی (دفعہ 51) اور جسمانی ریمانڈ (دفعہ 167)",
        detail: "Arresting suspect u/s 54 CrPC, conducting personal search u/s 51, and producing before Magistrate within 24 hours for remand u/s 167 CrPC.",
        detailUr: "ملزم کو گرفتار کر کے ۲۴ گھنٹے کے اندر مجسٹریٹ کے پیش کرنا اور دفعہ 167 کے تحت ریمانڈ حاصل کرنا۔"
      },
      {
        stepNumber: 5,
        title: "Daily Zimni Writing & Final 173 Report Submission",
        titleUr: "روزانہ کی ضمنی نویسی اور دفعہ 173 کی پولیس رپورٹ",
        detail: "Maintaining Case Diaries u/s 172 CrPC and submitting final 7-column Challan u/s 173 CrPC to Trial Court.",
        detailUr: "دفعہ 172 کے تحت ضمنیاں درج کرنا اور تفتیش مکمل ہونے پر دفعہ 173 کا چالان عدالت میں داخل کرنا۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "ibw-1",
        fieldName: "Primary Investigation Log",
        fieldNameUr: "بنیادی تفتیشی لاگ",
        sampleValue: "Case Diary (Zimni No. 1 to Final)",
        sampleValueUr: "کیس ڈائری (ضمنی نمبر ۱ تا حتمی)",
        explanation: "Chronological log documenting every investigation step.",
        explanationUr: "تفتیش کے ہر قدم کا وقتی اور باضابطہ ریکارڈ۔"
      }
    ],

    sampleDocumentHeader: {
      officeTitle: "POLICE INVESTIGATION WING WORKFLOW MODEL",
      officeTitleUr: "شعبہ تفتیش پولیس - بنیادی طریقہ کار (تعلیمی نمونہ)",
      formName: "CRIMINAL INVESTIGATION WORKFLOW ROADMAP",
      formNameUr: "فوجداری تفتیش کا بنیادی عملی روڈ میپ",
      sampleReferenceNumber: "INV-WORKFLOW-2026-PAK"
    },

    commonMistakes: [
      {
        mistake: "Unexplained Delay in Visiting Crime Scene",
        mistakeUr: "موقع معائنہ میں بغیر وجہ کے تاخیر",
        impact: "Destroys physical evidence and allows defense to argue site contamination.",
        impactUr: "موقع کا مواد خراب ہوتا ہے اور صفائی کو اعتراض کا موقع ملتا ہے۔",
        correctionTip: "Proceed to spot immediately upon FIR registration and document exact arrival timestamp.",
        correctionTipUr: "ایف آئی آر کے بعد فوراً موقع پر روانہ ہوں اور وقت کا اندراج کریں۔"
      }
    ],

    practicalTips: [
      "No statement recorded by police u/s 161 CrPC shall be signed by the person making it (Sec 162 CrPC).",
      "Police must produce arrested suspects before Magistrate within 24 hours excluding journey time."
    ],

    mcqs: [
      {
        id: "ibw-mcq-1",
        question: "Within how many hours must an arrested person be produced before a Magistrate under Pakistani law?",
        questionUr: "پاکستانی قانون کے تحت گرفتار ملزم کو کتنے گھنٹوں کے اندر مجسٹریٹ کے سامنے پیش کرنا لازمی ہے؟",
        options: ["Within 24 Hours", "Within 48 Hours", "Within 72 Hours", "No time limit"],
        optionsUr: ["۲۴ گھنٹے کے اندر", "۴۸ گھنٹے کے اندر", "۷۲ گھنٹے کے اندر", "کوئی وقت کی حد نہیں"],
        answerIndex: 0,
        explanation: "Article 10(2) of Constitution & Section 61/167 CrPC mandate production within 24 hours.",
        explanationUr: "آئین پاکستان اور دفعہ 61/167 کے تحت ۲۴ گھنٹے کے اندر پیشی لازمی ہے۔"
      }
    ],

    relatedGuides: ["police-investigation", "court-process"],
    relatedPoliceProcedure: "Police Rules Chapter 25 (Investigation Rules and Duties)",
    relatedPoliceProcedureUr: "پولیس رولز باب ۲۵ (تفتیش کے قواعد)",
    relatedCourtProcedure: "Magistrate supervises remand u/s 167 CrPC and takes cognizance u/s 190 CrPC upon 173 report.",
    relatedCourtProcedureUr: "مجسٹریٹ دفعہ 167 کا ریمانڈ دیتا ہے اور 173 رپورٹ پر دفعہ 190 کے تحت نوٹس لیتا ہے۔",
    keywords: ["investigation workflow", "investigation ka procedure", "police investigation", "156 CrPC", "161 CrPC", "site plan", "crime scene", "تفتیش", "موقع معائنہ", "ضمنی"]
  },

  // FOUNDATION GUIDE C: Case Diary / Zimni — Introduction
  {
    id: "case-diary-zimni-intro-practical",
    title: "Case Diary / Zimni — Introduction",
    titleUr: "کیس ڈائری / ضمنی - بنیادی معارف و طریقہ کار",
    titleRomanUr: "Case Diary / Zimni - Basic Intro & Rules",
    category: "investigation",
    jurisdiction: "Pakistan",
    purpose: "To explain the legal nature, daily maintenance rules, carbon dispatch process, and evidentiary restrictions of Case Diaries (Zimnis) under Section 172 CrPC.",
    purposeUr: "دفعہ 172 کے تحت کیس ڈائری (ضمنی) کی قانونی حیثیت، تحریر کے قواعد، اور عدالتی محدودات کا احاطہ۔",
    purposeRomanUr: "Zimni kya hoti hai, kaise likhi jati hai aur iski qanooni pehchan.",
    whenUsed: "Maintained daily during active police investigation for every action taken by the IO.",
    whenUsedUr: "ایف آئی آر کے بعد سے چالان جمع ہونے تک تفتیش کے روزانہ کے کارروائی کے دوران۔",
    whoPrepares: "Investigating Officer (IO).",
    whoPreparesUr: "تفتیشی افسر (IO)۔",
    responsibleRole: "Investigating Officer (IO) under supervisory review of DSP / SP Investigation",
    responsibleRoleUr: "تفتیشی افسر با زیرِ نگرانی ڈی ایس پی / ایس پی تفتیش",
    relevantLaw: "Section 172 Code of Criminal Procedure 1898 & Police Rules Chapter 25 Rule 25.53",
    relevantLawUr: "ضابطہ فوجداری دفعہ 172 اور پولیس رولز باب ۲۵ قانون ۲۵.۵۳",
    relevantStatuteIds: ["crpc-sec-172", "police-rule-25-1"],
    requiredDocuments: ["Zimni Booklet (Form 25.53)", "FIR Copy", "Dispatch Register Entry"],
    requiredDocumentsUr: ["ضمنی کاپی/رجسٹر فارم 25.53", "ایف آئی آر کاپی", "ڈسپیچ رجسٹر رپورٹ"],

    lawVsPractice: {
      law: "STATUTORY LAW REQUIREMENT: Section 172(1) CrPC obligates every police officer making an investigation to enter his proceedings day by day in a diary setting forth time, places visited, and statement summaries. Sec 172(2) specifies that Zimnis are NOT substantive evidence and accused cannot inspect them as of right.",
      lawUr: "قانونی تقاضا: دفعہ 172(1) کے تحت تفتیشی روزانہ کی کارروائی ڈائری میں وقت اور مقامات کے ساتھ درج کرے گا۔ دفعہ 172(2) واضح کرتی ہے کہ ضمنی باقاعدہ شہادت نہیں ہے اور ملزم کو اسے دیکھنے کا خود بخود حق حاصل نہیں۔",
      practice: "COMMON POLICE PRACTICE: Zimnis are written in multi-copy booklet forms. Original Zimni remains in the police case file, while carbon copies are dispatched daily to the Sub-Divisional Officer (DSP/SP) and kept sealed for Court inspection.",
      practiceUr: "تھانہ جاتی عملی روایت: ضمنی کاربن کاپیز کی صورت میں لکھی جاتی ہے۔ اصل ضمنی پولیس فائل میں رہتی ہے جبکہ کاپیاں ڈی ایس پی/ایس پی کو بھیجی جاتی ہیں۔",
      checklist: [
        "Are Zimnis numbered sequentially without skipping (Zimni No. 1, 2, 3...)?",
        "Does the entry specify exact starting and closing timestamps of the day's inquiry?",
        "Are the details of places visited, statements taken, and property seized accurately logged?",
        "Is the carbon copy dispatched on the same day to the supervisory officer?",
        "Are confidential intelligence leads kept separate from witness statements?"
      ],
      checklistUr: [
        "کیا ضمنیاں مسلسل نمبرشمار (ضمنی ۱، ۲، ۳...) کے ساتھ درج ہیں؟",
        "کیا دن کے اغاز اور اختتام کا منٹوں کے ساتھ وقت درج ہے؟",
        "کیا مقامات کا دورہ، گواہوں کے بيانات اور برآمدی اشیاء کی تفصیل درج ہے؟",
        "کیا کاربن کاپی اسی دن اعلیٰ افسران کو ارسال کی گئی؟",
        "کیا خفیہ معلومات کو باقاعدہ بیانات سے الگ رکھا گیا؟"
      ],
      example: "IO OPENS ZIMNI NO. 1: '15-Mar-2026, 15:30 Hrs: Received FIR No. 102/2026. Logged departure in Roznamcha Rapat No. 12. Reached crime scene at 16:00 hrs with Constable...'",
      exampleUr: "ضمنی نمبر ۱ کا نمونہ: '۱۵ مارچ ۲۰۲۶، بوقت ۱۵:۳۰ بجے: ایف آئی آر موصول ہوئی۔ روزنامچہ روپٹ ۱۲ درج کر کے روانہ ہوا۔ ۱۶:۰۰ بجے موقع پر پہنچ کر تفتیش شروع کی...'"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Opening Header & Chronological Timestamp",
        titleUr: "ابتدائی سرخی اور لائیو وقت کا اندراج",
        detail: "Every Zimni opens with Zimni number, FIR reference, exact date, hour, and location where action started.",
        detailUr: "ہر ضمنی کا آغاز نمبر شمار، مقدمہ حوالہ، دقیق وقت، تاریخ اور جگہ سے ہوتا ہے۔"
      },
      {
        stepNumber: 2,
        title: "Detailed Narrative of Proceedings",
        titleUr: "دن بھر کی کارروائی کا تحریری احوال",
        detail: "Describes places visited, physical observations, witness interrogations, and evidence collection.",
        detailUr: "موقع معائنہ، نظر آنے والے حالات، گواہوں کی تفتیش اور برآمدگی کی تفصیل لکھی جاتی ہے۔"
      },
      {
        stepNumber: 3,
        title: "Closing Timestamp & Signature of IO",
        titleUr: "اختتامی وقت اور تفتیشی کے دستخط",
        detail: "Zimni closes with exact time when IO suspended/concluded the day's investigation.",
        detailUr: "تفتیشی دن کا کام ختم ہونے کا منٹوں میں وقت درج کر کے دستخط اور عہدہ رقم کرتا ہے۔"
      },
      {
        stepNumber: 4,
        title: "Carbon Copy Dispatch & Preservation",
        titleUr: "کاربن کاپی کی اعلیٰ افسران کو روانگی",
        detail: "Dispatched to DSP/SP Investigation for oversight and sealed for Court production.",
        detailUr: "کاپی نگرانی کے لیے ڈی ایس پی/ایس پی کو بھیجی جاتی ہے اور عدالت کے لیے محفوظ رکھی جاتی ہے۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "cdz-1",
        fieldName: "Zimni Sequential Number",
        fieldNameUr: "ضمنی کا باقاعدہ نمبر شمار",
        sampleValue: "Zimni No. 01, Zimni No. 02, Zimni No. 03...",
        sampleValueUr: "ضمنی نمبر ۱، ضمنی نمبر ۲، ضمنی نمبر ۳...",
        explanation: "Maintains chronological order of investigation.",
        explanationUr: "تفتیش کا مسلسل وقتی ریکارڈ۔"
      }
    ],

    sampleDocumentHeader: {
      officeTitle: "POLICE INVESTIGATION WING - CASE DIARY (ZIMNI) MODEL",
      officeTitleUr: "شعبہ تفتیش پولیس - کیس ڈائری (ضمنی) تعلیمی ماڈل",
      formName: "CASE DIARY UNDER SECTION 172 CrPC (FORM 25.53)",
      formNameUr: "کیس ڈائری (ضمنی) زیرِ دفعہ 172 ضابطہ فوجداری (فارم 25.53)",
      sampleReferenceNumber: "ZIMNI-MODEL-2026-PAK"
    },

    commonMistakes: [
      {
        mistake: "Writing Post-Dated or Consolidated Zimnis (Writing multiple days at once)",
        mistakeUr: "ایک سے زائد دنوں کی ضمنیاں ایک ہی وقت میں تحریر کرنا (تاخیری ضمنی)",
        impact: "Trial Court rejects the credibility of Zimnis if not written contemporaneously.",
        impactUr: "عدالت تاخیر سے لکھی گئی ضمنی کی سچائی پر اعتبار ختم کر دیتی ہے۔",
        correctionTip: "Write Zimnis in real-time on the spot as investigation events occur.",
        correctionTipUr: "ضمنی ہمیشہ موقع پر اور اسی روز رقم کریں۔"
      }
    ],

    practicalTips: [
      "Under Section 172(2) CrPC, neither the accused nor his agents are entitled to call for or inspect Case Diaries.",
      "The Court may call for Case Diaries not as evidence, but to aid it in an inquiry or trial."
    ],

    mcqs: [
      {
        id: "cdz-mcq-1",
        question: "Does the accused have an absolute statutory right to inspect police Zimnis under Sec 172 CrPC?",
        questionUr: "کیا ملزم کو دفعہ 172 CrPC کے تحت پولیس ضمنیاں دیکھنے کا خود بخود قانونی حق حاصل ہے؟",
        options: ["No, prohibited u/s 172(2) CrPC", "Yes, always allowed", "Only in theft cases", "Only with SHO permission"],
        optionsUr: ["نہیں، دفعہ 172(2) ممانعت کرتی ہے", "جی ہاں، ہمیشہ اجازت ہے", "صرف چوری کے مقدمات میں", "صرف ایس ایچ او کی اجازت سے"],
        answerIndex: 0,
        explanation: "Section 172(2) explicitly bars accused from calling for or inspecting case diaries.",
        explanationUr: "دفعہ 172(2) کے تحت ملزم کیس ڈائری معائنہ نہیں کر سکتا۔"
      }
    ],

    relatedGuides: ["police-investigation"],
    relatedPoliceProcedure: "Police Rules Chapter 25 Rule 25.53 (Maintenance of Case Diaries)",
    relatedPoliceProcedureUr: "پولیس رولز باب ۲۵ قانون ۲۵.۵۳ (ضمنی نویسی کا طریقہ)",
    relatedCourtProcedure: "Trial court refers to Zimnis to clarify investigation dates, search times, and recovery sequence.",
    relatedCourtProcedureUr: "عدالت تفتیشی تواریخ اور برآمدگی وقت کی تصدیق کے لیے ضمنی دیکھ سکتی ہے۔",
    keywords: ["case diary", "zimni", "172 CrPC", "Zimni kya hoti hai", "investigation log", "police diary", "کیس ڈائری", "ضمنی", "تفتیشی ڈائری"]
  },

  // FOUNDATION GUIDE D: Police Report under Section 173 — Practical Overview
  {
    id: "police-report-173-practical",
    title: "Police Report under Section 173 — Practical Overview",
    titleUr: "پولیس رپورٹ زیرِ دفعہ 173 CrPC (چالان) - عملی جائزہ",
    titleRomanUr: "Police Report / Challan u/s 173 CrPC Overview",
    category: "court_submission",
    jurisdiction: "Pakistan",
    purpose: "To explain the practical compilation, 7-column layout, prosecutorial scrutiny, and trial court submission of Section 173 CrPC Police Reports (Challan).",
    purposeUr: "دفعہ 173 ضابطہ فوجداری کے تحت 7 خانوں والے چالان کی تیاری، پراسیکیوشن جانچ اور عدالتی پیشی کا عملی جائزہ۔",
    purposeRomanUr: "173 report / Challan kya hai, 7 columns aur court submission.",
    whenUsed: "Submitted upon completion of investigation or as Interim Challan (Nakammal Challan) within 14 days.",
    whenUsedUr: "تفتیش کی تکمیل پر یا ۱۴ دنوں کے اندر عبوری چالان کے طور پر۔",
    whoPrepares: "IO drafts; SHO endorses; District Public Prosecutor (DPP) scrutinizes; submitted to Area Magistrate.",
    whoPreparesUr: "تفتیشی تیار کرتا ہے، ایس ایچ او توثیق کرتا ہے، ڈسٹرکٹ پبلک پراسیکیوٹر جانچ کرتا ہے اور مجسٹریٹ کے ہاں پیش ہوتا ہے۔",
    responsibleRole: "Investigating Officer (IO) & District Public Prosecutor (DPP)",
    responsibleRoleUr: "تفتیشی افسر اور ڈسٹرکٹ پبلک پراسیکیوٹر",
    relevantLaw: "Section 173 CrPC, Police Rules Chapter 25 Rule 25.56 & Prosecution Act",
    relevantLawUr: "ضابطہ فوجداری دفعہ 173، پولیس رولز باب ۲۵ قانون ۲۵.۵۶ اور پراسیکیوشن ایکٹ",
    relevantStatuteIds: ["crpc-sec-173", "crpc-sec-190", "police-rule-25-1"],
    requiredDocuments: ["7-Column Form 25.56(1)", "FIR Copy", "Statements u/s 161 CrPC", "Recovery Memos", "Site Map", "PFSA / MLC Reports"],
    requiredDocumentsUr: ["۷ خانوں والا چالان فارم 25.56(1)", "نقل ایف آئی آر", "بیانات 161", "فرد برآمدگی", "نقشہ موقع", "لیبارٹری رپورٹس"],

    lawVsPractice: {
      law: "STATUTORY LAW REQUIREMENT: Section 173 CrPC mandates that as soon as investigation is completed, police shall forward a report in prescribed form to Magistrate through Public Prosecutor, specifying parties, facts, custody status, and evidence.",
      lawUr: "قانونی تقاضا: دفعہ 173 کے تحت تفتیش مکمل ہوتے ہی پولیس مقررہ فارم میں رپورٹ پبلک پراسیکیوٹر کے ذریعے مجسٹریٹ کو بھیجنے کی پابند ہے۔",
      practice: "COMMON POLICE PRACTICE: Report is drafted in Form 25.56(1) across 7 standardized columns. If PFSA/medical report is delayed, an Interim Challan (Nakammal) is submitted within statutory 14 days to meet legal timelines.",
      practiceUr: "تھانہ جاتی عملی روایت: رپورٹ ۷ خانوں والے فارم پر مرتب کی جاتی ہے۔ فارنزک تاخیر کی صورت میں ۱۴ ایام کے اندر عبوری چالان پیش کیا جاتا ہے۔",
      checklist: [
        "Is the report prepared in standard 7-column Form 25.56(1)?",
        "Is Column 2 (accused found innocent / recommended discharge) clearly separated from Column 3 (accused sent for trial)?",
        "Are all witness statements recorded u/s 161 CrPC attached to the dossier?",
        "Are Recovery Memos, Site Plan, MLC, and PFSA Expert Reports attached?",
        "Was the Challan scrutinized and cleared by District Public Prosecutor (DPP) before submission to Magistrate?"
      ],
      checklistUr: [
        "کیا رپورٹ باقاعدہ ۷ خانوں والے فارم 25.56(1) پر تیار ہے؟",
        "کیا خانہ ۲ (بے گناہ/عدم ثبوت ملزمان) اور خانہ ۳ (چالان شدہ ملزمان) الگ الگ درج ہیں؟",
        "کیا تمام گواہوں کے بیانات دفعہ 161 منسلک ہیں؟",
        "کیا فرد برآمدگی، نقشہ موقع، میڈیکل اور پی ایف ایس اے رپورٹس لف ہیں؟",
        "کیا چالان مجسٹریٹ کے پاس جمع ہونے سے قبل پبلک پراسیکیوٹر (DPP) سے منظور شدہ ہے؟"
      ],
      example: "7-COLUMN DISTRIBUTION: Column 1: Informant name | Column 2: Accused B (Found innocent) | Column 3: Accused A (In Jail) | Column 4: Accused C (Absconding) | Column 5: Stolen Motorbike | Column 6: 5 PWs | Column 7: Summary of Guilt & Evidence.",
      exampleUr: "۷ خانوں کی تقسیم: خانہ ۱: مدعی | خانہ ۲: ملزم 'ب' (بے گناہ) | خانہ ۳: ملزم 'الف' (جیل میں) | خانہ ۴: ملزم 'ج' (اشتہاری) | خانہ ۵: مسروقہ موٹرسائیکل | خانہ ۶: ۵ گواہان | خانہ ۷: خلاصہ جرم و نتیجہ تفتیش۔"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Compilation of Investigation Dossier & 7 Columns",
        titleUr: "تفتیشی ریکارڈ اور ۷ خانوں کی تیاری",
        detail: "IO aggregates FIR, 161 statements, recovery memos, and populates the 7 standardized columns.",
        detailUr: "تفتیشی ایف آئی آر، بیانات 161 اور فرد برآمدگی اکٹھا کر کے ۷ خانے پر کرتا ہے۔"
      },
      {
        stepNumber: 2,
        title: "Scrutiny by District Public Prosecutor (DPP)",
        titleUr: "پراسیکیوشن ڈیپارٹمنٹ (DPP) کی قانونی جانچ",
        detail: "DPP examines file for evidentiary gaps and approves submission or raises objection (Objection Sheet).",
        detailUr: "پراسیکیوٹر ثبوتوں کا جائزہ لے کر منظوری دیتا ہے یا اعتراض شیٹ لگا کر کمی دور کرواتا ہے۔"
      },
      {
        stepNumber: 3,
        title: "Submission to Area Judicial Magistrate u/s 173 CrPC",
        titleUr: "علاقہ جوڈیشل مجسٹریٹ کے پاس پیشی زیرِ دفعہ 173",
        detail: "Challan is formally presented before Magistrate who takes Cognizance u/s 190(1)(b) CrPC.",
        detailUr: "چالان مجسٹریٹ کے پاس پیش ہوتا ہے جو دفعہ 190(1)(b) کے تحت جُرم کا نوٹس (Cognizance) لیتا ہے۔"
      },
      {
        stepNumber: 4,
        title: "Delivery of Copies to Accused & Start of Trial",
        titleUr: "ملزم کو نقول کی فراہمی اور ٹرائل کا آغاز",
        detail: "Court delivers free copies of Challan, FIR, and 161 statements to accused u/s 241-A or 265-C CrPC.",
        detailUr: "عدالت دفعہ 241-A یا 265-C کے تحت ملزم کو چالان کی نقول فراہم کر کے ٹرائل شروع کرتی ہے۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "pr173-1",
        fieldName: "Column 7 - Final IO Conclusion",
        fieldNameUr: "خانہ نمبر ۷ - خلاصہ حالات و نتیجہ تفتیش",
        sampleValue: "Based on 161 statements & PFSA report, prima facie case u/s 380/457 PPC established against Accused A.",
        sampleValueUr: "بیانات 161 اور فارنزک رپورٹ کی روشنی میں ملزم 'الف' کے خلاف جرم 380/457 ثبوت کو پہنچتا ہے۔",
        explanation: "The core finding written by IO outlining guilt.",
        explanationUr: "تفتیشی افسر کا نچوڑ جس میں جرم ثابت ہونا درج ہوتا ہے۔"
      }
    ],

    sampleDocumentHeader: {
      officeTitle: "POLICE REPORT UNDER SECTION 173 CrPC MODEL",
      officeTitleUr: "پولیس رپورٹ زیرِ دفعہ 173 ضابطہ فوجداری (تعلیمی نمونہ)",
      formName: "FORM NO. 25.56(1) - POLICE REPORT (CHALLAN)",
      formNameUr: "فارم نمبر 25.56(1) - پولیس رپورٹ (چالان)",
      sampleReferenceNumber: "CHALLAN-MODEL-2026-PAK"
    },

    commonMistakes: [
      {
        mistake: "Assuming Police Finding of Innocence in Column 2 Binds the Court",
        mistakeUr: "خانہ نمبر ۲ میں پولیس کی طرف سے بے گناہی کو حتمی عدالتی فیصلہ سمجھنا",
        impact: "Magistrate has statutory power to disagree with police opinion and summon Column 2 accused.",
        impactUr: "مجسٹریٹ کو اختیار ہے کہ وہ پولیس رائے سے اختلاف کر کے بے گناہ قرار دیے گئے شخص کو بھی طلب کر لے۔",
        correctionTip: "Remember that police opinion is not binding on Judicial Magistrate.",
        correctionTipUr: "یاد رکھیں کہ پولیس تفتیشی کی رائے عدالت پر فرض نہیں ہوتی۔"
      }
    ],

    practicalTips: [
      "If investigation is incomplete within 14 days, IO must submit an Interim Challan (Nakammal) u/s 173(1) CrPC.",
      "Under Section 241-A/265-C CrPC, copies of statements and reports must be supplied to accused free of cost."
    ],

    mcqs: [
      {
        id: "pr173-mcq-1",
        question: "Does a Magistrate have power to summon an accused person placed in Column 2 (Innocent) by police?",
        questionUr: "کیا مجسٹریٹ کے پاس پولیس کی طرف سے خانہ نمبر ۲ (بے گناہ) میں رکھے گئے ملزم کو بھی طلب کرنے کا اختیار ہے؟",
        options: ["Yes, police opinion is not binding on Court", "No, police decision is final", "Only in murder cases", "Only with High Court permission"],
        optionsUr: ["جی ہاں، پولیس کی رائے عدالت پر لازمی نہیں", "نہیں، پولیس کا فیصلہ حتمی ہے", "صرف قتل کے مقدمات میں", "صرف ہائی کورٹ کی اجازت سے"],
        answerIndex: 0,
        explanation: "The Supreme Court of Pakistan has repeatedly held that judicial power overrides police opinion.",
        explanationUr: "سپریم کورٹ پاکستان کے مطابق پولیس کی غیر زبانی رائے عدالت پر پابند نہیں ہوتی۔"
      }
    ],

    relatedGuides: ["court-process", "police-investigation"],
    relatedPoliceProcedure: "Police Rules Chapter 25 Rule 25.56 (Submitting 7-column Challan)",
    relatedPoliceProcedureUr: "پولیس رولز باب ۲۵ قانون ۲۵.۵۶ (چالان فارم کی تیاری)",
    relatedCourtProcedure: "Court takes cognizance u/s 190(1)(b) CrPC, supplies copies u/s 241-A / 265-C, and frames Charge.",
    relatedCourtProcedureUr: "عدالت دفعہ 190 کے تحت نوٹس لیتی ہے، نقول دیتی ہے اور فردِ جرم عائد کرتی ہے۔",
    keywords: ["173 report", "challan", "police report 173", "section 173 CrPC", "7 columns challan", "prosecution scrutiny", "چالان", "پولیس رپورٹ", "دفعہ 173"]
  },
  // 1. FIR (First Information Report)
  {
    id: "fir-sample",
    title: "FIR - First Information Report (Educational Sample)",
    titleUr: "ایف آئی آر - ابتدائی اطلاع رپورٹ (تعلیمی نمونہ)",
    titleRomanUr: "FIR - Ibtidai Ittila Report",
    category: "registration",
    purpose: "To record first information of a cognizable offense under Section 154 CrPC and set criminal law in motion.",
    purposeUr: "ضابطہ فوجداری کی دفعہ 154 کے تحت قابلِ دست اندازی جرم کی پہلی اطلاع ریکارڈ کرنا اور قانونی کارروائی شروع کرنا۔",
    purposeRomanUr: "Cognizable qabool crime ki pehli khabar Thana mein darj karwana.",
    whenUsed: "Immediately upon receipt of information regarding a cognizable offense (e.g. theft, robbery, murder, assault).",
    whenUsedUr: "کسی قابلِ دست اندازی جرم (جیسے چوری، ڈکیتی، قتل، باؤنس چیک) کی اطلاع ملتے ہی فوری۔",
    whoPrepares: "Station House Officer (SHO) or Duty Officer / Assistant Sub-Inspector (ASI) at Police Station.",
    whoPreparesUr: "پولیس اسٹیشن کا محرر، ڈیوٹی افسر يا ایس ایچ او (SHO)۔",
    relevantLaw: "Section 154 CrPC & Police Rules 1934 Chapter 24 (Rules 24.1 to 24.5)",
    relevantLawUr: "ضابطہ فوجداری دفعہ 154 اور پولیس رولز 1934 باب 24 (قواعد 24.1 تا 24.5)",
    relevantStatuteIds: ["crpc-sec-154", "police-rule-24-1"],

    sampleDocumentHeader: {
      officeTitle: "POLICE STATION CENTRAL (EDUCATIONAL MODEL)",
      officeTitleUr: "تھانہ سینٹرل - ماڈل ڈسٹرکٹ (تعلیمی نمونہ)",
      formName: "FORM NO. 24.5(1) - FIRST INFORMATION REPORT",
      formNameUr: "فارم نمبر 24.5(1) - ابتدائی اطلاع رپورٹ برائے جرم قابلِ دست اندازی پولیس",
      sampleReferenceNumber: "FIR No. 102/2026 (EDUCATIONAL SAMPLE)"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Oral or Written Statement Recording",
        titleUr: "زبانی یا تحریری درخواست کا اندراج",
        detail: "The complainant provides an oral or written complaint to the Duty Officer at the Police Station.",
        detailUr: "مدعی اپنا زبانی یا تحریری بیان محرر یا ڈیوٹی افسر کے پاس پیش کرتا ہے۔"
      },
      {
        stepNumber: 2,
        title: "Verification of Cognizability",
        titleUr: "قابلِ دست اندازی جرم کی تصدیق",
        detail: "The Duty Officer checks if the allegations constitute a cognizable offense under PPC/Special Laws.",
        detailUr: "ڈیوٹی افسر دیکھتا ہے کہ آیا الزامات قابلِ دست اندازی جرم (Cognizable Offense) کے زمرے میں آتے ہیں۔"
      },
      {
        stepNumber: 3,
        title: "Entry in FIR Register (Form 24.5)",
        titleUr: "ایف آئی آر رجسٹر میں باقاعدہ اندراج",
        detail: "The information is entered verbatim in the 6-column First Information Report Register.",
        detailUr: "معلومات کو 6 خانوں والے باقاعدہ ایف آئی آر رجسٹر میں لفظ بہ لفظ لکھا جاتا ہے۔"
      },
      {
        stepNumber: 4,
        title: "Reading Over and Sign/Thumb Impression",
        titleUr: "پڑھ کر سنانا اور دستخط / انگوٹھا",
        detail: "The recorded statement is read over to the complainant, who verifies and signs or affixes thumb impression.",
        detailUr: "تحریر مدعی کو پڑھ کر سنائی جاتی ہے، جس پر مدعی اپنے دستخط یا انگوٹھے کا نشان ثبت کرتا ہے۔"
      },
      {
        stepNumber: 5,
        title: "Free Copy Dispatch & Roznamcha Entry",
        titleUr: "مفت نقل کی فراہمی اور روزنامچہ اندراج",
        detail: "A free copy of the FIR is handed to the informant immediately, and dispatch entry is made in Roznamcha (Daily Diary).",
        detailUr: "ایف آئی آر کی ایک نقل مدعی کو مفت فراہم کی جاتی ہے اور روزنامچے میں منتقلی درج کی جاتی ہے۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "col-1",
        fieldName: "Date & Time of Occurrence",
        fieldNameUr: "تاریخ و وقتِ وقوعہ",
        sampleValue: "15-March-2026 at 14:30 Hours",
        sampleValueUr: "۱۵ مارچ ۲۰۲۶ بوقت دوپہر ۰۲:۳۰ بجے",
        explanation: "Exact time and date when the alleged crime occurred.",
        explanationUr: "جرم رونما ہونے کی دقیق تاریخ اور وقت۔",
        legalRequirement: "Crucial for alibi defense and corroboration.",
        legalRequirementUr: "عدالتی عذرِ غیر موجودگی (Alibi) کے لیے بنیادی اہمیت رکھتی ہے۔",
        commonMistake: "Writing vague terms like 'a few days ago'. Always state precise date and estimated hour.",
        commonMistakeUr: "مبہم الفاظ جیسے 'کچھ دن پہلے' لکھنا۔ ہمیشہ اندازاً وقت لازمی درج کریں۔"
      },
      {
        fieldId: "col-2",
        fieldName: "Name & Address of Informant",
        fieldNameUr: "نام و سکونت اطلاع دہندہ (مدعی)",
        sampleValue: "Muhammad Ali S/O Ahmad Hassan, R/O Model Town, Lahore (CNIC: 35202-0000000-0)",
        sampleValueUr: "محمد علی ولد احمد حسن، ساکن ماڈل ٹاؤن، لاہور (شناختی کارڈ: 35202-0000000-0)",
        explanation: "Full legal identity and contact details of the complainant.",
        explanationUr: "مدعی کا مکمل قانونی نام، والد کا نام، شناختی کارڈ اور پتہ۔",
        legalRequirement: "Establishes locus standi of complainant u/s 154 CrPC.",
        legalRequirementUr: "دفعہ 154 CrPC کے تحت مدعی کی قانونی حیثیت قائم کرتا ہے۔"
      },
      {
        fieldId: "col-3",
        fieldName: "Offense Sections & Description",
        fieldNameUr: "جرم بمع دفعہ و نام قانون",
        sampleValue: "Section 380/457 PPC (Theft in Dwelling House & House-breaking by Night)",
        sampleValueUr: "دفعہ 380/457 تعزیراتِ پاکستان (خانہ چوری اور رات کی نقب زنی)",
        explanation: "Provisional penal sections applied based on the statement.",
        explanationUr: "بیان کی روشنی میں عائد کی گئی ابتدائی تعزیری دفعات۔",
        legalRequirement: "Determines jurisdiction and bail status (Bailable/Non-Bailable).",
        legalRequirementUr: "عدالتی دائرہ اختیار اور ضمانت کی نوعیت کا تعین کرتا ہے۔"
      },
      {
        fieldId: "col-4",
        fieldName: "Place of Occurrence & Distance from PS",
        fieldNameUr: "جائے وقوعہ و فاصلہ از تھانہ",
        sampleValue: "House No. 12, Street 4, Model Town (3 KM West from Police Station)",
        sampleValueUr: "مکان نمبر 12، گلی 4، ماڈل ٹاؤن (تھانہ سے ۳ کلومیٹر مغرب)",
        explanation: "Exact geographical spot where the incident occurred.",
        explanationUr: "وہ جگہ جہاں واقعہ پیش آیا۔",
        legalRequirement: "Proves territorial police jurisdiction.",
        legalRequirementUr: "تھانہ کے علاقائی دائرہ اختیار کی تصدیق کرتا ہے۔"
      },
      {
        fieldId: "col-5",
        fieldName: "Steps Taken Regarding Investigation",
        fieldNameUr: "کارروائی متعلقہ تفتیش و روانگی افسر",
        sampleValue: "Case handed over to Sub-Inspector Tariq Mahmood (IO) for immediate investigation.",
        sampleValueUr: "مقدمہ کی تفتیش سب انسپکٹر طارق محمود (تفتیشی افسر) کے سپرد کی گئی۔",
        explanation: "Name and designation of the Investigating Officer (IO) assigned to the case.",
        explanationUr: "تعینات کردہ تفتیشی افسر کا نام اور عہدہ۔"
      },
      {
        fieldId: "col-6",
        fieldName: "Date & Hour of Dispatch from Police Station",
        fieldNameUr: "تاریخ و وقتِ روانگی از تھانہ",
        sampleValue: "15-March-2026 at 15:45 Hours",
        sampleValueUr: "۱۵ مارچ ۲۰۲۶ بوقت شام ۰۳:۴۵ بجے",
        explanation: "Timestamp showing when FIR copy was sent to Area Magistrate.",
        explanationUr: "وہ وقت جب ایف آئی آر کی نقل علاقہ مجسٹریٹ کو بھیجی گئی۔",
        legalRequirement: "Prevents anti-dated FIR allegations in trial court.",
        legalRequirementUr: "عدالت میں بعد میں بنائی گئی جعلی ایف آئی آر کے اعتراض سے بچاتا ہے۔"
      }
    ],

    commonMistakes: [
      {
        mistake: "Unexplained Delay in FIR Registration",
        mistakeUr: "ایف آئی آر کے اندراج میں بغیر وجہ کے تاخیر",
        impact: "Defense lawyers argue in court that the FIR was fabricated after consultation.",
        impactUr: "وکیلِ صفائی عدالت میں مؤقف اپنا سکتا ہے کہ ایف آئی آر سوچ سمجھ کر اور مشورے کے بعد درج کی گئی۔",
        correctionTip: "Always mention valid reasons for delay (e.g. medical treatment, shock, travel) in the initial body text.",
        correctionTipUr: "ابتدائی متن میں تاخیر کا باقاعدہ سبب (جیسے علاج، صدمہ یا سفر) لازمی درج کروائیں۔"
      },
      {
        mistake: "Omitting Names of Eye-Witnesses",
        mistakeUr: "چشم دید گواہوں کے نام چھوڑ دینا",
        impact: "Subsequent witness statements under Sec 161 CrPC may be doubted as chance witnesses.",
        impactUr: "بعد میں شامل کیے گئے گواہوں کی شہادت پر عدالت میں اعتراض اٹھایا جا سکتا ہے۔",
        correctionTip: "Mention all available eye-witnesses by name and relationship in the initial complaint.",
        correctionTipUr: "تمام موجود چشم دید گواہوں کے نام اور ان کا تعلق ابتدائی درخواست میں شامل کریں۔"
      }
    ],

    practicalTips: [
      "Citizens have a statutory right to obtain a free copy of the FIR immediately upon registration under Section 154 CrPC.",
      "If police refuse to register FIR, citizens can file an application under Section 22-A/22-B CrPC before the Justice of Peace (Sessions Judge)."
    ],

    diagrams: {
      title: "FIR Registration to Investigation Workflow",
      titleUr: "ایف آئی آر سے تفتیش تک کا طریقہ کار",
      nodes: [
        { id: "1", title: "Information Received", titleUr: "اطلاع کی موصولی", description: "Complainant presents oral or written facts at PS.", descriptionUr: "تھانہ میں درخواست یا بیان دینا۔" },
        { id: "2", title: "Cognizability Test", titleUr: "جرم کی نوعیت", description: "Verifying if offense falls under cognizable list.", descriptionUr: "قابلِ دست اندازی جرم کی تصدیق۔" },
        { id: "3", title: "FIR Entry & Signature", titleUr: "اندراج و انگوٹھا", description: "Recording in Register 24.5 & reading over.", descriptionUr: "رجسٹر میں اندراج اور پڑھ کر سنانا۔" },
        { id: "4", title: "Free Copy & Magistrate Copy", titleUr: "نقل کی فراہمی", description: "Issuing copy to informant & dispatch to Area Magistrate.", descriptionUr: "مدعی کو مفت نقل اور مجسٹریٹ کو ارسال۔" },
        { id: "5", title: "IO Assignment & Crime Scene Visit", titleUr: "تفتیش اور موقع معائنہ", description: "IO proceeds to scene of crime for site plan & evidence.", descriptionUr: "تفتیشی افسر کا موقع پر روانگی اور ثبوتوں کا اکٹھا۔" }
      ]
    },

    mcqs: [
      {
        id: "fir-mcq-1",
        question: "Under which section of the Code of Criminal Procedure (CrPC) is a First Information Report (FIR) registered?",
        questionUr: "ضابطہ فوجداری کی کس دفعہ کے تحت ایف آئی آر درج کی جاتی ہے؟",
        options: ["Section 154 CrPC", "Section 161 CrPC", "Section 173 CrPC", "Section 167 CrPC"],
        optionsUr: ["دفعہ 154 CrPC", "دفعہ 161 CrPC", "دفعہ 173 CrPC", "دفعہ 167 CrPC"],
        answerIndex: 0,
        explanation: "Section 154 CrPC governs the recording of information in cognizable cases.",
        explanationUr: "دفعہ 154 CrPC قابلِ دست اندازی جرائم کی اطلاع کے باقاعدہ اندراج سے متعلق ہے۔"
      },
      {
        id: "fir-mcq-2",
        question: "Is police required to give a free copy of the FIR to the complainant?",
        questionUr: "کیا پولیس مدعی کو ایف آئی آر کی نقل مفت فراہم کرنے کی پابند ہے؟",
        options: ["Yes, mandated under law", "No, copy fee is required", "Only if requested in court", "Only in non-bailable cases"],
        optionsUr: ["جی ہاں، قانوناً لازمی ہے", "نہیں، فیس ادا کرنا ہوتی ہے", "صرف عدالت کی درخواست پر", "صرف ناقابلِ ضمانت مقدمات میں"],
        answerIndex: 0,
        explanation: "Section 154 CrPC explicitly states that a copy of the recorded information shall be given forthwith, free of cost, to the informant.",
        explanationUr: "دفعہ 154 کے تحت مدعی کو ایف آئی آر کی ایک کاپی فوری طور پر بلا معاوضہ فراہم کرنا قانونی طور پر لازمی ہے۔"
      }
    ],

    relatedGuides: ["fir-guide", "police-investigation"],
    relatedPoliceProcedure: "Police Rules 1934 Chapter 24 (Registration of FIR & Roznamcha entries)",
    relatedPoliceProcedureUr: "پولیس رولز ۱۹۳۴ باب ۲۴ (ایف آئی آر کا اندراج اور روزنامچہ کارروائی)",
    relatedCourtProcedure: "FIR copy must reach the Area Magistrate within 24 hours under CrPC provisions.",
    relatedCourtProcedureUr: "ایف آئی آر کی نقل ۲۴ گھنٹے کے اندر علاقہ مجسٹریٹ کی عدالت میں جمع کروانا لازمی ہے۔",
    keywords: ["FIR", "First Information Report", "154 CrPC", "Police Station", "Roznamcha", "Complainant", "Cognizable Offense", "ایف آئی آر", "ابتدائی اطلاع", "تھانہ"]
  },

  // 2. Challan (Police Report u/s 173 CrPC)
  {
    id: "challan-173",
    title: "Police Report / Challan u/s 173 CrPC (Educational Sample)",
    titleUr: "پولیس رپورٹ / چالان زیرِ دفعہ 173 CrPC (تعلیمی نمونہ)",
    titleRomanUr: "Challan - Section 173 CrPC Report",
    category: "court_submission",
    purpose: "The final investigation report submitted by police to court u/s 173 CrPC outlining evidence, witnesses, and accused status.",
    purposeUr: "پولیس تفتیش مکمل ہونے پر دفعہ 173 کے تحت عدالت میں حتمی یا عبوری چالان پیش کرتی ہے جس میں ملزمان، گواہان اور شواہد درج ہوتے ہیں۔",
    purposeRomanUr: "Taftish مکمل hone par Adalat mein final Challan jamah karwana.",
    whenUsed: "At the conclusion of criminal investigation (within 14 days or final extension) before trial begins.",
    whenUsedUr: "تفتیش مکمل ہونے کے بعد (۱۴ ایام کی قانونی مدت یا حتمی وقت کے اندر) عدالتی ٹرائل سے پہلے۔",
    whoPrepares: "Investigating Officer (IO) and verified by SHO & District Public Prosecutor (DPP).",
    whoPreparesUr: "تفتیشی افسر (IO)، کی جانچ ایس ایچ او اور ڈسٹرکٹ پبلک پراسیکیوٹر (DPP) کرتے ہیں۔",
    relevantLaw: "Section 173 Code of Criminal Procedure 1898 & Police Rules Chapter 25 Rule 25.56",
    relevantLawUr: "ضابطہ فوجداری دفعہ 173 اور پولیس رولز باب 25 قانون 25.56",
    relevantStatuteIds: ["crpc-sec-173", "police-rule-25-1"],

    sampleDocumentHeader: {
      officeTitle: "IN THE COURT OF AREA JUDICIAL MAGISTRATE / SESSIONS JUDGE",
      officeTitleUr: "عدالت جناب علاقہ جوڈیشل مجسٹریٹ / سیشن جج صاحب",
      formName: "FORM NO. 25.56(1) - POLICE REPORT UNDER SECTION 173 CrPC (CHALLAN)",
      formNameUr: "فارم نمبر 25.56(1) - پولیس رپورٹ زیرِ دفعہ 173 ضابطہ فوجداری (چالان)",
      sampleReferenceNumber: "Challan No. 45/2026 (State vs Unknown/Accused)"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Completion of Investigation & Evidence Compilation",
        titleUr: "تفتیش کی تکمیل اور ثبوتوں کا مرتب کرنا",
        detail: "IO compiles Zimnis, witness statements u/s 161 CrPC, recovery memos, and forensic/medical reports.",
        detailUr: "تفتیشی افسر ضمنیاں، گواہوں کے بیانات (دفعہ 161)، فردِ مقبوضگی اور لیبارٹری رپورٹیں اکٹھی کرتا ہے۔"
      },
      {
        stepNumber: 2,
        title: "Drafting the 7-Column Challan Form",
        titleUr: "۷ خانوں والے چالان فارم کی تیاری",
        detail: "The IO populates the 7 standardized columns listing informant, accused, property, and witnesses.",
        detailUr: "تفتیشی افسر ۷ خانوں پر مشتمل چالان فارم میں مدعی، ملزمان، برآمدگی اور گواہوں کی تفصیلات درج کرتا ہے۔"
      },
      {
        stepNumber: 3,
        title: "Scrutiny by Prosecution Department (DPP)",
        titleUr: "پراسیکیوشن ڈیپارٹمنٹ (DPP) کی پڑتال",
        detail: "The District Public Prosecutor reviews the file for legal deficiencies before court submission.",
        detailUr: "ڈسٹرکٹ پبلک پراسیکیوٹر چالان میں قانونی نقائص کی پڑتال کر کے اس کی منظوری دیتا ہے۔"
      },
      {
        stepNumber: 4,
        title: "Submission to Trial Court & Framing of Charge",
        titleUr: "عدالت میں پیشی اور فردِ جرم کا نفاذ",
        detail: "Challan is formally submitted to court; copies provided to accused u/s 241-A or 265-C CrPC for trial start.",
        detailUr: "چالان عدالت میں پیش ہوتا ہے اور ملزم کو نقل فراہم کر کے فردِ جرم (Charge) عائد کی جاتی ہے۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "col-1",
        fieldName: "Name & Address of Informant / Complainant",
        fieldNameUr: "نام و پتہ مدعی یا اطلاع دہندہ",
        sampleValue: "State through Inspector Ahmad Raza (or Citizen Informant)",
        sampleValueUr: "سرکار بحریعہ انسپکٹر احمد رضا (یا مدعی مقدمہ)",
        explanation: "Indicates whether prosecution is initiated by citizen or state officer.",
        explanationUr: "ظاہر کرتا ہے کہ مقدمہ مدعی کی درخواست پر ہے یا مدعیتِ سرکار۔"
      },
      {
        fieldId: "col-2",
        fieldName: "Names of Accused Not Sent Up for Trial (Innocent / Column 2)",
        fieldNameUr: "نام ملزمان جن پر جرم ثابت نہ ہوا (خانہ نمبر ۲)",
        sampleValue: "Accused B (Found innocent during IO inquiry)",
        sampleValueUr: "ملزم 'ب' (تفتیش کے دوران بے گناہ پایا گیا)",
        explanation: "Accused against whom no sufficient evidence was found.",
        explanationUr: "وہ ملزمان جن کے خلاف تفتیش میں عدم ثبوت رہا۔",
        legalRequirement: "Court has power to summon them despite police discharge recommendation.",
        legalRequirementUr: "عدالت کو اختیار ہے کہ وہ پولیس رپورٹ کے باوجود انہیں طلب کر سکے۔"
      },
      {
        fieldId: "col-3",
        fieldName: "Names of Accused Sent Up for Trial (On Bail / In Custody)",
        fieldNameUr: "نام ملزمان چالان شدہ (خانہ نمبر ۳)",
        sampleValue: "Accused A (In Judicial Lockup / Central Jail)",
        sampleValueUr: "ملزم 'الف' (پابندِ سلاسل / جوڈیشل حراست)",
        explanation: "Main suspects against whom prima facie case exists and are sent for trial.",
        explanationUr: "مرکزی ملزمان جن کے خلاف بظاہر جرم ثابت ہوتا ہے۔"
      },
      {
        fieldId: "col-4",
        fieldName: "Accused Proclaimed Offenders / Absconders (Column 4)",
        fieldNameUr: "نام ملزمان روپوش یا اشتہاری (خانہ نمبر ۴)",
        sampleValue: "Accused C (Absconding, Sec 87/88 CrPC initiated)",
        sampleValueUr: "ملزم 'ج' (روپوش، اشتہاری کارروائی جاری)",
        explanation: "Fugitives from law who fled arrest.",
        explanationUr: "وہ ملزمان جو گرفتاری سے بچنے کے لیے روپوش ہیں۔"
      },
      {
        fieldId: "col-5",
        fieldName: "Property & Case Weapons Recovered",
        fieldNameUr: "مالِ مقدمہ و آلہ قتل/برآمدگی",
        sampleValue: "Stolen Motorbike No. LEA-1234, Pistol 30 Bore with 3 live rounds",
        sampleValueUr: "مسروقہ موٹرسائیکل نمبر LEA-1234 اور ۳۰ بور پسٹل بمع ۳ گولیوں",
        explanation: "Seized evidence deposited in Police station Malkhana.",
        explanationUr: "تھانہ کے مالخانے میں جمع کروائے گئے ثبوت۔"
      },
      {
        fieldId: "col-6",
        fieldName: "Name & Address of Prosecution Witnesses (PWs)",
        fieldNameUr: "نام و پتہ گواہانِ استغاثہ",
        sampleValue: "PW-1 Complainant, PW-2 Eye Witness, PW-3 Recovery Witness, PW-4 Doctor",
        sampleValueUr: "گواہ نمبر ۱ (مدعی)، گواہ نمبر ۲ (چشم دید)، گواہ نمبر ۳ (مال برآمدگی)، گواہ ۴ (ڈاکٹر)",
        explanation: "List of all witnesses whose statements were recorded u/s 161 CrPC.",
        explanationUr: "تمام گواہوں کی فہرست جن کے بیانات ریکارڈ کیے گئے۔"
      },
      {
        fieldId: "col-7",
        fieldName: "Brief Facts & IO Conclusion",
        fieldNameUr: "خلاصہ حالات و نتیجہ تفتیش (خانہ نمبر ۷)",
        sampleValue: "Detailed narrative of crime, evidence gathered, and charge recommendation.",
        sampleValueUr: "مقدمے کے مکمل حالات، برآمدگی، گواہیوں اور جرم کے باقاعدہ ثبوت کا مہر شدہ نتیجہ۔",
        explanation: "The core summary written by IO establishing how accused committed the offense.",
        explanationUr: "تفتیشی افسر کا باقاعدہ نتیجہ کہ کس طرح ملزم کے خلاف جرم ثابت ہوتا ہے۔"
      }
    ],

    commonMistakes: [
      {
        mistake: "Submitting Incomplete (Interim) Challan without Forensic Reports",
        mistakeUr: "فارنزک رپورٹ کے بغیر نامکمل چالان جمع کروانا",
        impact: "Delays framing of charges and leads to bail grants to accused.",
        impactUr: "عدالت میں ٹرائل کا وقت ضائع ہوتا ہے اور ملزم کو ضمانت مل سکتی ہے۔",
        correctionTip: "Attach PFSA/Chemical Examiner reports or expedite incomplete challan submission within 14 days.",
        correctionTipUr: "لیبارٹری رپورٹس بروقت چالان کا حصہ بنائیں۔"
      }
    ],

    practicalTips: [
      "Interim Challan (Nakammal Challan) must be filed within 14 days if full investigation cannot complete in time.",
      "Under Section 241-A / 265-C CrPC, the court must supply copies of Challan, FIR, and 161 statements to accused 7 days before framing charge."
    ],

    mcqs: [
      {
        id: "challan-mcq-1",
        question: "Under which section of CrPC is the Police Report (Challan) submitted to the Magistrate?",
        questionUr: "پولیس رپورٹ (چالان) ضابطہ فوجداری کی کس دفعہ کے تحت عدالت میں پیش کی جاتی ہے؟",
        options: ["Section 173 CrPC", "Section 167 CrPC", "Section 154 CrPC", "Section 161 CrPC"],
        optionsUr: ["دفعہ 173 CrPC", "دفعہ 167 CrPC", "دفعہ 154 CrPC", "دفعہ 161 CrPC"],
        answerIndex: 0,
        explanation: "Section 173 CrPC obligates the police officer to submit a report as soon as investigation is completed.",
        explanationUr: "دفعہ 173 کے تحت تفتیش مکمل ہوتے ہی پولیس رپورٹس عدالت میں جمع کروائی جاتی ہے۔"
      }
    ],

    relatedGuides: ["court-process", "police-investigation"],
    relatedPoliceProcedure: "Police Rules Chapter 25 Rule 25.56 (Preparation and submission of 7-column Challan)",
    relatedPoliceProcedureUr: "پولیس رولز باب ۲۵ قانون ۲۵.۵۶ (چالان کی تیاری)",
    relatedCourtProcedure: "Trial court examines Challan, supplies copies to accused, and frames charge.",
    relatedCourtProcedureUr: "عدالت چالان کی جانچ کر کے ملزم کو نقول دیتی ہے اور فردِ جرم عائد کرتی ہے۔",
    keywords: ["Challan", "Section 173 CrPC", "Police Report", "Column 7", "Prosecution", "Trial Court", "چالان", "دفعہ 173", "عدالت"]
  },

  // 3. Case Diary / Zimni
  {
    id: "case-diary-zimni",
    title: "Case Diary / Zimni u/s 172 CrPC (Educational Sample)",
    titleUr: "ضمنی / کیس ڈائری زیرِ دفعہ 172 CrPC (تعلیمی نمونہ)",
    titleRomanUr: "Zimni / Case Diary - Section 172 CrPC",
    category: "investigation",
    purpose: "Contemporaneous day-to-day record kept by Investigating Officer documenting every step of investigation under Section 172 CrPC.",
    purposeUr: "دفعہ 172 کے تحت تفتیشی افسر کے روزمرہ اقدامات، معائنہ، گواہوں کی تفتیش اور ثبوتوں کا باقاعدہ ڈائری کی شکل میں اندراج۔",
    purposeRomanUr: "Taftish ke rozana ke ikdamaat ko Zimni mein likhna.",
    whenUsed: "Maintained daily during an active investigation from FIR registration until Challan submission.",
    whenUsedUr: "ایف آئی آر کے بعد سے چالان جمع ہونے تک تفتیش کے روزانہ کے دوران۔",
    whoPrepares: "Investigating Officer (IO).",
    whoPreparesUr: "تفتیشی افسر (IO)۔",
    relevantLaw: "Section 172 Code of Criminal Procedure 1898 & Police Rules Chapter 25 Rule 25.53",
    relevantLawUr: "ضابطہ فوجداری دفعہ 172 اور پولیس رولز باب 25 قانون 25.53",
    relevantStatuteIds: ["crpc-sec-172", "police-rule-25-1"],

    sampleDocumentHeader: {
      officeTitle: "POLICE INVESTIGATION WING - POLICE STATION CENTRAL",
      officeTitleUr: "شعبہ تفتیش - تھانہ سینٹرل (تعلیمی نمونہ)",
      formName: "FORM NO. 25.53 - CASE DIARY (ZIMNI NO. 01)",
      formNameUr: "فارم نمبر 25.53 - کیس ڈائری (ضمنی نمبر ۱) زیرِ دفعہ 172 ضابطہ فوجداری",
      sampleReferenceNumber: "Zimni No. 01 in FIR No. 102/2026"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Recording Date, Time, and Location",
        titleUr: "تاریخ، وقت اور مقام کا اندراج",
        detail: "Each Zimni opens with the exact time, date, place where IO received orders and started action.",
        detailUr: "ہر ضمنی کا آغاز دقیق وقت، تاریخ اور اس جگہ سے ہوتا ہے جہاں تفتیشی نے کارروائی شروع کی۔"
      },
      {
        stepNumber: 2,
        title: "Crime Scene Inspection Notes",
        titleUr: "موقعِ واردات معائنہ کی تحریر",
        detail: "Describes visual observations at the crime scene, blood marks, broken locks, or footprints.",
        detailUr: "موقع پر نظر آنے والے حالات، ٹوٹے تالے، خون کے دھبے یا پاؤں کے نشانات تحریر کرنا۔"
      },
      {
        stepNumber: 3,
        title: "Witness Examination u/s 161 CrPC",
        titleUr: "گواہوں کے بیانات (دفعہ 161)",
        detail: "Recording summaries of oral statements taken from witnesses present at the scene.",
        detailUr: "موقع پر موجود گواہوں سے زبانی سوالات اور ان کے بیانات کا خلاصہ درج کرنا۔"
      },
      {
        stepNumber: 4,
        title: "Sealing Zimni Book & Dispatching to Sub-Divisional Officer",
        titleUr: "ضمنی بند کرنا اور اعلیٰ افسران کو روانگی",
        detail: "Zimnis are numbered sequentially, bound in booklets, and copies dispatched to DSP/SP for oversight.",
        detailUr: "ضمنیوں پر مسلسل نمبر درج ہوتے ہیں اور ان کی کاپیاں ڈی ایس پی/ایس پی کو نگرانی کے لیے بھیجی جاتی ہیں۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "zd-header",
        fieldName: "FIR No. & Date",
        fieldNameUr: "مقدمہ نمبر و تاریخ",
        sampleValue: "FIR No. 102/2026 dated 15-Mar-2026 u/s 380/457 PPC",
        sampleValueUr: "مقدمہ نمبر 102/2026 مورخہ 15 مارچ 2026 بجرم 380/457 PPC",
        explanation: "Cross-references the primary crime record.",
        explanationUr: "ایف آئی آر کا مرکزی حوالہ۔"
      },
      {
        fieldId: "zd-body",
        fieldName: "Narrative of Investigation Steps Taken",
        fieldNameUr: "کارروائی کا تفصیلی متن",
        sampleValue: "Today at 16:00 hrs, reached spot along with Constable. Prepared site memo, examined PW-1...",
        sampleValueUr: "آج بوقت ۱۶:۰۰ بجے ہمراہ کانسٹیبل موقع واردات پہنچا۔ موقع کا نقشہ بنایا اور گواہ ۱ کا بیان ریکارڈ کیا...",
        explanation: "Detailed, chronological log of everything done during the day.",
        explanationUr: "دن بھر کی کی جانے والی تمام کارروائی کا تفصیلی اور لائیو احوال۔"
      }
    ],

    commonMistakes: [
      {
        mistake: "Writing Post-Dated or Deferred Zimnis",
        mistakeUr: "ایک سے زائد دنوں کی ضمنیاں ایک ہی وقت میں تحریر کرنا",
        impact: "Court rejects Zimni credibility if it lacks contemporaneous writing proof.",
        impactUr: "عدالت بوقتِ وقوعہ نہ لکھی گئی ضمنی کی سچائی کو مسترد کر سکتی ہے۔",
        correctionTip: "Write Zimnis in real-time as events unfold on the field.",
        correctionTipUr: "ضمنی ہمیشہ موقع پر اور اسی روز رقم کریں۔"
      }
    ],

    practicalTips: [
      "Under Sec 172(2) CrPC, the accused or his counsel CANNOT inspect Zimnis as a matter of right. Court can use it to aid trial, but not as evidence.",
      "Zimni carbon copies are sealed in Dispatch Register to prevent tampering."
    ],

    mcqs: [
      {
        id: "zimni-mcq-1",
        question: "Can an accused person inspect police Case Diaries (Zimnis) during trial as a matter of right?",
        questionUr: "کیا ملزم ٹرائل کے دوران حق کے طور پر پولیس کیس ڈائری (ضمنی) دیکھ سکتا ہے؟",
        options: ["No, Section 172(2) prohibits it", "Yes, always allowed", "Only in civil cases", "Only if police permits"],
        optionsUr: ["نہیں، دفعہ 172(2) ممانعت کرتی ہے", "جی ہاں، ہمیشہ اجازت ہے", "صرف دیوانی مقدمات میں", "صرف پولیس اجازت سے"],
        answerIndex: 0,
        explanation: "Section 172(2) CrPC specifies that neither the accused nor his agents shall be entitled to call for or inspect case diaries.",
        explanationUr: "دفعہ 172(2) کے تحت ملزم یا وکیل کو کیس ڈائری دیکھنے کا خود بخود حق حاصل نہیں۔"
      }
    ],

    relatedGuides: ["police-investigation"],
    relatedPoliceProcedure: "Police Rules Chapter 25 Rule 25.53 (Maintenance of Case Diary Zimnis)",
    relatedPoliceProcedureUr: "پولیس رولز باب ۲۵ قانون ۲۵.۵۳ (ضمنی نویسی کا طریقہ)",
    relatedCourtProcedure: "Court may send for police diaries to aid inquiry or trial under Sec 172 CrPC.",
    relatedCourtProcedureUr: "عدالت تفتیشی مدد کے لیے ڈائری منگوا سکتی ہے۔",
    keywords: ["Zimni", "Case Diary", "172 CrPC", "Investigating Officer", "Investigation Log", "ضمنی", "کیس ڈائری"]
  },

  // 4. Police File (Misl-e-Muqadma)
  {
    id: "police-file-misl",
    title: "Police File / Misl-e-Muqadma Structure (Educational Sample)",
    titleUr: "پولیس فائل / مثلِ مقدمہ کی ترتیب (تعلیمی نمونہ)",
    titleRomanUr: "Misl-e-Muqadma / Police Case File Structure",
    category: "office_work",
    purpose: "The structured, official dossier maintained at police stations compiling all documents, memos, Zimnis, and forensic reports of a case.",
    purposeUr: "تھانے میں ہر مقدمے کا تیار کردہ مکمل سرکاری ریکارڈ فولڈر جس میں ایف آئی آر، ضمنیاں، فارنزک رپورٹس اور عدالتی نقول ترتیب سے رکھی جاتی ہیں۔",
    purposeRomanUr: "Thana mein muqadma ki complete file tayar karna.",
    whenUsed: "Opened immediately upon FIR registration and maintained until case final disposal in court.",
    whenUsedUr: "ایف آئی آر کے اندراج سے کیس کے حتمی عدالتی فیصلے تک۔",
    whoPrepares: "Investigating Officer and Police Station Clerical Staff (Reader / Moharrir).",
    whoPreparesUr: "تفتیشی افسر اور تھانہ کا محرر۔",
    relevantLaw: "Police Rules 1934 Chapter 25 Rules 25.53 to 25.57",
    relevantLawUr: "پولیس رولز ۱۹۳۴ باب ۲۵ قوانین ۲۵.۵۳ تا ۲۵.۵۷",
    relevantStatuteIds: ["police-rule-25-1", "crpc-sec-172"],

    sampleDocumentHeader: {
      officeTitle: "POLICE STATION CENTRAL - CASE DOSSIER",
      officeTitleUr: "تھانہ سینٹرل - مِثلِ مقدمہ (تعلیمی ماڈل)",
      formName: "POLICE CASE FILE (MISL-E-MUQADMA)",
      formNameUr: "مثلِ مقدمہ - پولیس کیس فائل انڈیکس",
      sampleReferenceNumber: "Misl No. 102/2026 (State vs Accused)"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Part A: Primary Record (FIR & Application)",
        titleUr: "حصہ الف: بنیادی ریکارڈ (ایف آئی آر و درخواست)",
        detail: "Top leaf contains original FIR copy, written complaint, and registration entries.",
        detailUr: "سب سے اوپر ایف آئی آر کی اصل نقل، تحریری درخواست اور ابتدائی رپورٹ ہوتی ہے۔"
      },
      {
        stepNumber: 2,
        title: "Part B: Case Diaries (Zimni Bundle)",
        titleUr: "حصہ ب: ضمنیات کا بنڈل",
        detail: "All sequential Zimnis (1, 2, 3...) arranged chronologically with dates.",
        detailUr: "ترتیب وار تمام کیس ضمنیاں (۱، ۲، ۳...)۔"
      },
      {
        stepNumber: 3,
        title: "Part C: Recovery Memos & Expert Reports",
        titleUr: "حصہ ج: فردِ مقبوضگی و لیبارٹری رپورٹس",
        detail: "Recovery Memos (Fard Baramadgi), PFSA reports, medical certificates (MLC), site maps.",
        detailUr: "فردِ مقبوضگی، فارنزک اور میڈیکل سرٹیفکیٹس اور نقشہ موقع۔"
      },
      {
        stepNumber: 4,
        title: "Part D: Judicial Remand & Bail Orders",
        titleUr: "حصہ د: عدالتی احکامات و چالان",
        detail: "Magistrate remand orders, bail notices, and final 173 CrPC Challan copies.",
        detailUr: "عدالتی ریمانڈ احکامات، ضمانت نوٹسز اور حتمی چالان۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "pf-1",
        fieldName: "Index Leaf (Fahrist Misl)",
        fieldNameUr: "فہرست صفحاتِ مثل",
        sampleValue: "Page 1: FIR, Page 2-5: Zimni 1, Page 6: Recovery Memo, Page 7: Site Plan",
        sampleValueUr: "صفحہ ۱: ایف آئی آر، صفحہ ۲-۵: ضمنی ۱، صفحہ ۶: فردِ مقبوضگی، صفحہ ۷: نقشہ موقع",
        explanation: "Page-by-page table of contents ensuring no documents go missing.",
        explanationUr: "ہر صفحے کی انڈیکسنگ تاکہ کوئی ورق غائب نہ ہو سکے۔"
      }
    ],

    commonMistakes: [
      {
        mistake: "Unindexed or Unnumbered File Pages",
        mistakeUr: "فائل کے صفحات پر نمبر نہ لگانا",
        impact: "High risk of page misplacement or court objections.",
        impactUr: "عدالت میں صفحات غائب ہونے کا شک پیدا ہوتا ہے۔",
        correctionTip: "Apply official page numbers (Paging) and maintain Fahrist-e-Misl on cover.",
        correctionTipUr: "فائل کاور پر ہر ورق کا نمبر اور فہرست صفحاب لازمی رقم کریں۔"
      }
    ],

    practicalTips: [
      "Proper Misl organization helps Prosecutors quickly present evidence in trial courts without delays."
    ],

    mcqs: [
      {
        id: "misl-mcq-1",
        question: "What is the primary purpose of maintaining an Index (Fahrist) in a Police File (Misl)?",
        questionUr: "پولیس فائل (مثل) میں فہرست صفحات بنانے کا بنیادی مقصد کیا ہے؟",
        options: ["To prevent document tampering and track sequence", "For aesthetic decoration", "Only required for traffic fines", "No legal importance"],
        optionsUr: ["دستاویزات کی حفاظت اور صفحہ بندی کے لیے", "صرف خوبصورتی کے لیے", "صرف ٹریفک چالان کے لیے", "کوئی قانونی اہمیت نہیں"],
        answerIndex: 0,
        explanation: "Index prevents removal or insertion of post-dated documents during trial.",
        explanationUr: "انڈیکس سے فائل کے ورق محفوظ رہتے ہیں اور بعد میں تبدیلی ممکن نہیں رہتی۔"
      }
    ],

    relatedGuides: ["police-investigation"],
    relatedPoliceProcedure: "Police Rules Chapter 25 (Maintenance of Station Registers and Files)",
    relatedPoliceProcedureUr: "پولیس رولز باب ۲۵ (تھانہ ریکارڈ و فائل کی ترتیب)",
    relatedCourtProcedure: "Court Readers examine Misl contents at the time of Challan presentation.",
    relatedCourtProcedureUr: "چالان پیشی پر عدالتی اہلکار فائل کے صفحات کی تصدیق کرتے ہیں۔",
    keywords: ["Police File", "Misl", "Index", "Fahrist Misl", "Case Dossier", "مثلِ مقدمہ", "پولیس فائل"]
  },

  // 5. Recovery Memo (Fard-e-Maqboozgi)
  {
    id: "recovery-memo",
    title: "Recovery Memo / Fard-e-Maqboozgi u/s 103 CrPC (Educational Sample)",
    titleUr: "فردِ مقبوضگی / فرد برآمدگی زیرِ دفعہ 103 CrPC (تعلیمی نمونہ)",
    titleRomanUr: "Recovery Memo / Fard-e-Maqboozgi",
    category: "evidence",
    purpose: "Official memo documenting the seizure or recovery of crime weapons, stolen goods, or evidence u/s 103 CrPC in presence of witnesses.",
    purposeUr: "دفعہ 103 کے تحت گواہوں کی موجودگی میں آلہ قتل، مسروقہ مال یا برآمد شدہ ثبوتوں کا باقاعدہ فَرْد پر اندراج۔",
    purposeRomanUr: "Baramad shuda maal ya aala-e-qatl ko Fard par darj karna.",
    whenUsed: "Whenever physical property, weapon, or document is seized by police during search or accused disclosure.",
    whenUsedUr: "جب بھی تفتیشی افسر کوئی مال، آلہ، گاڑی یا دستاویز تحویل میں لے۔",
    whoPrepares: "Investigating Officer (IO) witnessed by at least two respectable locality witnesses.",
    whoPreparesUr: "تفتیشی افسر بمع کم از کم ۲ معزز گواہانِ موقع۔",
    relevantLaw: "Section 103 Code of Criminal Procedure 1898 & Article 40 Qanun-e-Shahadat Order 1984",
    relevantLawUr: "ضابطہ فوجداری دفعہ 103 اور قانونِ شہادت آرڈر 1984 آرٹیکل 40",
    relevantStatuteIds: ["crpc-sec-103", "qso-art-164"],

    sampleDocumentHeader: {
      officeTitle: "POLICE STATION CENTRAL - RECOVERY MEMO",
      officeTitleUr: "تھانہ سینٹرل - فردِ مقبوضگی / برآمدگی مال (تعلیمی نمونہ)",
      formName: "FORM OF SEIZURE / RECOVERY MEMO (FARD BARAMADGI)",
      formNameUr: "فارم فردِ مقبوضگی و برآمدگی مالِ مقدمہ زیرِ دفعہ 103 ضابطہ فوجداری",
      sampleReferenceNumber: "Fard Recovery in FIR No. 102/2026"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Recovery Disclosure / Search Procedure",
        titleUr: "برآمدگی کی اطلاع یا تلاشی کارروائی",
        detail: "Accused leads IO to location or police discover item during search u/s 103 CrPC.",
        detailUr: "ملزم کی نشان دہی پر یا تلاشی کے دوران مال برآمد ہوتا ہے۔"
      },
      {
        stepNumber: 2,
        title: "Joining Two Respectable Locality Witnesses",
        titleUr: "موقع کے ۲ معزز گواہوں کی شمولیت",
        detail: "Law mandates calling two independent locality witnesses to witness seizure.",
        detailUr: "قانون کے مطابق موقع کے ۲ غیر جانبدار گواہ شامل کیے جاتے ہیں۔"
      },
      {
        stepNumber: 3,
        title: "Detailed Property Description & Parcel Sealing (PULDA)",
        titleUr: "مال کی تفصیلات اور پارسل (پُلدندہ) کی سیلنگ",
        detail: "Item serial numbers, marks are listed; item wrapped in cloth parcel and sealed with wax.",
        detailUr: "مال پر موجود سیریل نمبرز درج کر کے اسے کپڑے کے پلندے میں مہر بند کیا جاتا ہے۔"
      },
      {
        stepNumber: 4,
        title: "Signatures of Witnesses & Entry in Malkhana Register No. 19",
        titleUr: "گواہوں کے دستخط اور مالخانہ رجسٹر میں اندراج",
        detail: "Witnesses sign memo; item deposited in station Malkhana via Register 19.",
        detailUr: "گواہ فَرْد پر دستخط کرتے ہیں اور مال تھانے کے مالخانہ رجسٹر ۱۹ میں جمع ہوتا ہے۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "rm-1",
        fieldName: "Description of Recovered Property",
        fieldNameUr: "تفصیل برآمد شدہ مال",
        sampleValue: "One Pistol 30 Bore, Serial No. ABC-9988 with magazine containing 2 live bullets",
        sampleValueUr: "ایک عدد پسٹل ۳۰ بور، سیریل نمبر ABC-9988 بمع میگزین و ۲ عدد زندہ گولیاں",
        explanation: "Exact physical attributes, numbers, and condition.",
        explanationUr: "مال کی دقیق ظاہری حالت اور سیریل نمبر۔"
      },
      {
        fieldId: "rm-2",
        fieldName: "Names & CNICs of Recovery Witnesses",
        fieldNameUr: "نام و ولدیت و شناختی کارڈ گواہانِ برآمدگی",
        sampleValue: "PW-1: Tariq Mahmood (CNIC 35202-1111111-1), PW-2: Usman Ali (CNIC 35202-2222222-2)",
        sampleValueUr: "گواہ ۱: طارق محمود، گواہ ۲: عثمان علی",
        explanation: "Details of two independent recovery witnesses.",
        explanationUr: "موقع پر موجود ۲ گواہوں کی مکمل شناخت۔"
      }
    ],

    commonMistakes: [
      {
        mistake: "Using Stock Police Officers as Recovery Witnesses instead of Locality Residents",
        mistakeUr: "علاقے کے شہریوں کے بجائے صرف پولیس ملازمین کو گواہ بنانا",
        impact: "Courts may doubt recovery credibility u/s 103 CrPC if locality witnesses were available but excluded.",
        impactUr: "عدالتیں دفعہ 103 کے تحت ایسی برآمدگی کو مشکوک قرار دے سکتی ہیں۔",
        correctionTip: "Always make bona fide efforts to join independent private witnesses from the locality.",
        correctionTipUr: "ہمیشہ موقع پر موجود مقامی شہریوں کو گواہ بنانے کی باقاعدہ کوشش کریں۔"
      }
    ],

    practicalTips: [
      "Wax seals (Mohar Pulda) placed on recovery parcels must match the sample seal impression attached to the memo."
    ],

    mcqs: [
      {
        id: "rm-mcq-1",
        question: "How many respectable locality witnesses are required by Section 103 CrPC during a search/seizure?",
        questionUr: "دفعہ 103 CrPC کے تحت تلاشی و برآمدگی کے وقت علاقے کے کتنے معزز گواہ ہونا لازمی ہیں؟",
        options: ["At least two", "At least five", "Only one", "Witnesses are not mandatory"],
        optionsUr: ["کم از کم دو", "کم از کم پانچ", "صرف ایک", "گواہ لازمی نہیں ہیں"],
        answerIndex: 0,
        explanation: "Section 103(1) CrPC requires calling two or more respectable inhabitants of the locality.",
        explanationUr: "دفعہ 103(1) کے مطابق کم از کم ۲ معزز مقامی باشندوں کی موجودگی قانوناً ضروری ہے۔"
      }
    ],

    relatedGuides: ["police-investigation"],
    relatedPoliceProcedure: "Police Rules Chapter 22 & 25 (Register 19 Malkhana entries & Pulda sealing)",
    relatedPoliceProcedureUr: "پولیس رولز باب ۲۲ و ۲۵ (مالخانہ رجسٹر ۱۹ میں اندراج)",
    relatedCourtProcedure: "Seized property produced in court as Exhibit (Ex. P-1) during witness testimony.",
    relatedCourtProcedureUr: "برآمد شدہ مال عدالت میں بطورِ نمائش (Ex. P-1) پیش کیا جاتا ہے۔",
    keywords: ["Recovery Memo", "Fard Maqboozgi", "103 CrPC", "Malkhana", "Seizure", "Witnesses", "فردِ مقبوضگی", "برآمدگی", "مالخانہ"]
  },

  // Master Arrest & Custody Document
  {
    id: "arrest-custody-guide",
    title: "Arrest & Custody — Comprehensive Legal, Police & Court Master Guide",
    titleUr: "گرفتاری و تحویل — قانون، پولیس عملی ضابطہ اور عدالتی طریقہ کار",
    titleRomanUr: "Giraftari aur Custody Comprehensive Guide",
    category: "custody",
    jurisdiction: "Pakistan",
    purpose: "Provides a complete statutory, procedural, and constitutional framework governing Arrest & Custody in Pakistan. Covers legal authority, warrantless vs warrant arrests, Arrest Memos, Jama Talashi, female search, 24-hour Magistrate production, physical/judicial remand u/s 167 CrPC, MLC medical checks, release/bail/discharge u/s 63 CrPC, juvenile/women safeguards, responsibility matrix, and 6 operational scenarios.",
    purposeUr: "پاکستان میں گرفتاری اور پولیس تحویل کا مکمل قانونی و عملی رہنما۔ بغیر وارنٹ گرفتاری (دفعہ 54)، وارنٹ تعمیل (دفعہ 75-86)، فردِ گرفتاری و جامع تلاشی (دفعہ 51 و 52)، آئینی حقوق (آرٹیکلز 4، 9، 10، 10-A)، چوبیس گھنٹوں میں پیشی (دفعہ 61)، جسمانی و جوڈیشل ریمانڈ (دفعہ 167)، طبی معائنہ (MLC)، باریابی و ڈسچارج (دفعہ 63)، خواتین و بچوں کے تحفظات، ذمہ داریوں کا میٹرکس اور ۶ عملدرآمدی مثالیں۔",
    purposeRomanUr: "Pakistan mein giraftari aur police custody ka complete legal aur field procedure.",
    whenUsed: "Applied whenever a police officer detains or arrests a suspect in a criminal case, prepares custody documentation, or produces the accused before a Judicial Magistrate for remand or discharge.",
    whenUsedUr: "کسی جرم میں ملزم کو گرفتار کرتے وقت، قانونی کاغذات بناتے وقت، یا ریمانڈ و ڈسچارج کے لیے مجسٹریٹ کے سامنے پیشی کے موقع پر۔",
    whoPrepares: "Investigating Officer (IO), Police Station Duty Officer / SHO, and Judicial Magistrate.",
    whoPreparesUr: "تفتیشی افسر (IO)، محرر / ایس ایچ او، اور علاقہ جوڈیشل مجسٹریٹ۔",
    responsibleRole: "Investigating Officer (IO) & Judicial Magistrate",
    responsibleRoleUr: "تفتیشی افسر اور جوڈیشل مجسٹریٹ",
    relevantLaw: "Code of Criminal Procedure 1898 (Sections 46, 51, 52, 54, 55, 61, 63, 75–86, 167); Constitution of Pakistan 1973 (Articles 4, 9, 10, 10-A); Punjab Police Rules 1934 (Chapter 26); Juvenile Justice System Act 2018",
    relevantLawUr: "ضابطہ فوجداری ۱۸۹۸ (دفعات 46، 51، 52، 54، 55، 61، 63، 75 تا 86، 167)؛ آئینِ پاکستان (آرٹیکلز 4، 9، 10، 10-A)؛ پنجاب پولیس رولز باب ۲۶؛ جؤنائل جسٹس سسٹم ایکٹ ۲۰۱۸",
    relevantStatuteIds: ["crpc-sec-54", "crpc-sec-61", "crpc-sec-167", "constitution-art-10"],

    lawVsPractice: {
      law: "Under CrPC Sections 54 & 61 and Article 10 of the Constitution, arrest is a statutory restraint on personal liberty requiring verifiable legal grounds, immediate notification of reasons, written inventory of search u/s 51 CrPC, and mandatory production before a Judicial Magistrate within 24 hours. The registration of an FIR alone does not grant automatic license to arrest without reasonable suspicion and necessity.",
      lawUr: "ضابطہ فوجداری کی دفعات 54 و 61 اور آئین کے آرٹیکل 10 کے تحت گرفتاری فرد کی آزادی پر قانونی قدغن ہے جس کے لیے معقول وجوہات، فوری آگاہی، جامع تلاشی کا اندراج اور ۲۴ گھنٹوں میں مجسٹریٹ کے سامنے پیشی لازمی ہے۔ صرف ایف آئی آر میں نامزدگی خودکار گرفتاری کا جواز نہیں بنتی۔",
      practice: "In field practice, police often execute arrests immediately upon FIR registration without verifying preliminary evidence, delay formal arrest entries until remand hearings, or ignore MLC requirements. Establishing prompt documentation (Fard-e-Giraftari, Lockup Register No. 2 entry, and Ruka Medical) prevents legal invalidation in court.",
      practiceUr: "عملی طور پر بعض اوقات پولیس شواہد کی تحقیق کے بغیر محض نامزدگی پر گرفتاری کر لیتی ہے یا روزنامچہ میں تاخیر سے اندراج کرتی ہے۔ باقاعدہ فردِ گرفتاری، رجسٹر نمبر 2 اور فوری میڈیکل کا اندراج پولیس اور ملزم دونوں کے لیے قانونی تحفظ کا باعث بنتا ہے۔",
      checklist: [
        "Verify specific statutory ground (Sec 54 CrPC clause or Court Warrant) before making an arrest.",
        "Inform the arrested person of the explicit grounds of arrest & right to consult a defense lawyer (Art 10(1)).",
        "Prepare Arrest & Personal Search Memo (Fard-e-Giraftari & Jama Talashi) attested by two independent witnesses.",
        "Notify a family member or relative immediately regarding the arrest location and record the call in Roznamcha.",
        "Conduct a pre-lockup medical examination (MLC) to record pre-existing physical conditions.",
        "Produce the accused before the nearest Judicial Magistrate within 24 hours (excluding transit time u/s 61 CrPC).",
        "Transmit copies of Case Diaries (Zimni) when requesting physical remand u/s 167 CrPC."
      ],
      checklistUr: [
        "گرفتاری سے پہلے قانونی بنیاد (دفعہ 54 کی ذیلی شق یا عدالت کا وارنٹ) کی تصدیق کریں۔",
        "ملزم کو گرفتاری کی وجوہات اور وکیل صفائی سے مشورے کے آئینی حق سے آگاہ کریں (آرٹیکل 10)۔",
        "دو آزاد گواہوں کی موجودگی میں فردِ گرفتاری و جامع تلاشی (دفعہ 51) موقع پر تیار کریں۔",
        "اہلِ خانہ کو گرفتاری کی اطلاع دیں اور روزنامچہ کالم میں کال کا وقت درج کریں۔",
        "حوالات میں بند کرنے سے قبل سرکاری ہسپتال سے میڈیکل معائنہ (MLC) کروا کر جسمانی حالت نوٹ کریں۔",
        "سفر کے وقت کے علاوہ ۲۴ گھنٹوں کے اندر علاقہ مجسٹریٹ کے سامنے لازمی پیش کریں۔",
        "جسمانی ریمانڈ کی استدعا (دفعہ 167) کے ساتھ تفتیشی ضمنی کی نقول پیش کریں۔"
      ],
      example: "In a cognizable robbery case, IO arrests suspect based on stolen property recovery, prepares Fard-e-Giraftari with 2 witnesses, enters Lockup Register No. 2, gets MLC from DHQ Hospital, and produces suspect before Magistrate in 18 hours requesting 3-day physical remand for weapon recovery.",
      exampleUr: "ڈکیتی کے مقدمے میں مسروقہ مال کی برآمدگی پر تفتیشی نے ملزم کو گرفتار کر کے فردِ گرفتاری تیار کی، رجسٹر نمبر 2 میں اندراج کیا، ڈی ایچ کیو سے میڈیکل کروایا اور ۱۸ گھنٹے میں مجسٹریٹ کے سامنے پیش کر کے آلہ قتل برآمدگی کے لیے ۳ دن کا جسمانی ریمانڈ حاصل کیا۔"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Establishing Legal Basis & Pre-Arrest Verification",
        titleUr: "قانونی بنیاد کا تعین اور گرفتاری سے قبل تصدیق",
        detail: "Confirm whether the offense is cognizable (Sec 54 CrPC) or if a valid Court Warrant (Sec 75 CrPC) exists. Ensure arrest is necessary for investigation, preventing crime, or securing presence, rather than routine action.",
        detailUr: "تصدیق کریں کہ کیا جرم قابلِ دست اندازی ہے (دفعہ 54) یا عدالت کا وارنٹ موجود ہے۔ یقینی بنائیں کہ گرفتاری تفتیش کے لیے واقعی ضروری ہے نہ کہ محض رسمی۔"
      },
      {
        stepNumber: 2,
        title: "Execution of Arrest & Physical Seizure (Section 46 CrPC)",
        titleUr: "گرفتاری کی عملداری (دفعہ 46 ضابطہ فوجداری)",
        detail: "Police officer touches or confines the body of the person unless there be a submission to custody by word or action. Force must be proportionate; no unnecessary restraint.",
        detailUr: "پولیس افسر جسم کو تحویل میں لیتا ہے تاوقتیکہ ملزم خود کو پیش کر دے۔ غیر ضروری طاقت کا استعمال ممنوع ہے۔"
      },
      {
        stepNumber: 3,
        title: "Communicating Grounds & Right to Legal Counsel (Article 10(1))",
        titleUr: "گرفتاری کی وجوہات اور وکیل کا حق آگاہ کرنا (آرٹیکل 10)",
        detail: "Immediately inform the arrestee why they are being arrested and allow them to contact a family member or defense lawyer.",
        detailUr: "ملزم کو فوری طور پر گرفتاری کی وجہ بتائیں اور اہل خانہ یا وکیل سے رابطہ کی اجازت دیں۔"
      },
      {
        stepNumber: 4,
        title: "Personal Search (Jama Talashi) & Inventory (Sections 51/52 CrPC)",
        titleUr: "جامع تلاشی کا فرد اور سامان کی حفاظت (دفعات 51/52)",
        detail: "Search the arrested person, list all recovered articles in Fard Jama Talashi, place items in Malkhana safe custody (Register 19). Female search MUST be conducted by a female officer with strict decency (Sec 52).",
        detailUr: "ملزم کی تلاشی لے کر فردِ جامع تلاشی مرتب کریں اور سامان مالخانہ (رجسٹر 19) میں محفوظ کریں۔ خاتون کی تلاشی صرف خاتون پولیس اہلکار ہی لے گی (دفعہ 52)۔"
      },
      {
        stepNumber: 5,
        title: "Medical Examination (MLC) & Police Station Register No. 2 Entry",
        titleUr: "طبی معائنہ (MLC) اور تھانہ رجسٹر نمبر 2 میں اندراج",
        detail: "Issue Ruka Medical to send arrestee to Govt Hospital prior to lockup. Record arrival, search details, and medical check in Lockup Register No. 2 (Jurisdiction: Punjab, Pakistan - PPR Form 25.56(2)).",
        detailUr: "حوالات میں بند کرنے سے قبل میڈیکل چٹ جاری کر کے ہسپتال بھیجیں اور آمد و تلاشی کا اندراج تھانہ کے رجسٹر نمبر 2 میں کریں۔"
      },
      {
        stepNumber: 6,
        title: "24-Hour Production Before Magistrate & Remand Procedure (Sec 61 & 167 CrPC)",
        titleUr: "۲۴ گھنٹوں میں مجسٹریٹ کے سامنے پیشی و ریمانڈ (دفعات 61 و 167)",
        detail: "Produce accused before Judicial Magistrate within 24 hours. Submit application for physical remand with Zimni entries if further custody is needed for recovery, or accept judicial custody / bail / discharge.",
        detailUr: "۲۴ گھنٹے کے اندر مجسٹریٹ کے سامنے پیش کریں۔ مزید حراست درکار ہو تو تفتیشی ضمنی کے ساتھ جسمانی ریمانڈ کی درخواست پیش کریں، وگرنہ جوڈیشل حراست یا باریابی کا حکم لیں۔"
      }
    ],

    sampleFields: [
      { fieldId: "f1", fieldName: "Accused Name & CNIC", fieldNameUr: "نام ملزم و قومی شناختی کارڈ", sampleValue: "Tariq Mahmood, CNIC: 35202-1234567-1", sampleValueUr: "طارق محمود، شناختی کارڈ: 35202-1234567-1", explanation: "Compulsory identification detail for lockup and court records.", explanationUr: "حوالات اور عدالتی ریکاڈ کا بنیادی لازمی اندراج۔" },
      { fieldId: "f2", fieldName: "Exact Date, Time & Place of Arrest", fieldNameUr: "تاریخ، وقت اور مقامِ گرفتاری", sampleValue: "12-02-2026 at 14:30 HRS, Liberty Market, Lahore", sampleValueUr: "12-02-2026 بوقت 14:30 بجے، لبرٹی مارکیٹ، لاہور", explanation: "Calculates the statutory 24-hour deadline u/s 61 CrPC.", explanationUr: "دفعہ 61 کے تحت ۲۴ گھنٹے کی قانونی حد کا تعین کرتا ہے۔" },
      { fieldId: "f3", fieldName: "Specific Offense & Authority", fieldNameUr: "مقدمہ/جرم اور قانونی اختیار", sampleValue: "FIR No. 102/2026 u/s 379/411 PPC (Warrantless u/s 54 CrPC Clause 1st)", sampleValueUr: "مقدمہ نمبر 102/2026 بجرم 379/411 تعزیراتِ پاکستان (بغیر وارنٹ زیر دفعہ 54 شق اول)", explanation: "Shows specific legal power exercised by IO.", explanationUr: "تفتیشی افسر کے استعمال کردہ قانونی اختیار کو ظاہر کرتا ہے۔" },
      { fieldId: "f4", fieldName: "Jama Talashi Inventory (Sec 51 CrPC)", fieldNameUr: "فردِ جامع تلاشی سامان", sampleValue: "1 Mobile Phone (Samsung A32), Rs. 4,500 cash, 1 silver ring, CNIC card", sampleValueUr: "۱ عدد موبائل فون سام سنگ، نقد ۴۵۰۰ روپے، ۱ عدد چاندی کی انگوٹھی، شناختی کارڈ", explanation: "Protects suspect's property and recorded in Malkhana Register 19.", explanationUr: "ملزم کی ملکیت کا تحفظ اور مالخانہ رجسٹر 19 کا اندراج۔" },
      { fieldId: "f5", fieldName: "Relative Informed & Communication Time", fieldNameUr: "اطلاع دہندہ رشتہ دار کا نام و وقت", sampleValue: "Brother Rashid Mahmood informed via phone at 15:00 HRS (Roznamcha Report No. 18)", sampleValueUr: "بائی راشد محمود کو بذریعہ فون بوقت 15:00 بجے اطلاع دی گئی (روزنامچہ رپورٹ نمبر 18)", explanation: "Mandatory constitutional compliance under Article 10(1).", explanationUr: "آئین کے آرٹیکل 10(1) کے تحت لازمی قانونی تعمیل۔" }
    ],

    sampleDocumentHeader: {
      officeTitle: "POLICE PRACTICAL WORK — ARREST & CUSTODY MODULE",
      officeTitleUr: "پولیس عملی کام — گرفتاری و تحویل کا بنیادی تعلیمی ماڈیول",
      formName: "COMPREHENSIVE ARREST & CUSTODY SPECIFICATION",
      formNameUr: "جامع ضابطہ و رہنما گرفتاری و تحویل",
      sampleReferenceNumber: "PPW-CUSTODY-2026-PAK"
    },

    commonMistakes: [
      { mistake: "Arresting on mere verbal nomination without preliminary verification.", mistakeUr: "ابتدائی تصدیق کے بغیر محض زبانی نامزدگی پر گرفتاری۔", impact: "High risk of illegal arrest; violates PLD 2018 SC 595 guidelines.", impactUr: "غیر قانونی گرفتاری کا خدشہ؛ سپریم کورٹ کے رہنما اصولوں کی خلاف ورزی۔", correctionTip: "Verify basic evidence / presence before executing arrest.", correctionTipUr: "گرفتاری سے قبل ابتدائی ثبوت و موجودگی کی تصدیق کریں۔" },
      { mistake: "Delaying formal arrest entry in Roznamcha and Fard-e-Giraftari.", mistakeUr: "روزنامچہ اور فردِ گرفتاری میں وقت کا غلط یا تاخیری اندراج۔", impact: "Creates suspicion of unrecorded police custody and habeas corpus liability u/s 491 CrPC.", impactUr: "غیر قانونی حراست کا تاثر اور دفعہ 491 کے تحت عدالت عالیہ میں نوٹس کا خطرہ۔", correctionTip: "Prepare Fard-e-Giraftari at the spot and record Roznamcha immediately.", correctionTipUr: "موقع پر فردِ گرفتاری بنائیں اور فوری روزنامچہ درج کریں۔" },
      { mistake: "Exceeding 24 hours without Judicial Magistrate remand order.", mistakeUr: "مجسٹریٹ کے حکم کے بغیر چوبیس گھنٹے سے زیادہ پولیس حراست۔", impact: "Violates Section 61 CrPC and Article 10(2) of the Constitution.", impactUr: "دفعہ 61 اور آئین کے آرٹیکل 10(2) کی براہِ راست خلاف ورزی۔", correctionTip: "Always produce suspect before Magistrate within 24 hours excluding travel.", correctionTipUr: "سفر کا وقت نکال کر ۲۴ گھنٹوں میں ہر صورت پیش کریں۔" },
      { mistake: "Searching female suspects without female police officers.", mistakeUr: "خواتین ملزمان کی مرد اہلکار کے ذریعے تلاشی۔", impact: "Gross violation of Section 52 CrPC and fundamental dignity.", impactUr: "دفعہ 52 کی سنگین خلاف ورزی اور اخلاقی و قانونی بطلان۔", correctionTip: "Must involve female police personnel for female search.", correctionTipUr: "خواتین کی تلاشی کے لیے لازماً لیڈی کانسٹیبل شامل کریں۔" },
      { mistake: "Omitting pre-lockup medical examination (MLC).", mistakeUr: "حوالات میں بند کرنے سے پہلے میڈیکل معائنہ نہ کروانا۔", impact: "Leaves IO vulnerable to false custodial torture allegations.", impactUr: "تفتیشی پر تشدد کے جھوٹے الزامات کا راستہ کھلتا ہے۔", correctionTip: "Always obtain medical examination prior to entering suspect into lockup.", correctionTipUr: "حوالات داخلے سے پہلے سرکاری ہسپتال سے ایم ایل سی کروائیں۔" }
    ],

    practicalTips: [
      { tip: "Maintain strict lockup register entries (Register No. 2) including feeding times and visitor entries.", tipUr: "حوالات رجسٹر نمبر 2 میں کھراک، ملاقات اور تلاشی کا باقاعدہ اندراج رکھیں۔" },
      { tip: "When seeking physical remand u/s 167 CrPC, clearly write specific progress in Case Diaries (Zimnis) showing why custody is indispensable.", tipUr: "جسمانی ریمانڈ کے لیے کیس ڈائری (ضمنی) میں برآمدگی کی واضح وجوہات تحریر کریں۔" },
      { tip: "Ensure juveniles are dealt with strictly under Juvenile Justice System Act 2018 (no handcuffing, Observation Home placement).", tipUr: "کم سن ملزمان کے لیے جؤنائل ایکٹ ۲۰۱۸ کے مطابق ہتھکڑی سے اجتناب اور آبزرویشن ہوم میں رکھیں۔" }
    ],

    submodulesData: [
      { code: "SUB-A", title: "Arrest — Basic Legal Framework", titleUr: "گرفتاری — بنیادی قانونی ساخت", content: "Under Section 46 CrPC, arrest consists of the actual touch or confinement of the body, unless there is submission to custody by word or action. Detention is temporary holding for questioning without lockup entry; arrest is formal deprivation of liberty under statutory authority.", contentUr: "دفعہ 46 ضابطہ فوجداری کے تحت گرفتاری سے مراد ملزم کا جسمانی طور پر تحویل میں لینا ہے سوائے اس کے کہ وہ خود کو پیش کر دے۔ عارضی حراست اور باقاعدہ گرفتاری میں بنیادی فرق حوالات اور سرکاری رجسٹر کا اندراج ہے۔", points: ["Defined u/s 46 CrPC", "Detention vs Formal Arrest distinction", "Who may arrest: Police, Private Citizen (Sec 59), Magistrate (Sec 64/65)", "Judicial control over personal liberty"], pointsUr: ["دفعہ 46 ضابطہ فوجداری کے تحت تعریف", "عارضی روک ٹوک اور باقاعدہ گرفتاری کا فرق", "گرفتاری کا اختیار: پولیس، عام شہری (دفعہ 59)، مجسٹریٹ (دفعہ 64/65)", "شخصی آزادی پر عدالتی کنٹرول"] },
      { code: "SUB-B", title: "Grounds & Authority for Arrest", titleUr: "گرفتاری کی وجوہات و قانونی اختیارات", content: "Arrest requires reasonable suspicion and credible information. The Supreme Court of Pakistan (PLD 2018 SC 595 Sughra Bibi) held that FIR registration does NOT give police automatic power to arrest every named accused without preliminary inquiry or necessity.", contentUr: "گرفتاری کے لیے معقول شک اور معتبر معلومات کا ہونا ضروری ہے۔ سپریم کورٹ کے فیصلے (PLD 2018 SC 595) کے مطابق ایف آئی آر کا درج ہونا تمام نامزد افراد کی فوری گرفتاری کا خودکار جواز نہیں بنتا۔", points: ["Reasonable suspicion test", "Cognizable offense connection required", "FIR does not mean automatic arrest", "Preventing flight or destruction of evidence"], pointsUr: ["معقول شک کی قانونی کسوٹی", "قابلِ دست اندازی جرم سے تعلق", "ایف آئی آر پر خودکار گرفتاری کی ممانعت", "ملزم کے فرار یا ثبوت مٹانے کو روکنا"] },
      { code: "SUB-C", title: "Arrest Without Warrant (Sections 54 & 55 CrPC)", titleUr: "بغیر وارنٹ گرفتاری (دفعات 54 و 55 ضابطہ فوجداری)", content: "Section 54 CrPC lists 9 statutory categories where a police officer may arrest without a Magistrate warrant: cognizable offense involvement, housebreaking implements, proclaimed offender, stolen property possession, police obstruction, deserter, extraditable offense, breach of release condition, or written requisition u/s 55 CrPC.", contentUr: "دفعہ 54 کے تحت 9 مختلف حالات میں پولیس بغیر وارنٹ گرفتار کر سکتی ہے: قابلِ دست اندازی جرم، نقب زنی کے آلات، اشتہاری مجرم، مسروقہ مال، پولیس ڈیوٹی میں رکاوٹ، فراری اہلکار، بیرونی ملک سے مطلوب، یا دفعہ 55 کا حکم۔", points: ["9 Clauses under Section 54 CrPC", "Vagrants & Habitual Offenders u/s 55 CrPC", "Must record specific grounds in Zimni", "Subject to strict judicial scrutiny"], pointsUr: ["دفعہ 54 کی 9 ذیلی شقیں", "عادتن مجرموں کی گرفتاری زیر دفعہ 55", "ضمنی میں وجوہات کا اندراج لازمی", "عدالتی جائزے کے تابع"] },
      { code: "SUB-D", title: "Arrest With Warrant (Sections 75–86 CrPC)", titleUr: "وارنٹ کے ساتھ گرفتاری (دفعات 75 تا 86 ضابطہ فوجداری)", content: "A warrant of arrest issued by a Court u/s 75 CrPC must be in writing, signed by the presiding officer, and bear the court seal. Police must show the warrant or notify its substance to the arrestee u/s 80 CrPC and produce the person before court u/s 81 CrPC.", contentUr: "عدالت سے جاری کردہ وارنٹ تحریری، جج کے دستخط شدہ اور عدالتی مہر سے مزین ہونا ضروری ہے۔ دفعہ 80 کے تحت ملزم کو وارنٹ دکھایا جائے گا اور دفعہ 81 کے تحت متعلقہ عدالت پیش کیا جائے گا۔", points: ["Warrant requirements u/s 75 CrPC", "Bailable (Sec 76) vs Non-Bailable Warrant", "Notification of substance u/s 80 CrPC", "Production before issuing Court u/s 81 CrPC"], pointsUr: ["وارنٹ کے قانونی لوازمات (دفعہ 75)", "قابلِ ضمانت اور ناقابلِ ضمانت وارنٹ", "ملزم کو وارنٹ کی مطلعی (دفعہ 80)", "متعلقہ عدالت میں پیشی (دفعہ 81)"] },
      { code: "SUB-E", title: "Arrest Memo & Documentation (Fard-e-Giraftari)", titleUr: "فردِ گرفتاری و پولیس دستاویزات", content: "Arrest Memo documents the exact date, time, location, arresting officer rank, offense details, and 2 independent witnesses. In Punjab, Pakistan, recorded under Punjab Police Rules Chapter 26 Form 25.56(2) and Lockup Register No. 2.", contentUr: "فردِ گرفتاری میں وقت، تاریخ، مقام، گرفتار کنندہ کا عہدہ، جرم اور ۲ گواہان کے دستخط ہوتے ہیں۔ پنجاب میں پولیس رولز باب ۲۶ فارم ۲۵.۵۶(۲) اور حوالات رجسٹر نمبر ۲ میں درج ہوتا ہے۔ [Jurisdiction: Punjab, Pakistan]", points: ["Essential fields of Fard-e-Giraftari", "Two independent witness signatures", "Lockup Register No. 2 entry", "Punjab Police Rules 1934 compliance"], pointsUr: ["فردِ گرفتاری کے لازمی خانے", "دو غیر جانبدار گواہوں کے دستخط", "تھانہ رجسٹر نمبر 2 میں انداج", "پنجاب پولیس رولز 1934 کی تعمیل"] },
      { code: "SUB-F", title: "Personal Search & Female Search (Sections 51 & 52 CrPC)", titleUr: "جامع تلاشی و خواتین کی تلاشی (دفعات 51 و 52)", content: "Under Section 51 CrPC, all articles seized from arrestee are listed in Fard Jama Talashi and safely stored in Malkhana (Register 19). Section 52 CrPC mandates that search of a female suspect MUST be conducted by another female with strict decency.", contentUr: "دفعہ 51 کے تحت تلاشی میں برآمد سامان کا فرد بنتا ہے اور مالخانہ رجسٹر 19 میں رکھا جاتا ہے۔ دفعہ 52 کے تحت خاتون ملزم کی تلاشی صرف خاتون پولیس اہلکار ہی کمالِ شائستگی سے لے گی اور کوئی مرد اہلکار شامل نہیں ہوگا۔", points: ["Section 51 personal search inventory", "Malkhana Register 19 deposit", "Section 52 female search mandatory rule", "Strict privacy & decency standards"], pointsUr: ["دفعہ 51 فردِ جامع تلاشی", "مالخانہ رجسٹر 19 میں حفاظت", "دفعہ 52 کے تحت خاتون کی تلاشی کا لازمی قانون", "شائستگی اور رازداری کے معیار"] },
      { code: "SUB-G", title: "Informing Arrested Person & Family Notification", titleUr: "ملزم کو آگاہی و لواحقین کو اطلاع", content: "Under Article 10(1) of the Constitution, the arrestee must be informed of the grounds of arrest as soon as possible and given access to legal counsel. Police must inform a family member or friend and record the phone call / dispatch in Roznamcha.", contentUr: "آئین کے آرٹیکل 10(1) کے تحت ملزم کو گرفتاری کی وجوہات سے مطلع کرنا اور وکیل سے مشورے کا حق دینا لازمی ہے۔ رشتہ داروں کو اطلاع دے کر روزنامچہ میں فون کال کی رپورٹ درج کی جاتی ہے۔", points: ["Article 10(1) Constitutional right", "Inform grounds as soon as possible", "Right to legal counsel of choice", "Family notification Roznamcha entry"], pointsUr: ["آئین کے آرٹیکل 10(1) کے تحت حق", "فوری وجوہات سے آگاہی", "پسند کے وکیل سے مشورے کا حق", "رشتہ داروں کو اطلاع کا روزنامچہ اندراج"] },
      { code: "SUB-H", title: "Constitutional Rights & Legal Safeguards", titleUr: "آئینی حقوق اور قانونی ضمانتیں", content: "Four key Constitutional Articles protect arrestees in Pakistan: Art 4 (Inalienable right to be treated according to law), Art 9 (Security of person), Art 10 (Safeguards as to arrest & detention), Art 10-A (Right to fair trial).", contentUr: "آئینِ پاکستان کے ۴ بنیادی آرٹیکلز ملزم کی حفاظت کرتے ہیں: آرٹیکل 4 (قانون کے مطابق سلوک)، آرٹیکل 9 (جان و مال کا تحفظ)، آرٹیکل 10 (گرفتاری سے تحفظ)، آرٹیکل 10-A (منصفانہ ٹرائل کا حق)۔", points: ["Article 4: Treatment in accordance with law", "Article 9: Right to life & liberty", "Article 10(1) & (2): Arrest safeguards & 24-hr limit", "Article 10-A: Due process & fair trial"], pointsUr: ["آرٹیکل 4: قانون کے مطابق سلوک", "آرٹیکل 9: زندگی و آزادی کا تحفظ", "آرٹیکل 10: گرفتاری کا تحفظ و ۲۴ گھنٹے کی حد", "آرٹیکل 10-A: فیئر ٹرائل اور منصفانہ طریقہ"] },
      { code: "SUB-I", title: "24-Hour Production Before Magistrate (Section 61 CrPC)", titleUr: "مجسٹریٹ کے سامنے ۲۴ گھنٹوں میں پیشی (دفعہ 61)", content: "Section 61 CrPC & Article 10(2) Constitution mandate that an arrested person must be produced before the nearest Judicial Magistrate within 24 hours, excluding transit time. Detention beyond 24 hours without court order is illegal habeas corpus u/s 491 CrPC.", contentUr: "دفعہ 61 اور آئین کے آرٹیکل 10(2) کے تحت ملزم کو ۲۴ گھنٹوں میں (سفر کا وقت نکال کر) مجسٹریٹ کے سامنے پیش کرنا لازمی ہے۔ اس کے بغیر حراست غیر قانونی حبسِ بے جا سمجھی جاتی ہے (دفعہ 491)۔", points: ["Mandatory 24-hour clock", "Transit time excluded", "Requires Judicial Magistrate order for continuation", "Habeas Corpus remedy u/s 491 CrPC"], pointsUr: ["۲۴ گھنٹے کی لازمی عدالتی گھڑی", "سفر کا وقت شامل نہیں", "حراست میں توسیع کے لیے مجسٹریٹ کا تحریری حکم", "حبسِ بے جا (دفعہ 491) کی کارروائی"] },
      { code: "SUB-J", title: "Police Physical Remand u/s 167 CrPC vs Judicial Remand", titleUr: "جسمانی ریمانڈ زیر دفعہ 167 بمقابلہ جوڈیشل ریمانڈ", content: "Physical remand u/s 167 CrPC places suspect in police custody for interrogation and recovery. Magistrate must review Case Diaries (Zimnis) and pass a reasoned order. Aggregate physical remand cannot exceed 14/15 days. Judicial remand sends suspect to prison.", contentUr: "جسمانی ریمانڈ (دفعہ 167) کے تحت ملزم برآمدگی و تفتیش کے لیے پولیس کے پاس رہتا ہے۔ مجسٹریٹ ضمنی کا جائزہ لے کر تحریری وجوہات سے حکم دیتا ہے۔ جسمانی ریمانڈ کی کل حد ۱۵ دن سے زیادہ نہیں ہو سکتی۔ جوڈیشل ریمانڈ پر ملزم کو جیل بھیج دیا جاتا ہے۔", points: ["Physical Remand u/s 167 CrPC", "Magistrate checks Zimnis for genuine grounds", "14/15 days maximum aggregate limit", "Judicial Remand (Prisons Department custody)"], pointsUr: ["دفعہ 167 کے تحت جسمانی ریمانڈ", "مجسٹریٹ ضمنی کا جائزہ لے کر وجہ درج کرتا ہے", "مجموعی حد ۱۵ دن سے زیادہ ممنوع", "جوڈیشل ریمانڈ (جیل بھیجنا)"] },
      { code: "SUB-K", title: "Physical & Medical Examination (MLC)", titleUr: "طبی معائنہ (MLC)", content: "Prior to entering a suspect into police lockup, a Medico-Legal Certificate (MLC) / Ruka Medical must be obtained from a government hospital to document any pre-existing injuries or physical conditions, protecting both suspect and IO.", contentUr: "حوالات میں بند کرنے سے قبل سرکاری ہسپتال سے میڈیکل معائنہ (MLC) کروانا لازمی ہے تاکہ ملزم کی جسمانی حالت اور چوٹوں کا ریکارڈ موجود رہے اور تشدد کا لغو الزام نہ لگ سکے۔", points: ["Ruka Medical prior to lockup entry", "Conducted at Government Hospital / THQ / DHQ", "Documents pre-existing marks/injuries", "Protects IO against custodial torture claims"], pointsUr: ["حوالات داخلے سے قبل میڈیکل چٹ", "سرکاری ہسپتال سے معائنہ", "سابقی چوٹوں اور نشانات کا ریکارڈ", "تفتیشی پر غلط الزام کا تدارک"] },
      { code: "SUB-L", title: "Release, Bail & Judicial Discharge (Section 63 CrPC)", titleUr: "باریابی، ضمانت اور عدالتی ڈسچارج (دفعہ 63)", content: "Under Section 63 CrPC, a person arrested by police shall NOT be discharged except on their own bond, or on bail (u/s 496/497 CrPC), or under special order of a Magistrate (Judicial Discharge when suspect is found innocent). Arrest is distinct from conviction.", contentUr: "دفعہ 63 کے تحت گرفتار شخص کو صرف ذاتی مچلکے، بائلا (ضمانت)، یا مجسٹریٹ کے ڈسچارج حکم پر ہی رہا کیا جا سکتا ہے۔ جب تفتیش میں ملزم بے گناہ پایا جائے تو مجسٹریٹ ڈسچارج آرڈر پاس کرتا ہے۔", points: ["Section 63 CrPC Discharge rules", "Police Bail for bailable offenses (Sec 496)", "Judicial Discharge when found innocent", "Arrest is investigative, not conviction"], pointsUr: ["دفعہ 63 کے تحت باریابی کے قواعد", "قابلِ ضمانت جرائم میں پولیس ضمانت (دفعہ 496)", "بے گناہی پر مجسٹریٹ کا ڈسچارج حکم", "گرفتاری تفتیشی کارروائی ہے، سزا نہیں"] },
      { code: "SUB-M", title: "Safeguards for Women, Children & Vulnerable Persons", titleUr: "خواتین، بچوں اور کمزور افراد کی گرفتاری کے تحفظات", content: "Female suspects must be searched only by female personnel (Sec 52 CrPC) and guarded by female constables. Under Juvenile Justice System Act 2018 (JJSA), juveniles cannot be handcuffed, must be kept in Observation Homes, and probation officer notified.", contentUr: "خواتین ملزمان کی تلاشی صرف لیڈی کانسٹیبل لے گی۔ جؤنائل جسٹس سسٹم ایکٹ ۲۰۱۸ (JJSA) کے تحت بچوں کو ہتھکڑی لگانا ممنوع ہے، انہیں آبزرویشن ہوم میں رکھا جائے گا اور پروبیشن افسر کو مطلع کیا جائے گا۔", points: ["Female suspect search u/s 52 CrPC", "JJSA 2018 prohibition on handcuffing children", "Observation Home placement instead of police lockup", "Immediate notification to Probation Officer"], pointsUr: ["خواتین کی تلاشی زیر دفعہ 52", "جؤنائل ایکٹ ۲۰۱۸ کے تحت ہتھکڑی کی ممانعت", "تھانہ حوالات کے بجائے آبزرویشن ہوم میں رکھنا", "پروبیشن افسر کو فوری اطلاع"] },
      { code: "SUB-N", title: "Special Arrest Cases Architecture", titleUr: "خصوصی کیسز میں گرفتاری کا طریقہ کار", content: "Special cases include Proclaimed Offenders u/s 87/88 CrPC, absconders, suspects already in prison custody (requiring Production Warrant u/s 267 CrPC), and extraditable fugitives.", contentUr: "خصوصی کیسز میں اشتہاری مجرموں (دفعات 87/88)، جیل میں پہلے سے بند ملزمان (دفعہ 267 کے تحت پروڈکشن وارنٹ) اور غیر ملکی فراریوں کی گرفتاری کا طریقہ کار شامل ہے۔", points: ["Proclaimed Offenders (POs) u/s 87/88 CrPC", "Production Warrant u/s 267 CrPC for jailed accused", "Transference of custody between police stations", "Extradition procedures"], pointsUr: ["اشتہاری مجرم (دفعات 87/88)", "جیل میں بند ملزم کا پروڈکشن وارنٹ (دفعہ 267)", "ایک تھانے سے دوسرے تھانے حوالگی", "غیر ملکی فراریوں کی حوالگی"] }
    ],

    responsibilityMatrix: [
      { action: "Identifying Legal Basis & Executing Arrest", actionUr: "گرفتاری کی قانونی بنیاد کا تعین و عملداری", policeRole: "Assists IO in securing suspect safely", policeRoleUr: "ملزم کو با حفاظت قابو کرنے میں مدد", ioRole: "Verifies Sec 54 CrPC / Warrant & executes arrest", ioRoleUr: "دفعہ 54 یا وارنٹ کی تصدیق و گرفتاری", shoRole: "Supervises arrest necessity & legality", shoRoleUr: "گرفتاری کی قانونی ضرورت کی نگرانی", magistrateRole: "Reviews legality upon court production", magistrateRoleUr: "عدالتی پیشی پر قانونی جواز کا معائنہ", prosecutorRole: "Examines arrest legality during remand", prosecutorRoleUr: "ریمانڈ سماعت پر گرفتاری کی جانچ" },
      { action: "Informing Grounds & Relative Notification", actionUr: "وجوہات کی اطلاع و لواحقین کو آگاہی", policeRole: "Maintains records of calls made", policeRoleUr: "کالز کا ریکارڈ برقرار رکھنا", ioRole: "Informs grounds & notifies family u/Art 10(1)", ioRoleUr: "وجوہات بتانا اور اہل خانہ کو اطلاع", shoRole: "Ensures Roznamcha report entry", shoRoleUr: "روزنامچہ میں سچی رپورٹ کا اندراج", magistrateRole: "Inquires if family was informed", magistrateRoleUr: "ملزم سے رشتہ دار کی اطلاع کا پوچھنا", prosecutorRole: "Verifies constitutional compliance", prosecutorRoleUr: "آئینی حقوق کی پاسداری کا معائنہ" },
      { action: "Personal Search (Jama Talashi) & Inventory", actionUr: "جامع تلاشی اور فردِ سامان کی تیاری", policeRole: "Acts as witness to search (or female search)", policeRoleUr: "تلاشی کا گواہ (خاتون کے لیے لیڈی کانسٹیبل)", ioRole: "Drafts Fard Jama Talashi u/s 51/52 CrPC", ioRoleUr: "فرد جامع تلاشی مرتب کرنا", shoRole: "Receives property into Malkhana Register 19", shoRoleUr: "مالخانہ رجسٹر 19 میں سامان وصولی", magistrateRole: "Inspects seized items if disputed", magistrateRoleUr: "تنازع کی صورت میں سامان کا معائنہ", prosecutorRole: "Verifies search memo in evidence", prosecutorRoleUr: "شواہد میں فردِ تلاشی کا معائنہ" },
      { action: "Medical Examination (MLC) Pre-Lockup", actionUr: "حوالات داخلے سے قبل طبی معائنہ (MLC)", policeRole: "Escorts suspect to THQ/DHQ Hospital", policeRoleUr: "ملزم کو سرکاری ہسپتال لے جانا", ioRole: "Issues Ruka Medical & obtains doctor's MLC", ioRoleUr: "میڈیکل چٹ جاری کرنا و رپورٹ حاصل کرنا", shoRole: "Ensures no suspect enters lockup without MLC", shoRoleUr: "بغیر میڈیکل حوالات میں داخلہ روکنا", magistrateRole: "Examines MLC report for injury marks", magistrateRoleUr: "ریمانڈ پر ایم ایل سی اور چوٹوں کا معائنہ", prosecutorRole: "Notes physical state in remand file", prosecutorRoleUr: "ریمانڈ فائل میں جسمانی حالت نوٹ کرنا" },
      { action: "Lockup Entry (Register No. 2)", actionUr: "تھانہ حوالات رجسٹر نمبر 2 میں اندراج", policeRole: "Guards lockup & logs entry/exit", policeRoleUr: "حوالات کا پہرہ و آمد/روانگی کا لاگ", ioRole: "Submits arrest details to Duty Officer", ioRoleUr: "محرر کو گرفتاری کی رپورٹ دینا", shoRole: "Signs Lockup Register No. 2 daily", shoRoleUr: "رجسٹر نمبر 2 پر روزانہ دستخط کرنا", magistrateRole: "Conducts unexpected lockup inspections", magistrateRoleUr: "تھانہ جات کے اچانک معائنے", prosecutorRole: "Checks custody timeline in records", prosecutorRoleUr: "ریکاڈ میں حراست کا دورانیہ دیکھنا" },
      { action: "Production Before Magistrate (<24 Hours)", actionUr: "مجسٹریٹ کے سامنے ۲۴ گھنٹوں میں پیشی", policeRole: "Escorts suspect safely to Judicial Complex", policeRoleUr: "عدالتی کمپلیکس باحفاظت لے جانا", ioRole: "Prepares court docket & produces in 24 hrs", ioRoleUr: "ڈاکیٹ بنا کر ۲۴ گھنٹے میں پیش کرنا", shoRole: "Ensures 24-hr deadline is never breached", shoRoleUr: "۲۴ گھنٹے کی حد ہر صورت برقرار رکھنا", magistrateRole: "Verifies 24-hr clock & checks suspect body", magistrateRoleUr: "وقت اور ملزم کی جسمانی حالت دیکھنا", prosecutorRole: "Represents state in remand application", prosecutorRoleUr: "ریمانڈ کی درخواست پر سرکار کی وکالت" },
      { action: "Physical Remand Application u/s 167 CrPC", actionUr: "جسمانی ریمانڈ (دفعہ 167) کی استدعا", policeRole: "Transports case diaries safely", policeRoleUr: "تفتیشی فائل و ضمنیات باحفاظت لانا", ioRole: "Submits written remand application & Zimnis", ioRoleUr: "تحریری درخواست اور ضمنی پیش کرنا", shoRole: "Endorses remand grounds in case file", shoRoleUr: "تفتیشی فائل میں ریمانڈ وجوہات کی توثیق", magistrateRole: "Grant/refuse physical remand with reasons", magistrateRoleUr: "دلائل دیکھ کر ریمانڈ منظوری/منسوخی", prosecutorRole: "Argues necessity of recovery in court", prosecutorRoleUr: "برآمدگی کی ضرورت پر بحث کرنا" },
      { action: "Judicial Custody Dispatch & Discharge Order", actionUr: "جوڈیشل کسٹڈی (جیل) روانگی یا باریابی", policeRole: "Escorts prisoner to Central/District Jail", policeRoleUr: "ملزم کو باحفاظت جیل پہنچانا", ioRole: "Executes Robkar Jail or releases on discharge", ioRoleUr: "روبکار پر عملدرآمد یا باریابی کی تعمیل", shoRole: "Updates Register No. 2 & case status", shoRoleUr: "رجسٹر نمبر 2 میں حتمی اندراج", magistrateRole: "Issues Judicial Robkar or Sec 63 Discharge", magistrateRoleUr: "جوڈیشل روبکار یا دفعہ 63 ڈسچارج حکم", prosecutorRole: "Consents to discharge if no evidence", prosecutorRoleUr: "عدم ثبوت پر باریابی کی توثیق" }
    ],

    practicalScenarios: [
      {
        id: "scenario-1",
        title: "Scenario 1: Warrantless Arrest in Cognizable Robbery Case (Sec 54 CrPC)",
        titleUr: "مثال ۱: قابلِ دست اندازی ڈکیتی کے مقدمے میں بغیر وارنٹ گرفتاری (دفعہ 54)",
        facts: "An FIR No. 204/2026 is registered u/s 392 PPC for highway robbery. An eyewitness identifies the suspect at a bus stand with stolen cash and a mobile phone.",
        factsUr: "شاہراہ پر ڈکیتی کا مقدمہ بجرم 392 تعزیراتِ پاکستان درج ہوتا ہے۔ بس سٹینڈ پر عینی شاہد مسروقہ رقم اور موبائل کے ساتھ ملزم کی نشاندہی کرتا ہے۔",
        legalIssue: "Can the IO arrest the suspect immediately without waiting for a Magistrate warrant?",
        legalIssueUr: "کیا تفتیشی افسر مجسٹریٹ کے وارنٹ کا انتظار کیے بغیر ملزم کو گرفتار کر سکتا ہے؟",
        correctProcedure: "Yes. Under Section 54 CrPC Clause 1st, police have explicit authority to arrest without warrant any person concerned in a cognizable offence or found with stolen property.",
        correctProcedureUr: "جی ہاں۔ دفعہ 54 شق اول کے تحت قابلِ دست اندازی جرم اور مسروقہ مال کی برآمدگی پر پولیس بغیر وارنٹ گرفتاری کا کامل اختیار رکھتی ہے۔",
        policeDocumentation: "IO executes arrest, prepares Fard-e-Giraftari & Jama Talashi u/s 51 CrPC attested by 2 witnesses, enters Lockup Register No. 2, obtains MLC, and notifies brother via phone.",
        policeDocumentationUr: "تفتیشی نے گرفتاری کر کے ۲ گواہوں کی موجودگی میں فردِ گرفتاری و تلاشی زیر دفعہ 51 بنائی، رجسٹر 2 کا اندراج کیا، ایم ایل سی کروایا اور بھائی کو فون پر اطلاع دی۔",
        courtDecision: "Magistrate checks arrest memo, verifies 18-hour production timeline, and grants 3-day physical remand u/s 167 CrPC for weapon recovery.",
        courtDecisionUr: "مجسٹریٹ نے فردِ گرفتاری، ۱۸ گھنٹے کی پیشی اور ایم ایل سی دیکھ کر آلہ قتل برآمدگی کے لیے ۳ دن کا جسمانی ریمانڈ منظور کیا۔"
      },
      {
        id: "scenario-2",
        title: "Scenario 2: Execution of Non-Bailable Arrest Warrant from Court (Sec 75 CrPC)",
        titleUr: "مثال ۲: عدالت کے ناقابلِ ضمانت وارنٹ گرفتاری کی تعمیل (دفعہ 75)",
        facts: "In a pending fraud trial, an accused repeatedly skips court hearings. The Magistrate issues a Non-Bailable Warrant (NBW) u/s 75 CrPC directed to SHO Police Station Model Town.",
        factsUr: "دھوکہ دہی کے زیرِ سماعت مقدمے میں ملزم مسلسل غیر حاضر ہوتا ہے۔ مجسٹریٹ ایس ایچ او ماڈل ٹاؤن کے نام ناقابلِ ضمانت وارنٹ گرفتاری (NBW) جاری کرتا ہے۔",
        legalIssue: "What is the procedure for police when executing a court arrest warrant?",
        legalIssueUr: "عدالتی وارنٹ تعمیل کرواتے وقت پولیس کا قانونی طریقہ کار کیا ہوگا؟",
        correctProcedure: "The IO must execute the warrant, notify the substance to the accused u/s 80 CrPC, show the written warrant bearing court seal, and produce the suspect directly before the issuing court u/s 81 CrPC.",
        correctProcedureUr: "تفتیشی وارنٹ کی تعمیل کرے گا، دفعہ 80 کے تحت ملزم کو وارنٹ کا مضمون دکھائے گا اور دفعہ 81 کے تحت بلا تاخیر عدالت میں پیش کرے گا۔",
        policeDocumentation: "Roznamcha departure report, execution report endorsed on the back of the warrant, Fard Jama Talashi.",
        policeDocumentationUr: "روزنامچہ روانگی رپورٹ، وارنٹ کی پشت پر تعمیلی رپورٹ اور فردِ جامع تلاشی۔",
        courtDecision: "Court receives accused under warrant, cancels warrant upon defense explanation or commits accused to judicial custody in prison.",
        courtDecisionUr: "عدالت نے ملزم کو تحویل میں لے کر یا تو معذرت قبول کی یا جوڈیشل ریمانڈ پر جیل بھیج دیا۔"
      },
      {
        id: "scenario-3",
        title: "Scenario 3: Avoidance of Unlawful Arrest / Insufficient Grounds (FIR Naming)",
        titleUr: "مثال ۳: غیر قانونی گرفتاری سے اجتناب / محض نامزدگی پر عدم گرفتاری",
        facts: "In an FIR No. 88/2026 for land dispute under PPC 420/468, 10 family members are named by the complainant. Initial inquiry reveals 4 of them were living in Karachi at the time of incident.",
        factsUr: "زمین کے تنازع پر ایف آئی آر میں مدعی ۱۰ افراد کو نامزد کرتا ہے۔ ابتدائی جانچ سے معلوم ہوتا ہے کہ ۴ افراد وقوعہ کے وقت کراچی میں مقیم تھے۔",
        legalIssue: "Is the IO bound to arrest all 10 named persons immediately upon FIR registration?",
        legalIssueUr: "کیا تفتیشی ایف آئی آر ہوتے ہی تمام ۱۰ نامزد افراد کو گرفتار کرنے کا پابند ہے؟",
        correctProcedure: "No. Under PLD 2018 SC 595, FIR registration is not an automatic mandate for arrest. The IO must verify reasonable suspicion and evidence before depriving anyone of liberty.",
        correctProcedureUr: "جی نہیں! سپریم کورٹ (PLD 2018 SC 595) کے مطابق محض ایف آئی آر اندراج گرفتاری کا خودکار حکم نہیں۔ تفتیشی ثبوت کی تصدیق کے بغیر گرفتاری سے گریز کرے گا۔",
        policeDocumentation: "Zimni entry noting plea of alibi and Karachi residency evidence, deferring arrest for named innocent persons.",
        policeDocumentationUr: "ضمنی میں عدم موجودگی (عذِر علیبی) اور کراچی رہائش کا ثبوت درج کر کے بے گناہ نامزد افراد کی گرفتاری روک دی۔",
        courtDecision: "Court commends IO's objective investigation and accepts interim report placing innocent persons in Column No. 2 (Innocent) u/s 173 CrPC.",
        courtDecisionUr: "عدالت نے تفتیشی کی غیر جانبدارانہ تحریری ضمنی کو سراہا اور چالان کے کالم نمبر 2 میں بے گناہ قرار دینے کی رپورٹ منظور کی۔"
      },
      {
        id: "scenario-4",
        title: "Scenario 4: Strict 24-Hour Production Before Magistrate (Sec 61 CrPC)",
        titleUr: "مثال ۴: مجسٹریٹ کے سامنے ۲۴ گھنٹوں میں پیشی کی لازمی پابندی (دفعہ 61)",
        facts: "A suspect is arrested on Monday at 10:00 AM in a burglary case. The IO completes initial interrogation by 6:00 PM.",
        factsUr: "نقب زنی کے مقدمے میں ملزم کو پیر کی صبح ۱۰:۰۰ بجے گرفتار کیا جاتا ہے۔ تفتیشی شام ۶:۰۰ بجے تک ابتدائی تفتیش مکمل کرتا ہے۔",
        legalIssue: "By what exact time must the police produce the suspect before a Magistrate?",
        legalIssueUr: "پولیس کو کس حتمی وقت تک ملزم کو مجسٹریٹ کے سامنے پیش کرنا ہوگا؟",
        correctProcedure: "Under Section 61 CrPC and Article 10(2) Constitution, the suspect MUST be produced before the nearest Magistrate before Tuesday 10:00 AM (24 hours), excluding actual travel time.",
        correctProcedureUr: "دفعہ 61 اور آئین کے آرٹیکل 10(2) کے تحت منگل کی صبح ۱۰:۰۰ بجے سے پہلے (۲۴ گھنٹے) مجسٹریٹ کے سامنے پیش کرنا قانوناً لازمی ہے۔",
        policeDocumentation: "Arrest Memo showing 10:00 AM Monday, Roznamcha Lockup register entries, Court docket prepared for Tuesday morning court opening.",
        policeDocumentationUr: "فردِ گرفتاری بوقت ۱۰:۰۰ بجے پیر، روزنامچہ اور منگل کی صبح عدالت کھلتے ہی پیشی کا ڈاکیٹ۔",
        courtDecision: "Magistrate notes production within 22 hours, inspects suspect's body for injuries, and takes cognizance for remand hearing.",
        courtDecisionUr: "مجسٹریٹ نے ۲۲ گھنٹے میں پیشی کا اندراج کیا، جسمانی صحت دیکھی اور ریمانڈ درخواست کی سماعت کی۔"
      },
      {
        id: "scenario-5",
        title: "Scenario 5: Request for Physical Remand u/s 167 CrPC for Recovery",
        titleUr: "مثال ۵: برآمدگی کے لیے جسمانی ریمانڈ زیر دفعہ 167 کی عدالتی استدعا",
        facts: "A suspect arrested in an armed dacoity case discloses during initial questioning that the stolen gold and unlicensed pistol are hidden at an abandoned warehouse.",
        factsUr: "مسلح ڈکیتی کے ملزم نے تفتیش میں انکشاف کیا کہ مسروقہ سونا اور بغیر لائسنس پسٹل ویران گودام میں چھپائے ہوئے ہیں۔",
        legalIssue: "How can police legally obtain physical custody beyond 24 hours to conduct recovery?",
        legalIssueUr: "برآمدگی کے لیے ۲۴ گھنٹے سے زائد پولیس حراست حاصل کرنے کا قانونی طریقہ کیا ہے؟",
        correctProcedure: "The IO must submit a written remand application u/s 167 CrPC before the Judicial Magistrate, accompanied by copies of Case Diaries (Zimnis) showing specific recovery targets.",
        correctProcedureUr: "تفتیشی دفعہ 167 کے تحت مجسٹریٹ کو تحریری درخواست اور ضمنیات کی نقول دے کر برآمدگی کی ٹھوس وجہ بیان کرے گا۔",
        policeDocumentation: "Remand application, copies of Zimnis No. 1 & 2, accused production docket, pre-court medical report.",
        policeDocumentationUr: "ریمانڈ درخواست، ضمنی نمبر ۱ و ۲ کی نقل، پروڈکشن ڈاکیٹ اور عدالت پیشی سے قبل میڈیکل پورٹ۔",
        courtDecision: "Magistrate examines Zimnis, confirms disclosure statement, grants 2-day physical remand with direction to produce suspect with recovered items.",
        courtDecisionUr: "مجسٹریٹ نے ضمنی دیکھی، ۲ دن کا جسمانی ریمانڈ منظور کیا اور برآمدگی کے ساتھ دوبارہ پیش کرنے کا حکم دیا۔"
      },
      {
        id: "scenario-6",
        title: "Scenario 6: Judicial Discharge u/s 63 CrPC After Arrest of Innocent Person",
        titleUr: "مثال ۶: گرفتاری کے بعد بے گناہی ثابت ہونے پر دفعہ 63 کے تحت عدالتی ڈسچارج",
        facts: "A person named 'Zahid' is arrested on suspicion in a stolen vehicle case. During 24 hours of investigation, CCTV footage and motor vehicle records prove he is the bona fide buyer with valid registration.",
        factsUr: "سرقہ گاڑی کیس میں شبہ پر 'زاہد' نامی شخص کو گرفتار کیا جاتا ہے۔ ۲۴ گھنٹے کی تفتیش میں سی سی ٹی وی اور ریکاڈ سے ثابت ہوتا ہے کہ وہ اصل خریدار ہے۔",
        legalIssue: "How can an arrested innocent suspect be released from police custody immediately?",
        legalIssueUr: "گرفتار شدہ بے گناہ شخص کو پولیس کی تحویل سے فوری کیسے رہا کروایا جائے؟",
        correctProcedure: "The IO submits a report before the Judicial Magistrate u/s 63 CrPC stating no evidence connects the suspect to the crime and requests Judicial Discharge.",
        correctProcedureUr: "تفتیشی دفعہ 63 کے تحت مجسٹریٹ کو باقاعدہ رپورٹ پیش کر کے عدم ثبوت کی بنیاد پر عدالتی ڈسچارج (باریابی) کی استدعا کرے گا۔",
        policeDocumentation: "Special Zimni stating CCTV verification, report u/s 63 CrPC for discharge, discharge bond (Muchalka).",
        policeDocumentationUr: "سی سی ٹی وی تصدیق کی خصوصی ضمنی، دفعہ 63 کے تحت رہا رپورٹ اور ذاتی مچلکہ۔",
        courtDecision: "Magistrate passes order of Discharge u/s 63 CrPC, directs immediate release of suspect from custody, and orders IO to record statement of actual offender.",
        courtDecisionUr: "مجسٹریٹ نے دفعہ 63 CrPC کے تحت باریابی کا حکم جاری کر کے ملزم کو فوری رہا کرنے کا حکم دیا۔"
      }
    ],

    mcqs: [
      {
        id: "mcq-1",
        question: "Under which section of the Code of Criminal Procedure 1898 can police arrest a person without a Magistrate warrant in cognizable cases?",
        questionUr: "ضابطہ فوجداری ۱۸۹۸ کی کس دفعہ کے تحت پولیس قابلِ دست اندازی جرائم میں بغیر وارنٹ گرفتار کر سکتی ہے؟",
        options: ["Section 154 CrPC", "Section 54 CrPC", "Section 173 CrPC", "Section 167 CrPC"],
        optionsUr: ["دفعہ 154 ضابطہ فوجداری", "دفعہ 54 ضابطہ فوجداری", "دفعہ 173 ضابطہ فوجداری", "دفعہ 167 ضابطہ فوجداری"],
        answerIndex: 1,
        explanation: "Section 54 CrPC lists 9 statutory grounds under which police officers may arrest without a warrant.",
        explanationUr: "دفعہ 54 ضابطہ فوجداری ان ۹ قانونی بنیادوں کو بیان کرتی ہے جن میں بغیر وارنٹ گرفتاری ہو سکتی ہے۔"
      },
      {
        id: "mcq-2",
        question: "What is the maximum time limit specified under Section 61 CrPC for police to produce an arrested person before a Magistrate?",
        questionUr: "دفعہ 61 کے تحت پولیس پر گرفتار ملزم کو مجسٹریٹ کے سامنے پیش کرنے کی زیادہ سے زیادہ کیا حد مقرر ہے؟",
        options: ["12 Hours", "24 Hours (excluding travel time)", "48 Hours", "72 Hours"],
        optionsUr: ["۱۲ گھنٹے", "۲۴ گھنٹے (سفر کا وقت نکال کر)", "۴۸ گھنٹے", "۷۲ گھنٹے"],
        answerIndex: 1,
        explanation: "Section 61 CrPC & Article 10(2) Constitution mandate production within 24 hours excluding travel time.",
        explanationUr: "دفعہ 61 اور آئین کے آرٹیکل 10(2) کے تحت سفر کا وقت نکال کر ۲۴ گھنٹے کی حد لازمی ہے۔"
      },
      {
        id: "mcq-3",
        question: "Under Section 52 CrPC, who is lawfully authorized to perform the personal search of an arrested female suspect?",
        questionUr: "دفعہ 52 کے تحت گرفتار خاتون ملزم کی تلاشی لینے کا قانونی اختیار کسے حاصل ہے؟",
        options: ["Any Investigating Officer", "Male Police Officer in presence of SHO", "Another female (female police personnel) with strict decency", "Judicial Magistrate only"],
        optionsUr: ["کوئی بھی تفتیشی افسر", "ایس ایچ او کی موجودگی میں مرد افسر", "دوسری خاتون (لیڈی پولیس کانسٹیبل) کمالِ شائستگی سے", "صرف جوڈیشل مجسٹریٹ"],
        answerIndex: 2,
        explanation: "Section 52 CrPC strictly mandates that a female suspect MUST be searched by another female with strict decency.",
        explanationUr: "دفعہ 52 کے تحت خاتون کی تلاشی لازماً کسی دوسری خاتون (لیڈی کانسٹیبل) کے ذریعے کمالِ شائستگی سے لی جائے گی۔"
      },
      {
        id: "mcq-4",
        question: "Which Constitutional Article guarantees that an arrested person must be informed of the grounds of arrest and allowed to consult a lawyer?",
        questionUr: "کون سا آئینی آرٹیکل ملزم کو گرفتاری کی وجوہات جاننے اور وکیل سے مشورے کا حق دیتا ہے؟",
        options: ["Article 4", "Article 9", "Article 10(1)", "Article 25"],
        optionsUr: ["آرٹیکل 4", "آرٹیکل 9", "آرٹیکل 10(1)", "آرٹیکل 25"],
        answerIndex: 2,
        explanation: "Article 10(1) guarantees the fundamental right to know grounds of arrest and consult legal counsel.",
        explanationUr: "آئین کا آرٹیکل 10(1) ملزم کو وجوہات سے آگاہی اور پسند کے وکیل سے مشورے کا بنیادی حق دیتا ہے۔"
      },
      {
        id: "mcq-5",
        question: "When an arrested suspect is found innocent during 24 hours of investigation, under which section can the Magistrate order judicial discharge?",
        questionUr: "جب ۲۴ گھنٹے کی تفتیش میں ملزم بے گناہ ثابت ہو جائے تو مجسٹریٹ کس دفعہ کے تحت ڈسچارج (باریابی) کا حکم دیتا ہے؟",
        options: ["Section 167 CrPC", "Section 63 CrPC", "Section 497 CrPC", "Section 190 CrPC"],
        optionsUr: ["دفعہ 167 ضابطہ فوجداری", "دفعہ 63 ضابطہ فوجداری", "دفعہ 497 ضابطہ فوجداری", "دفعہ 190 ضابطہ فوجداری"],
        answerIndex: 1,
        explanation: "Section 63 CrPC provides that an arrested person can be discharged under special order of a Magistrate.",
        explanationUr: "دفعہ 63 کے تحت گرفتار شخص کو مجسٹریٹ کے خاص ڈسچارج حکم پر رہا کیا جا سکتا ہے۔"
      }
    ],

    relatedGuides: ["arrest-memo", "fir-sample", "case-diary-zimni", "remand-paperwork"],
    relatedPoliceProcedure: "Execution of arrest u/s 54 CrPC, Jama Talashi u/s 51 CrPC, entry in Lockup Register 2 (PPR 25.56(2)), and production before Magistrate within 24 hours u/s 61 CrPC.",
    relatedPoliceProcedureUr: "دفعہ 54 ضابطہ فوجداری کے تحت گرفتاری، دفعہ 51 کے تحت جامع تلاشی، حوالات رجسٹر 2 میں اندراج اور دفعہ 61 کے تحت ۲۴ گھنٹے میں مجسٹریٹ پیشی۔",
    relatedCourtProcedure: "Presenting arrestee before Judicial Magistrate for Physical Remand u/s 167 CrPC or Judicial Lockup order, and submitting MLC report.",
    relatedCourtProcedureUr: "دفعہ 167 ضابطہ فوجداری کے تحت جسمانی ریمانڈ یا جوڈیشل تحویل کے لیے مجسٹریٹ کے سامنے پیشی اور ایم ایل سی رپورٹ کا موازنہ۔",

    keywords: ["Arrest Without Warrant", "Section 54 CrPC", "Section 61 CrPC", "24 Hours Custody Limit", "Jama Talashi", "Section 51 CrPC", "Female Arrest Section 52", "Lockup Register 2", "Remand Section 167", "Discharge Section 63 CrPC"]
  },

  // Search, Recovery & Evidence Handling Master Guide
  {
    id: "search-recovery-guide",
    title: "Search, Recovery & Evidence Handling — Comprehensive Legal, Police & Court Master Guide",
    titleUr: "تلاشی، برآمدگی اور تحویلِ شواہد (مالِ مقدمہ) — قانون، پولیس عملی ضابطہ اور عدالتی طریقہ کار",
    titleRomanUr: "Search, Recovery & Evidence Comprehensive Guide",
    category: "evidence",
    jurisdiction: "Pakistan",
    purpose: "Provides a complete statutory, procedural, forensic, and evidentiary framework governing Search, Recovery, Seizure, Case Property, and Chain of Custody in Pakistan. Covers search with/without warrant (Sec 96, 98, 102, 165 CrPC), personal/premises search (Sec 51, 52, 103 CrPC), Recovery/Seizure Memo (Fard-e-Baramadgi / Fard Maqboozgi u/Art 40 Qanun-e-Shahadat Order 1984), independent witnesses, Case Property (Maal Muqadma) & Malkhana Register 19 (PPR 22.70 - [Jurisdiction: Punjab, Pakistan]), Chain of Custody (Road Certificate, Parcel Sealing, Moharrar custody), PFSA forensic submission, digital evidence preservation (PECA 2016 / CCTV), responsibility matrix, and 7 practical operational scenarios.",
    purposeUr: "پاکستان میں تلاشی، برآمدگی، ضبطی، مالِ مقدمہ اور چین آف کسٹڈی کا مکمل قانونی و عملی رہنما۔ با وارنٹ و بغیر وارنٹ تلاشی (دفعات 96، 98، 102، 165 ضابطہ فوجداری)، شخص و مکان کی تلاشی (دفعات 51، 52، 103)، فردِ برآمدگی و مقبوضگی (آرٹیکل 40 قانونِ شہادت ۱۹۸۴)، آزاد گواہان، مالِ مقدمہ اور مالخانہ رجسٹر 19 (پنجاب پولیس رولز 22.70 - [Jurisdiction: Punjab, Pakistan])، روڈ سرٹیفکیٹ و ساربمہر پارسلز، پی ایف ایس اے فارنزک لیب روانگی، ڈیجیٹل شواہد (پیکا ۲۰۱۶ و سی سی ٹی وی)، ذمہ داریوں کا میٹرکس اور ۷ عملدرآمدی مثالیں۔",
    purposeRomanUr: "Pakistan mein talashi, baramadgi, seizure, case property aur chain of custody ka complete legal aur field guide.",
    whenUsed: "Applied whenever police conduct a search of a person or premises, recover stolen property or crime weapons, seize evidence under Section 550 CrPC, draft Fard-e-Maqboozgi/Baramadgi, store articles in Malkhana, send exhibits to PFSA, or present recovery evidence in court.",
    whenUsedUr: "کسی شخص یا جگہ کی تلاشی، مسروقہ مال یا آلہ قتل کی برآمدگی، دفعہ 550 کے تحت سامان کی ضبطی، فردِ برآمدگی/مقبوضگی کی تیاری، مالخانہ میں اندراج، فارنزک لیب ارسالی اور عدالتی پیشی کے موقع پر۔",
    whoPrepares: "Investigating Officer (IO), Police Station Moharrar (Malkhana Incharge), Forensic Experts (PFSA), and Prosecutors.",
    whoPreparesUr: "تفتیشی افسر (IO)، محرر تھانہ (مالخانہ انچارج)، فارنزک ماہرین اور سرکاری پراسیکیوٹرز۔",
    responsibleRole: "Investigating Officer (IO) & Moharrar (Malkhana Custodian)",
    responsibleRoleUr: "تفتیشی افسر اور محرر تھانہ (مالخانہ انچارج)",
    relevantLaw: "Code of Criminal Procedure 1898 (Sections 51, 52, 96, 98, 100, 102, 103, 165, 550); Qanun-e-Shahadat Order 1984 (Articles 22, 40, 164); Prevention of Electronic Crimes Act 2016 (PECA Sec 33); Punjab Police Rules 1934 (Chapter 22 & 27); Punjab Forensic Science Agency Act 2007",
    relevantLawUr: "ضابطہ فوجداری ۱۸۹۸ (دفعات 51، 52، 96، 98، 100، 102، 103، 165، 550)؛ قانونِ شہادت آرڈر ۱۹۸۴ (آرٹیکلز 22، 40، 164)؛ انسدادِ الیکٹرانک جرائم ایکٹ ۲۰۱۶ (پیکا دفعہ 33)؛ پنجاب پولیس رولز ۱۹۳۴ (باب ۲۲ و ۲۷)؛ پنجاب فارنزک سائنس ایجنسی ایکٹ ۲۰۰۷",
    relevantStatuteIds: ["crpc-sec-103", "crpc-sec-165", "qso-art-40", "qso-art-164"],

    lawVsPractice: {
      law: "Under CrPC Sections 102, 103 & 165, police searches must strictly respect personal liberty and constitutional privacy (Art 14). A search without warrant u/s 165 CrPC requires written justification in Zimni beforehand and immediate dispatch to the nearest Magistrate. Recovery of weapon/property pursuant to accused disclosure is admissible under Article 40 Qanun-e-Shahadat 1984 only to the extent of the specific fact discovered. Physical recovery alone does NOT automatically prove guilt; court assesses chain of custody, witness credibility, and corroboration.",
      lawUr: "ضابطہ فوجداری کی دفعات 102، 103 اور 165 کے تحت تلاشی آئینی پرائیویسی (آرٹیکل 14) کے تابع ہے۔ دفعہ 165 کے تحت بغیر وارنٹ تلاشی سے قبل تفتیشی ضمنی میں وجوہات قلمبند کر کے فوری مجسٹریٹ کو نقل بھیجنے کا پابند ہے۔ ملزم کے انکشاف پر برآمدگی آرٹیکل 40 قانونِ شہادت کے تحت اتنی حد تک قابلِ ادخال ہے جتنا نیا واقعہ دریافت ہوا ہو۔ محض برآمدگی خودکار جرم کا ثبوت نہیں، عدالت چین آف کسٹڈی اور گواہان کے معیار کو دیکھتی ہے۔",
      practice: "In field practice, IOs frequently conduct warrantless searches without recording prior written reasons u/s 165 CrPC, rely on police officers as search witnesses rather than local respectables u/s 103 CrPC, or delay sending parcels to PFSA lab. Maintaining intact brass seals, Road Certificates, and Malkhana Register 19 entries prevents court rejection.",
      practiceUr: "عملی طور پر تفتیشی اکثر دفعہ 165 کے تحت پہلے سے وجوہات تحریر کیے بغیر تلاشی لیتے ہیں یا دفعہ 103 کے تحت مقامی معززین کے بجائے ساتھ آئے پولیس اہلکاروں کو گواہ بنا لیتے ہیں۔ سربمہر مہروں، روڈ سرٹیفکیٹ اور مالخانہ رجسٹر 19 کے اندراج کو مکمل رکھ کر عدالتی اعتراضات سے بچا جا سکتا ہے۔",
      checklist: [
        "Verify explicit legal basis for search (Court Search Warrant u/s 96/98 or Warrantless Search u/s 165 CrPC).",
        "Record written grounds & specific item sought in Case Diary (Zimni) PRIOR to launching a warrantless search u/s 165 CrPC.",
        "Join two or more independent respectable inhabitants of the locality as search witnesses u/s 103 CrPC.",
        "Allow the occupant or owner of the premises to be present during the search (Sec 103(3) CrPC).",
        "Draft Recovery Memo (Fard-e-Baramadgi / Maqboozgi) at the spot specifying date, time, place, description, serial numbers, and seals.",
        "Secure recovered exhibits in cloth parcels (Panda/Potli) and apply distinct lead/wax brass seal (Mohar).",
        "Deposit case property immediately in Malkhana and obtain entry number in Register 19 [Jurisdiction: Punjab, Pakistan].",
        "Maintain unbroken Chain of Custody using Road Certificate (Dak/Chalan) for PFSA / Chemical Examiner submission.",
        "For digital evidence (mobile/DVR), preserve hash values, prevent power state changes, and record serial/MAC numbers u/PECA 2016."
      ],
      checklistUr: [
        "تلاشی کا قانونی جواز دیکھیں (عدالتی وارنٹ دفعہ 96/98 یا بغیر وارنٹ تلاشی دفعہ 165)۔",
        "دفعہ 165 کے تحت بغیر وارنٹ تلاشی سے قبل تفتیشی ضمنی میں تحریری وجوہات اور مطلوبہ شے کی تفصیل قلمبند کریں۔",
        "دفعہ 103 کے تحت علاقہ کے دو یا زائد آزاد معزز باشندوں کو بطور گواہ تلاشی میں شامل کریں۔",
        "مکان کے مالک یا رہائشی کو تلاشی کے وقت ساتھ رہنے کا حق دیں (دفعہ 103(3))۔",
        "موقع پر فردِ برآمدگی/مقبوضگی بنائیں جس میں تاریخ، وقت، مقام، برآمد شدہ مال کی کامل تفصیل اور چسپاں مہر لکھی جائے۔",
        "برآمد شدہ مال کو کپڑے کے پارسل میں بند کر کے لاکھ کی بستی والی مخصوص مہر (مہر تفتیشی) لگائیں۔",
        "مالِ مقدمہ کو فوری تھانہ کے مالخانہ میں جمع کروا کر رجسٹر نمبر 19 میں اندراج نمبر حاصل کریں [Jurisdiction: Punjab, Pakistan]۔",
        "پی ایف ایس اے یا کیمیکل ایگزامنر کو بھجواتے وقت روڈ سرٹیفکیٹ جاری کر کے چین آف کسٹڈی کو غیر متنازع رکھیں۔",
        "ڈیجیٹل شواہد (موبائل/سی سی ٹی وی) کی صورت میں پیکا ۲۰۱۶ کے تحت ہیش ویلیو کا تحفظ اور سیریل نمبر و میک ایڈریس نوٹ کریں۔"
      ],
      example: "In a murder case u/s 302 PPC, the accused during interrogation reveals the location of the 30-bore pistol buried under a tree in his courtyard. IO takes 2 local respectables, recovers the pistol, drafts Fard-e-Baramadgi u/Art 40 QSO, seals the pistol in a parcel, enters Malkhana Register 19, and dispatches it via Road Certificate to PFSA Firearms Bureau. The PFSA report confirms matching empty shell recovered from crime scene.",
      exampleUr: "قتل کے مقدمے میں ملزم دؤرانِ تفتیش اپنے صحن میں درخت کے نیچے دبے ۳۰ بور پستول کی نشاندہی کرتا ہے۔ تفتیشی ۲ مقامی معززین کے ساتھ جا کر پستول برآمد کرتا ہے، فردِ برآمدگی برائے آرٹیکل 40 بناتا ہے، پستول کو پارسل کر کے مہر لگاتا ہے، مالخانہ رجسٹر 19 میں جمع کروا کر روڈ سرٹیفکیٹ پر پی ایف ایس اے بھیجتا ہے۔ فارنزک رپورٹ موقع سے ملنے والے خول کی پستول سے مطابقت ثابت کرتی ہے۔"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Establishing Legal Authority & Pre-Search Verification",
        titleUr: "قانونی اختیار کا تعین اور تلاشی سے قبل تصدیق",
        detail: "Determine whether the search is under a Court Search Warrant (Sec 96/98/100 CrPC) or Warrantless Search u/s 165 CrPC. If u/s 165 CrPC, record prior written reasons in Zimni explaining why delay in getting a court warrant would frustrate evidence discovery, and send a copy to the nearest Magistrate.",
        detailUr: "تعین کریں کہ کیا تلاشی عدالتی وارنٹ (دفعہ 96/98) کے تحت ہے یا بغیر وارنٹ زیر دفعہ 165 ہے۔ دفعہ 165 کی صورت میں پہلے ضمنی میں تحریری وجہ درج کریں کہ وارنٹ کا انتظار کرنے سے ثبوت ضائع ہونے کا خدشہ ہے، اور نقل مجسٹریٹ کو بھیجیں۔"
      },
      {
        stepNumber: 2,
        title: "Assembling Team & Independent Local Witnesses (Section 103 CrPC)",
        titleUr: "ٹیم اور دفعہ 103 کے تحت مقامی معزز گواہان کا تدارک",
        detail: "Under Section 103 CrPC, call upon two or more respectable inhabitants of the locality to attend and witness the search. Prepare an order/notice to witnesses if needed. Ensure female officers are included if females reside in the premises (Sec 52 & privacy rights).",
        detailUr: "دفعہ 103 کے تحت علاقے کے دو یا زائد معزز شہریوں کو بطور گواہِ تلاشی شامل کریں۔ اگر مکان میں خواتین مقیم ہوں تو پردہ دار اور چادر و چار دیواری کا احترام کرتے ہوئے لیڈی کانسٹیبلز کی شمولیت یقینی بنائیں۔"
      },
      {
        stepNumber: 3,
        title: "Conducting Search & Preparing Spot Recovery Memo (Fard-e-Baramadgi / Maqboozgi)",
        titleUr: "تلاشی کا انعقاد اور موقع پر فردِ برآمدگی/مقبوضگی کی تیاری",
        detail: "Systematically search the designated space. Upon discovery, do not contaminate or alter evidence. Draft the Recovery Memo (Fard-e-Baramadgi / Maqboozgi) on the spot recording exact date, time, physical description, serial numbers, make, condition, and location of discovery. Obtain signatures of independent witnesses and accused if present.",
        detailUr: "منظم طریقے سے تلاشی لیں۔ مال ملنے پر اس کی رنگت، حالت، سیریل نمبر اور برآمدگی کی جگہ کی مکمل تفصیل پر مشتمل فردِ برآمدگی موقع پر تحریر کریں۔ گواہان اور ملزم کے دستخط/انگوٹھا حاصل کریں۔"
      },
      {
        stepNumber: 4,
        title: "Packaging, Labeling & Brass Sealing (Mahr-e-Tafteoshi)",
        titleUr: "پارسل سازی، لیبلنگ اور مہر تفتیشی کا نفاذ",
        detail: "Place the recovered article in a clean cloth or container (Panda). Tie securely, melt lac/wax, and apply the distinct brass seal (Mohar) of the IO. Note the seal design sample on the Recovery Memo and Case Diary.",
        detailUr: "برآمد شدہ مال کو کپڑے کے صاف پارسل میں پیک کریں۔ لاکھ پگھلا کر تفتیشی افسر کی مخصوص براس مہر چسپاں کریں۔ مہر کا نمونہ فردِ برآمدگی اور ضمنی پر بھی لگائیں۔"
      },
      {
        stepNumber: 5,
        title: "Malkhana Deposit (Register No. 19) & Chain of Custody Record",
        titleUr: "مالخانہ اندراج (رجسٹر نمبر 19) اور چین آف کسٹڈی",
        detail: "Hand over the sealed parcel to the Police Station Moharrar (Malkhana Custodian). The Moharrar enters full details in Malkhana Register No. 19 [Jurisdiction: Punjab, Pakistan - PPR 22.70], issues a deposit entry number, and locks the item in the Malkhana safe.",
        detailUr: "سربمہر پارسل تھانہ کے محرر (مالخانہ انچارج) کے حوالے کریں۔ محرر مالخانہ رجسٹر نمبر 19 [Jurisdiction: Punjab, Pakistan - PPR 22.70] میں اندراج کر کے نمبر جاری کرے گا اور مالخانہ میں محفوظ رکھے گا۔"
      },
      {
        stepNumber: 6,
        title: "Forensic Laboratory Submission (PFSA) & Court Presentation",
        titleUr: "فارنزک لیب ارسالی (PFSA) اور عدالتی پیشی",
        detail: "Issue Road Certificate (Dak/Chalan) to a police constable to transport the parcel safely to Punjab Forensic Science Agency (PFSA) or Chemical Examiner. Obtain lab acknowledgment receipt. Present exhibit and unbroken chain of custody records during court trial.",
        detailUr: "کیرئیر کانسٹیبل کے نام روڈ سرٹیفکیٹ جاری کر کے پارسل پنجاب فارنزک سائنس ایجنسی (PFSA) یا کیمیکل ایگزامنر بھجوائیں۔ لیب کی وصولی رسید حاصل کر کے بوقتِ شہادت تمام چین آف کسٹڈی ریکاڈ عدالت پیش کریں۔"
      }
    ],

    sampleFields: [
      { fieldId: "f1", fieldName: "Case FIR Number & Offense", fieldNameUr: "مقدمہ ایف آئی آر نمبر و جرم", sampleValue: "FIR No. 142/2026 u/s 302/397 PPC, PS City Lahore", sampleValueUr: "مقدمہ نمبر 142/2026 بجرم 302/397 تعزیراتِ پاکستان، تھانہ سٹی لاہور", explanation: "Identifies the underlying criminal proceeding.", explanationUr: "متعلقہ مقدمے کی شناخت کرتا ہے۔" },
      { fieldId: "f2", fieldName: "Date, Time & Exact Recovery Location", fieldNameUr: "تاریخ، وقت اور دقیق مقامِ برآمدگی", sampleValue: "14-02-2026 at 11:15 HRS, Under wooden bed in south bedroom of House No. 45-B, St 3, Gulberg, Lahore", sampleValueUr: "14-02-2026 بوقت 11:15 بجے، مکان نمبر 45-بی، گلی 3، گلبرگ لاہور کے جنوبی کمرے کے لکڑی کے بیڈ کے نیچے سے", explanation: "Establishes exact spatial-temporal recovery context.", explanationUr: "برآمدگی کے مقام اور وقت کا درست ریکارڈ۔" },
      { fieldId: "f3", fieldName: "Detailed Article Description & Identifiers", fieldNameUr: "برآمد شدہ مال کی مکمل تفصیل و نشانات", sampleValue: "1 Pistol 30-Bore, Make: TT NORINCO China, Serial No. 18294021 with 1 magazine containing 3 live rounds", sampleValueUr: "۱ عدد پستول ۳۰ بور، ساخت نورینکو چائنا، سیریل نمبر 18294021 بمعہ ۱ میگزین جس میں ۳ عدد زندہ کارتوس موجود ہیں", explanation: "Prevents substitution or dispute regarding identity of physical object.", explanationUr: "شے کے تبدیل ہونے یا تنازع کا تدارک کرتا ہے۔" },
      { fieldId: "f4", fieldName: "Independent Witness Details (Sec 103 CrPC)", fieldNameUr: "آزاد گواہانِ تلاشی کی تفصیلات (دفعہ 103)", sampleValue: "1. Muhammad Aslam s/o Karam Din, CNIC: 35201-1122334-1; 2. Tariq Javed s/o Ahmed Din, CNIC: 35201-9988776-5 (Both local residents)", sampleValueUr: "۱. محمد اسلم ولد کرم دین، شناختی کارڈ: 35201-1122334-1؛ ۲. طارق جاوید ولد احمد دین، شناختی کارڈ: 35201-9988776-5 (دونوں مقامی رہائشی)", explanation: "Mandatory compliance with Section 103 CrPC for search witness credibility.", explanationUr: "دفعہ 103 کی تعمیل اور گواہان کا مقامی و غیر جانبدار ہونا۔" },
      { fieldId: "f5", fieldName: "Malkhana Register 19 Reference & Road Cert No.", fieldNameUr: "مالخانہ رجسٹر 19 کا نمبر و روڈ سرٹیفکیٹ", sampleValue: "Register 19 Entry No. 84/2026, Road Certificate No. 41/RC dated 15-02-2026", sampleValueUr: "رجسٹر 19 اندراج نمبر 84/2026، روڈ سرٹیفکیٹ نمبر 41/RC مورخہ 15-02-2026", explanation: "Proves unbroken chain of police custody [Jurisdiction: Punjab, Pakistan].", explanationUr: "مالِ مقدمہ کی محفوظ حراست اور چین آف کسٹڈی کا ثبوت۔" }
    ],

    sampleDocumentHeader: {
      officeTitle: "POLICE PRACTICAL WORK — SEARCH & RECOVERY MODULE",
      officeTitleUr: "پولیس عملی کام — تلاشی و فردِ برآمدگی و تحویلِ شواہد ماڈیول",
      formName: "COMPREHENSIVE SEARCH, RECOVERY & EVIDENCE SPECIFICATION",
      formNameUr: "جامع ضابطہ و رہنما تلاشی، برآمدگی و مالِ مقدمہ",
      sampleReferenceNumber: "PPW-RECOVERY-2026-PAK"
    },

    commonMistakes: [
      { mistake: "Searching premises without lawful authority (no court warrant and no compliance with Sec 165 CrPC).", mistakeUr: "غیر قانونی طور پر بغیر کسی وارنٹ یا دفعہ 165 کی تعمیل کے مکان کی تلاشی۔", impact: "High risk of search being declared illegal, violating Article 14 Constitution.", impactUr: "تلاشی کو غیر قانونی قرار دیے جانے اور آئین کے آرٹیکل 14 کی خلاف ورزی کا خطرہ۔", correctionTip: "Obtain court search warrant or record written reasons in Zimni u/s 165 CrPC prior to search.", correctionTipUr: "تلاشی سے پہلے عدالتی وارنٹ حاصل کریں یا دفعہ 165 کے تحت تحریری وجوہات ضمنی میں لکھیں۔" },
      { mistake: "Exceeding the lawful scope specified in search warrant or statutory authorization.", mistakeUr: "وارنٹ یا قانونی اختیار کی مقررہ حد سے تجاوز کر کے تلاشی لینا۔", impact: "Evidence seized outside scope may be challenged for lack of lawful authorization.", impactUr: "حدود سے باہر جا کر ضبط کیا گیا سامان عدالتی اعتراض کا شکار ہو سکتا ہے۔", correctionTip: "Confine search strictly to designated location and authorized categories.", correctionTipUr: "تلاشی کو صرف مخصوص مقام اور اجازت شدہ اشیاء تک محدود رکھیں۔" },
      { mistake: "Omitting independent local witnesses (Section 103 CrPC) without recording specific reasons.", mistakeUr: "وجوہات لکھے بغیر دفعہ 103 کے تحت مقامی آزاد گواہوں کو تلاشی میں شامل نہ کرنا۔", impact: "Weakens recovery credibility in court; defense argues police fabrication.", impactUr: "عدالت میں برآمدگی کا ثبوت کمزور ہوتا ہے اور پولیس کی من گھڑت کارروائی کا الزام لگتا ہے۔", correctionTip: "Always join two respectable local residents; if unavailable, state exact reasons in Zimni.", correctionTipUr: "ہمیشہ ۲ مقامی معززین شامل کریں؛ عدم دستیابی پر تفصیلی وجہ ضمنی میں تحریر کریں۔" },
      { mistake: "Vague description of recovered items in Recovery Memo (e.g. 'one mobile phone' without make/serial).", mistakeUr: "فردِ برآمدگی میں مال کی نامکمل یا مبہم تفصیل (مثلاً بغیر برانڈ/سیریل کے 'ایک موبائل')۔", impact: "Creates room for defense to allege item substitution or planting.", impactUr: "ملزم و وکیلِ صفائی کو مال کی تبدیلی کا شک پیدا کرنے کا موقع ملتا ہے۔", correctionTip: "Record brand, model, serial numbers, color, physical condition, and distinguishing marks.", correctionTipUr: "کمپنی کا نام، ماڈل، سیریل نمبر، رنگ، جسمانی حالت اور مخصوص نشانات لازمی لکھیں۔" },
      { mistake: "Failing to apply brass seal (Mohar) on spot or using generic unrecorded stamp.", mistakeUr: "موقع پر مخصوص مہر نہ لگانا یا بغیر ریکارڈ شدہ عام مہر کا استعمال۔", impact: "Parcels can be challenged as tampered or swapped.", impactUr: "پارسل میں تبدیلی یا ملاوٹ کا عدالتی خدشہ۔", correctionTip: "Apply distinct brass seal on melted wax and impression sample on Recovery Memo.", correctionTipUr: "لاکھ پر تفتیشی افسر کی مخصوص براس مہر چسپاں کریں اور نمونہ فرد پر لگائیں۔" },
      { mistake: "Unexplained delay in depositing property in Malkhana or dispatching to PFSA lab.", mistakeUr: "مالخانہ میں جمع کروانے یا پی ایف ایس اے فارنزک لیب بھیجنے میں غیر ضروری تاخیر۔", impact: "Breaks Chain of Custody; laboratory results may be declared unreliable.", impactUr: "چین آف کسٹڈی متاثر ہوتی ہے اور فارنزک رپورٹ کی ثبوتی حیثیت ختم ہو سکتی ہے۔", correctionTip: "Deposit in Malkhana on the same day and dispatch to lab within statutory timelines via Road Certificate.", correctionTipUr: "اسی دن مالخانہ جمع کروائیں اور روڈ سرٹیفکیٹ پر فوری فارنزک لیب روانہ کریں۔" },
      { mistake: "Failing to maintain Malkhana Register 19 entries or Road Certificates [Jurisdiction: Punjab, Pakistan].", mistakeUr: "مالخانہ رجسٹر 19 اور روڈ سرٹیفکیٹ کے ریکارڈ میں غفلت [Jurisdiction: Punjab, Pakistan]۔", impact: "Fatal flaw in prosecution evidence regarding safe police custody.", impactUr: "محفوظ پولیس تحویل ثابت کرنے میں استغاثہ کی ناکامی۔", correctionTip: "Ensure Moharrar logs every movement in Register 19 with signature and RC numbers.", correctionTipUr: "محرر کے ذریعے رجسٹر 19 اور روڈ سرٹیفکیٹ کا مکمل لاگ دستخط سمیت رکھیں۔" },
      { mistake: "Treating physical recovery alone as automatic proof of guilt without independent corroboration.", mistakeUr: "آزادانہ تائیدی شواہد کے بغیر صرف برآمدگی کو خودکار جرم کا ثبوت سمجھنا۔", impact: "Court grants benefit of doubt if recovery is uncorroborated or legally flawed.", impactUr: "عدالت برآمدگی میں قانونی خلا پر ملزم کو شک کا فائدہ دے کر بری کر دیتی ہے۔", correctionTip: "Link recovery with ocular testimony, forensic reports, and crime scene evidence.", correctionTipUr: "برآمدگی کو عینی شہادت، فارنزک رپورٹ اور موقع کے ثبوتوں سے مربوط کریں۔" },
      { mistake: "Improper handling of digital evidence (turning device on/off or accessing files without write-blocker).", mistakeUr: "ڈیجیٹل شواہد کا غلط استعمال (آف ڈیوائس کو آن کرنا یا رائٹ بلاکر کے بغیر فائلیں کھولنا)۔", impact: "Alters digital metadata, rendering digital evidence inadmissible under PECA 2016.", impactUr: "ڈیجیٹل میٹا ڈیٹا تبدیل ہو جاتا ہے جس سے پیکا ۲۰۱۶ کے تحت ثبوت ناقابلِ ادخال ہوتا ہے۔", correctionTip: "Isolate network (Faraday pouch), do not alter device state, note hash value, and send to PFSA Digital Forensic Unit.", correctionTipUr: "نیٹ ورک سے منقطع کریں، فائلیں نہ چھیڑیں، ہیش ویلیو نوٹ کر کے فوری فارنزک یونٹ بھیجیں۔" },
      { mistake: "Searching female suspects or female living quarters without female police personnel (Sec 52 CrPC).", mistakeUr: "خواتین یا زنانی چہار دیواری کی مرد اہلکاروں کے ذریعے تلاشی (دفعہ 52 کی خلاف ورزی)۔", impact: "Illegal search violating statutory mandate of Section 52 CrPC and modesty rules.", impactUr: "دفعہ 52 کی صریح خلاف ورزی اور اخلاقی و قانونی بطلان۔", correctionTip: "Mandatorily deploy female police personnel and give reasonable notice to females to withdraw.", correctionTipUr: "لیڈی کانسٹیبلز شامل کریں اور پردہ دار خواتین کو الگ ہونے کا موقع دیں۔" },
      { mistake: "Fabricating witness presence or signing memo on behalf of absent witnesses.", mistakeUr: "گواہوں کی فرضی موجودگی یا عدم موجود افراد کی طرف سے جعلی دستخط کرنا۔", impact: "Perjury, officer prosecution, and destruction of prosecution case.", impactUr: "جھوٹی گواہی کا جرم، تفتیشی کے خلاف کارروائی اور مقدمے کی تباہی۔", correctionTip: "Only record genuine witnesses present at the scene during recovery.", correctionTipUr: "صرف ان سچے گواہوں کے دستخط لیں جو برآمدگی کے وقت موقع پر موجود تھے۔" },
      { mistake: "Mixing case property of different cases in the same container or Malkhana shelf.", mistakeUr: "مختلف مقدمات کے مالِ مقدمہ کو ایک ہی ڈبے یا طاقچے میں گڈ مڈ کر دینا۔", impact: "Cross-contamination and loss of physical evidence integrity.", impactUr: "شواہد کی آمیزش اور مالِ مقدمہ کی ثبوتی حیثیت ختم ہونا۔", correctionTip: "Label every parcel clearly with FIR number, date, section of law, and item reference.", correctionTipUr: "ہر پارسل پر مقدمہ نمبر، تاریخ، دفعہ اور مال کا اندراج الگ اور واضح کریں۔" },
      { mistake: "Failing to obtain signature/thumb impression of the occupant or accused on search inventory.", mistakeUr: "تلاشی کے فرد پر مکان کے رہائشی یا ملزم کے دستخط/انگوٹھا نہ لینا۔", impact: "Allows occupant to claim police brought items from outside.", impactUr: "ملزم کو یہ موقف لینے کا موقع ملتا ہے کہ پولیس باہر سے مال لائی تھی۔", correctionTip: "Provide copy of inventory to occupant and obtain signature u/s 103(3) CrPC.", correctionTipUr: "دفعہ 103(3) کے تحت فرد کی نقل دیں اور دستخط/انگوٹھا حاصل کریں۔" },
      { mistake: "Failing to comply with specific court directions attached to a Search Warrant.", mistakeUr: "عدالتی سرچ وارنٹ پر لکھی گئی خاص ہدایات پر عمل نہ کرنا۔", impact: "Warrant execution declared void by trial court.", impactUr: "وارنٹ کی تعمیل عدالتی عدمِ تعمیل کے باعث منسوخ۔", correctionTip: "Read all warrant conditions carefully and submit compliance report to issuing Magistrate.", correctionTipUr: "وارنٹ کی تمام شرائط پڑھیں اور مجسٹریٹ کو تعمیلی رپورٹ پیش کریں۔" },
      { mistake: "Delaying submission of weapons/empty shells to Ballistics Expert beyond 48 hours.", mistakeUr: "آلہ قتل اور خالی خول فارنزک بالسٹک ماہر کو ۴۸ گھنٹے سے زائد تاخیر سے بھیجنا۔", impact: "Defense claims weapon was fired by police after recovery to match empty shell.", impactUr: "وکیلِ صفائی کا اعتراض کہ پولیس نے برآمدگی کے بعد خول سے میچنگ کے لیے خود فائر کیا۔", correctionTip: "Send empty shells and recovered firearms to PFSA Ballistics immediately with sealed parcels.", correctionTipUr: "خالی خول اور برآمد شدہ اسلحہ فوری طور پر سربمہر پارسلز میں پی ایف ایس اے بھیجیں۔" }
    ],

    practicalTips: [
      { tip: "Always capture digital photographs and video of the recovery spot showing independent witnesses and the unbroken item prior to movement.", tipUr: "مال کو جگہ سے اٹھانے سے پہلے گواہوں اور مقام کی ڈیجیٹل تصویر اور ویڈیو بنائیں (پیکا/آرٹیکل 164)۔" },
      { tip: "Maintain a dedicated IO Seal Register showing the brass seal pattern used on each case file to present in court.", tipUr: "تفتیشی افسر اپنی مہر کا رجسٹر مرتب رکھے تاکہ عدالت میں مہر کا یکسان ہونا ثابت کیا جا سکے coastal seal" },
      { tip: "Ensure Narcotics sampling strictly complies with Control of Narcotic Substances Act 1997 rules (100 grams sample per slab).", tipUr: "منشیات کی برآمدگی میں سی این ایس اے ۱۹۹۷ کے تحت نمونہ جات (100 گرام فی کیک) کا باقاعدہ پارسل بنائیں۔" }
    ],

    submodulesData: [
      { code: "SUB-A", title: "Search — Basic Legal Framework", titleUr: "تلاشی — بنیادی قانونی ساخت", content: "A search is a lawful inspection of a person's body, clothing, vehicle, or premises to discover evidence, weapons, stolen property, or illegal items. It constitutes a regulated intrusion into privacy, strictly governed by the Constitution (Art 14) and CrPC. Authority must be grounded either in a Court Search Warrant or statutory warrantless powers.", contentUr: "تلاشی سے مراد کسی شخص کے جسم، لباس، گاڑی یا مکان کا قانونی معائنہ ہے تاکہ ثبوت، اسلحہ، مسروقہ مال یا ممنوعہ اشیاء برآمد کی جا سکیں۔ یہ آئینی پرائیویسی (آرٹیکل 14) اور ضابطہ فوجداری کے تحت سخت قانونی قوانین کے تابع ہے۔", points: ["Search defined legally", "Constitutional right to privacy (Art 14)", "Search Warrant vs Statutory Power", "Who can search: Police IO, Magistrate"], pointsUr: ["تلاشی کی قانونی تعریف", "آئینی پرائیویسی کا حق (آرٹیکل 14)", "سرچ وارنٹ بمقابلہ قانونی اختیار", "تلاشی کے مجاز افسران: تفتیشی، مجسٹریٹ"] },
      { code: "SUB-B", title: "Search Warrant (Sections 96, 98, 100 CrPC)", titleUr: "تلاشی وارنٹ (دفعات 96، 98، 100 ضابطہ فوجداری)", content: "A Search Warrant is a written order issued by a Judicial Magistrate authorizing police to search a specific place. Issued u/s 96 CrPC when court believes a person will not produce documents, u/s 98 for stolen property/forged documents, or u/s 100 for wrongfully confined persons. Must specify place, items, and executing officer.", contentUr: "سرچ وارنٹ عدالت سے جاری کردہ تحریری حکم ہوتا ہے جو پولیس کو مخصوص جگہ کی تلاشی کا اختیار دیتا ہے۔ دفعہ 96 (دستاویزات کی عدم پیشی)، دفعہ 98 (مسروقہ مال/جعلی اسناد) اور دفعہ 100 (حبسِ بے جا میں محبوس افراد) کے تحت جاری کیا جاتا ہے۔", points: ["Section 96 CrPC general search warrant", "Section 98 CrPC search of suspected place", "Section 100 CrPC search for confined persons", "Issuing Magistrate authority & compliance return"], pointsUr: ["دفعہ 96 کے تحت عام سرچ وارنٹ", "دفعہ 98 کے تحت مشکوک جگہ کی تلاشی", "دفعہ 100 کے تحت محبوس شخص کی برآمدگی", "مجسٹریٹ کے اختیارات اور تعمیلی رپورٹ"] },
      { code: "SUB-C", title: "Search Without Warrant (Section 165 CrPC)", titleUr: "بغیر وارنٹ تلاشی (دفعہ 165 ضابطہ فوجداری)", content: "Police do NOT possess unlimited search powers. Under Section 165 CrPC, an IO may search without warrant ONLY when: 1) investigating a cognizable offense, 2) reasonable grounds exist to believe requisite evidence is in a specific place, 3) evidence cannot be obtained without undue delay, and 4) written grounds are recorded in Zimni PRIOR to search and copy dispatched to nearest Magistrate.", contentUr: "پولیس کے پاس نامحدود تلاشی کے اختیارات نہیں ہیں۔ دفعہ 165 کے تحت تفتیشی صرف اس وقت بغیر وارنٹ تلاشی لے سکتا ہے جب: ۱) قابلِ دست اندازی جرم کی تفتیش ہو، ۲) معقول وجہ ہو کہ ثبوت مکان میں موجود ہے، ۳) وارنٹ کے حصول میں تاخیر سے ثبوت ضائع ہونے کا اندیشہ ہو، اور ۴) تلاشی سے پہلے ضمنی میں وجوہات لکھ کر مجسٹریٹ کو بھیجی جائیں۔", points: ["Strict conditions under Section 165 CrPC", "Prior written reasons in Case Diary mandatory", "Send copy immediately to Magistrate", "No general exploratory searches allowed"], pointsUr: ["دفعہ 165 کے تحت سخت شرائط", "تلاشی سے پہلے ضمنی میں تحریری وجوہات لازمی", "مجسٹریٹ کو فوری نقل کا ارسال", "عام یا بلا جواز تلاشی کی سخت ممانعت"] },
      { code: "SUB-D", title: "Personal Search (Sections 51 & 52 CrPC)", titleUr: "ذاتی تلاشی (دفعات 51 و 52 ضابطہ فوجداری)", content: "Upon arresting a suspect, police conduct personal search u/s 51 CrPC to seize weapons, offensive articles, or evidence. All recovered items are cataloged in Fard Jama Talashi. Under Section 52 CrPC, search of a female MUST be conducted by another female with strict regard to decency.", contentUr: "گرفتاری پر ملزم کی ذاتی تلاشی (دفعہ 51) لے کر تمام سامان، رقم اور اسلحہ کی فہرست (فردِ جامع تلاشی) بنائی جاتی ہے۔ دفعہ 52 کے تحت خاتون کی تلاشی صرف خاتون پولیس اہلکار ہی کمالِ شائستگی سے لے گی۔", points: ["Section 51 personal search memo", "Protection of arrestee personal property", "Section 52 mandatory female search rule", "Logging in Lockup Register No. 2"], pointsUr: ["دفعہ 51 فردِ جامع تلاشی", "ملزم کے ذاتی سامان کی حفاظت", "دفعہ 52 کے تحت خاتون کی تلاشی کا لازمی قانون", "تھانہ رجسٹر نمبر 2 میں انداج"] },
      { code: "SUB-E", title: "Search of Premises & Independent Witnesses (Sec 102 & 103 CrPC)", titleUr: "مکان کی تلاشی و مقامی معزز گواہان (دفعات 102 و 103)", content: "When searching any closed place, persons residing there must allow free ingress (Sec 102). Section 103 CrPC mandates joining two or more independent respectable inhabitants of the locality as witnesses. Occupant has statutory right to be present (Sec 103(3)). List of seized items must be signed by witnesses and copy handed to occupant.", contentUr: "بند جگہ یا مکان کی تلاشی کے لیے رہائشی راستہ دینے کے پابند ہیں (دفعہ 102)۔ دفعہ 103 کے تحت علاقے کے ۲ یا زائد معزز شہریوں کو بطور گواہ شامل کرنا اور مکان مالک کو تلاشی میں ساتھ رہنے کا حق دینا لازمی ہے۔ فرد پر گواہوں کے دستخط اور نقل مالک کو دینا لازمی ہے۔", points: ["Section 102 entry into closed premises", "Section 103 two local respectable witnesses requirement", "Occupant presence right u/s 103(3)", "Signing memo & delivering copy"], pointsUr: ["دفعہ 102 کے تحت بند مکان میں داخلہ", "دفعہ 103 کے تحت ۲ مقامی معزز گواہان", "دفعہ 103(3) کے تحت مالک کی موجودگی کا حق", "فرد پر دستخط اور نقل کی حوالگی"] },
      { code: "SUB-F", title: "Recovery Pursuant to Accused Disclosure (Article 40 QSO 1984)", titleUr: "ملزم کے انکشاف پر برآمدگی (آرٹیکل 40 قانونِ شہادت ۱۹۸۴)", content: "Under Article 40 of Qanun-e-Shahadat Order 1984 (exception to Art 38/39 police confessions), when any fact is discovered in consequence of information received from an accused in police custody, so much of such information as relates distinctly to the fact thereby discovered is admissible in evidence.", contentUr: "آرٹیکل 40 قانونِ شہادت ۱۹۸۴ کے تحت (جو پولیس کے سامنے اعترافِ جرم کی ممانعت کا استثناء ہے)، جب پولیس تحویل میں ملزم کی دی گئی معلومات کی روشنی میں کوئی نیا واقعہ یا شے (مثلاً آلہ قتل) برآمد ہو تو وہ معلومات حدِ برآمدگی تک قابلِ ادخالِ شہادت ہے۔", points: ["Article 40 QSO 1984 scope & exception", "Accused custody requirement", "Distinct relation between disclosure & fact discovered", "Drafting Fard Inkishaf & Fard Baramadgi"], pointsUr: ["آرٹیکل 40 کا دائرہ کار و استثناء", "ملزم کا پولیس حراست میں ہونا", "معلومات اور برآمد شدہ شے میں براہِ راست تعلق", "فردِ انکشاف اور فردِ برآمدگی کی تحریر"] },
      { code: "SUB-G", title: "Seizure Powers (Section 550 CrPC) vs Recovery vs Search", titleUr: "دفعہ 550 کے تحت ضبطی بمقابلہ برآمدگی و تلاشی", content: "Distinguish 3 distinct concepts: SEARCH is the act of looking for evidence; RECOVERY is finding specific items connected to crime; SEIZURE u/s 550 CrPC is police taking possession of property suspected to be stolen or found under circumstances creating suspicion of an offense.", contentUr: "تینوں قانونی اصطلاحات کا فرق: تلاشی (مکان/شخص کا معائنہ)؛ برآمدگی (مقدمے سے متعلقہ آلہ/مال کا ملنا)؛ اور ضبطی زیر دفعہ 550 (مشکوک یا مسروقہ مال کا پولیس کے ذریعے قبضے میں لینا)۔", points: ["Section 550 CrPC seizure of suspected property", "Search vs Recovery vs Seizure distinction", "Reporting seizure to Magistrate u/s 523 CrPC", "Disposition order by court"], pointsUr: ["دفعہ 550 کے تحت مشکوک مال کی ضبطی", "تلاشی، برآمدگی اور ضبطی میں واضح فرق", "دفعہ 523 کے تحت مجسٹریٹ کو اطلاع", "عدالتی حکم سے مال کی سپرداری/حتمی فیصلہ"] },
      { code: "SUB-H", title: "Drafting Recovery Memo (Fard-e-Baramadgi / Maqboozgi)", titleUr: "فردِ برآمدگی/مقبوضگی تحریر کرنے کا مکمل طریقہ", content: "A Recovery Memo (Fard-e-Baramadgi / Maqboozgi) is a formal contemporaneous police document recording seized articles. Must contain: FIR details, exact date/time/place, identification description, serial numbers, physical condition, signatures of 2 independent witnesses, signature of IO, and seal impression.", contentUr: "فردِ برآمدگی موقع پر تحریر کی جانے والی وہ سرکاری دستاویز ہے جس میں برآمد شدہ مال کا مکمل ریکارڈ ہوتا ہے۔ اس میں ایف آئی آر، تاریخ، وقت، مقام، برآمد شدہ شے کی تفصیل، ۲ گواہان کے دستخط اور مہر کا نمونہ درج ہوتا ہے۔", points: ["Essential fields of Recovery Memo", "Contemporaneous spot drafting", "Two witness signatures", "Imprinting brass seal on paper"], pointsUr: ["فردِ برآمدگی کے لازمی خانے", "موقع پر تحریر کرنے کی شرط", "دو گواہوں کے دستخط", "کاغذ پر براس مہر چسپاں کرنا"] },
      { code: "SUB-I", title: "Role & Evidentiary Value of Independent Witnesses", titleUr: "آزاد گواہان کا کردار اور عدالتی حیثیت", content: "Independent witnesses u/s 103 CrPC guarantee that police did not plant evidence or fabricate recovery. However, if local witnesses refuse to join or turn hostile during trial, court evaluates whether IO made genuine efforts and may accept official police testimony if reliable and uncontradicted.", contentUr: "دفعہ 103 کے تحت آزاد گواہان اس بات کی ضمانت ہیں کہ برآمدگی من گھڑت نہیں۔ اگر مقامی گواہ شامل نہ ہوں یا عدالت میں منحرف ہو جائیں تو عدالت تفتیشی کی سچی کوشش اور پولیس گواہان کی شہادت کا جائزہ لے کر فیصلہ کرتی ہے۔", points: ["Purpose of independent witnesses", "Evidentiary assessment by Court", "Hostile witness situation", "Police officers as recovery witnesses"], pointsUr: ["آزاد گواہوں کا بنیادی مقصد", "عدالت کی طرف سے شہادت کی جانچ", "گواہ کے منحرف ہونے کی صورتحال", "پولیس اہلکار بطور برآمدگی گواہ"] },
      { code: "SUB-J", title: "Case Property (Maal Muqadma) & Malkhana Register 19", titleUr: "مالِ مقدمہ اور مالخانہ رجسٹر 19 میں حفاظت", content: "Case Property (Maal Muqadma) includes all weapons, stolen items, bloodstained clothes, or narcotics recovered during investigation. In Punjab, Pakistan, managed under Punjab Police Rules Chapter 22 PPR 22.70 in Malkhana Register No. 19. Custodian (Moharrar) is personally liable for safe keeping.", contentUr: "مالِ مقدمہ سے مراد تمام برآمد شدہ آلات، مسروقہ مال، خون آلود کپڑے اور منشیات ہیں۔ پنجاب میں پولیس رولز باب ۲۲ (PPR 22.70) کے تحت تھانہ کے مالخانہ رجسٹر 19 میں درج کیا جاتا ہے [Jurisdiction: Punjab, Pakistan]۔ محرر اس کا ذاتی محافظ ہوتا ہے۔", points: ["Definition of Case Property / Maal Muqadma", "Malkhana Register 19 entry PPR 22.70", "Safe storage & label marking", "Preventing tampering & loss"], pointsUr: ["مالِ مقدمہ کی تعریف", "مالخانہ رجسٹر 19 کا اندراج (PPR 22.70)", "محفوظ دفتری تحویل اور لیبلنگ", "تبدیلی اور ضائع ہونے کا تدارک"] },
      { code: "SUB-K", title: "Chain of Custody & Road Certificate Continuity", titleUr: "چین آف کسٹڈی اور روڈ سرٹیفکیٹ کی مسلسل کڑی", content: "Chain of Custody is the unbroken chronological documentation showing the seizure, custody, transfer, analysis, and court presentation of physical evidence. Every handler (IO -> Moharrar -> Carrier Constable -> PFSA Lab -> Court) must be logged via Road Certificate (Dak/Chalan). A broken chain renders evidence doubtful.", contentUr: "چین آف کسٹڈی سے مراد مالِ مقدمہ کی برآمدگی سے لے کر فارنزک لیب اور عدالتی پیشی تک تحویل کی غیر متنازع کڑی ہے۔ ہر مرحلہ (تفتیشی -> محرر -> کیرئیر کانسٹیبل -> پی ایف ایس اے -> عدالت) روڈ سرٹیفکیٹ کے ذریعے لاگ ہوتا ہے۔ کڑی ٹوٹنے سے ثبوت مشکوک ہو جاتا ہے۔", points: ["Chain of Custody concept", "Road Certificate (Dak/Chalan) usage", "Logging handler transfers", "Impact of unbroken chain in court"], pointsUr: ["چین آف کسٹڈی کا قانون", "روڈ سرٹیفکیٹ کا استعمال", "تحویل کی منتقلی کا باقاعدہ لاگ", "غیر متنازع کڑی کی عدالتی اہمیت"] },
      { code: "SUB-L", title: "Forensic Laboratory Submission (PFSA & Chemical Examiner)", titleUr: "فارنزک لیب ارسالی (PFSA و کیمیکل ایگزامنر)", content: "Exhibits requiring expert opinion (firearms, blood, DNA, narcotics, poison, handwriting) are dispatched to Punjab Forensic Science Agency (PFSA) [Jurisdiction: Punjab, Pakistan] or Chemical Examiner. Parcels must be sealed with intact seals, accompanied by docket and impression of seal, and delivered within statutory deadlines.", contentUr: "آلہ قتل، خون آلود مٹی، ڈی این اے، منشیات اور جعل سازی کے نمونہ جات پنجاب فارنزک سائنس ایجنسی (PFSA) [Jurisdiction: Punjab, Pakistan] یا کیمیکل ایگزامنر کو بھیجے جاتے ہیں۔ پارسلز پر مہر تفتیشی سالم ہونا اور وقت مقررہ میں پہنچنا لازمی ہے۔", points: ["PFSA Act 2007 submission standards", "Firearms, DNA & Narcotics protocols", "Sample seals & expert docket", "Timely forwarding impact"], pointsUr: ["پی ایف ایس اے ایکٹ ۲۰۰۷ کے معیار", "فائر آرمز، ڈی این اے و منشیات کے ضوابط", "نمونہ مہر اور عدالتی ਡاکیٹ", "بروقت ارسالی کا مثبت اثر"] },
      { code: "SUB-M", title: "Digital & Electronic Evidence Handling (PECA 2016)", titleUr: "ڈیجیٹل و الیکٹرانک شواہد کا تدارک (پیکا ۲۰۱۶)", content: "Digital evidence includes mobile phones, hard drives, USBs, CCTV DVRs, emails, and social media data. Under PECA 2016 Section 33 & Article 164 Qanun-e-Shahadat 1984, IO must preserve device state, record MAC/IMEI numbers, compute Hash values (SHA-256), place in anti-static / Faraday bags, and forward to PFSA Digital Forensics Unit.", contentUr: "ڈیجیٹل شواہد میں موبائل، سی سی ٹی وی، ای میل اور ڈرائیوز شامل ہیں۔ پیکا ۲۰۱۶ (دفعہ 33) اور آرٹیکل 164 قانونِ شہادت کے تحت تفتیشی ڈیوائس کا سیریل/IMEI نمبر، ہیش ویلیو (SHA-256) محفوظ کرے گا اور فاراڈے بیگ میں رکھ کر پی ایف ایس اے ڈیجیٹل یونٹ بھیجے گا۔", points: ["PECA 2016 Section 33 search & seizure", "Article 164 QSO 1984 admissibility", "Preserving Hash values & MAC address", "PFSA Digital Forensics Lab submission"], pointsUr: ["پیکا ۲۰۱۶ کی دفعہ 33 کا اختیار", "آرٹیکل 164 قانونِ شہادت کے تحت قبولیت", "ہیش ویلیو اور آئی ایم ای آئی کا تحفظ", "پی ایف ایس اے ڈیجیٹل فارنزک لیب ارسالی"] },
      { code: "SUB-N", title: "Common Search & Recovery Mistakes & Legal Remedies", titleUr: "تلاشی و برآمدگی کی عام غلطیاں اور قانونی تدارک", content: "Common fatal mistakes include: searching without written reasons u/s 165 CrPC, missing local witnesses u/s 103 CrPC, unsealed parcels, unexplained delay in lab dispatch, broken chain of custody, and missing Malkhana Register 19 logs. Legal remedy for defense is challenging admissibility and seeking benefit of doubt u/s 265-K or 245 CrPC.", contentUr: "عام غلطیاں: بغیر تحریری وجوہات دفعہ 165 کی تلاشی، گواہوں کا نہ ہونا، غیر سربمہر پارسل، لیب ارسالی میں تاخیر اور چین آف کسٹڈی کا ٹوٹنا۔ ملزم کا قانونی تدارک عدم ادخالِ شہادت پر باریابی (دفعات 245 / 265-K) کا تقاضا کرنا ہے۔", points: ["15 Fatal police recovery mistakes", "Defense challenges to illegal search", "Court scrutiny of chain of custody", "Section 265-K CrPC acquittal grounds"], pointsUr: ["۱۵ مہلک پولیس غلطیاں", "غیر قانونی تلاشی پر وکیلِ صفائی کا اعتراض", "عدالت میں چین آف کسٹڈی کا کڑا جائزہ", "دفعہ 265-K کے تحت باریابی کا جواز"] },
      { code: "SUB-O", title: "Practical Search & Recovery Checklist", titleUr: "عملی تلاشی و برآمدگی کا چک لسٹ", content: "A comprehensive 18-point practical field checklist covering pre-search authorization, witness arrangement, spot memo drafting, packaging/sealing, Malkhana Register 19 entry, Road Certificate issuance, PFSA lab submission, and court presentation. Clearly labeled: 'Practical checklist — verify applicable law/rules for the specific case.'", contentUr: "۱۸ نکات پر مشتمل عملی فیلڈ چیک لسٹ جو قانونی جواز، گواہان، فردِ برآمدگی، مہر بندی، مالخانہ رجسٹر 19، روڈ سرٹیفکیٹ اور فارنزک ارسالی کا احاطہ کرتی ہے۔", points: ["18 Actionable field checklist items", "Statutory compliance verification", "Chain of custody checklist", "Court presentation readiness"], pointsUr: ["۱۸ نکاتی عملی فیلڈ چیک لسٹ", "قانون کی پاسداری کی تصدیق", "چین آف کسٹڈی کا چک لسٹ", "عدالتی پیشی کی مکمل تیاری"] }
    ],

    responsibilityMatrix: [
      { action: "Verifying Legal Search Authority (Warrant / Sec 165)", actionUr: "تلاشی کے قانونی اختیار کی تصدیق (وارنٹ/دفعہ 165)", policeRole: "Assists in securing perimeter & outer entry", policeRoleUr: "بیرونی راستوں کی سیکیورٹی میں مدد", ioRole: "Verifies warrant or records written grounds in Zimni u/s 165", ioRoleUr: "وارنٹ کی تصدیق یا دفعہ 165 کی وجوہات ضمنی میں تحریر کرنا", shoRole: "Ensures compliance with Sec 165 copy to Magistrate", shoRoleUr: "مجسٹریٹ کو نقل بھیجنے کی نگرانی", magistrateRole: "Issues search warrant or reviews Sec 165 Zimni copy", magistrateRoleUr: "وارنٹ جاری کرنا یا دفعہ 165 ضمنی کا جائزہ", prosecutorRole: "Scrutinizes search authority during bail/trial", prosecutorRoleUr: "ضمانت/ٹرائل پر تلاشی کی قانونی جانچ" },
      { action: "Joining Independent Local Witnesses (Sec 103 CrPC)", actionUr: "آزاد مقامی گواہان کو شامل کرنا (دفعہ 103)", policeRole: "Summons 2 local respectables to search spot", policeRoleUr: "مقامی معززین کو موقع پر بلانا", ioRole: "Joins 2 local witnesses & prepares notice/attestation", ioRoleUr: "۲ مقامی گواہوں کو شامل کرنا اور فرد پر دستخط لینا", shoRole: "Verifies witness independence & local status", shoRoleUr: "گواہوں کے مقامی و غیر جانبدار ہونے کی تصدیق", magistrateRole: "Assesses witness credibility in trial", magistrateRoleUr: "ٹرائل کے دوران گواہوں کے سچ کا جائزہ", prosecutorRole: "Examines recovery witnesses in court", prosecutorRoleUr: "عدالت میں برآمدگی کے گواہوں کا بیان قلمبند کرنا" },
      { action: "Drafting Spot Recovery Memo (Fard-e-Baramadgi)", actionUr: "موقع پر فردِ برآمدگی/مقبوضگی کی تحریر", policeRole: "Signs as witnessing officer if local witnesses present", policeRoleUr: "مقامی گواہوں کے ساتھ بطور اہلکار دستخط", ioRole: "Drafts detailed Recovery Memo on spot with full identification", ioRoleUr: "موقع پر مکمل تفصیل و سیریل نمبر کے ساتھ فرد تحریر کرنا", shoRole: "Inspects Memo details upon IO return to PS", shoRoleUr: "تھانہ واپسی پر فردِ برآمدگی کی تفصیل دیکھنا", magistrateRole: "Inspects spot memo during trial evidence", magistrateRoleUr: "بوقتِ شہادت فردِ برآمدگی کا معائنہ", prosecutorRole: "Tenders Recovery Memo into court evidence", prosecutorRoleUr: "فردِ برآمدگی کو بطور شہادت عدالت پیش کرنا" },
      { action: "Packaging, Parceling & Brass Sealing (Mohar)", actionUr: "پارسل سازی، مہر بندی و مہر تفتیشی", policeRole: "Helps in tying cloth parcel and applying wax", policeRoleUr: "کپڑے کا پارسل بنانے اور لاکھ لگانے میں مدد", ioRole: "Applies distinct brass seal on melted wax and memo impression", ioRoleUr: "تفتیشی افسر کی براس مہر چسپاں کرنا و نمونہ لگانا", shoRole: "Verifies seal impression matches IO seal register", shoRoleUr: "مہر کا تفتیشی کے رجسٹر سے مطابقت دیکھنا", magistrateRole: "Verifies intact seals on produced court exhibits", magistrateRoleUr: "عدالت میں پیش کردہ پارسل پر سالم مہریں دیکھنا", prosecutorRole: "Examines parcel sealing status in court", prosecutorRoleUr: "عدالت میں پارسل کی مہر بندی کا جائزہ" },
      { action: "Malkhana Deposit & Register 19 Logging", actionUr: "مالخانہ میں جمع کروانا اور رجسٹر 19 کا اندراج", policeRole: "Transports parcel safely to Police Station Malkhana", policeRoleUr: "پارسل باحفاظت مالخانہ لانا", ioRole: "Hands over sealed parcel to Moharrar & gets Register 19 entry", ioRoleUr: "سربمہر پارسل محرر کو دے کر رجسٹر 19 میں اندراج کروانا", shoRole: "Signs Register 19 daily & checks Malkhana lock", shoRoleUr: "رجسٹر 19 پر روزانہ دستخط و مالخانہ کا معائنہ", magistrateRole: "Inspects Police Station Malkhana Register 19 during visit", magistrateRoleUr: "تھانہ دورے پر مالخانہ رجسٹر 19 کا معائنہ", prosecutorRole: "Verifies Malkhana entry excerpt for trial file", prosecutorRoleUr: "ٹرائل فائل کے لیے مالخانہ اندراج کا معائنہ" },
      { action: "Road Certificate & PFSA Laboratory Submission", actionUr: "روڈ سرٹیفکیٹ کا اجراء و فارنزک ارسالی (PFSA)", policeRole: "Carrier constable carries parcel safely to PFSA lab", policeRoleUr: "کیرئیر کانسٹیبل کا پارسل فارنزک لیب لے جانا", ioRole: "Prepares lab docket & issues Road Certificate to carrier", ioRoleUr: "ڈاکیٹ بنا کر کیرئیر کو روڈ سرٹیفکیٹ جاری کرنا", shoRole: "Endorses Road Certificate dispatch in Roznamcha", shoRoleUr: "روزنامچہ میں روڈ سرٹیفکیٹ روانگی درج کرنا", magistrateRole: "Reviews PFSA expert report under QSO Art 59/164", magistrateRoleUr: "پی ایف ایس اے رپورٹ کا عدالتی معائنہ", prosecutorRole: "Submits PFSA report & calls carrier constable as witness", prosecutorRoleUr: "فارنزک رپورٹ و کیرئیر کانسٹیبل کا بیان پیش کرنا" },
      { action: "Digital Evidence Handling (PECA 2016 / CCTV)", actionUr: "ڈیجیٹل شواہد کی تحویل و پیکا ۲۰۱۶ کارروائی", policeRole: "Secures digital hardware (mobile/DVR) without touching screen", policeRoleUr: "ڈیجیٹل سامان کو چھیڑے بغیر باحفاظت قبضے میں لینا", ioRole: "Records IMEI/MAC/Hash value & seals in Faraday bag", ioRoleUr: "آئی ایم ای آئی، میک ایڈریس اور ہیش ویلیو محفوظ کرنا", shoRole: "Ensures immediate transfer to Digital Forensic Unit", shoRoleUr: "ڈیجیٹل یونٹ کی فوری ارسالی یقینی بنانا", magistrateRole: "Admissibility order u/Art 164 QSO 1984 for electronic evidence", magistrateRoleUr: "آرٹیکل 164 کے تحت الیکٹرانک ثبوت کی منظوری", prosecutorRole: "Establishes digital chain of custody in cyber cases", prosecutorRoleUr: "سائبر مقدمات میں ڈیجیٹل چین آف کسٹڈی ثابت کرنا" },
      { action: "Court Presentation & Final Disposition of Case Property", actionUr: "مالِ مقدمہ کی عدالتی پیشی و حتمی فیصلہ/سپرداری", policeRole: "Produces sealed exhibits safely in court trial", policeRoleUr: "بوقتِ شہادت پارسل باحفاظت عدالت میں لانا", ioRole: "Identifies exhibit in witness box & exhibits Recovery Memo", ioRoleUr: "کٹہرے میں مالِ مقدمہ اور فرد کی شناخت کرنا", shoRole: "Executes Court order for return/destruction of property", shoRoleUr: "عدالتی حکم پر مال کی سپرداری یا تلفی کروانا", magistrateRole: "Passes Superdari order or confiscation order at judgment", magistrateRoleUr: "فیصلے کے وقت سپرداری یا تلفی کا عدالتی حکم", prosecutorRole: "Requests court to mark exhibits P-1, P-2 into evidence", prosecutorRoleUr: "عدالت سے مال کو نمائش (Ex P-1, Ex P-2) لگانے کی استدعا" }
    ],

    practicalScenarios: [
      {
        id: "scenario-1",
        title: "Scenario 1: Search Under Valid Court Warrant u/s 96 CrPC (Illegal Arms Stash)",
        titleUr: "مثال ۱: باضابطہ عدالتی وارنٹ (دفعہ 96) کے تحت غیر قانونی اسلحہ گوڈام کی تلاشی",
        facts: "Upon secret intelligence, a Magistrate issues a Search Warrant u/s 96 CrPC to search a commercial warehouse suspected of storing illegal automatic rifles.",
        factsUr: "مخفی اطلاع پر مجسٹریٹ دفعہ 96 کے تحت تجارتی گوڈام میں غیر قانونی خودکار رائفلز کی موجودگی کا سرچ وارنٹ جاری کرتا ہے۔",
        legalIssue: "What are the mandatory duties of the IO when executing a court search warrant?",
        legalIssueUr: "عدالتی سرچ وارنٹ کی تعمیل کرتے وقت تفتیشی افسر کے قانونی فرائض کیا ہیں؟",
        correctProcedure: "The IO shows the written warrant to the warehouse manager, joins two local respectables u/s 103 CrPC, conducts search, recovers 5 automatic rifles, and prepares Fard-e-Baramadgi.",
        correctProcedureUr: "تفتیشی منیجر کو تحریری وارنٹ دکھائے گا، دفعہ 103 کے تحت ۲ مقامی معززین شامل کرے گا، تلاشی لے کر ۵ رائفلز کا فردِ برآمدگی مرتب کرے گا۔",
        policeDocumentation: "Search Warrant execution endorsement, Fard-e-Baramadgi with 2 witness signatures, Roznamcha entry, Malkhana Register 19 entry.",
        policeDocumentationUr: "وارنٹ پر تعمیلی رپورٹ، ۲ گواہوں کی موجودگی میں فردِ برآمدگی، روزنامچہ اور مالخانہ رجسٹر 19 کا اندراج۔",
        courtDecision: "Court verifies warrant validity, intact seals, and independent witness statements, marking weapons as Exhibits P-1 to P-5.",
        courtDecisionUr: "عدالت وارنٹ کی صحت، سالم مہروں اور آزاد گواہوں کی شہادت کی تصدیق کر کے اسلحہ کو نمائش P-1 تا P-5 کے طور پر ریکارڈ کرتی ہے۔"
      },
      {
        id: "scenario-2",
        title: "Scenario 2: Lawful Warrantless Search u/s 165 CrPC (Emergency Car Theft Stash)",
        titleUr: "مثال ۲: دفعہ 165 کے تحت اضطراری و قانونی بغیر وارنٹ تلاشی (مسروقہ گاڑی)",
        facts: "A stolen car tracked via GPS is located inside a private garage. Informant reports suspect is preparing to chop the car within 30 minutes.",
        factsUr: "جی پی ایس ٹریکر کے ذریعے مسروقہ گاڑی کا سراغ ایک پرائیویٹ گیراج میں ملتا ہے۔ اطلاع ہے کہ ملزم ادھے گھنٹے میں گاڑی کاٹنے والا ہے۔",
        legalIssue: "Can the IO search the private garage without waiting for a Magistrate search warrant?",
        legalIssueUr: "کیا تفتیشی مجسٹریٹ کے وارنٹ کا انتظار کیے بغیر گیراج کی تلاشی لے سکتا ہے؟",
        correctProcedure: "Yes. Under Section 165 CrPC, IO records written reasons in Case Diary BEFORE search, dispatches copy to Magistrate, joins 2 local witnesses, and searches immediately.",
        correctProcedureUr: "جی ہاں! دفعہ 165 کے تحت تفتیشی تلاشی سے پہلے ضمنی میں تحریری وجوہات لکھ کر نقل مجسٹریٹ کو بھیجے گا اور ۲ گواہوں کے ساتھ فوری تلاشی لے گا۔",
        policeDocumentation: "Pre-search Zimni grounds entry, Magistrate dispatch copy receipt, Fard-e-Baramadgi for vehicle and chassis plate.",
        policeDocumentationUr: "تلاشی سے قبل ضمنی کا اندراج، مجسٹریٹ کو ارسال کردہ نقل، گاڑی اور چیسس پلیٹ کا فردِ برآمدگی۔",
        courtDecision: "Trial Court holds search lawful u/s 165 CrPC because prior written grounds were recorded and prompt notification sent to Magistrate.",
        courtDecisionUr: "عدالتِ سماعت دفعہ 165 کی تلاشی کو قانونی قرار دیتی ہے کیونکہ تلاشی سے قبل تحریری وجوہات قلمبند کی گئیں اور مجسٹریٹ کو فوری اطلاع دی گئی۔"
      },
      {
        id: "scenario-3",
        title: "Scenario 3: Weapon Recovery Pursuant to Disclosure u/Art 40 Qanun-e-Shahadat 1984",
        titleUr: "مثال ۳: ملزم کے انکشاف پر آلہ قتل کی برآمدگی (آرٹیکل 40 قانونِ شہادت)",
        facts: "During police custody interrogation in a murder case, accused discloses: 'I hid the dagger used in the murder inside a haystack behind my tube-well.'",
        factsUr: "قتل کے مقدمے میں پولیس حراست کے دوران ملزم انکشاف کرتا ہے: 'میں نے قتل میں استعمال شدہ خنجر اپنے ٹیوب ویل کے پیچھے بھوسے میں چھپایا ہے۔'",
        legalIssue: "Is the accused's disclosure statement and subsequent weapon recovery admissible in court evidence?",
        legalIssueUr: "کیا ملزم کا انکشافی بیان اور بعد ازاں خنجر کی برآمدگی عدالت میں قابلِ ادخالِ شہادت ہے؟",
        correctProcedure: "Yes. Under Article 40 QSO 1984, the disclosure statement recorded in Zimni and the physical recovery of the dagger in presence of 2 witnesses is fully admissible.",
        correctProcedureUr: "جی ہاں! آرٹیکل 40 قانونِ شہادت کے تحت ضمنی میں درج انکشافی بیان اور ۲ گواہوں کی موجودگی میں خنجر کی برآمدگی قانوناً مکمل قابلِ ادخال ہے۔",
        policeDocumentation: "Fard Inkishaf (Disclosure Memo), Fard Baramadgi (Recovery Memo), Brass seal parcel, Malkhana Register 19 entry.",
        policeDocumentationUr: "فردِ انکشاف، فردِ برآمدگی، سربمہر پارسل اور مالخانہ رجسٹر 19 میں اندراج۔",
        courtDecision: "Court admits dagger and PFSA blood-matching report as strong corroborative evidence connecting accused to crime.",
        courtDecisionUr: "عدالت خنجر اور پی ایف ایس اے کی بلڈ میچنگ رپورٹ کو ملزم کو جرم سے جوڑنے والا مضبوط تائیدی ثبوت مان کر قبول کرتی ہے۔"
      },
      {
        id: "scenario-4",
        title: "Scenario 4: Narcotics Recovery & Sampling Procedure under CNSA 1997",
        titleUr: "مثال ۴: انسدادِ منشیات ایکٹ (CNSA) کے تحت منشیات برآمدگی و سمیپلنگ",
        facts: "Police intercept a car at a checkpoint and recover 10 slabs of Hashish weighing 10 kilograms total from the car trunk.",
        factsUr: "پولیس ناکہ بندی پر کار کی تلاشی کے دوران ڈگی سے ۱۰ کلو گرام چرس (۱۰ کیک) برآمد کرتی ہے۔",
        legalIssue: "What is the mandatory sampling and sealing procedure for narcotics case property?",
        legalIssueUr: "منشیات کی برآمدگی میں سمیپلنگ اور مہر بندی کا لازمی قانونی طریقہ کار کیا ہے؟",
        correctProcedure: "Under CNSA 1997 and Control of Narcotic Substances Rules, IO must draw a 100-gram representative sample from EACH slab (10 samples total), seal samples and main bulk separately.",
        correctProcedureUr: "سی این ایس اے ۱۹۹۷ کے تحت تفتیشی ہر کیک سے ۱۰۰ گرام کا نمائندہ نمونہ (کل ۱۰ نمونے) الگ لے کر نمونہ جات اور مرکزی مال کے الگ پارسلز سربمہر کرے گا۔",
        policeDocumentation: "Fard Baramadgi specifying slab weights, Sample Sealing Memo, Malkhana Register 19, Chemical Examiner / PFSA Road Certificate.",
        policeDocumentationUr: "وزن کے ساتھ فردِ برآمدگی، فردِ سمیپلنگ و مہر بندی، مالخانہ رجسٹر 19 اور روڈ سرٹیفکیٹ برائے کیمیکل ایگزامنر۔",
        courtDecision: "Court convicts accused after PFSA Chemical Examiner report confirms all 10 representative samples positive for Cannabis Resin.",
        courtDecisionUr: "پی ایف ایس اے کیمیکل رپورٹ میں تمام ۱۰ نمونوں میں چرس کی تصدیق پر عدالت ملزم کو سزا سناتی ہے۔"
      },
      {
        id: "scenario-5",
        title: "Scenario 5: Seizure of Fraudulent Documentary Evidence / Forged Titles",
        titleUr: "مثال ۵: جعلی اسناد و جعل سازی کا دستاویزی ثبوت ضبط کرنا",
        facts: "In a land fraud case u/s 420/468/471 PPC, IO discovers forged stamp papers and fake registry deeds during search of suspect's office.",
        factsUr: "زمین کے فراڈ مقدمے میں تفتیشی دفتر کی تلاشی کے دوران جعلی اسٹامپ پیپرز اور جعلی رجسٹری کے کاغذات برآمد کرتا ہے۔",
        legalIssue: "How should documentary evidence be documented, marked, and preserved for handwriting forensic expert?",
        legalIssueUr: "جعلی دستاویزی ثبوتوں کو فارنزک ہینڈ رائٹنگ ماہر کے لیے کیسے محفوظ اور مارک کیا جائے؟",
        correctProcedure: "IO lists each document with title, date, stamp numbers, marks each document (Q-1, Q-2 for Questioned), seals in moisture-proof cover, and sends to PFSA Questioned Documents Unit.",
        correctProcedureUr: "تفتیشی ہر دستاویز پر Q-1, Q-2 درج کر کے فرد میں اسٹامپ نمبر لکھے گا، نیمی سے محفوظ لفافے میں بند کر کے پی ایف ایس اے کیوئسچنڈ ڈاکومنٹس یونٹ بھیجے گا۔",
        policeDocumentation: "Fard Maqboozgi Document Inventory, Specimen Handwriting / Signature Memo of suspect, PFSA Docket.",
        policeDocumentationUr: "فردِ مقبوضگی دستاویزات، ملزم کے نمونہ دستخط/تحریر کا فرد اور پی ایف ایس اے ڈاکیٹ۔",
        courtDecision: "Court admits PFSA Questioned Document expert opinion confirming suspect's handwriting matches forged signatures.",
        courtDecisionUr: "عدالت پی ایف ایس اے ہینڈ رائٹنگ فارنزک رپورٹ کو قبول کرتی ہے جس میں ملزم کی تحریر و دستخط کا جعل سازی سے مطابقت کا ثبوت ہوتا ہے۔"
      },
      {
        id: "scenario-6",
        title: "Scenario 6: Seizure & Preservation of CCTV DVR & Mobile Evidence u/PECA 2016",
        titleUr: "مثال ۶: سی سی ٹی وی ڈی وی آر اور موبائل فون کی تحویل و پیکا ۲۰۱۶ کارروائی",
        facts: "A commercial robbery is recorded on CCTV. IO seizes the DVR machine from shop owner and smartphone from arrested suspect.",
        factsUr: "دکان میں ڈکیتی سی سی ٹی وی میں ریکارڈ ہوتی ہے۔ تفتیشی دکان کے ڈی وی آر اور ملزم کے اینڈرائیڈ فون کو تحویل میں لیتا ہے۔",
        legalIssue: "What precautions ensure digital evidence integrity under PECA 2016 & Article 164 QSO?",
        legalIssueUr: "پیکا ۲۰۱۶ اور آرٹیکل 164 کے تحت ڈیجیٹل ثبوت کی ثبوتی حیثیت کیسے برقرار رکھی جائے؟",
        correctProcedure: "IO logs DVR brand, hard drive serial number, exports video file onto clean USB, calculates SHA-256 Hash value, places mobile in Faraday bag, and sends to PFSA Audio-Visual & Digital Unit.",
        correctProcedureUr: "تفتیشی ڈی وی آر برانڈ، ہار ڈسک سیریل اور ہیش ویلیو (SHA-256) نوٹ کرے گا، موبائل کو فاراڈے بیگ میں رکھ کر پی ایف ایس اے ڈیجیٹل یونٹ بھیجے گا۔",
        policeDocumentation: "Fard Maqboozgi Digital Hardware, Hash Value Memo, Certificate u/s 33 PECA / Art 164 QSO.",
        policeDocumentationUr: "فردِ مقبوضگی ڈیجیٹل ڈیوائسز، ہیش ویلیو کا فرد اور پیکا دفعہ 33 / آرٹیکل 164 سرٹیفکیٹ۔",
        courtDecision: "Trial Court plays CCTV video in courtroom and accepts PFSA forensic verification report confirming video is unedited and authentic.",
        courtDecisionUr: "عدالتِ سماعت کمرہ عدالت میں سی سی ٹی وی ویڈیو چلاتی ہے اور پی ایف ایس اے فارنزک رپورٹ کی روشنی میں اسے اصلی مانتی ہے۔"
      },
      {
        id: "scenario-7",
        title: "Scenario 7: Chain-of-Custody Break & Unexplained PFSA Delay (Benefit of Doubt)",
        titleUr: "مثال ۷: چین آف کسٹڈی ٹوٹنا اور پی ایف ایس اے ارسالی میں تاخیر (شک کا فائدہ)",
        facts: "In a murder case, bloodstained crime scene earth is recovered on 01-01-2026, but deposited in police station without seal logs and sent to PFSA lab 45 days later without explanation.",
        factsUr: "قتل میں خون آلود مٹی 01-01-2026 کو برآمد ہوتی ہے لیکن بغیر مہر لاگ کے رکھی جاتی ہے اور ۴۵ دن بعد بغیر کسی وجہ کے فارنزک لیب بھیجی جاتی ہے۔",
        legalIssue: "What is the legal effect of an unexplained delay and broken chain of custody on prosecution evidence?",
        legalIssueUr: "چین آف کسٹڈی ٹوٹنے اور غیر واضح تاخیر کا استغاثہ کے کیس پر کیا قانونی اثر پڑتا ہے؟",
        correctProcedure: "A delay in lab submission must be cogently explained in Zimni and backed by continuous Malkhana Register 19 logs. Unexplained delay creates fatal doubt.",
        correctProcedureUr: "فارنزک لیب ارسالی میں تاخیر کا معقول تحریری جواز اور مسلسل مالخانہ لاگ ہونا لازمی ہے۔ غیر واضح تاخیر سے شک کا فائدہ ملتا ہے۔",
        policeDocumentation: "Defective / missing Road Certificate entries, absence of daily Malkhana logs.",
        policeDocumentationUr: "مبہم روڈ سرٹیفکیٹ اور روزانہ کے مالخانہ لاگ کی عدم موجودگی۔",
        courtDecision: "High Court holds that 45-day unexplained delay and missing seal integrity breaks chain of custody, discarding forensic report and acquitting accused.",
        courtDecisionUr: "ہائی کورٹ قرار دیتی ہے کہ ۴۵ دن کی غیر واضح تاخیر اور مہر کی غیر محفوظ حالت نے چین آف کسٹڈی توڑ دی، لہٰذا فارنزک رپورٹ مسترد کر کے ملزم کو بری کیا جاتا ہے۔"
      }
    ],

    mcqs: [
      {
        id: "sr-mcq-1",
        question: "Under which statutory provision must police search witnesses be joined from two or more respectable local inhabitants of the locality?",
        questionUr: "کس قانونی دفعہ کے تحت تلاشی کے وقت علاقے کے ۲ یا زائد معزز شہریوں کو بطور گواہ شامل کرنا لازمی ہے؟",
        options: ["Section 103 CrPC", "Section 165 CrPC", "Section 54 CrPC", "Section 154 CrPC"],
        optionsUr: ["دفعہ 103 ضابطہ فوجداری", "دفعہ 165 ضابطہ فوجداری", "دفعہ 54 ضابطہ فوجداری", "دفعہ 154 ضابطہ فوجداری"],
        answerIndex: 0,
        explanation: "Section 103 CrPC mandates joining two or more independent respectable inhabitants of the locality as search witnesses.",
        explanationUr: "دفعہ 103 ضابطہ فوجداری تلاشی کے وقت علاقے کے کم از کم ۲ معزز و غیر جانبدار شہریوں کی شمولیت کو لازمی قرار دیتی ہے۔"
      },
      {
        id: "sr-mcq-2",
        question: "When conducting a search without warrant u/s 165 CrPC, what is the mandatory requirement for the IO before making the search?",
        questionUr: "دفعہ 165 کے تحت بغیر وارنٹ تلاشی لینے سے پہلے تفتیشی افسر کے لیے کیا لازمی شرائط ہیں؟",
        options: ["Obtain SHO verbal permission only", "Record written grounds in Zimni and send copy to Magistrate", "Notify district press reporter", "Wait for 24 hours"],
        optionsUr: ["صرف ایس ایچ او سے زبانی اجازت", "ضمنی میں تحریری وجوہات لکھنا اور مجسٹریٹ کو نقل بھیجنا", "پریس رپورٹر کو اطلاع دینا", "۲۴ گھنٹے انتظار کرنا"],
        answerIndex: 1,
        explanation: "Section 165 CrPC mandates recording written grounds in Case Diary beforehand and sending a copy to the nearest Magistrate.",
        explanationUr: "دفعہ 165 کے تحت تلاشی سے پہلے ضمنی میں تحریری وجوہات کا اندراج اور مجسٹریٹ کو فوری نقل بھیجنا لازمی قانونی شرط ہے۔"
      },
      {
        id: "sr-mcq-3",
        question: "Under Article 40 of Qanun-e-Shahadat Order 1984, how much of the information received from an accused in police custody is admissible in evidence?",
        questionUr: "قانونِ شہادت آرڈر ۱۹۸۴ کے آرٹیکل 40 کے تحت ملزم کی پولیس تحویل میں دی گئی معلومات کی کتنی حد قابلِ ادخال ہے؟",
        options: ["The entire confession statement", "Only so much as relates distinctly to the fact thereby discovered", "None of the information", "Statements recorded in press conferences"],
        optionsUr: ["مکمل اعترافی بیان", "صرف اتنی معلومات جو برآمد شدہ شے سے براہِ راست مربوط ہو", "کوئی معلومات نہیں", "پریس کانفرنس میں دیا گیا بیان"],
        answerIndex: 1,
        explanation: "Article 40 QSO strictly limits admissibility to so much of the disclosure as relates distinctly to the physical fact/item discovered.",
        explanationUr: "آرٹیکل 40 قانونِ شہادت کے تحت صرف اتنی معلومات قابلِ قبول ہے جس کا براہِ راست تعلق نئا برآمد شدہ مال/واقعے سے ہو۔"
      },
      {
        id: "sr-mcq-4",
        question: "In Punjab, Pakistan, in which official register is Case Property (Maal Muqadma) recorded upon deposit in Police Station Malkhana?",
        questionUr: "پنجاب میں مالِ مقدمہ تھانہ کے مالخانہ میں جمع کرواتے وقت کس سرکاری رجسٹر میں درج کیا جاتا ہے؟",
        options: ["Register No. 2 (Lockup)", "Register No. 10 (Surveillance)", "Register No. 19 (Malkhana / PPR 22.70)", "Register No. 21 (Accounts)"],
        optionsUr: ["رجسٹر نمبر 2 (حوالات)", "رجسٹر نمبر 10 (نگرانی)", "رجسٹر نمبر 19 (مالخانہ - PPR 22.70)", "رجسٹر نمبر 21 (حسابات)"],
        answerIndex: 2,
        explanation: "Under Punjab Police Rules PPR 22.70 [Jurisdiction: Punjab, Pakistan], all case property is logged in Malkhana Register No. 19.",
        explanationUr: "پنجاب پولیس رولز (PPR 22.70) کے تحت تمام مالِ مقدمہ تھانہ کے مالخانہ رجسٹر 19 میں درج کیا جاتا ہے [Jurisdiction: Punjab, Pakistan]۔"
      },
      {
        id: "sr-mcq-5",
        question: "Which document establishes the unbroken Chain of Custody when carrying evidence parcels from Police Malkhana to PFSA Laboratory?",
        questionUr: "مالخانہ تھانہ سے فارنزک لیب (PFSA) مالِ مقدمہ لے جاتے وقت چین آف کسٹڈی کا ثبوت کون سی دستاویز بنتی ہے؟",
        options: ["Roznamcha Report only", "Road Certificate (Dak/Chalan) signed by Moharrar & IO", "Court Subpoena", "Arrest Warrant"],
        optionsUr: ["صرف روزنامچہ رپورٹ", "محرر و تفتیشی افسر کا جاری کردہ 'روڈ سرٹیفکیٹ'", "عدالتی سمن", "وارنٹِ گرفتاری"],
        answerIndex: 1,
        explanation: "The Road Certificate logs carrier constable details, parcel description, and transit timestamp, proving Chain of Custody continuity.",
        explanationUr: "روڈ سرٹیفکیٹ کے ذریعے کیرئیر کانسٹیبل، پارسل کی مہر بندی اور روانگی کی تاریخ/وقت کا باقاعدہ لاگ رکھا جاتا ہے۔"
      }
    ],

    relatedGuides: ["fir-sample", "arrest-memo", "case-diary-zimni", "challan-173"],
    relatedPoliceProcedure: "Conducting lawful search u/s 103/165 CrPC, drafting Fard-e-Baramadgi with intact brass seals, logging in Malkhana Register 19, and dispatching via Road Certificate to PFSA.",
    relatedPoliceProcedureUr: "دفعات 103/165 کے تحت قانونی تلاشی، براس مہر کے ساتھ فردِ برآمدگی، مالخانہ رجسٹر 19 میں اندراج اور روڈ سرٹیفکیٹ پر پی ایف ایس اے ارسالی۔",
    relatedCourtProcedure: "Exhibiting Fard Baramadgi in trial evidence, producing unbroken Chain of Custody via Road Certificate & Moharrar testimony, and tendering PFSA forensic expert report u/Art 164 QSO 1984.",
    relatedCourtProcedureUr: "شہادت میں فردِ برآمدگی پیش کرنا، روڈ سرٹیفکیٹ و محرر کے بیان سے چین آف کسٹڈی ثابت کرنا اور پی ایف ایس اے رپورٹ بطور ثبوت جمع کروانا۔",

    keywords: ["Search Warrant", "Warrantless Search", "Section 103 CrPC", "Section 165 CrPC", "Fard e Baramadgi", "Article 40 QSO", "Malkhana Register 19", "Chain of Custody", "Road Certificate", "PFSA Forensic Submission", "PECA 2016 Digital Evidence", "Case Property Maal Muqadma"]
  },

  // Case Property, Malkhana Management & Chain of Custody Master Guide
  {
    id: "case-property-malkhana-guide",
    title: "Case Property, Malkhana Management & Chain of Custody Master Guide",
    titleUr: "مالِ مقدمہ، مالخانہ مینجمنٹ اور چین آف کسٹڈی (رکھوالی و کارروائی) کا مکمل عملی رہنما",
    titleRomanUr: "Case Property, Malkhana aur Chain of Custody Master Guide",
    category: "custody",
    jurisdiction: "Pakistan",
    purpose: "Comprehensive operational & legal guide covering seizure, identification, packaging, brass sealing, Station Register No. XIX (Malkhana) logging, chain of custody, PFSA laboratory dispatch, court exhibit presentation, and lawful disposal under Section 516-A/517 CrPC [Jurisdiction: Punjab, Pakistan].",
    purposeUr: "مالِ مقدمہ کی برآمدگی، شناخت، پیکنگ، براس مہر بندی، مالخانہ رجسٹر 19 میں اندراج، چین آف کسٹڈی، پی ایف ایس اے لیبارٹری ارسالی، عدالتی نمائش اور دفعات 516-A/517 کے تحت قانونی تصفیے کا تفصیلی احاطہ۔",
    purposeRomanUr: "Case property, malkhana register 19, chain of custody aur forensic dispatch ka complete practical guide.",
    whenUsed: "Whenever physical items, weapons, narcotics, vehicles, cash, digital hardware, or biological samples are seized or recovered during investigation and deposited in station Malkhana.",
    whenUsedUr: "جب بھی تفتیش کے دوران کوئی سلاح، منشیات، نقدی، گاڑی، ڈیجیٹل آلہ یا جسمانی شواہد برآمد یا ضبط کر کے مالخانہ تھانہ میں جمع کروانے ہوں یا عدالت/لیب بھیجنے ہوں۔",
    whoPrepares: "Investigating Officer (IO), Head Constable Moharrar (Malkhana Custodian), & Station House Officer (SHO).",
    whoPreparesUr: "تفتیشی افسر، محرر مالخانہ (ہیڈ کانسٹیبل) اور سب انسپکٹر/ایس ایچ او۔",
    responsibleRole: "Moharrar Malkhana (PPR 22.70) & IO",
    responsibleRoleUr: "محرر مالخانہ (پنجاب پولیس رولز PPR 22.70) اور تفتیشی افسر",
    relevantLaw: "Sections 51, 103, 165, 516-A, 517 Cr.P.C., Article 40 Qanun-e-Shahadat Order 1984, Punjab Police Rules 1934 (PPR 22.70 Register No. 19) [Jurisdiction: Punjab, Pakistan] & PECA 2016.",
    relevantLawUr: "ضابطہ فوجداری دفعات 51، 103، 165، 516-A، 517، آرٹیکل 40 قانونِ شہادت ۱۹۸۴، پنجاب پولیس رولز ۱۹۳۴ (PPR 22.70 - رجسٹر 19) اور پیکا ۲۰۱۶۔",
    relevantStatuteIds: ["crpc-sec-103", "crpc-sec-165", "qso-art-40", "ppr-reg-19"],
    requiredDocuments: [
      "Fard Baramadgi / Maqboozgi (Recovery Memo)",
      "Station Register No. 19 (Malkhana Register)",
      "Road Certificate (Dak / Chalan)",
      "PFSA Forwarding Docket / Requisition",
      "Roznamcha Daily Diary Entry",
      "Court Superdari / Disposal Order u/s 516-A / 517 CrPC"
    ],
    requiredDocumentsUr: [
      "فردِ برآمدگی / مقبوضگی",
      "رجسٹر نمبر 19 (مالخانہ رجسٹر)",
      "روڈ سرٹیفکیٹ (ڈاک/چالان)",
      "پی ایف ایس اے فارورڈنگ ڈاکیٹ",
      "روزنامچہ اندراج",
      "عدالتی سپرداری / تصفیہ حکم (دفعہ 516-A / 517)"
    ],

    lawVsPractice: {
      law: "Statutory Law & Police Rules require all seized evidence to be immediately sealed with a unique brass seal on site, logged in Station Register No. XIX (Malkhana) with full description, and transferred under an unbroken Chain of Custody via Road Certificate to Forensic Lab or Court.",
      lawUr: "قانون اور پولیس رولز کا تقاضا ہے کہ تمام ضبط شدہ مال کو موقع پر الگ براس سیل سے سربمہر کیا جائے، مالخانہ رجسٹر 19 میں فوری مکمل تفصیل سے درج کیا جائے، اور روڈ سرٹیفکیٹ پر غیر منقطع چین آف کسٹڈی کے ساتھ لیب یا عدالت بھیجا جائے۔",
      practice: "In field practice, delays in Malkhana entry, vague descriptions (e.g. 'one pistol' without serial number), failure to maintain daily Road Certificate logs, or unsealed storage in IO lockers create serious vulnerabilities during court cross-examination.",
      practiceUr: "عملی طور پر مالخانہ کے اندراج میں تاخیر، غیر واضح تحریر (مثلاً سیریل نمبر کے بغیر 'ایک پسٹل')، روڈ سرٹیفکیٹ کا نامکمل ریکارڈ یا تفتیشی کے لاکر میں غیر محفوظ مال رکھنا عدالت میں دفاع کا مضبوط حتمی حارب بن جاتا ہے۔",
      checklist: [
        "Inspect seal impression on site & compare with Fard Baramadgi",
        "Verify FIR No., Date, Offence, & IO details on parcel tag",
        "Record exact weight, serial numbers, and physical condition in Register 19 [Jurisdiction: Punjab, Pakistan]",
        "Issue Road Certificate with carrier Constable signature before lab dispatch",
        "Obtain PFSA receiving acknowledgment docket with date & seal check",
        "Produce parcel intact before Magistrate / Trial Court for Exhibit marking",
        "Execute Court Superdari / Disposal Order u/s 516-A / 517 CrPC with written receipt"
      ],
      checklistUr: [
        "موقع پر براس سیل کے نشان کا معائنہ اور فردِ برآمدگی سے موازنہ کریں",
        "پارسل ٹیگ پر مقدمہ نمبر، تاریخ، دفعہ اور تفتیشی افسر کے دستخط کی تصدیق کریں",
        "رجسٹر 19 میں مال کے صریح وزن، سیریل نمبرز اور طبعی حالت کا اندراج کریں",
        "لیبارٹری ارسالی سے قبل کانسٹیبل کیرئیر کا روڈ سرٹیفکیٹ جاری کریں",
        "پی ایف ایس اے لیب سے وصولی رسید ڈاکیٹ بمع تاریخ اور مہر کیفیت حاصل کریں",
        "عدالتِ سماعت میں پارسل کو سالم حالت میں برائے نمائش P-Ex. پیش کریں",
        "دفعہ 516-A / 517 کے تحت عدالتی سپرداری / تصفیہ حکم کی تعمیل تحریری رسید کے ساتھ کریں"
      ],
      example: "In State v. Akram (FIR No. 402/2025, PS Central), 500 grams of Cannabis resin was seized. IO sealed it at the spot with Brass Seal 'K-1', deposited it in Malkhana on the same day under Register 19 Entry No. 84, and sent representative samples to PFSA via Road Certificate No. 112/RC. Court marked it Exhibit P-1 and convicted accused based on unbroken chain of custody.",
      exampleUr: "مقدمہ بنام اکرم میں تفتیشی نے ۵۰۰ گرام چرس موقع پر مہر 'K-1' سے سربمہر کی، اسی روز مالخانہ میں رجسٹر 19 کی انٹری 84 کے تحت جمع کروایا اور روڈ سرٹیفکیٹ 112/RC کے ذریعے پی ایف ایس اے سیمپل بھیجے۔ عدالت نے چین آف کسٹڈی درست مان کر سزا سنائی۔"
    },

    submodulesData: [
      {
        code: "A",
        title: "A. Case Property — Basic Concept",
        titleUr: "الف۔ مالِ مقدمہ — بنیادی تصور",
        content: "Case Property (Maal-e-Muqadma) includes any physical article, weapon, currency, vehicle, document, or contraband seized or recovered during investigation under lawful authority (Sec 51, 103, 165, 550 CrPC). Seized property is taken into police custody, while recovered property is discovered pursuant to suspect disclosure u/Art 40 Qanun-e-Shahadat 1984. Property connects accused to crime scene or victim, but mere seizure does not automatically prove guilt—Court evaluates relevance, seal integrity, and chain of custody. Physical case property differs from documentary evidence as it requires physical preservation and forensic examination.",
        contentUr: "مالِ مقدمہ سے مراد وہ تمام طبعی اشیاء، اسلحہ، نقدی، گاڑیاں، دستاویزات یا منشیات ہیں جنہیں قانونی اختیار (دفعات 51، 103، 165، 550) کے تحت تفتیش کے دوران ضبط یا برآمد کیا جائے۔ ضبط شدہ مال پولیس تحویل میں لیا جاتا ہے جبکہ برآمد شدہ مال آرٹیکل 40 کے تحت ملزم کے انکشاف پر دستیاب ہوتا ہے۔ محض برآمدگی خود بخود جرم کا ثبوت نہیں بنتی؛ عدالت مہر کی سالمیت اور چین آف کسٹڈی کا جائزہ لیتی ہے۔",
        points: [
          "Case Property: Physical item linked to commission, result, or instrumentality of offence.",
          "Seized Property: Articles taken under statutory powers (Sec 51 personal search, Sec 550 suspicious property).",
          "Recovered Property: Items discovered upon accused disclosure u/Art 40 Qanun-e-Shahadat 1984.",
          "Evidentiary Distinction: Physical property requires parcel sealing & Malkhana log, unlike plain written statements."
        ],
        pointsUr: [
          "مالِ مقدمہ: وہ طبعی شے جو جرم کے ارتکاب، نتیجے یا آلے سے منسلک ہو۔",
          "ضبط شدہ مال: وہ اشیاء جو قانونی اختیارات (دفعہ 51 جامع تلاشی، دفعہ 550 مشکوک مال) کے تحت تحویل میں لی جائیں۔",
          "برآمد شدہ مال: وہ اشیاء جو ملزم کی نشاندہی پر آرٹیکل 40 کے تحت ملیں۔",
          "ثبوتی امتیاز: طبعی مال کے لیے پارسل سیلنگ اور مالخانہ لاگ لازمی ہے جو عام تحریری بیانات سے مختلف ہے۔"
        ]
      },
      {
        code: "B",
        title: "B. Malkhana — Basic Concept",
        titleUr: "ب۔ مالخانہ — بنیادی تصور",
        content: "Malkhana is the strongroom in a police station designated for the safe, fireproof, and tamper-evident storage of all case property. Under Punjab Police Rules PPR 22.70 [Jurisdiction: Punjab, Pakistan], Head Constable Moharrar is the official custodian of Malkhana Register No. XIX. The purpose of Malkhana is to maintain unbroken physical custody from the moment of receipt until court production, lab dispatch, or final disposal under judicial orders. Access is strictly controlled to prevent loss, substitution, or tampering.",
        contentUr: "مالخانہ تھانہ کا وہ محفوظ کمرہ ہے جو تمام مالِ مقدمہ کی بحفاظت، آگ اور چوری سے محفوظ اسٹوریج کے لیے مخصوص ہوتا ہے۔ پنجاب پولیس رولز PPR 22.70 کے تحت محرر (ہیڈ کانسٹیبل) مالخانہ رجسٹر 19 کا ذمہ دار نگراں ہے۔ مالخانہ کا مقصد وصولی سے لے کر عدالتی پیشی یا فارنزک ارسالی تک غیر منقطع کسٹڈی قائم رکھنا ہے۔",
        points: [
          "Official Custodian: Head Constable Moharrar Malkhana under PPR 22.70 [Jurisdiction: Punjab, Pakistan].",
          "Key Functions: Receipt, Registration, Identification, Secure Storage, Lab Dispatch, Court Production, Disposal.",
          "Security Rules: Double-lock mechanism, fire extinguisher, inventory tags, and restricted entry logbook."
        ],
        pointsUr: [
          "سرکاری نگراں: پنجاب پولیس رولز PPR 22.70 کے تحت محرر مالخانہ (ہیڈ کانسٹیبل)۔",
          "بنیادی افعال: وصولی، اندراج، شناخت، محفوظ اسٹوریج، لیب ارسالی، عدالتی پیشی، اور نفاذِ تصفیہ۔",
          "سیکیورٹی قواعد: ڈبل لاک سسٹم، آگ بجھانے کے آلات، انوینٹری ٹیگز اور غیر متعلقہ افراد کا داخلہ ممنوع۔"
        ]
      },
      {
        code: "C",
        title: "C. Receiving Case Property Workflow",
        titleUr: "ج۔ مالِ مقدمہ کی وصولی کا عملی طریقہ",
        content: "When IO brings case property to Police Station: (1) Moharrar inspects accompanying Fard Baramadgi & Roznamcha entry; (2) Verifies description, quantity, and brass seal impression; (3) Checks if parcel tag matches FIR details; (4) Assigns sequential Malkhana Register 19 entry number; (5) Enters date, time, FIR reference, depositor IO name, and description in Register 19; (6) Places parcel in designated shelf/safe; (7) Signs receipt acknowledgment for IO.",
        contentUr: "جب تفتیشی مالخانہ میں مال لاتا ہے: (۱) محرر فردِ برآمدگی اور روزنامچہ اندراج کی جانچ کرتا ہے؛ (۲) تفصیلات، مقدار اور براس سیل کی چھاپ کی تصدیق کرتا ہے؛ (۳) پارسل ٹیگ کا ایف آئی آر سے موازنہ کرتا ہے؛ (۴) رجسٹر 19 میں نیا سیریل نمبر دیتا ہے؛ (۵) تاریخ، وقت، ایف آئی آر نمبر، تفتیشی نام اور مال کا اندراج کرتا ہے؛ (۶) ڈبے یا سیف میں رکھتا ہے؛ (۷) تفتیشی کو وصولی رسید جاری کرتا ہے۔",
        points: [
          "Verification: Match parcel tag with Fard Baramadgi u/s 103 CrPC.",
          "Seal Check: Inspect brass seal impression for cracks or tampering before logging.",
          "Logging: Enter in Register XIX [Jurisdiction: Punjab, Pakistan] with exact timestamp & depositor details."
        ],
        pointsUr: [
          "تصدیق: فردِ برآمدگی زیر دفعہ 103 کے ساتھ پارسل ٹیگ کی مطابقت دیکھیں۔",
          "مہر جانچ: اندراج سے قبل براس سیل کی ٹوٹ پھوٹ یا چھیڑ چھاڑ کا معائنہ کریں۔",
          "اندراج: رجسٹر 19 میں وقت، تاریخ اور جمع کنندہ افسر کے تفصیلی کوائف درج کریں۔"
        ]
      },
      {
        code: "D",
        title: "D. Property Identification & Description",
        titleUr: "د۔ مالِ مقدمہ کی شناخت و تفصیلی خاکہ",
        content: "Vague property descriptions in police records create fatal loopholes during trial, allowing defense to allege item substitution or police fabrication. A legally sound description must specify: (1) Item Category & Type; (2) Make, Model, & Serial Number (for firearms/vehicles/electronics); (3) Color, Dimensions, & Weight (gram accuracy for narcotics/gold); (4) Distinguishing marks, scratches, or engravings; (5) Packaging & Brass Seal description. Generic labels like 'one iron pistol' or 'black bag' are defective without serial/make details.",
        contentUr: "پولیس ریکارڈ میں مال کا مبہم اندراج عدالت میں کیس کو شدید نقصان پہنچاتا ہے۔ قانونی طور پر درست اندراج میں: (۱) قسم و جنس؛ (۲) میک، ماڈل اور سیریل نمبر (اسلحہ/گاڑی/ڈیجیٹل)؛ (۳) رنگ، لمبائی/وزن (منشیات/سونا کے لیے گرام کی سطح پر)؛ (۴) مخصوص نشانات یا کندہ کاری؛ (۵) پیکنگ اور براس مہر کی تفصیل ہونی چاہیے۔ بغیر سیریل کے 'ایک پسٹل' درج کرنا نقص دہ ہے۔",
        points: [
          "Mandatory Details: Make, Serial No., Caliber, Exact Weight, Color, Distinguishing Marks.",
          "Narcotics Precision: Weigh total bulk and representative sample separately up to 0.1g accuracy.",
          "Digital Hardware: Record IMEI, MAC address, serial number, and power state upon seizure."
        ],
        pointsUr: [
          "لازمی کوائف: میک، سیریل نمبر، کیلیبر، دقیق وزن، رنگ اور شناختی نشانات۔",
          "منشیات کی درستی: کل مال اور نمائندہ نمونے کا گرام میں الگ الگ دقیق وزن کریں۔",
          "ڈیجیٹل آلات: آئی ایم ای آئی (IMEI)، میک ایڈریس، سیریل نمبر اور پاور حالت درج کریں۔"
        ]
      },
      {
        code: "E",
        title: "E. Packaging & Sealing Protocol",
        titleUr: "ہ۔ پیکنگ اور مہر بندی (Sealing)",
        content: "Proper packaging prevents contamination, leakage, and degradation. Sealing with a unique Station/IO Brass Seal ensures tamper-proof integrity. (1) Biological Evidence: Blood, semen, or saliva swabs must be air-dried and packed in breathable paper envelopes (never plastic to avoid fungal decay). (2) Firearms: Unloaded, safety engaged, packed in sturdy cardboard box with barrel wrapped. (3) Narcotics: Packed in double polythene, cloth parcel sewn, and sealed with 4 to 6 brass seal impressions. (4) Documents: Placed flat in moisture-proof plastic sleeve between hardboards. (5) Digital Hardware: Enclosed in Faraday shielding bag to prevent remote data wipe.",
        contentUr: "مناسب پیکنگ شواہد کی خرابی اور آمیزش کو روکتی ہے۔ براس سیل کی مہر بندی سے غیر مجاز رسائی ناممکن بنتی ہے۔ (۱) حیاتیاتی شواہد (خون، وائپ) کو خشک کر کے کاغذی لفافوں میں رکھیں (پلاسٹک میں فنگس لگتی ہے)؛ (۲) اسلحہ کو خالی کر کے گتے کے ڈبے میں رکھیں؛ (۳) منشیات کو ڈبل تھیلی اور کپڑے کے پارسل میں ۴ تا ۶ براس سیل مہریں لگائیں؛ (۴) دستاویزات کو سیدھا پلاسٹک سلیو میں رکھیں؛ (۵) ڈیجیٹل آلات کو فاراڈے شیلڈ بیگ میں رکھیں تا کہ ریموٹ ڈیٹا ڈیلیٹ نہ ہو۔",
        points: [
          "Biological Samples: Air-dry naturally, pack in paper containers (avoid plastic moisture trap).",
          "Narcotics Sealing: Sew cloth parcel, apply sealing wax, press IO Brass Seal on all seams.",
          "Digital Protection: Faraday bag isolation to block Wi-Fi/Cellular signals and remote wipe commands."
        ],
        pointsUr: [
          "حیاتیاتی نمونے: قدرتی ہوا میں خشک کریں، کاغذی لفافوں میں رکھیں (پلاسٹک نیمی پیدا کرتا ہے)۔",
          "منشیات سیلنگ: کپڑے کے پارسل کو سلائی کر کے چسپاں موم پر براس مہر ثبت کریں۔",
          "ڈیجیٹل تحفظ: فاراڈے بیگ میں رکھ کر تمام وائی فائی اور نیٹ ورک سگنلز بلاک کریں۔"
        ]
      },
      {
        code: "F",
        title: "F. Property Register / Record (Register XIX)",
        titleUr: "و۔ مالخانہ رجسٹر 19 اور آفیشل ریکارڈ",
        content: "Under Punjab Police Rules PPR 22.70 [Jurisdiction: Punjab, Pakistan], Station Register No. XIX (Malkhana Register) is the official ledger maintained by Head Constable Moharrar. The register contains multi-column entries: Column 1: Entry Serial No.; Column 2: FIR No., Date, Offence & IO; Column 3: Depositor Name & Date; Column 4: Detailed Property Description & Seal; Column 5: Location in Malkhana; Column 6: Temporary Movement / Road Certificate details for Lab or Court; Column 7: Final Court Order / Superdari / Disposal; Column 8: Signatures of Moharrar & SHO. Every movement out of or into Malkhana must be recorded in real-time.",
        contentUr: "پنجاب پولیس رولز PPR 22.70 کے تحت تھانہ رجسٹر نمبر ۱۹ (مالخانہ رجسٹر) محرر تھانہ کی زیرِ تحویل اہم سرکاری رجسٹر ہے۔ اس میں خانے درج ہیں: خانہ ۱: انٹری نمبر؛ خانہ ۲: ایف آئی آر، تاریخ، دفعہ و تفتیشی؛ خانہ ۳: جمع کنندہ نام؛ خانہ ۴: مال کی تفصیل و مہر؛ خانہ ۵: مالخانہ میں جگہ؛ خانہ ۶: عارضی روانگی/روڈ سرٹیفکیٹ برائے لیب یا عدالت؛ خانہ ۷: حتمی عدالتی حکم/سپرداری/تلفی؛ خانہ ۸: دستخط محرر و ایس ایچ او۔",
        points: [
          "PPR 22.70 Compliance: Register XIX is mandatory in every police station [Jurisdiction: Punjab, Pakistan].",
          "Columnar Entries: Tracks deposition date, FIR reference, exact description, transit logs, and disposal orders.",
          "Real-time Logging: Retrospective or back-dated entries in Register 19 are strictly illegal."
        ],
        pointsUr: [
          "پنجاب پولیس رولز 22.70: ہر تھانے میں رجسٹر 19 کا اندراج قانونی ضرورت ہے [Jurisdiction: Punjab, Pakistan]۔",
          "خانہ وار تفصیل: جمع کروانے کی تاریخ، ایف آئی آر ریفرنس، دقیق وصف، ارسالی لاگ اور تصفیہ احکامات۔",
          "فوری اندراج: رجسٹر 19 میں پچھلی تاریخوں کا یا بعد میں اندراج غیر قانونی ہے۔"
        ]
      },
      {
        code: "G",
        title: "G. Safe Custody & Preservation",
        titleUr: "ز۔ محفوظ تحویل اور ماحولیاتی بچاؤ",
        content: "Case property in Malkhana must be shielded against environmental damage, pest infestation, theft, and accidental loss. Weapons are oiled and locked in iron kots; currency/gold is kept in a steel safe with dual keys; narcotics are placed in ventilated locked cupboards; biological samples (blood/DNA swabs) are preserved in a temperature-monitored refrigerator (2-8°C); digital hardware is stored in dry anti-static cabinets. Regular monthly inspection by SHO is mandatory under Police Rules.",
        contentUr: "مالخانہ میں رکھا مالِ مقدمہ زنگ، نیمی، کیڑوں، چوری اور نقصان سے محفوظ رکھا جاتا ہے۔ اسلحہ کو کوت میں، نقدی/سونا کو اسٹیل سیف میں، منشیات کو ہوادار الماری میں، اور حیاتیاتی سیمپل (ڈی این اے) کو ۲ تا ۸ ڈگری کے ریفریجریٹر میں رکھا جاتا ہے۔ ایس ایچ او کا ماہانہ معائنہ لازمی ہے۔",
        points: [
          "Firearms & Ammunition: Stored in locked Iron Arms Kot, action open, action oiled.",
          "Biological Exhibits: Cold chain storage in dedicated laboratory refrigerator.",
          "Currency & Valuables: Dual-control safe lock (Moharrar & SHO key holding)."
        ],
        pointsUr: [
          "اسلحہ و کارتوس: لوہے کے کوت میں مقفل، نیمی سے محفوظ اور تیل شدہ۔",
          "حیاتیاتی اشیاء: مخصوص ریفریجریٹر میں درجہ حرارت لاگ کے ساتھ محفوظ۔",
          "نقدی و قیمتی مال: ڈبل کنٹرول سیف (محرر اور ایس ایچ او کی مشترکہ کی چابی)۔"
        ]
      },
      {
        code: "H",
        title: "H. Movement / Temporary Removal Protocol",
        titleUr: "ح۔ عارضی برآمدگی اور موومنٹ لاگ",
        content: "Case property cannot be removed from Malkhana except under written authorization for (1) Forensic Laboratory examination, (2) Production before Trial Court, or (3) Identification Parade. Whenever an item is removed: (a) Moharrar inspects parcel seal integrity; (b) Issues a formal Road Certificate (Dak / Chalan) naming the carrier Constable; (c) Notes date, time, purpose, and destination in Column 6 of Register 19 and Roznamcha; (d) Upon return, inspects seals, logs time of return, and updates Register 19.",
        contentUr: "مالخانہ سے مال تحریری اجازت کے بغیر نہیں نکالا جا سکتا سوائے: (۱) فارنزک لیب معائنہ؛ (۲) عدالتی پیشی؛ یا (۳) شناختی پریڈ۔ جب بھی مال نکالا جائے: محرر مہر معائنہ کرتا ہے، کیرئیر کانسٹیبل کا روڈ سرٹیفکیٹ جاری کرتا ہے، رجسٹر 19 کے خانہ 6 اور روزنامچہ میں انٹری کرتا ہے، اور واپسی پر مہر چیک کر کے دوبارہ جمع کرتا ہے۔",
        points: [
          "Road Certificate (Dak Chalan): Mandatory written transit document identifying carrier constable.",
          "Transit Log: Register XIX Column 6 & Roznamcha entry must capture departure and return timestamps.",
          "Seal Integrity Check: Inspect seal before handover and upon re-deposition into Malkhana."
        ],
        pointsUr: [
          "روڈ سرٹیفکیٹ: کانسٹیبل کیرئیر کے نام کے ساتھ لازمی تحریری ترسیلی سند۔",
          "ٹرانزٹ لاگ: رجسٹر 19 کے خانہ 6 اور روزنامچہ میں روانگی و واپسی کا وقت درج کرنا۔",
          "مہر معائنہ: سپردگی سے قبل اور واپسی پر دوبارہ جمع کرتے وقت مہر کا معائنہ۔"
        ]
      },
      {
        code: "I",
        title: "I. Dispatch to Forensic Laboratory (PFSA)",
        titleUr: "ط۔ فارنزک لیبارٹری (PFSA) کو مال ارسالی",
        content: "In Punjab, crime samples are sent to Punjab Forensic Science Agency (PFSA), Lahore [Jurisdiction: Punjab, Pakistan]. Dispatch procedure: (1) IO drafts Forwarding Docket / Requisition specifying required tests; (2) Obtains Judicial Magistrate endorsement where required (e.g. DNA/Narcotics/Firearm comparison); (3) Moharrar issues Road Certificate to assigned Constable; (4) Constable delivers sealed parcel to PFSA Receiving Unit within prescribed timelines; (5) Obtains PFSA Receiving Acknowledgment Docket with barcoded lab reference; (6) Delivers PFSA receipt docket back to Moharrar for record preservation.",
        contentUr: "پنجاب میں فارنزک نمونے پنجاب فارنزک سائنس ایجنسی (PFSA) لاہور بھیجے جاتے ہیں [Jurisdiction: Punjab, Pakistan]۔ طریقہ کار: (۱) تفتیشی مطلوبہ معائنہ جات کا فارورڈنگ ڈاکیٹ تیار کرتا ہے؛ (۲) ضرورت کے تحت مجسٹریٹ کا حکم حاصل کرتا ہے؛ (۳) محرر کانسٹیبل کو روڈ سرٹیفکیٹ جاری کرتا ہے؛ (۴) کانسٹیبل طے شدہ وقت میں پارسل پی ایف ایس اے جمع کرواتا ہے؛ (۵) بارکوڈ والی پی ایف ایس اے وصولی رسید حاصل کرتا ہے؛ (۶) رسید ڈاکیٹ محرر کو مالخانہ میں جمع کرواتا ہے۔",
        points: [
          "Forwarding Docket: Official requisition stating questions for Forensic Experts (Firearms, PFSA, Narcotics).",
          "Road Certificate Transit: Constable carries sealed parcel directly without unauthorized stoppage.",
          "PFSA Receipt Docket: Official barcoded lab acknowledgment proves continuous chain of custody."
        ],
        pointsUr: [
          "فارورڈنگ ڈاکیٹ: فارنزک ماہرین سے مطلوبہ سوالات پر مشتمل باضابطہ درخواست۔",
          "روڈ سرٹیفکیٹ ٹرانزٹ: کانسٹیبل بغیر کسی غیر مجاز وقفے کے پارسل سیدھا لیب پہنچاتا ہے۔",
          "پی ایف ایس اے رسید: بارکوڈ والی لیب رسید چین آف کسٹڈی کا ناقابلِ تردید ثبوت ہے۔"
        ]
      },
      {
        code: "J",
        title: "J. Production of Case Property Before Court",
        titleUr: "ی۔ عدالت میں مالِ مقدمہ کی پیشی و نمائش",
        content: "During trial, prosecution produces case property before Trial Court for formal identification and exhibit marking (Ex. P-1, Ex. P-2). Workflow: (1) Court issues summons/notice for case property production; (2) Naib Court / IO retrieves parcel from Moharrar Malkhana under Road Certificate; (3) Produced in courtroom in sealed state; (4) Presiding Judge / Magistrate inspects brass seals in presence of defense counsel; (5) Parcel is opened in court, witness identifies article, and Court marks Exhibit; (6) Unless retained in Judicial Nazir custody, Court orders parcel re-sealed and returned to Police Malkhana under judicial endorsement.",
        contentUr: "ٹرائل کے دوران استغاثہ مالِ مقدمہ کو عدالتِ سماعت میں باقاعدہ شناخت اور نمائش (Ex. P-1) کے لیے پیش کرتا ہے۔ طریقہ کار: (۱) عدالت مال طلب کرتی ہے؛ (۲) نائب کورٹ/تفتیشی روڈ سرٹیفکیٹ پر مالخانہ سے پارسل لیتا ہے؛ (۳) عدالت میں سربمہر پیش کیا جاتا ہے؛ (۴) فاضل جج و وکیل صفائی کے سامنے مہریں معائنہ ہوتی ہیں؛ (۵) عدالت میں پارسل کھلتا ہے، گواہ شناخت کرتا ہے اور نمائش P-1 درج ہوتی ہے؛ (۶) عدالتی حکم پر پارسل دوبارہ سیل کر کے مالخانہ واپس بھیجا جاتا ہے۔",
        points: [
          "Court Notice: Property produced upon formal judicial direction / hearing date.",
          "Judicial Inspection: Presiding Judge verifies seal integrity on courtroom record prior to opening.",
          "Exhibit Marking: Article marked Exhibit P-1 to P-N and recorded in witness examination deposition."
        ],
        pointsUr: [
          "عدالتی نوٹس: تاریخِ پیشی پر باضابطہ عدالتی حکم کے تحت مال عدالت لایا جاتا ہے۔",
          "عدالتی معائنہ: فاضل جج کھولنے سے قبل عدالتی کارروائی میں مہر کی سالمیت درج کرتا ہے۔",
          "نمائش اندراج: شے پر Ex. P-1 سے P-N کا مارک لگایا جاتا ہے اور گواہ کے بیان میں رقم ہوتا ہے۔"
        ]
      },
      {
        code: "K",
        title: "K. Return / Disposal According to Lawful Order",
        titleUr: "ک۔ سپرداری اور قانونی حکم کے تحت مال کی تلفی/واپسی",
        content: "Police have ZERO legal authority to dispose of, destroy, or return case property on their own whim. All releases or destruction must strictly follow Court orders under Cr.P.C. (1) Superdari u/s 516-A CrPC: Interim release of property (vehicles, cash, mobile phones) to lawful owner during trial subject to Superdari Bond and undertaking to produce whenever ordered. (2) Final Disposal u/s 517 CrPC: At trial conclusion, Court orders property returned to owner, confiscated to State treasury, or destroyed (narcotics/liquor/counterfeit items) by a designated Narcotics Disposal Committee / Magistrate supervision.",
        contentUr: "پولیس کو اپنی مرضی سے مالِ مقدمہ تلف کرنے، بیچنے یا واپس کرنے کا کوئی قانونی اختیار حاصل نہیں ہے۔ تمام کارروائی عدالتی حکم کے تحت ہوتی ہے: (۱) سپرداری زیر دفعہ 516-A: دورانِ ٹرائل مالک کو عارضی سپرداری مچلکوں اور عدالتی طلبی کے اقرار نامے پر کی جاتی ہے؛ (۲) حتمی تصفیہ زیر دفعہ 517: مقدمہ ختم ہونے پر عدالت مال کی مالک کو واپسی، بحق سرکار ضبطی، یا منشیات/شراب کی تلفی کمیٹی کی نگرانی میں تلفی کا حکم دیتی ہے۔",
        points: [
          "Section 516-A CrPC Superdari: Interim custody release to rightful owner against security bond.",
          "Section 517 CrPC Final Disposal: Court judgment directs confiscation, return, or public destruction.",
          "Execution Receipt: Written handover memo with owner CNIC and photo filed in court & Malkhana."
        ],
        pointsUr: [
          "دفعہ 516-A سپرداری: دورانِ سماعت ضمانتی مچلکوں کے عوض مالک کو عارضی کسٹڈی دینا۔",
          "دفعہ 517 حتمی تصفیہ: عدالتی فیصلے میں مال ضبط کرنے، واپس کرنے یا تلف کرنے کا حکم۔",
          "تعمیلی رسید: مالک کے شناختی کارڈ اور تصویر کے ساتھ تحریری تسلیم نامہ عدالت و مالخانہ میں جمع ہوتا ہے۔"
        ]
      },
      {
        code: "L",
        title: "L. Chain of Custody (زنجیرِ تحویل)",
        titleUr: "ل۔ چین آف کسٹڈی (زنجیرِ تحویل)",
        content: "Chain of Custody is the unbroken chronological documentation demonstrating who recovered, held, transferred, analyzed, and produced the evidence at every single second from crime scene seizure to final court verdict. To prove chain of custody prosecution must produce: (1) Seizure Memo (Fard Baramadgi) signed by IO & 2 independent witnesses; (2) Roznamcha entry upon arrival at PS; (3) Register 19 entry by Moharrar Malkhana; (4) Road Certificate issued to carrier Constable; (5) Lab receiving acknowledgment docket; (6) Expert testimony / report; (7) Court production log. A single unexplained gap or unaccounted custody break invalidates forensic reports and grants benefit of doubt to accused.",
        contentUr: "چین آف کسٹڈی سے مراد وہ غیر منقطع تحریری ریکارڈ ہے جو یہ ثابت کرتا ہے کہ موقعِ واردات سے لے کر عدالتی فیصلے تک ہر لمحہ مال کس کے پاس رہا، کس نے منتقل کیا اور مہر کی حالت کیا تھی۔ استغاثہ کو ثابت کرنے کے لیے: فردِ برآمدگی، روزنامچہ انٹری، مالخانہ رجسٹر 19 انٹری، روڈ سرٹیفکیٹ، لیب رسید ڈاکیٹ، فارنزک رپورٹ اور عدالتی پیشی لاگ پیش کرنا ہوتا ہے۔ کوئی ایک غیر واضح وقفہ فارنزک رپورٹ کو مسترد کروا دیتا ہے۔",
        points: [
          "Core Legal Test: Can prosecution account for continuous safe custody of evidence without gap?",
          "Key Linkages: Fard Baramadgi → Roznamcha → Register XIX → Road Certificate → PFSA Docket → Court Ex.",
          "Fatal Consequence: Unexplained custody gap breaks evidentiary chain, forcing acquittal."
        ],
        pointsUr: [
          "بنیادی قانونی معائنہ: کیا استغاثہ بغیر کسی وقفے کے شواہد کی مسلسل محفوظ تحویل ثابت کر سکتا ہے؟",
          "بنیادی کڑیاں: فردِ برآمدگی ← روزنامچہ ← رجسٹر 19 ← روڈ سرٹیفکیٹ ← پی ایف ایس اے رسید ← عدالتی نمائش۔",
          "تباہ کن نتیجہ: غیر واضح تحویلی وقفہ چین آف کسٹڈی توڑ دیتا ہے جس سے ملزم بری ہو جاتا ہے۔"
        ]
      },
      {
        code: "M",
        title: "M. Property Verification & Audit",
        titleUr: "م۔ مالخانہ کی پڑتال اور سالانہ آڈٹ",
        content: "To prevent embezzlement, substitution, or illegal loss of case property, periodic inspection is mandatory under Police Rules. (1) Monthly Inspection by SHO: SHO verifies physical items against Register 19 entries. (2) Quarterly Audit by DSP / SDPO: Supervisory officer checks high-value items (gold, currency, arms, narcotics). (3) Annual Judicial Inspection: District & Sessions Judge or Gazetted Judicial Magistrate inspects Police Station Malkhana books during annual station inspection.",
        contentUr: "مالخانہ میں خرد برد، تبدیلی یا مال کے ضیاع کو روکنے کے لیے پولیس رولز کے تحت وقتاً فوقتاً پڑتال لازمی ہے۔ (۱) ایس ایچ او کا ماہانہ معائنہ: رجسٹر 19 کی تمام انٹریز کا فزیکل مال سے موازنہ؛ (۲) ڈی ایس پی / ایس ڈی پی او کا سہ ماہی آڈٹ: اعلیٰ مالیت اشیاء (سونا، نقدی، منشیات) کی جانچ؛ (۳) سالانہ عدالتی معائنہ: ڈسٹرکٹ اینڈ سیشن جج یا جوڈیشل مجسٹریٹ کا سالانہ تفصیلی معائنہ۔",
        points: [
          "Monthly SHO Verification: Physical audit of all pending items in Malkhana.",
          "Quarterly Supervisory Audit: DSP inspects arms, narcotics, cash safes, and high-value items.",
          "Judicial Oversight: Sessions Judge / Magistrate annual inspection endorsement in Register XIX."
        ],
        pointsUr: [
          "ایس ایچ او کا ماہانہ معائنہ: مالخانہ میں موجود تمام التوا شدہ اشیاء کی طبعی گنتی۔",
          "ڈی ایس پی کا سہ ماہی آڈٹ: اسلحہ، منشیات، نقدی سیف اور قیمتی مال کی خصوصی پڑتال۔",
          "عدالتی معائنہ: سیشن جج / مجسٹریٹ کا سالانہ معائنہ اور رجسٹر 19 پر دستخط۔"
        ]
      },
      {
        code: "N",
        title: "N. Missing, Damaged or Broken Seal Issues",
        titleUr: "ن۔ مال کے گم ہونے، ٹوٹنے یا مہر خراب ہونے کا قانون",
        content: "If case property is missing, damaged, or seal is found broken: (1) Immediate Documentation: Moharrar / IO must immediately record a Roznamcha discrepancy report detailing exact condition; (2) Supervisory Notification: Report sent to SP Investigation & DSP immediately; (3) Departmental & Criminal Inquiry: Internal inquiry initiated under Police Rules to fix responsibility; (4) Court Notification: Formal application submitted to Trial Court disclosing discrepancy without concealment; (5) Judicial Assessment: Court evaluates whether broken seal or delay caused tampering/substitution or was benign transit damage. Concealing a broken seal constitutes criminal misconduct.",
        contentUr: "اگر مالخانہ میں مال گم، خراب یا مہر ٹوٹی ہوئی ملے: (۱) فوری تحریر: محرر/تفتیشی روزنامچہ میں فوری صریح کیفیت درج کرے گا؛ (۲) اعلیٰ حکام کو اطلاع: ایس پی انویسٹی گیشن اور ڈی ایس پی کو رپورٹ؛ (۳) محکمہ جاتی و فوجداری انکوائری: ذمہ داری کے تعین کے لیے انکوائری؛ (۴) عدالتی اطلاع: عدالتِ سماعت کو سچائی کے ساتھ تحریری طور پر آگاہ کرنا؛ (۵) عدالتی معائنہ: عدالت جائزہ لیتی ہے کہ کیا مہر ٹوٹنے سے مال تبدیل ہوا ہے یا نہیں؟ مہر چھپانا سنگین جرم ہے۔",
        points: [
          "No Concealment Principle: Never attempt to re-seal or alter a damaged parcel illegally.",
          "Roznamcha Logging: Record timestamped discrepancy report immediately upon noticing damaged seal.",
          "Evidentiary Impact: Court determines whether broken seal introduces reasonable doubt into prosecution case."
        ],
        pointsUr: [
          "عدم اخفا کا اصول: کبھی بھی خراب پارسل کو غیر قانونی طور پر دوبارہ سیل کرنے کی کوشش نہ کریں۔",
          "روزنامچہ اندراج: مہر کی خرابی کا علم ہوتے ہی فوراً روزنامچہ میں سچی رپورٹ درج کریں۔",
          "ثبوتی اثر: عدالت طے کرتی ہے کہ آیا مہر ٹوٹنے سے کیس میں معقول شک پیدا ہوا ہے یا نہیں۔"
        ]
      },
      {
        code: "O",
        title: "O. Common Fatal Mistakes & Legal Consequences",
        titleUr: "س۔ عام تباہ کن غلطیاں اور قانونی اثرات",
        content: "Police investigation errors regarding case property frequently destroy prosecution trials in Pakistani courts. Key fatal flaws: (1) Property deposited without Register 19 entry or Fard Baramadgi; (2) Vague description like 'one silver pistol' omitting serial number; (3) Missing brass seal details on parcel tag; (4) Unexplained 30-60 day delay in sending parcels to PFSA lab; (5) Missing Road Certificate or carrier Constable testimony; (6) Keeping property in IO private locker instead of station Malkhana; (7) Unauthorized disposal or handover without court order u/s 516-A/517 CrPC; (8) Mixing exhibits from different cases in the same storage parcel.",
        contentUr: "پاکستان کی عدالتوں میں مالِ مقدمہ کے بارے میں پولیس کی غلطیاں ٹرائل کو تباہ کر دیتی ہیں: (۱) رجسٹر 19 کے اندراج یا فردِ برآمدگی کے بغیر مال رکھنا؛ (۲) سیریل نمبر کے بغیر 'ایک سلور پسٹل' کی مبہم تحریر؛ (۳) پارسل ٹیگ پر مہر کی عدم موجودگی؛ (۴) فارنزک لیب بھیجنے میں ۳۰ تا ۶۰ دن کی غیر واضح تاخیر؛ (۵) روڈ سرٹیفکیٹ یا کیرئیر کانسٹیبل کے بیان کی عدم موجودگی؛ (۶) مالخانہ کی بجائے تفتیشی کے ذاتی لاکر میں مال رکھنا؛ (۷) عدالتی حکم کے بغیر مال کی غیر قانونی واپسی؛ (۸) مختلف مقدمات کا مال ایک جگہ ملانا۔",
        points: [
          "Fatal Flaw 1: Unexplained delay in lab dispatch breaks chain of custody.",
          "Fatal Flaw 2: Omitting weapon/device serial numbers allows claim of police planting.",
          "Fatal Flaw 3: Unauthorized property disposal without Court order u/s 517 CrPC constitutes offence."
        ],
        pointsUr: [
          "سنگین غلطی ۱: لیبارٹری ارسالی میں غیر واضح تاخیر چین آف کسٹڈی توڑ دیتی ہے۔",
          "سنگین غلطی ۲: سیریل نمبر کا اندراج نہ کرنا پولیس کی طرف سے مال ڈالنے کے الزام کو تقویت دیتا ہے۔",
          "سنگین غلطی ۳: عدالتی حکم زیر دفعہ 517 کے بغیر مال کا تصفیہ کرنا خود جرم ہے۔"
        ]
      },
      {
        code: "P",
        title: "P. Master Case Property Checklist",
        titleUr: "ع۔ مالِ مقدمہ ماسٹر چیک لسٹ",
        content: "Practical Operational Checklist — Verify specific applicable law/rules before court filing: (1) FIR Number, Date, Section & Station verified; (2) Fard Baramadgi prepared u/s 103 CrPC with 2 independent witness signatures; (3) Property description contains make, model, serial number, color, dimensions, exact weight; (4) Packaging appropriate (paper for bio-swabs, cloth/polythene for narcotics, Faraday for digital); (5) Parcel sealed with unique IO/Station Brass Seal; (6) Brass seal impression preserved on Fard Baramadgi sheet; (7) Deposited immediately in Station Malkhana under Register XIX Entry [Jurisdiction: Punjab, Pakistan]; (8) Roznamcha entry logged for deposit; (9) Forwarding Docket drafted for PFSA / Forensic Lab; (10) Road Certificate issued to carrier Constable; (11) PFSA Receiving Acknowledgment Docket obtained & attached to case file; (12) Court Summons received for property production; (13) Produced in intact sealed state before Magistrate/Trial Court; (14) Exhibit marking (Ex. P-1) recorded in witness deposition; (15) Superdari Order u/s 516-A executed with written receipt & CNIC copy; (16) Final Disposal Order u/s 517 executed & logged in Register 19 Column 7; (17) Station Register XIX closed and signed by SHO.",
        contentUr: "عملی چیک لسٹ (عدالتی چالان سے قبل تصدیق کریں): (۱) ایف آئی آر نمبر، تاریخ، دفعہ؛ (۲) دفعہ 103 کے تحت ۲ گواہوں کے ساتھ فردِ برآمدگی؛ (۳) میک، ماڈل، سیریل نمبر اور درویشانہ وزن؛ (۴) مناسب پیکنگ (حیاتیاتی کے لیے کاغذی، منشیات کے لیے کپڑا، ڈیجیٹل کے لیے فاراڈے)؛ (۵) براس سیل کی مہر بندی؛ (۶) فرد پر مہر کا نمونہ ثبت کرنا؛ (۷) مالخانہ رجسٹر 19 میں فوری اندراج [Jurisdiction: Punjab, Pakistan]؛ (۸) روزنامچہ اندراج؛ (۹) پی ایف ایس اے فارورڈنگ ڈاکیٹ؛ (۱۰) روڈ سرٹیفکیٹ جلب کانسٹیبل؛ (۱۱) پی ایف ایس اے بارکوڈ رسید نذرِ فائل؛ (۱۲) عدالتی طلبی؛ (۱۳) عدالت میں سالم مہر کے ساتھ پیشی؛ (۱۴) گواہ کی شہادت میں نمائش Ex. P-1 اندراج؛ (۱۵) دفعہ 516-A سپرداری تعمیل؛ (۱۶) دفعہ 517 حتمی تصفیہ اندراج؛ (۱۷) رجسٹر 19 کے خانہ 7 کی تکمیل اور ایس ایچ او دستخط۔",
        points: [
          "Seizure to Malkhana: Check Fard Baramadgi, Brass Seal, & Register XIX Entry [Jurisdiction: Punjab, Pakistan].",
          "Malkhana to Lab: Verify Forwarding Docket, Road Certificate, & PFSA Receiving Receipt.",
          "Court to Disposal: Track Exhibit Marking, Superdari Bond u/s 516-A, & Disposal Memo u/s 517 CrPC."
        ],
        pointsUr: [
          "برآمدگی تا مالخانہ: فردِ برآمدگی، براس سیل اور رجسٹر 19 کے اندراج کی پڑتال کریں۔",
          "مالخانہ تا لیب: فارورڈنگ ڈاکیٹ، روڈ سرٹیفکیٹ اور پی ایف ایس اے بارکوڈ رسید چیک کریں۔",
          "عدالت تا تصفیہ: عدالتی نمائش P-1، سپرداری مچلکہ 516-A اور حتمی تصفیہ 517 لاگ چیک کریں۔"
        ]
      }
    ],

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Seizure & On-Site Brass Sealing",
        titleUr: "موقع پر برآمدگی اور براس سیل کی مہر بندی",
        detail: "IO seizes property u/s 103/165 CrPC, drafts Fard Baramadgi with 2 local witnesses, places item in appropriate container, and seals parcel using unique Station/IO Brass Seal. Sample brass seal impression is pressed on Fard Baramadgi.",
        detailUr: "تفتیشی دفعہ 103/165 کے تحت ۲ مقامی گواہوں کی موجودگی میں فرد برآمدگی لکھتا ہے، مال کو ڈبے میں رکھ کر براس مہر سے سربمہر کرتا ہے اور فرد پر مہر کا نمونہ لگاتا ہے۔"
      },
      {
        stepNumber: 2,
        title: "Roznamcha Logging Upon Arrival at PS",
        titleUr: "تھانہ واپسی پر روزنامچہ رپورٹ اندراج",
        detail: "Upon returning to Police Station, IO records a detailed Roznamcha entry noting arrival time, case reference, details of seized items, brass seal mark, and intent to deposit in Malkhana.",
        detailUr: "تھانہ واپسی پر تفتیشی روزنامچہ میں واپسی کا وقت، مقدمہ نمبر، برآمد شدہ مال، مہر کی نشان دہی اور مالخانہ جمع کروانے کا باضابطہ اندراج کرتا ہے۔"
      },
      {
        stepNumber: 3,
        title: "Deposit in Station Malkhana & Register XIX Logging",
        titleUr: "مالخانہ تھانہ میں جمع آوری اور رجسٹر 19 اندراج",
        detail: "Head Constable Moharrar inspects parcel, verifies brass seal against Fard Baramadgi, assigns sequential entry number in Station Register XIX [Jurisdiction: Punjab, Pakistan], logs description, and issues depositor receipt to IO.",
        detailUr: "محرر مالخانہ پارسل کا معائنہ کر کے رجسٹر 19 [Jurisdiction: Punjab, Pakistan] میں نیا انٹری نمبر الاٹ کرتا ہے اور تفتیشی کو وصولی رسید جاری کرتا ہے۔"
      },
      {
        stepNumber: 4,
        title: "Safe Environmental Storage & Custody Allocation",
        titleUr: "محفوظ کیبنٹ میں اسٹوریج اور ماحولیاتی نگہداشت",
        detail: "Item is placed in designated safe, kot, or refrigerated storage depending on property category (Arms in Kot, Valuables in Steel Safe, Bio-swabs in Refrigerator, Contraband in Locked Cupboard).",
        detailUr: "شے کو اس کی قسم کے مطابق سیف، کوت یا فریج میں رکھا جاتا ہے (اسلحہ کوت میں، نقدی سیف میں، حیاتیاتی نمونے فریج میں اور منشیات الماری میں)۔"
      },
      {
        stepNumber: 5,
        title: "Forensic Requisition & Magistrate Endorsement",
        titleUr: "فارنزک لیب درخواست اور مجسٹریٹ کا حکم",
        detail: "Where expert opinion is required (PFSA), IO drafts Forwarding Docket detailing required analysis questions and obtains Judicial Magistrate endorsement where statutorily mandated.",
        detailUr: "جب فارنزک رپورٹ درکار ہو، تفتیشی پی ایف ایس اے کے لیے ڈاکیٹ تیار کرتا ہے اور جہاں قانونی ضرورت ہو مجسٹریٹ کا حکم نامہ حاصل کرتا ہے۔"
      },
      {
        stepNumber: 6,
        title: "Issuance of Road Certificate & Lab Transit",
        titleUr: "روڈ سرٹیفکیٹ کا اجرا اور لیبارٹری ارسالی",
        detail: "Moharrar issues a formal Road Certificate (Dak/Chalan) to assigned carrier Constable. Transit details, departure timestamp, and destination are logged in Register XIX Column 6 and Roznamcha.",
        detailUr: "محرر کانسٹیبل کیرئیر کو روڈ سرٹیفکیٹ جاری کرتا ہے اور روانگی کا وقت رجسٹر 19 کے خانہ 6 اور روزنامچہ میں درج کرتا ہے۔"
      },
      {
        stepNumber: 7,
        title: "PFSA Lab Acknowledgment & File Preservation",
        titleUr: "پی ایف ایس اے بارکوڈ رسید اور فائل میں شمولیت",
        detail: "Carrier Constable submits parcel to PFSA Receiving Unit, obtains official barcoded receipt docket confirming seal integrity, and submits receipt to Moharrar for case file attachment.",
        detailUr: "کانسٹیبل پی ایف ایس اے میں مال جمع کروا کر بارکوڈ والی رسید حاصل کرتا ہے اور محرر کے پاس جمع کرواتا ہے جو چالان فائل کے ساتھ لگائی جاتی ہے۔"
      },
      {
        stepNumber: 8,
        title: "Production Before Trial Court & Exhibit Marking",
        titleUr: "عدالتِ سماعت میں مال کی پیشی اور نمائش P-Ex اندراج",
        detail: "Property is produced before Court under Road Certificate. Presiding Judge inspects intact seals, opens parcel in presence of defense counsel, witness identifies item, and Court marks Exhibit P-1 to P-N.",
        detailUr: "مال عدالتی نوٹس پر پیش کیا جاتا ہے۔ جج و وکیل صفائی کی موجودگی میں مہر دیکھ کر پارسل کھلتا ہے اور عدالت نمائش P-1 تا P-N رجسٹر کرتی ہے۔"
      },
      {
        stepNumber: 9,
        title: "Interim Release on Superdari u/s 516-A CrPC",
        titleUr: "دفعہ 516-A کے تحت مالک کو عارضی سپرداری",
        detail: "Upon application by lawful owner during trial, Court orders interim release on Superdari subject to indemnity bonds. IO/Moharrar hands over property against written receipt & CNIC copy.",
        detailUr: "مالک کی درخواست پر عدالت دورانِ ٹرائل سپرداری کا حکم دیتی ہے۔ محرر شناختی کارڈ اور مچلکوں کی تصدیق کے بعد تحریری رسید لے کر مال حوالے کرتا ہے۔"
      },
      {
        stepNumber: 10,
        title: "Final Disposal / Destruction u/s 517 CrPC & Register Closure",
        titleUr: "دفعہ 517 کے تحت حتمی تصفیہ/تلفی اور رجسٹر 19 کا خاتمہ",
        detail: "Upon trial completion, Court issues final order u/s 517 CrPC for return, treasury confiscation, or destruction. Executing officer logs disposal in Register 19 Column 7, signed by SHO.",
        detailUr: "ٹرائل کے اختتام پر عدالت دفعہ 517 کے تحت مال کی واپسی، ضبطی یا تلفی کا حکم دیتی ہے۔ تعمیلی رپورٹ رجسٹر 19 کے خانہ 7 میں درج ہو کر ایس ایچ او کے دستخط سے مکمل ہوتی ہے۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "malkhana_entry_no",
        fieldName: "Malkhana Register 19 Entry No.",
        fieldNameUr: "مالخانہ رجسٹر 19 انٹری نمبر",
        sampleValue: "Entry No. 142 / 2026",
        sampleValueUr: "انٹری نمبر 142 / 2026",
        explanation: "Unique sequential reference number assigned in Station Register No. XIX [Jurisdiction: Punjab, Pakistan] upon property deposition.",
        explanationUr: "مالخانہ رجسٹر 19 [Jurisdiction: Punjab, Pakistan] میں مال جمع کرواتے وقت الاٹ کیا گیا مخصوص تسلسلی نمبر۔",
        legalRequirement: "PPR 22.70 mandates immediate entry upon physical receipt of case property.",
        legalRequirementUr: "پنجاب پولیس رولز PPR 22.70 کا تقاضا ہے کہ مال ملتے ہی سیکنڈ میں اندراج ہو۔"
      },
      {
        fieldId: "fir_reference",
        fieldName: "FIR No., Date, Offence & PS",
        fieldNameUr: "مقدمہ نمبر، تاریخ، جرم و تھانہ",
        sampleValue: "FIR No. 204/2026, Dated 15-02-2026, u/s 302/34 PPC, PS Central",
        sampleValueUr: "مقدمہ نمبر 204/2026، مورخہ 15-02-2026، بجرم 302/34 ت پ، تھانہ سینٹرل",
        explanation: "Cross-references the case property with the official criminal case registered at the police station.",
        explanationUr: "مالِ مقدمہ کو تھانہ میں درج باضابطہ پولیس ایف آئی آر سے مربوط کرتا ہے۔"
      },
      {
        fieldId: "depositor_io_details",
        fieldName: "Depositing IO Name & Rank",
        fieldNameUr: "مال جمع کروانے والے تفتیشی کا نام و عُہدہ",
        sampleValue: "SI Muhammad Tariq, No. 110/C, IO PS Central",
        sampleValueUr: "سب انسپکٹر محمد طارق، نمبر 110/C، تفتیشی افسر تھانہ سینٹرل",
        explanation: "Identifies the police officer who seized the evidence and handed it over to Moharrar Malkhana.",
        explanationUr: "اس پولیس افسر کی نشان دہی جو برآمدگی کے بعد مالخانہ میں جمع کرواتا ہے۔"
      },
      {
        fieldId: "property_description_detailed",
        fieldName: "Detailed Description & Identification Marks",
        fieldNameUr: "تفصیلاتِ مال، میک، سیریل نمبر و شناختی نشانات",
        sampleValue: "One 30-bore semi-automatic pistol, 30-bore caliber, Make: Norinco, Serial No. 784152-A, black steel finish, wooden grip, with 1 magazine containing 4 live rounds.",
        sampleValueUr: "ایک عدد پسٹل ۳۰ بور نیم خودکار، میک: نورینکو، سیریل نمبر 784152-A، سیاہ ساخت، لکڑی کا دستہ، بمع ۱ میگزین اور ۴ عدد زندہ کارتوس۔",
        explanation: "Precise description prevents substitution arguments and establishes corpus delicti in court.",
        explanationUr: "دقیق تفصیلات عدالت میں مال کی تبدیلی کے اعتراضات کو ختم کرتی ہیں۔"
      },
      {
        fieldId: "brass_seal_mark",
        fieldName: "Brass Seal Mark / Parcel Impression",
        fieldNameUr: "براس مہر کی છاپ / سربمہر کیفیت",
        sampleValue: "Sealed in cloth parcel with 5 distinct impressions of Brass Seal 'MT-302'",
        sampleValueUr: "کپڑے کے پارسل میں سربمہر بمع ۵ عدد براس سیل مہریں 'MT-302'",
        explanation: "Documents the seal code pressed on wax or sealing tape on site to ensure tamper verification.",
        explanationUr: "موقع پر استعمال شدہ مہر کے مخصوس کوڈ کا اندراج تاکہ مہر کی درستگی ثابت کی جا سکے۔"
      },
      {
        fieldId: "malkhana_storage_location",
        fieldName: "Malkhana Storage Compartment / Kot No.",
        fieldNameUr: "مالخانہ میں دراز / کوت لوکیشن نمبر",
        sampleValue: "Iron Arms Kot No. 2, Shelf B, Lock Box 14",
        sampleValueUr: "لوہے کا اسلحہ کوت نمبر 2، طاقچہ B، سیف بکس 14",
        explanation: "Enables instant retrieval and prevents mixing exhibits of different criminal cases.",
        explanationUr: "مال کی فوری برآمدگی اور مختلف مقدمات کے مال کی آمیزش کو روکتا ہے۔"
      },
      {
        fieldId: "road_certificate_no",
        fieldName: "Road Certificate (Dak Chalan) No. & Date",
        fieldNameUr: "روڈ سرٹیفکیٹ نمبر و تاریخِ روانگی",
        sampleValue: "Road Certificate No. 89/RC, Dated 18-02-2026",
        sampleValueUr: "روڈ سرٹیفکیٹ نمبر 89/RC، مورخہ 18-02-2026",
        explanation: "Transit permit issued by Moharrar authorizing the carrier Constable to transport sealed parcel to lab or court.",
        explanationUr: "محرر کا جاری کردہ ترسیلی ویزا جو کانسٹیبل کیرئیر کو مال لیب یا عدالت لے جانے کا اختیار دیتا ہے۔"
      },
      {
        fieldId: "carrier_constable_details",
        fieldName: "Carrier Constable Name & Belt No.",
        fieldNameUr: "کیرئیر کانسٹیبل کا نام، بیلٹ نمبر و موبائل",
        sampleValue: "Constable Ahmed Raza, Belt No. 4120, PS Central",
        sampleValueUr: "کانسٹیبل احمد رضا، بیلٹ نمبر 4120، تھانہ سینٹرل",
        explanation: "Identifies the custodian responsible for physical transport during the transit link of chain of custody.",
        explanationUr: "اس اہلکار کی نشان دہی جو مال کی منتقلی کے دوران چین آف کسٹڈی کا ذمہ دار ہوتا ہے۔"
      },
      {
        fieldId: "pfsa_receiving_barcode",
        fieldName: "PFSA Lab Receiving Ref / Barcode No.",
        fieldNameUr: "پی ایف ایس اے فارنزک لیب بارکوڈ رسید نمبر",
        sampleValue: "PFSA-LHR-2026-BAL-004821",
        sampleValueUr: "پی ایف ایس اے-لاہور-2026-BAL-004821",
        explanation: "Official laboratory entry tracking number issued by PFSA upon accepting sealed parcel [Jurisdiction: Punjab, Pakistan].",
        explanationUr: "پنجاب فارنزک سائنس ایجنسی کی جاری کردہ باضابطہ وصولی بارکوڈ انٹری۔"
      },
      {
        fieldId: "court_exhibit_marking",
        fieldName: "Court Trial Exhibit Number (P-Ex)",
        fieldNameUr: "عدالتی نمائش نمبر (Exhibit P-1)",
        sampleValue: "Exhibit P-1 (Marked in Sessions Case No. 84/2026 on 10-04-2026)",
        sampleValueUr: "نمائش P-1 (مرقوضہ سیشن مقدمہ نمبر 84/2026 مورخہ 10-04-2026)",
        explanation: "Official trial record identification marked on the article by Trial Judge during witness examination.",
        explanationUr: "عدالتی سماعت میں گواہ کے بیان کی روشنی میں فاضل جج کی لگائی گئی باضابطہ نمائش۔"
      },
      {
        fieldId: "superdari_order_ref",
        fieldName: "Court Superdari / Release Order Ref",
        fieldNameUr: "عدالتی سپرداری حکم نامہ و مچلکہ ریفرنس",
        sampleValue: "Judicial Magistrate Order u/s 516-A CrPC, Dated 02-05-2026, Superdari Bond Rs. 500,000/-",
        sampleValueUr: "حکم جوڈیشل مجسٹریٹ زیر دفعہ 516-A، مورخہ 02-05-2026، مچلکہ ۵ لاکھ روپے",
        explanation: "Statutory order authorizing interim handover of property to lawful owner against financial guarantee.",
        explanationUr: "مالک کو عارضی کسٹڈی دینے کا قانونی حکم نامہ بمع تحریری مچلکہ۔"
      },
      {
        fieldId: "final_disposal_record",
        fieldName: "Section 517 CrPC Final Disposal / Destruction Execution",
        fieldNameUr: "دفعہ 517 کے تحت حتمی تصفیہ / تلفی تعمیلی رپورٹ",
        sampleValue: "Confiscated to State Treasury / Destroyed by Narcotics Disposal Committee under Magistrate Supervision on 12-08-2026",
        sampleValueUr: "بحق سرکار ضبطی / مجسٹریٹ کی موجودگی میں منشیات تلفی کمیٹی کے ذریعے تلفی مورخہ 12-08-2026",
        explanation: "Final closure entry in Column 7 of Station Register 19 recording execution of trial judgment order.",
        explanationUr: "رجسٹر 19 کے خانہ 7 میں عدالتی فیصلے کے حتمی نفاذ کا اختتامی اندراج۔"
      }
    ],

    sampleDocumentHeader: {
      officeTitle: "POLICE STATION CENTRAL - MALKHANA REGISTER NO. XIX (PPR 22.70)",
      officeTitleUr: "تھانہ سینٹرل — مالخانہ رجسٹر نمبر ۱۹ (پنجاب پولیس رولز 22.70)",
      formName: "CASE PROPERTY DEPOSITION & CHAIN OF CUSTODY MASTER DOSSIER",
      formNameUr: "اندراجِ مالِ مقدمہ اور ماسٹر لاگ برائے زنجیرِ تحویل (چین آف کسٹڈی)",
      sampleReferenceNumber: "PPR-REG19-2026-ENTRY-142"
    },

    commonMistakes: [
      {
        mistake: "Depositing property in Malkhana without recording entry in Register XIX or taking depositor receipt.",
        mistakeUr: "رجسٹر 19 میں اندراج یا تفتیشی کو وصولی رسید دیے بغیر مالخانہ میں غیر رسمی مال رکھنا۔",
        impact: "Destroys legal origin of evidence; defense successfully claims property was fabricated or un-logged.",
        impactUr: "شواہد کا قانونی ماخذ ختم ہوتا ہے؛ صفائی کے وکلاء ثابت کرتے ہیں کہ مال جعلی یا بعد کا بنایا ہوا ہے۔",
        correctionTip: "Insist on immediate columnar logging in Register XIX [Jurisdiction: Punjab, Pakistan] with exact timestamp before placing item on shelf.",
        correctionTipUr: "مال ڈبے میں رکھنے سے پہلے رجسٹر 19 کے تمام خانوں میں سیکنڈ کے ساتھ فوری اندراج کریں۔"
      },
      {
        mistake: "Recording generic descriptions like 'one pistol' or 'black motorcycling' without serial or engine number.",
        mistakeUr: "سیریل یا انجن نمبر درج کیے بغیر 'ایک پسٹل' یا 'سیاہ موٹر سائیکل' کی مبہم تحریر لکھنا۔",
        impact: "Court holds item unidentifiable, allowing defense to argue police substituted another weapon.",
        impactUr: "عدالت مال کو ناقابلِ شناخت قرار دیتی ہے اور وکیلِ صفائی کا ہتھیار کی تبدیلی کا مؤقف مان لیا جاتا ہے۔",
        correctionTip: "Always record make, caliber, full serial number, chassis number, exact weight, and visible marks.",
        correctionTipUr: "ہمیشہ میک، کیلیبر، مکمل سیریل نمبر، چیسس نمبر، دقیق وزن اور شناختی نشانات درج کریں۔"
      },
      {
        mistake: "Unexplained 30 to 60 day delay in dispatching drug/biological parcels to PFSA Laboratory.",
        mistakeUr: "منشیات یا فارنزک پارسلز کو پی ایف ایس اے لیب بھیجنے میں ۳۰ سے ۶۰ دن کی غیر واضح تاخیر کرنا۔",
        impact: "High Courts consistently hold that unexplained delay breaks chain of custody and acquits accused.",
        impactUr: "اعلیٰ عدلیہ کا قائم شدہ اصول ہے کہ غیر واضح تاخیر چین آف کسٹڈی توڑ کر ملزم کو بری کر دیتی ہے۔",
        correctionTip: "Dispatch parcels to PFSA within statutory limit (72 hours) and record continuous daily Malkhana logs.",
        correctionTipUr: "۷۲ گھنٹوں میں پارسلز فارنزک لیب بھیجیں اور تاخیر کی صورت میں روزنامچہ میں معقول وجہ تحریر کریں۔"
      },
      {
        mistake: "Failing to issue or preserve Road Certificate (Dak Chalan) for carrier Constable.",
        mistakeUr: "کیرئیر کانسٹیبل کا روڈ سرٹیفکیٹ جاری نہ کرنا یا اس کا ریکارڈ نذرِ فائل نہ کرنا۔",
        impact: "Gives impression that evidence was transported unsealed or handled by unauthorized private persons.",
        impactUr: "عدالت مانتی ہے کہ مال بغیر مہر کے یا غیر متعلقہ نجی اشخاص کی تحویل میں لایا گیا۔",
        correctionTip: "Attach original Road Certificate with carrier Constable signature and PFSA barcode receipt to Challan 173.",
        correctionTipUr: "چالان 173 کے ساتھ اصل روڈ سرٹیفکیٹ اور پی ایف ایس اے بارکوڈ وصولی رسید لازماً منسلک کریں۔"
      },
      {
        mistake: "Disposing of or releasing seized property to owner without a written Court order u/s 516-A or 517 CrPC.",
        mistakeUr: "عدالتی حکم زیر دفعہ 516-A یا 517 کے بغیر از خود مال مالک کے حوالے کرنا یا تلف کرنا۔",
        impact: "Exposes police officers to criminal misconduct prosecution and departmental disciplinary action.",
        impactUr: "پولیس افسران پر نجی جرم اور محکمہ جاتی معطلی کا باقاعدہ پرچہ درج ہوتا ہے۔",
        correctionTip: "Never release or destroy any case property without a signed and verified court order from Trial Judge.",
        correctionTipUr: "فاضل عدالتی جج کے دستخط شدہ مصدقہ حکم کے بغیر کبھی کوئی مال نہ چھوڑیں اور نہ تلف کریں۔"
      }
    ],

    practicalTips: [
      {
        tip: "Always use IO Brass Seal with unique code on site; never rely on generic thumbs or rubber stamps for sealing parcels.",
        tipUr: "موقع پر ہمیشہ مخصوص براس سیل استعمال کریں؛ کبھی بھی انگلی کی چھاپ یا عام ربڑ اسٹامپ پر انحصار نہ کریں۔"
      },
      {
        tip: "When sending biological samples (blood/semen swabs) to PFSA, ensure they are thoroughly air-dried at room temperature before paper wrapping to prevent fungal decomposition.",
        tipUr: "پی ایف ایس اے کو خون کے وائپ بھیجنے سے پہلے کاغذی لفافے میں بند کرنے سے قبل کمرے کے درجہ حرارت پر ہوا میں اچھے سے خشک کریں تا کہ فنگس نہ لگے۔"
      },
      {
        tip: "For digital hardware (smartphones/DVRs), place device in a Faraday shielding bag immediately to prevent remote network wipes or cloud sync alterations.",
        tipUr: "موبائل اور ڈی وی آر کے لیے فوری فاراڈے شیلڈ بیگ استعمال کریں تا کہ ریموٹ وائی فائی ڈیٹا ڈیلیٹ نہ کیا جا سکے۔"
      },
      {
        tip: "Keep Malkhana Register XIX Column 6 updated in real-time for every court hearing or lab dispatch without exception.",
        tipUr: "مالخانہ رجسٹر 19 کے خانہ 6 میں ہر عدالتی پیشی اور لیب روانگی کا بروقت اور سچا اندراج کریں۔"
      }
    ],

    responsibilityMatrix: [
      {
        action: "Seizure & Brass Sealing on Site",
        actionUr: "موقع پر مال برآمدگی اور براس مہر بندی",
        policeRole: "Secure crime scene & search witnesses u/s 103 CrPC.",
        policeRoleUr: "دفعہ 103 کے تحت ۲ مقامی معززین کو شاملِ برآمدگی کریں۔",
        ioRole: "Draft Fard Baramadgi, apply IO Brass Seal, press seal sample on memo.",
        ioRoleUr: "فرد برآمدگی لکھیں، براس سیل لگائیں اور مہر کا نمونہ تحریر کریں۔",
        shoRole: "Supervise IO compliance and check seal uniqueness.",
        shoRoleUr: "تفتیشی افسر کی مہر کی درستی کی نگرانی کریں۔",
        magistrateRole: "Review seizure validity during remand proceedings u/s 167 CrPC.",
        magistrateRoleUr: "ریمانڈ مرحلے پر برآمدگی کی قانونی درستی کا جائزہ لیں۔",
        prosecutorRole: "Verify presence of Fard Baramadgi and Brass Seal impression in police file.",
        prosecutorRoleUr: "پولیس فائل میں فرد برآمدگی اور براس سیل کے نشان کی تصدیق کریں۔"
      },
      {
        action: "Deposition in Station Malkhana & Reg XIX Log",
        actionUr: "مالخانہ میں جمع آوری اور رجسٹر 19 میں اندراج",
        policeRole: "Escort property safely to Police Station.",
        policeRoleUr: "مالِ مقدمہ باحفاظت تھانہ پہنچائیں۔",
        ioRole: "Submit parcel to Moharrar along with Fard Baramadgi and Roznamcha copy.",
        ioRoleUr: "محرر کے پاس فرد برآمدگی اور روزنامچہ نقل کے ساتھ مال جمع کروائیں۔",
        shoRole: "Sign Register XIX Column 8 verifying safe deposition.",
        shoRoleUr: "رجسٹر 19 کے خانہ 8 میں محفوظ جمع آوری کے دستخط کریں۔",
        magistrateRole: "Inspect Register XIX during annual station judicial inspection.",
        magistrateRoleUr: "سالانہ تھانہ معائنے کے دوران رجسٹر 19 کی پڑتال کریں۔",
        prosecutorRole: "Ensure Malkhana Entry No. is cited in Column 4 of Challan 173.",
        prosecutorRoleUr: "چالان 173 کے خانہ 4 میں مالخانہ انٹری نمبر کی تائید کریں۔"
      },
      {
        action: "Dispatch to Forensic Laboratory (PFSA)",
        actionUr: "پنجاب فارنزک سائنس ایجنسی (PFSA) کو مال ارسالی",
        policeRole: "Carrier Constable transports sealed parcel directly to PFSA [Jurisdiction: Punjab, Pakistan].",
        policeRoleUr: "کانسٹیبل کیرئیر پارسل پی ایف ایس اے پہنچائے [Jurisdiction: Punjab, Pakistan]۔",
        ioRole: "Draft Forwarding Docket with expert test questions.",
        ioRoleUr: "فارنزک ماہرین کے لیے سوالات پر مشتمل ڈاکیٹ بنائیں۔",
        shoRole: "Ensure lab dispatch within statutory timeline (72 hours).",
        shoRoleUr: "۷۲ گھنٹے کی قانونی حد میں لیب ارسالی یقینی بنائیں۔",
        magistrateRole: "Endorse forwarding docket where required by special laws.",
        magistrateRoleUr: "خاص قوانین کے تحت ڈاکیٹ پر عدالتی تصدیق ثبت کریں۔",
        prosecutorRole: "Scrutinize unbroken chain of custody in Road Certificate & PFSA barcode receipt.",
        prosecutorRoleUr: "روڈ سرٹیفکیٹ اور پی ایف ایس اے رسید میں غیر منقطع چین کا جائزہ لیں۔"
      },
      {
        action: "Court Production & Exhibit Marking",
        actionUr: "عدالتی پیشی اور نمائش P-1 اندراج",
        policeRole: "Naib Court produces sealed parcel in courtroom.",
        policeRoleUr: "نائب کورٹ عدالت میں سربمہر پارسل پیش کرے۔",
        ioRole: "Identify seized article during witness examination.",
        ioRoleUr: "شہادت کے دوران مالِ مقدمہ کی شناخت کرے۔",
        shoRole: "Ensure Naib Court maintains Court Movement Register.",
        shoRoleUr: "نائب کورٹ کا موومنٹ رجسٹر اپ ڈیٹ رکھوائیں۔",
        magistrateRole: "Inspect seals on record, mark Exhibit P-1, & record witness deposition.",
        magistrateRoleUr: "مہر معائنہ درج کریں، نمائش Ex. P-1 مارک کریں اور بیانات لکھیں۔",
        prosecutorRole: "Tender exhibit into evidence under Art 164 Qanun-e-Shahadat Order 1984.",
        prosecutorRoleUr: "آرٹیکل 164 کے تحت مال کو عدالتی ریکارڈ میں لائیں۔"
      },
      {
        action: "Return / Final Disposal Execution",
        actionUr: "سپرداری اور حتمی تصفیہ نفاذ",
        policeRole: "Hand over property to owner or Narcotics Disposal Committee.",
        policeRoleUr: "مالک یا منشیات تلفی کمیٹی کے سپرد مال کریں۔",
        ioRole: "Draft Execution Memo & obtain owner CNIC / photo receipt.",
        ioRoleUr: "تعمیلی میمو بنائیں اور مالک کی تصویر و شناختی کارڈ حاصل کریں۔",
        shoRole: "Log execution in Register XIX Column 7 & sign closure.",
        shoRoleUr: "رجسٹر 19 کے خانہ 7 میں تعمیلی خروج کا اندراج کریں۔",
        magistrateRole: "Issue Superdari Order u/s 516-A or Disposal Order u/s 517 CrPC.",
        magistrateRoleUr: "دفعہ 516-A کے تحت سپرداری یا دفعہ 517 کے تحت تصفیہ حکم جاری کریں۔",
        prosecutorRole: "Verify Court order compliance before closing prosecution file.",
        prosecutorRoleUr: "پراسیکیوشن فائل بند کرنے سے پہلے عدالتی حکم نفاذ کی تصدیق کریں۔"
      }
    ],

    practicalScenarios: [
      {
        id: "malkhana-scen-1",
        title: "Example 1: Murder Weapon Recovery, Brass Sealing & Malkhana Deposition",
        titleUr: "مثال ۱: آلہِ قتل کی برآمدگی، براس مہر بندی اور مالخانہ جمع آوری",
        facts: "In a murder case, IO recovers a bloodstained 30-bore pistol from a dry well upon disclosure statement of accused under Art 40 QSO. IO seals it at the spot with Brass Seal 'K-1', drafts Fard Baramadgi with 2 witnesses, and deposits it in PS Malkhana on same evening.",
        factsUr: "قتل مقدمے میں تفتیشی ملزم کے انکشاف (آرٹیکل 40) پر کھوہ سے خون آلود پسٹل ۳۰ بور برآمد کرتا ہے۔ موقع پر مہر 'K-1' سے سربمہر کر کے فرد برآمدگی بناتا ہے اور شام کو مالخانہ میں جمع کرواتا ہے۔",
        legalIssue: "How is the Chain of Custody initiated and verified for a recovered murder weapon?",
        legalIssueUr: "برآمد شدہ آلہِ قتل کی چین آف کسٹڈی کیسے شروع اور تصدیق کی جاتی ہے؟",
        correctProcedure: "Moharrar Malkhana verifies brass seal 'K-1' against Fard Baramadgi, logs pistol serial number (Norinco #784152-A) in Register XIX Entry No. 142 [Jurisdiction: Punjab, Pakistan], stores it in Iron Arms Kot, and issues deposition receipt to IO.",
        correctProcedureUr: "محرر مہر 'K-1' کی فرد برآمدگی سے تصدیق کر کے پسٹل کا سیریل نمبر رجسٹر 19 کی انٹری 142 میں درج کرتا ہے، کوت میں رکھتا ہے اور تفتیشی کو رسید جاری کرتا ہے۔",
        policeDocumentation: "Fard Baramadgi u/s 103 CrPC, Roznamcha Arrival Report, Malkhana Register XIX Entry No. 142.",
        policeDocumentationUr: "فرد برآمدگی دفعہ 103، روزنامچہ واپسی رپورٹ، مالخانہ رجسٹر 19 انٹری 142۔",
        courtDecision: "Trial Court holds weapon recovery lawful u/Art 40 QSO, noting unbroken chain of custody from well recovery to Malkhana Register XIX.",
        courtDecisionUr: "عدالتِ سماعت برآمدگی کو آرٹیکل 40 کے تحت قانونی قرار دیتی ہے اور کھوہ سے مالخانہ تک چین آف کسٹڈی کو درست مانتی ہے۔"
      },
      {
        id: "malkhana-scen-2",
        title: "Example 2: Commercial Drug Seizure, Sampling & PFSA Lab Dispatch",
        titleUr: "مثال ۲: منشیات برآمدگی، نمائندہ نمونہ مہر بندی اور فارنزک لیب ارسالی",
        facts: "Police seize 10 slabs of Cannabis resin (total 10 kg) from a vehicle. IO weighs all slabs, takes 100 grams sample from each slab (total 1 kg representative sample), seals bulk and sample parcels separately with Brass Seal 'CN-5', and deposits in Malkhana.",
        factsUr: "پولیس گاڑی سے ۱۰ کلو چرس برآمد کرتی ہے۔ تفتیشی ہر سلیب کا وزن کر کے ۱۰۰ گرام کا نمائندہ نمونہ (کل ۱ کلو) الگ کر کے دونوں پارسلز مہر 'CN-5' سے سربمہر کر کے مالخانہ جمع کرواتا ہے۔",
        legalIssue: "What transit document proves Chain of Custody from Police Station to PFSA Lab?",
        legalIssueUr: "تھانہ سے فارنزک لیب (PFSA) تک چین آف کسٹڈی ثابت کرنے والی کون سی دستاویز ہے؟",
        correctProcedure: "Moharrar issues Road Certificate No. 89/RC to Constable Ahmed. Constable transports sealed sample to PFSA Lahore [Jurisdiction: Punjab, Pakistan] within 48 hours, obtains barcoded lab receipt PFSA-LHR-2026-004821, and attaches receipt to case file.",
        correctProcedureUr: "محرر روڈ سرٹیفکیٹ 89/RC جاری کرتا ہے۔ کانسٹیبل احمد ۴۸ گھنٹے میں پی ایف ایس اے میں پارسل جمع کروا کر بارکوڈ رسید نذرِ فائل کرتا ہے۔",
        policeDocumentation: "Fard Seizure & Sampling, Road Certificate No. 89/RC, PFSA Receiving Barcode Receipt Docket.",
        policeDocumentationUr: "فردِ برآمدگی و سمیپلنگ، روڈ سرٹیفکیٹ 89/RC، پی ایف ایس اے بارکوڈ رسید۔",
        courtDecision: "High Court sustains conviction, holding that representative sampling and Road Certificate with PFSA receipt established unbroken custody.",
        courtDecisionUr: "ہائی کورٹ سزا برقرار رکھتی ہے اور قرار دیتی ہے کہ روڈ سرٹیفکیٹ اور پی ایف ایس اے رسید نے غیر منقطع کسٹڈی ثابت کی۔"
      },
      {
        id: "malkhana-scen-3",
        title: "Example 3: Seizure & Faraday Preservation of Smartphone u/PECA 2016",
        titleUr: "مثال ۳: اینڈرائیڈ فون کی تحویل، فاراڈے شیلڈ اور پیکا ۲۰۱۶ فارنزک",
        facts: "In a cyber fraud case, IO seizes a Samsung smartphone from suspect. To prevent remote network data wiping via cloud commands, IO places phone in Airplane mode inside a Faraday shielding bag, seals bag with IO Brass Seal, and logs IMEI in Malkhana.",
        factsUr: "سائبر فراڈ میں تفتیشی ملزم کا سام سنگ فون تحویل میں لیتا ہے۔ ریموٹ کلاؤڈ سے ڈیٹا ڈیلیٹ ہونے سے بچانے کے لیے فون ایئرپلین موڈ پر کر کے فاراڈے بیگ میں سیل کرتا ہے۔",
        legalIssue: "How is digital evidence chain of custody maintained under PECA 2016 and Article 164 QSO?",
        legalIssueUr: "پیکا ۲۰۱۶ اور آرٹیکل 164 کے تحت ڈیجیٹل شواہد کی چین آف کسٹڈی کیسے برقرار رہتی ہے؟",
        correctProcedure: "IO records IMEI numbers, MAC address, and SHA-256 Hash value in Fard Maqboozgi. Moharrar logs Faraday bag in Register XIX. Parcel is sent to PFSA Digital Forensics Unit under Road Certificate for forensic extraction.",
        correctProcedureUr: "تفتیشی آئی ایم ای آئی اور ہیش ویلیو فرد میں لکھتا ہے۔ محرر رجسٹر 19 میں فاراڈے بیگ درج کرتا ہے۔ روڈ سرٹیفکیٹ پر پی ایف ایس اے ڈیجیٹل یونٹ بھیجا جاتا ہے۔",
        policeDocumentation: "Fard Maqboozgi Digital Hardware, Hash Value Memo, Road Certificate, PFSA Digital Extraction Report.",
        policeDocumentationUr: "فردِ مقبوضگی ڈیجیٹل ڈیوائس، ہیش ویلیو میمو، روڈ سرٹیفکیٹ، پی ایف ایس اے فارنزک رپورٹ۔",
        courtDecision: "Trial Court admits PFSA digital forensic extraction report, holding Faraday shielding preserved hardware integrity without unauthorized network access.",
        courtDecisionUr: "عدالت پی ایف ایس اے فارنزک رپورٹ قبول کرتی ہے کہ فاراڈے شیلڈ بیگ نے نیٹ ورک ڈیٹا میں کسی ترمیم سے فون کو محفوظ رکھا۔"
      },
      {
        id: "malkhana-scen-4",
        title: "Example 4: Production of Sealed Case Property Before Trial Court",
        titleUr: "مثال ۴: عدالتی نوٹس پر مالِ مقدمہ کی سربمہر عدالت پیشی و نمائش P-Ex",
        facts: "During Sessions murder trial, Court summons crime weapon (30-bore pistol) for witness examination. Naib Court retrieves sealed parcel from Moharrar Malkhana under Road Certificate and produces it before Trial Judge.",
        factsUr: "سیشن قتل ٹرائل میں عدالت آلہِ قتل طلبی کا سمن جاری کرتی ہے۔ نائب کورٹ روڈ سرٹیفکیٹ پر مہر بند پسٹل لاتا ہے اور فاضل جج کے سامنے پیش کرتا ہے۔",
        legalIssue: "What is the procedure for inspecting brass seals and marking Exhibits in trial court?",
        legalIssueUr: "عدالت میں براس مہر معائنہ اور نمائش (Ex. P-1) لگانے کا کیا قانونی طریقہ کار ہے؟",
        correctProcedure: "Presiding Judge inspects brass seals in presence of prosecutor and defense counsel, notes seal integrity on trial record, opens parcel, eyewitness identifies weapon, and Court marks weapon Exhibit P-1.",
        correctProcedureUr: "فاضل جج وکلاء کی موجودگی میں مہروں کا معائنہ کر کے ریکارڈ میں درج کرتا ہے، پارسل کھولا جاتا ہے، گواہ شناخت کرتا ہے اور نمائش P-1 درج ہوتی ہے۔",
        policeDocumentation: "Court Property Summons, Naib Court Transit Log, Witness Deposition recording Exhibit P-1.",
        policeDocumentationUr: "عدالتی طلبی نوٹس، نائب کورٹ موومنٹ لاگ، گواہ کا بیان بمع نمائش P-1۔",
        courtDecision: "Court marks weapon as Exhibit P-1 and orders parcel re-sealed and returned to Police Station Malkhana under judicial endorsement.",
        courtDecisionUr: "عدالت پسٹل پر نمائش P-1 درج کر کے دوبارہ سربمہر کر کے عدالتی دستخط کے ساتھ واپس مالخانہ تھانہ بھیجنے کا حکم دیتی ہے۔"
      },
      {
        id: "malkhana-scen-5",
        title: "Example 5: Seal Discrepancy Discovered Upon Receipt at Lab (Contamination Risk)",
        titleUr: "مثال ۵: فارنزک لیب رسید پر مہر کی خرابی کا انکشاف (مہر ٹوٹنا)",
        facts: "Carrier Constable arrives at PFSA lab with a crime scene blood parcel. PFSA receiving officer notices parcel cloth is torn and brass seal impression is cracked and illegible.",
        factsUr: "کانسٹیبل خون کا پارسل فارنزک لیب لے کر پہنچتا ہے۔ پی ایف ایس اے افسر دیکھتا ہے کہ کپڑا پھٹا ہوا ہے اور براس سیل کی چھاپ ٹوٹی اور غیر واضح ہے۔",
        legalIssue: "What is the mandatory procedure when a seal discrepancy or damaged parcel is discovered?",
        legalIssueUr: "جب پارسل کی مہر خراب یا کپڑا پھٹا ملے تو کیا لازمی طریقہ کار ہے؟",
        correctProcedure: "PFSA refuses receipt, issues written Discrepancy Memorandum. Constable returns parcel to PS. IO immediately records Roznamcha report, notifies SP Investigation, and applies to Magistrate for re-sealing inquiry. Concealing damage is illegal.",
        correctProcedureUr: "پی ایف ایس اے مال لینے سے انکار کر کے مہر خرابی ڈاکیٹ دیتی ہے۔ کانسٹیبل واپس تھانہ آتا ہے۔ تفتیشی روزنامچہ میں سچی رپورٹ لکھتا ہے، ایس پی کو اطلاع دیتا ہے اور مجسٹریٹ سے کارروائی کا حکم لیتا ہے۔",
        policeDocumentation: "PFSA Discrepancy Memorandum, Roznamcha Report, Re-sealing Application to Magistrate.",
        policeDocumentationUr: "پی ایف ایس اے مہر خرابی ڈاکیٹ، روزنامچہ رپورٹ، مجسٹریٹ کو دوبارہ مہر بندی درخواست۔",
        courtDecision: "High Court discards forensic report due to broken seal and unexplained transit damage, holding prosecution failed to prove safe custody.",
        courtDecisionUr: "ہائی کورٹ ٹوٹے پارسل کی فارنزک رپورٹ مسترد کرتی ہے اور قرار دیتی ہے کہ استغاثہ محفوظ کسٹڈی ثابت کرنے میں ناکام رہا۔"
      },
      {
        id: "malkhana-scen-6",
        title: "Example 6: Case Property Found Missing During Annual Station Inspection",
        titleUr: "مثال ۶: سالانہ عدالتی معائنے کے دوران مالِ مقدمہ کا مالخانہ سے غائب ہونا",
        facts: "During annual judicial inspection of PS Central, Sessions Judge checks Malkhana Register XIX Entry No. 62 (seized cash Rs. 200,000) and finds the cash box empty without any court release order.",
        factsUr: "تھانہ کے سالانہ عدالتی معائنے پر سیشن جج رجسٹر 19 کی انٹری 62 (ضبط شدہ نقدی ۲ لاکھ روپے) کی پڑتال کرتے ہیں تو سیف خالی ملتا ہے جبکہ کوئی عدالتی حکم موجود نہیں۔",
        legalIssue: "What legal and departmental proceedings follow when case property is missing from Malkhana?",
        legalIssueUr: "جب مالخانہ سے مال غائب ملے تو کیا قانونی و محکمہ جاتی کارروائی ہوتی ہے؟",
        correctProcedure: "Sessions Judge orders immediate judicial inquiry. Criminal FIR u/s 409 PPC (Criminal Breach of Trust by Public Servant) registered against Moharrar & SHO. Departmental suspension initiated. Re-audit of all Register 19 entries ordered.",
        correctProcedureUr: "سیشن جج فوری عدالتی انکوائری کا حکم دیتے ہیں۔ محرر و ایس ایچ او کے خلاف دفعہ 409 ت پ (سرکاری ملازم کی خیانت) کے تحت ایف آئی آر درج ہوتی ہے اور معطلی عمل میں آتی ہے۔",
        policeDocumentation: "Judicial Inspection Remarks, FIR u/s 409 PPC, Departmental Suspension Order, Special Malkhana Audit Report.",
        policeDocumentationUr: "عدالتی معائنہ ریمارکس، ایف آئی آر زیر دفعہ 409 ت پ، معطلی حکم نامہ، سپیشل مالخانہ آڈٹ رپورٹ۔",
        courtDecision: "Trial Court convicts former Moharrar under Section 409 PPC to 5 years imprisonment for criminal breach of trust regarding Malkhana case property.",
        courtDecisionUr: "عدالتِ سماعت سابق محرر کو مالخانہ کے مال میں مجرمانہ خیانت پر دفعہ 409 کے تحت ۵ سال قید کی سزا سناتی ہے۔"
      },
      {
        id: "malkhana-scen-7",
        title: "Example 7: Court Orders Interim Release of Vehicle on Superdari u/s 516-A CrPC",
        titleUr: "مثال ۷: دفعہ 516-A کے تحت گاڑی کی مالک کو عدالتی سپرداری و خروج",
        facts: "A stolen Honda car is recovered by police and deposited in Malkhana. Owner files application u/s 516-A CrPC before Magistrate for interim custody during trial, showing registration book and CNIC.",
        factsUr: "مسروقہ ہونڈا کار برآمد کر کے مالخانہ جمع کی جاتی ہے۔ مالک گاڑی دورانِ سماعت عارضی سپرداری برائے دفعہ 516-A کی درخواست مجسٹریٹ کے پاس دائر کرتا ہے۔",
        legalIssue: "What is the procedure for releasing case property on Superdari and updating Register XIX?",
        legalIssueUr: "سپرداری پر مال کی واگزاری اور مالخانہ رجسٹر 19 کی اپ ڈیٹنگ کا کیا قانونی طریقہ ہے؟",
        correctProcedure: "Magistrate accepts application, orders release against Rs. 2,000,000/- Superdari Bond. Owner submits verified bond. IO/Moharrar hands over car, takes photos & CNIC copy, and enters release details in Column 7 of Register XIX.",
        correctProcedureUr: "مجسٹریٹ ۲۰ لاکھ روپے کے مچلکے پر سپرداری منظور کرتا ہے۔ مچلکہ تصدیق کے بعد محرر گاڑی حوالے کر کے تصویر و شناختی کارڈ لیتا ہے اور رجسٹر 19 کے خانہ 7 میں انٹری کرتا ہے۔",
        policeDocumentation: "Magistrate Superdari Order u/s 516-A CrPC, Verified Superdari Bond, Handover Receipt with Owner Photo, Register XIX Column 7 Entry.",
        policeDocumentationUr: "عدالتی سپرداری آرڈر دفعہ 516-A، سپرداری مچلکہ، تعمیلی وصولی رسید، رجسٹر 19 خانہ 7 اندراج۔",
        courtDecision: "Court approves Superdari handover execution and directs owner to produce vehicle before Trial Court on date of evidence.",
        courtDecisionUr: "عدالت سپرداری واگزاری تعمیل کو منظور کرتی ہے اور مالک کو تاریخِ شہادت پر گاڑی عدالت پیش کرنے کا پابند کرتی ہے۔"
      }
    ],

    diagrams: {
      title: "Case Property Lifecycle & Chain of Custody Flowchart",
      titleUr: "مالِ مقدمہ اور چین آف کسٹڈی کا فلو چارٹ",
      nodes: [
        {
          id: "node-1",
          title: "Seizure / Recovery on Site",
          titleUr: "موقع پر ضبطی / برآمدگی",
          description: "Seized u/s 103/165 CrPC or recovered u/Art 40 QSO. Fard Baramadgi prepared with 2 witnesses & IO Brass Seal applied.",
          descriptionUr: "دفعہ 103/165 یا آرٹیکل 40 کے تحت ۲ گواہوں کی موجودگی میں فرد برآمدگی اور براس سیل کا استعمال۔",
          category: "recovery"
        },
        {
          id: "node-2",
          title: "Roznamcha Logging & PS Arrival",
          titleUr: "روزنامچہ انٹری اور تھانہ آمد",
          description: "IO returns to Police Station, logs arrival report in Roznamcha, details seized parcel, and presents to Moharrar.",
          descriptionUr: "تفتیشی کی تھانہ واپسی، روزنامچہ میں آمد رپورٹ کا اندراج اور مال محرر کے پیش کرنا۔",
          category: "station"
        },
        {
          id: "node-3",
          title: "Malkhana Register XIX Deposition",
          titleUr: "مالخانہ رجسٹر 19 اندراج [Jurisdiction: Punjab, Pakistan]",
          description: "Moharrar verifies brass seal, logs item in Register XIX [Jurisdiction: Punjab, Pakistan] with unique Entry No., and stores in safe/kot.",
          descriptionUr: "محرر مہر معائنہ کر کے رجسٹر 19 میں انٹری نمبر الاٹ کرتا ہے اور سیف یا کوت میں رکھتا ہے۔",
          category: "custody"
        },
        {
          id: "node-4",
          title: "Road Certificate & Lab Dispatch",
          titleUr: "روڈ سرٹیفکیٹ اور پی ایف ایس اے ارسالی",
          description: "Road Certificate issued to carrier Constable. Parcel transported to PFSA Lab and barcoded receipt docket obtained.",
          descriptionUr: "کانسٹیبل کو روڈ سرٹیفکیٹ جاری ہوتا ہے۔ پارسل پی ایف ایس اے جمع ہو کر بارکوڈ رسید نذرِ فائل ہوتی ہے۔",
          category: "lab"
        },
        {
          id: "node-5",
          title: "Court Production & Exhibit Marking",
          titleUr: "عدالتی پیشی اور نمائش Ex. P-1",
          description: "Produced sealed before Trial Court. Presiding Judge inspects seals, witness identifies item, marked Exhibit P-1.",
          descriptionUr: "عدالت میں سربمہر پیشی۔ فاضل جج مہر معائنہ درج کر کے گواہ کے بیان میں نمائش P-1 مارک کرتے ہیں۔",
          category: "court"
        },
        {
          id: "node-6",
          title: "Lawful Superdari or Final Disposal",
          titleUr: "قانون مطابق سپرداری (516-A) یا حتمی تصفیہ (517)",
          description: "Interim release on Superdari u/s 516-A CrPC or final return/confiscation/destruction u/s 517 CrPC logged in Register XIX Column 7.",
          descriptionUr: "دفعہ 516-A کے تحت سپرداری یا دفعہ 517 کے تحت حتمی تصفیہ/تلفی کا اندراج رجسٹر 19 کے خانہ 7 میں ہوتا ہے۔",
          category: "disposal"
        }
      ]
    },

    mcqs: [
      {
        id: "malkhana-mcq-1",
        question: "Under Punjab Police Rules (PPR 22.70), in which station register is case property (Maal-e-Muqadma) officially deposited and logged?",
        questionUr: "پنجاب پولیس رولز (PPR 22.70) کے تحت مالِ مقدمہ تھانہ کے کس آفیشل رجسٹر میں جمع کر کے درج کیا جاتا ہے؟",
        options: ["Register No. II (Roznamcha)", "Register No. X (Surveillance)", "Register No. XIX (Malkhana Register)", "Register No. XXI (Accounts)"],
        optionsUr: ["رجسٹر نمبر ۲ (روزنامچہ)", "رجسٹر نمبر ۱۰ (نگرانی)", "رجسٹر نمبر ۱۹ (مالخانہ رجسٹر)", "رجسٹر نمبر ۲۱ (حسابات)"],
        answerIndex: 2,
        explanation: "Under PPR 22.70 [Jurisdiction: Punjab, Pakistan], Station Register No. XIX is the statutory Malkhana Register for all case property.",
        explanationUr: "پنجاب پولیس رولز PPR 22.70 کے تحت مالِ مقدمہ تھانہ کے رجسٹر نمبر ۱۹ (مالخانہ رجسٹر) میں درج کیا جاتا ہے۔"
      },
      {
        id: "malkhana-mcq-2",
        question: "Which written transit document is mandatory when a carrier Constable transports sealed case property from Malkhana to PFSA Laboratory?",
        questionUr: "مالخانہ سے فارنزک لیب (PFSA) مال لیجاتے وقت کانسٹیبل کیرئیر کے لیے کون سی ترسیلی تحریر لازمی ہے؟",
        options: ["Arrest Warrant", "Road Certificate (Dak / Chalan)", "Court Subpoena", "Search Warrant"],
        optionsUr: ["وارنٹِ گرفتاری", "روڈ سرٹیفکیٹ (ڈاک/چالان)", "عدالتی سمن", "سرچ وارنٹ"],
        answerIndex: 1,
        explanation: "The Road Certificate logs carrier constable details, transit timestamps, and parcel seal numbers to prove unbroken Chain of Custody.",
        explanationUr: "روڈ سرٹیفکیٹ کیرئیر کانسٹیبل، ترسیلی وقت اور مہر نمبر کا باقاعدہ لاگ رکھ کر چین آف کسٹڈی ثابت کرتا ہے۔"
      },
      {
        id: "malkhana-mcq-3",
        question: "Under which statutory provision of the Code of Criminal Procedure 1898 can a Trial Court order the interim release of property on Superdari during trial?",
        questionUr: "ضابطہ فوجداری ۱۸۹۸ کی کس دفعہ کے تحت عدالتِ سماعت دورانِ ٹرائل مالِ مقدمہ کی مالک کو عارضی سپرداری منظور کرتی ہے؟",
        options: ["Section 154 CrPC", "Section 173 CrPC", "Section 516-A CrPC", "Section 517 CrPC"],
        optionsUr: ["دفعہ 154 ضابطہ فوجداری", "دفعہ 173 ضابطہ فوجداری", "دفعہ 516-A ضابطہ فوجداری", "دفعہ 517 ضابطہ فوجداری"],
        answerIndex: 2,
        explanation: "Section 516-A CrPC authorizes the Court to order interim custody/release of property pending trial against Superdari security bonds.",
        explanationUr: "دفعہ 516-A ضابطہ فوجداری عدالت کو دورانِ سماعت ضامن مچلکوں پر عارضی سپرداری دینے کا قانونی اختیار دیتی ہے۔"
      },
      {
        id: "malkhana-mcq-4",
        question: "Which Cr.P.C. section governs the final disposal, confiscation, or destruction of case property upon conclusion of criminal trial?",
        questionUr: "فوجداری مقدمے کے حتمی فیصلے کے وقت مالِ مقدمہ کی حتمی واپسی، بحقِ سرکار ضبطی یا تلفی کس دفعہ کے تحت ہوتی ہے؟",
        options: ["Section 517 CrPC", "Section 167 CrPC", "Section 61 CrPC", "Section 103 CrPC"],
        optionsUr: ["دفعہ 517 ضابطہ فوجداری", "دفعہ 167 ضابطہ فوجداری", "دفعہ 61 ضابطہ فوجداری", "دفعہ 103 ضابطہ فوجداری"],
        answerIndex: 0,
        explanation: "Section 517 CrPC empowers the Trial Court at the conclusion of trial to make orders for final disposal, return, or destruction of property.",
        explanationUr: "دفعہ 517 ضابطہ فوجداری کے تحت عدالت مقدمے کے اختتام پر مالِ مقدمہ کے حتمی تصفیے، ضبطی یا تلفی کا حکم دیتی ہے۔"
      },
      {
        id: "malkhana-mcq-5",
        question: "What is the legal consequence if prosecution fails to account for an unexplained 60-day delay or broken seal in the Chain of Custody?",
        questionUr: "اگر استغاثہ چین آف کسٹڈی میں ۶۰ دن کی غیر واضح تاخیر یا مہر کی خرابی کا معقول جواز نہ دے سکے تو اس کا قانونی اثر کیا ہوگا؟",
        options: ["Automatic conviction of accused", "Court ignores the delay completely", "Chain of Custody breaks, forensic report is discarded, and benefit of doubt goes to accused", "IO is given 3 months to fix the seal"],
        optionsUr: ["ملزم کو از خود سزا", "عدالت تاخیر کو مکمل نظر انداز کرتی ہے", "چین آف کسٹڈی ٹوٹ جاتی ہے، فارنزک رپورٹ مسترد اور ملزم کو شک کا فائدہ ملتا ہے", "تفتیشی کو ۳ ماہ مہر ٹھیک کرنے کا موقع ملتا ہے"],
        answerIndex: 2,
        explanation: "Unexplained custody delay or broken seal breaks the Chain of Custody, destroying the evidentiary value of forensic reports.",
        explanationUr: "غیر واضح تاخیر یا مہر ٹوٹنا چین آف کسٹڈی کو ختم کر کے فارنزک رپورٹ کی ثبوتی حیثیت ختم کر دیتا ہے۔"
      }
    ],

    relatedGuides: ["search-recovery-guide", "recovery-memo", "arrest-custody-guide", "case-diary-zimni", "challan-173"],
    relatedPoliceProcedure: "Conducting lawful seizure u/s 103/165 CrPC, applying unique IO Brass Seal, logging in Station Register XIX [Jurisdiction: Punjab, Pakistan], issuing Road Certificate for PFSA Lab, and producing sealed in Court.",
    relatedPoliceProcedureUr: "دفعہ 103/165 کے تحت قانونی برآمدگی، براس مہر کا استعمال، مالخانہ رجسٹر 19 میں اندراج، پی ایف ایس اے ارسالی کے لیے روڈ سرٹیفکیٹ اور عدالت میں سربمہر پیشی۔",
    relatedCourtProcedure: "Inspecting brass seal integrity on trial record, marking Exhibit P-1 during witness examination, granting interim Superdari u/s 516-A CrPC, and executing final disposal u/s 517 CrPC.",
    relatedCourtProcedureUr: "عدالتی کارروائی میں مہر کی سالمیت درج کرنا، گواہ کے بیان میں نمائش Ex. P-1 مارک کرنا، دفعہ 516-A کے تحت عارضی سپرداری دینا اور دفعہ 517 کے تحت حتمی تصفیہ کا حکم دینا۔",

    keywords: [
      "Case Property",
      "Maal-e-Muqadma",
      "Malkhana",
      "Station Register No. XIX",
      "Register 19",
      "PPR 22.70",
      "Jurisdiction: Punjab, Pakistan",
      "Chain of Custody",
      "Brass Seal",
      "Road Certificate",
      "Dak Chalan",
      "PFSA Laboratory Dispatch",
      "Forwarding Docket",
      "Court Exhibit P-1",
      "Superdari Section 516-A CrPC",
      "Final Disposal Section 517 CrPC",
      "Faraday Shielding Digital",
      "Broken Seal Discrepancy",
      "case property kya hoti hai",
      "malkhana kya hai",
      "malkhana record",
      "case property register",
      "property deposit police station",
      "chain of custody",
      "seal verification",
      "broken seal",
      "forensic dispatch",
      "case property court mein kab pesh hoti hai",
      "case property return",
      "case property disposal"
    ]
  },

  // 6. Arrest Memo (Fard-e-Giraftari)
  {
    id: "arrest-memo",
    title: "Arrest Memo / Fard-e-Giraftari (Educational Sample)",
    titleUr: "فردِ گرفتاری و جامع تلاشی (تعلیمی نمونہ)",
    titleRomanUr: "Arrest Memo / Fard-e-Giraftari & Jama Talashi",
    category: "custody",
    purpose: "Documents the arrest of a suspect, personal search findings (Jama Talashi), time of arrest, and notification to family.",
    purposeUr: "ملزم کی باقاعدہ گرفتاری، اس کی ذاتی جامع تلاشی، وقتِ گرفتاری اور لواحقین کو اطلاع دینے کا مستند فَرْد۔",
    purposeRomanUr: "Mulzim ki giraftari aur jama talashi ka fard.",
    whenUsed: "At the moment a suspect is formally arrested in connection with a criminal offense.",
    whenUsedUr: "کسی جرم میں ملزم کو باقاعدہ تحویل / گرفتاری میں لیتے وقت۔",
    whoPrepares: "Arresting Police Officer / Investigating Officer.",
    whoPreparesUr: "گرفتار کرنے والا پولیس افسر / تفتیشی افسر۔",
    relevantLaw: "Sections 46, 51, and 54 Code of Criminal Procedure 1898 & Constitutional Article 10",
    relevantLawUr: "ضابطہ فوجداری دفعات 46، 51، 54 اور آئینِ پاکستان آرٹیکل 10",
    relevantStatuteIds: ["crpc-sec-61", "crpc-sec-167"],

    sampleDocumentHeader: {
      officeTitle: "POLICE STATION CENTRAL - ARREST & PERSONAL SEARCH MEMO",
      officeTitleUr: "تھانہ سینٹرل - فردِ گرفتاری و جامع تلاشی (تعلیمی نمونہ)",
      formName: "FORM OF ARREST & JAMA TALASHI MEMO",
      formNameUr: "فارم فردِ گرفتاری و جامع تلاشی ملزم",
      sampleReferenceNumber: "Arrest Memo in FIR No. 102/2026"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Informing Accused of Grounds of Arrest",
        titleUr: "ملزم کو گرفتاری کی وجوہات بتانا",
        detail: "Under Article 10 of Constitution, suspect is informed of the offense and FIR details.",
        detailUr: "آئین کے آرٹیکل 10 کے تحت ملزم کو گرفتاری کی وجہ اور جرم سے آگاہ کیا جاتا ہے۔"
      },
      {
        stepNumber: 2,
        title: "Personal Search (Jama Talashi) u/s 51 CrPC",
        titleUr: "شخصی جامع تلاشی (دفعہ 51)",
        detail: "Items found on suspect (wallet, watch, phone, cash) are inventory listed in memo.",
        detailUr: "ملزم کی جیبوں و جسم سے ملنے والی اشیاء (بٹوا، گھڑی، نقدی) کی فہرست بنائی جاتی ہے۔"
      },
      {
        stepNumber: 3,
        title: "Notification to Family / Relative",
        titleUr: "اہلِ خانہ یا رشتہ دار کو اطلاع",
        detail: "Time and mode of informing suspect's family member or legal counsel recorded.",
        detailUr: "ملزم کے رشتہ دار یا وکیل کو اطلاع دینے کا وقت اور فون نمبر درج کیا جاتا ہے۔"
      },
      {
        stepNumber: 4,
        title: "Medical Examination (Ruka) & Lockup Entry",
        titleUr: "طبی معائنہ اور حوالات اندراج",
        detail: "Suspect underwent medical checkup to document physical condition prior to lockup entry.",
        detailUr: "حوالات میں بند کرنے سے پہلے ملزم کا ڈاکٹری معائنہ کروا کر جسمانی حالت درج ہوتی ہے۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "am-1",
        fieldName: "Name & Description of Arrested Person",
        fieldNameUr: "نام و ولدیت ملزم گرفتار شدہ",
        sampleValue: "Accused Rashid S/O Khalid, Age 28 years, CNIC 35202-3333333-3",
        sampleValueUr: "ملزم راشد ولد خالد، عمر ۲۸ سال",
        explanation: "Full identification of suspect.",
        explanationUr: "ملزم کی باقاعدہ سوانح اور شناخت۔"
      },
      {
        fieldId: "am-2",
        fieldName: "Inventory of Personal Belongings (Jama Talashi)",
        fieldNameUr: "تفصیل اشیاء جامع تلاشی",
        sampleValue: "Rs. 1,500 Cash, One Smart Phone Samsung, One Silver Ring, Brown Wallet",
        sampleValueUr: "۱۵۰۰ روپے نقدی، ایک عدد سام سنگ فون، چاندی کی انگوٹھی، بھورا بٹوا",
        explanation: "Items kept in police safe custody to be returned upon release.",
        explanationUr: "تھانہ کی محفوظ تحویل میں رکھی گئی ذاتی چیزیں جو بعد میں واپس کی جاتی ہیں۔"
      }
    ],

    commonMistakes: [
      {
        mistake: "Failing to document pre-existing injuries on suspect during arrest",
        mistakeUr: "گرفتاری کے وقت ملزم کے جسم پر پہلے سے موجود چوٹوں کو درج نہ کرنا",
        impact: "Accused may later claim custodial torture in police lockup.",
        impactUr: "ملزم بعد میں پولیس پر تشدد کا الزام عائد کر سکتا ہے۔",
        correctionTip: "Always perform medical checkup immediately upon arrest and record physical marks in memo.",
        correctionTipUr: "گرفتاری کے ساتھ ہی فوری ڈاکٹری معائنہ (MLC) کروائیں۔"
      }
    ],

    practicalTips: [
      "Constitutional Article 10 guarantees right to consult a legal practitioner of choice upon arrest."
    ],

    mcqs: [
      {
        id: "am-mcq-1",
        question: "Within how many hours must an arrested person be produced before a Magistrate under Section 61 CrPC?",
        questionUr: "دفعہ 61 CrPC کے تحت گرفتار شخص کو کتنے گھنٹوں کے اندر مجسٹریٹ کے سامنے پیش کرنا لازمی ہے؟",
        options: ["Within 24 hours", "Within 48 hours", "Within 7 days", "No time limit"],
        optionsUr: ["۲۴ گھنٹوں کے اندر", "۴۸ گھنٹوں کے اندر", "۷ دنوں میں", "کوئی قانونی حد نہیں"],
        answerIndex: 0,
        explanation: "Section 61 CrPC strictly forbids police from detaining an arrested person for more than 24 hours without a Magistrate's remand order.",
        explanationUr: "دفعہ 61 کے تحت ۲۴ گھنٹے سے زائد بغیر عدالتی ریمانڈ حراست میں رکھنا غیر قانونی ہے۔"
      }
    ],

    relatedGuides: ["arrest", "police-investigation"],
    relatedPoliceProcedure: "Police Rules Chapter 26 (Arrests, Lockup Maintenance & Jama Talashi)",
    relatedPoliceProcedureUr: "پولیس رولز باب ۲۶ (گرفتاری، حوالات اور جامع تلاشی)",
    relatedCourtProcedure: "Accused produced in court with arrest memo for physical or judicial remand.",
    relatedCourtProcedureUr: "ملزم کو فردِ گرفتاری کے ساتھ عدالتی ریمانڈ کے لیے پیش کیا جاتا ہے۔",
    keywords: ["Arrest Memo", "Fard Giraftari", "Jama Talashi", "61 CrPC", "Lockup", "Article 10", "فردِ گرفتاری", "جامع تلاشی", "حوالات"]
  },

  // 7. Site Plan (Naqsha-e-Moqa)
  {
    id: "site-plan",
    title: "Site Plan / Naqsha-e-Moqa (Educational Sample)",
    titleUr: "نقشہ موقع / سائٹ پلان (تعلیمی نمونہ)",
    titleRomanUr: "Naqsha-e-Moqa / Crime Scene Site Plan",
    category: "investigation",
    purpose: "Scaled spatial diagram prepared by IO or Patwari showing crime scene geometry, distances, positions of victim, witnesses, and accused.",
    purposeUr: "واقعہ گاہ کا پیمائشی خاکہ جو تفتیشی افسر یا پٹواری بناتا ہے جس میں مدعی، ملزم، گواہوں کی جگہ اور فاصلے درشائے جاتے ہیں۔",
    purposeRomanUr: "Wardaat ki jagah ka paimaishi naqsha.",
    whenUsed: "Prepared during initial crime scene investigation in serious offenses (murder, dacoity, accident).",
    whenUsedUr: "سنگین جرائم (قتل، ڈکیتی، ایکسیڈنٹ) کی تفتیش کے دوران موقع معائنہ کے وقت۔",
    whoPrepares: "Investigating Officer (Unscaled Site Plan) or Revenue Draftsman / Patwari (Scaled Site Plan).",
    whoPreparesUr: "تفتیشی افسر (نظری نقشہ) یا پٹواری / ڈرافٹس مین (پیمائشی باقاعدہ نقشہ)۔",
    relevantLaw: "Police Rules 1934 Chapter 25 Rule 25.13",
    relevantLawUr: "پولیس رولز ۱۹۳۴ باب ۲۵ قانون ۲۵.۱۳",
    relevantStatuteIds: ["crpc-sec-154", "police-rule-25-1"],

    sampleDocumentHeader: {
      officeTitle: "POLICE STATION CENTRAL - CRIME SCENE DRAFTING WING",
      officeTitleUr: "تھانہ سینٹرل - شعبہ نقشہ نویسی و تفتیش (تعلیمی نمونہ)",
      formName: "FORM OF CRIME SCENE SITE PLAN (NAQSHA-E-MOQA)",
      formNameUr: "نقشہ موقع (نظری / پیمائشی) مقدمہ نمبر 102/2026",
      sampleReferenceNumber: "Site Plan in FIR No. 102/2026"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Securing Crime Scene & Cardinal Orientation",
        titleUr: "موقع کو محفوظ کرنا اور سمتوں (شمال/جنوب) کا تعین",
        detail: "IO establishes North direction indicator and marks perimeter points.",
        detailUr: "تفتیشی افسر نقشے پر سمتِ شمال (North Arrow) کا نشان لگاتا ہے اور جگہ کو فکس کرتا ہے۔"
      },
      {
        stepNumber: 2,
        title: "Marking Key Positions with Index Letters (A, B, C, D)",
        titleUr: "حروفِ تہجی (A, B, C, D) سے مقامات کی نشاندہی",
        detail: "Point A: Where complainant stood, Point B: Where accused fired/stood, Point C: Where bullet shell recovered.",
        detailUr: "نقطہ A: جہاں مدعی کھڑا تھا، نقطہ B: جہاں ملزم تھا، نقطہ C: جہاں سے خول برآمد ہوا۔"
      },
      {
        stepNumber: 3,
        title: "Measuring Exact Foot Distances",
        titleUr: "قدموں اور گزوں میں درست فاصلے ناپنا",
        detail: "Distances between Point A and B measured with tape or paces and recorded in legend table.",
        detailUr: "نقطہ اے اور بی کا فاصلہ انچ ٹیپ سے ناپ کر انڈیکس نٹس میں لکھا جاتا ہے۔"
      },
      {
        stepNumber: 4,
        title: "Attestation by Witnesses & IO Signature",
        titleUr: "گواہوں کی تصدیق و تفتیشی کے دستخط",
        detail: "PWs verify their respective standing points marked on the plan.",
        detailUr: "گواہ اپنے کھڑے ہونے کے نقاط کی نقشے پر تصدیق کرتے ہیں۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "sp-legend",
        fieldName: "Legend Points (Indiqaats)",
        fieldNameUr: "انڈیکس اشاریہ (حواشی)",
        sampleValue: "Point A: Standing place of PW-1, Point B: Firing spot of Accused, Point C: Place where deceased fell",
        sampleValueUr: "نقطہ A: گواہ ۱ کی جگہ، نقطہ B: ملزم کی فائرنگ کی جگہ، نقطہ C: جہاں مقتول گرا",
        explanation: "Key explaining what each alphabetical letter signifies on the drawing.",
        explanationUr: "نقشے پر لکھے ہر حرف کی مکمل عدالتی تشریح۔"
      }
    ],

    commonMistakes: [
      {
        mistake: "Omitting the North Arrow or Incorrect Scale Ratio",
        mistakeUr: "سمتِ شمال (North Direction) کا نشان بھول جانا",
        impact: "Renders site plan ambiguous during cross-examination in court.",
        impactUr: "عدالتی جرح کے دوران نقشے کا رخ مشکوک ہو جاتا ہے۔",
        correctionTip: "Always draw a prominent North Arrow on the top right corner.",
        correctionTipUr: "نقشے کے دائیں کونے پر ہمیشہ سمتِ شمال کی تیر کا نشان بنائیں۔"
      }
    ],

    practicalTips: [
      "Scaled site plans (Naqsha Paimashi) made by Revenue Patwaris hold higher evidentiary value in murder trials than unscaled rough sketches."
    ],

    mcqs: [
      {
        id: "sp-mcq-1",
        question: "Why is an accurate Site Plan (Naqsha-e-Moqa) crucial in a criminal trial?",
        questionUr: "عدالتی ٹرائل میں درست نقشہ موقع (سائٹ پلان) کیوں اہمیت رکھتا ہے؟",
        options: ["To corroborate witness positions and line of sight", "For building construction approval", "Only for land disputes", "Not used in criminal courts"],
        optionsUr: ["گواہوں کے فاصلوں اور دیکھنے کی جگہ کو ثابت کرنے کے لیے", "صرف عمارت بنانے کے لیے", "صرف دیوانی مقدمات میں", "اس کی کوئی اہمیت نہیں"],
        answerIndex: 0,
        explanation: "Site plan tests whether eye-witnesses could actually see the incident from where they claimed to stand.",
        explanationUr: "نقشہ موقع سے ثابت ہوتا ہے کہ آیا گواہ واقعی اس فاصلے سے واقعہ دیکھ سکتے تھے یا نہیں۔"
      }
    ],

    relatedGuides: ["police-investigation"],
    relatedPoliceProcedure: "Police Rules Chapter 25 Rule 25.13 (Preparation of site plans)",
    relatedPoliceProcedureUr: "پولیس رولز باب ۲۵ قانون ۲۵.۱۳ (نقشہ موقع کی تیاری)",
    relatedCourtProcedure: "Site plan produced in Sessions Court as Exhibit (Ex. PB) during Patwari/IO testimony.",
    relatedCourtProcedureUr: "سیشن عدالت میں پٹواری یا تفتیشی کے بیان پر نقشہ موقع بطور نمائش پیش ہوتا ہے۔",
    keywords: ["Site Plan", "Naqsha Moqa", "Crime Scene Map", "Patwari", "Legend", "نقشہ موقع", "سائٹ پلان", "تفتیش"]
  },

  // 8. Inquest Report (Fard Surat-e-Haal)
  {
    id: "inquest-report",
    title: "Inquest Report / Fard Surat-e-Haal u/s 174 CrPC (Educational Sample)",
    titleUr: "فرد صورتِ حال / انکوائری رپورٹ زیرِ دفعہ 174 CrPC (تعلیمی نمونہ)",
    titleRomanUr: "Inquest Report / Fard Surat-e-Haal u/s 174 CrPC",
    category: "investigation",
    purpose: "Investigation report documenting apparent cause of death, body injuries, and physical marks in cases of unnatural or suspicious death.",
    purposeUr: "دفعہ 174 کے تحت غیر قدرتی یا مشکوک موت کے موقع پر لاش کی ظاہری حالت، چوٹوں اور موت کی بظاہر وجہ کی قانونی رپورٹ۔",
    purposeRomanUr: "Ghair kudrati maut par dead body ki surat-e-haal likhna.",
    whenUsed: "In suicide, murder, accident, or suspicious deaths before dispatching body for post-mortem.",
    whenUsedUr: "خودکشی، قتل، حادثہ یا حراستی موت کی صورت میں لاش کا پوسٹ مارٹم کروانے سے پہلے۔",
    whoPrepares: "Investigating Officer / Police Officer in presence of two or more respectable residents.",
    whoPreparesUr: "تفتیشی افسر بمع ۲ یا زائد معزز گواہانِ موقع۔",
    relevantLaw: "Section 174 Code of Criminal Procedure 1898 & Police Rules Chapter 25 Rule 25.35",
    relevantLawUr: "ضابطہ فوجداری دفعہ 174 اور پولیس رولز باب 25 قانون 25.35",
    relevantStatuteIds: ["crpc-sec-154", "police-rule-25-1"],

    sampleDocumentHeader: {
      officeTitle: "POLICE STATION CENTRAL - INQUEST & DEATH INVESTIGATION",
      officeTitleUr: "تھانہ سینٹرل - فرد صورتِ حال لاش (تعلیمی نمونہ)",
      formName: "FORM NO. 25.35(1) - INQUEST REPORT UNDER SECTION 174 CrPC",
      formNameUr: "فارم نمبر 25.35(1) - فرد صورتِ حال لاش زیرِ دفعہ 174 ضابطہ فوجداری",
      sampleReferenceNumber: "Inquest Report No. 12/2026"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Inspection of Deceased Body at Spot",
        titleUr: "موقع پر لاش کا ظاہری معائنہ",
        detail: "IO examines body position, clothing condition, blood stains, and rigor mortis stage.",
        detailUr: "تفتیشی افسر لاش کی پوزیشن، کپڑوں کی حالت، خون کے نشانات اور لاش کے اکڑاؤ کا معائنہ کرتا ہے۔"
      },
      {
        stepNumber: 2,
        title: "Cataloging Physical Injury Marks",
        titleUr: "جسم پر موجود زخموں کی فہرست بنانا",
        detail: "Entry of bullet entry/exit holes, ligature marks on neck, or blunt force bruises.",
        detailUr: "گولی کا زخم، گردن پر پھندے کے نشانات یا چوٹوں کے نشانات کو خانے وار رقم کرنا۔"
      },
      {
        stepNumber: 3,
        title: "Preparation of Dead Body Docket & Post-Mortem Request",
        titleUr: "ڈاکٹری چٹ اور پوسٹ مارٹم کی درخواست",
        detail: "Attaching Inquest Report with formal docket sent to Govt Hospital Autopsy Surgeon.",
        detailUr: "فرد صورتِ حال کو ڈاکٹری چٹ کے ساتھ منسلک کر کے لاش سرکاری ہسپتال پوسٹ مارٹم کے لیے روانہ کی جاتی ہے۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "ir-1",
        fieldName: "Apparent Cause of Death",
        fieldNameUr: "بظاہر وجہِ وفات",
        sampleValue: "Firearm entry wound on left chest leading to excessive blood loss",
        sampleValueUr: "بظاہر سینے پر گولی لگنے اور شدید خون بہنے سے موت واقع ہوئی",
        explanation: "Initial visual deduction by IO before medical autopsy findings.",
        explanationUr: "ڈاکٹری پوسٹ مارٹم سے پہلے تفتیشی کا بظاہر مشاہدہ۔"
      }
    ],

    commonMistakes: [
      {
        mistake: "Failing to note ligature mark angle in hanging suicide cases",
        mistakeUr: "پھندے کے نشان کا زاویہ نہ لکھنا",
        impact: "Confuses suicide vs strangulation murder theories in forensic trial.",
        impactUr: "خودکشی اور قتل میں تمیز کرنا عدالتی جرح میں دشوار ہو جاتا ہے۔",
        correctionTip: "Describe whether ligature mark is oblique (hanging) or horizontal (strangulation).",
        correctionTipUr: "ہمیشہ پھندے کے نشان کا ٹیڑھا یا سیدھا ہونا واضح درج کریں۔"
      }
    ],

    practicalTips: [
      "Post-Mortem Report prepared by Govt Medical Officer must be cross-checked with the initial Inquest Report."
    ],

    mcqs: [
      {
        id: "ir-mcq-1",
        question: "Under which section of CrPC does police conduct an Inquest Report on unnatural deaths?",
        questionUr: "غیر قدرتی اموات پر پولیس ضابطہ فوجداری کی کس دفعہ کے تحت فرد صورتِ حال (انکوائری) بناتی ہے؟",
        options: ["Section 174 CrPC", "Section 154 CrPC", "Section 103 CrPC", "Section 200 CrPC"],
        optionsUr: ["دفعہ 174 CrPC", "دفعہ 154 CrPC", "دفعہ 103 CrPC", "دفعہ 200 CrPC"],
        answerIndex: 0,
        explanation: "Section 174 CrPC empowers police to investigate unnatural, suicide, or accidental deaths.",
        explanationUr: "دفعہ 174 کے تحت غیر قدرتی یا ناگہانی اموات کا باقاعدہ معائنہ اور انکوائری رپورٹ تیار کی جاتی ہے۔"
      }
    ],

    relatedGuides: ["police-investigation"],
    relatedPoliceProcedure: "Police Rules Chapter 25 Rule 25.35 (Inquest proceedings)",
    relatedPoliceProcedureUr: "پولیس رولز باب ۲۵ قانون ۲۵.۳۵ (صورتِ حال لاش)",
    relatedCourtProcedure: "Inquest report produced alongside Autopsy Doctor testimony in trial court.",
    relatedCourtProcedureUr: "پوسٹ مارٹم ڈاکٹر کے بیان کے ساتھ انکوائری رپورٹ بطور ثبوت پیش ہوتی ہے۔",
    keywords: ["Inquest Report", "Fard Surat-e-Haal", "174 CrPC", "Post Mortem", "Autopsy", "فرد صورتِ حال", "انکوائری", "پوسٹ مارٹم"]
  },

  // 9. IO Opinion (Raye-e-Taftish)
  {
    id: "io-opinion",
    title: "Investigating Officer Opinion / Raye-e-Taftish (Educational Sample)",
    titleUr: "رائے تفتیشی افسر / نتیجہ تفتیش (تعلیمی نمونہ)",
    titleRomanUr: "Raye-e-Taftish / IO Legal Findings Opinion",
    category: "investigation",
    purpose: "The reasoned legal conclusion written by IO summarizing whether allegations are proved, false, or require discharge of accused.",
    purposeUr: "تفتیشی افسر کا مفصل اور باجواز نتیجہ کہ آیا ملزم کے خلاف جرم ثابت ہوتا ہے، کیس من گھڑت ہے یا ڈسچارج مستحق ہے۔",
    purposeRomanUr: "Taftish ke baad IO ka faisla aur raye.",
    whenUsed: "At the conclusion of case investigation prior to finalizing Challan or Cancellation Report.",
    whenUsedUr: "تفتیش کے اختتام پر چالان کی تیاری یا کیس منسوخی (Cancellation Report) سے پہلے۔",
    whoPrepares: "Investigating Officer (IO) and endorsed by Inspector Investigation / SHO.",
    whoPreparesUr: "تفتیشی افسر بمع توثیق ایس ایچ او۔",
    relevantLaw: "Police Rules 1934 Chapter 25 Rule 25.55 & CrPC Section 173",
    relevantLawUr: "پولیس رولز ۱۹۳۴ باب ۲۵ قانون ۲۵.۵۵ اور ضابطہ فوجداری دفعہ 173",
    relevantStatuteIds: ["crpc-sec-173", "police-rule-25-1"],

    sampleDocumentHeader: {
      officeTitle: "POLICE STATION CENTRAL - INVESTIGATION FINDINGS",
      officeTitleUr: "شعبہ تفتیش - رائے تفتیشی افسر (تعلیمی نمونہ)",
      formName: "INVESTIGATING OFFICER OPINION & FINDINGS MEMO",
      formNameUr: "رائے تفتیشی افسر / نتیجہ تفتیش مقدمہ نمبر 102/2026",
      sampleReferenceNumber: "IO Opinion in FIR No. 102/2026"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Synthesizing Documentary & Oral Evidence",
        titleUr: "تحریری اور زبانی شواہد کا جائزہ",
        detail: "IO weighs eye-witness statements, alibi proof, and forensic lab results.",
        detailUr: "تفتیشی افسر تمام گواہوں کے بیانات اور فارنزک رپورٹس کا موازنہ کرتا ہے۔"
      },
      {
        stepNumber: 2,
        title: "Drafting Reasoned Finding (Gumshuda / Proved / False)",
        titleUr: "دلیل کے ساتھ حتمی رائے کا تحریر کرنا",
        detail: "Concludes if offense is proved under relevant PPC sections.",
        detailUr: "واضح وجوہات کے ساتھ لکھا جاتا ہے کہ جرم ثابت ہوتا ہے یا ملزم بے گناہ ہے۔"
      },
      {
        stepNumber: 3,
        title: "Submission to Public Prosecutor for Legal Advice",
        titleUr: "سرکاری وکیل کو برائے قانونی مشورہ ارسال",
        detail: "Prosecutor reviews IO opinion to ensure it meets legal standards for trial success.",
        detailUr: "پراسیکیوٹر دیکھتا ہے کہ آیا رائے قانونی تقاضوں کے مطابق ہے۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "io-op",
        fieldName: "Final Conclusion & Recommended Action",
        fieldNameUr: "حتمی نتیجہ و سفارشات",
        sampleValue: "Accused A found guilty u/s 380 PPC based on recovery. Accused B found innocent (Alibi confirmed).",
        sampleValueUr: "ملزم 'الف' کے خلاف برآمدگی کی بنیاد پر جرم ثابت ہوا۔ ملزم 'ب' موقع پر عدم موجودگی کے باعث بے گناہ پایا گیا۔",
        explanation: "Formal conclusion driving court prosecution or discharge.",
        explanationUr: "حتمی عدالتی چالان کی بنیاد بننے والا فیصلہ۔"
      }
    ],

    commonMistakes: [
      {
        mistake: "Writing ambiguous or contradictory opinions without supporting evidence",
        mistakeUr: "بغیر ثبوت کے مبہم یا متضاد رائے درج کرنا",
        impact: "Destroys prosecution case during trial court scrutiny.",
        impactUr: "عدالت میں پراسیکیوشن کا کیس باطل ہو سکتا ہے۔",
        correctionTip: "Link every conclusion to specific physical recovery, call detail record (CDR), or witness statement.",
        correctionTipUr: "ہر نتیجے کا کسی گواہی، برآمدگی یا فارنزک ثبوت سے تعلق جوڑیں۔"
      }
    ],

    practicalTips: [
      "Courts are not strictly bound by IO opinion, but rely on the underlying evidence appended with Challan."
    ],

    mcqs: [
      {
        id: "io-mcq-1",
        question: "Is a trial judge bound to accept the opinion of the Police Investigating Officer (IO)?",
        questionUr: "کیا ٹرائل جج تفتیشی افسر (IO) کی رائے ماننے کا پابند ہوتا ہے؟",
        options: ["No, judge evaluates evidence independently", "Yes, judge must follow IO decision", "Only in traffic cases", "Only if SHO approves"],
        optionsUr: ["نہیں، جج ثبوتوں کا خودمختار جائزہ لیتا ہے", "جی ہاں، جج پابند ہے", "صرف ٹریفک مقدمات میں", "صرف ایس ایچ او کی توثیق پر"],
        answerIndex: 0,
        explanation: "The court applies its independent judicial mind to evidence; IO opinion is merely investigative recommendation.",
        explanationUr: "عدالت از خود تمام ثبوتوں کی جانچ کرتی ہے، تفتیشی کی رائے محض ایک غیر حتمی مشورہ ہوتی ہے۔"
      }
    ],

    relatedGuides: ["police-investigation"],
    relatedPoliceProcedure: "Police Rules Chapter 25 Rule 25.55 (Completion of investigation & report writing)",
    relatedPoliceProcedureUr: "پولیس رولز باب ۲۵ قانون ۲۵.۵۵ (تفتیش کے نتیجے کی تحریر)",
    relatedCourtProcedure: "Judicial Magistrate examines IO opinion when considering discharge of innocent accused.",
    relatedCourtProcedureUr: "مجسٹریٹ بے گناہ ملزم کے ڈسچارج پر غور کرتے وقت رائے کا جائزہ لیتا ہے۔",
    keywords: ["IO Opinion", "Raye Taftish", "Findings", "Investigation Report", "Discharge", "رائے تفتیشی", "نتیجہ تفتیش"]
  },

  // 10. Medical Request (Ruka / MLC Docket)
  {
    id: "medical-request",
    title: "Medical Examination Request / MLC Docket (Educational Sample)",
    titleUr: "ڈاکٹری چٹ / ایم ایل سی برائے طبی معائنہ (تعلیمی نمونہ)",
    titleRomanUr: "Medical Request / MLC Docket / Ruka",
    category: "evidence",
    purpose: "Official police docket sent to Government Hospital Medico-Legal Officer (MLO) requesting examination of injured victim/accused.",
    purposeUr: "مضروب (متاثرہ شخص) یا ملزم کا سرکاری ہسپتال کے ایم ایل او (MLO) سے معائنہ و میڈیکو لیگل سرٹیفکیٹ حاصل کرنے کا دفتری فارم۔",
    purposeRomanUr: "Mazroob ka sarkari hospital se doctri examination karوانا.",
    whenUsed: "Immediately upon reporting of physical assault, hurt, injury, or sexual violence offenses.",
    whenUsedUr: "جسمانی تشدد، لڑائی جھگڑے، زخم یا جنسی زیادتی کی شکایت ملتے ہی۔",
    whoPrepares: "Police Moharrir or Duty Officer at Police Station.",
    whoPreparesUr: "تھانے کا محرر یا ڈیوٹی افسر۔",
    relevantLaw: "Police Rules 1934 Chapter 25 Rule 25.22 & PPC Hurt Sections (Sec 332 to 337)",
    relevantLawUr: "پولیس رولز ۱۹۳۴ باب ۲۵ قانون ۲۵.۲۲ اور تعزیراتِ پاکستان دفعاتِ ضرر (332 تا 337)",
    relevantStatuteIds: ["crpc-sec-154", "police-rule-25-1"],

    sampleDocumentHeader: {
      officeTitle: "POLICE STATION CENTRAL - MEDICO-LEGAL SECTION",
      officeTitleUr: "تھانہ سینٹرل - شعبہ میڈیکو لیگل (تعلیمی نمونہ)",
      formName: "FORM OF INJURY EXAMINATION DOCKET (RUKA MEDICAL)",
      formNameUr: "ڈاکٹری چٹ / فارم درخواست معائنہ مصدوم و مضروب",
      sampleReferenceNumber: "Medical Docket No. 88/2026"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Issuance of Police Docket (Ruka)",
        titleUr: "پولیس چٹ (رقعہ) کا اجرا",
        detail: "Moharrir fills injured person's details and sends them along with Constable to Govt Hospital.",
        detailUr: "محرر مضروب کی تفصیلات درج کر کے پولیس ملازم کے ہمراہ ہسپتال بھیجتا ہے۔"
      },
      {
        stepNumber: 2,
        title: "Examination by Medico-Legal Officer (MLO)",
        titleUr: "ایم ایل او ڈاکٹر کا معائنہ",
        detail: "Doctor measures injury dimensions, type of weapon used (sharp/blunt), and issues preliminary MLC.",
        detailUr: "ڈاکٹر زخم کا سائز، ضرب کی قسم (تیز دھار / کہند) اور ابتدائی میڈیکل سرٹیفکیٹ جاری کرتا ہے۔"
      },
      {
        stepNumber: 3,
        title: "Final Opinion & Penal Section Application",
        titleUr: "حتمی ڈاکٹری رائے اور تعزیری دفعہ کا تعین",
        detail: "X-Ray / CT Scan results confirm bone fractures (Shajjah / Jaifah), enabling precise PPC penal sectioning.",
        detailUr: "ایکسرے یا سٹی اسکین کے بعد ہڈی ٹوٹنے کی تصدیق پر تعزیراتِ پاکستان کی باقاعدہ دفعہ لگائی جاتی ہے۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "mr-1",
        fieldName: "Details of Injured Person & Identified Injuries",
        fieldNameUr: "تفصیل مضروب و چوٹ کا ظاہری مقام",
        sampleValue: "Victim Zahid, Lacerated wound on scalp (3cm x 1cm), Bleeding present",
        sampleValueUr: "مضروب زاہد، سر پر ۳ سینٹی میٹر کا گہرا زخم، خون جاری",
        explanation: "Initial injury notes recorded by police before MLO detailed report.",
        explanationUr: "پولیس کا ابتدائی ظاہری چوٹ کا اندراج۔"
      }
    ],

    commonMistakes: [
      {
        mistake: "Delaying medical docket issuance after violent incident",
        mistakeUr: "تشدد کے بعد ڈاکٹری چٹ جاری کرنے میں تاخیر کرنا",
        impact: "Allows injury marks to heal, weakening PPC Hurt sections (Shajjah/Jurh) in court.",
        impactUr: "زخم مندمل ہونے سے عدالتی کیس کمزور ہو جاتا ہے۔",
        correctionTip: "Issue medical docket immediately prior to detailed statement recording.",
        correctionTipUr: "معائنہ کے لیے فوری ڈاکٹری چٹ جاری کریں۔"
      }
    ],

    practicalTips: [
      "Final Medico-Legal Certificate (MLC) dictates whether offense is bailable or non-bailable under PPC Sections 337-A to 337-L."
    ],

    mcqs: [
      {
        id: "mr-mcq-1",
        question: "Who issues the official Medico-Legal Certificate (MLC) for injured persons in criminal cases?",
        questionUr: "فوجداری مقدمات میں مضروب کا باقاعدہ میڈیکو لیگل سرٹیفکیٹ (MLC) کون جاری کرتا ہے؟",
        options: ["Government Medico-Legal Officer (MLO) / Doctor", "Police Station Moharrir", "Private clinic compounder", "Judicial Magistrate"],
        optionsUr: ["سرکاری میڈیکو لیگل افسر / ڈاکٹر", "تھانہ محرر", "پرائیویٹ کلینک کا عملہ", "جوڈیشل مجسٹریٹ"],
        answerIndex: 0,
        explanation: "Only a designated Government Hospital MLO is legally authorized to issue admissible MLCs.",
        explanationUr: "صرف مجاز سرکاری ہسپتال کا ایم ایل او ہی عدالتی قابلِ قبول میڈیکل سرٹیفکیٹ جاری کر سکتا ہے۔"
      }
    ],

    relatedGuides: ["police-investigation"],
    relatedPoliceProcedure: "Police Rules Chapter 25 Rule 25.22 (Medical Examination Dockets)",
    relatedPoliceProcedureUr: "پولیس رولز باب ۲۵ قانون ۲۵.۲۲ (ڈاکٹری چٹ کے قواعد)",
    relatedCourtProcedure: "MLO doctor appears in court as Expert Witness under QSO Article 59.",
    relatedCourtProcedureUr: "ایم ایل او ڈاکٹر عدالت میں بطور ماہر گواہ بیان قلمبند کرواتا ہے۔",
    keywords: ["Medical Request", "MLC", "Ruka Medical", "Medico Legal Officer", "Injuries", "PPC Hurt", "ڈاکٹری چٹ", "ایم ایل سی", "ضرربازی"]
  },

  // 11. Remand Papers (Iltemas-e-Remand)
  {
    id: "remand-papers",
    title: "Remand Application / Iltemas-e-Remand u/s 167 CrPC (Educational Sample)",
    titleUr: "درخواست جسمانی / جوڈیشل ریمانڈ زیرِ دفعہ 167 CrPC (تعلیمی نمونہ)",
    titleRomanUr: "Remand Papers / Physical & Judicial Remand u/s 167 CrPC",
    category: "custody",
    purpose: "Formal application presented to Judicial Magistrate seeking physical police custody or judicial jail custody u/s 167 CrPC.",
    purposeUr: "دفعہ 167 کے تحت علاقہ مجسٹریٹ سے ملزم کے جسمانی ریمانڈ (تفتیش کے لیے پولیس حراست) یا جوڈیشل ریمانڈ (جیل) کا باقاعدہ اصرار۔",
    purposeRomanUr: "Adalat se Mulzim ka jismani ya judicial remand lena.",
    whenUsed: "Within 24 hours of suspect arrest if investigation cannot be completed within 24 hours.",
    whenUsedUr: "گرفتاری کے ۲۴ گھنٹوں کے اندر اگر تفتیش مکمل نہ ہوئی ہو۔",
    whoPrepares: "Investigating Officer (IO).",
    whoPreparesUr: "تفتیشی افسر (IO)۔",
    relevantLaw: "Section 167 & Section 61 Code of Criminal Procedure 1898 & High Court Rules & Orders",
    relevantLawUr: "ضابطہ فوجداری دفعات 167 و 61 اور ہائی کورٹ رولز و آرڈرز",
    relevantStatuteIds: ["crpc-sec-167", "crpc-sec-61"],

    sampleDocumentHeader: {
      officeTitle: "IN THE COURT OF AREA JUDICIAL MAGISTRATE",
      officeTitleUr: "عدالت جناب علاقہ جوڈیشل مجسٹریٹ صاحب (تعلیمی نمونہ)",
      formName: "APPLICATION FOR PHYSICAL CUSTODY / REMAND UNDER SEC 167 CrPC",
      formNameUr: "درخواست استدعا برائے حصولِ جسمانی ریمانڈ ملزم زیرِ دفعہ 167 CrPC",
      sampleReferenceNumber: "Remand Docket in FIR No. 102/2026"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Production of Accused in Court within 24 Hours",
        titleUr: "۲۴ گھنٹے میں ملزم کی روبرو عدالت پیشی",
        detail: "Accused physically brought before Magistrate along with copies of Zimni diaries.",
        detailUr: "ملزم کو باضابطہ حراست میں عدالتی کارروائی کے لیے پیش کیا جاتا ہے۔"
      },
      {
        stepNumber: 2,
        title: "Grounds Specification for Physical Remand",
        titleUr: "جسمانی ریمانڈ کے مضبوط دلائل کی تحریر",
        detail: "IO details why custody is needed (e.g. weapon recovery, co-accused arrest, blood sample).",
        detailUr: "تفتیشی لکھتا ہے کہ کس مقصد (مثلاً آلہ قتل برآمدگی یا شریک ملزم کی نشاندہی) کے لیے حراست درکار ہے۔"
      },
      {
        stepNumber: 3,
        title: "Magistrate Judicial Order & Physical Health Verification",
        titleUr: "مجسٹریٹ کا باقاعدہ حکم نامہ و صحت کا معائنہ",
        detail: "Magistrate asks accused about torture, checks health, and grants specified days (max 14/15 days total).",
        detailUr: "مجسٹریٹ ملزم سے تشدد کے بارے میں دریافت کرتا ہے اور محدود ایام کا ریمانڈ منظور کرتا ہے۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "ra-1",
        fieldName: "Specific Grounds for Physical Remand",
        fieldNameUr: "وجوہات برائے جسمانی ریمانڈ",
        sampleValue: "1. Recovery of stolen cash. 2. Arrest of co-accused Absconder B. 3. Photogrammetry test.",
        sampleValueUr: "۱. مسروقہ رقم کی برآمدگی۔ ۲. روپوش شریک ملزم کی گرفتاری۔ ۳. نادرا بائیو میٹرک تصدیق۔",
        explanation: "Concrete legal justification preventing arbitrary detention.",
        explanationUr: "ٹھوس قانونی وجوہات جو بلاجواز حراست کو روکتی ہیں۔"
      }
    ],

    commonMistakes: [
      {
        mistake: "Requesting Physical Remand on Mechanical Grounds without Zimni Entries",
        mistakeUr: "ضمنی لکھے بغیر روایتی بنیادوں پر جسمانی ریمانڈ مانگنا",
        impact: "Magistrates refuse physical remand and send accused directly to judicial jail lockup.",
        impactUr: "مجسٹریٹ جسمانی ریمانڈ مسترد کر کے ملزم کو جوڈیشل پر جیل بھیج دیتا ہے۔",
        correctionTip: "Always attach updated Zimnis showing progress made in previous remand period.",
        correctionTipUr: "ضمنیوں میں پچھلے ریمانڈ کی باقاعدہ تفتیشی پیشرفت دکھائیں۔"
      }
    ],

    practicalTips: [
      "Total physical remand cannot exceed 14 days (or 15 days in certain special laws) in aggregate before Magistrate."
    ],

    mcqs: [
      {
        id: "ra-mcq-1",
        question: "What is the maximum aggregate limit for physical police remand before a Magistrate under Section 167 CrPC?",
        questionUr: "دفعہ 167 CrPC کے تحت مجسٹریٹ کے پاس پولیس جسمانی ریمانڈ کی کل حتمی حد کتنی ہے؟",
        options: ["14 Days (or 15 days total)", "30 Days", "60 Days", "Unlimited"],
        optionsUr: ["۱۴ ايام (یا کل ۱۵ دن)", "۳۰ ایام", "۶۰ ایام", "نامحدود"],
        answerIndex: 0,
        explanation: "Section 167(2) CrPC restricts total police custody to a maximum period of 15 days in the aggregate.",
        explanationUr: "دفعہ 167(2) کے تحت مجموعی طور پر ۱۵ دن سے زیادہ پولیس ریمانڈ نہیں دیا جا سکتا۔"
      }
    ],

    relatedGuides: ["bail", "police-investigation"],
    relatedPoliceProcedure: "Police Rules Chapter 26 (Remand applications and Magistrate escort)",
    relatedPoliceProcedureUr: "پولیس رولز باب ۲۶ (ریمانڈ کی درخواست اور عدالتی پیشی)",
    relatedCourtProcedure: "Magistrate records formal order in Order Sheet approving or rejecting remand.",
    relatedCourtProcedureUr: "مجسٹریٹ آرڈر شیٹ میں ریمانڈ کا معقول حکم تحریر کرتا ہے۔",
    keywords: ["Remand", "Physical Remand", "Judicial Remand", "167 CrPC", "Magistrate", "Jail", "ریمانڈ", "جسمانی ریمانڈ", "جوڈیشل"]
  },

  // 12. Court File Structure (Adalti Misl)
  {
    id: "court-file",
    title: "Court Trial File Structure / Adalti File (Educational Sample)",
    titleUr: "عدالتی فائل کا ڈھانچہ اور ترتیب (تعلیمی نمونہ)",
    titleRomanUr: "Court File Structure / Adalti Misl Layout",
    category: "court_submission",
    purpose: "Educational breakdown of how a trial court organizes the official judicial record (Part A & Part B Misl) during trial.",
    purposeUr: "ٹرائل کے دوران عدالتی کیس فائل (مثلِ الف و مثلِ ب) کو منظم کرنے کا باقاعدہ قانونی طریقہ کار۔",
    purposeRomanUr: "Adalat mein trial file tayar karne ka tareeqa.",
    whenUsed: "Organized by Court Reader / Moharrir upon receipt of Challan and maintained till judgment.",
    whenUsedUr: "چالان کی موصولی سے فیصلے تک عدالتی اہلکار کے ذریعے مرتب کردہ۔",
    whoPrepares: "Court Reader / Stenographer under supervision of Presiding Judge.",
    whoPreparesUr: "عدالتی محرر / ریڈر زیرِ نگرانی فاضل جج۔",
    relevantLaw: "High Court Rules & Orders Volume III & Code of Criminal Procedure",
    relevantLawUr: "ہائی کورٹ رولز و آرڈرز جلد ۳ اور ضابطہ فوجداری",
    relevantStatuteIds: ["crpc-sec-173", "crpc-sec-241"],

    sampleDocumentHeader: {
      officeTitle: "IN THE SESSIONS COURT / MAGISTRATE COURT",
      officeTitleUr: "عدالتِ عالیہ / عدالت سیشن جج / مجسٹریٹ (تعلیمی نمونہ)",
      formName: "JUDICIAL COURT FILE STRUCTURE (PART A & B)",
      formNameUr: "عدالتی مِثلِ مقدمہ - فارمیٹ انڈیکس",
      sampleReferenceNumber: "Trial Case No. 102/2026"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Part A (Misl-A): Primary Judicial Record",
        titleUr: "مثلِ الف: بنیادی عدالتی ریکارڈ",
        detail: "Contains FIR, Order Sheets (Fard Hukm), Charge Sheet (Fard-e-Jurm), Deposition of Witnesses (PW Statements), Accused 342 CrPC statement, and Final Judgment.",
        detailUr: "ایف آئی آر، آرڈر شیٹ، فردِ جرم، گواہوں کے بیانات، ملزم کا بیان زیر دفعہ 342 اور حتمی فیصلہ۔"
      },
      {
        stepNumber: 2,
        title: "Part B (Misl-B): Secondary Workings & Notices",
        titleUr: "مثلِ ب: ثانوی نوٹسز و ضمانتی مچلکے",
        detail: "Contains process server reports, summons, bail bonds, and routine applications.",
        detailUr: "سمنز کی تعمیلی رپورٹس، روبکار، ضمانتی مچلکے اور متفرق درخواستیں۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "cf-1",
        fieldName: "Order Sheet (Fard-e-Hukm)",
        fieldNameUr: "فردِ حکم / آرڈر شیٹ",
        sampleValue: "15-Mar-2026: Accused produced. Copy of Challan supplied. Adjourned to 22-Mar for Charge.",
        sampleValueUr: "۱۵ مارچ ۲۰۲۶: ملزم روبہ رو پیش۔ نقولِ چالان فراہم۔ آئندہ تاریخ ۲۲ مارچ برائے فردِ جرم۔",
        explanation: "Running diary signed by Judge recording every court order.",
        explanationUr: "فاضل جج کی دستخط شدہ لائیو عدالتی ڈائری۔"
      }
    ],

    commonMistakes: [
      {
        mistake: "Mixing exhibit documents into Part B instead of main Part A Misl",
        mistakeUr: "نمائش شدہ ثبوتوں کو غیر متعلقہ فائلوں میں رکھنا",
        impact: "Causes confusion during High Court appeal hearings.",
        impactUr: "ہائی کورٹ میں اپیل کی سماعت کے وقت رکاوٹ بنتا ہے۔",
        correctionTip: "Keep all marked Exhibits (Ex. P1, Ex. PA) bound in Part A.",
        correctionTipUr: "تمام نمائش شدہ شواہد کو مثلِ الف کا حصہ بنائیں۔"
      }
    ],

    practicalTips: [
      "Under High Court Rules, Part A is preserved permanently in judicial record room, while Part B is destroyed after statutory period."
    ],

    mcqs: [
      {
        id: "cf-mcq-1",
        question: "Which component of the Judicial Court File contains the Judge's running daily orders?",
        questionUr: "عدالتی فائل کے کس حصے میں فاضل جج کے روزمرہ کے احکامات درج ہوتے ہیں؟",
        options: ["Order Sheet (Fard-e-Hukm)", "Police Diary", "Bail Bond", "Recovery Memo"],
        optionsUr: ["آرڈر شیٹ (فردِ حکم)", "پولیس ڈائری", "ضمانت نامہ", "فردِ مقبوضگی"],
        answerIndex: 0,
        explanation: "The Order Sheet is the official running judicial log signed by the presiding judge on every hearing.",
        explanationUr: "آرڈر شیٹ ہر تاریخِ پیشی پر جج کا دستخط شدہ باقاعدہ قانونی ریکارڈ ہوتا ہے۔"
      }
    ],

    relatedGuides: ["court-process"],
    relatedPoliceProcedure: "Police Moharrir hands over Misl to Court Moharrir against receipt.",
    relatedPoliceProcedureUr: "تھانہ محرر عدالتی محرر کو وصولی کے بدلے فائل دیتا ہے۔",
    relatedCourtProcedure: "High Court Rules Volume III governs court file classification.",
    relatedCourtProcedureUr: "ہائی کورٹ رولز جلد ۳ عدالتی ریکارڈ کی ترتیب کو کنٹرول کرتی ہے۔",
    keywords: ["Court File", "Adalti Misl", "Order Sheet", "Part A", "Part B", "Fard Hukm", "عدالتی فائل", "آرڈر شیٹ", "مثلِ الف"]
  },

  // 13. Investigation Workflow
  {
    id: "investigation-flow",
    title: "Investigation Workflow & Evidence Collection Guide (Educational Sample)",
    titleUr: "طریقہ کارِ تفتیش و جمع آوری شواہد (تعلیمی نمونہ)",
    titleRomanUr: "Investigation Workflow & Evidence Gathering Rules",
    category: "investigation",
    purpose: "Comprehensive educational flowchart and guide explaining standard operating procedures for criminal investigation in Pakistan.",
    purposeUr: "پاکستان میں پولیس تفتیش اور جمع آوریِ شواہد کا مرحلہ وار اور منظم باقاعدہ طریقہ کار۔",
    purposeRomanUr: "Pakistan mein police taftish ka marhalawar tareeqa.",
    whenUsed: "Followed continuously by Investigating Officers throughout every criminal case.",
    whenUsedUr: "تمام فوجداری مقدمات کی تفتیش کے دوران۔",
    whoPrepares: "Investigating Officer under oversight of DSP / SP Investigation.",
    whoPreparesUr: "تفتیشی افسر زیرِ نگرانی ایس پی تفتیش۔",
    relevantLaw: "Police Rules 1934 Chapter 25 & Code of Criminal Procedure 1898",
    relevantLawUr: "پولیس رولز ۱۹۳۴ باب ۲۵ اور ضابطہ فوجداری ۱۸۹۸",
    relevantStatuteIds: ["crpc-sec-154", "crpc-sec-173", "police-rule-25-1"],

    sampleDocumentHeader: {
      officeTitle: "PUNJAB / SINDH / KP / BALOCHISTAN POLICE - INVESTIGATION MANUAL",
      officeTitleUr: "پولیس شعبہ تفتیش - باقاعدہ رہنما ڈائریکٹری (تعلیمی ماڈل)",
      formName: "STANDARD OPERATING PROCEDURE (SOP) FOR CRIMINAL INVESTIGATION",
      formNameUr: "معیاری طریقہ کارِ تفتیش و اخذ شواہد",
      sampleReferenceNumber: "SOP-INV-2026 (EDUCATIONAL)"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Immediate Crime Scene Preservation",
        titleUr: "موقعِ واردات کا سدرنگ / باؤنڈری قائم کرنا",
        detail: "Cordoning off crime scene with yellow tape to prevent evidence contamination by public.",
        detailUr: "پیلی ٹیپ سے موقع کو گھیرا بنانا تاکہ شواہد ضائع نہ ہوں۔"
      },
      {
        stepNumber: 2,
        title: "Forensic Evidence Lifting (PFSA / Crime Scene Unit)",
        titleUr: "فارنزک شواہد کا سائنسی اکٹھا (PFSA)",
        detail: "Collecting blood samples, finger prints, bullet casings, and DNA swabs in sterile bags.",
        detailUr: "خون، فنگر پرنٹس، خول اور ڈی این اے کے نمونے محفوظ کرنا۔"
      },
      {
        stepNumber: 3,
        title: "Witness Examination u/s 161 CrPC & Call Detail Record (CDR)",
        titleUr: "گواہوں کے بیانات اور موبائل سی ڈی آر",
        detail: "Recording 161 CrPC statements and obtaining geo-fencing and CDR from mobile telecos.",
        detailUr: "دفعہ 161 کے بیانات اور جیو فینسنگ / موبائل کال ریکارڈ حاصل کرنا۔"
      },
      {
        stepNumber: 4,
        title: "Arrest, Interrogation, Disclosure & Recovery",
        titleUr: "گرفتاری، تفتیش، انکشاف اور برآمدگی",
        detail: "Apprehending suspect, obtaining remand u/s 167 CrPC, and recovering weapon u/s 103 CrPC.",
        detailUr: "ملزم کو گرفتار کر کے ریمانڈ لینا اور نشان دہی پر آلہ برآمد کرنا۔"
      },
      {
        stepNumber: 5,
        title: "Final Case Evaluation & Challan u/s 173 CrPC",
        titleUr: "حتمی جائزہ اور چالان کی روانگی",
        detail: "Reviewing all evidence with Prosecutor and submitting final 173 CrPC Challan to trial court.",
        detailUr: "پراسیکیوٹر کے ساتھ شواہد کی جانچ کر کے عدالت میں چالان داخل کرنا۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "if-1",
        fieldName: "Chain of Custody (Amanat Malkhana Log)",
        fieldNameUr: "شواہد کی محفوظ منتقلی (چین آف کسٹڈی)",
        sampleValue: "Seized from spot -> Deposited in Malkhana Reg 19 -> Delivered to Forensic Lab -> Received back",
        sampleValueUr: "موقع سے قبضہ -> مالخانہ رجسٹر ۱۹ -> فارنزک لیب روانگی -> واپسی عدالتی نمائش",
        explanation: "Unbroken chain proving evidence was never tampered with.",
        explanationUr: "ناقابلِ تردید ریکارڈ کہ ثبوت کے ساتھ کوئی چھیڑ چھاڑ نہیں ہوئی۔"
      }
    ],

    commonMistakes: [
      {
        mistake: "Breaking the Chain of Custody for Forensic Evidence",
        mistakeUr: "فارنزک ثبوت کی چین آف کسٹڈی توڑ دینا",
        impact: "PFSA report declared inadmissible if dispatch delays exceed statutory timeframe.",
        impactUr: "تاخیر کی صورت میں فارنزک رپورٹ عدالت میں مسترد ہو سکتی ہے۔",
        correctionTip: "Send physical evidence to Forensic Lab within 48-72 hours max.",
        correctionTipUr: "شواہد ۴۸ سے ۷۲ گھنٹوں کے اندر فارنزک لیبارٹری بھجوائیں۔"
      }
    ],

    practicalTips: [
      "Modern investigations heavily rely on Digital Forensics (CDR, CCTV Footage, WhatsApp Data) corroborated by physical recoveries."
    ],

    mcqs: [
      {
        id: "if-mcq-1",
        question: "What is 'Chain of Custody' in a criminal investigation?",
        questionUr: "فوجداری تفتیش میں 'چین آف کسٹڈی' (Chain of Custody) کا کیا مطلب ہے؟",
        options: ["Chronological record tracking evidence handling from scene to court", "A metal chain used to tie suspects", "A police rank title", "Court room seating arrangement"],
        optionsUr: ["موقع سے عدالت تک شواہد کی محفوظ سنبھال کا تسلسل", "ملزم کو باندھنے کی زنجیر", "پولیس کا ایک عہدہ", "عدالت میں بیٹھنے کی ترتیب"],
        answerIndex: 0,
        explanation: "Chain of custody proves evidence produced in court is identical to what was seized at crime scene.",
        explanationUr: "اس سے ثابت ہوتا ہے کہ عدالت میں پیش مال وہی ہے جو موقع سے برآمد ہوا تھا۔"
      }
    ],

    relatedGuides: ["police-investigation"],
    relatedPoliceProcedure: "Police Rules Chapter 25 (Standard procedures for investigation)",
    relatedPoliceProcedureUr: "پولیس رولز باب ۲۵ (تفتیشی طریقہ کار)",
    relatedCourtProcedure: "Prosecutor proves Chain of Custody by examining Moharrir and Parcel Carrier in court.",
    relatedCourtProcedureUr: "پراسیکیوٹر عدالت میں محرر اور پارسل لے جانے والے کا بیان قلمبند کرواتا ہے۔",
    keywords: ["Investigation Workflow", "Evidence Collection", "Chain of Custody", "CDR", "PFSA", "SOP", "طریقہ کارِ تفتیش", "شواہد", "فارنزک"]
  },

  // 14. Daily Office Work (Roznamcha / Rozmarrah Work)
  {
    id: "daily-office-work",
    title: "Police Station Daily Office Work & Roznamcha (Educational Sample)",
    titleUr: "تھانہ روزنامچہ اور روزمرہ دفتری امور (تعلیمی نمونہ)",
    titleRomanUr: "Roznamcha / Station Diary & Daily Office Registers",
    category: "office_work",
    purpose: "Documents the 24/7 official running log (Roznamcha Register No. II u/s 44 Police Act) tracking all station activities, officer departures, and non-cognizable reports.",
    purposeUr: "پولیس ایکٹ کی دفعہ 44 کے تحت تھانے کی ۲۴ گھنٹے کی ڈائری (روزنامچہ رجسٹر نمبر ۲) جس میں ہر افسر کی آمد و رفت اور دفتری امور درج ہوتے ہیں۔",
    purposeRomanUr: "Thana Roznamcha aur rozmarrah daftari kaam.",
    whenUsed: "Maintained round-the-clock continuously at every police station.",
    whenUsedUr: "ہر تھانے میں ۲۴ گھنٹے مسلسل لائیو درج ہونے والا رجسٹر۔",
    whoPrepares: "Station Moharrir (Head Constable / ASI).",
    whoPreparesUr: "تھانہ محرر (ہیڈ کانسٹیبل / اے ایس آئی)۔",
    relevantLaw: "Section 44 Police Act 1861 & Police Rules Chapter 22 Rule 22.48",
    relevantLawUr: "پولیس ایکٹ ۱۸۶۱ دفعہ 44 اور پولیس رولز باب ۲۲ قانون ۲۲.۴۸",
    relevantStatuteIds: ["police-rule-24-1", "crpc-sec-154"],

    sampleDocumentHeader: {
      officeTitle: "POLICE STATION CENTRAL - STATION DIARY",
      officeTitleUr: "تھانہ سینٹرل - روزنامچہ عام (تعلیمی نمونہ)",
      formName: "FORM NO. 22.48 - ROZNAMCHA REGISTER NO. II",
      formNameUr: "فارم نمبر 22.48 - روزنامچہ عام (رجسٹر نمبر ۲)",
      sampleReferenceNumber: "Rapat No. 14 dated 15-Mar-2026"
    },

    stepByStepExplanation: [
      {
        stepNumber: 1,
        title: "Opening Rapat at midnight (00:01 Hours)",
        titleUr: "آدھی رات (۰۰:۰۱ بجے) کی پہلی رپورٹ کا اندراج",
        detail: "First entry opening the new day, listing officers on duty, lockup strength, and arms in kot.",
        detailUr: "نئے دن کی شروعات، ڈیوٹی پر موجود عملہ، حوالات کے قیدی اور کوت کے اسلحے کی گنتی۔"
      },
      {
        stepNumber: 2,
        title: "Recording Departure / Arrival (Rapat Ravangi / Amad)",
        titleUr: "افسران کی روانگی و آمد کا باقاعدہ اندراج",
        detail: "Every officer leaving station records purpose, destination, vehicle no, and time.",
        detailUr: "تھانے سے نکلنے والے ہر پولیس اہلکار کا مقصد، گاڑی نمبر اور وقت کا باقاعدہ اندراج۔"
      },
      {
        stepNumber: 3,
        title: "Non-Cognizable Complaints (NCR / Report) Entry u/s 155 CrPC",
        titleUr: "غیر قابلِ دست اندازی درخواستوں کی رپورٹ (دفعہ 155)",
        detail: "Minor disputes, lost CNIC/documents, or non-cognizable matters logged in Roznamcha.",
        detailUr: "معمولی جھگڑے، شناختی کارڈ کی گمشدگی کی رپورٹیں روزنامچہ میں درج ہوتی ہیں۔"
      }
    ],

    sampleFields: [
      {
        fieldId: "rw-1",
        fieldName: "Rapat Title & Timestamp",
        fieldNameUr: "سرخی رپورٹ و وقت",
        sampleValue: "Rapat No. 18: Departure of IO Sub-Inspector Tariq for Crime Scene (14:15 Hrs)",
        sampleValueUr: "رپورٹ نمبر ۱۸: روانگی تفتیشی سب انسپکٹر طارق برائے موقع معائنہ (۱۴:۱۵ بجے)",
        explanation: "Continuous chronological log entry.",
        explanationUr: "تھانے کی لائیو ٹائم اسٹیمپڈ رپورٹ۔"
      }
    ],

    commonMistakes: [
      {
        mistake: "Leaving blank spaces or unnumbered lines in Roznamcha Register",
        mistakeUr: "روزنامچہ رجسٹر میں خالی جگہ یا لائنیں چھوڑنا",
        impact: "Severe misconduct subject to departmental inquiry for post-dated entries.",
        impactUr: "بعد میں جھوٹی رپورٹ درج کرنے کے شک پر محکماتی انکوائری ہو سکتی ہے۔",
        correctionTip: "Draw a diagonal line across any empty line immediately.",
        correctionTipUr: "کسی بھی خالی لائن پر فوری طور پر کراس کا نشان بنائیں۔"
      }
    ],

    practicalTips: [
      "Under Section 44 Police Act, Roznamcha entries are public records open to judicial inspection to verify police movements."
    ],

    mcqs: [
      {
        id: "rw-mcq-1",
        question: "Under which statutory section of the Police Act is the Roznamcha (Station Diary) maintained?",
        questionUr: "پولیس ایکٹ کی کس دفعہ کے تحت روزنامچہ (تھانہ ڈائری) درج کیا جاتا ہے؟",
        options: ["Section 44 Police Act 1861", "Section 154 CrPC", "Section 103 CrPC", "Section 302 PPC"],
        optionsUr: ["دفعہ 44 پولیس ایکٹ ۱۸۶۱", "دفعہ 154 CrPC", "دفعہ 103 CrPC", "دفعہ 302 PPC"],
        answerIndex: 0,
        explanation: "Section 44 of the Police Act 1861 mandates every SHO to keep a General Diary (Roznamcha).",
        explanationUr: "پولیس ایکٹ ۱۸۶۱ کی دفعہ 44 کے تحت روزنامچہ کا قیام قانوناً لازمی ہے۔"
      }
    ],

    relatedGuides: ["police-investigation"],
    relatedPoliceProcedure: "Police Rules Chapter 22 (Station Management & Register No. II)",
    relatedPoliceProcedureUr: "پولیس رولز باب ۲۲ (تھانہ انتظام و رجسٹر ۲)",
    relatedCourtProcedure: "Roznamcha extracts produced in court to prove exact departure time of police party.",
    relatedCourtProcedureUr: "عدالت میں پولیس پارٹی کی روانگی کا ثابت کرنے کے لیے روزنامچہ نقل پیش کی جاتی ہے۔",
    keywords: ["Roznamcha", "Station Diary", "Rapat", "Police Act 44", "Daily Diary", "Daily Office Work", "روزنامچہ", "رپورٹ", "تھانہ"]
  }
];

export const getPolicePracticalDocumentById = (id: string): PolicePracticalDocument | undefined => {
  return policePracticalDocuments.find(d => d.id === id);
};

export const searchPolicePracticalDocuments = (
  query: string,
  lang: "en" | "ur"
): PolicePracticalDocument[] => {
  const normQ = normalizeUrdu(query);
  if (!normQ) return policePracticalDocuments;
  const fuzzyQ = normalizeUrduFuzzy(normQ);

  return policePracticalDocuments.filter(doc => {
    const matchTitle = (doc.title || "").toLowerCase().includes(normQ) ||
      normalizeUrdu(doc.titleUr || "").includes(normQ) ||
      normalizeUrduFuzzy(doc.titleUr || "").includes(fuzzyQ) ||
      (doc.titleRomanUr ? doc.titleRomanUr.toLowerCase().includes(normQ) : false);

    const matchPurpose = (doc.purpose || "").toLowerCase().includes(normQ) ||
      normalizeUrdu(doc.purposeUr || "").includes(normQ);

    const matchLaw = (doc.relevantLaw || "").toLowerCase().includes(normQ) ||
      normalizeUrdu(doc.relevantLawUr || "").includes(normQ);

    const matchKeywords = (doc.keywords || []).some(k =>
      (k || "").toLowerCase().includes(normQ) || normalizeUrdu(k || "").includes(normQ)
    );

    return matchTitle || matchPurpose || matchLaw || matchKeywords;
  });
};
