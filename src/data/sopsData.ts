// PakGuide AI - Investigation SOPs, Checklists, Forms & Practical Workflows Data
// Educational & practical reference for Police Officers, IOs, Trainees, and Legal Practitioners in Pakistan.

export interface SOPStep {
  stepNumber: number;
  title: string;
  titleUr: string;
  detail: string;
  detailUr: string;
  keyCheck?: string;
  keyCheckUr?: string;
}

export interface SOPMistake {
  mistake: string;
  mistakeUr: string;
  legalImpact: string;
  legalImpactUr: string;
  prevention: string;
  preventionUr: string;
}

export interface SOPBestPractice {
  practice: string;
  practiceUr: string;
  explanation: string;
  explanationUr: string;
}

export interface SOPLaw {
  id: string;
  name: string;
  sectionRef: string;
  description: string;
  descriptionUr: string;
}

export interface SOPPoliceRule {
  ruleRef: string;
  title: string;
  titleUr: string;
  summary: string;
  summaryUr: string;
}

export interface SOPFaq {
  question: string;
  questionUr: string;
  answer: string;
  answerUr: string;
}

export interface SOPTrustSystem {
  officialSource: string;
  applicableJurisdiction: string;
  applicableJurisdictionUr: string;
  lastVerified: string;
  lastUpdated: string;
  version: string;
}

export interface EducationalFormTemplate {
  templateId: string;
  title: string;
  titleUr: string;
  description: string;
  descriptionUr: string;
  fields: { fieldName: string; fieldNameUr: string; guideNote: string; guideNoteUr: string }[];
}

export interface SOPSection {
  id: string;
  title: string;
  titleUr: string;
  titleRomanUr: string;
  category: 
    | "Investigation SOPs" 
    | "FIR-wise Investigation Workflows" 
    | "Crime Scene & Evidence Checklists" 
    | "Witness & Arrest Proceedings" 
    | "Medical & Forensic Coordination" 
    | "Challan & Court Appearance";
  objective: string;
  objectiveUr: string;
  practicalImportance: string;
  practicalImportanceUr: string;
  requiredDocuments: { docName: string; docNameUr: string; purpose: string; purposeUr: string }[];
  requiredCoordination: { agency: string; agencyUr: string; role: string; roleUr: string }[];
  stepByStepWorkflow: SOPStep[];
  commonMistakes: SOPMistake[];
  bestPractices: SOPBestPractice[];
  relatedLaws: SOPLaw[];
  relatedPoliceRules: SOPPoliceRule[];
  relatedCourtProcedures: { title: string; titleUr: string; detail: string; detailUr: string }[];
  relatedIOGuideSections: { id: string; title: string; titleUr: string }[];
  educationalFormTemplates: EducationalFormTemplate[];
  relatedFaqs: SOPFaq[];
  trustSystem: SOPTrustSystem;
  keywords: string[];
}

export const sopsSectionsData: SOPSection[] = [
  {
    id: "sop-murder-302",
    title: "1. SOP: Homicide & Murder (PPC 302) Investigation Workflow",
    titleUr: "1. ایس او پی: قتل و ہومیسائڈ (دفعہ 302 تعزیراتِ پاکستان) تفتیشی طریقہ کار",
    titleRomanUr: "1. SOP: Qatl-e-Amd (Sec 302 PPC) Tafteesh",
    category: "FIR-wise Investigation Workflows",
    objective: "Standard operating procedure for handling Homicide/Murder cases under Sec 302 PPC, ensuring pristine crime scene cordoning, post-mortem coordination, and chain of custody.",
    objectiveUr: "دفعہ 302 پینل کوڈ کے تحت قتل کے مقدمات کی تفتیش، موقعِ واردات کی سیکیورٹی، پوسٹ مارٹم اور سائنسی شواہد کی حفاظت کا معیاری طریقہ کار۔",
    practicalImportance: "Capital offences require flawless forensic evidence collection; slight procedural delay in securing body or blood samples leads to benefit of doubt for accused.",
    practicalImportanceUr: "سزائے موت کی دفعہ میں سائنسی ثبوت کی معمولی لاپرواہی یا پوسٹ مارٹم میں تاخیر سے ملزم کو عدالت سے شک کا فائدہ مل جاتا ہے۔",
    requiredDocuments: [
      { docName: "Form 25.35 (Inquest Report / Naqsha Surat-e-Haal)", docNameUr: "فارم 25.35 - نقشه صورت حال لاش", purpose: "Physical observation of body condition & injuries prior to autopsy", purposeUr: "پوسٹ مارٹم سے قبل لاش کے زخموں اور حالت کا باضابطہ نقشہ" },
      { docName: "Challan Post-Mortem (Form 25.39)", docNameUr: "چالان پوسٹ مارٹم (فارم 25.39)", purpose: "Official police requisition to Medical Officer / MS for autopsy", purposeUr: "پوسٹ مارٹم کے لیے لیڈی/میڈیکل افسر کو رسیپشن چالان" },
      { docName: "Site Plan Memo (Naqsha Mauqa Unscaled & Scaled)", docNameUr: "نقشہ موقع (غیر پیمائشی و پیمائشی)", purpose: "Visual layout of body position, bullet marks, and blood spots", purposeUr: "لاش، گولیوں کا خول اور خون کے نشانات کا زمینی خاکہ" }
    ],
    requiredCoordination: [
      { agency: "PFSA (Punjab Forensic Science Agency) / Forensic Crime Scene Unit", agencyUr: "فارنزک کرائم سین ٹیم (PFSA)", role: "DNA, blood spatter analysis, bullet trajectory, latent fingerprints", roleUr: "ڈی این اے، گولیوں کا اینگل، فنگر پرنٹس اور فارنزک ثبوت" },
      { agency: "Medico-Legal Officer (MLO) / DHQ Hospital Mortuary", agencyUr: "میڈیکو لیگل افسر (MLO) / ڈی ایچ کیو ہسپتال", role: "Conduct post-mortem exam, collect viscera, determine time of death", roleUr: "پوسٹ مارٹم، اندرونی اعضاء اور موت کا درست وقت متعین کرنا" }
    ],
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Immediate Crime Scene Cordon & Preservation",
        titleUr: "موقعِ واردات کا فوری گھیراؤ اور سیکیورٹی",
        detail: "Cordon off site with yellow police tape. Prevent family members or press from walking over blood stains or shell casings.",
        detailUr: "کرائم سین ٹیپ سے گھیراؤ کریں۔ رشتہ داروں یا صحافیوں کو خون کے دھبوں اور گولی کے خول کے قریب نہ جانے دیں۔",
        keyCheck: "Must not touch body until PFSA team completes photography",
        keyCheckUr: "فارنزک ٹیم کی عکاسی سے پہلے لاش کو ہاتھ نہ لگائیں"
      },
      {
        stepNumber: 2,
        title: "Inquest Report & Body Transport to Mortuary",
        titleUr: "نقشہ صورتِ حال لاش کی تیاری و ہسپتال منتقلی",
        detail: "Fill Form 25.35 noting rigor mortis, entry/exit wounds, clothing details, and hand over to constable for mortuary escort.",
        detailUr: "فارم 25.35 پر زخموں اور کپڑوں کا اندراج کریں اور کانسٹیبل کی نگرانی میں لاش ہسپتال بھیجیں۔"
      },
      {
        stepNumber: 3,
        title: "Seizure of Blood Soil & Shell Casings",
        titleUr: "خون آلود مٹی اور گولی کے خول کی فرد مقبوضگی",
        detail: "Scrape blood-stained soil into clean glass jar. Seal empty shells in paper envelopes signed by two independent witnesses.",
        detailUr: "خون آلود مٹی کو شیشے کی جار میں ڈالیں۔ گولی کے خولوں کو کاغذ کے لفافے میں دو گواہوں کے دستخط کے ساتھ سیل کریں۔"
      }
    ],
    commonMistakes: [
      {
        mistake: "Delay of several hours between death occurrence and Post-Mortem examination requisition.",
        mistakeUr: "موت اور پوسٹ مارٹم کی درخواست بھیجنے میں چند گھنٹوں کی غیر ضروری تاخیر۔",
        legalImpact: "Defense claims prosecution inflated time to cook up false witnesses.",
        legalImpactUr: "ملزم کا وکیل الزام لگاتا ہے کہ تاخیر میں جھوٹے گواہ گھڑے گئے۔",
        prevention: "Dispatch body along with Form 25.35 immediately upon FIR log.",
        preventionUr: "ایف آئی آر کے فوری بعد لاش کو فارم 25.35 کے ساتھ ہسپتال روانہ کریں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Preserve suspect hands in paper bags if firearm test (GSR / Gunshot Residue) is needed.",
        practiceUr: "اسلحہ استعمال کرنے والے ملزم کے ہاتھوں پر فائرنگ بارود کے ٹیسٹ (GSR) کے لیے شاپر لفافہ چڑھائیں۔",
        explanation: "Prevents washing off chemical particles prior to forensic swab collection.",
        explanationUr: "لیبارٹری کیمیکل سواب لینے سے پہلے بارود کے ذرات کو ضائع ہونے سے بچاتا ہے۔"
      }
    ],
    relatedLaws: [
      { id: "ppc-302", name: "PPC Sec 302", sectionRef: "Section 302 PPC", description: "Punishment for Qatl-i-Amd (Premeditated Murder)", descriptionUr: "قتلِ عمد کی سزا (سزائے موت / عمر قید)" },
      { id: "crpc-sec-174", name: "CrPC Sec 174", sectionRef: "Section 174 CrPC", description: "Police to inquire and report on suicide / homicide body", descriptionUr: "لاش کا معائنہ اور انکوائری رپورٹ" }
    ],
    relatedPoliceRules: [
      { ruleRef: "Police Rule 25.35", title: "Inquest Reports & Unnatural Deaths", titleUr: "نقشہ صورتِ حال لاش کے قوانین", summary: "Rules for documenting physical state of deceased persons.", summaryUr: "متوفی شخص کے جسمانی جائزہ کے سخت قواعد۔" }
    ],
    relatedCourtProcedures: [
      { title: "Doctor Examination in Court (MLO Witness)", titleUr: "عدالت میں ڈاکٹر (MLO) کا بیان", detail: "How prosecutor correlates MLO testimony with IO site plan.", detailUr: "ڈاکٹر کی رپورٹ اور تفتیشی کے نقشہ موقع کا باہمی موازنہ۔" }
    ],
    relatedIOGuideSections: [
      { id: "crime-scene-preservation", title: "Crime Scene Cordoning & PFSA Protocols", titleUr: "کرائم سین کی سیکیورٹی و فارنزک پروٹوکول" }
    ],
    educationalFormTemplates: [
      {
        templateId: "homicide-case-progress-sheet",
        title: "Homicide Investigation Progress Tracker",
        titleUr: "مقدمہ قتل کی تفتیشی پروگریس شیٹ (تعلیمی ٹیمپلیٹ)",
        description: "Educational tracking structure for monitoring post-mortem receipt, PFSA report dispatches, and witness statements.",
        descriptionUr: "پوسٹ مارٹم، فارنزک اور گواہوں کے بیانات کی فلو شیٹ۔",
        fields: [
          { fieldName: "PM Report Received Date", fieldNameUr: "پوسٹ مارٹم موصولی تاریخ", guideNote: "Check cause of death matches FIR weapon description", guideNoteUr: "دیکھیں کہ موت کی وجہ اور ایف آئی آر کا واقعہ میچ کرتا ہے" },
          { fieldName: "PFSA Parcel Dispatch Number", fieldNameUr: "فارنزک پارسل روڈ نمبر", guideNote: "Track Road Certificate delivery timestamp", guideNoteUr: "روڈ سرٹیفکیٹ کی لیب منتقلی کی تاریخ" }
        ]
      }
    ],
    relatedFaqs: [
      {
        question: "What if relatives refuse post-mortem examination of the deceased?",
        questionUr: "اگر ورثاء لاش کے پوسٹ مارٹم سے انکار کر دیں تو پولیس کو کیا کرنا چاہیے؟",
        answer: "In unnatural or homicidal deaths, post-mortem under Sec 174 CrPC is a statutory legal mandate; private refusal cannot override state duty.",
        answerUr: "قتل کے واقعہ میں دفعہ 174 کے تحت پوسٹ مارٹم قانونی ضرورت ہے، ورثاء کی رضامندی کے بغیر بھی کروانا لازمی ہے۔"
      }
    ],
    trustSystem: {
      officialSource: "Police Rules 1934 Chapter 25 & CrPC 1898 Sec 174",
      applicableJurisdiction: "All Provinces & Federal Capital Pakistan",
      applicableJurisdictionUr: "پاکستان کے تمام صوبے و اسلام آباد",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-02-22",
      version: "2026.1"
    },
    keywords: ["murder 302", "homicide sop", "inquest report", "form 25.35", "post mortem", "قتل 302", "پوسٹ مارٹم"]
  },
  {
    id: "sop-crime-scene-evidence-collection",
    title: "2. SOP: Crime Scene Management & Evidence Chain of Custody",
    titleUr: "2. ایس او پی: موقعِ واردات کا انتظام، شواہد کی بحفاظت برآمدگی اور تحویل",
    titleRomanUr: "2. SOP: Crime Scene Aur Evidence Chain of Custody",
    category: "Crime Scene & Evidence Checklists",
    objective: "Comprehensive guide for securing physical, digital, and biological evidence at crime scenes while maintaining immutable chain of custody.",
    objectiveUr: "موقعِ واردات سے فزیکل، ڈیجیٹل اور بائیولوجیکل ثبوت جمع کرنے اور چین آف کسٹڈی (تحویلی ثبوت) برقرار رکھنے کی گائیڈ۔",
    practicalImportance: "If chain of custody breaks (e.g., untracked officer carrying DNA swab), evidence becomes inadmissible in Court under Article 164 QSO.",
    practicalImportanceUr: "اگر چین آف کسٹڈی ٹوٹ جائے (مثلاً ڈیوٹی کانسٹیبل کا اندراج نہ ہو) تو ثبوت قانوناً منسوخ ہو جاتا ہے۔",
    requiredDocuments: [
      { docName: "Fard Maqboodgi (Seizure Memo)", docNameUr: "فرد مقبوضگی (شواہد)", purpose: "Legal inventory listing item description, serial numbers & witness signatures", purposeUr: "برآمد شدہ اشیاء، سیریل نمبر اور گواہوں کی تصدیق" },
      { docName: "Chain of Custody Log (PFSA Form A)", docNameUr: "چین آف کسٹڈی لاگ (فارم اے)", purpose: "Record of every individual officer handling parcel from scene to lab", purposeUr: "سین سے لیبارٹری تک پارسل اٹھانے والے تمام افسران کا لاگ" }
    ],
    requiredCoordination: [
      { agency: "PFSA Evidence Receiving Desk", agencyUr: "پی ایف ایس اے فارنزک ڈیسک", role: "Verification of wax monograms & climate controlled storage", roleUr: "مہروں اور درجہ حرارت کی پڑتال" }
    ],
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Initial Mapping & Photography",
        titleUr: "مقام کی زمینی عکاسی اور فوٹو گرافی",
        detail: "Take overall wide shot, medium contextual shot, and close-up macro shots with scale ruler placed next to evidence.",
        detailUr: "کرائم سین کی دور سے، درمیانی اور پھر سکیل رولر رکھ کر پاس سے فوٹو لیں۔"
      },
      {
        stepNumber: 2,
        title: "Biological Evidence Drying & Packaging",
        titleUr: "بائیولوجیکل شواہد کو سکھانا اور کاغذ میں پیک کرنا",
        detail: "Air-dry bloodied clothes in shade. NEVER store wet biological evidence in plastic bags to avoid fungal rot.",
        detailUr: "خون آلود کپڑے سائے میں سکھائیں۔ گیلے کپڑوں کو پلاسٹک شاپر میں ہرگز نہ ڈالیں تاکہ فنگس نہ لگے۔"
      },
      {
        stepNumber: 3,
        title: "Sealing with Unique Official Monogram",
        titleUr: "خاص مہر (سیل) کے ساتھ بندش",
        detail: "Melt red sealing wax (Lac) over string knot and stamp with IO personal brass seal monogram.",
        detailUr: "دھاگے کی گرہ پر سرخ لاکھ پگھلا کر تفتیشی کی پتل کی مہر لگائیں۔"
      }
    ],
    commonMistakes: [
      {
        mistake: "Packing damp bloodstained clothes in airtight plastic bags.",
        mistakeUr: "گیلے خون آلود کپڑوں کو پلاسٹک کے ایئر ٹائٹ شاپر میں بند کرنا۔",
        legalImpact: "Destroys DNA profile; PFSA rejects contaminated parcels.",
        legalImpactUr: "ڈی این اے خراب ہو جاتا ہے اور فارنزک لیب پارسل مسترد کر دیتی ہے۔",
        prevention: "Always use breathable brown paper envelopes after air drying.",
        preventionUr: "سکھانے کے بعد ہمیشہ براؤن کاغذی لفافے استعمال کریں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Change disposable nitrile gloves between collecting different items.",
        practiceUr: "مختلف اشیاء اٹھاتے وقت ہر بار نئے ڈسپوزایبل دستانے پہنیں۔",
        explanation: "Prevents cross-contamination of DNA from IO hands to exhibit.",
        explanationUr: "ایک ثبوت کا ڈی این اے دوسرے ثبوت میں منتقل ہونے سے بچاتا ہے۔"
      }
    ],
    relatedLaws: [
      { id: "qso-art-164", name: "QSO Art 164", sectionRef: "Article 164 QSO 1984", description: "Acceptability of evidence through modern devices", descriptionUr: "جدید ذرائع و فارنزک شواہد کی عدالتی مقبولیت" }
    ],
    relatedPoliceRules: [
      { ruleRef: "Police Rule 25.40", title: "Custody and transmission of exhibits", titleUr: "شواہد کے تحفظ و روڈ سرٹیفکیٹ کے قوانین", summary: "Rules for safe transport of seized exhibits to chemical examiner.", summaryUr: "کیمیکل ایگزامنر کو سامان بھیجنے کے قواعد۔" }
    ],
    relatedCourtProcedures: [
      { title: "Tender of Seizure Memos (Ex P-1)", titleUr: "عدالت میں فردِ مقبوضگی کی سچائی (ایگزبٹ)", detail: "IO verifies brass seal and Fard signatures before trial judge.", detailUr: "تفتیشی عدالت میں اپنی مہر اور گواہوں کے دستخط ثابت کرتا ہے۔" }
    ],
    relatedIOGuideSections: [
      { id: "evidence-custody-chain", title: "Evidence Packaging Protocols & PFSA Standards", titleUr: "شواہد کی پیکنگ اور لیبارٹری کا انتخاب" }
    ],
    educationalFormTemplates: [
      {
        templateId: "evidence-chain-log-sheet",
        title: "Evidence Chain of Custody Log",
        titleUr: "چین آف کسٹڈی رجسٹر لاگ (تعلیمی نمونہ)",
        description: "Educational log layout for documenting who collected, transferred, and stored each physical evidence exhibit.",
        descriptionUr: "شواہد کو ایک ہاتھ سے دوسرے ہاتھ منتقل کرنے کا تفصیلی لاگ۔",
        fields: [
          { fieldName: "Exhibit Identification Code", fieldNameUr: "نمبر شمار پارسل", guideNote: "e.g., P-1 (Empty Bullet Casing)", guideNoteUr: "مثلاً پی-1 (گولی کا خالی خول)" },
          { fieldName: "Transfer Custodian Name & Designation", fieldNameUr: "تحویل دینے و لینے والے کا نام", guideNote: "Must match Roznamcha Road Certificate entry", guideNoteUr: "روزنامچہ کی روڈ رپٹ سے مطابقت رکھتا ہو" }
        ]
      }
    ],
    relatedFaqs: [
      {
        question: "How long can blood samples be kept at room temperature before PFSA delivery?",
        questionUr: "خون کے نمونے لیبارٹری جمع کروانے سے پہلے کتنے دن روم ٹمپریچر پر رکھے جا سکتے ہیں؟",
        answer: "Blood samples must be refrigerated at 4°C immediately and delivered to PFSA within 72 hours via Road Certificate.",
        answerUr: "خون کے نمونے فوراً 4 ڈگری پر ٹھنڈے کیے جائیں اور 72 گھنٹے میں لیب جمع کروائے جائیں۔"
      }
    ],
    trustSystem: {
      officialSource: "PFSA Forensic Manual & Police Rules Chapter 25",
      applicableJurisdiction: "Federal & Provincial Law Enforcement Pakistan",
      applicableJurisdictionUr: "پاکستان کے تمام قانون نافذ کرنے والے ادارے",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-02-19",
      version: "2026.1"
    },
    keywords: ["crime scene sop", "evidence collection", "fard maqboodgi", "chain of custody", "pfsa", "کرائم سین", "فرد مقبوضگی"]
  },
  {
    id: "sop-witness-management-161-164",
    title: "3. SOP: Witness Examination & Statements (CrPC 161 & 164)",
    titleUr: "3. ایس او پی: گواہان کے بیانات (دفعہ 161 و 164 ضابطہ فوجداری) کا طریقہ کار",
    titleRomanUr: "3. SOP: Gawahon Ke Bayanat 161 Aur 164 CrPC",
    category: "Witness & Arrest Proceedings",
    objective: "Standardized approach for recording eyewitness and expert witness statements under Sec 161 CrPC by IO, and judicial recording under Sec 164 CrPC before Magistrate.",
    objectiveUr: "تفتیشی افسر کا دفعہ 161 کے تحت اور مجسٹریٹ کا دفعہ 164 کے تحت گواہوں کے بانی بیانات قلمبند کرنے کا درست طریقہ۔",
    practicalImportance: "Statements under 161 CrPC are the backbone of police case files (Zimni); contradictions between 161 statement and court testimony ruin prosecution case.",
    practicalImportanceUr: "دفعہ 161 کا بیان کیس ڈائری کی بنیاد ہوتا ہے، اگر اس میں اور عدالتی بیان میں تضاد ہو تو کیس خارج ہو جاتا ہے۔",
    requiredDocuments: [
      { docName: "Zimni / Case Diary (Form 25.54)", docNameUr: "ضمنی / کیس ڈائری (فارم 25.54)", purpose: "Official daily record of investigation containing Sec 161 CrPC statements", purposeUr: "تفتیش کا روزمرہ بحسب دفعہ 161 بیان" },
      { docName: "Requisition for Sec 164 CrPC Statement", docNameUr: "درخواست قلمبندی بیان دفعہ 164", purpose: "Formal application to Judicial Magistrate for recording confession or vulnerable witness testimony", purposeUr: "مجسٹریٹ کے سامنے اقبالِ جرم یا گواہ کے بیان کی درخواست" }
    ],
    requiredCoordination: [
      { agency: "Judicial Magistrate Court", agencyUr: "عدالتِ علاقہ مجسٹریٹ", role: "Recording voluntary confession or 164 CrPC witness statement under oath", roleUr: "حلف کے ساتھ اقبالِ جرم یا گواہ کا بیان قلمبند کرنا" }
    ],
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Separate Independent Examination",
        titleUr: "گواہوں کا علیحدہ علیحدہ معائنہ",
        detail: "Examine witnesses individually away from other interested parties to avoid collusion or coaching.",
        detailUr: "ہر گواہ کا بیان دوسرے سے الگ تھلگ قلمبند کریں تاکہ کوئی اثر اندازی نہ ہو۔"
      },
      {
        stepNumber: 2,
        title: "Exact Verbatim Log in Zimni",
        titleUr: "ضمنی میں گواہ کے الفاظ کا اندراج",
        detail: "Write exact sequence of events narrated by witness under Sec 161 CrPC without adding IO personal opinions.",
        detailUr: "گواہ کے بولے گئے الفاظ اور موقع کی حالت بعینہ ضمنی میں لکھیں، اپنی رائے شامل نہ کریں۔"
      },
      {
        stepNumber: 3,
        title: "Application for Sec 164 CrPC Recording",
        titleUr: "دفعہ 164 کے بیان کی عدالتی درخواست",
        detail: "In rape, kidnapping, or eye-witness turning hostile cases, produce witness before Magistrate for 164 statement.",
        detailUr: "زیادتی، اغوا یا اہم گواہ کے انحراف کے ڈر پر اسے مجسٹریٹ کے سامنے 164 کے لیے پیش کریں۔"
      }
    ],
    commonMistakes: [
      {
        mistake: "Asking witness to sign Sec 161 CrPC statement in Zimni.",
        mistakeUr: "پولیس ضمنی میں دفعہ 161 کے بیان کے نیچے گواہ سے دساخط کروانا۔",
        legalImpact: "Sec 162 CrPC expressly forbids taking signatures on 161 police statements; invalidates statement.",
        legalImpactUr: "دفعہ 162 کے تحت پولیس بیان پر گواہ کا دساخط کروانا قانوناً منع ہے اور بیانی قدر ختم ہو جاتی ہے۔",
        prevention: "Never take witness signatures on Sec 161 CrPC statements in Zimni.",
        preventionUr: "ضمنی میں 161 کے بیان کے نیچے گواہ کے دساخط ہرگز نہ کروائیں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Record audio/video of key witness examination where legally permitted.",
        practiceUr: "قانون کے مطابق اہم گواہ کے بیان کی آڈیو یا ویڈیو ریکارڈنگ محفوظ رکھیں۔",
        explanation: "Protects witness from being coerced or turning hostile later during trial.",
        explanationUr: "گواہ کو عدالتی کارروائی کے دوران بیان سے مکرنے سے روکتا ہے۔"
      }
    ],
    relatedLaws: [
      { id: "crpc-sec-161", name: "CrPC Sec 161", sectionRef: "Section 161 CrPC", description: "Examination of witnesses by police", descriptionUr: "پولیس کی طرف سے گواہوں کی تفتیش و بیان" },
      { id: "crpc-sec-164", name: "CrPC Sec 164", sectionRef: "Section 164 CrPC", description: "Power to record statements and confessions before Magistrate", descriptionUr: "مجسٹریٹ کے سامنے بیان و اقبالِ جرم کی قلمبندی" }
    ],
    relatedPoliceRules: [
      { ruleRef: "Police Rule 25.18", title: "Statements of witnesses", titleUr: "گواہان کے بیانات کے قواعد", summary: "Rules for recording statements accurately in Case Diaries.", summaryUr: "کیس ڈائری میں گواہوں کے بیانات کی من وعن تحریر۔" }
    ],
    relatedCourtProcedures: [
      { title: "Cross-Examination on Sec 161 Statements", titleUr: "دفعہ 161 کے بیانات پر جرح", detail: "How defense lawyers highlight omissions between 161 statement and court testimony.", detailUr: "وکیلِ صفائی کا ضمنی کے بیان اور عدالتی بیان کا فرق ظاہر کرنا۔" }
    ],
    relatedIOGuideSections: [
      { id: "witness-examination-statements", title: "Witness Handling Protocols & CrPC 161/164", titleUr: "گواہان کی تلاطم اور بیانات قلمبندی" }
    ],
    educationalFormTemplates: [
      {
        templateId: "witness-tracking-sheet",
        title: "Witness Examination & Attendance Tracker",
        titleUr: "گواہان کی فہرست و بیانات کی ٹریکنگ شیٹ (تعلیمی ٹیمپلیٹ)",
        description: "Educational table for tracking witness contact details, Sec 161 recording date, and Sec 164 court schedule.",
        descriptionUr: "گواہوں کے فون نمبر، 161 کے بیان کی تاریخ اور عدالتی حاضری کا لاگ۔",
        fields: [
          { fieldName: "Witness Name & CNIC", fieldNameUr: "گواہ کا نام و شناختی کارڈ", guideNote: "Verify CNIC matches mobile SIM owner", guideNoteUr: "شناختی کارڈ کا موبائل سم سے موازنہ کریں" },
          { fieldName: "Sec 161 Zimni Page Reference", fieldNameUr: "ضمنی میں صفحہ نمبر 161", guideNote: "Record exact Zimni number and line", guideNoteUr: "کونسی ضمنی اور صفحے پر بیان موجود ہے" }
        ]
      }
    ],
    relatedFaqs: [
      {
        question: "Is a confession made before a Police Officer admissible in Court?",
        questionUr: "کیا پولیس افسر کے سامنے کیا گیا اقبالِ جرم عدالت میں قابلِ قبول ہے؟",
        answer: "No. Under Article 38 QSO 1984, no confession made to a police officer is admissible against an accused; only Sec 164 confession before Magistrate is valid.",
        answerUr: "جی نہیں، قانونِ شہادت کے آرٹیکل 38 کے تحت پولیس کے سامنے اقبالِ جرم کی کوئی قانونی حیثیت نہیں، صرف مجسٹریٹ کے سامنے 164 کا بیان ہی تسلیم ہوتا ہے۔"
      }
    ],
    trustSystem: {
      officialSource: "CrPC 1898 & Qanoon-e-Shahadat Order 1984",
      applicableJurisdiction: "All Courts & Law Enforcement in Pakistan",
      applicableJurisdictionUr: "پاکستان کے تمام محکمے اور عدالتیں",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-02-15",
      version: "2026.1"
    },
    keywords: ["sec 161 crpc", "sec 164 crpc", "witness statement", "confession", "zimni", "بیان 161", "اقبال جرم"]
  },
  {
    id: "sop-challan-preparation-173",
    title: "4. SOP: Final & Interm Investigation Report / Challan (CrPC 173)",
    titleUr: "4. ایس او پی: چالان و رپورٹ تفتیش (دفعہ 173 ضابطہ فوجداری) کی تیاری",
    titleRomanUr: "4. SOP: Challan Form 173 CrPC Ki Tayari",
    category: "Challan & Court Appearance",
    objective: "Step-by-step guidance for preparing Complete (Mukammal) or Interim (Zimni) Challan Form under Sec 173 CrPC for prosecution scrutiny and trial submission.",
    objectiveUr: "دفعہ 173 کے تحت مکمل یا ابتدائی (انٹرم) چالان فارم تیار کرنے اور پراسیکیوشن سے منظوری کروا کر عدالت جمع کروانے کی گائیڈ۔",
    practicalImportance: "Submitting an incomplete or defective Challan without PFSA lab reports leads to case dismissal or prolonged trial delays.",
    practicalImportanceUr: "لیبارٹری کی رپورٹوں یا گواہوں کی فہرست کے بغیر ناقص چالان جمع کروانے سے مقدمہ ڈسمس ہو جاتا ہے۔",
    requiredDocuments: [
      { docName: "Challan Form (Form 25.56 - Sec 173 CrPC)", docNameUr: "چالان فارم (فارم 25.56 - 173 ضابطہ فوجداری)", purpose: "7-Column official indictment form listing accused, charges, witnesses & evidence", purposeUr: "7 کالموں پر مشتمل سرکاری فردِ جرم و فہرستِ گواہان" },
      { docName: "Fahrist Gawahon (List of Witnesses Column 6)", docNameUr: "فہرستِ گواہان (کالم 6)", purpose: "Categorized list of eye-witnesses, recovery witnesses, MLO, and IO", purposeUr: "چشم دید گواہ، فرد گواہان، ڈاکٹر اور تفتیشی کے رول کا چارٹ" },
      { docName: "Index of Exhibits & Reports", docNameUr: "فہرستِ ایگزبٹس و فارنزک رپورٹس", purpose: "Complete bundle of PFSA reports, medical certificates, and recovery memos", purposeUr: "فارنزک رپورٹس، ایم ایل سی اور فردات کا انڈیکس بنڈل" }
    ],
    requiredCoordination: [
      { agency: "District Public Prosecution Department (DPPD)", agencyUr: "ضلعی محکمہ پراسیکیوشن (ڈی پی پی ڈی)", role: "Scrutiny of Challan for legal flaws before court submission", roleUr: "عدالت میں پیش کرنے سے قبل چالان کی قانونی پڑتال" }
    ],
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Compilation of 7 Columns of Challan Form",
        titleUr: "چالان فارم کے 7 کالموں کی خانہ پری",
        detail: "Col 1: Complainant info. Col 2: Accused not sent for trial (Column 2). Col 3: Accused in custody. Col 4: Accused on bail. Col 5: Absconders/PO. Col 6: Witness names. Col 7: Brief facts & charges.",
        detailUr: "کالم 1 (مدعی)، کالم 2 (عدم ثبوت ملزم)، کالم 3 (حوالاتی ملزم)، کالم 4 (ضمانتی)، کالم 5 (اشتہاری)، کالم 6 (گواہان)، کالم 7 (خلاصہ وقوعہ) پر کریں۔"
      },
      {
        stepNumber: 2,
        title: "Prosecution Scrutiny & Objection Removal",
        titleUr: "پراسیکیوشن کی قانونی جانچ اور اعتراضات کا خاتمہ",
        detail: "Submit Challan draft to Prosecutor. Rectify any legal flaws or missing lab report attachments within 3 days.",
        detailUr: "چالان پراسیکیوٹر کے پاس پیش کریں۔ کسی سقم یا ڈاکومنٹ کی کمی کو 3 دن میں درست کریں۔"
      },
      {
        stepNumber: 3,
        title: "Submission before Magistrate / Sessions Court",
        titleUr: "مجسٹریٹ / سیشن عدالت میں چالان کی باضابطہ پیشی",
        detail: "File final verified Challan bundle in Court clerk office. Obtain receipt and update Station Register No. 1 & PSRMS.",
        detailUr: "عدالت میں چالان داخل کر کے رسید حاصل کریں اور روزنامچہ و پی ایس آر ایم ایس میں اندراج کریں۔"
      }
    ],
    commonMistakes: [
      {
        mistake: "Placing accused in Column No. 2 (unproven) without obtaining DSP / SP Investigation approval.",
        mistakeUr: "ڈی ایس پی / ایس پی تفتیش کے باضابطہ آرڈر کے بغیر ملزم کو چالان کے کالم نمبر 2 میں رکھنا۔",
        legalImpact: "Prosecutor rejects Challan; Court can summon accused directly under Sec 193 CrPC.",
        legalImpactUr: "پراسیکیوٹر چالان مسترد کر دیتا ہے اور عدالت 193 کے تحت ملزم کو براہِ راست طلب کر سکتی ہے۔",
        prevention: "Obtain written approval from SP Investigation prior to placing accused in Column 2.",
        preventionUr: "ملزم کو گناہ گار نہ پائے جانے پر کالم 2 میں ڈالنے سے قبل ایس پی تفتیش کا آرڈر حاصل کریں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Attach clear duplicate copies of all FIRs, site maps, and medical reports for defence.",
        practiceUr: "ملزم اور وکیلِ صفائی کے لیے تمام دستاویزات، نقشہ موقع اور ایم ایل سی کی کاپیاں اٹیچ کریں۔",
        explanation: "Ensures compliance with Sec 265-C CrPC for free supply of copies to accused.",
        explanationUr: "دفعہ 265-سی کے تحت ملزم کو ڈاکومنٹس کی مفت فراہمی کا عدالتی حق پورا ہوتا ہے۔"
      }
    ],
    relatedLaws: [
      { id: "crpc-sec-173", name: "CrPC Sec 173", sectionRef: "Section 173 CrPC", description: "Report of Police Officer on completion of investigation", descriptionUr: "تفتیش مکمل ہونے پر پولیس افسر کا چالان رپورٹ" },
      { id: "crpc-sec-265c", name: "CrPC Sec 265-C", sectionRef: "Section 265-C CrPC", description: "Supply of statements and documents to accused", descriptionUr: "ملزم کو چالان کاپیاں مہیا کرنے کی قانونی شرط" }
    ],
    relatedPoliceRules: [
      { ruleRef: "Police Rule 25.56", title: "Preparation of Charge Sheet / Challan", titleUr: "چالان کی تیاری کے قوانین", summary: "Rules for completing 7 columns of police report.", summaryUr: "پولیس رپورٹ کے 7 کالمز کی پرکاری کے اصول۔" }
    ],
    relatedCourtProcedures: [
      { title: "Framing of Charge (Fard-e-Jurm)", titleUr: "عدالت کی طرف سے فردِ جرم عائد کرنا", detail: "Trial Court reads charges to accused based on Column 7 facts of Challan.", detailUr: "چالان کی تحریر کی بنیاد پر عدالت ملزم پر باقاعدہ فردِ جرم عائد کرتی ہے۔" }
    ],
    relatedIOGuideSections: [
      { id: "challan-preparation-scrutiny", title: "Challan Preparation & Prosecution Approval Protocols", titleUr: "چالان فارم 173 کی تیاری اور پراسیکیوشن سے منظوری" }
    ],
    educationalFormTemplates: [
      {
        templateId: "challan-scrutiny-checklist",
        title: "Challan Pre-Submission Audit Checklist",
        titleUr: "چالان پیشی سے قبل تفتیشی آڈٹ چیک لسٹ (تعلیمی نمونہ)",
        description: "Educational audit sheet verifying all 7 columns, medical certificates, and PFSA reports before submitting to Prosecutor.",
        descriptionUr: "پراسیکیوشن بھیجنے سے پہلے 7 کالموں اور فارنزک رپورٹس کی پڑتال۔",
        fields: [
          { fieldName: "Column 6 Witness Count", fieldNameUr: "کالم 6 کے گواہوں کی تعداد", guideNote: "Verify every recovery memo witness is listed", guideNoteUr: "دیکھیں کہ ہر فرد مقبوضگی کا گواہ شامل ہے" },
          { fieldName: "PFSA Parcel Road Certificate Copy", fieldNameUr: "فارنزک لیب رسید کاپی", guideNote: "Check lab result is attached in exhibit bundle", guideNoteUr: "تصدیق کریں کہ لیب رپورٹ ساتھ منسلک ہے" }
        ]
      }
    ],
    relatedFaqs: [
      {
        question: "What is the statutory deadline for submitting Challan in Court?",
        questionUr: "عدالت میں چالان جمع کروانے کی قانونی معیاد (ٹائم لمٹ) کیا ہے؟",
        answer: "Under Sec 173(1) CrPC, Challan must be submitted within 14 days of FIR registration. If delayed, an Interim Challan must be filed.",
        answerUr: "دفعہ 173 کے تحت ایف آئی آر کے 14 دن کے اندر چالان جمع کروانا لازم ہے، تاخیر کی صورت میں انٹرم چالان پیش کیا جاتا ہے۔"
      }
    ],
    trustSystem: {
      officialSource: "CrPC 1898 Sec 173 & Police Rules Chapter 25",
      applicableJurisdiction: "All Courts and Police Stations in Pakistan",
      applicableJurisdictionUr: "پاکستان کی تمام سیشن و مجسٹریٹ عدالتیں",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-02-24",
      version: "2026.1"
    },
    keywords: ["challan form 173", "sec 173 crpc", "interim challan", "prosecution scrutiny", "7 columns", "چالان", "فارم 173"]
  }
];
