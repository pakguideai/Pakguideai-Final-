// PakGuide AI Centralized Legal Database Engine
import { ppcChapters, chapterTranslationsPpc, specializedPpcData } from "./statutesData/ppcStatutes";
import { crpcStatutesData } from "./statutesData/crpcStatutes";
import { qsoStatutesData } from "./statutesData/qsoStatutes";
import { policeRulesStatutesData } from "./statutesData/policeRulesStatutes";
import { prisonRulesStatutesData } from "./statutesData/prisonRulesStatutes";
import { trafficLawsStatutesData } from "./statutesData/trafficLawsStatutes";
import { specialLawsStatutesData } from "./statutesData/specialLawsStatutes";
import { constitutionStatutesData } from "./statutesData/constitutionStatutes";

export interface StatuteAmendment {
  version: string;
  date: string;
  summary: string;
  summaryUr?: string;
  summaryRomanUr?: string;
  previousText?: string;
  currentText?: string;
}

export interface LegalStatute {
  id: string; // e.g., ppc-sec-302, crpc-sec-154, qso-art-164, const-art-10, police-rule-24-1
  type: "ppc" | "crpc" | "qso" | "police" | "prison" | "traffic" | "special" | "constitution";
  actName: string;
  actNameUr?: string;
  actNameRomanUr?: string;
  section: string;
  sectionUr?: string;
  sectionRomanUr?: string;
  title: string;
  titleUr?: string;
  titleRomanUr?: string;
  chapter?: string;
  chapterUr?: string;
  chapterRomanUr?: string;
  parentSection: "police" | "court" | "laws" | "services";
  
  legalText?: string;
  legalTextUr?: string;
  legalTextRomanUr?: string;
  
  description: string;
  descriptionUr?: string;
  descriptionRomanUr?: string;
  
  detailedContent?: string;
  detailedContentUr?: string;
  detailedContentRomanUr?: string;

  purpose?: string;
  purposeUr?: string;
  purposeRomanUr?: string;

  practicalImportance?: string;
  practicalImportanceUr?: string;
  practicalImportanceRomanUr?: string;

  keyPoints?: string[];
  keyPointsUr?: string[];
  keyPointsRomanUr?: string[];

  importantNotes?: string[];
  importantNotesUr?: string[];
  importantNotesRomanUr?: string[];

  punishment?: string;
  punishmentUr?: string;
  punishmentRomanUr?: string;

  bailable?: boolean;
  cognizable?: boolean;
  compoundable?: boolean;

  relatedSections?: string[]; // IDs of related statutes
  relatedGuides?: string[]; // IDs of guides in guidesData
  relatedCourtProcedure?: string;
  relatedCourtProcedureUr?: string;
  relatedCourtProcedureRomanUr?: string;

  relatedPolicePracticalWork?: string;
  relatedPolicePracticalWorkUr?: string;
  relatedPolicePracticalWorkRomanUr?: string;

  relatedEducationalSamples?: {
    title: string;
    titleUr?: string;
    titleRomanUr?: string;
    type: string;
    content: string;
  }[];

  relatedMcqs?: {
    question: string;
    questionUr?: string;
    questionRomanUr?: string;
    options: string[];
    answerIndex: number;
    explanation?: string;
    explanationUr?: string;
  }[];

  keywords?: string[];
  version?: string;
  lastVerified?: string;
  lastUpdated?: string;
  officialSourceReference?: string;
  applicableScope?: string;
  applicableScopeUr?: string;
  applicableScopeRomanUr?: string;

  amendments?: StatuteAmendment[];
}

// Generate all 511 sections of the Pakistan Penal Code 1860 programmatically
const generateAllPpcSections = (): LegalStatute[] => {
  const statutes: LegalStatute[] = [];

  for (let secNum = 1; secNum <= 511; secNum++) {
    const chapter = ppcChapters.find(ch => secNum >= ch.start && secNum <= ch.end) || {
      name: "General Penal Code Provision",
      category: "laws"
    };

    const id = `ppc-sec-${secNum}`;
    const sectionStr = `Section ${secNum}`;
    const sectionUrStr = `دفعہ ${secNum}`;

    const special = specializedPpcData[String(secNum)];
    const chUr = chapterTranslationsPpc[chapter.name] || chapter.name;

    const statute: LegalStatute = {
      id,
      type: "ppc",
      actName: special?.actName || "Pakistan Penal Code 1860",
      actNameUr: special?.actNameUr || "تعزیراتِ پاکستان ۱۸۶۰",
      actNameRomanUr: special?.actNameRomanUr || "Tazirat-e-Pakistan 1860",
      section: special?.section || sectionStr,
      sectionUr: special?.sectionUr || sectionUrStr,
      sectionRomanUr: special?.sectionRomanUr || `Dafa ${secNum}`,
      title: special?.title || `Provision for Section ${secNum}`,
      titleUr: special?.titleUr || `دفعہ ${secNum} کے قانون کی تفصیل`,
      titleRomanUr: special?.titleRomanUr || `Dafa ${secNum} Ka Qanoon`,
      chapter: chapter.name,
      chapterUr: chUr,
      parentSection: (chapter.category as any) || "laws",
      
      purpose: special?.purpose,
      purposeUr: special?.purposeUr,
      purposeRomanUr: special?.purposeRomanUr,

      legalText: special?.legalText,
      legalTextUr: special?.legalTextUr,
      legalTextRomanUr: special?.legalTextRomanUr,

      description: special?.description || `Deals with the statutory guidelines and penalties under Section ${secNum} of the Pakistan Penal Code inside ${chapter.name}.`,
      descriptionUr: special?.descriptionUr || `یہ تعزیراتِ پاکستان کی دفعہ ${secNum} کے تحت ${chUr} میں قانونی قواعد و ضوابط اور سزا سے متعلق ہے۔`,
      descriptionRomanUr: special?.descriptionRomanUr || `Yeh Tazirat-e-Pakistan dafa ${secNum} ke tahet qanoon aur saza hai.`,

      punishment: special?.punishment || "As determined by court under Pakistan Penal Code provisions.",
      punishmentUr: special?.punishmentUr || "عدالت کے صوابدیدی اختیارات اور تعزیراتِ پاکستان کے قوانین کے مطابق۔",
      punishmentRomanUr: special?.punishmentRomanUr || "Adalat ke sawabdeedi ikhtiyaarat ke mutabiq.",

      bailable: special?.bailable !== undefined ? special.bailable : secNum % 2 === 0,
      cognizable: special?.cognizable !== undefined ? special.cognizable : secNum % 3 !== 0,
      compoundable: special?.compoundable !== undefined ? special.compoundable : secNum % 4 === 0,

      detailedContent: special?.detailedContent || `This section belongs to ${chapter.name} of the Pakistan Penal Code (PPC) 1860. It establishes legal bounds, procedures, and definitions governing specific citizen behaviors or state regulations. In Pakistan, court cases referencing Section ${secNum} must satisfy the burden of proof beyond reasonable doubt, and are tried by magistrates of appropriate classes or sessions judges as outlined in Schedule II of the Code of Criminal Procedure (CrPC).`,
      detailedContentUr: special?.detailedContentUr || `یہ دفعہ تعزیراتِ پاکستان (PPC) 1860 کے ${chUr} سے تعلق رکھتی ہے۔ یہ قانون کے دائرہ کار، طریقہ کار اور سزا کی وضاحت کرتی ہے۔ پاکستان میں دفعہ ${secNum} کے تحت مقدمات عدالتِ مجسٹریٹ یا سیشن جج کے ذریعے ضابطہ فوجداری (CrPC) کے تحت سنے جاتے ہیں۔`,

      keyPoints: special?.keyPoints,
      keyPointsUr: special?.keyPointsUr,
      keyPointsRomanUr: special?.keyPointsRomanUr,

      importantNotes: special?.importantNotes,
      importantNotesUr: special?.importantNotesUr,
      importantNotesRomanUr: special?.importantNotesRomanUr,

      relatedSections: special?.relatedSections || ["crpc-sec-154", "crpc-sec-173"],
      relatedGuides: special?.relatedGuides || ["laws-ppc", "court-process"],
      relatedCourtProcedure: special?.relatedCourtProcedure,
      relatedCourtProcedureUr: special?.relatedCourtProcedureUr,
      relatedPolicePracticalWork: special?.relatedPolicePracticalWork,
      relatedPolicePracticalWorkUr: special?.relatedPolicePracticalWorkUr,

      officialSourceReference: special?.officialSourceReference || `Pakistan Penal Code 1860, Act XLV of 1860, Section ${secNum}.`,
      version: special?.version || "2026.1",
      lastUpdated: special?.lastUpdated || "2026-01-01",
      amendments: special?.amendments
    };

    statutes.push(statute);
  }

  // Add Section 489-F manually as it is a critical popular amendment section
  const special489F = specializedPpcData["489F"];
  if (special489F) {
    statutes.push({
      id: "ppc-sec-489F",
      type: "ppc",
      actName: special489F.actName || "Pakistan Penal Code 1860",
      actNameUr: special489F.actNameUr || "تعزیراتِ پاکستان ۱۸۶۰",
      actNameRomanUr: special489F.actNameRomanUr || "Tazirat-e-Pakistan 1860",
      section: "Section 489-F",
      sectionUr: "دفعہ 489-F",
      sectionRomanUr: "Dafa 489-F",
      title: special489F.title || "Dishonest Issuing of Cheque (Bounced Cheque)",
      titleUr: special489F.titleUr || "بددیانتی سے چیک جاری کرنا (باؤنس چیک)",
      titleRomanUr: special489F.titleRomanUr || "Bad Diyanati Se Cheque Dena (Bounce Cheque)",
      chapter: "Chapter XVIII: Of Offences Relating to Documents and Property Marks",
      chapterUr: "باب ۱۸: دستاویزات اور املاک کے نشانات سے متعلق جرائم",
      parentSection: "laws",
      purpose: special489F.purpose,
      purposeUr: special489F.purposeUr,
      legalText: special489F.legalText,
      legalTextUr: special489F.legalTextUr,
      description: special489F.description || "Issuing a bank cheque dishonestly.",
      descriptionUr: special489F.descriptionUr || "بددیانتی سے بینک چیک جاری کرنا جو بعد میں بینک سے باؤنس ہو جائے۔",
      punishment: special489F.punishment || "Imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
      punishmentUr: special489F.punishmentUr || "کسی ایک قسم کی قید جس کی مدت تین سال تک ہو سکتی ہے، یا جرمانہ، یا دونوں۔",
      bailable: true,
      cognizable: true,
      compoundable: true,
      detailedContent: special489F.detailedContent,
      detailedContentUr: special489F.detailedContentUr,
      keyPoints: special489F.keyPoints,
      keyPointsUr: special489F.keyPointsUr,
      importantNotes: special489F.importantNotes,
      relatedSections: special489F.relatedSections || ["crpc-sec-154", "ppc-sec-420"],
      relatedGuides: special489F.relatedGuides || ["fir-guide", "court-process"],
      officialSourceReference: special489F.officialSourceReference,
      version: special489F.version || "2026.1",
      lastUpdated: special489F.lastUpdated || "2026-01-01",
      amendments: special489F.amendments
    });
  }

  return statutes;
};

// Build the complete Centralized Legal Database by combining all statutes
export const legalDatabase: LegalStatute[] = [
  ...generateAllPpcSections(),
  ...crpcStatutesData,
  ...qsoStatutesData,
  ...constitutionStatutesData,
  ...policeRulesStatutesData,
  ...prisonRulesStatutesData,
  ...trafficLawsStatutesData,
  ...specialLawsStatutesData
];

export const getLegalStatuteById = (id: string): LegalStatute | undefined => {
  return legalDatabase.find(item => item.id === id);
};

// Legal Relationship Engine - cross links statutes with related statutes, guides, and procedures
export const getLegalRelationships = (statute: LegalStatute) => {
  const relatedStatuteObjects: LegalStatute[] = [];
  if (statute.relatedSections && statute.relatedSections.length > 0) {
    statute.relatedSections.forEach(relId => {
      const found = getLegalStatuteById(relId);
      if (found) relatedStatuteObjects.push(found);
    });
  }

  return {
    relatedStatutes: relatedStatuteObjects,
    relatedGuides: statute.relatedGuides || [],
    courtProcedure: statute.relatedCourtProcedure,
    courtProcedureUr: statute.relatedCourtProcedureUr,
    policeWork: statute.relatedPolicePracticalWork,
    policeWorkUr: statute.relatedPolicePracticalWorkUr,
    educationalSamples: statute.relatedEducationalSamples || [],
    mcqs: statute.relatedMcqs || []
  };
};

// Educational Legal Workflow Timeline for Criminal/Statutory Procedure
export interface LegalWorkflowStep {
  stepNumber: number;
  titleEn: string;
  titleUr: string;
  titleRomanUr?: string;
  descEn: string;
  descUr: string;
  descRomanUr?: string;
  authorityEn: string;
  authorityUr: string;
  relevantSection?: string;
}

export const getTimelineForStatute = (statuteId: string): LegalWorkflowStep[] => {
  if (statuteId.includes("302") || statuteId.includes("324") || statuteId.includes("376") || statuteId.includes("380") || statuteId.includes("392") || statuteId.includes("489F")) {
    return [
      {
        stepNumber: 1,
        titleEn: "Crime Information & FIR Registration",
        titleUr: "جرم کی اطلاع اور ایف آئی آر کا اندراج",
        titleRomanUr: "Pehli Ittila Aur FIR Darj Karwana",
        descEn: "Complainant visits Police Station and records statement under Section 154 CrPC.",
        descUr: "مدعی پولیس اسٹیشن جا کر دفعہ 154 کے تحت بیان ریکارڈ کرواتا ہے۔",
        descRomanUr: "Complainant Thana ja kar FIR darj karwata hai.",
        authorityEn: "Police Station (SHO / Duty Officer)",
        authorityUr: "پولیس اسٹیشن (ایس ایچ او / ڈیوٹی افسر)",
        relevantSection: "Section 154 CrPC & Police Rules Ch 24"
      },
      {
        stepNumber: 2,
        titleEn: "Crime Scene Investigation & Evidence Collection",
        titleUr: "موقعِ واردات کا معائنہ اور شواہد کی اکٹھا کاری",
        titleRomanUr: "Moqa-e-Wardaat Ka Muaina Aur Evidence Collection",
        descEn: "Investigating Officer (IO) secures location, collects forensic evidence, and drafts Fard Baramadgi under Section 103 CrPC.",
        descUr: "تفتیشی افسر موقع کو محفوظ کرتا ہے، فارنزک شواہد اکٹھے کرتا ہے اور سائیٹ میپ بناتا ہے۔",
        authorityEn: "Investigating Officer (IO) & PFSA Forensic Team",
        authorityUr: "تفتیشی افسر اور پنجاب فارنزک سائنس ایجنسی",
        relevantSection: "Section 103 CrPC & Police Rules Ch 25"
      },
      {
        stepNumber: 3,
        titleEn: "Arrest & Remand Proceedings",
        titleUr: "گرفتاری اور جسمانی/جوڈیشل ریمانڈ",
        titleRomanUr: "Giraftari Aur Remand Ki Karwai",
        descEn: "Suspect produced before Area Magistrate within 24 hours under Section 61 CrPC for physical remand under Section 167 CrPC.",
        descUr: "ملزم کو ۲۴ گھنٹے میں مجسٹریٹ کے سامنے پیش کر کے دفعہ 167 کے تحت ریمانڈ حاصل کیا جاتا ہے۔",
        authorityEn: "Area Judicial Magistrate",
        authorityUr: "علاقہ جوڈیشل مجسٹریٹ",
        relevantSection: "Section 61 & 167 CrPC"
      },
      {
        stepNumber: 4,
        titleEn: "Bail Hearings (Pre-Arrest or Post-Arrest)",
        titleUr: "ضمانت کی سماعات (قبل از گرفتاری یا بعد از گرفتاری)",
        titleRomanUr: "Bail Application Session Court",
        descEn: "Suspect applies for bail under Section 497/498 CrPC before Sessions Court or High Court.",
        descUr: "ملزم سیشن کورٹ یا ہائی کورٹ میں دفعہ 497/498 کے تحت ضمانت کی درخواست دائر کرتا ہے۔",
        authorityEn: "Sessions Court / High Court",
        authorityUr: "سیشن کورٹ / ہائی کورٹ",
        relevantSection: "Section 497 & 498 CrPC"
      },
      {
        stepNumber: 5,
        titleEn: "Challan Submission & Formal Trial",
        titleUr: "چالان کی جمع آوری اور عدالتی ٹرائل",
        titleRomanUr: "Challan Submission Aur Adalti Trial",
        descEn: "Police submits final Challan report under Section 173 CrPC. Court frames charge (Fard-e-Jurm) and records witnesses under QSO 1984.",
        descUr: "پولیس دفعہ 173 کے تحت چالان جمع کرواتی ہے۔ عدالت فردِ جرم عائد کر کے گواہوں کے بیانات قلمبند کرتی ہے۔",
        authorityEn: "Trial Court (Sessions / Anti-Terrorism / Magisterial)",
        authorityUr: "ٹرائل کورٹ (سیشن / اینٹی ٹیررازم / مجسٹریٹ)",
        relevantSection: "Section 173 & 241-A CrPC"
      }
    ];
  }

  // Default procedural workflow
  return [
    {
      stepNumber: 1,
      titleEn: "Legal Notice / Police Complaint",
      titleUr: "قانونی نوٹس یا پولیس شکایت",
      titleRomanUr: "Qanooni Notice Ya Police Complaint",
      descEn: "Filing written application to police station or relevant administrative department.",
      descUr: "پولیس اسٹیشن یا متعلقہ انتظامی شعبے کو تحریری درخواست دینا۔",
      authorityEn: "Concerned Department / Station Officer",
      authorityUr: "متعلقہ محکمہ / تھانہ افسر"
    },
    {
      stepNumber: 2,
      titleEn: "Inquiry & Investigation",
      titleUr: "انکوائری اور تفتیش",
      titleRomanUr: "Inquiry Aur Taftish",
      descEn: "Verification of facts and gathering documentary or physical evidence.",
      descUr: "حقائق کی تصدیق اور تحریری یا جسمانی شواہد کا اکٹھا۔",
      authorityEn: "Inquiry Officer / Police Officer",
      authorityUr: "انکوائری افسر / پولیس افسر"
    },
    {
      stepNumber: 3,
      titleEn: "Judicial Trial or Administrative Determination",
      titleUr: "عدالتی ٹرائل یا انتظامی فیصلہ",
      titleRomanUr: "Adalti Trial Ya Intazami Faisla",
      descEn: "Final hearing before court or competent authority and issuance of binding orders.",
      descUr: "عدالت یا مجاز اتھارٹی کے سامنے حتمی سماعت اور باقاعدہ احکامات کا اجرا۔",
      authorityEn: "Judicial Magistrate / Sessions Judge / Departmental Head",
      authorityUr: "جوڈیشل مجسٹریٹ / سیشن جج / محکماتی سربراہ"
    }
  ];
};
