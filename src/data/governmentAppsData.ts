export interface OfficialApp {
  id: string;
  nameEn: string;
  nameUr: string;
  nameRoman: string;
  category: string;
  purposeEn: string;
  purposeUr: string;
  purposeRoman: string;
  departmentEn: string;
  departmentUr: string;
  officialDeveloper: string;
  mainFeaturesEn: string[];
  mainFeaturesUr: string[];
  eligibilityEn?: string;
  eligibilityUr?: string;
  supportedPlatforms: ("Android" | "iOS" | "Web Portal")[];
  officialDownloadSource: string; // URL or official store name
  officialWebsite: string;
  relatedServices: string[];
  relatedGuides: { id: string; titleEn: string }[];
  relatedFaqs: { questionEn: string; questionUr: string; answerEn: string; answerUr: string }[];
  aiQuestions: string[];
  trustMetadata: {
    officialSource: string;
    lastVerifiedDate: string;
    lastUpdatedDate: string;
    versionNumber: string;
    scope: string; // Federal / Punjab / Sindh / KPK / Balochistan / All Pakistan
  };
}

export const officialGovernmentApps: OfficialApp[] = [
  {
    id: "app-safe-city",
    nameEn: "Safe City Women Safety App",
    nameUr: "سیف سٹی وومن سیفٹی ایپ",
    nameRoman: "Safe City Women Safety App",
    category: "Police & Public Safety",
    purposeEn: "Emergency panic alert and real-time response app developed by PSCA and Punjab Police to protect citizens and women in distress.",
    purposeUr: "پنجاب سیف سٹیز اتھارٹی کی جانب سے ہنگامی صورتحال اور خواتین کے تحفّظ کے لیے تیار کردہ فوری ایمرجنسی الرٹ ایپ۔",
    purposeRoman: "Punjab Safe Cities Authority ki taraf se emergency soorathal aur khawateen ke tahafuz ke liye tayar karda emergency alert app.",
    departmentEn: "Punjab Safe Cities Authority (PSCA) & Punjab Police",
    departmentUr: "پنجاب سیف سٹیز اتھارٹی اور پنجاب پولیس",
    officialDeveloper: "Punjab Safe Cities Authority (Government of Punjab)",
    mainFeaturesEn: [
      "One-click Panic Button sending live GPS location to 15 Police Control Room",
      "Live location sharing with designated emergency contacts",
      "E-Challan payment and vehicle trace integration",
      "Locate nearest Police Khidmat Markaz and Police Station",
      "Safe journey tracking for solo commuters"
    ],
    mainFeaturesUr: [
      "ون کلک پینک بٹن جس سے لائیو جی پی ایس لوکیشن پندرہ کنٹرول روم منتقل ہوتی ہے",
      "نامزد ہنگامی رابطوں کے ساتھ لائیو لوکیشن شیئرنگ",
      "ای چالان کی ادائیگی اور گاڑی کی تصدیق کی سہولت",
      "قریب ترین پولیس خدمت مرکز اور تھانے کا انتخاب",
      "خواتین کے اکیلے سفر کے دوران محفوظ لائیو ٹریکنگ"
    ],
    eligibilityEn: "All residents, commuters, and women in Punjab with a valid mobile number.",
    eligibilityUr: "پنجاب کے تمام شہری جن کے پاس فعال موبائل نمبر ہو۔",
    supportedPlatforms: ["Android", "iOS"],
    officialDownloadSource: "https://play.google.com/store/apps/details?id=com.psca.womensafety",
    officialWebsite: "https://psca.gop.pk",
    relatedServices: ["Emergency Response 15", "E-Challan Payment", "Police Khidmat Center"],
    relatedGuides: [
      { id: "fir-guide", titleEn: "Filing an FIR in Pakistan" },
      { id: "services-police-character", titleEn: "Police Character Certificate Guide" }
    ],
    relatedFaqs: [
      {
        questionEn: "How does the emergency panic button work?",
        questionUr: "ایمرجنسی پینک بٹن کیسے کام کرتا ہے؟",
        answerEn: "Pressing the panic button triggers a priority alert at the PSCA Control Room and dispatches the nearest police unit while streaming location.",
        answerUr: "پینک بٹن دبانے سے سیف سٹی کنٹرول روم میں فوری الرٹ جاری ہوتا ہے اور قریب ترین پولیس موبائل کو فوری روانہ کیا جاتا ہے۔"
      }
    ],
    aiQuestions: [
      "How to use Safe City Women Safety App during an emergency?",
      "Can I check my E-Challan status through the Safe City app?"
    ],
    trustMetadata: {
      officialSource: "Punjab Safe Cities Authority (PSCA) Official Portal",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.4.2",
      scope: "Punjab"
    }
  },

  {
    id: "app-mera-pyara",
    nameEn: "Mera Pyara App (Missing Person & Child Portal)",
    nameUr: "میرا پیارا ایپ (گمشدہ افراد پورٹل)",
    nameRoman: "Mera Pyara App (Gumsuda Afrad Portal)",
    category: "Police & Public Safety",
    purposeEn: "Official government facial-recognition enabled mobile database for registering, tracing, and reuniting missing children and vulnerable persons with their families.",
    purposeUr: "گمشدہ بچوں اور افراد کی فوری رجسٹریشن اور بائیو میٹرک/چہرے کی شناخت کے ذریعے تلاش کا سرکاری پورٹل۔",
    purposeRoman: "Gumsuda bachon aur afrad ki fouri registration aur facial recognition se talash ka sarkari portal.",
    departmentEn: "Punjab Police & PSCA",
    departmentUr: "پنجاب پولیس اور پنجاب سیف سٹیز اتھارٹی",
    officialDeveloper: "Punjab Information Technology Board (PITB)",
    mainFeaturesEn: [
      "Instant missing person FIR alert and biometric profile creation",
      "Facial recognition cross-matching with shelter homes and police records",
      "Public reporting for found unidentified children",
      "Real-time coordination between orphanages, hospitals, and police desks"
    ],
    mainFeaturesUr: [
      "گمشدہ شخص کی فوری شکایت کا اندراج اور خصوصیات کا ریکارڈ",
      "سیف ہاؤسز اور شیلٹر ہومز کے ڈیٹا بیس کے ساتھ بائیو میٹرک میچنگ",
      "ملنے والے لاوارث یا گمشدہ بچے کی تصویر اپلوڈ کر کے اطلاع کی سہولت",
      "یتیم خانوں، ہسپتالوں اور پولیس ڈیسک کا باہمی رابطہ"
    ],
    eligibilityEn: "Open to all citizens across Pakistan.",
    eligibilityUr: "پاکستان کے تمام شہریوں کے لیے بلا معاوضہ دستیاب۔",
    supportedPlatforms: ["Android", "iOS", "Web Portal"],
    officialDownloadSource: "https://play.google.com/store/apps/details?id=pk.gov.pitb.merapyara",
    officialWebsite: "https://merapyara.punjab.gov.pk",
    relatedServices: ["Missing Child Report", "Police Khidmat Markaz", "Child Protection Helpline 1121"],
    relatedGuides: [
      { id: "fir-guide", titleEn: "Filing an FIR for Missing Person" }
    ],
    relatedFaqs: [
      {
        questionEn: "Is an FIR mandatory before submitting a report on Mera Pyara App?",
        questionUr: "کیا میرا پیارا ایپ پر رپورٹ کے لیے ایف آئی آر لازمی ہے؟",
        answerEn: "No, you can upload details immediately while the police FIR process is initiated concurrently.",
        answerUr: "جی نہیں، آپ پولیس کے باقاعدہ اندراج کے ساتھ ساتھ ایپ پر فوری تصاویر اور معلومات اپلوڈ کر سکتے ہیں۔"
      }
    ],
    aiQuestions: [
      "What details are required to register a missing child on Mera Pyara App?",
      "How does facial matching work in Mera Pyara App?"
    ],
    trustMetadata: {
      officialSource: "PITB & Punjab Police Official Records",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v2.1.0",
      scope: "Punjab & Federal"
    }
  },

  {
    id: "app-e-gadgets",
    nameEn: "e-Gadgets Stolen Property App",
    nameUr: "ای گیجٹس مانیٹرنگ ایپ",
    nameRoman: "e-Gadgets Stolen Property App",
    category: "Police & Public Safety",
    purposeEn: "Anti-theft and IMEI registration database allowing citizens and mobile shop owners to verify stolen cell phones and electronic devices.",
    purposeUr: "مسروقہ موبائل فونز اور الیکٹرانک آلات کی خرید و فروخت روکنے اور آئی ایم ای آئی (IMEI) چیک کرنے کی سرکاری ایپ۔",
    purposeRoman: "Masrooka mobile phones aur devices ki khareed o farokht rokne aur IMEI check karne ki sarkari app.",
    departmentEn: "Punjab Police & PITB",
    departmentUr: "پنجاب پولیس اور پی آئی ٹی بی",
    officialDeveloper: "Punjab Information Technology Board (PITB)",
    mainFeaturesEn: [
      "IMEI database search to check if a phone is reported stolen/robbed",
      "Trader portal for mobile shopkeeper mandatory inventory logs",
      "Direct synchronization with Police Stolen Device Registry (SDR)",
      "Instant alert to nearest police station if a stolen device is scanned for sale"
    ],
    mainFeaturesUr: [
      "کسی بھی فون کی خرید سے قبل اس کا آئی ایم ای آئی ریپوڈ فونز کی فہرست میں چیک کرنا",
      "موبائل تاجروں اور دکانداروں کا ہینڈسیٹ خریدو فروخت کا اندراج",
      "پولیس کے مسروقہ آلات کے ڈیٹا بیس کے ساتھ برائے راست منسلک",
      "چوری شدہ فون کی دکان پر فروخت کی کوشش پر قریبی تھانے کو خودکار الرٹ"
    ],
    eligibilityEn: "All mobile buyers, sellers, shopkeepers, and citizens in Pakistan.",
    eligibilityUr: "تمام موبائل خریدار، دکاندار اور عام شہری۔",
    supportedPlatforms: ["Android", "Web Portal"],
    officialDownloadSource: "https://play.google.com/store/apps/details?id=pk.gov.pitb.egadget",
    officialWebsite: "https://egadget.punjab.gov.pk",
    relatedServices: ["Stolen Mobile IMEI Verification", "Police Report for Robbery"],
    relatedGuides: [
      { id: "fir-guide", titleEn: "FIR Registration for Robbery and Theft" }
    ],
    relatedFaqs: [
      {
        questionEn: "How do I check if a second-hand mobile phone is stolen before buying?",
        questionUr: "سیکنڈ ہینڈ موبائل خریدنے سے پہلے کیسے چیک کریں کہ وہ چوری کا تو نہیں؟",
        answerEn: "Dial *#06# on the phone to get the IMEI, then enter it into e-Gadgets app or DIRBS SMS service (8484).",
        answerUr: "فون سے *#06# ڈائل کر کے آئی ایم ای آئی معلوم کریں اور ای گیجٹس ایپ میں درج کر کے سٹیٹس چیک کریں۔"
      }
    ],
    aiQuestions: [
      "How to report a stolen mobile phone on e-Gadgets?",
      "What is the shopkeeper registration procedure on e-Gadgets?"
    ],
    trustMetadata: {
      officialSource: "Punjab Police e-Gadgets Portal",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v1.8.5",
      scope: "Punjab & Federal"
    }
  },

  {
    id: "app-police-khidmat",
    nameEn: "Police Khidmat / Service App (Punjab Police / Sindh Police)",
    nameUr: "پولیس خدمت ایپ / خدمت مرکز پورٹل",
    nameRoman: "Police Khidmat / Service App",
    category: "Police & Public Safety",
    purposeEn: "Unified public portal for scheduling appointments and availing 14+ public services including character certificates, driving licenses, and tenant registration.",
    purposeUr: "پولیس خدمت مراکز کی 14 سے زائد آن لائن سہولیات جیسے کریکٹر سرٹیفکیٹ، ڈرائیونگ لائسنس اور کرایہ دار رجسٹریشن کا پورٹل۔",
    purposeRoman: "Police Khidmat Markaz ki 14 se zyada online sahooliyat jaise character certificate, driving license aur tenent registration.",
    departmentEn: "Provincial Police Departments (Punjab, Sindh, KPK, ICT)",
    departmentUr: "صوبائی پولیس شعبہ جات (پنجاب، سندھ، کے پی کے، اسلام آباد)",
    officialDeveloper: "PITB / Provincial IT Boards",
    mainFeaturesEn: [
      "Online appointment booking for Police Khidmat Markaz to avoid queues",
      "Track status of Character Certificate, Employee Verification, and FIR copies",
      "Online Tenant Registration (Kirayedar Registration) for house owners",
      "Crime reporting and loss report generation (Mobile lost/CNIC lost)",
      "Driving License renewal & international driving permit booking"
    ],
    mainFeaturesUr: [
      "خدمت مرکز میں لمبی لائنوں سے بچنے کے لیے آن لائن اپائنٹمنٹ بکنگ",
      "کریکٹر سرٹیفکیٹ، ملازم کی تصدیق اور ایف آئی آر کاپی کی پیشرفت چیک کرنا",
      "مکان مالکان کے لیے آن لائن کرایہ دار رجسٹریشن",
      "موبائل یا شناختی کارڈ گمشدگی کی رپورٹ درج کرنا",
      "ڈرائیونگ لائسنس کی تجدید اور بین الاقوامی ڈرائیونگ پرمٹ کا اندراج"
    ],
    eligibilityEn: "All residents of Pakistan.",
    eligibilityUr: "پاکستان کے تمام رہائشی۔",
    supportedPlatforms: ["Android", "iOS", "Web Portal"],
    officialDownloadSource: "https://play.google.com/store/apps/details?id=com.pitb.khidmatmarkaz",
    officialWebsite: "https://khidmat.punjab.gov.pk",
    relatedServices: ["Police Character Certificate", "Tenant Verification", "Driving License Test Booking"],
    relatedGuides: [
      { id: "services-police-character", titleEn: "Police Character Certificate Guide" },
      { id: "services-driving-license", titleEn: "Driving License Process Guide" }
    ],
    relatedFaqs: [
      {
        questionEn: "Is tenant registration mandatory for landlords under law?",
        questionUr: "کیا کرایہ دار کی رجسٹریشن قانوناً لازمی ہے؟",
        answerEn: "Yes, under the Punjab Information of Tenants Act 2015, failing to register a tenant within 15 days is a punishable offense.",
        answerUr: "جی ہاں، پنجاب انفارمیشن آف ٹیننٹس ایکٹ 2015 کے تحت 15 دن میں اندراج نہ کروانا قابلِ تعزیر جرم ہے۔"
      }
    ],
    aiQuestions: [
      "How to apply for a Police Character Certificate through Police Khidmat App?",
      "What documents are needed for tenant registration on Police Khidmat App?"
    ],
    trustMetadata: {
      officialSource: "Provincial Police Service Portals",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v4.2.0",
      scope: "All Pakistan"
    }
  },

  {
    id: "app-nadra-pak-identity",
    nameEn: "NADRA Pak Identity App",
    nameUr: "نادرا پاک آئی ڈینٹٹی ایپ",
    nameRoman: "NADRA Pak Identity App",
    category: "Identity & Civil Records",
    purposeEn: "Official government biometrics app for online CNIC, NICOP, FRC, and Passport verification directly from smartphone using contactless fingerprint scanning.",
    purposeUr: "سمارٹ فون سے بائیو میٹرک فنگر پرنٹ سکیننگ کے ذریعے شناختی کارڈ (CNIC)، نائیکاپ، ایف آر سی اور پاسپورٹ کی آن لائن درخواست۔",
    purposeRoman: "Smartphone se biometric fingerprint scanning ke zariye CNIC, NICOP, FRC aur Passport ki online darkhwast.",
    departmentEn: "National Database & Registration Authority (NADRA)",
    departmentUr: "نیشنل ڈیٹا بیس اینڈ رجسٹریشن اتھارٹی (نادرا)",
    officialDeveloper: "NADRA Technologies Limited",
    mainFeaturesEn: [
      "Contactless phone camera biometric fingerprint scanning & ICAO photo capture",
      "Online CNIC / Smart Card renewal, modification, and reprint delivery to doorstep",
      "Family Registration Certificate (FRC) generation with family tree verification",
      "NICOP application for overseas Pakistanis",
      "Digital document uploading and NADRA fee e-payment (Debit/Credit/EasyPaisa/JazzCash)"
    ],
    mainFeaturesUr: [
      "فون کے کیمرے سے بغیر مشین بائیو میٹرک فنگر پرنٹ اور تصاویر کی تصدیق",
      "آن لائن شناختی کارڈ کی تجدید، تبدیلی اور گھر کی دہلیز پر ڈیلیوری",
      "فیملی رجسٹریشن سرٹیفکیٹ (FRC) کی آن لائن فراہمی",
      "بیرون ملک مقیم پاکستانیوں کے لیے نائیکاپ (NICOP) کا اندراج",
      "ڈیجیٹل دستاویزات کی اپلوڈنگ اور آن لائن فیس کی ادائیگی"
    ],
    eligibilityEn: "Pakistani citizens residing in Pakistan and overseas holding valid NADRA reference.",
    eligibilityUr: "پاکستان اور بیرونِ ملک مقیم تمام پاکستانی شہری۔",
    supportedPlatforms: ["Android", "iOS", "Web Portal"],
    officialDownloadSource: "https://play.google.com/store/apps/details?id=com.nadra.pakid",
    officialWebsite: "https://id.nadra.gov.pk",
    relatedServices: ["CNIC Renewal", "Family Registration Certificate (FRC)", "NICOP Application"],
    relatedGuides: [
      { id: "services-nadra", titleEn: "NADRA CNIC & FRC Step-by-Step Guide" }
    ],
    relatedFaqs: [
      {
        questionEn: "Can I renew my expired CNIC completely online using Pak Identity App?",
        questionUr: "کیا میں نادرا پاک آئی ڈینٹٹی ایپ کے ذریعے اپنا میعاد ختم شناختی کارڈ آن لائن ری نیو کر سکتا ہوں؟",
        answerEn: "Yes, provided there is no change in primary status requiring physical oath before a gazetted officer.",
        answerUr: "جی ہاں، اگر کسی بڑے ڈیٹا کے نام کی تبدیدی کا مسئلہ نہ ہو تو اپ ڈیلیوری گھر پر منگوا سکتے ہیں۔"
      }
    ],
    aiQuestions: [
      "How to capture fingerprints correctly using Pak Identity camera?",
      "What is the processing time for Executive vs Normal CNIC delivery via Pak Identity?"
    ],
    trustMetadata: {
      officialSource: "NADRA Official Portal (id.nadra.gov.pk)",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.0.1",
      scope: "Federal / Global"
    }
  },

  {
    id: "app-passport-dgip",
    nameEn: "Passports & Immigration e-Services",
    nameUr: "آن لائن پاسپورٹ پورٹل (ڈی جی آئی پی)",
    nameRoman: "Online Passport Portal (DGIP)",
    category: "Identity & Civil Records",
    purposeEn: "Official Federal Government portal for online Machine Readable Passport (MRP) and e-Passport renewals, fee payments, and status tracking.",
    purposeUr: "مشین ریڈ ایبل پاسپورٹ (MRP) اور ای پاسپورٹ کی آن لائن تجدید اور فیس کی ادائیگی کا سرکاری وفاقی پورٹل۔",
    purposeRoman: "Machine Readable Passport aur e-Passport ki online tajdeed aur fee ki adai ka sarkari portal.",
    departmentEn: "Directorate General of Immigration & Passports (DGIP), Ministry of Interior",
    departmentUr: "ڈائریکٹوریٹ جنرل آف امیگریشن اینڈ پاسپورٹس، وزارت داخلہ",
    officialDeveloper: "Directorate General of Immigration & Passports",
    mainFeaturesEn: [
      "Online Passport Renewal for expired passports (Normal, Urgent, Fast Track)",
      "Fee payment through 1Gigabit e-Payment gateway / e-Pay",
      "Live status tracking using Passport Application Tracking Number",
      "Home doorstep delivery across Pakistan and international missions"
    ],
    mainFeaturesUr: [
      "میعاد ختم پاسپورٹ کی آن لائن تجدید (نارمل، ارجنٹ، فاسٹ ٹریک)",
      "ای پے گیٹ وے کے ذریعے پاسپورٹ فیس کی آن لائن ادائیگی",
      "درخواست کا نامبر درج کر کے ریئل ٹائم سٹیٹس ٹریکنگ",
      "پاکستان اور بیرون ملک سفارت خانوں کے ذریعے ڈائریکٹ ہوم ڈیلیوری"
    ],
    eligibilityEn: "Pakistani citizens holding an existing Machine Readable Passport needing renewal.",
    eligibilityUr: "تمام پاکستانی شہری جن کے پاس پچھلا مشین ریڈ ایبل پاسپورٹ موجود ہو۔",
    supportedPlatforms: ["Web Portal", "Android"],
    officialDownloadSource: "https://onlinemrp.dgip.gov.pk",
    officialWebsite: "https://dgip.gov.pk",
    relatedServices: ["Passport Renewal", "Fast Track Passport Processing", "e-Passport Issuance"],
    relatedGuides: [
      { id: "services-passport", titleEn: "Pakistan Passport Application & Renewal Guide" }
    ],
    relatedFaqs: [
      {
        questionEn: "Can I apply for a brand-new first time passport online?",
        questionUr: "کیا پہلا نیا پاسپورٹ آن لائن بنوایا جا سکتا ہے؟",
        answerEn: "First-time passport applicants must visit the regional passport office or executive center for initial biometric capture.",
        answerUr: "پہلی بار پاسپورٹ بنوانے والے کو ابتدائی بائیو میٹرک کیپچر کے لیے پاسپورٹ دفتر جانا لازمی ہے۔"
      }
    ],
    aiQuestions: [
      "What documents are needed to renew a passport online via DGIP portal?",
      "What is the fast track passport fee structure?"
    ],
    trustMetadata: {
      officialSource: "Directorate General of Immigration & Passports Official Site",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v2.5.0",
      scope: "Federal / Global"
    }
  },

  {
    id: "app-epay-excise",
    nameEn: "e-Pay Punjab & Excise Smart Tax Apps",
    nameUr: "ای پے پنجاب اور ایکسائز اینڈ ٹیکسیشن ایپ",
    nameRoman: "e-Pay Punjab & Excise Smart Tax Apps",
    category: "Excise, Taxation & Revenue",
    purposeEn: "Official government mobile payment aggregator for vehicle token tax, property tax, vehicle transfer, and e-stamp paper generation.",
    purposeUr: "گاڑیوں کے ٹوکن ٹیکس، پراپرٹی ٹیکس، ملکیتی تبادلے اور ای اسٹامپ پیپر کی آن لائن ادائیگی کا واحد پورٹل۔",
    purposeRoman: "Gariyon ke token tax, property tax, malkiyati tabadle aur e-stamp paper ki online adai ka portal.",
    departmentEn: "Excise, Taxation & Narcotics Control Department & Finance Department",
    departmentUr: "محکمہ ایکسائز، ٹیکسیشن اینڈ نارکوٹکس کنٹرول و محکمہ مالیات",
    officialDeveloper: "Punjab Information Technology Board (PITB)",
    mainFeaturesEn: [
      "Instant Vehicle Verification (Chassis, Engine, Owner, Registration status)",
      "Online Token Tax payment with e-receipt generated instantly for traffic police",
      "Vehicle Ownership Transfer e-filing & Bio-metric appointment",
      "Property Tax and Urban Land Tax payment",
      "E-Stamp Paper generation for sales agreements, affidavits, and court deeds"
    ],
    mainFeaturesUr: [
      "گاڑی کی فوری آن لائن تصدیق (چیسس نمبر، انجن، مالکانہ معلومات)",
      "ٹوکن ٹیکس کی آن لائن ادائیگی اور ٹریفک پولیس کے لیے فوری ای رسیپٹ",
      "گاڑی کی منتقلی اور بائیو میٹرک تصدیق کی آن لائن فائلنگ",
      "پراپرٹی ٹیکس اور ارربن لینڈ ٹیکس کی آن لائن ادائیگی",
      "بیع نامہ، حلف نامہ اور عدالتی معاہدات کے لیے ای سٹامپ پیپر جاری کرنا"
    ],
    eligibilityEn: "Vehicle owners, property taxpayers, and citizens across Punjab.",
    eligibilityUr: "پنجاب کے تمام گاڑیوں اور جائیداد کے مالکان۔",
    supportedPlatforms: ["Android", "iOS", "Web Portal"],
    officialDownloadSource: "https://play.google.com/store/apps/details?id=pk.gov.pitb.epay",
    officialWebsite: "https://epay.punjab.gov.pk",
    relatedServices: ["Vehicle Token Tax Payment", "Vehicle Registration Verification", "E-Stamp Paper Issuance"],
    relatedGuides: [
      { id: "services-vehicle-verification", titleEn: "Vehicle Verification & Transfer Guide" }
    ],
    relatedFaqs: [
      {
        questionEn: "How do I show vehicle token tax payment proof to traffic police?",
        questionUr: "ٹریفک پولیس کو آن لائن ٹوکن ٹیکس کی ادائیگی کا ثبوت کیسے دکھایا جائے؟",
        answerEn: "Show the e-Pay digital PSID receipt or vehicle verification status on Excise portal directly on your mobile screen.",
        answerUr: "ای پے کی ڈیجیٹل ای پی ایس آئی ڈی رسیپٹ یا ایکسائز پورٹل پر گاڑی کا آن لائن سٹیٹس موبائل پر دکھایا جا سکتا ہے۔"
      }
    ],
    aiQuestions: [
      "How to pay vehicle token tax on e-Pay Punjab?",
      "How to verify vehicle owner details using registration number on e-Pay?"
    ],
    trustMetadata: {
      officialSource: "Excise & Taxation Department Official Portal",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.1.8",
      scope: "Punjab"
    }
  },

  {
    id: "app-digital-zameen-plra",
    nameEn: "PLRA Digital Zameen & Land Record App",
    nameUr: "ڈیجیٹل زمین ایپ (پنجاب لینڈ ریکارڈ اتھارٹی)",
    nameRoman: "Digital Zameen App (PLRA)",
    category: "Land Records & Housing",
    purposeEn: "Official Land Records Authority portal for viewing digital Fard (Ownership Certificate), mutations (Intiqal), and booking Arazi Record Center appointments.",
    purposeUr: "اراضی ریکارڈ سینٹر کی جانب سے فرد ملوکیت دیکھنے، انتقالِ اراضی اور سینٹر میں اپائنٹمنٹ بک کرنے کی سرکاری ایپ۔",
    purposeRoman: "Arazi Record Center ki taraf se Fard malkiyat dekhne, intiqal e arazi aur appointment booking ki sarkari app.",
    departmentEn: "Punjab Land Records Authority (PLRA)",
    departmentUr: "پنجاب لینڈ ریکارڈ اتھارٹی",
    officialDeveloper: "Punjab Land Records Authority",
    mainFeaturesEn: [
      "Search Land Ownership Records by CNIC, Khewat number, or Owner name",
      "Download official verifiable e-Fard for record, legal, or court purpose",
      "Track status of Property Mutation (Intiqal) online",
      "Online Appointment Booking for Arazi Record Center (ARC) to avoid delays"
    ],
    mainFeaturesUr: [
      "شناختی کارڈ نمبر، کھیوٹ یا نام سے زمین کے مالکانہ ریکارڈ کی تلاش",
      "سرکاری تصدیق شدہ ای-فرد (Fard) برائے ریکارڈ یا برائے ضمانت ڈاؤن لوڈ کرنا",
      "انتقالِ اراضی (Mutation) کی پیشرفت کا آن لائن جائزہ",
      "اراضی ریکارڈ سینٹر کے لیے آن لائن ٹائم کی بکنگ"
    ],
    eligibilityEn: "All land owners and buyers in Punjab.",
    eligibilityUr: "پنجاب میں تمام زمین کے مالکان اور خریداران۔",
    supportedPlatforms: ["Android", "iOS", "Web Portal"],
    officialDownloadSource: "https://play.google.com/store/apps/details?id=pk.gov.punjab.plra.digitalzameen",
    officialWebsite: "https://www.punjab-zameen.gov.pk",
    relatedServices: ["Land Fard Issuance", "Property Mutation Tracking", "Arazi Record Center Booking"],
    relatedGuides: [
      { id: "services-fard-land-record", titleEn: "Land Record & Fard Verification Guide" }
    ],
    relatedFaqs: [
      {
        questionEn: "Does an e-Fard downloaded from Digital Zameen app hold legal value?",
        questionUr: "کیا ڈیجیٹل زمین ایپ سے ڈاؤن لوڈ کی گئی ای-فرد قانونی حیثیت رکھتی ہے؟",
        answerEn: "Yes, e-Fards bearing official QR codes issued by PLRA are legally valid for identification, banking, and official record verification.",
        answerUr: "جی ہاں، پی ایل آر اے کی کیو آر کوڈ یافتہ ای-فرد تمام قانونی و بینکنگ مقاصد کے لیے تسلیم شدہ ہے۔"
      }
    ],
    aiQuestions: [
      "How to obtain an e-Fard online using PLRA Digital Zameen?",
      "What is the procedure for property mutation (Intiqal) tracking?"
    ],
    trustMetadata: {
      officialSource: "Punjab Land Records Authority Official Site",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v2.0.4",
      scope: "Punjab"
    }
  },

  {
    id: "app-rescue-1122",
    nameEn: "Rescue 1122 Mobile Emergency App",
    nameUr: "ریسکیو 1122 موبائل ایمرجنسی ایپ",
    nameRoman: "Rescue 1122 Mobile Emergency App",
    category: "Emergency & Disaster Services",
    purposeEn: "Emergency dispatch application providing instant one-tap ambulance, fire brigade, flood rescue, and motor-bike rescue response nationwide.",
    purposeUr: "ایک کلک سے فوری ایمبولینس، فائر برگیڈ، ڈوبنے یا حادثاتی ایمرجنسی ریسکیو اور موٹر بائیک ریسکیو طلب کرنے کی ایپ۔",
    purposeRoman: "Ek click se fouri ambulance, fire brigade aur accident rescue talab karne ki app.",
    departmentEn: "Emergency Services Department (Rescue 1122)",
    departmentUr: "محکمہ ایمرجنسی سروسز (ریسکیو 1122)",
    officialDeveloper: "Rescue 1122 & PITB",
    mainFeaturesEn: [
      "Direct GPS-based emergency dispatch without typing address",
      "Medical emergency, road accident, fire, and disaster rescue options",
      "Live ambulance tracker allowing family to monitor response vehicle movement",
      "First aid guidelines and CPR voice instructions"
    ],
    mainFeaturesUr: [
      "بغیر ایڈریس لکھے جی پی ایس کی مدد سے ایمرجنسی ریسکیو ٹیم کی روانگی",
      "طبی ایمرجنسی، روڈ ایکسیڈنٹ، آتشزدگی اور ڈیزاسٹر ریسکیو کے اختیارات",
      "ایمبولینس کی لائیو لوکیشن اور پہنچنے کے وقت کی ٹریکنگ",
      "ابتدائی طبی امداد (First Aid) کی رہنمائی اور رہنمائی گائیڈز"
    ],
    eligibilityEn: "Available to all citizens across coverage areas in Pakistan.",
    eligibilityUr: "تمام شہریوں کے لیے ہر ایمرجنسی میں دستیاب۔",
    supportedPlatforms: ["Android", "iOS"],
    officialDownloadSource: "https://play.google.com/store/apps/details?id=pk.gov.pitb.rescue1122",
    officialWebsite: "https://rescue.gov.pk",
    relatedServices: ["Emergency Ambulance Service", "Fire Brigade Request", "Motorbike Rescue Responder"],
    relatedGuides: [
      { id: "fir-guide", titleEn: "Accident Procedure & Legal Formalities" }
    ],
    relatedFaqs: [
      {
        questionEn: "Are Rescue 1122 ambulance services free of charge?",
        questionUr: "کیا ریسکیو 1122 کی ایمبولینس سروس بالکل مفت ہے؟",
        answerEn: "Yes, Rescue 1122 is 100% free government emergency service financed by tax revenues.",
        answerUr: "جی ہاں، ریسکیو 1122 تمام ایمرجنسیز میں سو فیصد بلا معاوضہ سرکاری خدمات فراہم کرتی ہے۔"
      }
    ],
    aiQuestions: [
      "When should I call Rescue 1122 vs Police 15?",
      "How to request an emergency motorbike responder in congested areas?"
    ],
    trustMetadata: {
      officialSource: "Emergency Services Department Official Portal",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v2.2.0",
      scope: "Punjab, KPK, GB, AJK, Balochistan, ICT"
    }
  },

  {
    id: "app-sehat-sahulat",
    nameEn: "Sehat Sahulat & Sehat Card Portal",
    nameUr: "صحت سہولت پروگرام ایپ (صحت کارڈ)",
    nameRoman: "Sehat Sahulat & Sehat Card Portal",
    category: "Health & Social Welfare",
    purposeEn: "Official health insurance app enabling citizens to check household eligibility, search panel hospitals, and track free indoor medical treatment limits.",
    purposeUr: "صحت کارڈ کی اہلیت کی جانچ، ایلمنٹ ہسپتالوں کی تلاش اور مفت علاج کے بیلنس کا آن لائن جائزہ۔",
    purposeRoman: "Sehat Card ki ahliyat ki janch, panel hospitals ki talash aur free ilaj ke balance ka khata.",
    departmentEn: "Ministry of National Health Services & Provincial Health Departments",
    departmentUr: "وزارتِ قومی صحت اور صوبائی شعبہ جاتِ صحت",
    officialDeveloper: "State Life Insurance & PITB",
    mainFeaturesEn: [
      "SMS & App based CNIC eligibility check for Sehat Sahulat Card",
      "Directory of 1,100+ government and private empaneled hospitals across Pakistan",
      "Coverage record tracking up to PKR 1,000,000 per family per year for indoor treatment",
      "Treatment history, admission logs, and hospital feedback mechanism"
    ],
    mainFeaturesUr: [
      "شناختی کارڈ کے ذریعے صحت کارڈ کی اہلیت کی فوری چیکنگ",
      "پاکستان بھر کے 1100 سے زائد نجی و سرکاری پینل ہسپتالوں کی ڈائریکٹری",
      "خاندان کے سالانہ 10 لاکھ روپے تک کے مفت علاج کی تفصیلات",
      "ہسپتال میں داخلے کے ریکارڈ اور علاج سے متعلق شکایات کا اندارج"
    ],
    eligibilityEn: "All resident families holding valid NADRA CNIC in enrolled provinces/regions.",
    eligibilityUr: "نادرا شناختی کارڈ رکھنے والے تمام رجسٹرڈ خاندان۔",
    supportedPlatforms: ["Android", "iOS", "Web Portal"],
    officialDownloadSource: "https://play.google.com/store/apps/details?id=pk.gov.sehatsahulat",
    officialWebsite: "https://www.pmhealthprogram.gov.pk",
    relatedServices: ["Sehat Card Eligibility Check", "Empaneled Hospital Search"],
    relatedGuides: [
      { id: "services-sehat-card", titleEn: "Sehat Sahulat Card Complete User Guide" }
    ],
    relatedFaqs: [
      {
        questionEn: "What documents are required when visiting a panel hospital for Sehat Card treatment?",
        questionUr: "صحت کارڈ کے علاج کے لیے پینل ہسپتال جاتے وقت کون سے دستاویزات ساتھ لے جانا ضروری ہیں؟",
        answerEn: "Original CNIC of the patient and CNIC/B-Form of family members are required at the hospital Sehat Sahulat counter.",
        answerUr: "مریض کا اصل شناختی کارڈ اور خاندانی سربراہ کے ساتھ رشتہ ظاہر کرنے کے لیے نادرا بی فارم یا شناختی کارڈ۔"
      }
    ],
    aiQuestions: [
      "How to check Sehat Card eligibility via SMS to 8500 or 9999?",
      "What diseases and surgeries are covered under Sehat Sahulat Program?"
    ],
    trustMetadata: {
      officialSource: "Ministry of National Health Services Portal",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v1.9.2",
      scope: "All Pakistan"
    }
  },

  {
    id: "app-citizen-portal-pcp",
    nameEn: "Pakistan Citizen Portal (PCP)",
    nameUr: "پاکستان سٹیزن پورٹل (پی سی پی)",
    nameRoman: "Pakistan Citizen Portal (PCP)",
    category: "Public Grievances & Ombudsman",
    purposeEn: "Official Prime Minister's Delivery Unit (PMDU) complaint resolution system connecting citizens directly with 9,000+ government offices across Pakistan.",
    purposeUr: "عوام کے مسائل کے حل کے لیے وزیراعظم ڈیلیوری یونٹ (PMDU) کا مرکزی شکایات پورٹل جو 9000 سے زائد سرکاری دفاتر سے منسلک ہے۔",
    purposeRoman: "Awam ke masail ke hal ke liye Prime Minister Delivery Unit (PMDU) ka markazi complaint portal.",
    departmentEn: "Prime Minister's Delivery Unit (PMDU), Prime Minister Office Islamabad",
    departmentUr: "پرائم منسٹر ڈیلیوری یونٹ، وزیراعظم آفس اسلام آباد",
    officialDeveloper: "National Information Technology Board (NITB)",
    mainFeaturesEn: [
      "File complaints against federal, provincial, municipal, and police departments",
      "Track real-time complaint status and assigned officer responses",
      "Re-open complaint options if citizen is unsatisfied with resolution quality",
      "Special guidance categories for Overseas Pakistanis, Women, and Persons with Disabilities"
    ],
    mainFeaturesUr: [
      "وفاقی، صوبائی، بلدیاتی اور پولیس شعبہ جات کے خلاف آن لائن شکایت کا اندراج",
      "شکایت پر کارروائی اور مقررہ افسران کی پیشرفت کی ریئل ٹائم ٹریکنگ",
      "اگر حل سے مطمئن نہ ہوں تو شکایت کو دوبارہ کھولنے کا اختیار",
      "بیرونِ ملک مقیم پاکستانیوں اور خواتین کے لیے خصوصی ترجیحی سیل"
    ],
    eligibilityEn: "All Pakistani citizens residing inland or overseas.",
    eligibilityUr: "پاکستان اور بیرونِ ملک مقیم تمام پاکستانی شہری۔",
    supportedPlatforms: ["Android", "iOS", "Web Portal"],
    officialDownloadSource: "https://play.google.com/store/apps/details?id=com.pakistan.citizenportal",
    officialWebsite: "https://web.citizenportal.gov.pk",
    relatedServices: ["Public Complaint Filing", "Government Corruption Escalation", "Municipal Grievance"],
    relatedGuides: [
      { id: "services-citizen-portal", titleEn: "How to File Complaints on Pakistan Citizen Portal" }
    ],
    relatedFaqs: [
      {
        questionEn: "What happens if a government officer fails to resolve a PCP complaint in time?",
        questionUr: "اگر کوئی سرکاری افسر پاکستان سٹیزن پورٹل پر مقررہ وقت میں شکایت حل نہ کرے تو کیا ہوتا ہے؟",
        answerEn: "The complaint is automatically escalated to the superior officer or Secretary of the department with an administrative query.",
        answerUr: "شکایت خودکار طور پر اعلیٰ افسر یا محکمے کے سیکرٹری کو کارروائی کے لیے منتقل ہو جاتی ہے۔"
      }
    ],
    aiQuestions: [
      "How to write an effective complaint on Pakistan Citizen Portal?",
      "Can I report police misbehavior on Citizen Portal?"
    ],
    trustMetadata: {
      officialSource: "PMDU Official Federal Portal",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v4.0.0",
      scope: "Federal / Provincial"
    }
  },

  {
    id: "app-tax-asaan-fbr",
    nameEn: "Tax Asaan App (FBR Income Tax Portal)",
    nameUr: "ٹیکس آسان ایپ (ایف بی آر)",
    nameRoman: "Tax Asaan App (FBR)",
    category: "Excise, Taxation & Revenue",
    purposeEn: "Official Federal Board of Revenue app for filing simple income tax returns, NTN registration, checking Active Taxpayer List (ATL) status.",
    purposeUr: "ایف بی آر کی جانب سے انکم ٹیکس گوشوارے جمع کروانے، این ٹی این کی تیاری اور ایکٹو ٹیکس دہندہ (ATL) کی جانچ کی ایپ۔",
    purposeRoman: "FBR ki taraf se income tax returns jama karwane, NTN aur ATL status check karne ki app.",
    departmentEn: "Federal Board of Revenue (FBR)",
    departmentUr: "فیڈرل بورڈ آف ریونیو (ایف بی آر)",
    officialDeveloper: "PRAL (Pakistan Revenue Automation Limited)",
    mainFeaturesEn: [
      "Instant Active Taxpayer List (ATL) status verification via CNIC",
      "Simplified Income Tax Return filing for salaried individuals",
      "New NTN / Iris profile creation",
      "Tax CPR (Computerized Payment Receipt) verification and challan generation"
    ],
    mainFeaturesUr: [
      "شناختی کارڈ کے ذریعے ایکٹو ٹیکس پیئر لسٹ (ATL) میں نام کی جانچ",
      "تنخواہ دار افراد کے لیے آسان انکم ٹیکس ریٹرن فائلنگ",
      "نیا این ٹی این (NTN) اور آئرش پروپائل کا فوری اندراج",
      "ٹیکس چالان کی تیاری اور سی پی آر تصدیق"
    ],
    eligibilityEn: "All income tax filers, salaried workers, and businessmen in Pakistan.",
    eligibilityUr: "پاکستان میں تمام نوکری پیشہ، کاروباری افراد اور ٹیکس دہندگان۔",
    supportedPlatforms: ["Android", "iOS", "Web Portal"],
    officialDownloadSource: "https://play.google.com/store/apps/details?id=pk.gov.fbr.taxasaan",
    officialWebsite: "https://iris.fbr.gov.pk",
    relatedServices: ["NTN Registration", "Income Tax Filing", "ATL Status Check"],
    relatedGuides: [
      { id: "services-tax-return", titleEn: "FBR Income Tax Filer & ATL Guide" }
    ],
    relatedFaqs: [
      {
        questionEn: "What are the benefits of being in FBR Active Taxpayer List (ATL)?",
        questionUr: "ایف بی آر کی ایکٹو ٹیکس پیئر لسٹ (ATL) میں شامل ہونے کے کیا فوائد ہیں؟",
        answerEn: "Active taxpayers pay half withholding tax rates on property transactions, vehicle registration, and banking cash withdrawals.",
        answerUr: "ایکٹو ٹیکس دہندگان کو گاڑیوں کی خرید، پراپرٹی تبادلے اور بینک ٹرانزیکشنز پر آدھا وِد ہولڈنگ ٹیکس دینا پڑتا ہے۔"
      }
    ],
    aiQuestions: [
      "How to become an Active Taxpayer (Filer) using Tax Asaan App?",
      "How to check ATL status via SMS to 9966?"
    ],
    trustMetadata: {
      officialSource: "Federal Board of Revenue Official Site",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v2.8.1",
      scope: "Federal"
    }
  },

  {
    id: "app-taleem-ghar",
    nameEn: "Taleem Ghar & e-Learn Education Apps",
    nameUr: "تعلیم گھر اور ای لرن پورٹل",
    nameRoman: "Taleem Ghar & e-Learn Education Apps",
    category: "Education & Learning",
    purposeEn: "Official government digital education app offering video lectures, digitized textbooks, and science simulations for Grades 1 to 12.",
    purposeUr: "محکمہ تعلیم کی جانب سے پہلی تا بارہویں جماعت کے طلبا کے لیے ویڈیو لیکچرز اور ٹیکسٹ بکس کا سرکاری آن لائن پلیٹ فارم۔",
    purposeRoman: "Pehli se barhvin jamat ke talba ke liye video lectures aur digital books ka sarkari platform.",
    departmentEn: "School Education Department & PITB",
    departmentUr: "محکمہ سکول ایجوکیشن اور پی آئی ٹی بی",
    officialDeveloper: "Punjab Information Technology Board (PITB)",
    mainFeaturesEn: [
      "Complete digitized curriculum textbooks from Grade 1 to 12 (Matric & FSc)",
      "High-definition video lectures mapped with PCTB curriculum",
      "Interactive science simulations and self-assessment quizzes",
      "Teacher training modules and lesson plans"
    ],
    mainFeaturesUr: [
      "پہلی سے بارہویں جماعت کی نصابی کتب کا آن لائن ویکٹر پی ڈی ایف ورژن",
      "پنجاب کریکلم ٹیکسٹ بک بورڈ کے عین مطابق ایچ ڈی ویڈیو اسباق",
      "سائنس مضامین کے لیے اینیمیٹڈ تجربات اور مشقی کوئز",
      "اساتذہ کی تربیت کے لیے گائیڈز اور لیسن پلان"
    ],
    eligibilityEn: "Free access for all students, teachers, and parents in Pakistan.",
    eligibilityUr: "تمام طلبا، اساتذہ اور والدین کے لیے بلامعاوضہ۔",
    supportedPlatforms: ["Android", "Web Portal"],
    officialDownloadSource: "https://play.google.com/store/apps/details?id=com.pitb.taleemghar",
    officialWebsite: "https://elearn.punjab.gov.pk",
    relatedServices: ["Digitized Textbooks", "Matric/FSc Video Lectures"],
    relatedGuides: [
      { id: "services-education-scholarships", titleEn: "Government Scholarships & Educational Services" }
    ],
    relatedFaqs: [
      {
        questionEn: "Are all books on e-Learn portal aligned with official board exams?",
        questionUr: "کیا ای لرن ایپ پر تمام کتب بورڈ امتحان کے نصاب کے مطابق ہیں؟",
        answerEn: "Yes, all contents are approved by the Punjab Curriculum and Textbook Board (PCTB).",
        answerUr: "جی ہاں، تمام مواد پنجاب کریکلم ٹیکسٹ بک بورڈ سے سو فیصد تصدیق شدہ ہے۔"
      }
    ],
    aiQuestions: [
      "How to access PCTB textbook PDFs free on e-Learn?",
      "Which grades are covered on Taleem Ghar app?"
    ],
    trustMetadata: {
      officialSource: "School Education Department Official Site",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v2.1.2",
      scope: "Punjab & Federal"
    }
  }
];
