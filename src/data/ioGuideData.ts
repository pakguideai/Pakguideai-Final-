// PakGuide AI - Investigating Officer (IO) Professional Guide Data
// Complete educational & practical reference for Police Officers, Newly Appointed IOs, Supervisory Officers, Trainees & Law Students.

export interface IOWorkflowStep {
  stepNumber: number;
  title: string;
  titleUr: string;
  detail: string;
  detailUr: string;
  bestPracticeTip?: string;
  bestPracticeTipUr?: string;
}

export interface IORequiredDocument {
  docName: string;
  docNameUr: string;
  formNumber?: string;
  lawRef?: string;
  purpose: string;
  purposeUr: string;
}

export interface IOCommonMistake {
  mistake: string;
  mistakeUr: string;
  legalImpact: string;
  legalImpactUr: string;
  preventionStrategy: string;
  preventionStrategyUr: string;
}

export interface IOBestPractice {
  practice: string;
  practiceUr: string;
  explanation: string;
  explanationUr: string;
}

export interface IORelatedLaw {
  id: string;
  name: string;
  sectionRef: string;
  description: string;
  descriptionUr: string;
}

export interface IORelatedCourtProcedure {
  id: string;
  title: string;
  titleUr: string;
  description: string;
  descriptionUr: string;
}

export interface IORelatedPolicePractical {
  id: string;
  docName: string;
  docNameUr: string;
  relevance: string;
  relevanceUr: string;
}

export interface IORelatedFaq {
  question: string;
  questionUr: string;
  answer: string;
  answerUr: string;
}

export interface IOTrustSystem {
  officialSource: string;
  applicableJurisdiction: string;
  applicableJurisdictionUr: string;
  lastVerified: string;
  lastUpdated: string;
  version: string;
}

export interface IOPracticalToolsArchitecture {
  checklists: {
    id: string;
    title: string;
    titleUr: string;
    items: { text: string; textUr: string; category?: string }[];
  }[];
  evidenceChecklist: {
    itemType: string;
    itemTypeUr: string;
    packagingRule: string;
    packagingRuleUr: string;
    labTarget: string;
    labTargetUr: string;
  }[];
  timelineTracking: {
    milestone: string;
    milestoneUr: string;
    statutoryDeadline: string;
    statutoryDeadlineUr: string;
    warningTip: string;
    warningTipUr: string;
  }[];
  caseProgressTracking: {
    stageName: string;
    stageNameUr: string;
    keyDeliverable: string;
    keyDeliverableUr: string;
  }[];
  documentTemplates: {
    templateId: string;
    title: string;
    titleUr: string;
    description: string;
    descriptionUr: string;
  }[];
  supervisorReview: {
    checkpoint: string;
    checkpointUr: string;
    supervisoryRole: string;
    supervisoryRoleUr: string;
    requirement: string;
    requirementUr: string;
  }[];
}

export interface IOSection {
  id: string;
  title: string;
  titleUr: string;
  titleRomanUr: string;
  category: "Core Duties" | "Field Investigation" | "Evidence & Custody" | "Case Documentation" | "Court & Trial";
  objective: string;
  objectiveUr: string;
  practicalImportance: string;
  practicalImportanceUr: string;
  stepByStepWorkflow: IOWorkflowStep[];
  requiredDocuments: IORequiredDocument[];
  commonMistakes: IOCommonMistake[];
  bestPractices: IOBestPractice[];
  relatedLaws: IORelatedLaw[];
  relatedCourtProcedures: IORelatedCourtProcedure[];
  relatedPolicePractical: IORelatedPolicePractical[];
  relatedFaqs: IORelatedFaq[];
  trustSystem: IOTrustSystem;
  practicalToolsArchitecture: IOPracticalToolsArchitecture;
  keywords: string[];
}

export const ioSectionsData: IOSection[] = [
  {
    id: "duties-responsibilities",
    title: "1. Duties & Responsibilities of Investigating Officer",
    titleUr: "1. تفتیشی افسر کے فرائض اور ذمہ داریاں",
    titleRomanUr: "1. Tafteeshi Officer Ke Faraiz Aur Zimadarian",
    category: "Core Duties",
    objective: "To clearly define statutory powers, impartial investigation obligations, and legal boundaries of an Investigating Officer under CrPC and Police Order 2002.",
    objectiveUr: "ضابطہ فوجداری اور پولیس آرڈر 2002 کے تحت تفتیشی افسر کے قانونی اختیارات، غیر جانبدارانہ تفتیش اور اخلاقی حدود کو واضح کرنا۔",
    practicalImportance: "Ensures the IO acts as an officer of the court seeking truth rather than merely securing a conviction, preventing illegal actions that compromise prosecution.",
    practicalImportanceUr: "اس بات کو یقینی بناتا ہے کہ تفتیشی افسر صرف سزا کے بجائے سچائی کی تلاش کرے تاکہ غیر قانونی اقدامات سے کیس برباد نہ ہو۔",
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Receipt of Investigation Order & FIR Copy",
        titleUr: "تفتیش کا احکام اور ایف آئی آر کا حصول",
        detail: "Receive Form 24.5 (FIR) copy from SHO / Moharrir and record entry in Police Station Register No. II (Roznamcha).",
        detailUr: "ایس ایچ او یا محرر سے ایف آئی آر حاصل کریں اور روزنامچہ (رجسٹر نمبر 2) میں تفتیش پر روانگی کا اندراج کریں۔",
        bestPracticeTip: "Always note exact time and date of FIR delivery to avoid allegations of delayed investigation.",
        bestPracticeTipUr: "تاخیر سے تفتیش شروع کرنے کے اعتراض سے بچنے کے لیے وقت کا درست اندراج کریں۔"
      },
      {
        stepNumber: 2,
        title: "Initial Case Review & Statutory Power Verification",
        titleUr: "ابتدائی کیس جائز اور قانونی اختیارات کی تصدیق",
        detail: "Verify whether the offence is Cognizable (Sec 156 CrPC) or Non-Cognizable (Sec 155 CrPC requiring Magistrate Order).",
        detailUr: "یہ تصدیق کریں کہ جرم قابلِ دست اندازی (دفعہ 156) ہے یا ناقابلِ دست اندازی (دفعہ 155 جس میں مجسٹریٹ کا حکم ضروری ہے)۔"
      },
      {
        stepNumber: 3,
        title: "Immediate Crime Scene Proceeding",
        titleUr: "فوری موقع واردات پر روانگی",
        detail: "Proceed to the crime scene immediately with investigation kit, police photographer, and crime scene preservation tools.",
        detailUr: "تفتیشی کٹ، فوتو گرافر اور ضروری آلات کے ساتھ فوری طور پر موقعِ واردات پر پہنچیں۔"
      },
      {
        stepNumber: 4,
        title: "Impartial Truth Seeking & Fair Recording",
        titleUr: "غیر جانبدارانہ سچائی کی تلاش اور اندراج",
        detail: "Collect both incriminating and exculpatory evidence. Under Art 164 QSO & Sec 161 CrPC, IO must record true statements.",
        detailUr: "ملزم کے حق اور خلاف، دونوں قسم کے شواہد اکٹھے کریں اور غیر جانبدارانہ انداز میں ریکارڈ رکھیں۔"
      }
    ],
    requiredDocuments: [
      { docName: "First Information Report (Form 24.5)", docNameUr: "ایف آئی آر (فارم 24.5)", formNumber: "Form 24.5", lawRef: "CrPC Sec 154", purpose: "Primary basis of cognizable investigation", purposeUr: "تفتیش کا بنیادی ماخذ" },
      { docName: "Daily Diary Entry (Roznamcha)", docNameUr: "روزنامچہ کی رپٹ", formNumber: "Register II", lawRef: "Police Rules 22.48", purpose: "Proves departure and return timing of IO", purposeUr: "تفتیشی افسر کی روانگی و آمد کا ثبوت" }
    ],
    commonMistakes: [
      {
        mistake: "Investigating non-cognizable offence without Magistrate sanction under Sec 155(2) CrPC.",
        mistakeUr: "مجسٹریٹ کے حکم کے بغیر ناقابلِ دست اندازی جرم کی تفتیش شروع کرنا۔",
        legalImpact: "Entire investigation becomes illegal and void ab initio in court.",
        legalImpactUr: "عدالت میں پوری تفتیش کالعدم اور غیر قانونی قرار پاتی ہے۔",
        preventionStrategy: "Check PPC schedule before initiating field investigation.",
        preventionStrategyUr: "فیلڈ کارروائی سے قبل تعزیراتِ پاکستان کے شیڈول کی تصدیق کریں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Maintain strict neutrality and transparent documentation.",
        practiceUr: "کامل غیر جانبداری اور شفاف دستاویزات برقرار رکھیں۔",
        explanation: "Courts evaluate IO conduct through Case Diaries (Zimni); transparent notes establish credibility.",
        explanationUr: "عدالتیں ضمنی کے ذریعے تفتیشی افسر کے کردار کا جائزہ لیتی ہیں۔"
      }
    ],
    relatedLaws: [
      { id: "crpc-sec-154", name: "CrPC Sec 154", sectionRef: "Section 154 CrPC", description: "Information in cognizable cases", descriptionUr: "قابلِ دست اندازی مقدمات میں اطلاع" },
      { id: "crpc-sec-156", name: "CrPC Sec 156", sectionRef: "Section 156 CrPC", description: "Investigation into cognizable cases", descriptionUr: "قابلِ دست اندازی جرائم میں تفتیشی اختیارات" },
      { id: "police-rule-25-1", name: "Police Rules 1934 - Ch 25", sectionRef: "PR 25.1", description: "Powers and duties of Investigating Officers", descriptionUr: "تفتیشی افسران کے فرائض اور اختیارات" }
    ],
    relatedCourtProcedures: [
      { id: "court-io-testimony", title: "IO Court Testimony & Cross Examination", titleUr: "عدالت میں تفتیشی افسر کا بیان و جرح", description: "Standard protocol when IO appears as witness in Trial Court.", descriptionUr: "ٹرائل کورٹ میں بطور گواہ پیشی کا طریقہ کار۔" }
    ],
    relatedPolicePractical: [
      { id: "fir-sample", docName: "FIR Sample & Procedure", docNameUr: "ایف آئی آر کا نمونہ اور طریقہ کار", relevance: "Primary document assigning investigation to IO.", relevanceUr: "تفتیش کا آغاز کرنے والی بنیادی دستاویز۔" },
      { id: "case-diary-zimni", docName: "Case Diary (Zimni)", docNameUr: "ضمنی (کیس ڈائری)", relevance: "Official record of IO daily steps.", relevanceUr: "روزمرہ کی تفتیشی کارروائی کا تحریری ریکارڈ۔" }
    ],
    relatedFaqs: [
      {
        question: "Can an IO be changed if complainant or accused alleges bias?",
        questionUr: "کیا تعصب کے الزام پر تفتیشی افسر تبدیل ہو سکتا ہے؟",
        answer: "Yes, under Police Order 2002 Art 18(6), a District Standing Board or DPO can change the IO upon genuine grievances.",
        answerUr: "جی ہاں، پولیس آرڈر 2002 کی دفعہ 18(6) کے تحت ٹھوس وجوہات پر تفتیش تبدیل کی جا سکتی ہے۔"
      }
    ],
    trustSystem: {
      officialSource: "Code of Criminal Procedure 1898 & Police Rules 1934 Chapter 25",
      applicableJurisdiction: "Whole of Pakistan (Federal & Provincial Police Forces)",
      applicableJurisdictionUr: "پورا پاکستان (وفاقی اور صوبائی پولیس)",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-01-15",
      version: "2026.1"
    },
    practicalToolsArchitecture: {
      checklists: [
        {
          id: "io-initial-duties-chk",
          title: "Initial IO Duty Checklist",
          titleUr: "ابتدائی تفتیشی چیک لسٹ",
          items: [
            { text: "Verify FIR copy and FIR number correctness", textUr: "ایف آئی آر کا نمبر اور کاپی چیک کریں" },
            { text: "Log departure entry in Roznamcha (Register II)", textUr: "روزنامچہ میں روانگی درج کریں" },
            { text: "Carry Crime Scene Kit & Sample Container Jars", textUr: "کرائم سین کٹ اور پارسل برتن ساتھ رکھیں" }
          ]
        }
      ],
      evidenceChecklist: [
        { itemType: "FIR Document", itemTypeUr: "ایف آئی آر دستاویز", packagingRule: "Original file folder with case register", packagingRuleUr: "کیس فائل ہولڈر میں محفوظ رکھیں", labTarget: "Court record submission", labTargetUr: "عدالتی ریکارڈ" }
      ],
      timelineTracking: [
        { milestone: "FIR Delivery to IO", milestoneUr: "تفتیشی افسر کو ایف آئی آر کی موصولی", statutoryDeadline: "Immediate (Within 1 hour)", statutoryDeadlineUr: "فوری (1 گھنٹے کے اندر)", warningTip: "Delay weakens prosecution case", warningTipUr: "تاخیر سے کیس کمزور ہوتا ہے" }
      ],
      caseProgressTracking: [
        { stageName: "Assigned", stageNameUr: "تفتیش تفویض", keyDeliverable: "Roznamcha Departure Entry", keyDeliverableUr: "روانگی روزنامچہ" }
      ],
      documentTemplates: [
        { templateId: "io-assignment-memo", title: "IO Case Takeover Memo", titleUr: "تفتیش سنبھالنے کی یادداشت", description: "Standard form for receiving case file from Moharrir.", descriptionUr: "محرر سے کیس کا چارج لینے کا فارم۔" }
      ],
      supervisorReview: [
        { checkpoint: "FIR Readout & Offence Verification", checkpointUr: "جرم کی درستگی کا جائزہ", supervisoryRole: "DSP / Legal Inspector", supervisoryRoleUr: "ڈی ایس پی / لیگل انسپکٹر", requirement: "Ensure cognizability before field raids", requirementUr: "ریڈ سے قبل جرم کے قابل دست اندازی ہونے کی تصدیق" }
      ]
    },
    keywords: ["io duties", "investigating officer responsibilities", "police rules 25.1", "crpc 156", "tafteeshi officer faraiz", "تلاشِ حقیقت", "تفتیشی افسر"]
  },
  {
    id: "investigation-planning",
    title: "2. Investigation Planning & Case Strategy",
    titleUr: "2. تفتیشی منصوبہ بندی اور کیس کی حکمتِ عملی",
    titleRomanUr: "2. Tafteeshi Plan Aur Case Ki Hikmat e Amli",
    category: "Field Investigation",
    objective: "To equip IOs with systematic planning techniques, hypothesis formulation, evidence mapping, and motive identification.",
    objectiveUr: "تفتیشی افسر کو منظم منصوبہ بندی، مفروضات قائم کرنے اور شواہد کی کڑی جوڑنے کی تربیت دینا۔",
    practicalImportance: "Prevents aimless raids and investigation drift, ensuring every legal element (Mensa Rea & Actus Reus) is systematically proved.",
    practicalImportanceUr: "بے مقصد چھاپوں اور وقت کے ضیاع کو روکتا ہے اور جرم کے تمام قانونی عناصر کی تکمیل کو یقینی بناتا ہے۔",
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Deconstruct Penal Offence Elements (Ingredients)",
        titleUr: "جرم کے قانونی اجزا کی الگ تھلگ جانچ",
        detail: "Identify core ingredients (e.g., for Sec 302 PPC: Intent + Cause of Death; for Sec 420 PPC: Dishonest inducement + Property transfer).",
        detailUr: "تعزیراتِ پاکستان کی متعلقہ دفعہ کے تمام قانونی عناصر (مثلاً نیت، عمل، مالی نقصان) کی فہرست بنائیں۔"
      },
      {
        stepNumber: 2,
        title: "Formulate Working Hypotheses & Angles",
        titleUr: "تفتیشی مفروضات اور زاویوں کی تشکیل",
        detail: "Develop multiple investigative theories (e.g., robbery motive, personal enmity, financial dispute, cyber fraud).",
        detailUr: "مختلف زاویوں سے مفروضات قائم کریں (مثلاً ذاتی دشمنی، مالیاتی تنازعہ، ڈکیتی)۔"
      },
      {
        stepNumber: 3,
        title: "Evidence Matrix & Source Mapping",
        titleUr: "شواہد کا چارٹ اور ذرائع کا تعیّن",
        detail: "Map required evidence to specific sources: Ocular (witnesses), Documentary (bank/call records), Forensic (DNA/ballistics), Digital (CCTV/Geo-fencing).",
        detailUr: "ہر ثبوت کو اس کے منبع سے جوڑیں: زبانی گواہ، دفتری رکارڈ، کال ڈاٹا (CDR)، فارنزک اور سی سی ٹی وی۔"
      }
    ],
    requiredDocuments: [
      { docName: "Case Planning Sheet", docNameUr: "تفتیشی حکمتِ عملی شیٹ", purpose: "Internal IO progress outline", purposeUr: "اندرونی کارروائی کی خاکہ بندی" },
      { docName: "Call Detail Record (CDR) Request Form", docNameUr: "سی ڈی آر کی درخواست فارم", lawRef: "QSO Art 164", purpose: "Geo-location and contact analysis", purposeUr: "موقع و موبائل رابطہ کی تصدیق" }
    ],
    commonMistakes: [
      {
        mistake: "Relying solely on suspect confession without corroborating physical or forensic evidence.",
        mistakeUr: "صرف اعترافِ جرم پر انحصار کرنا اور فارنزک ثبوت نظر انداز کر دینا۔",
        legalImpact: "Confession before police is inadmissible under Art 38 QSO.",
        legalImpactUr: "پولیس کے سامنے اعتراف قانوناً ناقابلِ قبول ہے (قانونِ شہادت آرٹیکل 38)۔",
        preventionStrategy: "Build chain of independent physical evidence.",
        preventionStrategyUr: "آزادانہ جسمانی و فارنزک شواہد کی زنجیر بنائیں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Use digital geo-fencing and CDR together with ocular testimony.",
        practiceUr: "کال ڈیٹا (CDR) اور موقع کے گواہوں کا باہمی موازنہ کریں۔",
        explanation: "Corroborating technical data with human witnesses creates bulletproof court cases.",
        explanationUr: "تکنیکی ڈیٹا اور گواہوں کی ہم آہنگی مضبوط عدالت کیس بناتی ہے۔"
      }
    ],
    relatedLaws: [
      { id: "qso-art-164", name: "QSO Art 164", sectionRef: "Article 164 QSO 1984", description: "Admissibility of modern device evidence", descriptionUr: "جدید آلات اور ڈیٹا کا ثبوتی جواز" }
    ],
    relatedCourtProcedures: [
      { id: "court-evidence-relevancy", title: "Relevancy of Facts in Evidence", titleUr: "حقائق کا تعلق اور ثبوتی وزن", description: "How judge tests link between investigation facts.", descriptionUr: "عدالت کس طرح حقائق اور شواہد کا باہمی تعلق پرکھتی ہے۔" }
    ],
    relatedPolicePractical: [
      { id: "investigation-flow", docName: "Investigation Workflow Diagram", docNameUr: "تفتیشی مراحل کی ڈایاگرام", relevance: "Overall step-by-step framework.", relevanceUr: "تمام تفتیشی مراحل کی بصری گائیڈ۔" }
    ],
    relatedFaqs: [
      {
        question: "Is CDR alone sufficient to convict an accused?",
        questionUr: "کیا صرف کال ڈیٹا (CDR) کی بنیاد پر سزا ہو سکتی ہے؟",
        answer: "No. Supreme Court of Pakistan holds CDR is corroborative evidence only and requires primary ocular or physical proof.",
        answerUr: "نہیں۔سپریم کورٹ کے مطابق سی ڈی آر صرف تائیدی ثبوت ہے، بنیادی ثبوت ضروری ہے۔"
      }
    ],
    trustSystem: {
      officialSource: "Police Rules 1934 & Criminal Investigation Department (CID) SOPs",
      applicableJurisdiction: "All Police Jurisdictions in Pakistan",
      applicableJurisdictionUr: "پاکستان کی تمام پولیس حدود",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-02-01",
      version: "2026.1"
    },
    practicalToolsArchitecture: {
      checklists: [
        {
          id: "planning-matrix-chk",
          title: "Investigation Strategy Checklist",
          titleUr: "حکمتِ عملی چیک لسٹ",
          items: [
            { text: "List all legal ingredients of section", textUr: "دفعہ کے تمام قانونی عناصر نوٹ کریں" },
            { text: "Apply for CDR / Geo-fencing within 24 hrs", textUr: "24 گھنٹے میں سی ڈی آر کی درخواست دیں" },
            { text: "Identify motive (Adawat / Financial / Heat of passion)", textUr: "وجہِ عناد (عُداوت/مالی) کا تعیّن کریں" }
          ]
        }
      ],
      evidenceChecklist: [
        { itemType: "CCTV Footage & CDR Disk", itemTypeUr: "سی سی ٹی وی فوٹیج و سی ڈی آر ڈسک", packagingRule: "Sealed anti-static bag with hash key log", packagingRuleUr: "اینٹی سٹیٹک لفافہ اور ہیش کی لاگ", labTarget: "PFSA Digital Forensics Lab", labTargetUr: "پی ایف ایس اے ڈیجیٹل لیب" }
      ],
      timelineTracking: [
        { milestone: "CDR & CCTV Retrieval", milestoneUr: "سی سی ٹی وی اور کال ڈیٹا کا حصول", statutoryDeadline: "48 Hours from FIR", statutoryDeadlineUr: "ایف آئی آر سے 48 گھنٹے کے اندر", warningTip: "CCTV overwriting standard is 7 days", warningTipUr: "سی سی ٹی وی کا ڈیٹا ڈیلیٹ ہونے کا خدشہ" }
      ],
      caseProgressTracking: [
        { stageName: "Planning Complete", stageNameUr: "منصوبہ بندی مکمل", keyDeliverable: "Evidence Matrix Chart", keyDeliverableUr: "شواہد کا جدول" }
      ],
      documentTemplates: [
        { templateId: "cdr-application-template", title: "Official CDR Application Letter", titleUr: "سی ڈی آر کے لیے باضابطہ مراسلہ", description: "Standard request letter sent to Telecom/SSPD.", descriptionUr: "ٹیلی کام کپمنیوں کو سی ڈی آر بھیجنے کا خط۔" }
      ],
      supervisorReview: [
        { checkpoint: "Investigation Line of Action Approval", checkpointUr: "تفتیشی سمت کی منظوری", supervisoryRole: "SDPO / Sub-Divisional Officer", supervisoryRoleUr: "ایس ڈی پی او", requirement: "Review case theory before arrests", requirementUr: "گرفتاریوں سے پہلے ثبوتی مفروضات کا جائزہ" }
      ]
    },
    keywords: ["investigation planning", "case strategy", "cdr geo fencing", "qso 164", "tafteeshi mansooba", "مفروضات", "تفتیشی سمت"]
  },
  {
    id: "crime-scene-management",
    title: "3. Crime Scene Management & Cordoning",
    titleUr: "3. کرائم سین مینیجمنٹ اور موقعِ واردات کو محفوظ بنانا",
    titleRomanUr: "3. Crime Scene Management Aur Mauqa e Waardat Ka Tahafuz",
    category: "Field Investigation",
    objective: "To instruct IOs on securing crime scenes, preventing contamination, photography, videography, and preparing accurate Site Plans (Naqsha Mauqa).",
    objectiveUr: "موقعِ واردات کو محفوظ بنانے، شواہد کی آلودگی کو روکنے، فوٹوگرافی اور نقشہ موقع کی تیاری کی جامع رہنمائی۔",
    practicalImportance: "The crime scene is the primary source of physical truth; early contamination ruins physical evidence like fingerprints and DNA.",
    practicalImportanceUr: "موقعِ واردات جسمانی شواہد کا بنیادی منبع ہے؛ ذرا سی غفلت فنگر پرنٹس اور ڈی این اے ضائع کر دیتی ہے۔",
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Cordon Off the Area (Inner & Outer Perimeter)",
        titleUr: "منظرِ واردات کی گھیرا بندی (اندرونی و بیرونی حائل)",
        detail: "Establish double perimeter using crime scene tape. Allow entry strictly to IO, Crime Scene Unit, and Medical Officers.",
        detailUr: "کرائم سین ٹیپ کے ذریعے گھیراؤ کریں۔ صرف مجاز تفتیشی، کرائم یونٹ اور لیڈی پولیس کو اندر جانے دیں۔"
      },
      {
        stepNumber: 2,
        title: "Comprehensive Photography & Videography",
        titleUr: "مکمل فوٹو گرافی اور ویڈیو ریکارڈنگ",
        detail: "Take overall wide shots, medium shots, and close-ups with scale markers before moving any object.",
        detailUr: "کسی چیز کو چھونے سے پہلے وسیع منظر، درمیانی شاٹس اور پیمانے (Scale) کے ساتھ قریبی تصویریں لیں۔"
      },
      {
        stepNumber: 3,
        title: "Preparation of Site Plan (Naqsha Mauqa - Scaled & Unscaled)",
        titleUr: "نقشہ موقع (نظری و پيمائشی) کی تیاری",
        detail: "Prepare Unscaled Site Plan (Naqsha Nazri) on spot and get Scaled Site Plan (Naqsha Paimaishi) prepared by Revenue Patwari or Draftsman.",
        detailUr: "موقع پر نقشہ نظری بنائیں اور بعد میں پٹواڑی یا ڈرافٹس مین سے پيمائشی نقشہ تیار کروائیں۔"
      }
    ],
    requiredDocuments: [
      { docName: "Unscaled Site Plan (Naqsha Nazri)", docNameUr: "نقشہ موقع نظری", lawRef: "Police Rules 25.13", purpose: "Depicts layout, directions, north arrow, and key evidence spots", purposeUr: "واقعہ کی سمتیں اور متبادل راستے دکھانا" },
      { docName: "Crime Scene Log Sheet", docNameUr: "کرائم سین لاگ شیٹ", purpose: "Records every person entering/leaving scene", purposeUr: "موقع پر آنے جانے والوں کی فہرست" }
    ],
    commonMistakes: [
      {
        mistake: "Failing to mark North arrow or key distance points on Naqsha Nazri.",
        mistakeUr: "نقشہ نظری پر شمالی سمت اور فاصلے کی پیمائش نہ لکھنا۔",
        legalImpact: "Defense attorneys discredit line of sight and light conditions during trial.",
        legalImpactUr: "وکیلِ صفائی عدالت میں دیکھائی اور روشنی کے ذرائع کو مشکوک ثابت کر دیتا ہے۔",
        preventionStrategy: "Use compass for North indicator and measuring tape for exact feet/yards.",
        preventionStrategyUr: "قطب نما سے سمتِ شمال اور فیتا سے فاصلہ ناپ کر درج کریں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Record 360-degree video walkthrough before lifting any physical article.",
        practiceUr: "کوئی چیز اٹھانے سے پہلے 360 ڈگری ویڈیو واک تھرو بنائیں۔",
        explanation: "Digital video provides unimpeachable proof of scene integrity.",
        explanationUr: "ڈیجیٹل ویڈیو موقع کی اصل حالت کا بلا شک و شبہ ثبوت ہے۔"
      }
    ],
    relatedLaws: [
      { id: "police-rule-25-13", name: "Police Rule 25.13", sectionRef: "PR 25.13", description: "Plans of crime scenes and site maps", descriptionUr: "نقشہ جات موقعِ واردات" },
      { id: "qso-art-46", name: "QSO Art 46", sectionRef: "Article 46 QSO", description: "Relevancy of site maps prepared by public servant", descriptionUr: "سرکاری ملازم کے تیار کردہ نقشہ موقع کا ثبوتی وزن" }
    ],
    relatedCourtProcedures: [
      { id: "court-site-plan-exhibit", title: "Exhibiting Site Maps in Court", titleUr: "عدالت میں نقشہ موقع بطور نمائش (Exhibit) پیش کرنا", description: "Formal procedure for Patwari / Draftsman to prove site map in witness box.", descriptionUr: "پٹواڑی یا ڈرافٹس مین کے ذریعے نقشہ ثابت کرنے کا عدالتی عمل۔" }
    ],
    relatedPolicePractical: [
      { id: "site-plan", docName: "Site Plan (Naqsha Mauqa)", docNameUr: "نقشہ موقع (نمونہ فارم)", relevance: "Practical sample of scaled and unscaled site maps.", relevanceUr: "نظری و پیمائشی نقشہ موقع کا فارمیٹ۔" }
    ],
    relatedFaqs: [
      {
        question: "Who can prove the Scaled Site Plan in Court?",
        questionUr: "عدالت میں نقشہ پيمائشی کون ثابت کر سکتا ہے؟",
        answer: "Only the Draftsman/Patwari who measured and drafted it can appear as a witness to prove it.",
        answerUr: "صرف وہی ڈرافٹس مین یا پٹواڑی جو پيمائش کر کے نقشہ بنائے گا، گواہی دے کر ثابت کر سکتا ہے۔"
      }
    ],
    trustSystem: {
      officialSource: "PFSA Forensic Crime Scene SOPs & Police Rules 1934 Chapter 25",
      applicableJurisdiction: "Federal & All Provincial Police Forces",
      applicableJurisdictionUr: "وفاقی اور تمام صوبائی پولیس",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-01-20",
      version: "2026.1"
    },
    practicalToolsArchitecture: {
      checklists: [
        {
          id: "crime-scene-sec-chk",
          title: "Crime Scene Cordon Checklist",
          titleUr: "کرائم سین گھیراؤ چیک لسٹ",
          items: [
            { text: "Tape off inner perimeter (20-meter radius)", textUr: "اندرونی حدود کو ٹیپ سے بند کریں" },
            { text: "Post guard officer at entrance point", textUr: "داخلے کے راستے پر پولیس اہلکار ڈیوٹی لگائیں" },
            { text: "Log entry of Forensic Experts & Medical Team", textUr: "فارنزک ٹیم کی آمد کا وقت درج کریں" }
          ]
        }
      ],
      evidenceChecklist: [
        { itemType: "Blood Stains / Shell Casings", itemTypeUr: "خون کے دھبے / گولی کے خول", packagingRule: "Sterile swab / paper envelope (Never plastic)", packagingRuleUr: "سوٹا کپاس / کاغذی لفافہ (پلاسٹک ہرگز نہیں)", labTarget: "PFSA Serology & Firearms Lab", labTargetUr: "پی ایف ایس اے سیرولوجی و فائر آرم" }
      ],
      timelineTracking: [
        { milestone: "Crime Scene Cordon", milestoneUr: "موقع کا گھیراؤ", statutoryDeadline: "Within 30 mins of police arrival", statutoryDeadlineUr: "پہنچنے کے 30 منٹ میں", warningTip: "Crowd movement ruins shoe prints & DNA", warningTipUr: "ہجوم سے قدموں کے نشانات ضائع ہوتے ہیں" }
      ],
      caseProgressTracking: [
        { stageName: "Scene Secured", stageNameUr: "موقع محفوظ", keyDeliverable: "Naqsha Nazri & Crime Scene Log", keyDeliverableUr: "نقشہ نظری اور لاگ شیٹ" }
      ],
      documentTemplates: [
        { templateId: "naqsha-nazri-template", title: "Naqsha Nazri Blueprint Form", titleUr: "نقشہ موقع نظری بل پرنٹ فارم", description: "Standard sheet with compass layout and legend box.", descriptionUr: "سمتوں کے تیر اور علامات کے ساتھ نقشہ کا فارم۔" }
      ],
      supervisorReview: [
        { checkpoint: "Crime Scene Integrity Inspection", checkpointUr: "موقع کی حفاظت کا جائزہ", supervisoryRole: "Crime Scene Specialist / DSP", supervisoryRoleUr: "ڈی ایس پی تفتیش", requirement: "Verify photo log before clearing crime scene", requirementUr: "موقع کھولنے سے قبل فوٹو لاگ کا معائنہ" }
      ]
    },
    keywords: ["crime scene management", "naqsha mauqa", "site plan", "cordon police", "pfsa crime scene", "نقشہ موقع", "کرائم سین"]
  },
  {
    id: "evidence-collection-preservation",
    title: "4. Evidence Collection & Preservation (Chain of Custody)",
    titleUr: "4. شواہد کا حصول اور حفاظت (چَین آف کسٹڈی)",
    titleRomanUr: "4. Evidence Collection Aur Chain of Custody",
    category: "Evidence & Custody",
    objective: "To guide IOs on scientific evidence recovery, preparing Recovery Memos (Fard Parcha Kashaadgi / Fard Maqboodgi), seal preservation, and Malkhana logging.",
    objectiveUr: "فردِ مقبوضگی، برآمدگی یادداشت، موہر پارسل اور مالخانہ اندراج کے قانونی و فارنزک طریقوں کی رہنمائی۔",
    practicalImportance: "A break in the Chain of Custody makes physical evidence inadmissible in court, leading to benefit of doubt acquittals.",
    practicalImportanceUr: "چین آف کسٹڈی میں ذرا سے خلا کی وجہ سے اہم ترین ثبوت بھی عدالت میں مسترد ہو جاتے ہیں اور ملزم بری ہو جاتا ہے۔",
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Lifting Physical & Biological Evidence with Protection",
        titleUr: "جسمانی اور بائیولوجیکل شواہد کی بحفاظت برآمدگی",
        detail: "Wear sterile nitrile gloves. Use tweezers for shell casings, paper bags for bloodstained clothes (to prevent mold), and cardboard boxes for weapons.",
        detailUr: "دستانے پہنیں۔ کاغذی لفافوں میں خون آلود کپڑے اور کارڈ بورڈ میں اسلحہ رکھیں۔"
      },
      {
        stepNumber: 2,
        title: "Preparation of Recovery Memo (Fard Maqboodgi / Fard Parcha Kashaadgi)",
        titleUr: "فرد مقبوضگی / برآمدگی یادداشت کی تیاری",
        detail: "Draft recovery memo listing exact item details, serial numbers, marks, exact recovery spot, signed by 2 independent private witnesses (Sec 103 CrPC).",
        detailUr: "دفعہ 103 کے تحت 2 نجی اور آزاد گواہوں کی موجودگی میں موقع پر فرد مقبوضگی لکھیں جس پر ہر چیز کے نمبر اور نشانات ہوں۔"
      },
      {
        stepNumber: 3,
        title: "Sealing Parcel with IO Brass Seal (Mohar Parcel)",
        titleUr: "تفتیشی افسر کے پیتل کے مہر (Seal) سے پارسل کی سیلنگ",
        detail: "Package item, apply red sealing wax (Lakh), stamp with IO personal brass seal monogram, and retain seal impression sample.",
        detailUr: "سرخ لاکھ لگا کر تفتیشی کی مہر سے پارسل سیل کریں اور مہر کا نمونہ ساتھ رکھیں۔"
      },
      {
        stepNumber: 4,
        title: "Malkhana Entry & PFSA Dispatch Protocol",
        titleUr: "مالخانہ اندراج (رجسٹر 19) اور لیبارٹری روانگی",
        detail: "Deposit parcel with Moharrir Malkhana under Register No. XIX entry. Dispatch to Punjab Forensic Science Agency (PFSA) within 72 hours via Road Certificate (RC).",
        detailUr: "مالخانہ کے رجسٹر 19 میں اندراج کروائیں اور روڈ سرٹیفکیٹ (RC) کے ذریعے 72 گھنٹے کے اندر فارنزک لیب بھیجیں۔"
      }
    ],
    requiredDocuments: [
      { docName: "Recovery Memo (Fard Maqboodgi / Fard Kashaadgi)", docNameUr: "فردِ مقبوضگی / فردِ برآمدگی", lawRef: "CrPC Sec 103", purpose: "Proves recovery of incriminating weapon/item from accused or scene", purposeUr: "موقع یا ملزم سے مال کی برآمدگی ثابت کرنا" },
      { docName: "Road Certificate (RC)", docNameUr: "روڈ سرٹیفکیٹ (آر سی)", lawRef: "Police Rules 22.70", purpose: "Tracks transit of evidence parcel from Police Station to PFSA Forensic Lab", purposeUr: "مالخانہ سے فارنزک لیبارٹری تک پارسل کی بحفاظت منتقلی" }
    ],
    commonMistakes: [
      {
        mistake: "Placing damp bloodstained clothes in plastic polythene bags.",
        mistakeUr: "نمی والے خون آلود کپڑوں کو پلاسٹک کی تھیلیوں میں رکھنا۔",
        legalImpact: "Biological decay and mold destroy DNA evidence completely.",
        legalImpactUr: "پلاسٹک میں فنگس لگنے سے ڈی این اے ثبوت مکمل طور پر ضائع ہو جاتا ہے۔",
        preventionStrategy: "Air-dry biological items in shade and use breathable paper bags.",
        preventionStrategyUr: "سائے میں خشک کر کے کاغذی لفافوں کا استعمال کریں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Obtain signatures of independent locality witnesses on Fard Recovery.",
        practiceUr: "فردِ برآمدگی پر محلے کے 2 نجی آزاد گواہوں کے دستخط لیں۔",
        explanation: "Sec 103 CrPC mandates respectability of witnesses to prevent allegations of police planting evidence.",
        explanationUr: "دفعہ 103 کے تحت نجی گواہان سے جعلی برآمدگی کے تمام الزامات ختم ہو جاتے ہیں۔"
      }
    ],
    relatedLaws: [
      { id: "crpc-sec-103", name: "CrPC Sec 103", sectionRef: "Section 103 CrPC", description: "Search to be made in presence of witnesses", descriptionUr: "گواہان کی موجودگی میں برآمدگی و تلاشی" },
      { id: "qso-art-40", name: "QSO Art 40", sectionRef: "Article 40 QSO 1984", description: "Information received from accused leading to discovery", descriptionUr: "ملزم کے انکشاف پر ہونے والی برآمدگی کا ثبوتی جواز" }
    ],
    relatedCourtProcedures: [
      { id: "court-malkhana-moharer-testimony", title: "Moharrir Malkhana Court Testimony", titleUr: "محرر مالخانہ کا عدالتی بیان", description: "Proving safe custody in court through Register XIX.", descriptionUr: "رجسٹر 19 کے ذریعے عدالت میں شواہد کی محفوظ تحویل ثابت کرنا۔" }
    ],
    relatedPolicePractical: [
      { id: "recovery-memo", docName: "Recovery Memo (Fard Maqboodgi)", docNameUr: "فردِ مقبوضگی (نمونہ فارم)", relevance: "Official format for recovering weapons/stolen property.", relevanceUr: "اسلحہ و مسروقہ مال کی برآمدگی کا فارمیٹ۔" }
    ],
    relatedFaqs: [
      {
        question: "What happens if private witnesses fail to support recovery in Court?",
        questionUr: "اگر نجی گواہ عدالت میں برآمدگی سے منحرف ہو جائیں تو کیا ہوگا؟",
        answer: "Under Art 40 QSO, police witness testimony can still be relied upon if IO chain of custody and seal integrity are intact.",
        answerUr: "اگر تفتیشی کی سیلنگ اور چین آف کسٹڈی درست ہو تو پولیس گواہی کی بنیاد پر بھی ثبوت قبول ہو سکتا ہے۔"
      }
    ],
    trustSystem: {
      officialSource: "PFSA Evidence Handling Manual & High Court Rules Vol III",
      applicableJurisdiction: "All Courts and Police Stations in Pakistan",
      applicableJurisdictionUr: "پاکستان کی تمام عدالتیں اور تھانے",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-02-10",
      version: "2026.1"
    },
    practicalToolsArchitecture: {
      checklists: [
        {
          id: "evidence-custody-chk",
          title: "Evidence Preservation Checklist",
          titleUr: "شواہد کی حفاظت و سیلنگ چیک لسٹ",
          items: [
            { text: "Air-dry biological garments before packaging", textUr: "خون آلود کپڑوں کو سائے میں خشک کریں" },
            { text: "Affix IO personal brass seal monogram on wax", textUr: "سرخ لاکھ پر اپنی پیتل کی مہر ثبت کریں" },
            { text: "Log parcel entry in Register 19 (Malkhana Register)", textUr: "رجسٹر نمبر 19 مالخانہ میں اندراج درج کریں" }
          ]
        }
      ],
      evidenceChecklist: [
        { itemType: "Firearms / Spent Cartridges", itemTypeUr: "پسٹل / بندوق / خول", packagingRule: "Hard paper box, sealed with wax monogram", packagingRuleUr: "سخت گتے کا ڈبہ، لاکھ اور مہر بند", labTarget: "PFSA Forensic Ballistics Lab", labTargetUr: "پی ایف ایس اے بیلسٹک لیب" }
      ],
      timelineTracking: [
        { milestone: "Dispatch to Forensic Lab (PFSA)", milestoneUr: "فارنزک لیبارٹری روانگی", statutoryDeadline: "Within 72 Hours of Recovery", statutoryDeadlineUr: "برآمدگی کے 72 گھنٹے میں", warningTip: "Delay in sending firearms invalidates ballistics match", warningTipUr: "تاخیر سے ہتھیاروں کی میچنگ مشکوک ہوتی ہے" }
      ],
      caseProgressTracking: [
        { stageName: "Evidence Dispatched", stageNameUr: "شواہد روانہ", keyDeliverable: "Road Certificate & PFSA Receipt", keyDeliverableUr: "روڈ سرٹیفکیٹ اور پی ایف ایس اے رسیپٹ" }
      ],
      documentTemplates: [
        { templateId: "fard-maqboodgi-template", title: "Fard Maqboodgi Recovery Template", titleUr: "فردِ مقبوضگی فارم ٹیمپلیٹ", description: "Standard form with witness columns and seal sample space.", descriptionUr: "گواہان کے نام و وولدیت اور مہر کے جگہ کے ساتھ فارم۔" }
      ],
      supervisorReview: [
        { checkpoint: "Chain of Custody Audit", checkpointUr: "چَین آف کسٹڈی کا تفتیشی آڈٹ", supervisoryRole: "Incharge Investigation / SHO", supervisoryRoleUr: "انچارج تفتیش", requirement: "Verify Register XIX entries and RC stamps", requirementUr: "مالخانہ کے رجسٹر 19 کی تفتیش اور آر سی کا معائنہ" }
      ]
    },
    keywords: ["evidence collection", "chain of custody", "fard maqboodgi", "crpc 103", "pfsa dispatch", "fard kashaadgi", "فرد مقبوضگی", "مالخانہ"]
  },
  {
    id: "witness-handling",
    title: "5. Witness Handling & Section 161 CrPC Statements",
    titleUr: "5. گواہان کی ہینڈلنگ اور دفعہ 161 کے بیان کی قلمبندی",
    titleRomanUr: "5. Gawahon Ke Bayaanat (Sec 161 CrPC)",
    category: "Field Investigation",
    objective: "To guide IOs on conducting effective witness interviews, avoiding coercion, recording accurate Sec 161 CrPC statements, and managing ocular corroboration.",
    objectiveUr: "دفعہ 161 ضابطہ فوجداری کے تحت گواہوں کے بیانات کی شفاف تحریر اور غیر ضروری تاخیر سے بچنے کی تربیت۔",
    practicalImportance: "Ocular testimony is the backbone of criminal trials in Pakistan; delays or contradictions in Sec 161 statements shatter witness credibility.",
    practicalImportanceUr: "پاکستان کی عدالتوں میں چشم دید گواہی ریڑھ کی ہڈی ہے؛ 161 کے بیان میں تاخیر گواہ کو جھوٹا ثابت کر دیتی ہے۔",
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Immediate Interview & Identification of Witnesses",
        titleUr: "گواہان سے فوری انٹرویو اور شناخت",
        detail: "Locate complainant, natural witnesses of locality, and chance witnesses immediately after reaching scene.",
        detailUr: "موقع پر پہنچتے ہی مدعی، موقع کے فطری گواہوں اور برآمدگی کے گواہوں کے نام و پتہ نوٹ کریں۔"
      },
      {
        stepNumber: 2,
        title: "Recording Section 161 CrPC Statements Promptly",
        titleUr: "دفعہ 161 ضابطہ فوجداری کے تحت بیانات کی تحریر",
        detail: "Record each witness statement separately without signature/thumb impression (mandated by Sec 161 CrPC).",
        detailUr: "ہر گواہ کا بیان الگ الگ لکھیں۔ قانون کے مطابق 161 کے بیان پر گواہ کے دستخط یا انگوٹھا نہ لیں۔"
      },
      {
        stepNumber: 3,
        title: "Verification of Natural Witness Presence (Line of Sight & Distance)",
        titleUr: "فطری گواہ کی موجودگی اور فاصلے کی تصدیق",
        detail: "Verify reason for witness presence at scene at specific time, source of light (night incidents), and distance from crime.",
        detailUr: "رات کے وقت روشنی کے ذریعے (بلب، سٹریٹ لائٹ)، فاصلہ اور گواہ کی موجودگی کی ٹھوس وجہ درج کریں۔"
      }
    ],
    requiredDocuments: [
      { docName: "Section 161 CrPC Witness Statement Sheet", docNameUr: "بیان گواہ دفعہ 161 ضابطہ فوجداری", lawRef: "CrPC Sec 161", purpose: "Recorded statement of witnesses examined by police during investigation", purposeUr: "تفتیش کے دوران گواہان کے تحریری بیانات" }
    ],
    commonMistakes: [
      {
        mistake: "Unexplained 24-48 hour delay in recording 161 statements of eye-witnesses.",
        mistakeUr: "چشم دید گواہوں کے 161 کے بیانات میں بلاوجہ تاخیر کرنا۔",
        legalImpact: "Court presumes statement was fabricated or procured after deliberation.",
        legalImpactUr: "عدالت فرض کرتی ہے کہ گواہ سوچ بچار اور مشورے کے بعد گھڑا گیا ہے۔",
        preventionStrategy: "Record statements on Day 1 and log precise recording time in Zimni.",
        preventionStrategyUr: "پہلے ہی دن بیان ریکارڈ کر کے ضمنی میں وقت درج کریں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Do NOT take signatures or thumbprints of witnesses on Sec 161 statements.",
        practiceUr: "دفعہ 161 کے بیانات پر گواہ کے دستخط یا انگوٹھا کبھی نہ لیں۔",
        explanation: "Sec 162 CrPC strictly prohibits signing 161 statements; violation makes statement invalid.",
        explanationUr: "دفعہ 162 کے تحت 161 کے بیان پر دستخط کروانا سخت ممنوع ہے۔"
      }
    ],
    relatedLaws: [
      { id: "crpc-sec-161", name: "CrPC Sec 161", sectionRef: "Section 161 CrPC", description: "Examination of witnesses by police", descriptionUr: "پولیس کی طرف سے گواہوں کی جانچ و بیانات" },
      { id: "crpc-sec-162", name: "CrPC Sec 162", sectionRef: "Section 162 CrPC", description: "Statements to police not to be signed", descriptionUr: "پولیس کے بیانات پر دستخط کی ممانعت" }
    ],
    relatedCourtProcedures: [
      { id: "court-witness-confrontation", title: "Confronting Witness with 161 Statement (Art 140 QSO)", titleUr: "آرٹیکل 140 قانونِ شہادت کے تحت گواہ کو 161 کے بیان سے متناقض کرنا", description: "Defense counsel procedure to cross-examine witness on police statement contradictions.", descriptionUr: "وکیلِ صفائی کا گواہ کے تضادات کو ثابت کرنے کا عدالتی طریقہ۔" }
    ],
    relatedPolicePractical: [
      { id: "case-diary-zimni", docName: "Case Diary (Zimni)", docNameUr: "ضمنی کا نمونہ", relevance: "Sec 161 statements form integral part of Case Diary.", relevanceUr: "161 کے بیانات ضمنی کا بنیادی حصہ ہوتے ہیں۔" }
    ],
    relatedFaqs: [
      {
        question: "Can a Sec 161 CrPC statement be used as substantive evidence?",
        questionUr: "کیا دفعہ 161 کا بیان اصل عدالتی ثبوت بن سکتا ہے؟",
        answer: "No. It can only be used under Art 140 QSO to contradict or impeach the witness during trial.",
        answerUr: "نہیں۔ یہ صرف گواہ کی صداقت کو چیلنج کرنے یا تضاد دکھانے کے لیے استعمال ہوتا ہے۔"
      }
    ],
    trustSystem: {
      officialSource: "Code of Criminal Procedure 1898 & Pakistan Supreme Court Precedents",
      applicableJurisdiction: "All Courts of Pakistan",
      applicableJurisdictionUr: "پاکستان کی تمام عدالتیں",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-01-25",
      version: "2026.1"
    },
    practicalToolsArchitecture: {
      checklists: [
        {
          id: "witness-161-chk",
          title: "Sec 161 Statement Checklist",
          titleUr: "161 بیان کی تحریری چیک لسٹ",
          items: [
            { text: "Record statement on day of incident", textUr: "واقعہ کے دن ہی بیان درج کریں" },
            { text: "Verify natural presence (Line of sight & light source)", textUr: "روشنی اور موجودگی کی وجہ درج کریں" },
            { text: "Ensure NO signature or thumbprint is taken (Sec 162 CrPC)", textUr: "دستخط یا انگوٹھا نہ لیں (دفعہ 162)" }
          ]
        }
      ],
      evidenceChecklist: [
        { itemType: "Witness Statement File", itemTypeUr: "بیان گواہ فائل", packagingRule: "Attached with Zimni diary envelope", packagingRuleUr: "کیس ڈائری لفافہ میں محفوظ", labTarget: "Court Judicial File", labTargetUr: "عدالتی ریکارڈ" }
      ],
      timelineTracking: [
        { milestone: "Recording Sec 161 Statements", milestoneUr: "161 بیانات کی تحریر", statutoryDeadline: "Within 24 Hours of FIR", statutoryDeadlineUr: "ایف آئی آر کے 24 گھنٹے میں", warningTip: "Delay triggers presumption of police fabrication", warningTipUr: "تاخیر سے پولیس کی بدنیتی ظاہر ہوتی ہے" }
      ],
      caseProgressTracking: [
        { stageName: "Witness Statements Recorded", stageNameUr: "گواہ بیانات مکمل", keyDeliverable: "Copies attached to Zimni No. 1", keyDeliverableUr: "ضمنی نمبر 1 کا حصہ" }
      ],
      documentTemplates: [
        { templateId: "161-statement-template", title: "Section 161 CrPC Statement Sheet", titleUr: "بیان 161 ضابطہ فوجداری فارم", description: "Standard form with witness identity details and narrative lines.", descriptionUr: "گواہ کے کوائف اور بیان کا روایتی فارم۔" }
      ],
      supervisorReview: [
        { checkpoint: "Ocular & Medical Contradiction Audit", checkpointUr: "طبی اور مہم بیانات کا موازنہ", supervisoryRole: "DSP Legal / Inspector", supervisoryRoleUr: "ڈی ایس پی لیگل", requirement: "Cross-check 161 statements against Post-Mortem / MLC report", requirementUr: "پوسٹمارٹم اور بیانات کا تقابلی جائزہ" }
      ]
    },
    keywords: ["witness handling", "161 crpc statement", "crpc 162 no signature", "gawah bayaan 161", "ocular witness", "دفعہ 161", "گواہان"]
  },
  {
    id: "suspect-handling",
    title: "6. Suspect Handling & Interrogation (Within Applicable Law)",
    titleUr: "6. ملزم کے ساتھ سلوک اور قانون کے مطابق تفتیشی انٹرویو",
    titleRomanUr: "6. Mulzim Ke Sath Salook Aur Interrogation Rules",
    category: "Evidence & Custody",
    objective: "To instruct IOs on constitutional safeguards (Art 10A, 14, 13), prohibiting torture, modern scientific interrogation techniques (PEACE model), and legal rights.",
    objectiveUr: "آئینی تحفظات، تشدد پر پابندی، سائنسی انٹرویو اور قانونی حقوق کے مطابق تفتیش کرنے کی تعلیم۔",
    practicalImportance: "Prevents custodial torture, safeguards human rights, and ensures disclosures lead to admissible recoveries under Art 40 QSO.",
    practicalImportanceUr: "حراستی تشدد کو روکتا ہے، انسانی حقوق کی پاسداری کرتا ہے اور قانونی برآمدگیوں کو مستحکم بناتا ہے۔",
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Informing Suspect of Grounds of Arrest & Legal Rights",
        titleUr: "گرفتاری کی وجوہات اور قانونی حقوق کی اطلاع",
        detail: "Inform suspect immediately of charges (Art 10 Constitution) and allow right to consult nominated legal practitioner.",
        detailUr: "آئین کے آرٹیکل 10 کے تحت گرفتاری کی وجہ بتائیں اور وکیل سے مشورہ کرنے کا حق دیں۔"
      },
      {
        stepNumber: 2,
        title: "Mandatory Medical Examination upon Custody Entry",
        titleUr: "تھانے آمد پر فوری طبی معائنہ",
        detail: "Conduct medical examination at government hospital immediately after arrest to record existing injuries or lack thereof.",
        detailUr: "گرفتاری کے وقت سرکاری ہسپتال سے میڈیکل کروائیں تاکہ سابقہ چوٹوں کی تصدیق ہو سکے اور بعد میں تشدد کے الزام سے بچا جا سکے۔"
      },
      {
        stepNumber: 3,
        title: "Scientific Interrogation (PEACE Model - Preparation & Planning)",
        titleUr: "سائنسی انٹرویو کے اصول (PEACE ماڈل)",
        detail: "Use non-coercive interview methods: Prepare facts, establish rapport, ask open-ended questions, and identify contradictions.",
        detailUr: "بغیر تشدد کے سوالات پوچھیں، کھلے سوالات کے ذریعے سچلوائیں اور معلومات کا تضاد پکڑیں۔"
      }
    ],
    requiredDocuments: [
      { docName: "Arrest Intimation Memo", docNameUr: "اطلاعِ گرفتاری یادداشت", lawRef: "Constitution Art 10", purpose: "Notifies family / advocate of suspect's arrest and custody location", purposeUr: "لواحقین یا وکیل کو گرفتاری کی اطلاع دینا" },
      { docName: "Initial Custody Medical Checkup Form", docNameUr: "ابتدائی میڈیکل فارم", purpose: "Documents suspect's physical condition at time of lockup entry", purposeUr: "حوالات میں داخلے کے وقت جسمانی حالت کا اندراج" }
    ],
    commonMistakes: [
      {
        mistake: "Using physical torture or third-degree methods during interrogation.",
        mistakeUr: "تفتیش کے دوران جسمانی تشدد یا تھرڈ ڈگری کے طریقے استعمال کرنا۔",
        legalImpact: "Violates Art 14 Constitution (Dignity of Man), Torture Act 2022, and leads to criminal prosecution of IO.",
        legalImpactUr: "آئین کے آرٹیکل 14 اور اینٹی ٹارچر ایکٹ 2022 کی سنگین خلاف ورزی جس پر تفتیشی کو جیل ہو سکتی ہے۔",
        preventionStrategy: "Adopt evidence-based forensic interrogation and digital recording.",
        preventionStrategyUr: "فارنزک اور ڈیجیٹل ثبوت کی بنیاد پر سوال و جواب کریں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Record custodial interviews on CCTV wherever facilities exist.",
        practiceUr: "تھانے کی تفتیش کو ممکن ہو تو سی سی ٹی وی کی نگرانی میں کریں۔",
        explanation: "Protects IO against false custodial abuse allegations.",
        explanationUr: "تفتیشی افسر پر تشدد کے جھوٹے الزامات کا خاتمہ کرتا ہے۔"
      }
    ],
    relatedLaws: [
      { id: "constitution-art-14", name: "Constitution Art 14", sectionRef: "Article 14 Constitution of Pakistan", description: "Inviolability of dignity of man and prohibition of torture", descriptionUr: "انسان کی عزت کا تحفظ اور تشدد پر مکمل پابندی" },
      { id: "torture-act-2022", name: "Torture and Custodial Death Act 2022", sectionRef: "Act XIV of 2022", description: "Criminal punishment for custodial torture and death", descriptionUr: "حراستی تشدد اور ہلاکت پر کڑی سزا" }
    ],
    relatedCourtProcedures: [
      { id: "court-magistrate-remand-check", title: "Magistrate Custody Inspection", titleUr: "مجسٹریٹ کی حراستی جانچ و تفتیش", description: "Magistrate duty to inspect accused body for torture marks before granting remand.", descriptionUr: "ریمانڈ سے پہلے مجسٹریٹ کا ملزم کے جسمانی جائزہ لینے کا عمل۔" }
    ],
    relatedPolicePractical: [
      { id: "arrest-memo", docName: "Arrest Memo & Lockup Register", docNameUr: "فرد گرفتاری و رجسٹر حوالات", relevance: "Formal documentation of taking suspect into police custody.", relevanceUr: "ملزم کو تحویل میں لینے اور حوالات میں رکھنے کا انداج۔" }
    ],
    relatedFaqs: [
      {
        question: "Is confession before police officer valid in Pakistan?",
        questionUr: "کیا پولیس کے سامنے اعترافِ جرم قانوناً جائز ہے؟",
        answer: "No. Under Art 38 QSO, no confession made to a police officer shall be proved against an accused person.",
        answerUr: "نہیں۔ آرٹیکل 38 کے تحت پولیس کے سامنے دیا گیا اعتراف عدالت میں قابلِ قبول نہیں ہے۔"
      }
    ],
    trustSystem: {
      officialSource: "Torture and Custodial Death (Prevention and Punishment) Act 2022 & Constitution of Pakistan",
      applicableJurisdiction: "Whole of Pakistan",
      applicableJurisdictionUr: "پورا پاکستان",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-02-15",
      version: "2026.1"
    },
    practicalToolsArchitecture: {
      checklists: [
        {
          id: "suspect-interrogation-chk",
          title: "Legal Suspect Rights Checklist",
          titleUr: "ملزم کے قانونی حقوق کی چیک لسٹ",
          items: [
            { text: "Inform relative/lawyer of arrest location", textUr: "گرفتاری کی جگہ کی اطلاع رشتہ دار کو دیں" },
            { text: "Conduct hospital MLC check before lockup entry", textUr: "حوالات سے پہلے ہسپتال سے میڈیکل کروائیں" },
            { text: "Ensure strict compliance with Anti-Torture Act 2022", textUr: "اینٹی ٹارچر ایکٹ 2022 کی مکمل پاسداری کریں" }
          ]
        }
      ],
      evidenceChecklist: [
        { itemType: "Suspect Disclosure Note", itemTypeUr: "ملزم کا انکشافی نوٹ", packagingRule: "Logged in Zimni under Art 40 QSO", packagingRuleUr: "آرٹیکل 40 کے تحت ضمنی میں درج کریں", labTarget: "Investigation file", labTargetUr: "تفتیشی فائل" }
      ],
      timelineTracking: [
        { milestone: "Medical Checkup post-Arrest", milestoneUr: "گرفتاری کے بعد طبی معائنہ", statutoryDeadline: "Within 2 Hours of Arrest", statutoryDeadlineUr: "گرفتاری کے 2 گھنٹے میں", warningTip: "Failure opens IO to torture prosecution", warningTipUr: "غفلت پر تفتیشی پر مقدمہ درج ہو سکتا ہے" }
      ],
      caseProgressTracking: [
        { stageName: "Interrogated Legally", stageNameUr: "قانونی انٹرویو مکمل", keyDeliverable: "Medical Examination Report & Zimni Entry", keyDeliverableUr: "میڈیکل رپورٹ اور ضمنی" }
      ],
      documentTemplates: [
        { templateId: "arrest-intimation-form", title: "Arrest Intimation Notice to Family", titleUr: "خاندان کے لیے اطلاع گرفتاری فارم", description: "Notice sent to family member detailing station name.", descriptionUr: "اہلِ خانہ کو تھانے کی اطلاع کا باضابطہ فارم۔" }
      ],
      supervisorReview: [
        { checkpoint: "Custody & Torture Prevention Inspection", checkpointUr: "حوالات اور عدم تشدد کی جانچ", supervisoryRole: "DPO / DSP Legal", supervisoryRoleUr: "ڈی پی او / ڈی ایس پی", requirement: "Inspect lockup registers and suspect physical state daily", requirementUr: "روزانہ حوالات کا سرپرائز معائنہ" }
      ]
    },
    keywords: ["suspect handling", "interrogation rules", "constitution art 14", "torture act 2022", "qso art 38", "عدم تشدد", "حوالات"]
  },
  {
    id: "arrest-remand-procedures",
    title: "7. Arrest & Remand Procedures (Section 61, 167 CrPC)",
    titleUr: "7. گرفتاری اور ریمانڈ کے تفصیلی طریقہ کار (دفعات 61 و 167)",
    titleRomanUr: "7. Arrest Aur Physical Remand Ka Tarika",
    category: "Evidence & Custody",
    objective: "To detail statutory rules governing arrest without warrant, 24-hour production before Magistrate (Sec 61), physical remand grounds (Sec 167), and judicial custody.",
    objectiveUr: "بغیر وارنٹ گرفتاری، 24 گھنٹے کے اندر مجسٹریٹ کے سامنے پیشی اور جسمانی ریمانڈ کے حصول کی تفصیلی رہنمائی۔",
    practicalImportance: "Preventing illegal detention beyond 24 hours which causes Habeas Corpus petitions (Sec 491 CrPC) and disciplinary dismissal of police officers.",
    practicalImportanceUr: "24 گھنٹے سے زائد غیر قانونی حراست کو روکنا تاکہ حبسِ بے جا کی کارروائی اور پولیس افسران کی معطلی سے بچا جا سکے۔",
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Executing Arrest & Preparing Arrest Memo (Fard Arrest)",
        titleUr: "گرفتاری پر عمل درآمد اور فرد گرفتاری کی تیاری",
        detail: "Arrest accused in cognizable offence, prepare Fard Arrest with date, time, location, and search details of suspect.",
        detailUr: "قابلِ دست اندازی جرم میں ملزم کو گرفتار کریں، موقع پر ہی تاریخ، وقت اور تلاشی کی تفصیلات والی فردِ گرفتاری تیار کریں۔"
      },
      {
        stepNumber: 2,
        title: "Production Before Judicial Magistrate Within 24 Hours",
        titleUr: "24 گھنٹے کے اندر جوڈیشل مجسٹریٹ کے سامنے پیشی",
        detail: "Under Sec 61 CrPC & Art 10 Constitution, produce suspect before nearest Magistrate within 24 hours (excluding journey time).",
        detailUr: "دفعہ 61 کے تحت ہر صورت 24 گھنٹے کے اندر ملزم کو قریبی جوڈیشل مجسٹریٹ کے روبرو پیش کریں۔"
      },
      {
        stepNumber: 3,
        title: "Drafting Application for Physical Remand (Sec 167 CrPC)",
        titleUr: "جسمانی ریمانڈ کی درخواست کی تحریر (دفعہ 167)",
        detail: "Draft formal application with Case Diary copies stating specific justification: weapon recovery, co-accused arrest, or forensic sampling.",
        detailUr: "برآمدگی، باقی ملزمان کی گرفتاری یا فارنزک کی ٹھوس وجوہات لکھ کر ریمانڈ کی درخواست اور ضمنیوں کے ہمراہ پیش کریں۔"
      }
    ],
    requiredDocuments: [
      { docName: "Arrest Memo (Fard Arrest)", docNameUr: "فردِ گرفتاری", lawRef: "CrPC Sec 54", purpose: "Formal legal record of suspect apprehension", purposeUr: "گرفتاری کا رسمی قانونی انداز" },
      { docName: "Physical Remand Application Form", docNameUr: "درخواست جسمانی ریمانڈ", formNumber: "Form Sec 167", lawRef: "CrPC Sec 167", purpose: "Requesting Magistrate to grant police custody extension for investigation", purposeUr: "تفتیش کے لیے پولیس تحویل کی توسیع کی عدالتی درخواست" }
    ],
    commonMistakes: [
      {
        mistake: "Detaining suspect in police station beyond 24 hours without Magistrate remand order.",
        mistakeUr: "مجسٹریٹ کے حکم کے بغیر ملزم کو 24 گھنٹے سے زیادہ تھانے میں رکھنا۔",
        legalImpact: "Amounts to illegal detention under Sec 342 PPC; High Court issues bail/habeas order.",
        legalImpactUr: "دفعہ 342 پی پی سی کے تحت غیر قانونی حراست کا جرم ہے اور ہائیکورٹ حبسِ بے جا پر سخت ایکشن لیتی ہے۔",
        preventionStrategy: "Strictly track 24-hour clock from moment of physical arrest.",
        preventionStrategyUr: "گرفتاری کے لمحے سے 24 گھنٹے کی گھڑی پر نظر رکھیں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Provide clear physical evidence recovery justification when seeking remand.",
        practiceUr: "ریمانڈ مانگتے وقت برآمدگی کی واضح اور معقول وجوہات دیں۔",
        explanation: "Magistrates do not grant remand mechanically; solid progress justification is required.",
        explanationUr: "مجسٹریٹ بنا وجہ کے ریمانڈ نہیں دیتے؛ ٹھوس پیش رفت کی دلیل دیں۔"
      }
    ],
    relatedLaws: [
      { id: "crpc-sec-61", name: "CrPC Sec 61", sectionRef: "Section 61 CrPC", description: "Person arrested not to be detained more than 24 hours", descriptionUr: "گرفتار شخص کو 24 گھنٹے سے زیادہ رکھنے پر ممانعت" },
      { id: "crpc-sec-167", name: "CrPC Sec 167", sectionRef: "Section 167 CrPC", description: "Procedure when investigation cannot be completed in 24 hours", descriptionUr: "24 گھنٹے میں تفتیش مکمل نہ ہونے پر ریمانڈ کا طریقہ" }
    ],
    relatedCourtProcedures: [
      { id: "court-remand-order", title: "Magistrate Remand Hearing & Orders", titleUr: "مجسٹریٹ ریمانڈ کی سماعت اور آرڈر", description: "Court procedure for granting physical vs judicial custody.", descriptionUr: "پولیس ریمانڈ یا جوڈیشل جیل بھیجنے کا عدالتی طریقہ کار۔" }
    ],
    relatedPolicePractical: [
      { id: "remand-papers", docName: "Remand Application Sample", docNameUr: "درخواست ریمانڈ کا فارمیٹ", relevance: "Sample application submitted before Magistrate.", relevanceUr: "مجسٹریٹ کے روبرو پیش کی جانے والی درخواست کا فارمیٹ۔" }
    ],
    relatedFaqs: [
      {
        question: "What is the maximum limit of physical remand under Sec 167 CrPC?",
        questionUr: "دفعہ 167 کے تحت جسمانی ریمانڈ کی زیادہ سے زیادہ حد کیا ہے؟",
        answer: "15 days in aggregate under general CrPC (special laws like ATA have 30 to 90 days exceptions).",
        answerUr: "عام ضابطہ فوجداری کے تحت کل ملا کر زیادہ سے زیادہ 15 دن۔"
      }
    ],
    trustSystem: {
      officialSource: "Code of Criminal Procedure 1898 & High Court Rules Vol III Chapter 11",
      applicableJurisdiction: "All Criminal Courts & Police Stations in Pakistan",
      applicableJurisdictionUr: "پاکستان کی تمام عدالتیں و تھانے",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-02-20",
      version: "2026.1"
    },
    practicalToolsArchitecture: {
      checklists: [
        {
          id: "arrest-remand-chk",
          title: "Arrest & Remand Compliance Checklist",
          titleUr: "گرفتاری و ریمانڈ تعمیل چیک لسٹ",
          items: [
            { text: "Prepare Fard Arrest with 2 witnesses", textUr: "2 گواہوں کی موجودگی میں فرد گرفتاری بنائیں" },
            { text: "Present accused before Magistrate within 24 hours", textUr: "24 گھنٹے میں مجسٹریٹ کے پاس پیش کریں" },
            { text: "Attach Zimni copy with Remand application", textUr: "ریمانڈ کی درخواست کے ساتھ ضمنی لف کریں" }
          ]
        }
      ],
      evidenceChecklist: [
        { itemType: "Personal Search Memo (Fard Talashi)", itemTypeUr: "فردِ تلاشی ملزم", packagingRule: "Attached with arrest file", packagingRuleUr: "گرفتاری فائل میں منسلک", labTarget: "Malkhana / Court Records", labTargetUr: "مالخانہ و عدالتی ریکارڈ" }
      ],
      timelineTracking: [
        { milestone: "Production Before Magistrate", milestoneUr: "مجسٹریٹ کے روبرو پیشی", statutoryDeadline: "24 Hours Mandatory (Sec 61)", statutoryDeadlineUr: "لازمی 24 گھنٹے (دفعہ 61)", warningTip: "Delay leads to illegal confinement charges against IO", warningTipUr: "تاخیر سے تفتیشی پر غیر قانونی حراست کا پرچہ ہو سکتا ہے" }
      ],
      caseProgressTracking: [
        { stageName: "Remand Granted", stageNameUr: "جسمانی ریمانڈ منظور", keyDeliverable: "Magistrate Signed Remand Order Sheet", keyDeliverableUr: "دستخط شدہ ریمانڈ روبکار" }
      ],
      documentTemplates: [
        { templateId: "remand-sec-167-template", title: "Sec 167 CrPC Remand Form", titleUr: "دفعہ 167 ریمانڈ فارم ٹیمپلیٹ", description: "Formal request detailing grounds for police custody extension.", descriptionUr: "پولیس تحویل میں ریمانڈ کی باضابطہ درخواست۔" }
      ],
      supervisorReview: [
        { checkpoint: "24-Hour Production Verification", checkpointUr: "24 گھنٹے میں پیشی کی تفتیش", supervisoryRole: "SHO / SDPO", supervisoryRoleUr: "ایس ایچ او / ایس ڈی پی او", requirement: "Check roznamcha entry time versus court submission time", requirementUr: "روزنامچہ کے وقت اور عدالت پیشی کا باہم موازنہ" }
      ]
    },
    keywords: ["arrest procedure", "remand 167 crpc", "sec 61 24 hours", "fard arrest", "physical remand", "جسمانی ریمانڈ", "گرفتاری"]
  },
  {
    id: "medical-forensic-coordination",
    title: "8. Medical & Forensic Coordination (PFSA, Autopsy, MLC)",
    titleUr: "8. طبی اور فارنزک ہم آہنگی (پوسٹمارٹم، میڈیکولیگل اور پی ایف ایس اے)",
    titleRomanUr: "8. Medical Aur Forensic Coordination (PFSA, MLC)",
    category: "Field Investigation",
    objective: "To train IOs on obtaining Medico-Legal Certificates (MLC), conducting Inquest Reports (Form 25.35), autopsy coordination, and scientific sample dispatch to PFSA.",
    objectiveUr: "طبی قانونی سرٹیفکیٹ (MLC)، انکویسٹ رپورٹ (فرد صورتِ حال)، پوسٹمارٹم اور پی ایف ایس اے کو نمونے بھیجنے کی مکمل رہنمائی۔",
    practicalImportance: "Medical and forensic evidence provides objective physical corroboration that neutralizes false witness claims or fabricated injuries.",
    practicalImportanceUr: "میڈیکل اور فارنزک شواہد وہ غیر جانبدار ثبوت ہیں جو جھوٹی گواہی اور خود ساختہ چوٹوں کو مکمل بے نقاب کر دیتے ہیں۔",
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Dispatching Injured for Medico-Legal Examination (MLC Form)",
        titleUr: "مضروب کو میڈیکولیگل معائنے کے لیے ہسپتال بھیجنا",
        detail: "Issue official Police Docket / MLC Request Form to injured person for examination by Tehsil/District Medico-Legal Officer (MLO).",
        detailUr: "ایم ایل او ڈاکٹر کو باضابطہ چٹھی (ڈاکٹ) جاری کریں تاکہ زخمی کا میڈیکل سرٹیفکیٹ بنایا جا سکے۔"
      },
      {
        stepNumber: 2,
        title: "Preparation of Inquest Report (Form 25.35 / Sec 174 CrPC)",
        titleUr: "فرد صورتِ حال (انکویسٹ رپورٹ) کی تیاری (دفعہ 174)",
        detail: "In homicides/unnatural deaths, inspect body at scene, note wounds, rigor mortis, clothes, and prepare Form 25.35 before autopsy.",
        detailUr: "قتل یا غیر طبیعی موت کی صورت میں موقع پر لاش کی حالت، زخموں کے نشانات اور کپڑوں کی تفصیلی فارم 25.35 تیار کریں۔"
      },
      {
        stepNumber: 3,
        title: "Autopsy Coordination & Viscera Preservation",
        titleUr: "پوسٹمارٹم کا بندوبست اور نمونوں کی منتقلی",
        detail: "Send body for Post-Mortem examination. Collect viscera, blood samples, projectile bullets, and preserve under sealed MLO jars.",
        detailUr: "پوسٹمارٹم کروا کر نمونے (ٹاکسیکولوجی)، گولی اور خون کے نمونے سیل شدہ ڈبوں میں حاصل کریں۔"
      },
      {
        stepNumber: 4,
        title: "PFSA Forensic Questionnaire & Dispatch",
        titleUr: "پی ایف ایس اے فارنزک سوالنامہ اور پارسل روانگی",
        detail: "Fill PFSA Questionnaire with specific analysis queries (DNA matching, Ballistics match, Fingerprint comparison, Chemical toxicity).",
        detailUr: "پی ایف ایس اے کا سوالنامہ فل کر کے مخصوص فارنزک سوالات کی جانچ کی درخواست بھیجیں۔"
      }
    ],
    requiredDocuments: [
      { docName: "Inquest Report (Form 25.35)", docNameUr: "فرد صورتِ حال لاش (فارم 25.35)", formNumber: "Form 25.35", lawRef: "CrPC Sec 174", purpose: "Documents physical condition of deceased body prior to post-mortem", purposeUr: "پوسٹمارٹم سے پہلے لاش کی ظاہری حالت کا جائزہ" },
      { docName: "Medico-Legal Certificate (MLC Docket)", docNameUr: "میڈیکولیگل ڈاکٹ فارم", purpose: "Official request to Doctor for hurt classification (Arsh / Daman / Jaifah)", purposeUr: "زخموں کی نوعیت اور دفعات کے تعیّن کی طبی درخواست" }
    ],
    commonMistakes: [
      {
        mistake: "Delaying dispatch of toxicological viscera samples to PFSA beyond preserved sample shelf-life.",
        mistakeUr: "زہر کے نمونوں کو دیر سے فارنزک لیبارٹری بھیجنا۔",
        legalImpact: "Decomposition and chemical degradation render toxicological analysis negative or inconclusive.",
        legalImpactUr: "کیمیائی خرابی کے باعث رپورٹ منفی آ جاتی ہے اور کیس خراب ہوتا ہے۔",
        preventionStrategy: "Dispatch preserved viscera within 48-72 hours via cold chain transit.",
        preventionStrategyUr: "48 سے 72 گھنٹے کے اندر نمونے فارنزک لیب بھیجیں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Formulate precise technical questions for PFSA experts.",
        practiceUr: "فارنزک ماہرین کے لیے واضح اور تکنیکی سوالات لکھیں۔",
        explanation: "Generic requests yield vague responses; specific questions (e.g., weapon distance, blood group match) deliver solid reports.",
        explanationUr: "مخصوص سوالات سے فیصلہ کن فارنزک رزلٹ ملتا ہے۔"
      }
    ],
    relatedLaws: [
      { id: "crpc-sec-174", name: "CrPC Sec 174", sectionRef: "Section 174 CrPC", description: "Police to inquire and report on suicide / homicide unnatural death", descriptionUr: "غیر طبیعی یا ناگہانی موت میں پولیس انکوائری" },
      { id: "pfsa-act-2007", name: "Punjab Forensic Science Agency Act 2007", sectionRef: "Act XIV of 2007", description: "Statutory framework for forensic expert opinions", descriptionUr: "فارنزک لیبارٹری کی رپورٹس کا قانونی جواز" }
    ],
    relatedCourtProcedures: [
      { id: "court-mlo-doctor-testimony", title: "MLO Doctor Court Testimony", titleUr: "میڈیکل افسر کی عدالتی گواہی", description: "How court verifies MLC and Post-Mortem reports through examining Doctor.", descriptionUr: "عدالت میں ڈاکٹر کا بیان اور میڈیکل پورٹ کی تصدیق۔" }
    ],
    relatedPolicePractical: [
      { id: "inquest-report", docName: "Inquest Report (Form 25.35)", docNameUr: "انکویسٹ رپورٹ (نمونہ فارم)", relevance: "Official visual format for body examination.", relevanceUr: "لاش کا معائنہ کرنے کا باضابطہ فارمیٹ۔" },
      { id: "medical-request", docName: "Medical Examination Request Form", docNameUr: "میڈیکل چٹھی (ڈاکٹ)", relevance: "Standard docket issued to MLO.", relevanceUr: "ایم ایل او کو جاری کی جانے والی پولیس چٹھی۔" }
    ],
    relatedFaqs: [
      {
        question: "Is PFSA forensic expert report admissible without calling the expert to Court?",
        questionUr: "کیا پی ایف ایس اے ماہر کی رپورٹ ماہر کو بلائے بغیر عدالت میں جائز ہے؟",
        answer: "Yes, under Sec 510 CrPC & PFSA Act, government forensic reports are per se admissible in evidence.",
        answerUr: "جی ہاں، دفعہ 510 ضابطہ فوجداری کے تحت سرکاری فارنزک رپورٹ خود بخود بطور ثبوت جائز ہے۔"
      }
    ],
    trustSystem: {
      officialSource: "PFSA Forensic Guidelines & High Court Rules Vol III Chapter 18",
      applicableJurisdiction: "All Police Forces & Forensic Labs in Pakistan",
      applicableJurisdictionUr: "تمام پولیس اور فارنزک لیبارٹریز",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-02-18",
      version: "2026.1"
    },
    practicalToolsArchitecture: {
      checklists: [
        {
          id: "medical-forensic-chk",
          title: "Medical & Forensic Coordination Checklist",
          titleUr: "طبی و فارنزک ربط چیک لسٹ",
          items: [
            { text: "Prepare Form 25.35 (Inquest Report) at scene", textUr: "موقع پر انکویسٹ رپورٹ تیار کریں" },
            { text: "Issue official Police Medical Docket to MLO", textUr: "ایم ایل او کو پولیس کا رسمی ڈاکٹ جاری کریں" },
            { text: "Fill PFSA questionnaire with specific forensic queries", textUr: "پی ایف ایس اے کا فارمزک سوالنامہ فل کریں" }
          ]
        }
      ],
      evidenceChecklist: [
        { itemType: "Viscera Jars / Blood Swabs", itemTypeUr: "پوسٹمارٹم کے نمونے / خون کے سواب", packagingRule: "Preserved in saline/formalin, sealed by MLO", packagingRuleUr: "ڈاکٹر کی سیل شدہ بوتلیں", labTarget: "PFSA Toxicology & DNA Lab", labTargetUr: "پی ایف ایس اے لیبارٹری" }
      ],
      timelineTracking: [
        { milestone: "Inquest Completion & Autopsy Dispatch", milestoneUr: "انکویسٹ رپورٹ اور لاش کی منتقلی", statutoryDeadline: "Immediate (Within 4-6 Hours)", statutoryDeadlineUr: "فوری (4 سے 6 گھنٹے میں)", warningTip: "Body decomposition obscures post-mortem wound age", warningTipUr: "لاش کی خرابی سے زخم کا وقتِ وقوعہ مشکوک ہوتا ہے" }
      ],
      caseProgressTracking: [
        { stageName: "Forensic Report Received", stageNameUr: "فارنزک رپورٹ موصول", keyDeliverable: "PFSA Certified Lab Analysis Report", keyDeliverableUr: "تصدیق شدہ فارنزک رپورٹ" }
      ],
      documentTemplates: [
        { templateId: "form-25-35-template", title: "Form 25.35 Inquest Sheet", titleUr: "فارم 25.35 فرد صورتِ حال لاش", description: "Standard form for body injury and rigor mortis record.", descriptionUr: "لاش کے زخموں اور علامات کا انداج فارم۔" }
      ],
      supervisorReview: [
        { checkpoint: "Autopsy & Medical Docket Audit", checkpointUr: "پوسٹمارٹم و میڈیکل کا جائزہ", supervisoryRole: "DSP Investigation", supervisoryRoleUr: "ڈی ایس پی تفتیش", requirement: "Ensure no discrepancy between Inquest Form and PM report", requirementUr: "انکویسٹ فارم اور پوسٹمارٹم کا باہم موازنہ" }
      ]
    },
    keywords: ["medical forensic coordination", "pfsa act 2007", "inquest report 25.35", "crpc 174", "post mortem", "انکویسٹ رپورٹ", "میڈیکولیگل"]
  },
  {
    id: "case-diary-management",
    title: "9. Case Diary (Zimni) Management & Record Keeping (Sec 172 CrPC)",
    titleUr: "9. کیس ڈائری (ضمنی) کی تحریر اور ریکارڈ کا نظم (دفعہ 172)",
    titleRomanUr: "9. Case Diary (Zimni) Aur Record Management",
    category: "Case Documentation",
    objective: "To master the drafting of daily Case Diaries (Zimniyan) under Sec 172 CrPC, recording daily investigation hours, place visited, witness statements, and judicial inspection.",
    objectiveUr: "دفعہ 172 کے تحت ضمنی کے اندراج، تفتیشی اوقات، سائٹس کے دورے اور تحریری شفافیت کا قانون سیکھنا۔",
    practicalImportance: "The Case Diary is the official judicial mirror of the IO's integrity; courts rely heavily on Zimnis to assess investigation fairness.",
    practicalImportanceUr: "کیس ڈائری تفتیشی افسر کی دیانت کا شیشہ ہے؛ عدالتیں ضمنی پڑھ کر پوری تفتیش کی شفافیت پر حکم جاری کرتی ہیں۔",
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Daily Recording of Investigation Events (Zimni Writing)",
        titleUr: "روزمرہ تفتیشی واقعات کی باقاعدہ ضمنی تحریر",
        detail: "Under Sec 172 CrPC, write a separate Zimni for every day of investigation noting start time, places visited, and end time.",
        detailUr: "دفعہ 172 کے تحت ہر دن کی الگ ضمنی درج کریں جس میں کام شروع کرنے کا وقت، مقامات اور خاتمے کا وقت بھی ہو۔"
      },
      {
        stepNumber: 2,
        title: "Sequential Numbering & Page Integrity (Book Form)",
        titleUr: "ضمنیوں کے مسلسل نمبر اور صفحاتی تحفظ",
        detail: "Maintain Zimnis in bound book form with pre-printed page numbers to prevent insertion or removal of pages.",
        detailUr: "ضمنی کو بائنڈڈ کاپی اور پہلے سے درج صفحات کے ساتھ ترتیب وار لکھیں تاکہ صفحہ بدلا نہ جا سکے۔"
      },
      {
        stepNumber: 3,
        title: "Submission of Daily Zimni Copies to Supervisory Officers",
        titleUr: "ضمنی کی کاپیاں سینئر افسران اور کورٹس کو ارسال کرنا",
        detail: "Send daily Zimni copies to SDPO / Superintendent of Police (Investigation) and retain original in Police Station file.",
        detailUr: "روزانہ ضمنی کی کاپی اپنے ایس ڈی پی او / ایس پی تفتیش کے دفتر بھجوائیں۔"
      }
    ],
    requiredDocuments: [
      { docName: "Case Diary Folder (Zimni File)", docNameUr: "ضمنی ڈائری فائل", lawRef: "CrPC Sec 172", purpose: "Chronological daily record of all steps taken by Investigating Officer", purposeUr: "روزمرہ کی تمام تفتیش کا تاریخی و قانونی تحریری رکارڈ" }
    ],
    commonMistakes: [
      {
        mistake: "Writing multiple days' Zimnis at once after a gap of several days (Back-dated Zimnis).",
        mistakeUr: "کئی دنوں بعد ایک ساتھ تمام دنوں کی ضمنیاں لکھنا (بیک ڈیٹڈ ضمنیاں)۔",
        legalImpact: "Severely damages prosecution; trial court discards delayed Zimnis as fabricated.",
        legalImpactUr: "ٹرائل کورٹ میں تفتیشی کا موقف باطل قرار دیا جاتا ہے اور ساکھ ختم ہو جاتی ہے۔",
        preventionStrategy: "Write Zimni on the exact same date before midnight.",
        preventionStrategyUr: "اسی دن رات بارہ بجے سے پہلے ضمنی کو حتمی شکل دیں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Record clear reasons for not arresting nominated accused immediately.",
        practiceUr: "نامزد ملزم کی فوری گرفتاری نہ ہونے کی معقول وجوہات ضمنی میں درج کریں۔",
        explanation: "Prevents allegations of collusive favor or bribery in court.",
        explanationUr: "عدالت میں رشوت یا جانب داری کے الزام کا ازالہ ہوتا ہے۔"
      }
    ],
    relatedLaws: [
      { id: "crpc-sec-172", name: "CrPC Sec 172", sectionRef: "Section 172 CrPC", description: "Diary of proceedings in investigation", descriptionUr: "تفتیش کے دوران کیس ڈائری کی لازمی تحریر" },
      { id: "police-rule-25-54", name: "Police Rule 25.54", sectionRef: "PR 25.54", description: "Case Diary form and instructions", descriptionUr: "ضمنی کا باضابطہ فارم اور طریقہ تحریر" }
    ],
    relatedCourtProcedures: [
      { id: "court-zimni-inspection", title: "Judicial Inspection of Case Diary", titleUr: "عدالت کا کیس ڈائری (ضمنی) کا معائنہ", description: "How Judge uses Zimni under Sec 172(2) CrPC to aid trial (not as evidence).", descriptionUr: "عدالت کس طرح رہنمائی کے لیے ضمنی کا ملاحظہ کرتی ہے۔" }
    ],
    relatedPolicePractical: [
      { id: "case-diary-zimni", docName: "Case Diary (Zimni) Format", docNameUr: "ضمنی نویسی کا باضابطہ طریقہ", relevance: "Detailed practical sample of Zimni writing.", relevanceUr: "ضمنی تحریر کا مکمل نمونہ اور قواعد۔" }
    ],
    relatedFaqs: [
      {
        question: "Can an accused person or his lawyer demand to inspect the Case Diary (Zimni)?",
        questionUr: "کیا ملزم یا اس کا وکیل کیس ڈائری (ضمنی) دکھانے کا مطالبہ کر سکتا ہے؟",
        answer: "No. Under Sec 172(2) CrPC, neither accused nor his agents are entitled to call for or inspect Case Diaries.",
        answerUr: "نہیں۔ دفعہ 172(2) کے تحت ملزم یا وکیل کو ضمنی دیکھنے کا کوئی قانونی حق نہیں ہے۔"
      }
    ],
    trustSystem: {
      officialSource: "Code of Criminal Procedure 1898 & High Court Rules Vol III Chapter 15",
      applicableJurisdiction: "All Police Jurisdictions & Criminal Courts in Pakistan",
      applicableJurisdictionUr: "پاکستان کی تمام عدالتیں و پولیس",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-02-05",
      version: "2026.1"
    },
    practicalToolsArchitecture: {
      checklists: [
        {
          id: "zimni-writing-chk",
          title: "Daily Zimni Management Checklist",
          titleUr: "ضمنی نویسی چیک لسٹ",
          items: [
            { text: "Record exact departure & arrival hours in Zimni", textUr: "کام کا آغاز اور اختتام کا وقت درج کریں" },
            { text: "Ensure pre-numbered pages are used sequentially", textUr: "ترتیب وار صفحہ نمبر کا خیال رکھیں" },
            { text: "Submit copy to SDPO office daily", textUr: "روزانہ کاپی ایس ڈی پی او کو بھجوائیں" }
          ]
        }
      ],
      evidenceChecklist: [
        { itemType: "Case Diary Volume", itemTypeUr: "جلد ضمنی", packagingRule: "Sealed police file folder", packagingRuleUr: "پولیس کیس فائل ہولڈر", labTarget: "Court / Police Station Records", labTargetUr: "عدالتی و تھانہ ریکارڈ" }
      ],
      timelineTracking: [
        { milestone: "Daily Zimni Dispatch", milestoneUr: "روزمرہ ضمنی کی روانگی", statutoryDeadline: "Within 24 Hours of day's work", statutoryDeadlineUr: "24 گھنٹے کے اندر", warningTip: "Backdated Zimnis are heavily penalised by Courts", warningTipUr: "بیک ڈیٹڈ ضمنی پر عدالت سزا دیتی ہے" }
      ],
      caseProgressTracking: [
        { stageName: "Zimni Logged", stageNameUr: "ضمنی درج", keyDeliverable: "Signed Zimni Entry in Master Folder", keyDeliverableUr: "تفتیشی افسر کے دستخط شدہ ضمنی" }
      ],
      documentTemplates: [
        { templateId: "zimni-format-template", title: "Standard Case Diary Sheet (Zimni)", titleUr: "باضابطہ کیس ڈائری (ضمنی) فارم", description: "Standard pre-printed sheet with hour log columns.", descriptionUr: "اوقات اور تفتیش کی تفصیلات کا ضمنی فارم۔" }
      ],
      supervisorReview: [
        { checkpoint: "Case Diary Weekly Inspection", checkpointUr: "ضمنی کا ہفتہ وار معائنہ", supervisoryRole: "SP Investigation", supervisoryRoleUr: "ایس پی تفتیش", requirement: "Check continuity of Zimni entries and law compliance", requirementUr: "ضمنیوں تسلسل اور قانون پر عمل در آمد کی جانچ" }
      ]
    },
    keywords: ["case diary management", "zimni writing", "crpc 172", "police rule 25.54", "tafteeshi zimni", "ضمنی نویسی", "کیس ڈائری"]
  },
  {
    id: "challan-police-report-preparation",
    title: "10. Challan / Police Report Preparation (Section 173 CrPC)",
    titleUr: "10. چالان / پولیس رپورٹ کی تیاری (دفعہ 173 ضابطہ فوجداری)",
    titleRomanUr: "10. Challan Form 173 CrPC Preparation",
    category: "Case Documentation",
    objective: "To guide IOs on compiling Interim (Incomplete) and Final Police Reports under Section 173 CrPC, structuring Column 1 to Column 7, and managing discharge reports (Kharja).",
    objectiveUr: "دفعہ 173 کے تحت نامکمل و مکمل چالان فارم (کالم 1 تا 7) کی مکمل تیاری اور اخراج رپورٹ کا قانون۔",
    practicalImportance: "The Challan is the official charge-sheet upon which the Court takes cognizance and frames charges; omissions here delay trial for years.",
    practicalImportanceUr: "چالان وہ بنیادی عدالتی چارج شیٹ ہے جس کی بنیاد پر مجسٹریٹ فردِ جرم عائد کرتا ہے؛ اس کی غلطی کیس کو معطل کر دیتی ہے۔",
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Consolidation of Complete Investigation File (Misl-e-Taftees)",
        titleUr: "مکمل کیس فائل (مثلِ تفتیش) کو مرتب کرنا",
        detail: "Assemble FIR, Zimniyan, Recovery Memos, Site Map, 161 Statements, MLC/Autopsy reports, and PFSA Forensic certificates.",
        detailUr: "ایف آئی آر، ضمنیاں، نقشہ موقع، 161 کے بیانات، میڈیکل اور پی ایف ایس اے رپورٹس کو یکجا کریں۔"
      },
      {
        stepNumber: 2,
        title: "Filling Columns 1 through 7 of Form 173 CrPC",
        titleUr: "چالان فارم (دفعہ 173) کے 7 کالموں کا اندراج",
        detail: "Column 1: Complainant details; Column 2: Persons not sent for trial; Column 3: Accused in custody; Column 4: Accused on bail; Column 5: Absconders/PO; Column 6: Documents attached; Column 7: IO Opinion & Offence Sections.",
        detailUr: "کالم 1: مدعی؛ کالم 2: عدم ثبوت ملزمان؛ کالم 3: حراستی ملزمان؛ کالم 4: باضمانت ملزمان؛ کالم 5: اشتہاری؛ کالم 6: فارمز و برآمدگی؛ کالم 7: راۓ و دفعات۔"
      },
      {
        stepNumber: 3,
        title: "Scrutiny by Public Prosecutor & Submission to Court",
        titleUr: "پبلک پراسیکیوٹر کی سکروٹنی اور عدالت میں پیشی",
        detail: "Submit Challan to District Public Prosecutor (DPP) for legal scrutiny within 14 days of FIR; rectify objections and submit to Court.",
        detailUr: "ایف آئی آر کے 14 دن کے اندر چالان ڈسٹرکٹ پبلک پراسیکیوٹر (DPP) کو تفتیش کی جانچ کے لیے بھیجیں اور عدالت میں پیش کریں۔"
      }
    ],
    requiredDocuments: [
      { docName: "Police Report / Challan (Form 173)", docNameUr: "پولیس رپورٹ / چالان فارم 173", formNumber: "Form 173", lawRef: "CrPC Sec 173", purpose: "Final investigation report submitted to Trial Court detailing charges and evidence", purposeUr: "عدالت کو پیش کی جانے والی حتمی تفتیشی رپورٹ" },
      { docName: "Prosecutor Scrutiny Sheet", docNameUr: "پراسیکیوٹر پڑتال شیٹ", purpose: "Prosecutorial clearance certificate verifying case readiness for trial", purposeUr: "پراسیکیوشن ڈیپارٹمنٹ کی قانونی منظوری" }
    ],
    commonMistakes: [
      {
        mistake: "Failing to submit Interim Challan within mandatory 14 days when investigation is incomplete.",
        mistakeUr: "تفتیش نامکمل ہونے پر 14 دن کے اندر ابتدائی (انٹرم) چالان نہ دینا۔",
        legalImpact: "Violates Sec 173(1) CrPC; High Court issues strict directives to DPO.",
        legalImpactUr: "دفعہ 173(1) کی خلاف ورزی پر عدالتِ عالیہ ڈی پی او کو سخت نوٹس بھیجتی ہے۔",
        preventionStrategy: "Always file Interim Challan on 14th day listing pending PFSA reports.",
        preventionStrategyUr: "14ویں دن لازمی طور پر ابتدائی چالان جمع کروائیں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Provide clear index list of exhibits and witness serial numbers.",
        practiceUr: "تمام دستاویزات اور گواہوں کی ترتیب وار فہرست چالان کے ساتھ لف کریں۔",
        explanation: "Speeds up charge framing by Magistrate on Trial Day 1.",
        explanationUr: "عدالت میں فردِ جرم کے نفاذ کے مرحلے میں تیزی آتی ہے۔"
      }
    ],
    relatedLaws: [
      { id: "crpc-sec-173", name: "CrPC Sec 173", sectionRef: "Section 173 CrPC", description: "Report of Police Officer on completion of investigation", descriptionUr: "تفتیش کی تکمیل پر پولیس افسر کی حتمی رپورٹ" },
      { id: "prosecution-act-2006", name: "Punjab Criminal Prosecution Service Act 2006", sectionRef: "Act III of 2006", description: "Scrutiny of police reports by Prosecutors", descriptionUr: "پراسیکیوشن سروس کی طرف سے چالان کی جانچ" }
    ],
    relatedCourtProcedures: [
      { id: "court-cognizance-framing-charge", title: "Court Cognizance & Framing of Charge", titleUr: "عدالتی نوٹس (Cognizance) اور فردِ جرم کا نفاذ", description: "How Magistrate examines Challan and frames formal charge sheet under Sec 242/265-D CrPC.", descriptionUr: "چالان پر عدالت کا فردِ جرم لگانے کا عدالتی عمل۔" }
    ],
    relatedPolicePractical: [
      { id: "challan-173", docName: "Challan Form 173 Sample", docNameUr: "چالان فارم 173 (مکمل نمونہ)", relevance: "Complete sample of 7 columns and police opinion.", relevanceUr: "چالان کے 7 کالم اور پولیس رائے کا باضابطہ فارمیٹ۔" }
    ],
    relatedFaqs: [
      {
        question: "Can an IO submit a supplementary Challan after submitting the Final Challan?",
        questionUr: "کیا حتمی چالان کے بعد تفتیشی افسر ضمنی (ضمیمہ) چالان بھیج سکتا ہے؟",
        answer: "Yes. Under Sec 173(8) CrPC, further investigation is not barred, and supplementary reports can be submitted upon fresh evidence.",
        answerUr: "جی ہاں، دفعہ 173(8) کے تحت مزید ثبوت ملنے پر ضمیمہ چالان پیش کیا جا سکتا ہے۔"
      }
    ],
    trustSystem: {
      officialSource: "Code of Criminal Procedure 1898 & Provincial Criminal Prosecution Acts",
      applicableJurisdiction: "All Magistrate & Sessions Courts in Pakistan",
      applicableJurisdictionUr: "پاکستان کی تمام سیشن و مجسٹریٹ عدالتیں",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-02-22",
      version: "2026.1"
    },
    practicalToolsArchitecture: {
      checklists: [
        {
          id: "challan-prep-chk",
          title: "Challan 173 Preparation Checklist",
          titleUr: "چالان 173 تیاری چیک لسٹ",
          items: [
            { text: "Fill Columns 1 to 7 accurately without blanks", textUr: "کالم 1 تا 7 بغیر کسی غلطی کے پر کریں" },
            { text: "Submit Interim Challan on 14th day if pending lab test", textUr: "14ویں دن ابتدائی چالان جمع کروائیں" },
            { text: "Obtain DPP Scrutiny Clearance signature", textUr: "ڈی پی او پراسیکیوٹر سے منظوری لیں" }
          ]
        }
      ],
      evidenceChecklist: [
        { itemType: "Complete Misl File & Exhibits", itemTypeUr: "مکمل مثل تفتیش و نمائشیں", packagingRule: "Bound legal docket folder", packagingRuleUr: "جلد شدہ قانونی ڈوسیئر", labTarget: "Trial Court Reader / Prosecutor", labTargetUr: "عدالتی کارندہ / پراسیکیوٹر" }
      ],
      timelineTracking: [
        { milestone: "Challan Submission to DPP / Court", milestoneUr: "چالان کی عدالتی پیشی", statutoryDeadline: "14 Days from FIR (Sec 173(1))", statutoryDeadlineUr: "ایف آئی آر کے 14 دن میں (دفعہ 173)", warningTip: "Strict compliance monitored by High Courts", warningTipUr: "ہائیکورٹ اس کی سخت نگرانی کرتی ہے" }
      ],
      caseProgressTracking: [
        { stageName: "Challan Submitted", stageNameUr: "چالان جمع شدہ", keyDeliverable: "Court Stamp & Reader Receipt Entry", keyDeliverableUr: "عدالتی سٹیمپ اور دفتری رسید" }
      ],
      documentTemplates: [
        { templateId: "challan-173-template", title: "Official Challan Form 173 Template", titleUr: "چالان فارم 173 ٹیمپلیٹ", description: "Standard 7-column layout form.", descriptionUr: "سات کالموں پر مشتمل چالان فارم۔" }
      ],
      supervisorReview: [
        { checkpoint: "Prosecution Scrutiny & Approval", checkpointUr: "پراسیکیوشن سکروٹنی و منظوری", supervisoryRole: "Senior Public Prosecutor / SP", supervisoryRoleUr: "ایس پی تفتیش / سینئر پراسیکیوٹر", requirement: "Verify evidence sufficiency prior to court filing", requirementUr: "عدالت میں دینے سے قبل شواہد کے پورا ہونے کی جانچ" }
      ]
    },
    keywords: ["challan preparation", "section 173 crpc", "police report form 173", "interim challan 14 days", "dpp scrutiny", "چالان 173", "پولیس رپورٹ"]
  },
  {
    id: "court-coordination",
    title: "11. Court Coordination & Production of Accused/Evidence",
    titleUr: "11. عدالتی رابط کاری، ملزمان کی پیشی اور شواہد کی مالکانہ پیشکش",
    titleRomanUr: "11. Court Coordination Aur Maal-e-Muqadma",
    category: "Court & Trial",
    objective: "To guide Court Naib Courts and IOs on managing daily court cause lists, escorting custody suspects, producing physical case property (Maal-e-Muqadma), and summons service.",
    objectiveUr: "نائب کورٹ اور تفتیشی افسران کے لیے عدالتی پیشی، قیدیوں کے تحفظ، مالِ مقدمہ کی عدالت میں پیشی کی مکمل رہنمائی۔",
    practicalImportance: "Smooth court coordination prevents trial adjournments, witness non-attendance, and loss of evidence during transport.",
    practicalImportanceUr: "عدالتی رابط کاری سے تاریخِ پیشی پر التوا کا خاتمہ ہوتا ہے اور گواہوں کی باقاعدگی سے آمد یقینی ہوتی ہے۔",
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Daily Naib Court Cause List Review",
        titleUr: "نائب کورٹ کا کاغذی کاز لسٹ اور نوٹسوں کا جائزہ",
        detail: "Naib Court stationed at Court premises checks cause list daily, verifies witness summons (Warrants/Summons under Sec 68 CrPC).",
        detailUr: "نائب کورٹ روزانہ ہائیکورٹ یا لوکل کازلِسٹ سے گواہان کے سمن اور وارنٹ نوٹ کرے۔"
      },
      {
        stepNumber: 2,
        title: "Escorting Under-Trial Prisoners (UTPs) & Lockup Security",
        titleUr: "زیرِ ٹرائل قیدیوں کی بحفاظت عدالتی منتقلی",
        detail: "Ensure secure escort of custody accused from jail to Bakshi Khana (Court Lockup) with adequate armed police guards.",
        detailUr: "جیل سے بخشیش خانہ قیدیوں کو لانے کے لیے پولیس گارڈ کی حفاظت کو یقینی بنائیں۔"
      },
      {
        stepNumber: 3,
        title: "Production of Maal-e-Muqadma (Case Property Parcel)",
        titleUr: "مالِ مقدمہ اور نمائش پارسل کی عدالتی پیشکش",
        detail: "Obtain sealed case property parcel from Moharrir Malkhana via Road Certificate and present intact before Judge on trial date.",
        detailUr: "محرر مالخانہ سے روڈ سرٹیفکیٹ پر پارسل لے کر عدالت میں جج کے سامنے مہر شدہ حالت میں پیش کریں۔"
      }
    ],
    requiredDocuments: [
      { docName: "Court Summons & Warrants Register", docNameUr: "سمن و وارنٹ تعمیل رجسٹر", lawRef: "CrPC Sec 68-75", purpose: "Tracks execution of witness summons and arrest warrants issued by Court", purposeUr: "عدالتی سمن اور وارنٹ کی تعمیلی رپورٹ" },
      { docName: "Bakshi Khana Custody Transit Log", docNameUr: "بخشی خانہ قیدی منتقلی لاگ", purpose: "Tracks UTP movement from Jail to Court lockup", purposeUr: "عدالتی بخشیش خانہ میں قیدیوں کی حاضری" }
    ],
    commonMistakes: [
      {
        mistake: "Bringing open or tampered Maal-e-Muqadma parcels to court.",
        mistakeUr: "کھلے یا ٹوٹی ہوئی مہر والے مالِ مقدمہ کو عدالت لے جانا۔",
        legalImpact: "Defense challenges seal integrity; court refuses to exhibit weapon.",
        legalImpactUr: "عدالت مالِ مقدمہ پر نمائش لگانے سے انکار کر دیتی ہے اور ثبوت معطل ہوتا ہے۔",
        preventionStrategy: "Check wax seal monograms before leaving Police Station Malkhana.",
        preventionStrategyUr: "تھانے سے نکلتے وقت لاکھ اور مہر کا معاینہ کریں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Serve witness summons well in advance of trial date.",
        practiceUr: "گواہان کے سمن کی تعمیل تاریخِ پیشی سے کافی دن پہلے کریں۔",
        explanation: "Ensures official witnesses (Doctors, Ballistics Experts) reserve time for court testimony.",
        explanationUr: "سرکاری گواہان بروقت عدالت پہنچ سکتے ہیں۔"
      }
    ],
    relatedLaws: [
      { id: "crpc-sec-68", name: "CrPC Sec 68", sectionRef: "Section 68 CrPC", description: "Form of summons and service", descriptionUr: "سمن کا فارم اور تعمیل کا طریقہ" },
      { id: "police-rule-27-1", name: "Police Rule 27.1", sectionRef: "PR 27.1", description: "Duties of Naib Courts in Judicial Courts", descriptionUr: "عدالتوں میں نائب کورٹ پولیس کے فرائض" }
    ],
    relatedCourtProcedures: [
      { id: "court-exhibit-marking", title: "Marking of Exhibits in Evidence", titleUr: "عدالت میں نمائش جات (Exhibits) کے نشانات لگانا", description: "Formal procedure when trial judge assigns Ex. P-1, Ex. P-2 to physical items during testimony.", descriptionUr: "جج کی طرف سے سامان پر نمائشِ پی-1 وغیرہ کے نشان لگانے کا عمل۔" }
    ],
    relatedPolicePractical: [
      { id: "court-file", docName: "Court Trial File Folder", docNameUr: "عدالتی پیشی فائل", relevance: "Organization of summons, warrants, and evidence dockets.", relevanceUr: "عدالتی سمن و وارنٹ کی فائل تیار کرنا۔" }
    ],
    relatedFaqs: [
      {
        question: "What is the duty of Naib Court when a police witness defaults on summons?",
        questionUr: "جب پولیس گواہ سمن پر پیش نہ ہو تو نائب کورٹ کا کیا فرض ہے؟",
        answer: "Naib Court must inform the SHO/DPO immediately to issue departmental directives for attendance.",
        answerUr: "نائب کورٹ فوری طور پر ایس ایچ او کو مطلع کرے تاکہ محکمہ جاتی حاضری کے احکام جاری ہوں۔"
      }
    ],
    trustSystem: {
      officialSource: "Police Rules 1934 Chapter 27 & High Court Rules Vol III",
      applicableJurisdiction: "All Courts in Pakistan",
      applicableJurisdictionUr: "پاکستان کی تمام عدالتیں",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-02-12",
      version: "2026.1"
    },
    practicalToolsArchitecture: {
      checklists: [
        {
          id: "court-coordination-chk",
          title: "Court Production & Transit Checklist",
          titleUr: "عدالتی پیشی چیک لسٹ",
          items: [
            { text: "Verify intact wax seals on Maal-e-Muqadma", textUr: "مالِ مقدمہ کی سیل چیک کریں" },
            { text: "Ensure UTPs are safely placed in Bakshi Khana", textUr: "قیدیوں کو بخشی خانہ میں محفوظ رکھیں" },
            { text: "Confirm witness presence 1 hour before hearing", textUr: "پیشی سے 1 گھنٹہ پہلے گواہوں کی موجودگی چیک کریں" }
          ]
        }
      ],
      evidenceChecklist: [
        { itemType: "Case Property (Weapons / Contraband)", itemTypeUr: "مالِ مقدمہ (اسلحہ / منشیات)", packagingRule: "Original sealed parcel with Road Certificate", packagingRuleUr: "روڈ سرٹیفکیٹ اور اصل مہر شدہ پارسل", labTarget: "Trial Court Evidence Locker", labTargetUr: "مالخانہ عدالت" }
      ],
      timelineTracking: [
        { milestone: "Naib Court Daily Cause List Audit", milestoneUr: "نائب کورٹ کی روزمرہ چیکنگ", statutoryDeadline: "Daily at 08:30 AM", statutoryDeadlineUr: "روزانہ صبح 8:30 بجے", warningTip: "Missing witness cause list results in non-bailable warrants against IO", warningTipUr: "غفلت پر تفتیشی کے وارنٹ گرفتاری جاری ہو سکتے ہیں" }
      ],
      caseProgressTracking: [
        { stageName: "Evidence Produced in Court", stageNameUr: "عدالت میں ثبوت پیش", keyDeliverable: "Exhibits Marked Sheet by Judge", keyDeliverableUr: "جج کا نمائش فارم" }
      ],
      documentTemplates: [
        { templateId: "naib-court-transit-template", title: "Naib Court Transit Request", titleUr: "نائب کورٹ قیدی روڈ فارم", description: "Standard form for moving UTPs from jail.", descriptionUr: "قیدیوں کو لانے کا نائب کورٹ روڈ فارم۔" }
      ],
      supervisorReview: [
        { checkpoint: "Summons & Warrant Execution Audit", checkpointUr: "سمن و وارنٹ تعمیلی جائزہ", supervisoryRole: "DSP Legal / Line Officer", supervisoryRoleUr: "ڈی ایس پی لیگل", requirement: "Audit monthly summons execution ratios of police station", requirementUr: "تھانے کی ماہانہ سمن تعمیلی کا آڈٹ" }
      ]
    },
    keywords: ["court coordination", "naib court duties", "maal e muqadma", "bakshi khana", "exhibits mark", "نائب کورٹ", "مالِ مقدمہ"]
  },
  {
    id: "trial-followup",
    title: "12. Trial Follow-up & Testimony Preparation",
    titleUr: "12. عدالتی ٹرائل کی پيروی اور تفتیشی افسر کے بیان کی تیاری",
    titleRomanUr: "12. Trial Follow-up Aur Testimony Prep",
    category: "Court & Trial",
    objective: "To prepare IOs for giving solid, evidence-backed court testimony during Examination-in-Chief and withstanding aggressive Defense cross-examination.",
    objectiveUr: "تفتیشی افسر کو سیشن و مجسٹریٹ عدالت میں اپنا بیان (جرح و ابتدائی بیان) ریکارڈ کروانے کی مکمل تیاری۔",
    practicalImportance: "The IO's testimony is the capstone of the case; a confident, well-prepared IO who knows the file details ensures conviction.",
    practicalImportanceUr: "تفتیشی افسر کا بیان کیس کی حتمی بنیاد ہے؛ تیاری سے دیا گیا بیان ملزم کو سزا دلوانے میں اہم ترین کردار ادا کرتا ہے۔",
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Pre-Trial File Thorough Study & Refreshing Memory (Sec 159 QSO)",
        titleUr: "پیشی سے قبل فائل کا مطالعہ (آرٹیکل 159 کے تحت یادداشت تازہ کرنا)",
        detail: "Study case file, FIR, Zimniyan, and Recovery Memos thoroughly before entering witness box. Under Art 159 QSO, IO may refresh memory using Case Diary.",
        detailUr: "بیان سے قبل فائل اور ضمنیوں کا مطالعہ کریں۔ آرٹیکل 159 کے تحت تفتیشی ڈائری دیکھ کر یادداشت تازہ کر سکتا ہے۔"
      },
      {
        stepNumber: 2,
        title: "Examination-in-Chief (Recording IO Statement with Prosecutor)",
        titleUr: "ابتدائی بیان (مستغیث کے وکیل کے ساتھ جرح سے پہلے بیان)",
        detail: "State facts chronologically: FIR assignment, scene visit, witness statements, recoveries, PFSA dispatch, and Challan submission.",
        detailUr: "ترتیب وار واقعات بیان کریں: ایف آئی آر، موقع روانگی، بیانات 161، برآمدگی، فارنزک اور چالان۔"
      },
      {
        stepNumber: 3,
        title: "Withstanding Defense Cross-Examination (Cross-Exam Strategy)",
        titleUr: "وکیلِ صفائی کی جرح (Cross-Examination) کا سامنا کرنا",
        detail: "Answer clearly, avoid speculative opinions, remain calm, stick to recorded Zimnis, and avoid guessing answers.",
        detailUr: "پرسکون رہیں، قیاس آرائی سے بچیں اور صرف لکھی ہوئی ضمنیوں اور شواہد کی روشنی میں سچائی پر قائم رہیں۔"
      }
    ],
    requiredDocuments: [
      { docName: "Original Investigation File (Misl-e-Taftees)", docNameUr: "اصل مثلِ تفتیش", purpose: "Brought to witness box by IO for reference under Art 159 QSO", purposeUr: "عدالت میں بیان کے وقت بحوالہ دیکھنا" },
      { docName: "Prosecutor Pre-Trial Briefing Notes", docNameUr: "پراسیکیوٹر سے پیشگی بریفنگ شیٹ", purpose: "Pre-testimony coordination sheet between IO and Public Prosecutor", purposeUr: "بیان سے پہلے پراسیکیوٹر کے ساتھ تیاری کے نکات" }
    ],
    commonMistakes: [
      {
        mistake: "Guessing answers or giving contradictory dates during cross-examination.",
        mistakeUr: "جرح کے دوران اندازے سے جواب دینا یا مختلف تاریخیں بتانا۔",
        legalImpact: "Defense highlights contradictions, creating fatal benefit of doubt.",
        legalImpactUr: "وکیلِ صفائی تضاد ثابت کر کے ملزم کو شک کا فائدہ دلا دیتا ہے۔",
        preventionStrategy: "If unsure of exact date/time, request Judge to refresh memory from Case Diary.",
        preventionStrategyUr: "شک کی صورت میں جج سے ضمنی دیکھ کر یادداشت تازہ کرنے کی اجازت مانگیں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Maintain professional decorum and neutral posture in witness box.",
        practiceUr: "کٹہرے میں مکمل پیشہورانہ رویہ اور سنجیدگی برقرار رکھیں۔",
        explanation: "Reflecting calm professionalism reinforces judicial trust in IO's fairness.",
        explanationUr: "عدالت کے سامنے غیر جانبدارانہ اور پروفیشنل اثر بنتا ہے۔"
      }
    ],
    relatedLaws: [
      { id: "qso-art-159", name: "QSO Art 159", sectionRef: "Article 159 QSO 1984", description: "Refreshing memory by witness using writing made at time of transaction", descriptionUr: "گواہ کا تحریری ریکارڈ دیکھ کر یادداشت تازہ کرنا" },
      { id: "qso-art-133", name: "QSO Art 133", sectionRef: "Article 133 QSO 1984", description: "Order of examinations: Examination-in-Chief, Cross-Examination, Re-Examination", descriptionUr: "بیانات اور جرح کی ترتیب" }
    ],
    relatedCourtProcedures: [
      { id: "court-trial-witness-examination", title: "Trial Court Witness Examination Protocol", titleUr: "ٹرائل کورٹ میں گواہ کے بیانات کا مکمل عمل", description: "Step-by-step procedure of testimony, deposition signature, and exhibit marking.", descriptionUr: "عدالت میں بیانِ حلفی، دستخط اور نمائش لگانے کا طریقہ۔" }
    ],
    relatedPolicePractical: [
      { id: "court-file", docName: "Court Trial File Folder", docNameUr: "عدالتی مثل و بریفنگ", relevance: "Preparation notes for IO testimony.", relevanceUr: "تفتیشی کی گواہی کے لیے تیاری کے نوٹس۔" }
    ],
    relatedFaqs: [
      {
        question: "Is the IO allowed to look at his Case Diary while testifying in Court?",
        questionUr: "کیا تفتیشی افسر گواہی دیتے وقت اپنی کیس ڈائری دیکھ سکتا ہے؟",
        answer: "Yes, under Art 159 QSO 1984, with permission of the Court to refresh memory.",
        answerUr: "جی ہاں، آرٹیکل 159 کے تحت عدالت کی اجازت سے وہ ڈائری دیکھ کر یادداشت تازہ کر سکتا ہے۔"
      }
    ],
    trustSystem: {
      officialSource: "Qanun-e-Shahadat Order 1984 & High Court Rules Vol III Chapter 25",
      applicableJurisdiction: "All Trial Courts in Pakistan",
      applicableJurisdictionUr: "پاکستان کی تمام ٹرائل عدالتیں",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-02-25",
      version: "2026.1"
    },
    practicalToolsArchitecture: {
      checklists: [
        {
          id: "trial-testimony-chk",
          title: "IO Testimony Preparation Checklist",
          titleUr: "تفتیشی گواہی تیاری چیک لسٹ",
          items: [
            { text: "Read entire case file and Zimnis twice before Court day", textUr: "پیشی سے قبل تمام ضمنیاں دو بار پڑھیں" },
            { text: "Conduct pre-trial meeting with Public Prosecutor", textUr: "پراسیکیوٹر کے ساتھ بیانات پر بریفنگ کریں" },
            { text: "Verify that all original recovery memos are in file", textUr: "اصل فرداتِ برآمدگی کا معائنہ کریں" }
          ]
        }
      ],
      evidenceChecklist: [
        { itemType: "Original Misl-e-Taftees & Zimni File", itemTypeUr: "اصل مثلِ تفتیش و ضمنی", packagingRule: "Hardcover legal folder", packagingRuleUr: "قانونی ہارڈ کور ہولڈر", labTarget: "Witness Box Reader Desk", labTargetUr: "کٹہرہ گواہی" }
      ],
      timelineTracking: [
        { milestone: "Pre-Trial Prosecutor Meeting", milestoneUr: "ٹرائل سے قبل پراسیکیوٹر اجلاس", statutoryDeadline: "24 Hours prior to Evidence Date", statutoryDeadlineUr: "پیشی سے 24 گھنٹے پہلے", warningTip: "Unprepared testimony leads to fatal cross-examination admissions", warningTipUr: "بغیر تیاری کے گواہی سے کیس برباد ہو جاتا ہے" }
      ],
      caseProgressTracking: [
        { stageName: "Testimony Completed", stageNameUr: "گواہی مکمل", keyDeliverable: "Signed Deposition Copy from Judge", keyDeliverableUr: "جج کے دستخط شدہ بیانات کی نقل" }
      ],
      documentTemplates: [
        { templateId: "io-testimony-summary-template", title: "IO Testimony Chronology Summary Sheet", titleUr: "تفتیشی گواہی سمری فارم", description: "Chronological summary sheet of investigation steps for quick memory reference.", descriptionUr: "واقعات کا تاریخی خلاصہ ڈراپ فارم۔" }
      ],
      supervisorReview: [
        { checkpoint: "Post-Testimony Debriefing", checkpointUr: "گواہی کے بعد پراسیکیوشن ڈبیفنگ", supervisoryRole: "Incharge Legal / DSP", supervisoryRoleUr: "انچارج لیگل branch", requirement: "Review IO deposition copy to ensure no hostile concessions were made", requirementUr: "تفتیشی کے عدالتی بیان کی کاپی کی جانچ" }
      ]
    },
    keywords: ["trial followup", "io testimony", "qso art 159 refresh memory", "cross examination police", "examination in chief", "عدالتی گواہی", "جرح"]
  },
  {
    id: "post-judgment-responsibilities",
    title: "13. Post-Judgment Responsibilities & Appeal Procedures",
    titleUr: "13. فیصلے کے بعد کی ذمہ داریاں اور اپیل کا طریقہ کار",
    titleRomanUr: "13. Post-Judgment Responsibilities Aur Appeal Rules",
    category: "Court & Trial",
    objective: "To detail post-conviction / post-acquittal duties of IO: Return/destruction of case property, filing Appeal against Acquittal (Sec 417 CrPC), and departmental review.",
    objectiveUr: "فیصلے کے بعد کی کارروائی، مالِ مقدمہ کا تصفیہ، بریت کے خلاف اپیل (دفعہ 417) اور جائزہ رپورٹس کی رہنمائی۔",
    practicalImportance: "Ensures legal closure of cases, prevents illegal retention of confiscated property in police stations, and challenges wrong acquittals in Higher Courts.",
    practicalImportanceUr: "کیس کا قانوناً خاتمہ یقینی بناتا ہے، مالخانہ میں پڑے سامان کی واپسی کرواتا ہے اور بریت کی صورت میں اپیل کا راستہ کھولتا ہے۔",
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Obtaining Certified Copy of Court Judgment",
        titleUr: "عدالتی فیصلے کی مصدقہ نقل (Certified Copy) کا حصول",
        detail: "Obtain certified judgment copy immediately from Copy Branch to examine reasons for conviction or acquittal.",
        detailUr: "کاپی برانچ سے فیصلے کی مصدقہ نقل حاصل کریں تاکہ سزا یا بریت کی وجوہات کا جائز لیا جا سکے۔"
      },
      {
        stepNumber: 2,
        title: "Disposal of Case Property (Maal-e-Muqadma Sec 516A / 517 CrPC)",
        titleUr: "مالِ مقدمہ کا حتمی تصفیہ (واپسی، تلفی یا نیلامی)",
        detail: "Execute Court Order under Sec 517 CrPC: Return property to rightful owner against receipt, destroy illegal items, or auction to Treasury.",
        detailUr: "عدالتی حکم کے تحت اصل مالک کو سامان واپس کریں، منشیات تلف کریں یا رقم خزانے میں جمع کروا کر مالخانہ صاف کریں۔"
      },
      {
        stepNumber: 3,
        title: "Initiating Appeal Against Acquittal (Sec 417 CrPC)",
        titleUr: "بریت کے فیصلے کے خلاف اپیل کی کارروائی (دفعہ 417)",
        detail: "If accused is acquitted due to legal errors, prepare case brief for District Public Prosecutor (DPP) to file Appeal in High Court within limitation.",
        detailUr: "اگر ملزم ببری ہو جائے تو قانونی غلطیوں پر ڈی پی او کے ذریعے 60 دن کے اندر ہائیکورٹ میں اپیل دائر کروائیں۔"
      }
    ],
    requiredDocuments: [
      { docName: "Certified Copy of Judgment", docNameUr: "مصدقہ نقلِ فیصلہ", lawRef: "CrPC Sec 367", purpose: "Official copy of trial verdict for police archives and appeal evaluation", purposeUr: "عدالتی فیصلے کا باضابطہ رکارڈ" },
      { docName: "Case Property Disposal Execution Memo", docNameUr: "فردِ تصفیہ مالِ مقدمہ", lawRef: "CrPC Sec 517", purpose: "Document proving return, destruction, or treasury auction of case property", purposeUr: "مالِ مقدمہ کے تصفیے کا باضابطہ انداج" }
    ],
    commonMistakes: [
      {
        mistake: "Keeping confiscated weapons or vehicles in Police Station for years after final judgment.",
        mistakeUr: "کیس کے فیصلے کے بعد بھی سالہا سال سامان یا گاڑیاں تھانے میں رکھنا۔",
        legalImpact: "Violates Sec 517 CrPC & Police Rules; leads to contempt proceedings against SHO.",
        legalImpactUr: "عدالتی حکم کی خلاف ورزی اور توہینِ عدالت کی کارروائی ہو سکتی ہے۔",
        preventionStrategy: "Execute disposal memo within 30 days of un-appealed judgment.",
        preventionStrategyUr: "فیصلہ آنے کے 30 دن میں تصفیہ کا عمل مکمل کریں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Conduct post-acquittal departmental review to analyze IO investigation flaws.",
        practiceUr: "بریت کی صورت میں تفتیشی خامیوں کا محکمہ جاتی جائزہ لیں۔",
        explanation: "Helps IO learn from legal mistakes and improves future investigation quality.",
        explanationUr: "آئندہ کی تفتیش کو بہتر بنانے اور خامیوں کو دور کرنے میں مدد ملتی ہے۔"
      }
    ],
    relatedLaws: [
      { id: "crpc-sec-517", name: "CrPC Sec 517", sectionRef: "Section 517 CrPC", description: "Order for disposal of property regarding which offence committed", descriptionUr: "جرم سے متعلق مالِ مقدمہ کے تصفیے کا عدالتی حکم" },
      { id: "crpc-sec-417", name: "CrPC Sec 417", sectionRef: "Section 417 CrPC", description: "Appeal in case of acquittal", descriptionUr: "بریت کے فیصلے کے خلاف ہائیکورٹ میں اپیل" }
    ],
    relatedCourtProcedures: [
      { id: "court-appeal-acquittal", title: "High Court Appeal Against Acquittal Procedure", titleUr: "ہائیکورٹ میں بریت کے خلاف اپیل کی کارروائی", description: "Procedure for State Prosecutor to challenge acquittal before Division Bench.", descriptionUr: "پراسیکیوشن کی طرف سے بریت پر ہائیکورٹ میں چیلنج کرنے کا عمل۔" }
    ],
    relatedPolicePractical: [
      { id: "daily-office-work", docName: "Police Station Register No. XIX (Malkhana)", docNameUr: "رجسٹر نمبر 19 مالخانہ ڈسچارج", relevance: "Closing property entries post-trial.", relevanceUr: "مالخانہ ریکارڈ کا حتمی تصفیہ۔" }
    ],
    relatedFaqs: [
      {
        question: "What is the limitation period for filing an Appeal Against Acquittal under Sec 417 CrPC?",
        questionUr: "دفعہ 417 کے تحت بریت کے خلاف اپیل دائر کرنے کی معیاد (Limitation) کیا ہے؟",
        answer: "60 days from the date of acquittal judgment for Government/State appeals.",
        answerUr: "سرکاری اپیل کے لیے فیصلے کی تاریخ سے 60 دن۔"
      }
    ],
    trustSystem: {
      officialSource: "Code of Criminal Procedure 1898 & Police Rules 1934 Chapter 22 & 27",
      applicableJurisdiction: "All High Courts & Police Services in Pakistan",
      applicableJurisdictionUr: "پاکستان کی تمام عدالتیں و پولیس",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-02-28",
      version: "2026.1"
    },
    practicalToolsArchitecture: {
      checklists: [
        {
          id: "post-judgment-chk",
          title: "Post-Judgment Execution Checklist",
          titleUr: "فیصلے کے بعد کی تعمیل چیک لسٹ",
          items: [
            { text: "Obtain Certified Judgment Copy within 3 days", textUr: "3 دن میں فیصلہ کی مصدقہ نقل لیں" },
            { text: "Execute Sec 517 property disposal order", textUr: "دفعہ 517 کے تحت مالِ مقدمہ کا تصفیہ کریں" },
            { text: "Submit Appeal Recommendation to DPP within 15 days if acquitted", textUr: "بریت پر 15 دن میں اپیل کی سفارش بھیجیں" }
          ]
        }
      ],
      evidenceChecklist: [
        { itemType: "Confiscated Property Return Record", itemTypeUr: "مالِ مقدمہ واپسی رسیپٹ", packagingRule: "Logged in Register 19 discharge column", packagingRuleUr: "رجسٹر 19 تصفیہ کالم", labTarget: "Police Station Records Archive", labTargetUr: "تھانہ مالخانہ آرکائیو" }
      ],
      timelineTracking: [
        { milestone: "Acquittal Appeal Filing (Sec 417 CrPC)", milestoneUr: "بریت اپیل کے لیے کیس فائل کرنا", statutoryDeadline: "60 Days from Judgment", statutoryDeadlineUr: "فیصلہ سے 60 دن کے اندر", warningTip: "Limitation expiry permanently bars appeal in High Court", warningTipUr: "میعاد ختم ہونے پر ہائیکورٹ اپیل مسترد کر دیتی ہے" }
      ],
      caseProgressTracking: [
        { stageName: "Case Closed", stageNameUr: "کیس فائل بند", keyDeliverable: "Malkhana Register 19 Clearance Stamp", keyDeliverableUr: "مالخانہ کلیئرنس سٹیمپ" }
      ],
      documentTemplates: [
        { templateId: "fard-tasfiya-maal-template", title: "Fard Tasfiya Maal-e-Muqadma Form", titleUr: "فردِ تصفیہ مالِ مقدمہ ٹیمپلیٹ", description: "Official receipt given to owner upon returning seized vehicle/goods.", descriptionUr: "مالک کو سامان واپس کرنے کی رسید۔" }
      ],
      supervisorReview: [
        { checkpoint: "Acquittal Analysis & Appeal Approval", checkpointUr: "بریت تجزیہ و اپیل کی منظوری", supervisoryRole: "DPO / SP Investigation", supervisoryRoleUr: "ڈی پی او / ایس پی", requirement: "Review judgment for IO mistakes versus legal errors by Court", requirementUr: "عدالتی فیصلے میں تفتیشی خامیوں کا تجزیہ" }
      ]
    },
    keywords: ["post judgment responsibilities", "sec 517 crpc maal e muqadma", "sec 417 crpc appeal acquittal", "disposal case property", "بریت اپیل", "تصفیہ مالِ مقدمہ"]
  }
];

export function getIOSectionById(id: string): IOSection | undefined {
  return ioSectionsData.find(s => s.id === id);
}

export function searchIOSections(query: string, lang: "en" | "ur"): IOSection[] {
  const q = query.toLowerCase().trim();
  if (!q) return ioSectionsData;

  return ioSectionsData.filter(s => {
    return (
      s.title.toLowerCase().includes(q) ||
      s.titleUr.includes(q) ||
      s.titleRomanUr.toLowerCase().includes(q) ||
      s.keywords.some(k => k.toLowerCase().includes(q)) ||
      s.objective.toLowerCase().includes(q) ||
      s.objectiveUr.includes(q)
    );
  });
}
