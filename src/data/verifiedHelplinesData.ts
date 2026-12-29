export interface VerifiedHelpline {
  id: string;
  departmentEn: string;
  departmentUr: string;
  departmentRoman: string;
  purposeEn: string;
  purposeUr: string;
  purposeRoman: string;
  officialNumber: string;
  alternativeNumbers?: string[];
  availabilityEn: string;
  availabilityUr: string;
  coverageAreaEn: string;
  coverageAreaUr: string;
  whenToCallEn: string[];
  whenToCallUr: string[];
  whatInfoReadyEn: string[];
  whatInfoReadyUr: string[];
  relatedGuideId?: string;
  relatedGuideTitleEn?: string;
  aiQuestions: string[];
  trustMetadata: {
    officialSource: string;
    lastVerifiedDate: string;
    lastUpdatedDate: string;
    versionNumber: string;
    scope: string;
  };
}

export const verifiedHelplinesData: VerifiedHelpline[] = [
  {
    id: "helpline-police-15",
    departmentEn: "Pakistan Police Emergency Command Center",
    departmentUr: "پولیس ایمرجنسی پکار 15 کنٹرول روم",
    departmentRoman: "Police Emergency Pukar 15 Control Room",
    purposeEn: "24/7 nationwide emergency police assistance for reporting active crimes, robberies, accidents, threats, or requiring immediate police dispatch.",
    purposeUr: "سنگین جرائم، ڈکیتی، حادثات، دھمکیوں یا پولیس نفری کی فوری طلب کے لیے 24 گھنٹے مفت ایمرجنسی نمبر۔",
    purposeRoman: "Sangeen jaraim, dacoity, hadsat, dhamkiyon ya police nafri ki fouri talab ke liye 24 ghanter helpline.",
    officialNumber: "15",
    alternativeNumbers: ["042-111-15-15-15 (Lahore)", "021-99212652 (Karachi)"],
    availabilityEn: "24 Hours / 7 Days a Week (Free Call)",
    availabilityUr: "24 گھنٹے / 7 دن (مفت کال)",
    coverageAreaEn: "All Pakistan (Provincial & ICT Police Forces)",
    coverageAreaUr: "تمام پاکستان (اسلام آباد اور تمام صوبائی پولیس)",
    whenToCallEn: [
      "Immediate crime in progress (Robbery, Burglary, Assault, Kidnapping)",
      "Road traffic accidents requiring police report or traffic clearance",
      "Suspicious activity or unattended baggage in public places",
      "Domestic violence or imminent personal safety threat"
    ],
    whenToCallUr: [
      "جرائم کی صورت میں (ڈکیتی، چوری، حراست، تشدد، اغوا)",
      "روڈ ایکسیڈنٹ جس میں قانونی رپورٹ یا روڈ کلئیرنس درکار ہو",
      "عوامی مقامات پر مشکوک سرگرمی یا لاوارث سامان",
      "گھریلو تشدد یا ذاتی حفاظت کو فوری خطرہ"
    ],
    whatInfoReadyEn: [
      "Exact current location with landmark, street number, and city",
      "Nature of emergency and number of persons involved or injured",
      "Vehicle registration numbers or suspect physical descriptions if seen",
      "Your caller name and active callback phone number"
    ],
    whatInfoReadyUr: [
      "مشہور مقام، گلی نمبر اور شہر کے ساتھ اپنا لائیو ایڈریس",
      "ایمرجنسی کی نوعیت اور متاثرہ یا ملوث افراد کی تعداد",
      "مشکوک گاڑی کا نمبر یا ملزمان کا حلیہ",
      "آپ کا اپنا نام اور کال بیک کے لیے فعال نمبر"
    ],
    relatedGuideId: "fir-guide",
    relatedGuideTitleEn: "Filing an FIR in Pakistan",
    aiQuestions: [
      "What happens when I dial 15 emergency police helpline?",
      "Can I report a crime on 15 anonymously?"
    ],
    trustMetadata: {
      officialSource: "Provincial Police Headquarters & ICT Command",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v15.0.0",
      scope: "All Pakistan"
    }
  },

  {
    id: "helpline-rescue-1122",
    departmentEn: "Emergency Services Department (Rescue 1122)",
    departmentUr: "محکمہ ایمرجنسی سروسز (ریسکیو 1122)",
    departmentRoman: "Rescue 1122 Emergency Services",
    purposeEn: "National 24/7 emergency medical response, ambulance, fire brigade, building collapse, and flood rescue helpline.",
    purposeUr: "میڈیکل ایمرجنسی، مفت ایمبولینس، فائر برگیڈ اور زلزلے یا سیلاب کی ریسکیو کالز کے لیے 24 گھنٹے مفت ہیلپ لائن۔",
    purposeRoman: "Medical emergency, free ambulance, fire brigade aur rescue calls ke liye 24 ghante helpline.",
    officialNumber: "1122",
    availabilityEn: "24 Hours / 7 Days a Week (Free Toll-Free)",
    availabilityUr: "24 گھنٹے / 7 دن (ٹول فری)",
    coverageAreaEn: "Punjab, KPK, GB, AJK, Balochistan, ICT",
    coverageAreaUr: "پنجاب، کے پی کے، گلگت بلتستان، آزاد کشمیر، بلوچستان، اسلام آباد",
    whenToCallEn: [
      "Severe medical emergencies (Heart attack, stroke, unconsciousness, heavy bleeding)",
      "Road traffic crash requiring immediate patient extraction and ambulance",
      "Fire outbreak in residential, commercial, or industrial building",
      "Drowning incident, building collapse, or hazardous gas leak"
    ],
    whenToCallUr: [
      "شدید طبی ایمرجنسی (ہارٹ اٹیک، فالج، بے ہوشی، شدید خون بہنا)",
      "روڈ ایکسیڈنٹ جس میں مریض کو ایمبولینس منتقل کرنا ہو",
      "گھر، دکان یا فیکٹری میں آتشزدگی کا واقعہ",
      "ڈوبنے کا واقعہ، عمارت گرنا یا زہریلی گیس کا اخراج"
    ],
    whatInfoReadyEn: [
      "Exact site location and landmark for rapid navigation",
      "Condition of patient/victim (Breathing/Conscious/Injured)",
      "Type of fire or hazard involved (Electrical, Chemical, Gas)"
    ],
    whatInfoReadyUr: [
      "گاڑی کی تیزی سے منتقلی کے لیے واضح ایڈریس اور قریبی مشہور نشان",
      "مریض یا متاثرہ شخص کی حالت (سانس/ہوش/زخمی)",
      "آگ کی قسم (بجلی، کیمیکل یا گیس)"
    ],
    relatedGuideId: "fir-guide",
    relatedGuideTitleEn: "Accident Procedure & Emergency Rights",
    aiQuestions: [
      "Is Rescue 1122 ambulance service free of charge?",
      "How to request Rescue 1122 motorbike responder in narrow streets?"
    ],
    trustMetadata: {
      officialSource: "Emergency Services Department Portal (rescue.gov.pk)",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v1122.1.0",
      scope: "Multi-Provincial"
    }
  },

  {
    id: "helpline-nadra-1717",
    departmentEn: "National Database & Registration Authority (NADRA)",
    departmentUr: "نیشنل ڈیٹا بیس اینڈ رجسٹریشن اتھارٹی (نادرا)",
    departmentRoman: "National Database & Registration Authority (NADRA)",
    purposeEn: "Official helpline for CNIC status tracking, Pak Identity app assistance, B-Form queries, and complaint logging.",
    purposeUr: "شناختی کارڈ کے سٹیٹس، نادرا دفاتر کی معلومات، پاک آئی ڈینٹٹی ایپ سپورٹ اور نادرا شکایت کے اندراج کی ہیلپ لائن۔",
    purposeRoman: "CNIC status tracking, Pak Identity app assistance aur NADRA complaint helpline.",
    officialNumber: "1717",
    alternativeNumbers: ["051-111-786-100", "+92-51-111-786-100 (Overseas)"],
    availabilityEn: "24 Hours / 7 Days a Week",
    availabilityUr: "24 گھنٹے / 7 دن",
    coverageAreaEn: "All Pakistan & Overseas Pakistanis",
    coverageAreaUr: "تمام پاکستان اور بیرونِ ملک مقیم پاکستانی",
    whenToCallEn: [
      "Tracking CNIC / Smart Card / FRC delivery status",
      "Biometric verification issues or finger scanning errors on Pak Identity app",
      "Reporting lost CNIC or registering blocking request",
      "Reporting staff misconduct or illegal fee demands at NADRA centers"
    ],
    whenToCallUr: [
      "شناختی کارڈ، بی فارم یا ایف آر سی کی ہوم ڈیلیوری کا سٹیٹس چیک کرنا",
      "پاک آئی ڈینٹٹی ایپ پر بائیو میٹرک یا فنگر پرنٹ کی خرابی",
      "گمشدہ شناختی کارڈ بلاک کروانا",
      "نادرا سینٹر پر رشوت یا نامناسب رویے کی شکایت"
    ],
    whatInfoReadyEn: [
      "13-digit CNIC number or 11-digit NADRA Application Tracking ID",
      "Applicant Name, Father's CNIC, and registered Mobile Number"
    ],
    whatInfoReadyUr: [
      "13 ہندسوں کا شناختی کارڈ نمبر یا 11 ہندسوں کی نادرا درخواست ٹریکنگ آئی ڈی",
      "درخواست دہندہ کا نام اور رجسٹرڈ موبائل نمبر"
    ],
    relatedGuideId: "services-nadra",
    relatedGuideTitleEn: "NADRA CNIC & FRC Complete Guide",
    aiQuestions: [
      "How to check CNIC application status via SMS to 8300 or 1717?",
      "What is the procedure if NADRA system rejects my fingerprints?"
    ],
    trustMetadata: {
      officialSource: "NADRA Official Toll-Free Helpline (id.nadra.gov.pk)",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v1717.0.0",
      scope: "Federal / Global"
    }
  },

  {
    id: "helpline-passport-0800",
    departmentEn: "Directorate General of Immigration & Passports (DGIP)",
    departmentUr: "ڈائریکٹوریٹ جنرل آف امیگریشن اینڈ پاسپورٹس",
    departmentRoman: "DGIP Passport Helpline",
    purposeEn: "Official government helpline for Machine Readable Passport (MRP) tracking, fast-track processing inquiries, and regional office appointments.",
    purposeUr: "پاسپورٹ کی تجدید، ارجنٹ اور فاسٹ ٹریک پروسیسنگ کی معلومات اور آن لائن اسٹیٹس کی ہیلپ لائن۔",
    purposeRoman: "Passport status tracking, urgent processing inquiry aur passport office helpline.",
    officialNumber: "0800-34477",
    alternativeNumbers: ["051-9107011", "051-9107012"],
    availabilityEn: "Monday to Friday: 8:00 AM – 4:00 PM",
    availabilityUr: "پیر تا جمعہ: صبح 8 بجے سے شام 4 بجے تک",
    coverageAreaEn: "All Pakistan & Foreign Missions",
    coverageAreaUr: "تمام پاکستان اور بیرونی سفارت خانے",
    whenToCallEn: [
      "Inquiring delayed passport delivery beyond promised date",
      "Fast Track passport appointment queries",
      "Fee refund or portal payment technical glitches"
    ],
    whenToCallUr: [
      "مقررہ تاریخ کے بعد پاسپورٹ ملنے میں تاخیر کی شکایت",
      "فاسٹ ٹریک پاسپورٹ اپائنٹمنٹ سے متعلق معلومات",
      "آن لائن پورٹل پر فیس کٹنے اور چالان نہ بننے کی فنی خرابی"
    ],
    whatInfoReadyEn: [
      "Passport Application Tracking Token Number (e.g. LHR-12345678)",
      "Applicant CNIC number"
    ],
    whatInfoReadyUr: [
      "پاسپورٹ ٹوکن نمبر اور شناختی کارڈ نمبر"
    ],
    relatedGuideId: "services-passport",
    relatedGuideTitleEn: "Passport Application & Renewal Guide",
    aiQuestions: [
      "How to track passport status online via DGIP tracking portal?",
      "What to do if passport is delayed past the delivery date?"
    ],
    trustMetadata: {
      officialSource: "Directorate General of Immigration & Passports Portal",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v1.4.0",
      scope: "Federal"
    }
  },

  {
    id: "helpline-fia-cybercrime-1991",
    departmentEn: "FIA Cyber Crime Wing (NR3C)",
    departmentUr: "ایف آئی اے سائبر کرائم ونگ (NR3C)",
    departmentRoman: "FIA Cyber Crime Wing NR3C",
    purposeEn: "Official Federal Investigation Agency helpline for reporting online financial fraud, blackmailing, unauthorized social media hacking, and harassment.",
    purposeUr: "آن لائن مالیاتی فراڈ، بلیک میلنگ، سوشل میڈیا ہیکنگ اور ہراسانی کی شکایات کے اندراج کے لیے ایف آئی اے کی سرکاری ہیلپ لائن۔",
    purposeRoman: "Online fraud, blackmailing, social media hacking aur harassment ki complaint helpline.",
    officialNumber: "1991",
    alternativeNumbers: ["051-9106384", "051-111-342-342"],
    availabilityEn: "24 Hours / 7 Days a Week",
    availabilityUr: "24 گھنٹے / 7 دن",
    coverageAreaEn: "All Pakistan",
    coverageAreaUr: "تمام پاکستان",
    whenToCallEn: [
      "Online banking, JazzCash, or EasyPaisa OTP fraud and unauthorized money transfers",
      "Blackmailing using manipulated photos or video extortion on social media",
      "Hacking of Facebook, WhatsApp, Instagram, or email accounts",
      "Identity theft and fake social media profiles"
    ],
    whatInfoReadyEn: [
      "Bank transaction SMS, fraudulent account number, or JazzCash TRX ID",
      "Screenshots of threat messages, phone numbers, or fraudulent profile URLs",
      "Complainant original CNIC and written timeline of event"
    ],
    whatInfoReadyUr: [
      "بینک ٹرانزیکشن کی ایس ایم ایس ہسٹری، فراڈ اکاؤنٹ نمبر یا ٹرانزیکشن آئی ڈی",
      "بلیک میلنگ کے پیغامات یا فراڈ لنک کے سکرین شاٹس",
      "درخواست دہندہ کا اصل شناختی کارڈ"
    ],
    whenToCallUr: [
      "آن لائن بینکنگ، جاز کیش یا ایزی پیسہ کے ذریعے دھوکہ دہی اور رقم کا فراڈ",
      "سوشل میڈیا پر قابلِ اعتراض تصاوبر سے بلیک میلنگ یا ہراسانی",
      "واٹس ایپ، فیس بک یا ای میل کا ہیک ہونا",
      "جعلی فیس بک پروپائل یا نام کا غلط استعمال"
    ],
    relatedGuideId: "fir-guide",
    relatedGuideTitleEn: "Filing Cybercrime Complaint with FIA",
    aiQuestions: [
      "How to file an online cybercrime complaint on FIA NR3C web portal?",
      "What steps to take immediately if bank account money is scammed?"
    ],
    trustMetadata: {
      officialSource: "Federal Investigation Agency Cybercrime Portal (complaint.fia.gov.pk)",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v1991.2.0",
      scope: "Federal"
    }
  },

  {
    id: "helpline-women-1099",
    departmentEn: "Ministry of Human Rights & Women Protection Cell",
    departmentUr: "وزارتِ انسانی حقوق و خواتین تحفّظ سیل",
    departmentRoman: "Ministry of Human Rights Helpline",
    purposeEn: "Free legal aid and emergency intervention helpline for women, human rights violations, domestic abuse, and legal support.",
    purposeUr: "خواتین پر تشدد، گھریلو بدسلوکی، مفت قانونی امداد اور انسانی حقوق کی خلاف ورزی کی فوری ہیلپ لائن۔",
    purposeRoman: "Khawateen par tashaddud, muft qanooni imdad aur human rights helpline.",
    officialNumber: "1099",
    alternativeNumbers: ["0800-13518 (Punjab Women Protection Authority)"],
    availabilityEn: "24 Hours / 7 Days a Week (Free Toll-Free)",
    availabilityUr: "24 گھنٹے / 7 دن (ٹول فری)",
    coverageAreaEn: "All Pakistan",
    coverageAreaUr: "تمام پاکستان",
    whenToCallEn: [
      "Domestic physical or psychological abuse against women and children",
      "Forced marriages, inheritance denial, or workplace harassment",
      "Requirement for free government legal representative (State Advocate)"
    ],
    whenToCallUr: [
      "خواتین یا بچوں پر گھریلو یا جسمانی تشدد",
      "زبردستی شادی، وراثت سے محرومی یا ورک پلیس ہراسانی",
      "مفت سرکاری وکیل یا قانونی امداد کی ضرورت"
    ],
    whatInfoReadyEn: [
      "CNIC or caller contact details",
      "Location and details of victim requiring immediate safe shelter or legal advice"
    ],
    whatInfoReadyUr: [
      "شناختی کارڈ یا رابطہ کی معلومات",
      "متاثرہ خاتون کا پتہ اور قانونی ضرورت کی تفصیل"
    ],
    relatedGuideId: "fir-guide",
    relatedGuideTitleEn: "Women Legal Rights & Domestic Violence Protections",
    aiQuestions: [
      "What free legal services are provided under Ministry of Human Rights 1099 helpline?",
      "How does Punjab Women Protection Authority rescue domestic abuse victims?"
    ],
    trustMetadata: {
      officialSource: "Ministry of Human Rights Official Portal (mohr.gov.pk)",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v1099.1.0",
      scope: "Federal / Provincial"
    }
  },

  {
    id: "helpline-punjab-1787",
    departmentEn: "Inspector General Police (IGP) Complaint Center 1787",
    departmentUr: "آئی جی پنجاب پولیس 1787 شکایت مرکز",
    departmentRoman: "IGP Police Complaint Center 1787",
    purposeEn: "Direct oversight complaint helpline against police officers for non-registration of FIR, investigation bias, extortion, or illegal detention.",
    purposeUr: "تھانے میں ایف آئی آر کا اندراج نہ ہونے، پولیس کی بدعنوانی، ناجائز حراست یا غیر منصفانہ تفتیش کی براہِ راست شکایت کا مرکز۔",
    purposeRoman: "FIR na darj hone, police badunwani aur illeagal detention ki direct complaint helpline.",
    officialNumber: "1787",
    availabilityEn: "24 Hours / 7 Days a Week",
    availabilityUr: "24 گھنٹے / 7 دن",
    coverageAreaEn: "Punjab Province",
    coverageAreaUr: "صوبہ پنجاب",
    whenToCallEn: [
      "Police station refusing to register genuine FIR despite cognizable offense",
      "Police demanding bribe or illegal gratification for investigation",
      "Illegal detention of citizen in private torture cell or police station without remand",
      "Delay or biased investigation by Investigating Officer (IO)"
    ],
    whenToCallUr: [
      "تھانہ جاکر جائز درخواست پر ایف آئی آر درج نہ کی جا رہی ہو",
      "تفتیشی افسر کی جانب سے رشوت کا مطالبہ",
      "بغیر کسی قانونی آرڈر کے غیر قانونی حراست میں رکھنا",
      "تفتیش میں عدم شفافیت یا جانبداری"
    ],
    whatInfoReadyEn: [
      "Name of Police Station and District",
      "Name or rank of Police Officer/IO against whom complaint is filed",
      "Diary number / Application submission receipt if available"
    ],
    whatInfoReadyUr: [
      "تھانے کا نام اور ضلع",
      "متعلقہ پولیس افسر يا تفتیشی کا نام",
      "تھانے میں جمع کروائی گئی درخواست کی ڈائری رسیپٹ کا نمبر"
    ],
    relatedGuideId: "fir-guide",
    relatedGuideTitleEn: "Remedies when Police refuse to file FIR (Section 22-A / 1787)",
    aiQuestions: [
      "How to file a complaint against police on IGP 1787 center?",
      "What action is taken if a police station refuses to record FIR?"
    ],
    trustMetadata: {
      officialSource: "Punjab Police Official Central Command (punjabpolice.gov.pk)",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v1787.3.0",
      scope: "Punjab"
    }
  },

  {
    id: "helpline-motorway-130",
    departmentEn: "National Highways & Motorway Police (NHMP)",
    departmentUr: "نیشنل ہائی ویز اینڈ موٹروے پولیس (130)",
    departmentRoman: "National Highways & Motorway Police 130",
    purposeEn: "24/7 motorway travel emergency assistance, vehicle breakdown repair dispatch, fog updates, and accident response on M-1 to M-16 & GT Road.",
    purposeUr: "موٹروے اور قومی شاہراہوں پر گاڑی کی خرابی، حادثات، دھند اور ٹریفک ہیلپ کے لیے 24 گھنٹے ایمرجنسی سروس۔",
    purposeRoman: "Motorway aur GT Road par gari kharabi, accident aur fog updates ki helpline.",
    officialNumber: "130",
    availabilityEn: "24 Hours / 7 Days a Week (Free Toll-Free)",
    availabilityUr: "24 گھنٹے / 7 دن (ٹول فری)",
    coverageAreaEn: "All Motorways and National Highways across Pakistan",
    coverageAreaUr: "پاکستان کی تمام موٹرویز اور قومی شاہراہیں",
    whenToCallEn: [
      "Vehicle mechanical breakdown, flat tire, or fuel empty on motorway",
      "Medical emergency or accident on national highways",
      "Road closures, protest blockades, or heavy fog visibility inquiries"
    ],
    whenToCallUr: [
      "موٹروے پر گاڑی کی تકનીکی خرابی، ٹائر پنکچر یا پیٹرول ختم ہونا",
      "ہائی وے پر ایکسیڈنٹ یا طبی ہنگامی ضرورت",
      "شدید دھند، سڑک کی بندش یا ٹریفک روٹ کی معلومات"
    ],
    whatInfoReadyEn: [
      "Motorway route name (e.g., M-2 Lahore-Islamabad) and nearest Pillar Milestone kilometer number",
      "Vehicle model, color, and registration plate"
    ],
    whatInfoReadyUr: [
      "موٹروے کا نام (مثلاً ایم 2) اور قریبی روڈ کے کنارے لگے کلومیٹر پلر کا نمبر",
      "گاڑی کا رنگ اور رجسٹریشن نمبر"
    ],
    relatedGuideId: "traffic-rules",
    relatedGuideTitleEn: "Motorway Laws & Traffic Fine Rules",
    aiQuestions: [
      "What emergency help does Motorway Police 130 provide for broken vehicles?",
      "How to check live fog or road blockage updates before travel?"
    ],
    trustMetadata: {
      officialSource: "National Highways & Motorway Police Portal (nhmp.gov.pk)",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v130.1.0",
      scope: "Federal"
    }
  },

  {
    id: "helpline-wafaqi-mohtasib-1055",
    departmentEn: "Wafaqi Mohtasib (Federal Ombudsman Secretariat)",
    departmentUr: "وفاقی محتسب اعلیٰ پاکستان (1055)",
    departmentRoman: "Wafaqi Mohtasib Federal Ombudsman",
    purposeEn: "Free dispute resolution helpline against maladministration, arbitrary delays, or corruption in 180+ Federal Departments (SNGPL, LESCO, WAPDA, NADRA, Passports, PTCL).",
    purposeUr: "وفاقی اداروں (نادرا، پاسپورٹ، بجلی، گیس، پی ٹی سی ایل) کی بدعنوانی، تاخیر اور بے جا ہراسانی کے خلاف مفت آئینی شکایت کا آئینی ادارہ۔",
    purposeRoman: "Federal departments ki badunwani aur delay ke khilaf muft ombudsman helpline.",
    officialNumber: "1055",
    alternativeNumbers: ["051-9217211"],
    availabilityEn: "Monday to Friday: 8:00 AM – 4:00 PM",
    availabilityUr: "پیر تا جمعہ: صبح 8 بجے سے شام 4 بجے تک",
    coverageAreaEn: "All Federal Jurisdictions in Pakistan",
    coverageAreaUr: "پاکستان بھر کے وفاقی محکمے",
    whenToCallEn: [
      "Excessive gas/electricity bill correction delays by DISCOs / SNGPL",
      "Unjustified denial of pension, G.P. Fund, or government employee dues",
      "Systemic delays in NADRA CNIC or Passport delivery exceeding 6 months"
    ],
    whenToCallUr: [
      "بجلی یا گیس کے اوور بلنگ کی درستگی میں محکمے کی مسلسل ٹال مٹول",
      "ریٹائرڈ سرکاری ملازمین کی پینشن یا جی پی فنڈ کی روک تھام",
      "نادرا یا پاسپورٹ کی بے جا التوا کی شکایات"
    ],
    whatInfoReadyEn: [
      "Complainant CNIC number",
      "Department reference, consumer bill reference number, or previous written representation copy"
    ],
    whatInfoReadyUr: [
      "شناختی کارڈ نمبر",
      "محکمے کا موصول شدہ یوٹیلٹی بل ریفرنس یا جمع کروائی گئی خط و کتابت کا ثبوت"
    ],
    relatedGuideId: "services-citizen-portal",
    relatedGuideTitleEn: "Filing Case with Wafaqi Mohtasib",
    aiQuestions: [
      "What power does Wafaqi Mohtasib have over DISCOs and gas utility companies?",
      "Is hiring a lawyer required to present a case at Wafaqi Mohtasib?"
    ],
    trustMetadata: {
      officialSource: "Wafaqi Mohtasib Secretariat Portal (mohtasib.gov.pk)",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v1055.0.0",
      scope: "Federal"
    }
  }
];
