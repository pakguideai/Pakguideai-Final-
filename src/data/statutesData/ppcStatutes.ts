import { LegalStatute } from "../legalDatabase";

// Chapter boundary definitions for PPC 1860
export const ppcChapters = [
  { name: "Chapter I: Introduction", start: 1, end: 5, category: "laws" },
  { name: "Chapter II: General Explanations", start: 6, end: 52, category: "laws" },
  { name: "Chapter III: Of Punishments", start: 53, end: 75, category: "court" },
  { name: "Chapter IV: General Exceptions", start: 76, end: 106, category: "court" },
  { name: "Chapter V: Of Abetment", start: 107, end: 120, category: "laws" },
  { name: "Chapter V-A: Criminal Conspiracy", start: 121, end: 122, category: "laws" },
  { name: "Chapter VI: Of Offences Against the State", start: 123, end: 130, category: "laws" },
  { name: "Chapter VII: Of Offences Relating to the Armed Forces", start: 131, end: 140, category: "laws" },
  { name: "Chapter VIII: Of Offences Against the Public Tranquillity", start: 141, end: 160, category: "police" },
  { name: "Chapter IX: Of Offences By or Relating to Public Servants", start: 161, end: 171, category: "police" },
  { name: "Chapter IX-A: Of Offences Relating to Elections", start: 172, end: 173, category: "services" },
  { name: "Chapter X: Of Contempts of the Lawful Authority of Public Servants", start: 174, end: 190, category: "court" },
  { name: "Chapter XI: Of False Evidence and Offences Against Public Justice", start: 191, end: 229, category: "court" },
  { name: "Chapter XII: Of Offences Relating to Coin and Government Stamps", start: 230, end: 263, category: "laws" },
  { name: "Chapter XIII: Of Offences Relating to Weights and Measures", start: 264, end: 267, category: "services" },
  { name: "Chapter XIV: Of Offences Affecting Public Health, Safety and Morals", start: 268, end: 294, category: "services" },
  { name: "Chapter XV: Of Offences Relating to Religion", start: 295, end: 298, category: "laws" },
  { name: "Chapter XVI: Of Offences Affecting the Human Body", start: 299, end: 338, category: "laws" },
  { name: "Chapter XVII: Of Offences Against Property", start: 378, end: 462, category: "laws" },
  { name: "Chapter XVIII: Of Offences Relating to Documents and Property Marks", start: 463, end: 489, category: "laws" },
  { name: "Chapter XIX: Of the Criminal Breach of Contracts of Service", start: 490, end: 492, category: "laws" },
  { name: "Chapter XX: Of Offences Relating to Marriage", start: 493, end: 498, category: "laws" },
  { name: "Chapter XXI: Of Defamation", start: 499, end: 502, category: "laws" },
  { name: "Chapter XXII: Of Criminal Intimidation, Insult and Annoyance", start: 503, end: 510, category: "police" },
  { name: "Chapter XXIII: Of Attempts to Commit Offences", start: 511, end: 511, category: "court" },
];

export const chapterTranslationsPpc: { [key: string]: string } = {
  "Chapter I: Introduction": "باب ۱: تعارف",
  "Chapter II: General Explanations": "باب ۲: عمومی وضاحتیں",
  "Chapter III: Of Punishments": "باب ۳: سزاؤں کے متعلق",
  "Chapter IV: General Exceptions": "باب ۴: عمومی مستثنیات",
  "Chapter V: Of Abetment": "باب ۵: اعانت کے متعلق",
  "Chapter V-A: Criminal Conspiracy": "باب ۵-الف: مجرمانہ سازش",
  "Chapter VI: Of Offences Against the State": "باب ۶: ریاست کے خلاف جرائم",
  "Chapter VII: Of Offences Relating to the Armed Forces": "باب ۷: مسلح افواج سے متعلق جرائم",
  "Chapter VIII: Of Offences Against the Public Tranquillity": "باب ۸: عوامی امن و امان کے خلاف جرائم",
  "Chapter IX: Of Offences By or Relating to Public Servants": "باب ۹: سرکاری ملازمین سے متعلق جرائم",
  "Chapter IX-A: Of Offences Relating to Elections": "باب ۹-الف: انتخابات سے متعلق جرائم",
  "Chapter X: Of Contempts of the Lawful Authority of Public Servants": "باب ۱۰: سرکاری ملازمین کی قانونی اتھارٹی کی توہین",
  "Chapter XI: Of False Evidence and Offences Against Public Justice": "باب ۱۱: جھوٹی گواہی اور عوامی انصاف کے خلاف جرائم",
  "Chapter XII: Of Offences Relating to Coin and Government Stamps": "باب ۱۲: سکوں اور سرکاری ٹکٹوں سے متعلق جرائم",
  "Chapter XIII: Of Offences Relating to Weights and Measures": "باب ۱۳: ناپ تول سے متعلق جرائم",
  "Chapter XIV: Of Offences Affecting Public Health, Safety and Morals": "باب ۱۴: عوامی صحت، حفاظت اور اخلاقیات کو متاثر کرنے والے جرائم",
  "Chapter XV: Of Offences Relating to Religion": "باب ۱۵: مذہب سے متعلق جرائم",
  "Chapter XVI: Of Offences Affecting the Human Body": "باب ۱۶: انسانی جسم کو متاثر کرنے والے جرائم",
  "Chapter XVII: Of Offences Against Property": "باب ۱۷: جائیداد کے خلاف جرائم",
  "Chapter XVIII: Of Offences Relating to Documents and Property Marks": "باب ۱۸: دستاویزات اور املاک کے نشانات سے متعلق جرائم",
  "Chapter XIX: Of the Criminal Breach of Contracts of Service": "باب ۱۹: ملازمت کے معاہدوں کی مجرمانہ خلاف ورزی",
  "Chapter XX: Of Offences Relating to Marriage": "باب ۲۰: شادی سے متعلق جرائم",
  "Chapter XXI: Of Defamation": "باب ۲۱: ہتکِ عزت کے متعلق",
  "Chapter XXII: Of Criminal Intimidation, Insult and Annoyance": "باب ۲۲: مجرمانہ دھمکی، توہین اور پریشانی",
  "Chapter XXIII: Of Attempts to Commit Offences": "باب ۲۳: جرائم کے ارتکاب کی کوششیں",
};

// Specialized PPC Sections with full legal text, explanations, amendments, key points, MCQs, and cross-linking
export const specializedPpcData: { [key: string]: Partial<LegalStatute> } = {
  "182": {
    actName: "Pakistan Penal Code 1860",
    actNameUr: "تعزیراتِ پاکستان ۱۸۶۰",
    actNameRomanUr: "Tazirat-e-Pakistan 1860",
    section: "Section 182",
    sectionUr: "دفعہ 182",
    sectionRomanUr: "Dafa 182",
    title: "False Information with Intent to Cause Public Servant to Use Lawful Power to Injury of Another Person",
    titleUr: "کسی دوسرے شخص کو نقصان پہنچانے کے لیے سرکاری ملازم کو جھوٹی اطلاع دینا",
    titleRomanUr: "Jhuti Ittila Dena Police Ya Sarkari Afsar Ko",
    purpose: "To penalize malicious complainants who lodge fake FIRs, register bogus complaints, or waste police and judicial resources.",
    purposeUr: "جھوٹی ایف آئی آر درج کروانے، بدنیتی پر مبنی شکایات درج کرنے اور پولیس و عدالتی وقت ضائع کرنے والوں کو سزا دینا۔",
    purposeRomanUr: "Jhooti FIR aur bogus shikayat darj karwane walon ko saza dena.",
    legalText: "Whoever gives to any public servant any information which he knows or believes to be false, intending thereby to cause, or knowing it to be likely that he will thereby cause, such public servant to use his lawful power to the injury or annoyance of any person, shall be punished with imprisonment of either description for a term which may extend to six months, or with fine which may extend to three thousand rupees, or with both.",
    legalTextUr: "جو کوئی کسی سرکاری ملازم کو ایسی اطلاع دے جس کے بارے میں وہ جانتا یا یقین رکھتا ہو کہ وہ جھوٹی ہے، اس نیت سے کہ وہ سرکاری ملازم کو کسی شخص کے نقصان یا پریشانی کے لیے اپنا قانونی اختیار استعمال کرنے پر مجبور کرے، تو اسے چھ ماہ تک کی قید، یا تین ہزار روپے تک جرمانہ، یا دونوں سزائیں دی جائیں گی۔",
    description: "Penalizes filing false police reports, bogus FIRs, or misguiding state officials.",
    descriptionUr: "پولیس کو جھوٹی اطلاق دینے، جعلی ایف آئی آر درج کرانے یا سرکاری افسران کو گمراہ کرنے کی سزا۔",
    descriptionRomanUr: "Police ko jhooti report dena ya bogus FIR karwane ki qanooni saza.",
    punishment: "Imprisonment up to 6 months, or fine up to Rs. 3,000, or both.",
    punishmentUr: "چھ ماہ تک قید، یا تین ہزار روپے تک جرمانہ، یا دونوں۔",
    bailable: true,
    cognizable: false,
    compoundable: true,
    keyPoints: [
      "Protects innocent citizens from malicious prosecution and fake criminal charges.",
      "Requires proof that the complainant knowingly provided false information.",
      "Police can initiate proceedings under Section 195 CrPC upon court order."
    ],
    keyPointsUr: [
      "بے گناہ شہریوں کو جھوٹے مقدمات اور بدنیتی پر مبنی کارروائی سے بچاتا ہے۔",
      "اس بات کا ثبوت لازمی ہے کہ مدعی نے جانتے بوجھتے جھوٹی اطلاع دی۔",
      "پولیس ضابطہ فوجداری کی دفعہ 195 کے تحت عدالتی اجازت سے اقدام کرتی ہے۔"
    ],
    importantNotes: [
      "Courts strictly scrutinize Section 182 complaints to prevent police misuse against genuine victims whose cases were cancelled."
    ],
    relatedSections: ["crpc-sec-154", "crpc-sec-195", "crpc-sec-173"],
    relatedGuides: ["fir-guide", "police-investigation"],
    relatedCourtProcedure: "Proceedings are initiated by written complaint of the public servant or superior court under Section 195 CrPC before a magistrate.",
    relatedCourtProcedureUr: "کارروائی ضابطہ فوجداری کی دفعہ 195 کے تحت مجسٹریٹ کے سامنے سرکاری ملازم کی تحریری شکایت پر شروع کی جاتی ہے۔",
    relatedPolicePracticalWork: "When an FIR is found to be false during investigation (Kharja Report), the Investigating Officer submits a calendar under Section 182 PPC.",
    relatedPolicePracticalWorkUr: "جب تفتیش کے دوران ایف آئی آر جھوٹی ثابت ہو (خارجہ رپورٹ)، تو تفتیشی افسر دفعہ 182 کے تحت کلنڈر پیش کرتا ہے۔",
    officialSourceReference: "Pakistan Penal Code 1860, Act XLV of 1860, Section 182.",
    applicableScope: "Whole of Pakistan",
    applicableScopeUr: "پورا پاکستان",
    version: "2026.1",
    lastVerified: "2026-03-01",
    lastUpdated: "2026-01-15",
    keywords: [
      "section 182 ppc", "false information police", "jhooti fir saza", "bogus complaint",
      "دفعہ 182 پی پی سی", "جھوٹی اطلاع", "خارجہ رپورٹ"
    ],
    amendments: [
      {
        version: "v1.2",
        date: "2023-05-10",
        summary: "Enhanced fine limits and strict procedural checks against police misuse against genuine victims.",
        summaryUr: "جرمانے کی حد میں اضافہ اور سچے متاثرین کے خلاف پولیس کے غلط استعمال کو روکنے کی شق۔"
      }
    ]
  },

  "302": {
    actName: "Pakistan Penal Code 1860",
    actNameUr: "تعزیراتِ پاکستان ۱۸۶۰",
    actNameRomanUr: "Tazirat-e-Pakistan 1860",
    section: "Section 302",
    sectionUr: "دفعہ 302",
    sectionRomanUr: "Dafa 302",
    title: "Punishment of Qatl-i-Amd (Premeditated Murder)",
    titleUr: "قتلِ عمد کی سزا (دانستہ شدید قتل)",
    titleRomanUr: "Saza-e-Qatl-i-Amd (Jaan Boojh Kar Qatl)",
    purpose: "To provide statutory punishment for intentional murder (Qatl-i-Amd) under both Islamic jurisprudence (Qisas) and state laws (Ta'zir).",
    purposeUr: "قصاص اور تعزیر کے تحت دانستہ قتل کی قانونی سزا مقرر کرنا۔",
    purposeRomanUr: "Jaan boojh kar qatl karne ki Shari aur mulki saza mutaiyan karna.",
    legalText: "Whoever commits Qatl-i-Amd shall be punished with death as Qisas; or punished with death or imprisonment for life as Ta'zir having regard to the facts and circumstances of the case, or punished with imprisonment of either description for a term which may extend to twenty-five years where according to the injunctions of Islam the punishment of Qisas is not applicable.",
    legalTextUr: "جو کوئی قتلِ عمد کا ارتکاب کرے اسے بطور قصاص سزائے موت دی جائے گی؛ یا مقدمے کے حقائق کو مدنظر رکھتے ہوئے بطور تعزیر سزائے موت یا عمر قید دی جائے گی؛ یا جہاں اسلامی احکامات کے مطابق قصاص لاگو نہ ہو وہاں 25 سال تک کی قید دی جائے گی۔",
    description: "Governs intentional murder. Prescribes the death penalty, life imprisonment, or 25 years rigorous imprisonment alongside Diyat liabilities.",
    descriptionUr: "دانستہ قتل کا قانون۔ سزائے موت، عمر قید یا 25 سال قید اور دیت کی ادائیگی کی سزا۔",
    descriptionRomanUr: "Jaan boojh kar qatl ki saza: maut, umar qaid ya 25 saal qaid aur diyat.",
    punishment: "Death penalty, life imprisonment, or up to 25 years imprisonment with fine and liability of Diyat.",
    punishmentUr: "سزائے موت، عمر قید، یا 25 سال تک قید مع جرمانہ اور دیت۔",
    bailable: false,
    cognizable: true,
    compoundable: true,
    keyPoints: [
      "Qatl-i-Amd requires proof of intent (Niyyat) and knowledge that the act causes death.",
      "Punishment can be Qisas (equal retaliation) or Ta'zir (discretionary state punishment).",
      "Heirs of the deceased (Wali) can forgive or compromise (Sulh) under Section 309/310 PPC, except in Anti-Terrorism cases or honor killings."
    ],
    keyPointsUr: [
      "قتلِ عمد کے لیے نیت اور اس بات کا علم ثابت ہونا ضروری ہے کہ اس عمل سے موت واقع ہوگی۔",
      "سزا قصاص یا تعزیر کی صورت میں ہو سکتی ہے۔",
      "مقتول کے شرعی ورثاء دفعہ 309/310 کے تحت معاف یا صلح کر سکتے ہیں، سواۓ دہشت گردی اور غیرت کے نام پر قتل کے۔"
    ],
    importantNotes: [
      "Under Section 311 PPC, courts retain discretionary powers to punish the offender with life imprisonment even if heirs forgive, in cases of Fasad-fil-Arz or honor killing."
    ],
    relatedSections: ["ppc-sec-299", "ppc-sec-300", "ppc-sec-309", "ppc-sec-310", "ppc-sec-311", "crpc-sec-154", "crpc-sec-167", "crpc-sec-173", "qso-art-17", "qso-art-71"],
    relatedGuides: ["fir-guide", "police-investigation", "arrest", "court-process"],
    relatedCourtProcedure: "Exclusively triable by the Court of Sessions. Bail is strictly governed under prohibitory clauses of Section 497 CrPC.",
    relatedCourtProcedureUr: "صرف سیشن کورٹ میں ٹرائل ہوتا ہے۔ ضمانت ضابطہ فوجداری کی دفعہ 497 کی ممنوعہ شق کے تحت کنٹرول ہوتی ہے۔",
    relatedPolicePracticalWork: "Police must conduct immediate crime scene preservation, prepare Inquest Report (Form 25.35), send body for autopsy, and collect forensic medical evidence.",
    relatedPolicePracticalWorkUr: "پولیس فوری طور پر موقعِ واردات کو محفوظ کرتی ہے، فردِ سورتِ حال (انکویسٹ رپورٹ) تیار کرتی ہے، لاش کا پوسٹمارٹم کرواتی ہے اور فارنزک شواہد اکٹھے کرتی ہے۔",
    officialSourceReference: "Pakistan Penal Code 1860, Section 302 (Amended by Criminal Law Second Amendment Act 1997 & Act XLIII of 2016).",
    applicableScope: "Whole of Pakistan",
    applicableScopeUr: "پورا پاکستان",
    version: "2026.2",
    lastVerified: "2026-03-01",
    lastUpdated: "2026-03-01",
    keywords: [
      "section 302 ppc", "qatl i amd", "murder penalty pakistan", "saza e maut",
      "دفعہ 302 پی پی سی", "قتل عمد", "سزائے موت", "قصاص و تعزیر"
    ],
    amendments: [
      {
        version: "Criminal Law Amendment Act 2016",
        date: "2016-10-07",
        summary: "Barred full compromise in honor killing cases; mandatory life imprisonment as Ta'zir under Section 311 PPC even if heirs forgive.",
        summaryUr: "غیرت کے نام پر قتل کے مقدمات میں مکمل صلح پر پابندی؛ ورثاء کے معاف کرنے کے باوجود دفعہ 311 کے تحت لازمی عمر قید۔"
      }
    ]
  },

  "324": {
    actName: "Pakistan Penal Code 1860",
    actNameUr: "تعزیراتِ پاکستان ۱۸۶۰",
    actNameRomanUr: "Tazirat-e-Pakistan 1860",
    section: "Section 324",
    sectionUr: "دفعہ 324",
    sectionRomanUr: "Dafa 324",
    title: "Attempt to Commit Qatl-i-Amd (Attempted Murder)",
    titleUr: "اقدامِ قتلِ عمد (قتل کرنے کی کوشش)",
    titleRomanUr: "Iqdam-e-Qatl-i-Amd (Qatl Ki Koshish)",
    purpose: "To penalize actions done with the intention of causing death, even if the victim survives.",
    purposeUr: "قتل کی نیت سے کیے گئے اقدامات کی سزا دینا، چاہے متاثرہ شخص زندہ بچ جائے۔",
    purposeRomanUr: "Qatl ki niyat se attack karne ki saza dena.",
    legalText: "Whoever does any act with such intention or knowledge, and under such circumstances that, if he by that act caused death, he would be guilty of Qatl-i-Amd, shall be punished with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine, and, if hurt is caused to any person by such act, the offender shall also be liable to the punishment provided for the hurt caused.",
    legalTextUr: "جو کوئی ایسی نیت یا علم کے ساتھ اور ایسے حالات میں کوئی عمل کرے کہ اگر وہ اس عمل سے موت کا سبب بنتا تو وہ قتلِ عمد کا مرتکب ہوتا، اسے دس سال تک قید اور جرمانے کی سزا دی جائے گی، اور اگر اس عمل سے کسی شخص کو چوٹ پہنچے تو اسے اس چوٹ کی مقررہ سزا (ارش یا ضمان) بھی بھگتنی ہوگی۔",
    description: "Attempted murder offense. Imprisonment up to 10 years plus financial liability (Arsh/Daman) for bodily injury.",
    descriptionUr: "اقدامِ قتل کا جرم۔ 10 سال تک قید اور جسمانی چوٹ کے معاوضے (ارش/دمن) کی ادائیگی۔",
    descriptionRomanUr: "Iqdam-e-qatl ka jurm. 10 saal tak qaid aur Arsh/Daman ki adai.",
    punishment: "Imprisonment up to 10 years, fine, and liability to Arsh or Daman for hurts.",
    punishmentUr: "دس سال تک قید، جرمانہ، اور چوٹوں کا ارش یا دمن۔",
    bailable: false,
    cognizable: true,
    compoundable: true,
    keyPoints: [
      "Direct intention or weapon lethal capability must be established.",
      "If firearm or sharp weapon causes injury, medical medico-legal certificate (MLC) determines additional hurt sections (e.g. 337-F, 337-A).",
      "Non-bailable offense falling under Section 497 CrPC prohibitory clause if life-threatening injury is caused."
    ],
    keyPointsUr: [
      "براہِ راست نیت یا مہلک ہتھیار کا استعمال ثابت ہونا ضروری ہے۔",
      "اگر آتشیں یا دھار دار اسلحہ سے چوٹ آئے تو میڈیکل سرٹیفکیٹ (MLC) کے تحت اضافی دفعات لگتی ہیں۔",
      "جان لیوا چوٹ کی صورت میں ناقبلِ ضمانت جرم ہے۔"
    ],
    importantNotes: [
      "Compromise is permissible between the victim and offender with court permission under Section 345 CrPC."
    ],
    relatedSections: ["ppc-sec-302", "ppc-sec-337F", "ppc-sec-337A", "crpc-sec-154", "crpc-sec-497"],
    relatedGuides: ["fir-guide", "police-investigation", "bail"],
    officialSourceReference: "Pakistan Penal Code 1860, Section 324.",
    applicableScope: "Whole of Pakistan",
    applicableScopeUr: "پورا پاکستان",
    version: "2026.1",
    lastVerified: "2026-03-01",
    lastUpdated: "2026-01-10",
    keywords: [
      "section 324 ppc", "attempted murder", "iqdam e qatl", "attempt to commit murder",
      "دفعہ 324 پی پی سی", "اقدام قتل", "قتل کی کوشش"
    ],
    amendments: [
      {
        version: "v1.1",
        date: "2022-01-15",
        summary: "Enhanced fine limits and clarity on Arsh/Daman hurt assessment procedures in attempted murder trials.",
        summaryUr: "اقدامِ قتل کے مقدمات میں ارش و دمن کے تعین اور جرمانے کی حدود کی وضاحت۔"
      }
    ]
  },

  "376": {
    actName: "Pakistan Penal Code 1860",
    actNameUr: "تعزیراتِ پاکستان ۱۸۶۰",
    actNameRomanUr: "Tazirat-e-Pakistan 1860",
    section: "Section 376",
    sectionUr: "دفعہ 376",
    sectionRomanUr: "Dafa 376",
    title: "Punishment for Rape (Zina-bil-Jabr)",
    titleUr: "زنا بالجبر (جنسی زیادتی) کی سزا",
    titleRomanUr: "Saza-e-Zina-bil-Jabr (Sexual Assault / Rape)",
    purpose: "To strictly penalize sexual assault, gang rape, and sexual violence with severe statutory sentences.",
    purposeUr: "جنسی زیادتی، اجتماعی جنسی تشدد اور جنسی جرائم پر سخت ترین قانونی سزائیں عائد کرنا۔",
    purposeRomanUr: "Jinsi ziyati aur gang rape par sakht tareen qanooni saza dena.",
    legalText: "Whoever commits rape shall be punished with death or imprisonment of either description for a term which shall not be less than ten years nor more than twenty-five years and shall also be liable to fine; and where rape is committed by two or more persons in furtherance of common intention, each person shall be punished with death or imprisonment for life.",
    legalTextUr: "جو کوئی زنا بالجبر کا ارتکاب کرے اسے سزائے موت یا کم از کم ۱۰ سال اور زیادہ سے زیادہ ۲۵ سال قید اور جرمانے کی سزا دی جائے گی؛ اور جہاں دو یا زیادہ افراد مل کر یہ جرم کریں (اجتماعی زیادتی)، ان میں سے ہر ایک کو سزائے موت یا عمر قید کی سزا دی جائے گی۔",
    description: "Strict punishment for rape and gang rape. Penalty ranges from 10 to 25 years imprisonment, life imprisonment, or death.",
    descriptionUr: "زیادتی اور اجتماعی زیادتی کی سخت سزا۔ ۱۰ سے ۲۵ سال قید، عمر قید یا سزائے موت۔",
    descriptionRomanUr: "Ziyati aur gang rape ki saza: 10 se 25 saal qaid, umar qaid ya maut.",
    punishment: "Death, life imprisonment, or 10 to 25 years imprisonment with fine.",
    punishmentUr: "سزائے موت، عمر قید، یا ۱۰ سے ۲۵ سال قید مع جرمانہ۔",
    bailable: false,
    cognizable: true,
    compoundable: false,
    keyPoints: [
      "Strictly non-bailable and non-compoundable (no compromise allowed).",
      "Mandatory forensic DNA sampling and medical examination under Anti-Rape Act 2021.",
      "Trial must be held in Special Sex Offenses Courts in camera (private proceedings)."
    ],
    keyPointsUr: [
      "مکمل طور پر ناقابلِ ضمانت اور ناقابلِ راضی نامہ جرم۔",
      "اینٹی ریپ ایکٹ 2021 کے تحت باقاعدہ ڈی این اے (DNA) اور میڈیکل معائنہ لازمی ہے۔",
      "ٹرائل خصوصی اینٹی ریپ عدالتوں میں ان کیمرہ (بند کمرہ) ہوتا ہے۔"
    ],
    importantNotes: [
      "Two-finger test during medical examination is strictly banned and illegal under Supreme Court rulings."
    ],
    relatedSections: ["ppc-sec-375", "qso-art-164", "crpc-sec-164"],
    relatedGuides: ["fir-guide", "police-investigation", "court-process"],
    officialSourceReference: "Anti-Rape (Trial and Investigation) Act 2021 & PPC Section 376 Amendment.",
    applicableScope: "Whole of Pakistan",
    applicableScopeUr: "پورا پاکستان",
    version: "2026.1",
    lastVerified: "2026-03-01",
    lastUpdated: "2026-02-15",
    keywords: [
      "section 376 ppc", "rape penalty pakistan", "anti rape act 2021", "zina bil jabr",
      "دفعہ 376 پی پی سی", "زنا بالجبر", "اینٹی ریپ ایکٹ"
    ],
    amendments: [
      {
        version: "Anti-Rape Act 2021",
        date: "2021-12-15",
        summary: "Established special courts, fast-track 45-day trials, anti-rape offender register, and mandatory DNA profiling within 6 hours.",
        summaryUr: "خصوصی عدالتوں کا قیام، 45 روز میں فاسٹ ٹریک ٹرائل، اور 6 گھنٹے میں لازمی ڈی این اے کی شق۔"
      }
    ]
  },

  "379": {
    actName: "Pakistan Penal Code 1860",
    actNameUr: "تعزیراتِ پاکستان ۱۸۶۰",
    actNameRomanUr: "Tazirat-e-Pakistan 1860",
    section: "Section 379",
    sectionUr: "دفعہ 379",
    sectionRomanUr: "Dafa 379",
    title: "Punishment for Theft (Sarqah-i-Khafifah)",
    titleUr: "سرقہ (عام چوری) کی سزا",
    titleRomanUr: "Saza-e-Chori (General Theft)",
    purpose: "To penalize the dishonest removal of movable property from another person's possession without consent.",
    purposeUr: "کسی دوسرے کی مرضی کے بغیر اس کے قبضے سے منقولہ مال بددیانتی سے لے جانے کی سزا۔",
    purposeRomanUr: "Baghair marzi ke kisi ka maal churaney ki saza.",
    legalText: "Whoever commits theft shall be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    legalTextUr: "جو کوئی چوری کرے اسے تین سال تک کی قید، یا جرمانہ، یا دونوں سزائیں دی جائیں گی۔",
    description: "General theft of movable property. Up to 3 years imprisonment or fine.",
    descriptionUr: "منقولہ جائیداد کی عام چوری۔ تین سال تک قید یا جرمانہ۔",
    descriptionRomanUr: "Aam chori ki saza. Teene saal tak qaid ya jurmana.",
    punishment: "Imprisonment up to 3 years, fine, or both.",
    punishmentUr: "تین سال تک قید، یا جرمانہ، یا دونوں۔",
    bailable: true,
    cognizable: true,
    compoundable: false,
    keyPoints: [
      "Property stolen must be movable.",
      "Taking must be dishonest (Intention to cause wrongful gain or loss).",
      "Police can arrest suspect directly without warrant upon FIR."
    ],
    keyPointsUr: [
      "چوری شدہ مال کا منقولہ ہونا ضروری ہے۔",
      "مال بددیانتی سے لے جایا گیا ہو۔",
      "ایف آئی آر پر پولیس بغیر وارنٹ گرفتار کر سکتی ہے۔"
    ],
    relatedSections: ["ppc-sec-378", "ppc-sec-380", "ppc-sec-411", "crpc-sec-154"],
    relatedGuides: ["fir-guide", "police-investigation"],
    officialSourceReference: "Pakistan Penal Code 1860, Section 379.",
    applicableScope: "Whole of Pakistan",
    applicableScopeUr: "پورا پاکستان",
    version: "2026.1",
    lastVerified: "2026-03-01",
    lastUpdated: "2026-01-01",
    keywords: [
      "section 379 ppc", "punishment for theft", "sarqah i khafifah", "chori ki saza",
      "دفعہ 379 پی پی سی", "چوری کی سزا", "عام چوری"
    ]
  },

  "380": {
    actName: "Pakistan Penal Code 1860",
    actNameUr: "تعزیراتِ پاکستان ۱۸۶۰",
    actNameRomanUr: "Tazirat-e-Pakistan 1860",
    section: "Section 380",
    sectionUr: "دفعہ 380",
    sectionRomanUr: "Dafa 380",
    title: "Theft in Dwelling House, etc.",
    titleUr: "رہائشی مکان یا عمارت میں چوری",
    titleRomanUr: "Ghar Ya Imarat Mein Chori Ki Saza",
    purpose: "To provide enhanced penalties for theft committed inside residential homes, tents, vessels, or places of custody.",
    purposeUr: "رہائشی گھروں، خیموں یا جائیداد کی حفاظت کی جگہوں پر چوری کی سخت سزا فراہم کرنا۔",
    purposeRomanUr: "Ghar ya rihaishi jagah ke andar chori par sakht saza.",
    legalText: "Whoever commits theft in any building, tent or vessel, which building, tent or vessel is used as a human dwelling, or for the custody of property, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    legalTextUr: "جو کوئی کسی ایسی عمارت، خیمے یا جہاز میں چوری کرے جو انسان کی رہائش یا جائیداد کی حفاظت کے لیے استعمال ہوتا ہو، اسے سات سال تک کی قید اور جرمانے کی سزا دی جائے گی۔",
    description: "Theft inside residential buildings or storehouses. Non-bailable offense carrying up to 7 years imprisonment.",
    descriptionUr: "رہائشی گھر یا اسٹور ہاؤس میں چوری۔ ناقابلِ ضمانت جرم، ۷ سال تک قید۔",
    descriptionRomanUr: "Ghar ke andar chori. Naqabil-e-zamanat jurm, 7 saal tak qaid.",
    punishment: "Imprisonment up to 7 years and fine.",
    punishmentUr: "سات سال تک قید مع جرمانہ۔",
    bailable: false,
    cognizable: true,
    compoundable: false,
    keyPoints: [
      "Enhanced penal section compared to standard Section 379 PPC.",
      "Applies to housebreaking or theft from inside homes, shops, banks, or godowns.",
      "Strictly non-bailable offense."
    ],
    keyPointsUr: [
      "عام دفعہ 379 کے مقابلے میں سخت سزا۔",
      "گھروں، دکانوں، بینکوں یا گوداموں کے اندر چوری پر لاگو ہوتا ہے۔",
      "ناقابلِ ضمانت جرم ہے۔"
    ],
    relatedSections: ["ppc-sec-379", "ppc-sec-457", "ppc-sec-458"],
    relatedGuides: ["fir-guide", "police-investigation", "bail"],
    officialSourceReference: "Pakistan Penal Code 1860, Section 380.",
    applicableScope: "Whole of Pakistan",
    applicableScopeUr: "پورا پاکستان",
    version: "2026.1",
    lastVerified: "2026-03-01",
    lastUpdated: "2026-01-01",
    keywords: [
      "section 380 ppc", "theft in dwelling house", "ghar mein chori", "dwelling theft pakistan",
      "دفعہ 380 پی پی سی", "رہائشی مکان میں چوری"
    ]
  },

  "392": {
    actName: "Pakistan Penal Code 1860",
    actNameUr: "تعزیراتِ پاکستان ۱۸۶۰",
    actNameRomanUr: "Tazirat-e-Pakistan 1860",
    section: "Section 392",
    sectionUr: "دفعہ 392",
    sectionRomanUr: "Dafa 392",
    title: "Punishment for Robbery (Harabah / Snatching)",
    titleUr: "ڈکیتی / رابری (Robbery) اور چھینا جھپٹی کی سزا",
    titleRomanUr: "Saza-e-Robbery Aur Mobile/Gari Snatching",
    purpose: "To penalize theft accompanied by violence, coercion, or threat of death or hurt.",
    purposeUr: "تشدد، زبردستی، یا جان سے مارنے اور چوٹ پہنچانے کی دھمکی کے ساتھ کی گئی چوری کی سزا دینا۔",
    purposeRomanUr: "Tashaddud ya gunpoint par chori ya snatching ki saza.",
    legalText: "Whoever commits robbery shall be punished with rigorous imprisonment for a term which shall not be less than three years nor more than ten years, and shall also be liable to fine; and, if the robbery be committed on the highway between sunset and sunrise, the imprisonment may be extended to fourteen years.",
    legalTextUr: "جو کوئی ڈکیتی/رابری کا ارتکاب کرے اسے کم از کم ۳ سال اور زیادہ سے زیادہ ۱۰ سال سخت قید اور جرمانے کی سزا دی جائے گی؛ اور اگر یہ جرم رات کے وقت شاہراہ (ہائی وے) پر کیا جائے تو قید کی مدت ۱۴ سال تک بڑھائی جا سکتی ہے۔",
    description: "Armed robbery, street snatching, or gunpoint extortion. Minimum 3 years to 10 years rigorous imprisonment.",
    descriptionUr: "مسلح ڈکیتی، سٹریٹ سنیچنگ یا گن پوائنٹ پر لوٹ مار۔ ۳ سے ۱۰ سال تک سخت قید۔",
    descriptionRomanUr: "Gunpoint par robbery ya mobile snatching. 3 se 10 saal sakht qaid.",
    punishment: "Rigorous imprisonment from 3 to 10 years (up to 14 years on highways at night) and fine.",
    punishmentUr: "۳ سے ۱۰ سال سخت قید (رات کو شاہراہ پر ۱۴ سال تک) مع جرمانہ۔",
    bailable: false,
    cognizable: true,
    compoundable: false,
    keyPoints: [
      "Robbery involves theft using fear of immediate death, hurt, or wrongful restraint.",
      "Commonly applied in mobile phone snatching, vehicle snatching, and armed street muggings.",
      "Non-bailable, non-compoundable offense."
    ],
    keyPointsUr: [
      "موت، چوٹ یا تحویل کے فوری خوف کو استعمال کر کے کی گئی چوری۔",
      "موبائل اور گاڑی کی چھینا جھپٹی، اور مسلح لوٹ مار پر عام استعمال ہوتی ہے۔",
      "ناقابلِ ضمانت اور ناقابلِ راضی نامہ جرم۔"
    ],
    relatedSections: ["ppc-sec-390", "ppc-sec-395", "ppc-sec-397"],
    relatedGuides: ["fir-guide", "police-investigation"],
    officialSourceReference: "Pakistan Penal Code 1860, Section 392.",
    applicableScope: "Whole of Pakistan",
    applicableScopeUr: "پورا پاکستان",
    version: "2026.1",
    lastVerified: "2026-03-01",
    lastUpdated: "2026-01-01",
    keywords: [
      "section 392 ppc", "punishment for robbery", "mobile snatching law", "highway robbery",
      "دفعہ 392 پی پی سی", "ڈکیتی کی سزا", "سٹریٹ سنیچنگ"
    ]
  },

  "420": {
    actName: "Pakistan Penal Code 1860",
    actNameUr: "تعزیراتِ پاکستان ۱۸۶۰",
    actNameRomanUr: "Tazirat-e-Pakistan 1860",
    section: "Section 420",
    sectionUr: "دفعہ 420",
    sectionRomanUr: "Dafa 420",
    title: "Cheating and Dishonestly Inducing Delivery of Property",
    titleUr: "دھوکہ دہی اور بددیانتی سے جائیداد کی حوالگی پر اکسانا",
    titleRomanUr: "Dhoka Dehi Aur Maal Ka Ghaban (420 Fraud)",
    purpose: "To penalize financial frauds, forgery, scamming, and fraudulent property transfers.",
    purposeUr: "مالیاتی فراڈ، جعلی تحریریں، دھوکہ دہی اور غیر قانونی جائیداد کی منتقلی پر سزا دینا۔",
    purposeRomanUr: "Financial fraud, scamming aur jhoote wado se maal lene ki saza.",
    legalText: "Whoever cheats and thereby dishonestly induces the person deceived to deliver any property to any person, or to make, alter or destroy the whole or any part of a valuable security, or anything which is signed or sealed, and which is capable of being converted into a valuable security, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    legalTextUr: "جو کوئی دھوکہ دے کر کسی شخص کو بددیانتی سے اس بات پر اکسائے کہ وہ اپنی کوئی جائیداد کسی کے حوالے کرے یا کسی قیمتی سیکیورٹی میں ترمیم یا تباہی کرے، اسے سات سال تک کی قید اور جرمانے کی سزا دی جائے گی۔",
    description: "Financial scams, commercial frauds, and white-collar deception. Imprisonment up to 7 years.",
    descriptionUr: "مالیاتی فراڈ، تجارتی دھوکہ دہی اور وائٹ کالر کرائم۔ ۷ سال تک قید۔",
    descriptionRomanUr: "Maliati fraud aur dhoke baazi. 7 saal tak qaid.",
    punishment: "Imprisonment up to 7 years and fine.",
    punishmentUr: "سات سال تک قید مع جرمانہ۔",
    bailable: true,
    cognizable: true,
    compoundable: true,
    keyPoints: [
      "Cornerstone of financial fraud prosecutions in Pakistan.",
      "Requires proof of fraudulent inducement from the inception of the transaction.",
      "Compromisable between civil parties with court sanction."
    ],
    keyPointsUr: [
      "پاکستان میں مالیاتی فراڈ کے مقدمات کا بنیادی قانون۔",
      "لین دین کے آغاز سے ہی بدنیتی اور دھوکے کا ثبوت ضروری ہے۔",
      "عدالتی اجازت سے راضی نامہ ممکن ہے۔"
    ],
    relatedSections: ["ppc-sec-415", "ppc-sec-406", "ppc-sec-468", "ppc-sec-471"],
    relatedGuides: ["fir-guide", "court-process", "police-investigation"],
    officialSourceReference: "Pakistan Penal Code 1860, Section 420.",
    applicableScope: "Whole of Pakistan",
    applicableScopeUr: "پورا پاکستان",
    version: "2026.1",
    lastVerified: "2026-03-01",
    lastUpdated: "2026-01-01",
    keywords: [
      "section 420 ppc", "cheating and fraud", "financial fraud pakistan", "420 fraud case",
      "دفعہ 420 پی پی سی", "دھوکہ دہی", "مالیاتی فراڈ"
    ]
  },

  "489F": {
    actName: "Pakistan Penal Code 1860",
    actNameUr: "تعزیراتِ پاکستان ۱۸۶۰",
    actNameRomanUr: "Tazirat-e-Pakistan 1860",
    section: "Section 489-F",
    sectionUr: "دفعہ 489-F",
    sectionRomanUr: "Dafa 489-F",
    title: "Dishonestly Issuing a Cheque (Bounced Cheque)",
    titleUr: "بددیانتی سے بینک چیک جاری کرنا (باؤنس چیک)",
    titleRomanUr: "Bad Diyanati Se Cheque Dena (Bounce Cheque)",
    purpose: "To protect commercial integrity and penalize issuing dishonored bank cheques toward loan repayment or financial obligations.",
    purposeUr: "تجارتی اعتماد کی حفاظت اور قرض یا مالی ذمہ داری کے بدلے ڈس آنر (باؤنس) چیک دینے کی سزا۔",
    purposeRomanUr: "Tajari eitibar ki hifazat aur bounce cheque ki saza.",
    legalText: "Whoever dishonestly issues a cheque towards re-payment of a loan or fulfillment of an obligation which is dishonoured on presentation, shall be punished with imprisonment which may extend to three years, or with fine, or with both, unless he can establish, for which the burden of proof shall rest on him, that he had made arrangements with his bank to ensure that the cheque would be honoured and that the bank was at fault in not honouring the cheque.",
    legalTextUr: "جو کوئی بددیانتی سے قرض کی ادائیگی یا کسی قانونی ذمہ داری کی تکمیل کے لیے چیک جاری کرے جو بینک میں پیش کرنے پر منسوخ (باؤنس) ہو جائے، اسے تین سال تک قید، یا جرمانہ، یا دونوں سزائیں دی جائیں گی۔",
    description: "Issuing bounced or dishonored cheques. Imprisonment up to 3 years or fine.",
    descriptionUr: "باؤنس یا منسوخ چیک جاری کرنے کا جرم۔ ۳ سال تک قید یا جرمانہ۔",
    descriptionRomanUr: "Bounce cheque ki saza. 3 saal tak qaid ya jurmana.",
    punishment: "Imprisonment up to 3 years, fine, or both.",
    punishmentUr: "تین سال تک قید، یا جرمانہ، یا دونوں۔",
    bailable: true,
    cognizable: true,
    compoundable: true,
    keyPoints: [
      "Requires written bank memo of dishonor (insufficient funds, signature mismatch, closed account).",
      "Cheque must be issued toward repayment of loan or fulfillment of legal obligation (not advance security without liability).",
      "Police registers FIR directly under 489-F PPC upon presentation of bank bounce memo."
    ],
    keyPointsUr: [
      "بینک ڈس آنر میمو (فنڈز کی کمی، دستخط کا فرق، بند کھاتہ) کا ہونا ضروری ہے۔",
      "چیک کسی قرض کی ادائیگی یا قانونی ذمہ داری کے بدلے دیا گیا ہو۔",
      "بینک میمو پیش کرنے پر پولیس براہِ راست 489-F کے تحت ایف آئی آر درج کرتی ہے۔"
    ],
    importantNotes: [
      "Section 489-F was introduced via Ordinance LXXXVI of 2002 to curb business cheque fraud in mercantile markets."
    ],
    relatedSections: ["ppc-sec-420", "ppc-sec-406", "crpc-sec-154"],
    relatedGuides: ["fir-guide", "court-process", "police-investigation"],
    officialSourceReference: "Criminal Law Amendment Ordinance 2002, inserting Section 489-F into PPC 1860.",
    applicableScope: "Whole of Pakistan",
    applicableScopeUr: "پورا پاکستان",
    version: "2026.1",
    lastVerified: "2026-03-01",
    lastUpdated: "2026-01-01",
    keywords: [
      "section 489f ppc", "bounced cheque law", "cheque bounce fir", "dishonoured cheque",
      "دفعہ 489f پی پی سی", "باؤنس چیک", "چیک ڈس آنر"
    ],
    amendments: [
      {
        version: "Ordinance LXXXVI of 2002",
        date: "2002-10-25",
        summary: "Enacted Section 489-F PPC to make bouncing of commercial cheques a cognizable criminal offense.",
        summaryUr: "تجارتی چیک باؤنس ہونے کو قابلِ دست اندازی جرم بنانے کے لیے دفعہ 489-F شامل کی گئی۔"
      }
    ]
  },

  "384": {
    actName: "Pakistan Penal Code 1860",
    actNameUr: "تعزیراتِ پاکستان ۱۸۶۰",
    actNameRomanUr: "Tazirat-e-Pakistan 1860",
    section: "Section 384",
    sectionUr: "دفعہ 384",
    sectionRomanUr: "Dafa 384",
    title: "Punishment for Extortion (Bhata / Blackmail)",
    titleUr: "بھتہ خوری / بلیک میلنگ اور زبردستی رقم وصولنے کی سزا (Extortion)",
    titleRomanUr: "Bhata Khori Aur Blackmail Ki Saza (384 PPC)",
    purpose: "To penalize blackmail, extortion, demanding money under threat of injury or reputational ruin.",
    purposeUr: "دھمکی، بھتہ خوری، بلیک میلنگ اور رسوائی کے خوف سے غیر قانونی رقم وصول کرنے پر سخت سزا دینا۔",
    purposeRomanUr: "Dhamki de kar paise ya property lene ki saza.",
    legalText: "Whoever commits extortion shall be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    legalTextUr: "جو کوئی بھتہ خوری یا زبردستی وصولی کا ارتکاب کرے اسے تین سال تک قید، یا جرمانہ، یا دونوں سزائیں دی جائیں گی۔",
    description: "Extortion, protection money (Bhata), and extortionate blackmail. Imprisonment up to 3 years or fine.",
    descriptionUr: "بھتہ خوری، تحفظ کا ٹیکس اور بلیک میلنگ۔ ۳ سال تک قید یا جرمانہ۔",
    descriptionRomanUr: "Bhata khori aur blackmailing. 3 saal tak qaid ya jurmana.",
    punishment: "Imprisonment up to 3 years, fine, or both.",
    punishmentUr: "تین سال تک قید، یا جرمانہ، یا دونوں۔",
    bailable: false,
    cognizable: true,
    compoundable: false,
    keyPoints: [
      "Extortion involves intentionally putting a person in fear of injury to property or person.",
      "Non-bailable offense commonly linked with cyber blackmailing (PECA 2016).",
      "Enhanced penal provisions exist under Anti-Terrorism Act 1997 if extortion is committed by banned outfits."
    ],
    keyPointsUr: [
      "کسی شخص کو جسمانی یا مالی نقصان کے خوف میں مبتلا کر کے مال حاصل کرنا۔",
      "ناقابلِ ضمانت جرم جو سائبر بلیک میلنگ کے ساتھ منسلک ہوتا ہے۔",
      "کالعدم تنظیموں کی صورت میں انسدادِ دہشت گردی ایکٹ کی سخت دفعات بھی لگتی ہیں۔"
    ],
    relatedSections: ["ppc-sec-383", "ppc-sec-385", "peca-sec-20"],
    relatedGuides: ["fir-guide", "police-investigation"],
    officialSourceReference: "Pakistan Penal Code 1860, Section 384.",
    applicableScope: "Whole of Pakistan",
    applicableScopeUr: "پورا پاکستان",
    version: "2026.1",
    lastVerified: "2026-03-01",
    lastUpdated: "2026-03-01",
    keywords: [
      "section 384 ppc", "extortion bhata", "blackmail law pakistan", "bhata khori saza",
      "دفعہ 384 پی پی سی", "بھتہ خوری", "بلیک میلنگ"
    ]
  },

  "406": {
    actName: "Pakistan Penal Code 1860",
    actNameUr: "تعزیراتِ پاکستان ۱۸۶۰",
    actNameRomanUr: "Tazirat-e-Pakistan 1860",
    section: "Section 406",
    sectionUr: "دفعہ 406",
    sectionRomanUr: "Dafa 406",
    title: "Punishment for Criminal Breach of Trust (Amanat Mein Khyanat)",
    titleUr: "امانت میں خیانت کی سزا (Criminal Breach of Trust)",
    titleRomanUr: "Amanat Mein Khyanat Ki Saza (406 PPC)",
    purpose: "To penalize dishonestly misappropriating or converting to one's own use property entrusted to them.",
    purposeUr: "کسی کے پاس رکھی گئی امانت، جائیداد یا رقم کو بددیانتی سے ہڑپ کرنے یا ذاتی استعمال میں لانے پر سزا دینا۔",
    purposeRomanUr: "Amanat mein rakhi cheez ya jaidad ko hazam karne ki saza.",
    legalText: "Whoever commits criminal breach of trust shall be punished with imprisonment of either description for a term which may extend to seven years, or with fine, or with both.",
    legalTextUr: "جو کوئی امانت میں خیانت کا ارتکاب کرے اسے سات سال تک کی قید، یا جرمانہ، یا دونوں سزائیں دی جائیں گی۔",
    description: "Criminal breach of trust involving money, vehicles, or entrusted property. Up to 7 years imprisonment.",
    descriptionUr: "رقم، گاڑیوں یا سپرد شدہ جائیداد کی خیانت۔ ۷ سال تک قید یا جرمانہ۔",
    descriptionRomanUr: "Amanat mein khyanat. 7 saal tak qaid ya jurmana.",
    punishment: "Imprisonment up to 7 years, fine, or both.",
    punishmentUr: "سات سال تک قید، یا جرمانہ، یا دونوں۔",
    bailable: false,
    cognizable: true,
    compoundable: true,
    keyPoints: [
      "Requires proof that property was legally 'entrusted' to the suspect.",
      "Misappropriation must be dishonest.",
      "Compromisable between parties with court permission."
    ],
    keyPointsUr: [
      "یہ ثابت کرنا ضروری ہے کہ جائیداد قانونی طور پر ملزم کے پاس 'امانت' رکھی گئی تھی۔",
      "تصرف کا بددیانتی پر مبنی ہونا لازمی ہے۔",
      "عدالت کی اجازت سے فریقین کے درمیان راضی نامہ ممکن ہے۔"
    ],
    relatedSections: ["ppc-sec-405", "ppc-sec-420", "ppc-sec-489F"],
    relatedGuides: ["fir-guide", "police-investigation", "court-process"],
    officialSourceReference: "Pakistan Penal Code 1860, Section 406.",
    applicableScope: "Whole of Pakistan",
    applicableScopeUr: "پورا پاکستان",
    version: "2026.1",
    lastVerified: "2026-03-01",
    lastUpdated: "2026-03-01",
    keywords: [
      "section 406 ppc", "criminal breach of trust", "amanat mein khyanat", "breach of trust penalty",
      "دفعہ 406 پی پی سی", "امانت میں خیانت"
    ]
  },

  "468": {
    actName: "Pakistan Penal Code 1860",
    actNameUr: "تعزیراتِ پاکستان ۱۸۶۰",
    actNameRomanUr: "Tazirat-e-Pakistan 1860",
    section: "Section 468",
    sectionUr: "دفعہ 468",
    sectionRomanUr: "Dafa 468",
    title: "Forgery for Purpose of Cheating (Fake Documents / Forged Stamp)",
    titleUr: "دھوکہ دہی کی غرض سے جعل سازی اور جعلی دستاویزات بنانا (Forgery)",
    titleRomanUr: "Jaali Dastavezat / Fake Stamp Papers Banana (468 PPC)",
    purpose: "To penalize fabricating fake property deeds, forged signatures, fake ID cards, or counterfeit official stamps for deception.",
    purposeUr: "دھوکہ دہی کے لیے جعلی رجسٹری، جعلی دستخط، جعلی شناختی کارڈ یا جعلی مہریں بنانے پر سخت سزا دینا۔",
    purposeRomanUr: "Jhoote stamp paper, jaali sign aur fake registry banana.",
    legalText: "Whoever commits forgery, intending that the document or electronic record forged shall be used for the purpose of cheating, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    legalTextUr: "جو کوئی اس نیت سے جعل سازی کرے کہ جعلی دستاویز یا برقی ریکارڈ کو دھوکہ دہی کے لیے استعمال کیا جائے گا، اسے سات سال تک کی قید اور جرمانے کی سزا دی جائے گی۔",
    description: "Creating forged legal deeds, fake CNICs, or forged signatures for property scams. Non-bailable up to 7 years.",
    descriptionUr: "جائیداد کے فراڈ کے لیے جعلی تحریریں، جعلی شناختی کارڈ یا دستخط بنانا۔ ناقابلِ ضمانت، ۷ سال قید۔",
    descriptionRomanUr: "Jaali dastavezat se dhoka dena. 7 saal tak qaid مع jurmana.",
    punishment: "Imprisonment up to 7 years and fine.",
    punishmentUr: "سات سال تک قید مع جرمانہ۔",
    bailable: false,
    cognizable: true,
    compoundable: false,
    keyPoints: [
      "Non-bailable and non-compoundable offense.",
      "Documents sent to Forensic Science Agency (PFSA) for signature / ink handwriting comparison.",
      "Often applied alongside 471 PPC (Using as genuine a forged document)."
    ],
    keyPointsUr: [
      "ناقابلِ ضمانت اور ناقابلِ راضی نامہ جرم۔",
      "دستاویزات پنجاب فارنزک سائنس ایجنسی کو دستخط و سیاہی کے موازنے کے لیے بھیجی جاتی ہیں۔",
      "دفعہ 471 (جعلی دستاویز کو اصلی بنا کر استعمال کرنا) کے ساتھ عائد ہوتی ہے۔"
    ],
    relatedSections: ["ppc-sec-463", "ppc-sec-471", "ppc-sec-420"],
    relatedGuides: ["fir-guide", "police-investigation", "court-process"],
    officialSourceReference: "Pakistan Penal Code 1860, Section 468.",
    applicableScope: "Whole of Pakistan",
    applicableScopeUr: "پورا پاکستان",
    version: "2026.1",
    lastVerified: "2026-03-01",
    lastUpdated: "2026-03-01",
    keywords: [
      "section 468 ppc", "forgery for cheating", "jaali dastavezat", "fake stamp paper",
      "دفعہ 468 پی پی سی", "جعل سازی", "جعلی دستاویزات"
    ]
  },

  "506": {
    actName: "Pakistan Penal Code 1860",
    actNameUr: "تعزیراتِ پاکستان ۱۸۶۰",
    actNameRomanUr: "Tazirat-e-Pakistan 1860",
    section: "Section 506",
    sectionUr: "دفعہ 506",
    sectionRomanUr: "Dafa 506",
    title: "Punishment for Criminal Intimidation (Dhamki / Death Threat)",
    titleUr: "مجرمانہ دھمکی اور جان سے مارنے کی دھمکی کی سزا (Dhamki)",
    titleRomanUr: "Jaan Se Marne Ki Dhamki Ki Saza (506 PPC)",
    purpose: "To penalize threatening any person with injury to their person, reputation, or property.",
    purposeUr: "کسی شخص کو جسم، کردار یا جائیداد کو نقصان پہنچانے اور جان سے مارنے کی دھمکی دینے پر سزا دینا۔",
    purposeRomanUr: "Kisi ko jaan se marne ya goli marne ki dhamki dena.",
    legalText: "Whoever commits criminal intimidation shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both; and if the threat be to cause death or grievous hurt... shall be punished with imprisonment of either description for a term which may extend to seven years, or with fine, or with both (506 Part II).",
    legalTextUr: "جو کوئی مجرمانہ دھمکی دے اسے دو سال تک قید يا جرمانہ یا دونوں سزائیں دی جائیں گی؛ اور اگر دھمکی جان سے مارنے یا شدید چوٹ پہنچانے کی ہو (506 Part II)، تو سات سال تک قید يا جرمانہ يا دونوں سزائیں دی جائیں گی۔",
    description: "Criminal intimidation and life threats. Simple threat carries up to 2 years (Part I); death threats carry up to 7 years (Part II).",
    descriptionUr: "مجرمانہ دھمکی اور سزائے موت کی دھمکی۔ عام دھمکی ۲ سال (پارٹ ۱)، جان سے مارنے کی دھمکی ۷ سال (پارٹ ۲)۔",
    descriptionRomanUr: "Dhamki ki saza: aam dhamki 2 saal, jaan se marne ki dhamki (Part 2) 7 saal.",
    punishment: "Up to 2 years (Part I) or up to 7 years (Part II) imprisonment, fine, or both.",
    punishmentUr: "دو سال تک قید (پارٹ ۱) یا سات سال تک قید (پارٹ ۲)، جرمانہ، یا دونوں۔",
    bailable: true,
    cognizable: true,
    compoundable: true,
    keyPoints: [
      "Part I (Simple Threat): Bailable and compoundable.",
      "Part II (Death Threat / Grievous Hurt Threat): Non-bailable in practice, carrying enhanced 7 years penalty.",
      "Requires proof of actual intent to cause alarm."
    ],
    keyPointsUr: [
      "پارٹ ۱ (عام دھمکی): قابلِ ضمانت اور قابلِ راضی نامہ۔",
      "پارٹ ۲ (جان سے مارنے کی دھمکی): ۷ سال تک قید، سخت سزا۔",
      "خوف و ہراس پھیلا نے کی باقاعدہ نیت کا ثبوت ضروری ہے۔"
    ],
    relatedSections: ["ppc-sec-503", "ppc-sec-507", "ppc-sec-384"],
    relatedGuides: ["fir-guide", "police-investigation"],
    officialSourceReference: "Pakistan Penal Code 1860, Section 506.",
    applicableScope: "Whole of Pakistan",
    applicableScopeUr: "پورا پاکستان",
    version: "2026.1",
    lastVerified: "2026-03-01",
    lastUpdated: "2026-03-01",
    keywords: [
      "section 506 ppc", "criminal intimidation", "death threat law", "dhamki section 506",
      "دفعہ 506 پی پی سی", "جان سے مارنے کی دھمکی", "مجرمانہ دھمکی"
    ]
  }
};

