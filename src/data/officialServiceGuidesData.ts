export interface OfficialServiceGuide {
  id: string;
  titleEn: string;
  titleUr: string;
  titleRoman: string;
  category: string;
  departmentEn: string;
  departmentUr: string;
  shortSummaryEn: string;
  shortSummaryUr: string;
  eligibilityEn: string[];
  eligibilityUr: string[];
  requiredDocumentsEn: string[];
  requiredDocumentsUr: string[];
  stepByStepProcessEn: { stepNumber: number; title: string; detail: string }[];
  stepByStepProcessUr: { stepNumber: number; title: string; detail: string }[];
  officialFeesEn: { category: string; amountPKR: string; deliveryTime: string }[];
  officialFeesUr: { category: string; amountPKR: string; deliveryTime: string }[];
  processingTimeEn: string;
  processingTimeUr: string;
  commonMistakesEn: string[];
  commonMistakesUr: string[];
  practicalTipsEn: string[];
  practicalTipsUr: string[];
  relatedLaws: string[];
  relatedFaqs: { questionEn: string; questionUr: string; answerEn: string; answerUr: string }[];
  aiQuestions: string[];
  trustMetadata: {
    officialSource: string;
    lastVerifiedDate: string;
    lastUpdatedDate: string;
    versionNumber: string;
    scope: string;
  };
}

export const officialServiceGuides: OfficialServiceGuide[] = [
  {
    id: "service-guide-cnic-nadra",
    titleEn: "NADRA Smart CNIC & FRC Application Guide",
    titleUr: "نادرا سمارٹ شناختی کارڈ اور فیملی سرٹیفکیٹ کا طریقہ کار",
    titleRoman: "NADRA Smart CNIC aur FRC Ka Tarika Kar",
    category: "Identity & Civil Records",
    departmentEn: "National Database & Registration Authority (NADRA)",
    departmentUr: "نیشنل ڈیٹا بیس اینڈ رجسٹریشن اتھارٹی (نادرا)",
    shortSummaryEn: "Complete step-by-step procedure for applying, renewing, or modifying Smart CNIC, NICOP, and Family Registration Certificate (FRC) through physical centers or Pak Identity online app.",
    shortSummaryUr: "سمارٹ شناختی کارڈ، نائیکاپ اور فیملی رجسٹریشن سرٹیفکیٹ (FRC) کی آن لائن یا دفتر کے ذریعے تیاری اور تجدید کا مکمل گائیڈ۔",
    eligibilityEn: [
      "Pakistani citizens who reached 18 years of age (First Time CNIC)",
      "Citizens holding expired or damaged CNIC requiring renewal",
      "Married or head of household seeking Family Registration Certificate (FRC)"
    ],
    eligibilityUr: [
      "18 سال کی عمر کو پہنچنے والے تمام پاکستانی شہری (پہلی بار)",
      "میعاد ختم یا خراب شناختی کارڈ ہولڈرز (تجدید)",
      "شاد شدہ یا سربراہِ خاندان برائے فیملی رجسٹریشن سرٹیفکیٹ (FRC)"
    ],
    requiredDocumentsEn: [
      "For First CNIC: Original Birth Certificate / Matric Certificate / B-Form and Blood Relative CNIC for attestation",
      "For CNIC Renewal: Original Old Expired CNIC",
      "For Marital Status Modification: Original Marriage Certificate (Nikkah Nama) and Spouse CNIC copy",
      "For FRC: CNIC numbers of all family members (Parents, Siblings, Spouse, Children)"
    ],
    requiredDocumentsUr: [
      "پہلی بار: ب فارم یا نادرا برتھ سرٹیفکیٹ + خون کے رشتے دار کا شناختی کارڈ برائے تصدیق",
      "تجدید کے لیے: پرانا اصل میعاد ختم شناختی کارڈ",
      "ازدواجی حیثیت میں تبدیلی: نکاح نامہ اور اہلیہ/شوہر کا شناختی کارڈ",
      "ایف آر سی کے لیے: تمام خاندانی اعضا کے شناختی کارڈ نمبر"
    ],
    stepByStepProcessEn: [
      {
        stepNumber: 1,
        title: "Token Generation & Biometrics",
        detail: "Visit NRC center to obtain token or log into Nadra Pak Identity Mobile App. Provide biometrics (fingerprints & facial picture)."
      },
      {
        stepNumber: 2,
        title: "Data Verification & Printing",
        detail: "Verify spelling of name, father's name, permanent address, and present address on the printer proof sheet carefully."
      },
      {
        stepNumber: 3,
        title: "Fee Payment & Attestation",
        detail: "Pay official fee counter or debit card. Get application form attested by Grade 16+ officer if first-time applicant."
      },
      {
        stepNumber: 4,
        title: "Home Delivery or Center Pickup",
        detail: "Track application status via SMS to 8300 or 1717 and receive Smart CNIC via TCS doorstep delivery or center counter."
      }
    ],
    stepByStepProcessUr: [
      {
        stepNumber: 1,
        title: "ٹوکن کا حصول اور بائیو میٹرک",
        detail: "نادرا دفتر میں ٹوکن حاصل کریں یا پاک آئی ڈینٹٹی ایپ پر پروپائل بنائیں اور کیمرے سے بائیو میٹرک جمع کروائیں۔"
      },
      {
        stepNumber: 2,
        title: "ڈیٹا کی تصدیق اور پروف ریڈنگ",
        detail: "کاؤنٹر پر ملنے والے پرنٹڈ فارم پر اپنے نام کے ہجے، والد کے نام، مستقل و موجودہ پتہ کا غور سے معائنہ کریں۔"
      },
      {
        stepNumber: 3,
        title: "فیس کی ادائیگی اور تصدیق",
        detail: "مقررہ فیس ادا کریں اور اگر پہلی بار درخواست ہے تو سولہویں گریڈ کے سرکاری افسر سے بائیو میٹرک کاغذی تصدیق کروائیں۔"
      },
      {
        stepNumber: 4,
        title: "ڈیلیوری یا وصولی",
        detail: "8300 یا 1717 پر ایس ایم ایس کے ذریعے سٹیٹس چیک کریں اور کارڈ بذریعہ ٹی سی ایس گھر یا مرکز سے وصول کریں۔"
      }
    ],
    officialFeesEn: [
      { category: "Smart CNIC (Normal - 15 Business Days)", amountPKR: "750 PKR", deliveryTime: "15 Days" },
      { category: "Smart CNIC (Urgent - 7 Business Days)", amountPKR: "1,500 PKR", deliveryTime: "7 Days" },
      { category: "Smart CNIC (Executive - 3 Business Days)", amountPKR: "2,500 PKR", deliveryTime: "3 Days" },
      { category: "Family Registration Certificate (FRC)", amountPKR: "1,000 PKR", deliveryTime: "Instant / 24 Hours" }
    ],
    officialFeesUr: [
      { category: "سمارٹ شناختی کارڈ (نارمل)", amountPKR: "750 روپے", deliveryTime: "15 دن" },
      { category: "سمارٹ شناختی کارڈ (ارجنٹ)", amountPKR: "1,500 روپے", deliveryTime: "7 دن" },
      { category: "سمارٹ شناختی کارڈ (ایگزیکٹو)", amountPKR: "2,500 روپے", deliveryTime: "3 دن" },
      { category: "فیملی رجسٹریشن سرٹیفکیٹ (FRC)", amountPKR: "1,000 روپے", deliveryTime: "فوری / 24 گھنٹے" }
    ],
    processingTimeEn: "Executive: 3 Days | Urgent: 7 Days | Normal: 15 Working Days",
    processingTimeUr: "ایگزیکٹو: 3 ایام | ارجنٹ: 7 ایام | نارمل: 15 ایام",
    commonMistakesEn: [
      "Not checking Urdu spellings of family names on the final printed proof sheet before submission",
      "Using blurred non-ICAO standard mobile pictures when applying via Pak Identity mobile app",
      "Failing to update marital status after marriage causing rejection in spouse FRC generation"
    ],
    commonMistakesUr: [
      "فائنل فارم جمع کروانے سے پہلے اردو نام کے ہجے درست نہ چیک کرنا",
      "موبائل ایپ سے غیر معفی دھندلی تصاویر اپلوڈ کرنا",
      "شادی کے بعد نادرا ریکارڈ میں ازدوای حالت تبدیل نہ کروانا جس سے ایف آر سی رک جاتی ہے"
    ],
    practicalTipsEn: [
      "Book an online appointment on NADRA mobile portal to skip queuing at Mega Centers",
      "Download Pak Identity app to capture fingerprints using smartphone camera directly"
    ],
    practicalTipsUr: [
      "نادرا میگا سینٹرز میں رش سے بچنے کے لیے نادرا پورٹل سے پیشگی آن لائن اپائنٹمنٹ لیں",
      "پاک آئی ڈینٹٹی ایپ کا استعمال کریں تا کہ کیمرے سے بائیو میٹرک فنگر پرنٹ گھر بیٹھے جمع ہوں"
    ],
    relatedLaws: [
      "National Database and Registration Authority Ordinance, 2000",
      "NADRA Registration Rules, 2019"
    ],
    relatedFaqs: [
      {
        questionEn: "What is the difference between CNIC and Smart CNIC?",
        questionUr: "سادہ شناختی کارڈ اور سمارٹ شناختی کارڈ میں کیا فرق ہے؟",
        answerEn: "Smart CNIC contains an encrypted microchip storing biometric data, multi-layered security features, and is mandatory for international biometric services.",
        answerUr: "سمارٹ شناختی کارڈ میں انکرپٹڈ مائیکرو چپ ہوتی ہے جس میں بائیو میٹرک ڈیٹا اور عالمی سطح کے سیکیورٹی فیچرز موجود ہوتے ہیں۔"
      }
    ],
    aiQuestions: [
      "How to renew CNIC online using Pak Identity app?",
      "What is the procedure for updating address on NADRA CNIC?"
    ],
    trustMetadata: {
      officialSource: "NADRA Official Citizen Services Directive",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v2026.1",
      scope: "Federal / Global"
    }
  },

  {
    id: "service-guide-passport-dgip",
    titleEn: "Pakistan Machine Readable Passport & e-Passport Renewal Guide",
    titleUr: "پاکستان مشین ریڈ ایبل اور ای پاسپورٹ بنوانے اور تجدید کا گائیڈ",
    titleRoman: "Pakistan Passport Application & Renewal Guide",
    category: "Identity & Civil Records",
    departmentEn: "Directorate General of Immigration & Passports (DGIP), Ministry of Interior",
    departmentUr: "ڈائریکٹوریٹ جنرل آف امیگریشن اینڈ پاسپورٹس، وزارتِ داخلہ",
    shortSummaryEn: "Official government procedure for applying for first-time or renewal of 5-Year and 10-Year Machine Readable Passport (MRP) or e-Passport through DGIP online portal or regional passport offices.",
    shortSummaryUr: "پانچ اور دس سالہ مشین ریڈ ایبل پاسپورٹ یا ای پاسپورٹ کی نئی تیاری یا آن لائن تجدید کا مکمل قانونی طریقہ کار۔",
    eligibilityEn: [
      "All Pakistani citizens holding valid NADRA CNIC or NICOP",
      "Minors under 18 holding valid NADRA B-Form and parents' CNIC",
      "Overseas Pakistanis holding valid NICOP"
    ],
    eligibilityUr: [
      "تمام پاکستانی شہری جن کے پاس نادرا کا اصل شناختی کارڈ یا نائیکاپ موجود ہو",
      "18 سال سے کم عمر بچّے جن کے پاس نادرا ب فارم اور والدین کے شناختی کارڈ ہوں",
      "بیرونِ ملک مقیم پاکستانی جن کے پاس نائیکاپ موجود ہو"
    ],
    stepByStepProcessEn: [
      {
        stepNumber: 1,
        title: "Fee Payment via e-Pay",
        detail: "Pay passport fee online via Passport Fee Asaan app or e-Pay gateway to generate official PSID."
      },
      {
        stepNumber: 2,
        title: "Token & Biometric Data Capture",
        detail: "Visit regional Passport Office or Executive Center with fee receipt. Obtain token, capture photo, biometrics, and interview."
      },
      {
        stepNumber: 3,
        title: "Data Verification & Screening",
        detail: "Verify data against NADRA national database and complete security clearance if first-time passport holder."
      },
      {
        stepNumber: 4,
        title: "Passport Printing & Delivery",
        detail: "Passport is printed at DGIP Headquarters Islamabad and dispatched via courier or pickup counter."
      }
    ],
    stepByStepProcessUr: [
      {
        stepNumber: 1,
        title: "ای پے کے ذریعے فیس کی ادائیگی",
        detail: "پاسپورٹ فیس آسان ایپ یا آن لائن پورٹل سے فیس ادا کر کے پی ایس آئی ڈی جنیریٹ کریں۔"
      },
      {
        stepNumber: 2,
        title: "ٹوکن، تصویر اور بائیو میٹرک",
        detail: "اصل شناختی کارڈ اور فیس رسیپٹ کے ساتھ پاسپورٹ آفس تشریف لائیں، ٹوکن حاصل کریں اور بائیو میٹرک کروائیں۔"
      },
      {
        stepNumber: 3,
        title: "ڈیٹا وریفیکیشن اور سیکیورٹی کلیئرنس",
        detail: "نادرا ڈیٹا بیس سے آن لائن تصدیق کی جاتی ہے اور نئے پاسپورٹ کے لیے سیکیورٹی ریکارڈ چیک کیا جاتا ہے۔"
      },
      {
        stepNumber: 4,
        title: "پرنٹنگ اور ڈیلیوری",
        detail: "اسلام آباد ہیڈ کوارٹر سے پرنٹنگ کے بعد پاسپورٹ بذریعہ کورئیر گھر یا ڈیسک پر بھیجا جاتا ہے۔"
      }
    ],
    requiredDocumentsEn: [
      "Original CNIC / NICOP with 2 photocopies",
      "Bank Fee Chalan / e-Pay Digital Payment Receipt",
      "Original Old Expired Passport (in case of renewal)",
      "NOC from Department (for Government employees)"
    ],
    requiredDocumentsUr: [
      "اصل شناختی کارڈ / نائیکاپ مع 2 عدد فوٹو کاپیاں",
      "بینک چالان یا ای پے کی ڈیجیٹل رسیپٹ",
      "پرانا اصل پاسپورٹ (تجدید کی صورت میں)",
      "سرکاری ملازمین کے لیے محکمے کا جاری کردہ این او سی (NOC)"
    ],
    officialFeesEn: [
      { category: "5-Year Ordinary MRP (36 Pages - Normal)", amountPKR: "4,500 PKR", deliveryTime: "15 Business Days" },
      { category: "5-Year Ordinary MRP (36 Pages - Urgent)", amountPKR: "7,500 PKR", deliveryTime: "7 Business Days" },
      { category: "5-Year Ordinary MRP (36 Pages - Fast Track)", amountPKR: "12,500 PKR", deliveryTime: "2 Business Days" },
      { category: "10-Year Ordinary MRP (36 Pages - Normal)", amountPKR: "6,700 PKR", deliveryTime: "15 Business Days" },
      { category: "10-Year e-Passport (36 Pages - Urgent)", amountPKR: "13,500 PKR", deliveryTime: "7 Business Days" }
    ],
    officialFeesUr: [
      { category: "5 سالہ عام پاسپورٹ (نارمل)", amountPKR: "4,500 روپے", deliveryTime: "15 ایام" },
      { category: "5 سالہ عام پاسپورٹ (ارجنٹ)", amountPKR: "7,500 روپے", deliveryTime: "7 ایام" },
      { category: "5 سالہ فاسٹ ٹریک پاسپورٹ", amountPKR: "12,500 روپے", deliveryTime: "2 ایام" },
      { category: "10 سالہ عام پاسپورٹ (نارمل)", amountPKR: "6,700 روپے", deliveryTime: "15 ایام" },
      { category: "10 سالہ ای-پاسپورٹ (ارجنٹ)", amountPKR: "13,500 روپے", deliveryTime: "7 ایام" }
    ],
    processingTimeEn: "Fast Track: 2 Days | Urgent: 7 Days | Normal: 15 Working Days",
    processingTimeUr: "فاسٹ ٹریک: 2 دن | ارجنٹ: 7 دن | نارمل: 15 ایام",
    commonMistakesEn: [
      "Applying online for a first-time passport (Online portal is ONLY for renewal)",
      "Government employees attempting to conceal employment status without NOC",
      "Paying fee through unauthorized agents instead of official e-Pay gateway"
    ],
    commonMistakesUr: [
      "پہلی بار نیا پاسپورٹ آن لائن اپلائی کرنا (آن لائن پورٹل صرف تجدید کے لیے ہے)",
      "سرکاری ملازمین کی جانب سے این او سی کے بغیر پاسپورٹ بنوانے کی کوشش",
      "سرکاری پورٹل کے بجائے ایجنٹوں کو رقم دینا"
    ],
    practicalTipsEn: [
      "Renew passport online at onlinemrp.dgip.gov.pk if your existing passport has less than 6 months validity",
      "Use Fast Track centers in major cities (Lahore, Karachi, Islamabad) for 48-hour delivery"
    ],
    practicalTipsUr: [
      "اگر پاسپورٹ کی میعاد 6 ماہ سے کم رہ گئی ہو تو گھر بیٹھے آن لائن تجدید کروائیں",
      "48 گھنٹے میں پاسپورٹ کے لیے فاسٹ ٹریک کاؤنٹرز سے رجوع کریں"
    ],
    relatedLaws: [
      "Passport Act, 1974",
      "Passport Rules, 1974"
    ],
    relatedFaqs: [
      {
        questionEn: "Can I renew an expired passport online from home?",
        questionUr: "کیا میعاد ختم پاسپورٹ گھر بیٹھے آن لائن ری نیو کیا جا سکتا ہے؟",
        answerEn: "Yes, renewal of existing passports can be processed completely online at onlinemrp.dgip.gov.pk.",
        answerUr: "جی ہاں، پاسپورٹ کی تجدید ڈائریکٹوریٹ کی آن لائن ویب سائٹ سے مکمل کی جا سکتی ہے۔"
      }
    ],
    aiQuestions: [
      "What is the difference between Machine Readable Passport and e-Passport?",
      "How to renew passport online via DGIP portal?"
    ],
    trustMetadata: {
      officialSource: "DGIP Official Federal Regulations",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v2026.2",
      scope: "Federal / Global"
    }
  },

  {
    id: "service-guide-police-character",
    titleEn: "Police Character Certificate & Clearance Guide",
    titleUr: "پولیس کریکٹر سرٹیفکیٹ اور تصدیق کا طریقہ کار",
    titleRoman: "Police Character Certificate & Clearance Guide",
    category: "Police & Public Safety",
    departmentEn: "Provincial Police Departments & Police Khidmat Markaz",
    departmentUr: "صوبائی پولیس شعبہ جات و پولیس خدمت مرکز",
    shortSummaryEn: "Complete guide for obtaining an official Police Clearance Certificate required for foreign visas, employment, immigration, or university admissions through Police Khidmat Markaz.",
    shortSummaryUr: "بیرونِ ملک ویزہ، نوکری، امیگریشن اور تعلیم کے لیے نادرا اور پولیس خدمت مرکز سے کریکٹر سرٹیفکیٹ کا حصول۔",
    eligibilityEn: [
      "Pakistani citizens residing in Pakistan or overseas requiring criminal record clearance",
      "Foreign nationals who previously resided in Pakistan for employment or education"
    ],
    eligibilityUr: [
      "پاکستان یا بیرون ملک مقیم تمام وہ پاکستانی جنہیں کوئی بھی ناپسندیدہ ریکارڈ نہ ہونے کا سرٹیفکیٹ درکار ہو",
      "غیر ملکی شہری جو سیکیورٹی کے سلسلے میں پاکستان میں رہے ہوں"
    ],
    requiredDocumentsEn: [
      "Original CNIC / NICOP and 2 photocopies",
      "Original valid Passport and copy (mandatory for visa clearance)",
      "Authority Letter & Embassy / Employer requirement letter (if applicable)",
      "Two recent passport size photographs with white background"
    ],
    requiredDocumentsUr: [
      "اصل شناختی کارڈ اور 2 عدد کاپیاں",
      "اصل پاسپورٹ اور کاپی (ویزا مقصد کے لیے لازمی)",
      "دو عدد پاسپورٹ سائز تازہ تصاویر",
      "متعلقہ ایمبیسی یا کمپنی کا لیٹر"
    ],
    stepByStepProcessEn: [
      {
        stepNumber: 1,
        title: "Khidmat Center Token / Online Filing",
        detail: "Visit nearest Police Khidmat Markaz or apply via Police Khidmat Mobile App to generate processing token."
      },
      {
        stepNumber: 2,
        title: "Biometric Capture & Document Scanning",
        detail: "Provide live fingerprints, photograph, and submit original document copies at the service desk."
      },
      {
        stepNumber: 3,
        title: "Police Station Verification & CRO Checking",
        detail: "Data is cross-verified against Criminal Record Office (CRO) and local police station records."
      },
      {
        stepNumber: 4,
        title: "Certificate Issuance & Attestation",
        detail: "Receive official QR-coded Police Character Certificate via courier or download digitally."
      }
    ],
    stepByStepProcessUr: [
      {
        stepNumber: 1,
        title: "خدمت مرکز ٹوکن يا آن لائن اپلائی",
        detail: "قریبی پولیس خدمت مرکز تشریف لائیں یا پولیس ایپ سے آن لائن اندراج کر کے ٹوکن لیں۔"
      },
      {
        stepNumber: 2,
        title: "بائیو میٹرک اور سکیننگ",
        detail: "کاؤنٹر پر فنگر پرنٹ دیں، تصویر بنوائیں اور کاغذات سکین کروائیں۔"
      },
      {
        stepNumber: 3,
        title: "تھانہ رپورٹ اور سی آر او وریفیکیشن",
        detail: "کرمنل ریکارڈ آفس (CRO) اور متعلقہ تھانے کے ریکارڈ سے عدم جرم کی تصدیق کی جاتی ہے۔"
      },
      {
        stepNumber: 4,
        title: "سرٹیفکیٹ کا اجراء",
        detail: "تصدیق مکمل ہونے پر کیو آر کوڈ یافتہ ہارڈ کاپی ٹی سی ایس کورئیر کے ذریعے بھیجی جاتی ہے۔"
      }
    ],
    officialFeesEn: [
      { category: "Police Character Certificate Fee", amountPKR: "500 PKR", deliveryTime: "3 to 5 Business Days" },
      { category: "Courier Delivery Fee", amountPKR: "250 PKR", deliveryTime: "Doorstep" }
    ],
    officialFeesUr: [
      { category: "پولیس کریکٹر سرٹیفکیٹ فیس", amountPKR: "500 روپے", deliveryTime: "3 تا 5 ایام" },
      { category: "کورئیر ہوم ڈیلیوری", amountPKR: "250 روپے", deliveryTime: "گھر پر" }
    ],
    processingTimeEn: "3 to 5 Business Days (Standard Verification)",
    processingTimeUr: "3 تا 5 کاری ایام",
    commonMistakesEn: [
      "Providing address inconsistent with CNIC permanent or temporary record",
      "Applying with expired passport or expired CNIC",
      "Failing to mention previous court acquittals if an FIR was registered in past"
    ],
    commonMistakesUr: [
      "شناختی کارڈ پر درج پتہ اور موجودہ رہائش گاہ میں فرق ہونا",
      "میعاد ختم پاسپورٹ یا شناختی کارڈ پر اپلائی کرنا",
      "اگر ماضی میں کوئی کیس رہا ہو اور برائت ہوئی ہو تو اس کا عدالتی فیصلہ منسلک نہ کرنا"
    ],
    practicalTipsEn: [
      "Overseas Pakistanis can apply through designated Pakistan Embassy or authorize a relative via attested Power of Attorney",
      "Verify the QR code on the certificate using your smartphone camera to ensure authenticity for foreign embassies"
    ],
    practicalTipsUr: [
      "بیرون ملک مقیم افراد پاکستانی ایمبیسی یا پاکستان میں مختار نامہ کے ذریعے اپلائی کر سکتے ہیں",
      "ایمبیسی میں جمع کروانے سے پہلے کیو آر کوڈ سکین کر کے تصدیق کر لیں"
    ],
    relatedLaws: [
      "Police Order, 2002",
      "Code of Criminal Procedure (CrPC), 1898"
    ],
    relatedFaqs: [
      {
        questionEn: "What if a person had a past FIR but was acquitted by the court?",
        questionUr: "اگر کسی شخص پر ماضی میں ایف آئی آر درج ہوئی ہو مگر وہ عدالت سے بدمعزز بری ہو چکا ہو؟",
        answerEn: "Attach certified copy of the Court Discharge / Acquittal Order (Robkar) to clear the record.",
        answerUr: "عدالت سے بریت کا تصدیق شدہ حکم نامہ (روبکار) منسلک کرنے سے پولیس ریکارڈ اپ ڈیٹ کر کے سرٹیفکیٹ جاری کر دیا جاتا ہے۔"
      }
    ],
    aiQuestions: [
      "How to apply for Police Character Certificate online?",
      "Can Overseas Pakistanis get Police Character Certificate without visiting Pakistan?"
    ],
    trustMetadata: {
      officialSource: "Provincial Police Service Directive",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v2026.1",
      scope: "All Pakistan"
    }
  },

  {
    id: "service-guide-driving-license",
    titleEn: "Driving License Test & Online Renewal Guide (DLIMS)",
    titleUr: "ڈرائیونگ لائسنس ٹیسٹ اور آن لائن تجدید کا مکمل گائیڈ",
    titleRoman: "Driving License Test & Online Renewal Guide DLIMS",
    category: "Traffic & Transportation",
    departmentEn: "Traffic Police & DLIMS Portal",
    departmentUr: "ٹریفک پولیس و ڈی ایل آئی ایم ایس پورٹل",
    shortSummaryEn: "Step-by-step procedure for obtaining Learner Permit, passing computerized E-Test, driving track trial, and renewing driving license online.",
    shortSummaryUr: "لائنر پرمٹ، کمپیوٹرائزڈ تھیوری ٹیسٹ، ڈرائیونگ روڈ ٹیسٹ پاس کرنے اور لائسنس کی آن لائن تجدید کا مکمل طریقہ۔",
    eligibilityEn: [
      "Minimum 18 years for Motorcar / Motorcycle license",
      "Minimum 21 years for LTV / HTV commercial license",
      "Valid CNIC and physical medical fitness clearance"
    ],
    eligibilityUr: [
      "موٹر سائیکل اور گاڑی کے لیے کم از کم عمر 18 سال",
      "ایل ٹی وی اور ایچ ٹی وی لائسنس کے لیے کم از کم عمر 21 سال",
      "اصل نادرا شناختی کارڈ اور میڈیکل فٹنس"
    ],
    requiredDocumentsEn: [
      "Original CNIC and 2 photocopies",
      "Medical Fitness Certificate signed by MBBS Doctor (for age 50+ or commercial HTV)",
      "Learner Driving Permit (minimum 42 days old for fresh driving trial)",
      "DLIMS Fee Payment Slip"
    ],
    requiredDocumentsUr: [
      "اصل شناختی کارڈ مع 2 عدد کاپیاں",
      "ایم بی بی ایس ڈاکٹر سے تصدیق شدہ میڈیکل فٹنس فارم",
      "لرنر پرمٹ (روڈ ٹیسٹ کے لیے کم از کم 42 دن پرانا)",
      "آن لائن فیس چالان"
    ],
    stepByStepProcessEn: [
      {
        stepNumber: 1,
        title: "Learner Permit Generation",
        detail: "Generate Learner Permit online via DLIMS web portal or visit Traffic Police center (valid for 6 months)."
      },
      {
        stepNumber: 2,
        title: "42-Day Mandatory Wait Period",
        detail: "Practice driving during 42-day window as required by Traffic Police rules."
      },
      {
        stepNumber: 3,
        title: "Computerized Sign Test (E-Test)",
        detail: "Appear at testing center for touch-screen computer traffic sign test (Must score 80%+ to pass)."
      },
      {
        stepNumber: 4,
        title: "Driving Track Trial & License Print",
        detail: "Pass physical vehicle track test (reverse L-shape & parallel parking). License is printed and delivered via courier."
      }
    ],
    stepByStepProcessUr: [
      {
        stepNumber: 1,
        title: "لرنر پرمٹ کا حصول",
        detail: "ڈی ایل آئی ایم ایس ویب سائٹ سے 6 ماہ کی میعاد کا آن لائن لرنر پرمٹ بنائیں۔"
      },
      {
        stepNumber: 2,
        title: "42 ایام کی لازمی مشق",
        detail: "قانون کے مطابق ٹیسٹ دینے سے قبل 42 ایام تک ڈرائیونگ کی مشق کریں۔"
      },
      {
        stepNumber: 3,
        title: "کمپیوٹرائزڈ اشاروں کا ٹیسٹ",
        detail: "ٹریفک پولیس سینٹر پر ٹچ سکرین کمپیوٹر پر اشاروں کا ٹیسٹ پاس کریں (کم از کم 80 فیصد نمبر لازمی)۔"
      },
      {
        stepNumber: 4,
        title: "ڈرائیونگ روڈ ٹریل اور لائسنس کا اجراء",
        detail: "گاڑی کو ایل شیپ ٹریک پر ریورس اور ڈرائیو کر کے پاس کریں۔ لائسنس بذریعہ ڈاگ ڈیلیور ہو جائے گا۔"
      }
    ],
    officialFeesEn: [
      { category: "Learner Permit Fee (6 Months)", amountPKR: "500 PKR", deliveryTime: "Instant Online" },
      { category: "Regular Regular Motorcycle License (5 Years)", amountPKR: "950 PKR", deliveryTime: "Courier 7 Days" },
      { category: "Car / Jeep License (5 Years)", amountPKR: "1,800 PKR", deliveryTime: "Courier 7 Days" },
      { category: "International Driving Permit", amountPKR: "2,500 PKR", deliveryTime: "3 Days" }
    ],
    officialFeesUr: [
      { category: "لرنر پرمٹ فیس (6 ماہ)", amountPKR: "500 روپے", deliveryTime: "فوری آن لائن" },
      { category: "موٹر سائیکل لائسنس (5 سالہ)", amountPKR: "950 روپے", deliveryTime: "7 دن" },
      { category: "کار / جیپ لائسنس (5 سالہ)", amountPKR: "1,800 روپے", deliveryTime: "7 دن" },
      { category: "انٹرنیشنل ڈرائیونگ پرمٹ", amountPKR: "2,500 روپے", deliveryTime: "3 دن" }
    ],
    processingTimeEn: "Learner: Instant | Regular Test: 42 Days post permit | Renewal: Online 24 Hours",
    processingTimeUr: "لرنر: فوری | ڈرائیونگ لائسنس: 42 دن بعد | تجدید: 24 گھنٹے",
    commonMistakesEn: [
      "Attempting driving test before completing 42 days from learner permit date",
      "Failing sign test due to unfamiliarity with mandatory red circle signs vs warning triangle signs",
      "Touching traffic cones during reverse track trial"
    ],
    commonMistakesUr: [
      "لرنر پرمٹ کی تاریخ کے 42 دن پورے ہونے سے پہلے ٹیسٹ دینے کی کوشش",
      "اشاروں کے ٹیسٹ کی تیاری نہ ہونا",
      "ٹریک پر گاڑی ریورس کرتے وقت سائیڈ کونز کو چھونا"
    ],
    practicalTipsEn: [
      "Renew expired driving license completely online on dlims.punjab.gov.pk without re-taking test",
      "Practice computerized traffic sign quiz on PakGuide AI practice portal before attending test"
    ],
    practicalTipsUr: [
      "ڈی ایل آئی ایم ایس پورٹل سے گھر بیٹھے آن لائن تجدید کروائیں",
      "ٹیسٹ میں جانے سے پہلے ٹریفک اشاروں کے سوالات کا مطالعہ لازمی کریں"
    ],
    relatedLaws: [
      "Provincial Motor Vehicles Ordinance, 1965",
      "Motor Vehicles Rules, 1969"
    ],
    relatedFaqs: [
      {
        questionEn: "Can I renew an expired driving license online without visiting the center?",
        questionUr: "کیا بغیر سینٹر جائے آن لائن ڈرائیونگ لائسنس ری نیو کیا جا سکتا ہے؟",
        answerEn: "Yes, DLIMS online portal allows digital renewal and downloads electronic e-License instantly.",
        answerUr: "جی ہاں، ڈی ایل آئی ایم ایس آن لائن پورٹل سے ای-لائسنس فوری ڈاؤن لوڈ کیا جا سکتا ہے۔"
      }
    ],
    aiQuestions: [
      "How to renew driving license online via DLIMS portal?",
      "What is the passing criteria for traffic sign test?"
    ],
    trustMetadata: {
      officialSource: "Traffic Police DLIMS Official Directives",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v2026.1",
      scope: "Provincial & ICT"
    }
  }
];
