// PakGuide AI - Roznamcha, Police Documentation & Official Registers Data
// Educational & practical reference for Police Officers, Constables, IOs, Station Moharrirs, Police Trainees & Law Students.

export interface RoznamchaWorkflowStep {
  stepNumber: number;
  title: string;
  titleUr: string;
  detail: string;
  detailUr: string;
  tip?: string;
  tipUr?: string;
}

export interface RoznamchaCommonMistake {
  mistake: string;
  mistakeUr: string;
  legalImpact: string;
  legalImpactUr: string;
  prevention: string;
  preventionUr: string;
}

export interface RoznamchaBestPractice {
  practice: string;
  practiceUr: string;
  explanation: string;
  explanationUr: string;
}

export interface RoznamchaRelatedLaw {
  id: string;
  name: string;
  sectionRef: string;
  description: string;
  descriptionUr: string;
}

export interface RoznamchaRelatedRule {
  ruleRef: string;
  title: string;
  titleUr: string;
  summary: string;
  summaryUr: string;
}

export interface RoznamchaRelatedFaq {
  question: string;
  questionUr: string;
  answer: string;
  answerUr: string;
}

export interface RoznamchaTrustSystem {
  officialSource: string;
  applicableJurisdiction: string;
  applicableJurisdictionUr: string;
  lastVerified: string;
  lastUpdated: string;
  version: string;
}

export interface PoliceRegisterOverview {
  registerNumber: string;
  registerName: string;
  registerNameUr: string;
  ruleRef: string;
  custodian: string;
  custodianUr: string;
  retentionPeriod: string;
  retentionPeriodUr: string;
  purposeSummary: string;
  purposeSummaryUr: string;
}

export interface RoznamchaSection {
  id: string;
  title: string;
  titleUr: string;
  titleRomanUr: string;
  category: "Daily Diary (Roznamcha)" | "Rapat & Entries" | "Case & Investigation Documentation" | "Custody & Property" | "Police Registers Overview";
  purpose: string;
  purposeUr: string;
  practicalImportance: string;
  practicalImportanceUr: string;
  whenUsed: string;
  whenUsedUr: string;
  responsibleOfficer: string;
  responsibleOfficerUr: string;
  stepByStepWorkflow: RoznamchaWorkflowStep[];
  requiredInformation: { fieldName: string; fieldNameUr: string; requirement: string; requirementUr: string }[];
  commonMistakes: RoznamchaCommonMistake[];
  bestPractices: RoznamchaBestPractice[];
  relatedLaws: RoznamchaRelatedLaw[];
  relatedPoliceRules: RoznamchaRelatedRule[];
  relatedCourtProcedures: { title: string; titleUr: string; detail: string; detailUr: string }[];
  relatedFaqs: RoznamchaRelatedFaq[];
  trustSystem: RoznamchaTrustSystem;
  keywords: string[];
}

export const policeRegistersData: PoliceRegisterOverview[] = [
  {
    registerNumber: "Register No. I",
    registerName: "FIR Register (First Information Report)",
    registerNameUr: "رجسٹر نمبر 1 - ابتدائی اطلاع نامہ (ایف آئی آر)",
    ruleRef: "Police Rules 1934 - Rule 24.5",
    custodian: "Station Moharrir (Head Constable / ASI)",
    custodianUr: "محصولی / محرر تھانہ",
    retentionPeriod: "Permanent Record",
    retentionPeriodUr: "مستقل ریکارڈ (ہمیشہ کے لیے)",
    purposeSummary: "Official bound foil register recording all cognizable crime reports under Sec 154 CrPC.",
    purposeSummaryUr: "دفعہ 154 کے تحت تمام قابلِ دست اندازی جرائم کی اولین سرکاری اطلاع کا مستقل ریکارڈ۔"
  },
  {
    registerNumber: "Register No. II",
    registerName: "Roznamcha (Daily Diary / Station Diary)",
    registerNameUr: "رجسٹر نمبر 2 - روزنامچہ (ڈیلی ڈائری)",
    ruleRef: "Police Rules 1934 - Rule 22.48",
    custodian: "Duty Officer / Station Moharrir",
    custodianUr: "ڈیوٹی افسر / محرر تھانہ",
    retentionPeriod: "2 Years",
    retentionPeriodUr: "2 سال",
    purposeSummary: "Minute-by-minute journal logging all police movements, arrests, FIR entries, duties, and complaints.",
    purposeSummaryUr: "تھانے کی 24 گھنٹے کی ہر چھوٹی بڑی سرگرمی، آمد و روانگی اور الزامات کا فوری اندراج۔"
  },
  {
    registerNumber: "Register No. IV",
    registerName: "Register of Absconders & Proclaimed Offenders (PO)",
    registerNameUr: "رجسٹر نمبر 4 - رجسٹر اشتہاری و مجرور ملزمان",
    ruleRef: "Police Rules 1934 - Rule 22.59",
    custodian: "Incharge Record / Beat Officer",
    custodianUr: "انچارج رکارڈ روم",
    retentionPeriod: "Permanent Record",
    retentionPeriodUr: "مستقل ریکارڈ",
    purposeSummary: "List of court proclaimed offenders (Sec 87/88 CrPC) and military deserters under beat jurisdiction.",
    purposeSummaryUr: "عدالت سے اشتہاری قرار دیے گئے ملزمان اور مفرور افراد کا مکمل اندراج۔"
  },
  {
    registerNumber: "Register No. IX",
    registerName: "Village & Beat Crime Register",
    registerNameUr: "رجسٹر نمبر 9 - رجسٹر جرم دیہات و محلہ (بیٹ رجسٹر)",
    ruleRef: "Police Rules 1934 - Rule 22.66",
    custodian: "Beat Officer / Sub-Inspector",
    custodianUr: "بیٹ افسر",
    retentionPeriod: "Permanent Record",
    retentionPeriodUr: "مستقل ریکارڈ",
    purposeSummary: "Detailed crime statistics and history sheets mapped by village or urban mohallah beat.",
    purposeSummaryUr: "ہر گاؤں اور محلے کے حساب سے جرائم کی تاریخ اور سابقہ مجرمان کی ہسٹری شیٹ۔"
  },
  {
    registerNumber: "Register No. XII",
    registerName: "Information & Criminal Intelligence Register",
    registerNameUr: "رجسٹر نمبر 12 - رجسٹر خفیہ معلومات و انٹیلی جنس",
    ruleRef: "Police Rules 1934 - Rule 22.72",
    custodian: "Station House Officer (SHO)",
    custodianUr: "ایس ایچ او (تھانیدار)",
    retentionPeriod: "10 Years",
    retentionPeriodUr: "10 سال",
    purposeSummary: "Confidential register tracking suspicious movements, gang intelligence, and public order risks.",
    purposeSummaryUr: "تھانے کی حد میں مشکوک گروہوں اور امنِ عامہ کے خدشات کی خفیہ انٹیلی جنس اطلاعات۔"
  },
  {
    registerNumber: "Register No. XIX",
    registerName: "Malkhana Register (Seized Case Property)",
    registerNameUr: "رجسٹر نمبر 19 - رجسٹر مالخانہ (مسروقہ و مقبوضہ مال)",
    ruleRef: "Police Rules 1934 - Rule 22.70",
    custodian: "Moharrir Malkhana",
    custodianUr: "محرر مالخانہ",
    retentionPeriod: "3 Years after disposal of case", retentionPeriodUr: "کیس کے حتمی فیصلہ کے 3 سال بعد",
    purposeSummary: "Tracks safe custody, sealing, lab dispatches, and court presentation of all physical case property.",
    purposeSummaryUr: "برآمد شدہ اسلحہ، مسروقہ مال اور فارنزک پارسلوں کا تحویلی اندراج اور لیب منتقلی لاگ۔"
  }
];

export const roznamchaSectionsData: RoznamchaSection[] = [
  {
    id: "roznamcha-overview",
    title: "1. Roznamcha (Daily Diary / Register II) Fundamentals",
    titleUr: "1. روزنامچہ (رجسٹر نمبر 2) کے بنیادی اصول و تعارف",
    titleRomanUr: "1. Roznamcha (Register II) Ke Bunyadi Usool",
    category: "Daily Diary (Roznamcha)",
    purpose: "To serve as the primary legal clock and minute-by-minute public record of everything happening within police station jurisdiction under Sec 44 Police Act 1861 & Police Rule 22.48.",
    purposeUr: "پولیس ایکٹ 1861 کی دفعہ 44 اور پولیس رولز کے تحت تھانے کے 24 گھنٹے کی کارروائی، ڈیوٹی اور واقعات کا لمحہ بہ لمحہ سرکاری ریکارڈ رکھنا۔",
    practicalImportance: "The Roznamcha is the most critical evidential document in court for proving timing of arrests, departures, FIR logging, and preventing allegations of illegal detention.",
    practicalImportanceUr: "عدالت میں گرفتاری کا وقت، تفتیشی افسر کی روانگی اور غیر قانونی حراست کے الزامات کا تدارک کرنے والی سب سے اہم سرکاری تحریر۔",
    whenUsed: "Continuously updated 24 hours a day, 365 days a year without any blank space or line jump.",
    whenUsedUr: "سال کے 365 دن اور 24 گھنٹے مسلسل بغیر کسی خالی جگہ چھوڑے۔",
    responsibleOfficer: "Station Moharrir (Head Constable / ASI) under direct supervision of SHO.",
    responsibleOfficerUr: "محرر تھانہ (ہیڈ کانسٹیبل / اے ایس آئی) بمعہ نگرانی ایس ایچ او۔",
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Sequential Rapat Numbering",
        titleUr: "مسلسل رپٹ نمبر کا تخصیص",
        detail: "Start numbering from Rapat No. 1 at 00:00 midnight (or dawn duty change) consecutively up to midnight.",
        detailUr: "رات 12 بجے (یا تبدیلی ڈیوٹی کے وقت) رپٹ نمبر 1 سے مسلسل ترتیب وار اندراج شروع کریں۔"
      },
      {
        stepNumber: 2,
        title: "Logging Time, Duty Officer, and Presence",
        titleUr: "وقت، ڈیوٹی افسر اور ملازمین کی موجودگی کی تحریر",
        detail: "Record exact hour and minute, name of duty officer, officers present, and lockup prisoner count.",
        detailUr: "منٹ اور گھنٹہ، ڈیوٹی افسر کا نام، تھانے میں موجود نفری اور حوالہ جات کے ملزمان کی تعداد درج کریں۔"
      },
      {
        stepNumber: 3,
        title: "Continuous Entry without Gaps",
        titleUr: "بغیر کسی خالی لائن کے مسلسل قلمبندی",
        detail: "Never leave blank lines between entries. Draw a line across empty space to prevent unauthorized insertions.",
        detailUr: "دو رپٹوں کے درمیان خالی جگہ ہرگز نہ چھوڑیں۔ لائن کھینچ کر جگہ بند کریں۔"
      }
    ],
    requiredInformation: [
      { fieldName: "Rapat Number", fieldNameUr: "رپٹ نمبر", requirement: "Consecutive numerical order", requirementUr: "مسلسل عددی ترتیب" },
      { fieldName: "Exact Timestamp", fieldNameUr: "درست وقت", requirement: "Hours and minutes in 24-hr format", requirementUr: "24 گھنٹے کی گھڑی کے مطابق منٹ و گھنٹہ" },
      { fieldName: "Subject / Heading", fieldNameUr: "عنوان رپٹ", requirement: "Clear topic (e.g. Rawangi, Aamdad, FIR, Arrest)", requirementUr: "واضح عنوان (مثلاً روانگی، آمد، ایف آئی آر)" }
    ],
    commonMistakes: [
      {
        mistake: "Overwriting, erasing, or leaving blank lines in Roznamcha pages.",
        mistakeUr: "روزنامچے میں فلوئڈ کا استعمال، مٹانا یا خالی صفات و لائنیں چھوڑنا۔",
        legalImpact: "Courts view non-consecutive entries as fraudulent fabrication under Sec 193 PPC.",
        legalImpactUr: "عدالتیں ایسی رپٹ کو جھوٹی تحریر اور کیس میں ردوبدل تصور کرتی ہیں۔",
        prevention: "Draw a single strike-through with IO signature if correcting a clerical error.",
        preventionUr: "غلطی کی صورت میں صرف ایک سنگل ڈوری لائن کھینچ کر تفتیشی کے دستخط کریں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Ensure PSRMS (Police Station Record Management System) electronic entries match physical Roznamcha.",
        practiceUr: "کمپیوٹرائزڈ پی ایس آر ایم ایس اور تحریری روزنامچہ کے اوقات کا سو فیصد موازنہ رکھیں۔",
        explanation: "Discrepancy between computer system and physical paper log creates fatal doubt in trial.",
        explanationUr: "کمپیوٹر اور کاغذی روزنامچہ کے وقت میں فرق سے کیس میں ناقابلِ تلافی سقم پیدا ہوتا ہے۔"
      }
    ],
    relatedLaws: [
      { id: "police-act-sec-44", name: "Police Act 1861 Sec 44", sectionRef: "Section 44 Police Act 1861", description: "Police officers to keep daily diary", descriptionUr: "پولیس افسران کا روزنامچہ رکھنا قانونی فرض" },
      { id: "qso-art-35", name: "QSO Art 35", sectionRef: "Article 35 QSO 1984", description: "Relevancy of entries in official books", descriptionUr: "سرکاری رجسٹرز کا عدالتی ثبوتی جواز" }
    ],
    relatedPoliceRules: [
      { ruleRef: "Police Rule 22.48", title: "Daily Diary Form and System", titleUr: "روزنامچہ کی بائنڈنگ و فارمیٹ", summary: "Mandates 200-page bound register issued under SP signature seal.", summaryUr: "ایس پی کے مہر دستخط کے ساتھ 200 صفات پر مشتمل رجسٹر کا اجرا۔" }
    ],
    relatedCourtProcedures: [
      { title: "Production of Roznamcha in Court (Rule 22.49)", titleUr: "عدالت میں طلب پر اصل روزنامچہ کی پیشی", detail: "Procedure when judge orders Moharrir to present original Register II in witness box.", detailUr: "عدالتی حکم پر محرر کا اصل رجسٹر 2 لے کر حاضر ہونے کا عمل۔" }
    ],
    relatedFaqs: [
      {
        question: "Can a private citizen demand a copy of Roznamcha entry?",
        questionUr: "کیا کوئی عام شہری روزنامچے کی کاپی کا قانونی حق رکھتا ہے؟",
        answer: "Yes, under Right to Information (RTI) laws & High Court Rules, certified copies of public entries can be issued via court application.",
        answerUr: "جی ہاں، آر ٹی آئی اور ہائیکورٹ رولز کے تحت مصدقہ نقل حاصل کی جا سکتی ہے۔"
      }
    ],
    trustSystem: {
      officialSource: "Police Act 1861 & Police Rules 1934 Chapter 22",
      applicableJurisdiction: "Federal & All Provincial Police Forces",
      applicableJurisdictionUr: "وفاقی و صوبائی پولیس",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-02-15",
      version: "2026.1"
    },
    keywords: ["roznamcha", "daily diary", "register 2", "police rule 22.48", "rapat entry", "روزنامچہ", "رپٹ"]
  },
  {
    id: "rapat-types-departure-arrival",
    title: "2. Rapat Types: Departure (Rawangi) & Arrival (Aamdad)",
    titleUr: "2. رپٹ کی اقسام: روانگی تفتیش اور آمد تھانہ",
    titleRomanUr: "2. Rapat Rawangi Aur Aamdad",
    category: "Rapat & Entries",
    purpose: "To record exact timing, squad personnel, vehicle details, and legal authority whenever police officers leave station for raids, patrolling, or court duty.",
    purposeUr: "تھانے سے باہر پولیس پارٹی کی روانگی اور واپسی کا درست وقت، گاڑیاں، نفری اور سرکاری لائسنس کا اندراج۔",
    practicalImportance: "Establishes an unbroken alibi of police movement, verifying that IO was legitimately present at crime scene when evidence was seized.",
    practicalImportanceUr: "عدالت میں یہ ثابت کرتا ہے کہ تفتیشی افسر عین وقت پر موقعِ واردات پر موجود تھا اور روانگی قانونی تھی۔",
    whenUsed: "Every time any officer steps out of police station boundary for official duty.",
    whenUsedUr: "جب بھی کوئی پولیس افسر یا نفری سرکاری ڈیوٹی کے لیے تھانے کی حدود سے باہر جائے۔",
    responsibleOfficer: "Station Moharrir / IO proceeding on duty.",
    responsibleOfficerUr: "محرر تھانہ یا روانہ ہونے والا تفتیشی افسر۔",
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Logging Rapat Rawangi (Departure Entry)",
        titleUr: "رپٹ روانگی کا فوری اندراج",
        detail: "Log officer names, rank, FIR number, assigned task, arms issued (ammunition count), and vehicle number.",
        detailUr: "افسران کے نام، رینک، مقدمہ نمبر، روانگی کی وجہ، سرکاری اسلحہ و کارتوس اور گاڑی کا نمبر لکھیں۔"
      },
      {
        stepNumber: 2,
        title: "Execution of Field Action / Investigation",
        titleUr: "فیلڈ کارروائی و تفتیشی اقدامات",
        detail: "Perform assigned task while matching timing on recovery memos with departure log window.",
        detailUr: "فیلڈ میں کارروائی کریں اور فردِ برآمدگی کے وقت کو روانگی کے وقت سے ہم آہنگ رکھیں۔"
      },
      {
        stepNumber: 3,
        title: "Logging Rapat Aamdad (Arrival Entry)",
        titleUr: "رپٹ آمد کا اندراج",
        detail: "Log return timestamp, prisoners brought, seized property, unused ammunition returned to Kot.",
        detailUr: "واپسی کا وقت، ساتھ لائے گئے ملزمان، برآمد شدہ مال اور سرکاری کوت میں جمع شدہ گولیاں درج کریں۔"
      }
    ],
    requiredInformation: [
      { fieldName: "FIR & Case Reference", fieldNameUr: "مقدمہ نمبر و دفعات", requirement: "Exact FIR number & section", requirementUr: "مقدمہ نمبر اور تعزیراتِ پاکستان کی دفعہ" },
      { fieldName: "Arms & Ammunition Log", fieldNameUr: "اسلحہ و کارتوست رجسٹر", requirement: "Serial number of weapon & total rounds", requirementUr: "پسٹل/بندوق کا باڈی نمبر اور گولیوں کی تعداد" },
      { fieldName: "Government Vehicle Mileage", fieldNameUr: "سرکاری گاڑی کا کلومیٹر", requirement: "Starting and ending meter reading", requirementUr: "گاڑی کے میٹر کی شروعاتی اور حتمی ریڈنگ" }
    ],
    commonMistakes: [
      {
        mistake: "Rapat Rawangi recorded AFTER returning from the crime scene.",
        mistakeUr: "موقعِ واردات سے واپسی کے بعد پچھلے وقت میں روانگی درج کرنا۔",
        legalImpact: "Creates fatal discrepancy when defense compares phone location with station log.",
        legalImpactUr: "ملزم کا وکیل موبائل لوکیشن سے موازنہ کر کے جعلی تفتیش ثابت کر دیتا ہے۔",
        prevention: "Record departure immediately prior to exiting station gate.",
        preventionUr: "تھانے کا گیٹ پار کرنے سے پہلے ہی روانگی کی رپٹ درج کروائیں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Always record ammunition shell count before leaving for raids.",
        practiceUr: "ریڈ پر جانے سے قبل کوت سے جاری کردہ کارتوستوں کی تعداد لازمی درج کروائیں۔",
        explanation: "Protects officers from false prosecution allegations of unauthorized firing.",
        explanationUr: "پولیس ملازمین پر فائرنگ کے جھوٹے الزامات سے تحفظ فراہم کرتا ہے۔"
      }
    ],
    relatedLaws: [
      { id: "crpc-sec-156", name: "CrPC Sec 156", sectionRef: "Section 156 CrPC", description: "Police powers to investigate cognizable offences", descriptionUr: "قابلِ دست اندازی جرائم میں تفتیش کی روانگی" }
    ],
    relatedPoliceRules: [
      { ruleRef: "Police Rule 22.49", title: "Entries regarding police movements", titleUr: "پولیس نفری کی آمد و روانگی کے قواعد", summary: "Mandates exact logging of officer destination and duty order.", summaryUr: "افسر کی منزل، مقصد اور مجاز حکم نامے کا اندراج۔" }
    ],
    relatedCourtProcedures: [
      { title: "Proving Alibi & Search Timing", titleUr: "تلاشی اور گرفتاری کے وقت کا ثبوت", detail: "Prosecutor relies on Rawangi Rapat to prove police presence at site.", detailUr: "سرکاری وکیل روانگی کی رپٹ کو پولیس موجودگی کا ثبوت بناتا ہے۔" }
    ],
    relatedFaqs: [
      {
        question: "Is Rawangi entry compulsory for private vehicle use on duty?",
        questionUr: "کیا ذاتی گاڑی پر تفتیش پر جانے کے لیے بھی روانگی کی رپٹ ضروری ہے؟",
        answer: "Yes. The private vehicle registration number must be explicitly noted in Roznamcha to validate search memos.",
        answerUr: "جی ہاں، ذاتی گاڑی کا نمبر بھی روزنامچے میں درج کرنا قانونی طور پر لازم ہے۔"
      }
    ],
    trustSystem: {
      officialSource: "Police Rules 1934 Chapter 22 Section 49",
      applicableJurisdiction: "All Police Stations in Pakistan",
      applicableJurisdictionUr: "پاکستان کے تمام تھانے",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-02-10",
      version: "2026.1"
    },
    keywords: ["rapat rawangi", "rapat aamdad", "departure entry", "arrival entry", "roznamcha rawangi", "رپٹ روانگی", "رپٹ آمد"]
  },
  {
    id: "fir-investigation-arrest-entries",
    title: "3. Case Related Entries: FIR, Investigation & Arrest Logs",
    titleUr: "3. کیس کے اندراجات: ایف آئی آر، تفتیشی پرچے اور گرفتاری رپٹ",
    titleRomanUr: "3. Case Related Entries: FIR, Tafteesh Aur Giraftari",
    category: "Case & Investigation Documentation",
    purpose: "To guide Moharrirs and IOs on proper Roznamcha logging when registering FIRs, taking remand custody, and executing arrest warrants.",
    purposeUr: "ایف آئی آر کا اندراج، ملزمان کی گرفتاری، حوالات کی تلاشی اور جسمانی ریمانڈ کا روزنامچہ ریکارڈ۔",
    practicalImportance: "Sec 167 CrPC mandates that 24-hour arrest countdown starts from the exact minute recorded in Roznamcha; errors lead to illegal detention.",
    practicalImportanceUr: "دفعہ 167 کے تحت 24 گھنٹے کی گرفتاری کی معیاد کا وقت روزنامچے کی رپٹ سے ہی شروع ہوتا ہے۔",
    whenUsed: "Whenever an FIR is lodged, suspect arrested, body searched, or suspect presented before magistrate.",
    whenUsedUr: "جب بھی ایف آئی آر درج ہو، ملزم گرفتار ہو، تلاشی لی جائے یا ریمانڈ کی درخواست پیش ہو۔",
    responsibleOfficer: "Station Moharrir & Arresting IO.",
    responsibleOfficerUr: "محرر تھانہ اور گرفتار کرنے والا تفتیشی افسر۔",
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "FIR Rapat Registration",
        titleUr: "ایف آئی آر کی اندراجی رپٹ",
        detail: "Upon registering FIR in Register I, immediately log summary Rapat in Roznamcha with exact sections and complainant info.",
        detailUr: "ایف آئی آر کا اندراج کرتے ہی روزنامچہ میں مقدمہ نمبر، مدعی کا نام اور دفعات درج کریں۔"
      },
      {
        stepNumber: 2,
        title: "Arrest & Personal Search Log (Jama Talashi)",
        titleUr: "گرفتاری اور جامہ تلاشی کی رپٹ",
        detail: "Log suspect arrest time, place, physical condition/injuries, and items recovered during personal search (Jama Talashi).",
        detailUr: "ملزم کی گرفتاری کا وقت، مقام، جسمانی حالت (زخم کا نشان) اور جامہ تلاشی کی برآمد شدہ چیزیں درج کریں۔"
      },
      {
        stepNumber: 3,
        title: "Lockup Entry & 24-Hour Timer",
        titleUr: "حوالات اندراج اور 24 گھنٹے کا فریم",
        detail: "Log entry of suspect into Lockup (Hawaalaat) under supervision of Lockup Guard Constable.",
        detailUr: "تھانے کی حوالات میں ملزم کی منتقلی اور پہرہ دار کانسٹیبل کی ذمہ داری درج کریں۔"
      }
    ],
    requiredInformation: [
      { fieldName: "Arrest Timestamp & Location", fieldNameUr: "گرفتاری کا وقت و جگہ", requirement: "Exact minute and locality", requirementUr: "منزل اور درست منٹ" },
      { fieldName: "Jama Talashi Receipt", fieldNameUr: "جامہ تلاشی کی تفصیل", requirement: "Money, watch, shoes, belt deposited in safe custody", requirementUr: "نقدی، گھڑی اور ذاتی سامان کا اندراج" },
      { fieldName: "Medical Examination Log", fieldNameUr: "طبی معائنہ کی اطلاع", requirement: "Injuries observed at time of lockup", requirementUr: "گرفتاری کے وقت جسمانی زخموں کا اندراج" }
    ],
    commonMistakes: [
      {
        mistake: "Failing to log suspect medical injuries at the time of lockup entry.",
        mistakeUr: "حوالات میں بند کرتے وقت ملزم کے جسم پر زخم کے نشانات کی رپٹ نہ لکھنا۔",
        legalImpact: "Suspect later accuses police of torture during custody under Art 14 Constitution.",
        legalImpactUr: "ملزم پولیس پر دورانِ حراست تشدد کا الزام عائد کر دیتا ہے۔",
        prevention: "Always conduct medical check and record pre-existing marks in Roznamcha.",
        preventionUr: "گرفتاری کے فوری بعد میڈیکل کروا کر روزنامچہ میں زخموں کی حقیقت درج کریں۔"
      }
    ],
    bestPractices: [
      {
        practice: "Send immediate copy of arrest Rapat to Magistrate under Sec 157 CrPC.",
        practiceUr: "دفعہ 157 کے تحت گرفتاری کی فوری اطلاع علاقہ مجسٹریٹ کو بھجوائیں۔",
        explanation: "Prevents habeas corpus petitions in High Court alleging illegal confinement.",
        explanationUr: "ہائیکورٹ میں غیر قانونی حبسِ بے جا کی پٹیشن کا تدارک ہوتا ہے۔"
      }
    ],
    relatedLaws: [
      { id: "crpc-sec-167", name: "CrPC Sec 167", sectionRef: "Section 167 CrPC", description: "Procedure when investigation cannot be completed in 24 hours", descriptionUr: "24 گھنٹے میں تفتیش مکمل نہ ہونے کا عدالتی طریقہ" },
      { id: "crpc-sec-54", name: "CrPC Sec 54", sectionRef: "Section 54 CrPC", description: "Arrest without warrant in cognizable cases", descriptionUr: "وارنٹ کے بغیر قابلِ دست اندازی گرفتاری" }
    ],
    relatedPoliceRules: [
      { ruleRef: "Police Rule 26.1", title: "Arrest and custody of prisoners", titleUr: "ملزمان کی گرفتاری و حوالات کے قوانین", summary: "Rules for safe custody, search, and feeding of arrested persons.", summaryUr: "حوالات میں ملزم کے قیام و طعام اور حفاظت کے اصول۔" }
    ],
    relatedCourtProcedures: [
      { title: "Physical Remand Application (Sec 167)", titleUr: "جسمانی ریمانڈ کی درخواست", detail: "IO presents Roznamcha arrest Rapat before Magistrate for remand.", detailUr: "مجسٹریٹ کے سامنے ریمانڈ کے لیے روزنامچہ کی کاپی پیش کی جاتی ہے۔" }
    ],
    relatedFaqs: [
      {
        question: "Within how many hours must an arrested suspect be produced in Court?",
        questionUr: "گرفتار ملزم کو کتنے گھنٹوں میں عدالت پیش کرنا لازمی ہے؟",
        answer: "Strictly within 24 hours of arrest (excluding travel time) under Art 10 Constitution & Sec 61 CrPC.",
        answerUr: "دستورِ پاکستان اور دفعہ 61 کے تحت ہر صورت 24 گھنٹے کے اندر مجسٹریٹ کے پیش کرنا لازمی ہے۔"
      }
    ],
    trustSystem: {
      officialSource: "Code of Criminal Procedure 1898 & Police Rules Chapter 26",
      applicableJurisdiction: "Whole of Pakistan",
      applicableJurisdictionUr: "پورا پاکستان",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-02-18",
      version: "2026.1"
    },
    keywords: ["fir entry", "arrest rapat", "jama talashi", "lockup entry", "crpc 167", "گرفتاری رپٹ", "جامہ تلاشی"]
  },
  {
    id: "property-malkhana-summons-warrants",
    title: "4. Property (Malkhana / Reg XIX) & Court Summons Management",
    titleUr: "4. مالخانہ (رجسٹر 19)، روبکار اور سمنائے و وارنٹ کی تعمیلی رپورٹ",
    titleRomanUr: "4. Malkhana (Reg 19) Aur Court Summons Record",
    category: "Custody & Property",
    purpose: "To detail station procedures for receiving seized property into Register XIX (Malkhana), issuing Road Certificates, and managing court summons/warrants execution.",
    purposeUr: "مالخانہ میں برآمد شدہ سامان کا تحفظ، رجسٹر 19 میں اندراج اور عدالتی سمن و وارنٹ کی تعمیل کا طریقہ۔",
    practicalImportance: "Protects evidence from tampering, theft, or substitution while preserving chain of custody for lab submission and court exhibits.",
    practicalImportanceUr: "مالِ مقدمہ کی تبدیلی یا چوری کو روکتا ہے اور عدالت میں ثبوت کی اصل حالت کو برقرار رکھتا ہے۔",
    whenUsed: "Upon seizing any crime weapon, vehicle, stolen property, or receiving court process warrants.",
    whenUsedUr: "جب بھی کوئی سلاح، گاڑی، مالِ مسروقہ یا عدالتی روبکار و سمن موصول ہوں۔",
    responsibleOfficer: "Moharrir Malkhana & Process Serving Police Staff.",
    responsibleOfficerUr: "محرر مالخانہ اور تعمیلی کانسٹیبل۔",
    stepByStepWorkflow: [
      {
        stepNumber: 1,
        title: "Receipt of Property & Fard Verification",
        titleUr: "مال کی موصولی اور فرد مقبوضگی سے موازنہ",
        detail: "Verify sealed parcel against Fard Maqboodgi, inspect wax monograms, and log entry in Register XIX.",
        detailUr: "سرخ لاکھ کی مہروں اور فرد مقبوضگی کے مطابق مال کا موازنہ کر کے رجسٹر 19 میں درج کریں۔"
      },
      {
        stepNumber: 2,
        title: "Assignment of Mud (Malkhana Serial Number)",
        titleUr: "مدد نمبر (مالخانہ سیریل) کی تخصیص",
        detail: "Mark property with unique Mud Number (e.g., Mud No. 45/2026) matching Register XIX column.",
        detailUr: "سامان پر مد نمبر (مثلاً مد نمبر 45/26) تحریر کر کے مالخانہ ریک میں رکھیں۔"
      },
      {
        stepNumber: 3,
        title: "Road Certificate Generation for Laboratory",
        titleUr: "فارنزک لیبارٹری کے لیے روڈ سرٹیفکیٹ (RC) کا اجرا",
        detail: "Generate Road Certificate (RC) when dispatching firearms/DNA parcels to PFSA or Chemical Examiner.",
        detailUr: "پارسل لیبارٹری بھیجتے وقت روڈ سرٹیفکیٹ بنا کر کانسٹیبل کے حوالے کریں۔"
      }
    ],
    requiredInformation: [
      { fieldName: "Mud Number", fieldNameUr: "مد نمبر", requirement: "Unique annual property index", requirementUr: "مالخانہ کا سالانہ سیریل نمبر" },
      { fieldName: "Description & Case FIR", fieldNameUr: "مال کی تفصیل و مقدمہ نمبر", requirement: "Complete specification of seized item", requirementUr: "برآمد شدہ چیز کی مکمل ساخت" },
      { fieldName: "Road Certificate Transit Number", fieldNameUr: "روڈ سرٹیفکیٹ نمبر", requirement: "Log of carrying police officer name & rank", requirementUr: "لیب لے جانے والے اہلکار کی رپٹ" }
    ],
    commonMistakes: [
      {
        mistake: "Storing weapons or narcotics in Malkhana without proper brass seal verification.",
        mistakeUr: "مالخانہ میں اسلحہ یا منشیات کو بغیر مہر رجسٹر 19 میں داخل کر لینا۔",
        legalImpact: "Defense claims evidence tampering occurred inside police station.",
        legalImpactUr: "ملزم کا وکیل تھانے کے اندر مال میں ردوبدل کا قانونی اعتراض اٹھاتا ہے۔",
        prevention: "Moharrir must refuse unsealed property from IO.",
        preventionUr: "محرر مالخانہ غیر سیل شدہ مال وصول کرنے سے انکار کر دے۔"
      }
    ],
    bestPractices: [
      {
        practice: "Conduct monthly physical audit of Malkhana with SHO & Legal Sub-Inspector.",
        practiceUr: "ایس ایچ او کے ساتھ ہر ماہ مالخانہ کے سامان کی فزیکل پڑتال کریں۔",
        explanation: "Ensures no confiscated item or vehicle is misplaced or illegally used.",
        explanationUr: "سرکاری مال کے غائب یا غلط استعمال کو مکمل روکتا ہے۔"
      }
    ],
    relatedLaws: [
      { id: "crpc-sec-516a", name: "CrPC Sec 516-A", sectionRef: "Section 516-A CrPC", description: "Order for custody and disposal of property pending trial (Superdari)", descriptionUr: "دورانِ سماعت مالِ مقدمہ کی سپرداری کا عدالتی حکم" }
    ],
    relatedPoliceRules: [
      { ruleRef: "Police Rule 22.70", title: "Malkhana Management and Register XIX", titleUr: "مالخانہ کا انتظام و رجسٹر 19", summary: "Mandates strict protocols for handling property and firearms.", summaryUr: "مالخانہ کی سیکیورٹی اور گلیٹر کا اندراج۔" }
    ],
    relatedCourtProcedures: [
      { title: "Superdari Application Procedure", titleUr: "سپرداری کا طریقہ کار", detail: "How owner applies to Court to get seized vehicle/item released on bail bond.", detailUr: "مالک کی طرف سے گاڑی یا مال کو عدالتی مچلکوں پر واپس لینے کی درخواست۔" }
    ],
    relatedFaqs: [
      {
        question: "How is a seized vehicle released from Malkhana?",
        questionUr: "تھانے سے برآمد شدہ گاڑی سپرداری پر کیسے واپس ملتی ہے؟",
        answer: "Owner submits Superdari order issued by Magistrate along with original documents and surety bond to SHO.",
        answerUr: "مالک مجسٹریٹ کا باضابطہ آرڈر اور ضمانت نامہ ایس ایچ او کو پیش کر کے گاڑی وصول کرتا ہے۔"
      }
    ],
    trustSystem: {
      officialSource: "Police Rules 1934 & High Court Rules Chapter 22",
      applicableJurisdiction: "All Courts and Police Stations in Pakistan",
      applicableJurisdictionUr: "پاکستان کی تمام عدالتیں اور تھانے",
      lastVerified: "2026-03-01",
      lastUpdated: "2026-02-20",
      version: "2026.1"
    },
    keywords: ["malkhana", "register 19", "superdari", "road certificate", "mud number", "مالخانہ", "سپرداری", "رجسٹر 19"]
  }
];
