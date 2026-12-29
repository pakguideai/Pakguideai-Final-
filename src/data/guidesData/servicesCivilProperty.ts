import { Article } from "../guides";

export const servicesCivilProperty: Article[] = [
  {
    id: "services-birth-cert",
    category: "Identity & Family",
    categoryUr: "شناخت و خاندانی دستاویزات",
    parentSection: "services",
    title: "Computerized Birth Certificate Registration",
    titleUr: "کمپیوٹرائزڈ پیدائشی سرٹیفکیٹ کا اندراج و حصول",
    shortDesc: "Official Union Council procedure for timely and delayed birth registration, hospital slips, and issuing computerized NADRA birth certificates.",
    iconName: "FileText",

    purpose: "To provide step-by-step instructions for registering births at Union Councils and obtaining official computerized certificates.",
    purposeUr: "یونین کونسل کے ذریعے نوزائیدہ بچوں اور تاخیر سے پیدائش کا اندراج اور کمپیوٹرائزڈ سرٹیفکیٹ کا حصول۔",

    targetAudience: "Parents of newborns, individuals needing birth registration for official documentation.",
    targetAudienceUr: "نوزائیدہ بچوں کے والدین اور شہریت کی اسناد کے امیدوار۔",
    whoCanApply: "Parents, grandparents, or legal guardians of the child.",
    whoCanApplyUr: "بچے کے والدین، دادا دادی یا قانونی سرپرست۔",

    eligibility: "Child born in Pakistan with hospital birth record or midwife birth certificate.",
    eligibilityUr: "پاکستان میں پیدا ہونے والا بچہ معہ ہسپتال یا دائی کی پیدائش برچی۔",

    timeline: "Timely (within 60 days): 1 to 3 Working Days | Late Birth Registration: 7 to 15 Days",
    timelineUr: "بروقت (60 دن کے اندر): 1 سے 3 ایام | تاخیر سے اندراج: 7 سے 15 ایام",

    fees: "Normal (within 60 days): Rs. 100 - Rs. 300 | Late Fee (60 days to 7 years): Rs. 500 - Rs. 1,000",
    feesUr: "بر وقت فیس: 100 سے 300 روپے | تاخیری فیس: 500 سے 1,000 روپے",

    validity: "Lifetime validity.",
    validityUr: "تاحیات کارآمد۔",

    renewalProcess: "Duplicate copy can be issued anytime by visiting Union Council or applying via e-Khidmat portal.",
    renewalProcessUr: "گم ہونے یا خراب ہونے کی صورت میں یونین کونسل سے نئ کمپیوٹرائزڈ کاپی مل جاتی ہے۔",

    officialDepartment: "Local Government & Community Development (LG&CD) & Union Councils",
    officialDepartmentUr: "لوکل گورنمنٹ، بلدیاتی ادارے اور یونین کونسل",
    officialWebsite: "https://lgcd.punjab.gov.pk",

    applicableProvince: "All Provinces (Punjab, Sindh, KPK, Balochistan, ICT, AJK, GB)",
    applicableProvinceUr: "تمام صوبے و لوکل کونسلیں",

    lastVerifiedDate: "July 2026",
    lastVerifiedDateUr: "جولائی 2026",
    lastUpdated: "July 2026",
    version: "v3.0",

    whatIsThis: "Computerized Birth Certificate is an official civil status document issued under Local Government Birth & Death Registration Rules.",
    whatIsThisUr: "کمپیوٹرائزڈ پیدائشی سرٹیفکیٹ شہری کے وجود اور خاندان کا سرکاری قانونی ریکارڈ ہے۔",

    whyNeeded: "Mandatory for NADRA B-Form, school admissions, passport issuance, and foreign visa applications.",
    whyNeededUr: "نادرا بی فارم، اسکول داخلہ، پاسپورٹ اور ویزہ کے لیے پہلی بنیادی دستاویز ہے۔",

    howToApply: "1. Obtain birth discharge slip from Hospital / Clinic.\n2. Submit application form at local Union Council / Municipal Committee office.\n3. Secretary UC registers entry in CRMS NADRA database and prints official green computerized certificate.",
    howToApplyUr: "1. ہسپتال سے پیدائش پرچی حاصل کریں۔\n2. یونین کونسل میں فارم اور والدین کے شناختی کارڈ جمع کروائیں۔\n3. سیکرٹری یونین کونسل نادرا ڈیش بورڈ پر اندراج کر کے پرنٹ دیتا ہے۔",

    afterSubmission: "Certificate is printed directly from NADRA CRMS central server and delivered at UC counter.",
    afterSubmissionUr: "نادرا سی آر ایم ایس سرور سے پرنٹ ہو کر یونین کونسل کاؤنٹر سے ملتا ہے۔",

    ifRejected: "For late registration beyond 7 years, submit application to Assistant Commissioner for formal MAGISTERIAL INQUIRY order.",
    ifRejectedUr: "7 سال سے زائد تاخیر کی صورت میں اسسٹنٹ کمشنر سے مجسٹریل انکوائری کا حکم حاصل کریں۔",

    whereToComplain: "Administrator Local Board / Assistant Commissioner Office or Provincial Helpline.",
    whereToComplainUr: "اسسٹنٹ کمشنر آفس یا بلدیاتی ہیلپ لائن۔",

    steps: [
      {
        title: "Hospital Slip Collection",
        titleUr: "ہسپتال برچی کا حصول",
        desc: "Collect official signed birth discharge slip from hospital or vaccinator."
      },
      {
        title: "Union Council Form Entry",
        titleUr: "یونین کونسل فارم اور اندراج",
        desc: "Fill birth registration form and submit parent CNIC copies at local UC."
      },
      {
        title: "CRMS Certificate Printing",
        titleUr: "سی آر ایم ایس پرنٹنگ",
        desc: "Collect green computerized birth certificate with official stamp."
      }
    ],

    requiredDocuments: [
      { name: "Hospital Birth Slip / Midwife Certificate", nameUr: "ہسپتال پیدائش پرچی" },
      { name: "Father and Mother CNIC Copies", nameUr: "والدین کے اصل شناختی کارڈ اور کاپیاں" },
      { name: "Affidavit (if applying after 60 days of birth)", nameUr: "بیان حلفی (تاخیر کی صورت میں)" }
    ],

    legalPoints: [
      {
        title: "Section 12 Births and Deaths Registration Act",
        titleUr: "پیدائش و اموات اندراج قانون",
        detail: "Mandates that every birth occurring in Pakistan must be reported to the local authority within 60 days."
      }
    ],

    commonMistakes: [
      {
        mistake: "Misspelling child or parent names on hospital birth slip",
        mistakeUr: "ہسپتال پرچی پر نام کے غلط ہجے در ج کروانا",
        solution: "Cross-check hospital slip spellings with parent CNIC BEFORE leaving the hospital ward."
      }
    ],

    practicalTips: [
      { tip: "Use Punjab Baldia App / e-Khidmat to apply online for birth registration." }
    ],

    sections: [
      {
        title: "Late Birth Registration Procedure",
        titleUr: "تاخیر سے پیدائش کے اندراج کا طریقہ",
        content: "Births registered after 1 year require an affidavit, school leaving certificate, and Assistant Commissioner approval order.",
        legalReference: "Local Govt Registration Rules"
      }
    ],

    faqs: [
      {
        question: "Can an adopted child get a birth certificate?",
        answer: "Yes, with court adoption/guardianship decree, UC issues birth certificate reflecting legal guardian details."
      }
    ],

    relatedIds: ["services-bform", "services-cnic", "services-death-cert"],
    relatedLaws: [{ name: "Births, Deaths and Marriages Registration Act 1886", sectionRef: "Sec 12" }],
    officialSources: [{ title: "CRMS NADRA Portal", url: "https://crms.nadra.gov.pk" }],
    helplines: [{ name: "Local Govt Helpline", nameUr: "بلدیاتی ہیلپ لائن", number: "0800-02345" }],
    keywords: ["birth certificate", "crms", "union council birth", "late birth registration", "پیدائشی سرٹیفکیٹ", "یونین کونسل"]
  },

  {
    id: "services-death-cert",
    category: "Identity & Family",
    categoryUr: "شناخت و خاندانی دستاویزات",
    parentSection: "services",
    title: "Computerized Death Certificate Registration",
    titleUr: "کمپیوٹرائزڈ وفات سرٹیفکیٹ کا طریقہ کار",
    shortDesc: "Official procedure for registering death at Union Council, hospital death slips, graveyard slips, and NADRA computer certificate.",
    iconName: "FileText",

    purpose: "To guide citizens on registering deceased family members at Union Council to obtain computerized Death Certificates required for legal inheritance.",
    purposeUr: "متوفی کے لواحقین کو یونین کونسل سے کمپیوٹرائزڈ وفات سرٹیفکیٹ حاصل کرنے کا طریقہ فراہم کرنا۔",

    targetAudience: "Legal heirs, family members of deceased, estate executors.",
    targetAudienceUr: "متوفی کے قانونی ورثاء اور خاندانی افراد۔",
    whoCanApply: "Immediate legal heirs (Spouse, Son, Daughter, Brother, Father) of the deceased.",
    whoCanApplyUr: "متوفی کے بلاواسطہ شرعی ورثاء (بیوی، بیٹا، بیٹی، بھائی، والد)۔",

    eligibility: "Deceased citizen holding valid CNIC/Smart Card or B-Form.",
    eligibilityUr: "متوفی جس کا نادرا ریکارڈ یا شناختی کارڈ موجود ہو۔",

    timeline: "1 to 3 Working Days.",
    timelineUr: "1 سے 3 ایام۔",

    fees: "Normal: Rs. 100 - Rs. 300 | Late Fee: Rs. 500",
    feesUr: "سرکاری فیس: 100 سے 300 روپے؛",

    validity: "Permanent official record.",
    validityUr: "مستقل اور حتمی۔",

    renewalProcess: "Duplicate copies can be printed at any Union Council or e-Khidmat Markaz upon presenting registration reference.",
    renewalProcessUr: "ڈپلیکیٹ کاپی یونین کونسل سے فوری مل جاتی ہے۔",

    officialDepartment: "Union Council / Municipal Committee & NADRA CRMS",
    officialDepartmentUr: "یونین کونسل و نادرا سی آر ایم ایس",
    officialWebsite: "https://crms.nadra.gov.pk",

    applicableProvince: "All Provinces & ICT",
    applicableProvinceUr: "تمام صوبے و وفاق",

    lastVerifiedDate: "July 2026",
    lastVerifiedDateUr: "جولائی 2026",
    lastUpdated: "July 2026",
    version: "v3.0",

    whatIsThis: "Computerized Death Certificate is an official public legal record documenting the date, place, and cause of death.",
    whatIsThisUr: "کمپیوٹرائزڈ وفات سرٹیفکیٹ کسی شہری کی وفات کی سرکار کی طرف سے قانونی تصدیق ہے۔",

    whyNeeded: "Mandatory for Nadra Succession Certificate, property inheritance transfer (Intiqal), pension clearance, and bank account closing.",
    whyNeededUr: "جائیداد کی وراثت، وراثت سرٹیفکیٹ، پینشن اور بینک اکاؤنٹ بند کروانے کے لیے لازمی ہے۔",

    howToApply: "1. Obtain Death Cause slip from Hospital or Graveyard Burial Slip (Tadfeen Receipt).\n2. Submit applicant CNIC, deceased CNIC, and hospital slip at Union Council.\n3. UC Secretary enters record on NADRA CRMS and cancels deceased CNIC.",
    howToApplyUr: "1. ہسپتال کی موت کی پرچی یا قبرستان تدفین رسید حاصل کریں۔\n2. متوفی کا اصل شناختی کارڈ اور درخواست دہندہ کا کارڈ یونین کونسل جمع کروائیں۔\n3. کمپیوٹرائزڈ ڈیتھ سرٹیفکیٹ حاصل کریں۔",

    afterSubmission: "NADRA system automatically marks deceased CNIC as CANCELLED to prevent fraud, and issues official green Death Certificate.",
    afterSubmissionUr: "نادرا سسٹم متوفی کا شناختی کارڈ منسوخ کر کے کمپیوٹرائزڈ گرین سرٹیفکیٹ جاری کرتا ہے۔",

    ifRejected: "If hospital slip is unavailable, present graveyard burial slip along with 2 neighbor witness affidavits.",
    ifRejectedUr: "ہسپتال پرچی نہ ہونے کی صورت میں قبرستان تدفین رسید اور 2 گواہوں کے بیانات پیش کریں۔",

    whereToComplain: "Secretary Union Council / AC Office / Local Govt Director.",
    whereToComplainUr: "سیکرٹری یونین کونسل یا اسسٹنٹ کمشنر۔",

    steps: [
      {
        title: "Burial & Hospital Slip",
        titleUr: "تدفین و ہسپتال پرچی",
        desc: "Obtain official hospital death cause certificate or graveyard burial receipt."
      },
      {
        title: "Union Council Record Entry",
        titleUr: "یونین کونسل اندراج",
        desc: "Submit application at Union Council where death occurred or deceased resided."
      },
      {
        title: "CNIC Cancellation & Certificate Collection",
        titleUr: "شناختی کارڈ منسوخی و سرٹیفکیٹ",
        desc: "Deceased CNIC gets cancelled in NADRA database and green certificate issued."
      }
    ],

    requiredDocuments: [
      { name: "Original CNIC of Deceased (surrendered for cancellation)", nameUr: "متوفی کا اصل شناختی کارڈ" },
      { name: "Hospital Death Certificate / Graveyard Burial Slip", nameUr: "ہسپتال ڈیتھ سرٹیفکیٹ یا تدفین رسید" },
      { name: "Applicant Legal Heir CNIC & Relationship Proof", nameUr: "درخواست دہندہ کا شناختی کارڈ" }
    ],

    legalPoints: [
      {
        title: "Illegal Retention of Deceased CNIC",
        titleUr: "متوفی کے کارڈ کا غلط استعمال",
        detail: "Using a deceased person's CNIC or pension illegally constitutes fraud punishable under PPC Section 420 & NADRA Act."
      }
    ],

    commonMistakes: [
      {
        mistake: "Delaying death registration, leading to complications during property inheritance transfer",
        mistakeUr: "وفات کے اندراج میں تاخیر کرنا",
        solution: "Register death within 60 days to ensure smooth succession process."
      }
    ],

    practicalTips: [
      { tip: "Surrender deceased CNIC to UC Secretary; do not hand it over to unauthorized private agents." }
    ],

    sections: [
      {
        title: "Importance for Succession",
        titleUr: "وراثت کے لیے اہمیت",
        content: "Death Certificate date is legally binding for establishing exact date of opening of inheritance.",
        legalReference: "Civil Rules 1968"
      }
    ],

    faqs: [
      {
        question: "Can death certificate be issued if person died abroad?",
        answer: "Yes, present Embassy Attested Foreign Death Certificate and passport at NADRA / Union Council."
      }
    ],

    relatedIds: ["services-inheritance", "services-birth-cert", "services-fard"],
    relatedLaws: [{ name: "Births, Deaths and Marriages Registration Act 1886", sectionRef: "Sec 20" }],
    officialSources: [{ title: "CRMS NADRA Portal", url: "https://crms.nadra.gov.pk" }],
    helplines: [{ name: "Local Govt Helpline", nameUr: "بلدیاتی ہیلپ لائن", number: "0800-02345" }],
    keywords: ["death certificate", "crms", "union council death", "death registration", "وفات سرٹیفکیٹ", "تدفین پرچی"]
  },

  {
    id: "services-marriage-reg",
    category: "Identity & Family",
    categoryUr: "شناخت و خاندانی دستاویزات",
    parentSection: "services",
    title: "Marriage Registration (Nikahnama & Computerized Certificate)",
    titleUr: "نکاح نامہ کی رجسٹریشن اور کمپیوٹرائزڈ شادی سرٹیفکیٹ",
    shortDesc: "Official step-by-step procedure for official Nikah registration, Union Council computerized marriage certificate, and updating marital status.",
    iconName: "Heart",

    purpose: "To guide citizens on legally registering marriages under Muslim Family Laws Ordinance 1961 and obtaining official NADRA Computerized Marriage Certificates.",
    purposeUr: "مسلم فیملی لاز آرڈیننس کے تحت نکاح کی باقاعدہ رجسٹریشن اور کمپیوٹرائزڈ سرٹیفکیٹ کا طریقہ۔",

    targetAudience: "Newlyweds, married couples needing embassy proof, property buyers, overseas visa applicants.",
    targetAudienceUr: "نو شادی شدہ جوڑے، ویزہ کے امیدوار، اور میاں بیوی۔",
    whoCanApply: "Husband, Wife, or registered Nikah Khawan / Union Council Secretary.",
    whoCanApplyUr: "دولہا، دلہن، یا رجسٹرڈ نکاح خواں۔",

    eligibility: "Valid legal marriage solemnized by registered Nikah Registrar.",
    eligibilityUr: "رجسٹرڈ نکاح خواں کے ذریعے پڑھایا گیا جائز شرعی و قانونی نکاح۔",

    timeline: "1 to 3 Working Days.",
    timelineUr: "1 سے 3 ایام۔",

    fees: "UC Fee: Rs. 300 - Rs. 500 | Nikah Registrar Fee: As per prescribed Govt slab.",
    feesUr: "سرکاری فیس: 300 سے 500 روپے؛",

    validity: "Permanent legal validity.",
    validityUr: "مستقل قانوناً جائز۔",

    renewalProcess: "Duplicate Computerized Marriage Certificate printed anytime at Union Council or e-Khidmat Markaz.",
    renewalProcessUr: "یونین کونسل سے نئ کاپی بلا تاخیر حاصل کی جا سکتی ہے۔",

    officialDepartment: "Union Council / Municipal Committee & Local Government Dept",
    officialDepartmentUr: "یونین کونسل و بلدیاتی ادارے",
    officialWebsite: "https://lgcd.punjab.gov.pk",

    applicableProvince: "All Provinces & ICT",
    applicableProvinceUr: "تمام صوبے و وفاق",

    lastVerifiedDate: "July 2026",
    lastVerifiedDateUr: "جولائی 2026",
    lastUpdated: "July 2026",
    version: "v3.1",

    whatIsThis: "Computerized Marriage Registration Certificate (MRC) is an official public document certifying legal matrimony.",
    whatIsThisUr: "کمپیوٹرائزڈ مائل سرٹیفکیٹ (شادی سرٹیفکیٹ) نکاح کا سرکاری کمپیوٹرائزڈ سائن شدہ ثبوت ہے۔",

    whyNeeded: "Mandatory for spouse visa applications, passport spouse name modification, NADRA FRC creation, and inheritance rights.",
    whyNeededUr: "پاسپورٹ پر شوہر کا نام درج کروانے، فیملی ویزہ، اور نادرا ایف آر سی بنانے کے لیے لازمی ہے۔",

    howToApply: "1. Nikah Khawan registers traditional Nikahnama (4 original copies) and submits copy to Union Council.\n2. Couple submits CNIC copies of husband & wife at UC.\n3. Secretary UC registers Nikah on CRMS dashboard and prints official green Computerized Marriage Certificate.",
    howToApplyUr: "1. نکاح خواں ہاتھ سے لکھا نکاح نامہ یونین کونسل میں فارورڈ کرتا ہے۔\n2. میاں بیوی کے شناختی کارڈ یونین کونسل جمع کروائیں۔\n3. نادرا سی آر ایم ایس پورٹل سے کمپیوٹرائزڈ شادی سرٹیفکیٹ حاصل کریں۔",

    afterSubmission: "Certificate issued with official Union Council seal and Nadra CRMS tracking QR code.",
    afterSubmissionUr: "کیو آر کوڈ شدہ سرکاری کمپیوٹرائزڈ سرٹیفکیٹ موصول ہوتا ہے۔",

    ifRejected: "Ensure groom & bride ages comply with Child Marriage Restraint Act (Minimum age 18 in Punjab/Sindh).",
    ifRejectedUr: "دولہا اور دلہن کی عمر قانون کے مطابق 18 سال ہونا لازمی ہے۔",

    whereToComplain: "Union Council Chairman / Assistant Commissioner / Local Govt Department.",
    whereToComplainUr: "چیئرمین یونین کونسل یا اسسٹنٹ کمشنر۔",

    steps: [
      {
        title: "Nikah Solemnization",
        titleUr: "نکاح کی تقریب و دستخط",
        desc: "Nikah Khawan solemnizes marriage, records Haq Mehr, and gets signatures of bride, groom, and witnesses."
      },
      {
        title: "UC Submission",
        titleUr: "یونین کونسل جمع کروائی",
        desc: "Submit copy of Nikahnama form at respective Union Council where bride resides."
      },
      {
        title: "Computerized MRC Printing",
        titleUr: "کمپیوٹرائزڈ سرٹیفکیٹ پرنٹنگ",
        desc: "Collect green NADRA Computerized Marriage Certificate."
      }
    ],

    requiredDocuments: [
      { name: "Original 4-Page Manual Registered Nikahnama Copy", nameUr: "اصل دستی نکاح نامہ کاپی" },
      { name: "Groom & Bride CNIC Copies", nameUr: "دولہا اور دلہن کے شناختی کارڈ" },
      { name: "Nikah Khawan License Copy & Seal", nameUr: "نکاح خواں کا لائسنس و مہر" }
    ],

    legalPoints: [
      {
        title: "Section 5 Muslim Family Laws Ordinance 1961",
        titleUr: "مسلم فیملی لاز آرڈیننس دفعہ 5",
        detail: "Every marriage solemnized under Muslim Law must be registered at the Union Council. Failure to register is a punishable offense."
      }
    ],

    commonMistakes: [
      {
        mistake: "Hiring an unregistered fake Nikah Khawan who fails to deposit Nikahnama copy at Union Council",
        mistakeUr: "غیر رجسٹرڈ نکاح خواں سے نکاح پڑھوانا",
        solution: "Verify Nikah Registrar's official license registration number before solemnization."
      }
    ],

    practicalTips: [
      { tip: "Get Marriage Certificate attested by MOFA for foreign visa processing." }
    ],

    sections: [
      {
        title: "Polygamy & Second Marriage Permission",
        titleUr: "دوسری شادی کی قانونی اجازت",
        content: "Second marriage requires explicit written permission from Arbitration Council under MFLO Section 6.",
        legalReference: "MFLO 1961 Sec 6"
      }
    ],

    faqs: [
      {
        question: "Is manual Nikahnama sufficient for foreign spouse visas?",
        answer: "No, foreign embassies require BOTH manual Nikahnama and NADRA Computerized Marriage Certificate."
      }
    ],

    relatedIds: ["services-divorce-reg", "services-cnic", "services-passport"],
    relatedLaws: [{ name: "Muslim Family Laws Ordinance 1961", sectionRef: "Sec 5" }],
    officialSources: [{ title: "CRMS NADRA Portal", url: "https://crms.nadra.gov.pk" }],
    helplines: [{ name: "Local Govt Helpline", nameUr: "بلدیاتی ہیلپ لائن", number: "0800-02345" }],
    keywords: ["marriage certificate", "nikahnama", "mrc", "nikah registration", "شادی سرٹیفکیٹ", "نکاح نامہ"]
  },

  {
    id: "services-divorce-reg",
    category: "Identity & Family",
    categoryUr: "شناخت و خاندانی دستاویزات",
    parentSection: "services",
    title: "Divorce Registration & Effectiveness Certificate",
    titleUr: "طلاق کا اندراج اور موثریت (دیفیکٹیو) سرٹیفکیٹ",
    shortDesc: "Official legal process for filing Talaq notice at Union Council, 90-day reconciliation period, Khula court decrees, and obtaining Effectiveness Certificate.",
    iconName: "FileX",

    purpose: "To provide step-by-step instructions for legally registering Talaq or Khula at Union Council to obtain the final computerized Certificate of Effectiveness of Divorce.",
    purposeUr: "یونین کونسل میں نوٹس طلاق/خلع کے بعد 90 دن مصالحتی مدت اور موثریت طلاق سرٹیفکیٹ کا قانون۔",

    targetAudience: "Divorced individuals, Family Court litigants, citizens modifying NADRA marital status.",
    targetAudienceUr: "مطلقہ افراد، فیملی کورٹ کے سائلین اور طلاق یافتہ شہری۔",
    whoCanApply: "Husband issuing Talaq notice, Wife holding court Khula decree, or legal advocates.",
    whoCanApplyUr: "طلاق دہندہ شوہر، خلع کی ڈگری دہندہ خاتون یا وکیل۔",

    eligibility: "Written Talaq notice or certified Family Court Khula Decree.",
    eligibilityUr: "تحریری نوٹس طلاق یا فیملی کورٹ کی خلع کی حتمی ڈگری۔",

    timeline: "Mandatory 90-Day Iddat / Reconciliation window prescribed by Law.",
    timelineUr: "قانون کے مطابق 90 دن کا لازمی مصالحتی و عدت دورانیہ۔",

    fees: "Union Council Notice Fee: Rs. 500 - Rs. 1,000.",
    feesUr: "سرکاری نوٹس فیس: 500 سے 1,000 روپے؛",

    validity: "Permanent final legal dissolution of marriage.",
    validityUr: "مستقل اور حتمی۔",

    renewalProcess: "Duplicate certificate issued by respective Union Council upon request.",
    renewalProcessUr: "یونین کونسل ریکارڈ سے ڈپلیکیٹ کاپی مل جاتی ہے۔",

    officialDepartment: "Arbitration Council / Union Council Local Board",
    officialDepartmentUr: "ثالثی کونسل / یونین کونسل",
    officialWebsite: "https://lgcd.punjab.gov.pk",

    applicableProvince: "All Provinces & ICT",
    applicableProvinceUr: "تمام صوبے و وفاق",

    lastVerifiedDate: "July 2026",
    lastVerifiedDateUr: "جولائی 2026",
    lastUpdated: "July 2026",
    version: "v3.0",

    whatIsThis: "Divorce Effectiveness Certificate is the final statutory document issued by Union Council Chairman certifying formal dissolution of marriage.",
    whatIsThisUr: "موثریت طلاق سرٹیفکیٹ ثالثی کونسل کی طرف سے نکاح کے حتمی خاتمے کا سرکاری ثبوت ہے۔",

    whyNeeded: "Mandatory for modifying NADRA CNIC marital status back to Unmarried/Divorced, remarriage, and immigration.",
    whyNeededUr: "نادرا کارڈ پر ازدواجی حیثیت میں طلاق درج کروانے اور دوسری شادی کے لیے لازمی ہے۔",

    howToApply: "1. Send written Talaq Notice (or Court Khula Decree) to Union Council Chairman with copy to wife.\n2. UC Chairman issues 3 notices over 90 days for Arbitration Council reconciliation.\n3. Upon expiry of 90 days without reconciliation, Chairman issues Certificate of Effectiveness of Divorce.",
    howToApplyUr: "1. چیئرمین یونین کونسل کو طلاق نوٹس کی کاپی ارسال کریں۔\n2. ثالثی کونسل 90 دن میں 3 نوٹس بھیجتی ہے۔\n3. 90 دن مکمل ہونے پر چیئرمین طلاق موثریت سرٹیفکیٹ جاری کرتا ہے۔",

    afterSubmission: "Official Computerized Effectiveness Certificate issued and entered in NADRA registry.",
    afterSubmissionUr: "کمپیوٹرائزڈ ڈائیورس افیکٹیونس سرٹیفکیٹ جاری ہوتا ہے۔",

    ifRejected: "If 90-day notice procedure was bypassed, certificate cannot be issued; full 90 days must elapse.",
    ifRejectedUr: "قانون کے مطابق 90 دن کی مدت کا گزرنا لازمی شرط ہے۔",

    whereToComplain: "Assistant Commissioner / Local Govt Director / Family Court Judge.",
    whereToComplainUr: "اسسٹنٹ کمشنر یا فیملی جج۔",

    steps: [
      {
        title: "Talaq Notice Submission",
        titleUr: "نوٹس طلاق کی جمع کروائی",
        desc: "Submit written Talaq Nama notice or Court Khula Decree at UC where wife resides."
      },
      {
        title: "90-Day Arbitration Council Notices",
        titleUr: "90 دن مصالحتی نوٹسز",
        desc: "Chairman constitutes Arbitration Council and issues 3 reconciliation notices."
      },
      {
        title: "Effectiveness Certificate Issuance",
        titleUr: "موثریت سرٹیفکیٹ کا اجراء",
        desc: "Collect green official Certificate of Effectiveness of Divorce."
      }
    ],

    requiredDocuments: [
      { name: "Original Written Talaqnama / Family Court Khula Certified Decree", nameUr: "اصل طلاق نامہ یا خلع کی ڈگری" },
      { name: "CNIC Copies of Husband and Wife", nameUr: "میاں بیوی کے شناختی کارڈ کاپیاں" },
      { name: "Nikahnama Copy & 2 Witness CNICs", nameUr: "نکاح نامہ اور 2 گواہوں کے شناختی کارڈ" }
    ],

    legalPoints: [
      {
        title: "Section 7 Muslim Family Laws Ordinance 1961",
        titleUr: "مسلم فیملی لاز آرڈیننس دفعہ 7",
        detail: "Talaq does not become legally effective in the eyes of law until 90 days expire following notice to the Union Council Chairman."
      }
    ],

    commonMistakes: [
      {
        mistake: "Assuming oral or manual written paper Talaq automatically legally dissolves marriage without Union Council notice",
        mistakeUr: "زبانی طلاق کو قانونی طور پر کافی سمجھنا",
        solution: "Without Union Council 90-day effectiveness certificate, NADRA and Courts refuse to recognize divorce."
      }
    ],

    practicalTips: [
      { tip: "Send Talaq notice to Union Council via TCS/TCS Registered AD mail to retain postal delivery proof." }
    ],

    sections: [
      {
        title: "Khula vs Talaq Procedure",
        titleUr: "خلع بمقابلہ طلاق کا طریقہ",
        content: "Court Khula decrees must also be submitted to Union Council for mandatory 90-day effectiveness certificate processing.",
        legalReference: "Family Courts Act 1964 Sec 10"
      }
    ],

    faqs: [
      {
        question: "Can a woman remarry without a Union Council Divorce Effectiveness Certificate?",
        answer: "No, remarrying without an official Divorce Effectiveness Certificate exposes parties to polyandry legal challenges."
      }
    ],

    relatedIds: ["services-marriage-reg", "services-cnic", "services-affidavit"],
    relatedLaws: [{ name: "Muslim Family Laws Ordinance 1961", sectionRef: "Sec 7, 8" }],
    officialSources: [{ title: "CRMS NADRA Portal", url: "https://crms.nadra.gov.pk" }],
    helplines: [{ name: "Legal Aid / UC Helpline", nameUr: "قانونی امداد ہیلپ لائن", number: "0800-02345" }],
    keywords: ["divorce certificate", "talaq registration", "khula certificate", "effectiveness certificate", "طلاق سرٹیفکیٹ", "خلع"]
  },

  {
    id: "services-inheritance",
    category: "Legal & Stamps",
    categoryUr: "قانونی و سٹامپ پیپر",
    parentSection: "services",
    title: "Succession Certificate & Letter of Administration (NADRA)",
    titleUr: "وراثت و جانشینی سرٹیفکیٹ (لیٹر آف ایڈمنسٹریشن) کا طریقہ",
    shortDesc: "Complete official guide for getting Biometric Succession Certificates from NADRA in 15 days without lengthy civil court trials.",
    iconName: "FileCheck",

    purpose: "To provide legal heirs with the procedure for obtaining biometric Succession Certificates and Letters of Administration from NADRA for inheriting bank accounts, stocks, and properties.",
    purposeUr: "نادرا بائیو میٹرک وراثت سرٹیفکیٹ کے ذریعے متوفی کی جائیداد اور بینک بیلنس کی ورثاء میں منتقلی۔",

    targetAudience: "Legal heirs of deceased citizens, widowers, sons/daughters, bank account claimants.",
    targetAudienceUr: "متوفی کے شرعی ورثاء، بیوہ اور بچے؛",
    whoCanApply: "Any lawful legal heir of the deceased person.",
    whoCanApplyUr: "متوفی کا کوئی بھی شرعی وارث۔",

    eligibility: "Deceased held valid CNIC and legal heirs possess undisputed family tree consensus.",
    eligibilityUr: "متوفی کا شناختی کارڈ ہو اور تمام ورثاء میں کوئی تنازع نہ ہو۔",

    timeline: "15 Working Days (compared to 1-2 years in Civil Courts).",
    timelineUr: "15 ایام (عدالتی کیس کے مقابلے میں انتہائی تیز)۔",

    fees: "Movable Property Assets < 10 Lac: Rs. 10,000 | Assets > 10 Lac: Rs. 20,000",
    feesUr: "10 لاکھ سے کماثاثے: 10,000 روپے | 10 لاکھ سے زائد: 20,000 روپے",

    validity: "Permanent legal authorization.",
    validityUr: "مستقل اور قانوناً نافذ۔",

    renewalProcess: "Not applicable. Modification requires formal application to NADRA Succession Facilitation Center.",
    renewalProcessUr: "قابلِ اطلاق نہیں۔",

    officialDepartment: "NADRA Succession Facilitation Counters & High Courts",
    officialDepartmentUr: "نادرا سسیشن فیسیلیٹیشن کاؤنٹر",
    officialWebsite: "https://succession.nadra.gov.pk",

    applicableProvince: "Punjab / Sindh / ICT / KPK / Balochistan",
    applicableProvinceUr: "تمام صوبے و وفاق",

    lastVerifiedDate: "July 2026",
    lastVerifiedDateUr: "جولائی 2026",
    lastUpdated: "July 2026",
    version: "v3.2",

    whatIsThis: "Succession Certificate is an official legal title document authorizing legal heirs to claim financial bank balances, shares, vehicles, and properties of a deceased.",
    whatIsThisUr: "جانشینی سرٹیفکیٹ ورثاء کو متوفی کے بینک بیلنس، جائیداد اور شیئرز کی منتقلی کا قانونی اختیار دیتا ہے۔",

    whyNeeded: "Mandatory for banks to release deceased account balances, State Bank prize bonds, stock shares, and vehicle transfers.",
    whyNeededUr: "بینکوں سے متوفی کے پیسے نکلوانے اور جائیداد ورثاء کے نام منتقل کرنے کے لیے لازمی ہے۔",

    howToApply: "1. Legal heir visits NADRA Succession Facilitation Center with Death Certificate & legal heir CNICs.\n2. NADRA publishes public notice advertisement in major national newspapers.\n3. All legal heirs give biometric fingerprints at NADRA (or abroad via Pak-ID app).\n4. Succession Certificate issued in 15 days.",
    howToApplyUr: "1. نادرا سسیشن سینٹر جائیں اور متوفی کا ڈیتھ سرٹیفکیٹ پیش کریں۔\n2. نادرا اخبارات میں اشتہارِ عام شائع کرتا ہے۔\n3. تمام ورثاء بائیو میٹرک انگوٹھے کا نشان دیتے ہیں۔\n4. 15 دن میں جانشینی سرٹیفکیٹ حاصل کریں۔",

    afterSubmission: "14-day public notice window elapses before certificate issuance.",
    afterSubmissionUr: "14 دن کے اخبار اشتہار کی مدت کے بعد سرٹیفکیٹ ملتا ہے۔",

    ifRejected: "If any legal heir disputes share allocation or files objection, NADRA issues DECLINATORY LETTER, referring parties to Civil Court.",
    ifRejectedUr: "اگر کسی وارث کو اعتصاب پر اعتراض ہو تو نادرا ڈکلائن لیٹر دے کر سول کورٹ بھیجتا ہے۔",

    whereToComplain: "NADRA Succession Helpline or Senior Civil Judge / High Court.",
    whereToComplainUr: "نادرا ہیلپ لائن یا سینئر سول جج۔",

    steps: [
      {
        title: "Application & Asset Entry",
        titleUr: "درخواست و اثاثہ جات اندراج",
        desc: "Enter details of all legal heirs and bank accounts / assets."
      },
      {
        title: "Newspaper Public Notice",
        titleUr: "اخبار اشتہارِ عام",
        desc: "NADRA issues mandatory public notice in Urdu & English daily newspapers."
      },
      {
        title: "Heir Biometrics & Certificate Issuance",
        titleUr: "ورثاء بائیو میٹرک و سرٹیفکیٹ",
        desc: "All heirs record biometric clearance and receive official Succession Certificate."
      }
    ],

    requiredDocuments: [
      { name: "Original Computerized Death Certificate", nameUr: "اصل ڈیتھ سرٹیفکیٹ" },
      { name: "CNICs / B-Forms of All Legal Heirs", nameUr: "تمام شرعی ورثاء کے شناختی کارڈ" },
      { name: "Bank Account Statements / Asset Records / Land Registry", nameUr: "بینک سٹیٹمنٹ یا پراپرٹی کاغذات" },
      { name: "Family Registration Certificate (FRC)", nameUr: "نادرا ایف آر سی (فیملی ٹری)" }
    ],

    legalPoints: [
      {
        title: "Letters of Administration Law 2020",
        titleUr: "لیٹر آف ایڈمنسٹریشن ایکٹ 2020",
        detail: "Replaced year-long civil court suits with 15-day NADRA biometric issuance."
      }
    ],

    commonMistakes: [
      {
        mistake: "Concealing the name of a legal heir (e.g., married daughter or second wife)",
        mistakeUr: "کسی شرعی وارث (مثلاً بیٹی یا دوسری بیوی) کا نام چھپانا",
        solution: "Concealing heirs is a criminal offense leading to immediate cancellation of certificate and fraud prosecution."
      }
    ],

    practicalTips: [
      { tip: "Overseas legal heirs can provide biometric verification using the Pak-ID Mobile App without flying to Pakistan." }
    ],

    sections: [
      {
        title: "Islamic Shariah Share Allocation",
        titleUr: "شرعی وراثت کے حصص",
        content: "NADRA system calculates legal heir shares according to Islamic Jurisprudence (Faraid) or applicable personal law.",
        legalReference: "Succession Act 1925"
      }
    ],

    faqs: [
      {
        question: "What if one legal heir is abroad?",
        answer: "Overseas heir can give biometric scan on Pak-ID app or submit Embassy verified Power of Attorney."
      }
    ],

    relatedIds: ["services-death-cert", "services-fard", "services-property-reg"],
    relatedLaws: [{ name: "Letters of Administration and Succession Certificates Act 2020", sectionRef: "Sec 3, 6" }],
    officialSources: [{ title: "NADRA Succession Portal", url: "https://succession.nadra.gov.pk" }],
    helplines: [{ name: "NADRA Succession Helpline", nameUr: "نادرا سسیشن ہیلپ لائن", number: "1777" }],
    keywords: ["succession certificate", "letter of administration", "inheritance card", "nadra succession", "وراثت سرٹیفکیٹ", "جانشینی"]
  },

  {
    id: "services-arms-licence",
    category: "Certificates & Police Clearance",
    categoryUr: "سرٹیفکیٹس و پولیس کلیئرنس",
    parentSection: "services",
    title: "Non-Prohibited Bore (NPB) Arms Licence Procedure",
    titleUr: "غیر ممنوعہ بور (NPB) اسلحہ لائسنس کا طریقہ کار",
    shortDesc: "Official Home Department procedure for NPB arms license, security vetting, Nadra Smart Card issuance, and weapon purchase.",
    iconName: "Shield",

    purpose: "To guide citizens on legally acquiring Non-Prohibited Bore (NPB) personal defense arms licenses via Provincial Home Departments and NADRA.",
    purposeUr: "محکمہ داخلہ اور نادرا کے ذریعے ذاتی دفاع کے لیے قانونی اسلحہ لائسنس کا طریقہ۔",

    targetAudience: "Citizens seeking personal security arms license, businessmen, property owners.",
    targetAudienceUr: "ذاتی تحفظ کے خواہش مند شہری، تاجر، اور زمیندار۔",
    whoCanApply: "Tax-paying Pakistani citizens aged 25 years or above with clean police criminal record.",
    whoCanApplyUr: "25 سال سے زائد عمر کے ٹیکس دہندہ شہری جن کا پولیس ریکارڈ صاف ہو۔",

    eligibility: "Active Filer on FBR NTN list + Clean police CRO clearance + Genuine personal threat assessment.",
    eligibilityUr: "ایف بی آر فائلر + پولیس کلیئرنس + ذاتی تحفظ کی جائز ضرورت۔",

    timeline: "30 to 60 Working Days (subject to quota opening by Provincial Govt).",
    timelineUr: "30 سے 60 ایام (حکومت کی طرف سے کوٹہ کھولنے سے مشروط)۔",

    fees: "Application Challan: Rs. 10,000 | NADRA Smart Card Fee: Rs. 1,500 - Rs. 2,500 | Annual Renewal: Rs. 2,000",
    feesUr: "سرکاری چالان فیس: 10,000 روپے | نادرا سمارٹ کارڈ: 2,500 روپے؛",

    validity: "5 Years (Renewable annually or 5-yearly).",
    validityUr: "5 سال (قابلِ تجدید)۔",

    renewalProcess: "Renew before expiry at NADRA counters or Police Khidmat Markaz upon paying annual retainer fee.",
    renewalProcessUr: "میعاد ختم ہونے سے پہلے نادرا سینٹر سے اینول فیس جمع کروا کر تجدید کروائیں۔",

    officialDepartment: "Home Department (Provincial) & NADRA Arms License Division",
    officialDepartmentUr: "محکمہ داخلہ و نادرا برانچ",
    officialWebsite: "https://home.punjab.gov.pk",

    applicableProvince: "Punjab / Sindh / KPK / Balochistan / Ministry of Interior (Federal)",
    applicableProvinceUr: "تمام صوبے و وزارتِ داخلہ",

    lastVerifiedDate: "July 2026",
    lastVerifiedDateUr: "جولائی 2026",
    lastUpdated: "July 2026",
    version: "v3.0",

    whatIsThis: "Arms License is an official state authorization card granting legal permission to purchase and carry specified non-prohibited bore weapons.",
    whatIsThisUr: "اسلحہ لائسنس غیر ممنوعہ بور کا ہتھیار رکھنے کا سرکاری قانونی کارڈ ہے۔",

    whyNeeded: "Carrying un-licensed arms is a non-bailable offense carrying 7 to 14 years imprisonment under Arms Act.",
    whyNeededUr: "بغیر لائسنس اسلحہ رکھنا ناقابلِ ضمانت سنگین جرم ہے جس کی سزا 7 سے 14 سال قید ہے۔",

    howToApply: "1. Apply online or at Deputy Commissioner / Home Dept office when quota opens.\n2. Submit FBR Tax Filer proof, Police Character Clearance, and medical certificate.\n3. Upon approval, receive Demand Note to purchase weapon from licensed arms dealer.\n4. Deposit weapon bullet test at Forensic Science Agency and collect NADRA Smart Card.",
    howToApplyUr: "1. محکمہ داخلہ یا ڈی سی آفس سے درخواست دیں۔\n2. ٹیکس فائلر ثبوت اور پولیس کریکٹر کلیئرنس لف کریں۔\n3. منظوری پر ڈیمانڈ نوٹ سے لائسنس یافتہ ڈیلر سے ہتھیار خریدیں اور نادرا سمارٹ کارڈ حاصل کریں۔",

    afterSubmission: "Weapon serial number registered in Punjab Forensic Science Agency (PFSA) ballistics database.",
    afterSubmissionUr: "ہتھیار کا سیریل نمبر فورنسک ڈیٹا بیس میں درج ہوتا ہے۔",

    ifRejected: "If rejected due to police verification objection, file appeal before Secretary Home Department.",
    ifRejectedUr: "پولیس اعتراض کی صورت میں سیکرٹری داخلہ کے پاس اپیل دائر کریں۔",

    whereToComplain: "Home Department Complaints Cell / DC Office.",
    whereToComplainUr: "محکمہ داخلہ کمپلینٹ سیل۔",

    steps: [
      {
        title: "Quota Application & Clearance",
        titleUr: "درخواست و پولیس کلیئرنس",
        desc: "Submit application with Police Clearance and FBR Tax returns."
      },
      {
        title: "Demand Note & Weapon Purchase",
        titleUr: "ڈیمانڈ نوٹ و ہتھیار خریداری",
        desc: "Receive official Demand Note; purchase NPB weapon within 90 days from licensed dealer."
      },
      {
        title: "NADRA Smart Card Issuance",
        titleUr: "نادرا سمارٹ کارڈ کا اجراء",
        desc: "Enter weapon serial number at NADRA and collect Arms Smart Card."
      }
    ],

    requiredDocuments: [
      { name: "Original CNIC & Active Tax Filer Proof (FBR NTN)", nameUr: "اصل شناختی کارڈ اور ٹیکس فائلر ثبوت" },
      { name: "Police Character Clearance Certificate", nameUr: "پولیس کریکٹر سرٹیفکیٹ" },
      { name: "Proof of Threat / Property Security Reason", nameUr: "حفاظتی ضرورت کا ثبوت" },
      { name: "Physical & Mental Medical Fitness Certificate", nameUr: "میڈیکل فٹنس سرٹیفکیٹ" }
    ],

    legalPoints: [
      {
        title: "Section 13 Arms Act 2012",
        titleUr: "اسلحہ آرڈیننس دفعہ 13",
        detail: "Carrying arms publicly without valid smart card or displaying weapons publicly (Exhibition of Arms) is punishable with instant arrest."
      }
    ],

    commonMistakes: [
      {
        mistake: "Purchasing a weapon from an unauthorized illegal seller or failing to register weapon serial number within 90 days of Demand Note",
        mistakeUr: "غیر قانونی ڈیلر سے ہتھیار خریدنا یا 90 دن میں اندراج نہ کروانا",
        solution: "Buy strictly from Govt Licensed Arms Dealers and complete registration within 90 days limit."
      }
    ],

    practicalTips: [
      { tip: "Always carry the original NADRA Arms Smart Card whenever transporting weapon." }
    ],

    sections: [
      {
        title: "Prohibited vs Non-Prohibited Bore",
        titleUr: "ممنوعہ بمقابلہ غیر ممنوعہ بور",
        content: "NPB includes .30 bore pistol, 9mm, .38, and 12-bore shotguns. Prohibited Bores (Automatic Rifles like Kalashnikov) are restricted to Interior Ministry.",
        legalReference: "Arms Rules 2017"
      }
    ],

    faqs: [
      {
        question: "Can an arms license be transferred to a son or heir?",
        answer: "Yes, upon license holder's demise or turning 60, license can be transferred to legal heir via Home Department approval."
      }
    ],

    relatedIds: ["services-character-cert", "services-cnic", "services-police-clearance"],
    relatedLaws: [{ name: "Pakistan Arms Ordinance 1965", sectionRef: "Sec 9, 13" }],
    officialSources: [{ title: "Punjab Home Department Portal", url: "https://home.punjab.gov.pk" }],
    helplines: [{ name: "Home Dept Helpline", nameUr: "محکمہ داخلہ ہیلپ لائن", number: "042-99211325" }],
    keywords: ["arms license", "weapon license", "npb license", "nadra arms card", "اسلحہ لائسنس", "ہتھیار"]
  },

  {
    id: "services-property-reg",
    category: "Property & Land",
    categoryUr: "جائیداد و اراضی",
    parentSection: "services",
    title: "Property Registration & Registry (Sub-Registrar)",
    titleUr: "جائیداد کی رجسٹری اور سب-رجسٹرار کے ہاں منتقلی کا طریقہ",
    shortDesc: "Official legal guide for buying, selling, or gifting land/houses, Sub-Registrar registry, e-Stamping, FBR tax valuation, and biometrics.",
    iconName: "Home",

    purpose: "To provide property buyers and sellers with the step-by-step procedure for executing official sale deeds (Registry) at Sub-Registrar offices.",
    purposeUr: "شہریوں کو زمین اور مکان کی قانونی رجسٹری، سٹامپ ڈیوٹی اور سب-رجسٹرار کا مکمل طریقہ سکھانا۔",

    targetAudience: "Property buyers, real estate investors, sellers, heirs receiving gift deeds.",
    targetAudienceUr: "جائیداد کے خریدار، بیچنے والے، تاجر اور مالکان۔",
    whoCanApply: "Adult property owners, buyers holding valid CNICs, or registered Power of Attorney holders.",
    whoCanApplyUr: "بالغ مالکِ مکان، خریدار یا رجسٹرڈ مختارِ عام۔",

    eligibility: "Seller possesses undisputed land title verified through Arazi Record Center (PLRA) / Sub-Registrar record.",
    eligibilityUr: "بیچنے والے کی ملکیت اراضی ریکارڈ یا رجسٹرار سے تصدیق شدہ ہو۔",

    timeline: "1 to 3 Working Days.",
    timelineUr: "1 سے 3 ایام۔",

    fees: "Stamp Duty (2%), District Council Tax (1%), TMA Fee (1%), FBR Tax (Filer 3% / Non-Filer 12%), Registry Writing Fee.",
    feesUr: "سٹامپ ڈیوٹی (2%)، ضلع کونسل (1%)، ایف بی آر ٹیکس (فائلر 3%)؛",

    validity: "Permanent legal land title document.",
    validityUr: "مستقل اور حتمی ملکیت۔",

    renewalProcess: "Not applicable. Registry is permanent proof of ownership.",
    renewalProcessUr: "قابلِ اطلاق نہیں۔",

    officialDepartment: "Board of Revenue & Sub-Registrar Offices (Revenue Dept)",
    officialDepartmentUr: "بورڈ آف ریونیو و دفاتر سب-رجسٹرار",
    officialWebsite: "https://estamps.punjab.gov.pk",

    applicableProvince: "All Provinces & ICT",
    applicableProvinceUr: "تمام صوبے و وفاق",

    lastVerifiedDate: "July 2026",
    lastVerifiedDateUr: "جولائی 2026",
    lastUpdated: "July 2026",
    version: "v3.2",

    whatIsThis: "Registered Sale Deed (Registry) is an official legal instrument recorded under Registration Act 1908 granting title ownership.",
    whatIsThisUr: "رجسٹری جائیداد کی باضابطہ قانونی ملکیت کی دستاویز ہے جو سب-رجسٹرار کے پاس پاس ہوتی ہے۔",

    whyNeeded: "Provides absolute legal title against land grabbing, enables bank housing loans, and permits subsequent sale/construction.",
    whyNeededUr: "قانونی تحفظ فراہم کرتی ہے اور زمین کی بااعتماد خرید و فروخت کا بنیادی ثبوت ہے۔",

    howToApply: "1. Verify seller's Fard Malkiyat at Arazi Record Center.\n2. Generate e-Stamp Paper on estamps.punjab.gov.pk based on FBR / DC Valuation Table.\n3. Draft Sale Deed (Baye Nama) through licensed Deed Writer / Advocate.\n4. Buyer & Seller appear before Sub-Registrar for biometric fingerprint recording and photo.",
    howToApplyUr: "1. اراضی ریکارڈ سینٹر سے فردِ ملکیت کی تصدیق کروائیں۔\n2. ڈی سی ریٹ کے مطابق ای-سٹامپ چالان نکال کر بینک فیس جمع کروائیں۔\n3. بیع نامہ تحریر کروا کر سب-رجسٹرار کے سامنے بائیو میٹرک پیشی دیں۔",

    afterSubmission: "Sub-Registrar signs registry book, scans document, and delivers registered title document.",
    afterSubmissionUr: "سب-رجسٹرار کے دستخط کے بعد رجسٹری کاپی موصول ہوتی ہے۔",

    ifRejected: "Ensure land is free from court stay orders or bank mortgages (NOC required from bank if mortgaged).",
    ifRejectedUr: "عدالتی سٹے یا بینک رہن نہ ہونے کی تصدیق کروائیں۔",

    whereToComplain: "Registrar / District Collector (DC) / Board of Revenue.",
    whereToComplainUr: "ڈپٹی کمشنر / کلیکٹر یا بورڈ آف ریونیو۔",

    steps: [
      {
        title: "Title & Fard Verification",
        titleUr: "فردِ ملکیت تصدیق",
        desc: "Verify seller ownership record at Arazi Record Center."
      },
      {
        title: "e-Stamp Paper Generation",
        titleUr: "ای-سٹامپ پیپر کا حصول",
        desc: "Pay Govt taxes via e-Stamp 32-A Challan at Bank of Punjab."
      },
      {
        title: "Sub-Registrar Biometric Appearance",
        titleUr: "سب-رجسٹرار پیشی و بائیو میٹرک",
        desc: "Buyer, seller, and 2 witnesses record fingerprints and photo before Sub-Registrar."
      }
    ],

    requiredDocuments: [
      { name: "Seller Fard Malkiyat (Baraye Baye)", nameUr: "فرد ملکیت برائے بیع" },
      { name: "Original e-Stamp Papers & Paid Tax Challans", nameUr: "ای-سٹامپ پیپر اور پے آرڈر" },
      { name: "CNIC Copies of Buyer, Seller, and 2 Witnesses", nameUr: "خریدار، بائع اور 2 گواہوں کے شناختی کارڈ" },
      { name: "FBR Active Tax Filer Certificates", nameUr: "ایف بی آر ٹیکس فائلر اسناد" }
    ],

    legalPoints: [
      {
        title: "Section 17 Registration Act 1908",
        titleUr: "رجسٹریشن ایکٹ دفعہ 17",
        detail: "Mandates that all immovable property transactions exceeding Rs. 100 value must be registered before the Sub-Registrar."
      }
    ],

    commonMistakes: [
      {
        mistake: "Buying property on plain paper (Stamper/Stamp Paper) without executing formal Sub-Registrar Registry or Intiqal",
        mistakeUr: "صرف سادہ سٹامپ پیپر پر سائن کر کے مکان خریدنا",
        solution: "Unregistered paper agreements give NO title ownership in court; always execute registered sale deed or Intiqal."
      }
    ],

    practicalTips: [
      { tip: "Always pay property sale amount via crossed Bank Pay Order / Banker's Cheque to preserve legal banking transaction trail." }
    ],

    sections: [
      {
        title: "DC Rate vs FBR Valuation",
        titleUr: "ڈی سی ریٹ بمقابلہ ایف بی آر ویلیویشن",
        content: "Stamp Duty is calculated on District Collector (DC) minimum valuation table, while FBR withholding tax uses FBR valuation rates.",
        legalReference: "Stamp Act 1899"
      }
    ],

    faqs: [
      {
        question: "Can property be registered online?",
        answer: "In Punjab (E-Registry system), documents are uploaded online, but physical biometric appearance before Sub-Registrar remains mandatory."
      }
    ],

    relatedIds: ["services-fard", "services-mutation", "services-stamp-paper"],
    relatedLaws: [{ name: "Registration Act 1908", sectionRef: "Sec 17, 49" }],
    officialSources: [{ title: "Punjab e-Stamping Portal", url: "https://estamps.punjab.gov.pk" }],
    helplines: [{ name: "Board of Revenue Helpline", nameUr: "ریونیو ہیلپ لائن", number: "0800-02345" }],
    keywords: ["property registration", "registry", "sub-registrar", "sale deed", "baye nama", "رجسٹری", "بیع نامہ"]
  },

  {
    id: "services-fard",
    category: "Property & Land",
    categoryUr: "جائیداد و اراضی",
    parentSection: "services",
    title: "Fard Malkiyat (Land Record Ownership Certificate)",
    titleUr: "فردِ ملکیت (اراضی ریکارڈ) کا آن لائن و دستی طریقہ",
    shortDesc: "Complete official guide for getting official Fard Malkiyat online via Punjab Land Records Authority (PLRA) or Arazi Record Centers.",
    iconName: "FileText",

    purpose: "To guide property owners on acquiring verified Fard Malkiyat (Land Ownership Extract) for record, sale, court bail, or bank loans.",
    purposeUr: "اراضی ریکارڈ سینٹر یا آن لائن پورٹل سے زمین کی ملکیت کا ثبوت (فرد) حاصل کرنے کا طریقہ۔",

    targetAudience: "Landowners, property sellers, bail sureties, bank loan applicants.",
    targetAudienceUr: "زمینداری، جائیداد کے مالکان، ضامن، اور بینک سائلین۔",
    whoCanApply: "Registered owner or authorized representative holding owner CNIC.",
    whoCanApplyUr: "زمین کا درج شدہ مالک یا بائیو میٹرک مختار۔",

    eligibility: "Land record digitized in PLRA Land Records Management Information System (LRMIS) or manual Register Haqdaran Zameen.",
    eligibilityUr: "زمین کا ریکارڈ کمپیوٹرائزڈ اراضی ریکارڈ ڈیش بورڈ پر موجود ہو۔",

    timeline: "15 Minutes at Arazi Record Center (ARC) or Instant Online Download.",
    timelineUr: "اراضی مرکز پر 15 منٹ یا آن لائن فوری ڈاؤن لوڈ۔",

    fees: "Official Fard Fee: Rs. 350 - Rs. 500.",
    feesUr: "سرکاری فیس: 350 سے 500 روپے؛",

    validity: "Valid for specified transaction purpose (Fard for sale valid for 30 days).",
    validityUr: "مخصوص مقصد کے لیے کارآمد (بیع کی فرد 30 دن کے لیے معتبر)۔",

    renewalProcess: "Fresh Fard extract printed anytime upon paying official fee.",
    renewalProcessUr: "نئ فرد جب چاہیں کمپیوٹر سینٹر سے پرنٹ کروائیں۔",

    officialDepartment: "Punjab Land Records Authority (PLRA) / Sindh Zameen / Revenue Dept",
    officialDepartmentUr: "پنجاب لینڈ ریکارڈز اتھارٹی (PLRA) و محکمہ مال",
    officialWebsite: "https://www.punjab-zameen.gov.pk",

    applicableProvince: "Punjab / Sindh (Zameen) / KPK (Service Centers) / Balochistan",
    applicableProvinceUr: "تمام صوبائی اراضی اتھارٹیز",

    lastVerifiedDate: "July 2026",
    lastVerifiedDateUr: "جولائی 2026",
    lastUpdated: "July 2026",
    version: "v3.1",

    whatIsThis: "Fard Malkiyat is an official legal extract from the Jamabandi / Register Haqdaran Zameen proving land ownership share.",
    whatIsThisUr: "فرد ملکیت حقدارانِ زمین کے رجسٹر کا سرکاری نقل شدہ کمپیوٹرائزڈ صفحہ ہے۔",

    whyNeeded: "Required for property sale/registry, court bail bonds (Zamanat Machalka), bank agriculture loans, and legal disputes.",
    whyNeededUr: "بیع نامہ، عدالت میں ضمانت کے مچلکے، اور زرعی قرضوں کے لیے لازمی ہے۔",

    howToApply: "1. Visit Arazi Record Center (ARC) or login to PLRA Portal (punjab-zameen.gov.pk) or Mobile App.\n2. Provide Khewat number or CNIC.\n3. Complete biometric thumb verification.\n4. Collect watermarked official Fard document.",
    howToApplyUr: "1. اراضی ریکارڈ سینٹر جائیں یا پنجاب زمین پورٹل پر لاگ ان کریں۔\n2. اپنا شناختی کارڈ یا کھوٹ نمبر بتائیں۔\n3. بائیو میٹرک انگوٹھا لگا کر واٹر مارک شدہ فرد حاصل کریں۔",

    afterSubmission: "Printed on high-security watermarked paper containing official QR verification code.",
    afterSubmissionUr: "کیو آر کوڈ کے ساتھ سیکیورٹی پیپر پر پرنٹ ہوتا ہے۔",

    ifRejected: "If land record is un-digitized or name is missing, visit Patwari / Tehsildar for record entry correction.",
    ifRejectedUr: "کمپیوٹرائزڈ ریکارڈ نہ ہونے کی صورت میں پٹواری/تحصیلدار سے ریکارڈ درست کروائیں۔",

    whereToComplain: "PLRA Helpline 042-111-222-272 / Service Center Incharge.",
    whereToComplainUr: "پی ایل آر اے ہیلپ لائن 042-111-222-272۔",

    steps: [
      {
        title: "Identity Search",
        titleUr: "شناخت و ریکارڈ تلاش",
        desc: "Search land record by CNIC or Khewat/Khasra number."
      },
      {
        title: "Biometric Approval",
        titleUr: "بائیو میٹرک تصدیق",
        desc: "Record owner biometric thumbprint on PLRA scanner."
      },
      {
        title: "Fard Printing",
        titleUr: "فرد کی پرنٹنگ",
        desc: "Receive official watermarked Fard Malkiyat."
      }
    ],

    requiredDocuments: [
      { name: "Original CNIC of Land Owner", nameUr: "مالکِ مکان کا اصل شناختی کارڈ" },
      { name: "Khewat / Khatooni / Khasra Number details", nameUr: "کھوٹ یا خسرہ نمبر کی تفصیل" }
    ],

    legalPoints: [
      {
        title: "West Pakistan Land Revenue Act 1967",
        titleUr: "لینڈ ریونیو ایکٹ 1967",
        detail: "Fard carries statutory presumption of truth under Land Revenue Act Section 52."
      }
    ],

    commonMistakes: [
      {
        mistake: "Obtaining 'Fard Baraye Baraye Maloomat' (Information Only) and attempting to execute sale deed instead of 'Fard Baraye Baye'",
        mistakeUr: "معلومات والی فرد سے بیع کی کوشش کرنا",
        solution: "Specify exact purpose: 'Baraye Baye' for sale, 'Baraye Zamanat' for bail."
      }
    ],

    practicalTips: [
      { tip: "Use PLRA Digital Mobile App to check land ownership and Khasra details from home." }
    ],

    sections: [
      {
        title: "Types of Fard",
        titleUr: "فرد کی اقسام",
        content: "1. Fard Baraye Baye (For Property Sale)\n2. Fard Baraye Zamanat (For Court Bail Bond)\n3. Fard Baraye Maloomat (For Record/Verification)",
        legalReference: "PLRA Act 2017"
      }
    ],

    faqs: [
      {
        question: "Can Fard be generated online at home?",
        answer: "Yes, 'Fard Baraye Maloomat' can be downloaded instantly online via PLRA portal or e-Khidmat App."
      }
    ],

    relatedIds: ["services-property-reg", "services-mutation", "services-inheritance"],
    relatedLaws: [{ name: "West Pakistan Land Revenue Act 1967", sectionRef: "Sec 42, 52" }],
    officialSources: [{ title: "PLRA Official Portal", url: "https://www.punjab-zameen.gov.pk" }],
    helplines: [{ name: "PLRA Helpline", nameUr: "اراضی ہیلپ لائن", number: "042-111-222-272" }],
    keywords: ["fard", "fard malkiyat", "plra", "arazi record", "land record", "فرد", "اراضی ریکارڈ"]
  },

  {
    id: "services-mutation",
    category: "Property & Land",
    categoryUr: "جائیداد و اراضی",
    parentSection: "services",
    title: "Mutation of Land (Intiqal - Transfer of Ownership)",
    titleUr: "اراضی کا انتقال (انتقالِ ملکیت) درج کروانے کا طریقہ",
    shortDesc: "Official legal procedure for entering Mutation (Intiqal) at Tehsildar / Arazi Record Center following sale, gift, or inheritance.",
    iconName: "FileCheck",

    purpose: "To provide property owners with the procedure for officially entering Land Mutation (Intiqal) in government revenue records.",
    purposeUr: "بیع، ہبہ یا وراثت کے بعد سرکاری ریونیو ریکارڈ میں انتقال درج کروانے کا قانونی طریقہ۔",

    targetAudience: "Property buyers, heirs of deceased landowners, donees receiving gift property.",
    targetAudienceUr: "جائیداد کے خریدار، شرعی ورثاء اور ہبہ حاصل کرنے والے۔",
    whoCanApply: "Property buyer, seller, or legal heirs.",
    whoCanApplyUr: "خریدار، بائع یا وراثت کے شرعی ورثاء۔",

    eligibility: "Executed Registered Sale Deed (Registry) or Court Inheritance Order.",
    eligibilityUr: "رجسٹرڈ بیع نامہ یا عدالت/نادرا وراثت کا حکم۔",

    timeline: "3 to 7 Working Days.",
    timelineUr: "3 سے 7 ایام۔",

    fees: "Mutation Fee: 1% to 3% of land value + Revenue Fee.",
    feesUr: "انتقال فیس: 1% سے 3%؛",

    validity: "Permanent update of land revenue records.",
    validityUr: "مستقل ریونیو اندراج۔",

    renewalProcess: "Not applicable.",
    renewalProcessUr: "قابلِ اطلاق نہیں۔",

    officialDepartment: "Revenue Department (Tehsildar) & PLRA Arazi Record Centers",
    officialDepartmentUr: "محکمہ مال (تحصیلدار) و اراضی ریکارڈ سینٹر",
    officialWebsite: "https://www.punjab-zameen.gov.pk",

    applicableProvince: "All Provinces",
    applicableProvinceUr: "تمام صوبے",

    lastVerifiedDate: "July 2026",
    lastVerifiedDateUr: "جولائی 2026",
    lastUpdated: "July 2026",
    version: "v3.0",

    whatIsThis: "Mutation (Intiqal) is the official change of title entry in the government Register Haqdaran Zameen revenue ledger.",
    whatIsThisUr: "انتقال ریونیو ریکارڈ میں ملکیت کے نام کی تبدیلی کا سرکاری اندراج ہے۔",

    whyNeeded: "Registry alone is incomplete without Mutation; Mutation updates the tax and ownership ledger in government records.",
    whyNeededUr: "رجسٹری کے بعد ریونیو کھاتے میں نام درج کروائے بغیر ملکیت کا کاغذی دورانیہ مکمل نہیں ہوتا۔",

    howToApply: "1. Present registered Sale Deed (Registry) at Arazi Record Center / Tehsildar office.\n2. Revenue Officer (Tehsildar/Naib Tehsildar) verifies seller and buyer biometrics.\n3. Tehsildar attests Mutation entry in public assembly (Jalsa-e-Aam) or computerized ARC database.",
    howToApplyUr: "1. رجسٹرڈ بیع نامہ اراضی ریکارڈ سینٹر یا تحصیلدار کے پاس پیش کریں۔\n2. بائیو میٹرک حاضری اور چالان ادا کریں۔\n3. تحصیلدار انتقال منظور کر کے نیا فردِ ملکیت جاری کرتا ہے۔",

    afterSubmission: "Buyer's name replaces seller's name in computerized Jamabandi ledger.",
    afterSubmissionUr: "کمپیوٹرائزڈ جمعبندی میں خریدار کا نام بطور مالکین درج ہو جاتا ہے۔",

    ifRejected: "If seller ownership is disputed, Tehsildar refers matter to Revenue Collector / Assistant Commissioner.",
    ifRejectedUr: "تنازع کی صورت میں اسسٹنٹ کمشنر کی عدالت میں شنوائی ہوتی ہے۔",

    whereToComplain: "Assistant Commissioner (AC) / Collector of Revenue / PLRA.",
    whereToComplainUr: "اسسٹنٹ کمشنر یا کلیکٹر ریونیو۔",

    steps: [
      {
        title: "Registry & Document Presentation",
        titleUr: "بیع نامہ پیش کرنا",
        desc: "Present registered sale deed at Arazi Record Center."
      },
      {
        title: "Biometric Attestation",
        titleUr: "تحصیلدار بائیو میٹرک تصدیق",
        desc: "Tehsildar approves mutation after biometric confirmation."
      },
      {
        title: "Updated Fard Issuance",
        titleUr: "نیا فردِ ملکیت",
        desc: "Collect updated Fard Malkiyat reflecting buyer's name."
      }
    ],

    requiredDocuments: [
      { name: "Original Registered Sale Deed (Registry) & Copies", nameUr: "اصل رجسٹرڈ بیع نامہ" },
      { name: "Buyer and Seller Original CNICs", nameUr: "خریدار اور بیچنے والے کے شناختی کارڈ" },
      { name: "Paid Mutation Fee Challan Receipts", nameUr: "انتقال فیس کا چالان" }
    ],

    legalPoints: [
      {
        title: "Section 42 Land Revenue Act 1967",
        titleUr: "لینڈ ریونیو ایکٹ دفعہ 42",
        detail: "Requires every person acquiring any right in land as landowner to report the acquisition to the revenue officer within 3 months."
      }
    ],

    commonMistakes: [
      {
        mistake: "Executing Registry at Sub-Registrar office but forgetting to complete Mutation (Intiqal) at Arazi Record Center",
        mistakeUr: "رجسٹری کے بعد انتقال کروانا بھول جانا",
        solution: "Ensure Mutation is sanctioned within 30 days of executing registered sale deed."
      }
    ],

    practicalTips: [
      { tip: "Verify new Fard Malkiyat immediately after mutation sanction to confirm your name appears correctly." }
    ],

    sections: [
      {
        title: "Types of Mutation",
        titleUr: "انتقال کی اقسام",
        content: "1. Intiqal Baye (Sale Mutation)\n2. Intiqal Virasat (Inheritance Mutation)\n3. Intiqal Hiba (Gift Mutation)",
        legalReference: "Land Revenue Act 1967"
      }
    ],

    faqs: [
      {
        question: "Does Mutation grant title ownership without Registry?",
        answer: "In urban areas, registered Sale Deed is primary title and Mutation updates revenue records. In rural agricultural land, Mutation alone by Tehsildar transfers title."
      }
    ],

    relatedIds: ["services-property-reg", "services-fard", "services-inheritance"],
    relatedLaws: [{ name: "West Pakistan Land Revenue Act 1967", sectionRef: "Sec 42" }],
    officialSources: [{ title: "PLRA Portal", url: "https://www.punjab-zameen.gov.pk" }],
    helplines: [{ name: "Revenue Helpline", nameUr: "ریونیو ہیلپ لائن", number: "042-111-222-272" }],
    keywords: ["mutation", "intiqal", "land transfer", "tehsildar intiqal", "انتقال", "اراضی منتقلی"]
  }
];
