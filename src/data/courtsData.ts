export interface CourtTypeData {
  id: string;
  nameEn: string;
  nameUr: string;
  nameRoman: string;
  category: "Judicial Courts" | "Special Courts & Tribunals" | "Apex Courts";
  purposeEn: string;
  purposeUr: string;
  purposeRoman: string;
  jurisdictionEn: string;
  jurisdictionUr: string;
  jurisdictionRoman: string;
  casesHeardEn: string[];
  casesHeardUr: string[];
  casesHeardRoman: string[];
  whoCanFileEn: string;
  whoCanFileUr: string;
  whoCanFileRoman: string;
  basicProcedureEn: string[];
  basicProcedureUr: string[];
  basicProcedureRoman: string[];
  importantDocumentsEn: string[];
  importantDocumentsUr: string[];
  importantDocumentsRoman: string[];
  possibleOutcomesEn: string[];
  possibleOutcomesUr: string[];
  possibleOutcomesRoman: string[];
  appealProcessEn: string;
  appealProcessUr: string;
  appealProcessRoman: string;
  relatedLaws: string[];
  relatedGuides: Array<{ id: string; titleEn: string; titleUr: string }>;
  relatedFaqs: Array<{
    questionEn: string;
    questionUr: string;
    questionRoman: string;
    answerEn: string;
    answerUr: string;
    answerRoman: string;
  }>;
  roleViews: {
    citizen: { overviewEn: string; overviewUr: string; tipEn: string; tipUr: string };
    police: { overviewEn: string; overviewUr: string; tipEn: string; tipUr: string };
    student: { overviewEn: string; overviewUr: string; tipEn: string; tipUr: string };
    aspirant: { overviewEn: string; overviewUr: string; tipEn: string; tipUr: string };
  };
  trustMetadata: {
    officialSource: string;
    lastVerifiedDate: string;
    lastUpdatedDate: string;
    versionNumber: string;
    applicableScope: string;
  };
}

export interface GlossaryTerm {
  termEn: string;
  termUr: string;
  termRoman: string;
  meaningEn: string;
  meaningUr: string;
  meaningRoman: string;
  category: string;
}

export interface CourtHierarchyLevel {
  level: number;
  titleEn: string;
  titleUr: string;
  titleRoman: string;
  courtTypes: string[];
  descriptionEn: string;
  descriptionUr: string;
  appealToEn: string;
  appealToUr: string;
}

export const courtHierarchyData: CourtHierarchyLevel[] = [
  {
    level: 1,
    titleEn: "Magistrate Courts & Civil Courts (Base Trial Courts)",
    titleUr: "میجسٹریٹ اور سول جج کی عدالتیں (بنیادی سطح)",
    titleRoman: "Magistrate & Civil Judge Courts",
    courtTypes: ["Judicial Magistrate (1st, 2nd, 3rd Class)", "Civil Judge (1st, 2nd, 3rd Class)", "Family Courts", "Consumer Courts"],
    descriptionEn: "The trial court of first instance for petty and medium offenses, bail matters, family issues, and civil money/property claims.",
    descriptionUr: "پہلی پیشی کی عدالتیں جہاں ابتدائی بیانات، ضمانتیں، خلع اور چھوٹے سول مقدمات سنے جاتے ہیں۔",
    appealToEn: "District & Sessions Court (within 30 days)",
    appealToUr: "ڈسٹرکٹ اینڈ سیشنز کورٹ (30 دن کے اندر)"
  },
  {
    level: 2,
    titleEn: "Sessions & Special Courts (District Level)",
    titleUr: "ڈسٹرکٹ اینڈ سیشنز و اسپیشل کورٹس (ضلعی سطح)",
    titleRoman: "District & Sessions Courts",
    courtTypes: ["Sessions Court", "Additional Sessions Court", "Anti-Terrorism Court (ATC)", "Banking Court", "Labour Court", "Drug Court"],
    descriptionEn: "Principal court of original jurisdiction for heinous criminal offenses (Murder, Dacoity) and appellate court for Magistrate orders.",
    descriptionUr: "سنگین جرائم (قتل، ڈکیتی) کا ابتدائی ٹرائل اور میجسٹریٹ فیصلوں کے خلاف اپیلیں سننے کا ضلعی مرکز۔",
    appealToEn: "High Court of the respective Province (within 30-60 days)",
    appealToUr: "متعلقہ صوبے کی ہائی کورٹ (30 تا 60 دن کے اندر)"
  },
  {
    level: 3,
    titleEn: "High Courts of Pakistan (Provincial Apex)",
    titleUr: "صوبائی ہائی کورٹس (لاہور، سندھ، پشاور، بلوچستان، اسلام آباد)",
    titleRoman: "Provincial High Courts",
    courtTypes: ["Lahore High Court", "Sindh High Court", "Peshawar High Court", "Balochistan High Court", "Islamabad High Court"],
    descriptionEn: "Appellate and Constitutional writ court enforcing fundamental rights (Article 199) and exercising supervision over all subordinate courts.",
    descriptionUr: "صوبے کی اعلیٰ ترین عدلیہ جو آئینی درخواستیں (رٹ) اور نچلی عدالتوں کے فیصلوں کے خلاف اپیلیں سنتی ہے۔",
    appealToEn: "Supreme Court of Pakistan (via CPLA or Appeal)",
    appealToUr: "سپریم کورٹ آف پاکستان"
  },
  {
    level: 4,
    titleEn: "Supreme Court of Pakistan (Apex Court)",
    titleUr: "سپریم کورٹ آف پاکستان (اعلیٰ ترین عدالت)",
    titleRoman: "Supreme Court of Pakistan",
    courtTypes: ["Supreme Court of Pakistan (Islamabad)"],
    descriptionEn: "The ultimate court of appeal in Pakistan with Original (Art 184/3 Suo Moto), Appellate, and Advisory jurisdiction.",
    descriptionUr: "پاکستان کی اعلیٰ ترین عدالت جس کے فیصلے آئین کے آرٹیکل 189 کے تحت تمام عدالتوں پر لازم و پابند ہیں۔",
    appealToEn: "Review Petition before Supreme Court (Art 188)",
    appealToUr: "سپریم کورٹ میں ریویو پٹیشن (آرٹیکل 188)"
  }
];

export const glossaryTerms: GlossaryTerm[] = [
  {
    termEn: "FIR (First Information Report)",
    termUr: "ایف آئی آر (ابتدائی اطلاعاتی رپورٹ)",
    termRoman: "FIR (Ibtidai Ittilaey Report)",
    meaningEn: "Information recorded under Section 154 CrPC regarding commission of a cognizable offense.",
    meaningUr: "دفعہ 154 کے تحت قابلِ دست اندازی جرم کی پولیس اسٹیشن میں درج کی گئی پہلی باضابطہ اطلاع۔",
    meaningRoman: "Section 154 ke tehat cognizable crime ki pehli report.",
    category: "Criminal Law"
  },
  {
    termEn: "Cognizable Offense",
    termUr: "قابلِ دست اندازی جرم",
    termRoman: "Qabil-e-Dast Andazi Jurm",
    meaningEn: "An offense in which police can arrest the suspect without a warrant from court.",
    meaningUr: "وہ سنگین جرم جس میں پولیس کے پاس ملزم کو بغیر وارنٹ کے گرفتار کرنے کا قانونی اختیار ہوتا ہے۔",
    meaningRoman: "Jurm jismein police bina warrant arrest kar sakti hai.",
    category: "Criminal Law"
  },
  {
    termEn: "Non-Cognizable Offense",
    termUr: "ناقابلِ دست اندازی جرم",
    termRoman: "Na-Qabil-e-Dast Andazi Jurm",
    meaningEn: "A minor offense in which police cannot arrest without court warrant.",
    meaningUr: "وہ معمولی جرم جس میں پولیس مجسٹریٹ کے وارنٹ کے بغیر گرفتار نہیں کر سکتی۔",
    meaningRoman: "Jurm jismein court warrant ke baghair arrest nahi ho sakti.",
    category: "Criminal Law"
  },
  {
    termEn: "Challan / Section 173 Report",
    termUr: "چالان / پولیس رپورٹ",
    termRoman: "Challan / Sec 173 Report",
    meaningEn: "Final police report submitted to court under Sec 173 CrPC completing investigation.",
    meaningUr: "تفتیش مکمل ہونے کے بعد پولیس کی طرف سے عدالت میں جمع کرائی جانے والی حتمی رپورٹ۔",
    meaningRoman: "Taftish ke baad court mein dakhil ki jane wali final police report.",
    category: "Police Procedure"
  },
  {
    termEn: "Suo Moto",
    termUr: "سوؤ موٹو (از خود نوٹس)",
    termRoman: "Suo Moto (Az Khud Notice)",
    meaningEn: "Power of High Courts/Supreme Court to take up a legal matter on its own motion.",
    meaningUr: "اعلیٰ عدلیہ کا عوام الناس کے مفاد میں کسی واقعے کا خود نوٹس لینے کا قانونی اختیار۔",
    meaningRoman: "Court ka khud kisi public matter par notice lena.",
    category: "Constitutional Law"
  },
  {
    termEn: "Bail (Zamanat)",
    termUr: "ضمانت (Pre-arrest / Post-arrest)",
    termRoman: "Zamanat",
    meaningEn: "Temporary release of an accused person awaiting trial upon providing monetary/property surety.",
    meaningUr: "ٹرائل مکمل ہونے تک مچلکے جمع کروا کر ملزم کی عارضی رہائی۔",
    meaningRoman: "Surety bond par mulzim ki temporary release.",
    category: "Criminal Law"
  },
  {
    termEn: "Written Statement (Jawab Dawa)",
    termUr: "جوابِ دعویٰ",
    termRoman: "Jawab-e-Dawa",
    meaningEn: "Formal written defense reply filed by the defendant in a civil lawsuit.",
    meaningUr: "سول کیس میں مدعا علیہ کی طرف سے دعوے کے جواب میں جمع کرایا گیا تحریری دفاع۔",
    meaningRoman: "Civil suit ke jawab mein dakhil kiya gaya written reply.",
    category: "Civil Law"
  },
  {
    termEn: "Stay Order / Injunction",
    termUr: "حکمِ امتناعی (سٹے آرڈر)",
    termRoman: "Hukm-e-Imtanai (Stay Order)",
    meaningEn: "Court order restraining a party from taking a specific action pending trial.",
    meaningUr: "عدالت کا وہ عارضی حکم جو مقدمے کے فیصلے تک کسی کام کو روکنے کی ہدایت کرتا ہے۔",
    meaningRoman: "Court order jo kisi kaam ko roka rakhta hai.",
    category: "Civil Law"
  },
  {
    termEn: "Writ Petition (Art 199)",
    termUr: "رٹ پٹیشن (آرٹیکل 199)",
    termRoman: "Writ Petition",
    meaningEn: "Constitutional petition in High Court enforcing fundamental rights against state authorities.",
    meaningUr: "سرکاری یا ریاستی اداروں کی ناانصافی کے خلاف ہائی کورٹ میں دائر کی جانے والی آئینی درخواست۔",
    meaningRoman: "High Court mein govt actions ke khilaf constitutional petition.",
    category: "Constitutional Law"
  },
  {
    termEn: "Khula",
    termUr: "خلع",
    termRoman: "Khula",
    meaningEn: "The right of a Muslim woman to seek dissolution of marriage through the Family Court.",
    meaningUr: "مسلم خاتون کا فیملی کورٹ کے ذریعے نکاح ختم کرانے کا قانونی و شرعی حق۔",
    meaningRoman: "Wife ka Family Court se nikah khatam karwane ka haq.",
    category: "Family Law"
  },
  {
    termEn: "Interim Injunction",
    termUr: "عبوری حکمِ امتناعی",
    termRoman: "Aboori Hukm-e-Imtanai",
    meaningEn: "A temporary stay order granted before hearing both parties to prevent urgent damage.",
    meaningUr: "فوری نقصان سے بچنے کے لیے دونوں فریقین کو سنے بغیر دیا گیا عارضی سٹے آرڈر۔",
    meaningRoman: "Urgent loss se bachne ke liye temporary stay order.",
    category: "Civil Law"
  },
  {
    termEn: "Remand (Judicial / Physical)",
    termUr: "ریمانڈ (جسمانی / جوڈیشل)",
    termRoman: "Remand",
    meaningEn: "Sending suspect back to police custody for investigation or jail custody under court order.",
    meaningUr: "تفتیش کے لیے ملزم کو پولیس کی تحویل (جسمانی) یا جیل (جوڈیشل) بھیجنے کا مجسٹریٹ کا حکم۔",
    meaningRoman: "Mulzim ko police custody ya jail bhejane ka order.",
    category: "Criminal Law"
  }
];

export const pakistanCourtsData: CourtTypeData[] = [
  {
    id: "court-magistrate",
    nameEn: "Magistrate Courts (Judicial Magistrate)",
    nameUr: "میجسٹریٹ کی عدالتیں (جوڈیشل میجسٹریٹ)",
    nameRoman: "Magistrate Courts",
    category: "Judicial Courts",
    purposeEn: "Trial of bailable/non-bailable offenses punishable up to 3-7 years, remand, and initial criminal procedure.",
    purposeUr: "3 تا 7 سال تک کی سزا والے تمام جرائم کا ٹرائل، ریمانڈ، اور ابتدائی ضابطہ فوجداری کارروائی۔",
    purposeRoman: "3-7 saal tak ki saza wale crimes ka trial, remand aur preliminary criminal orders.",
    jurisdictionEn: "Sub-division and District level. Class I (up to 3 yrs), Class II (up to 1 yr), Section 30 Magistrate (up to 7 yrs).",
    jurisdictionUr: "تحصیل اور ضلع کی سطح۔ کلاس ون (3 سال)، کلاس ٹو (1 سال)، سیکشن 30 (7 سال قید کی صلاحیت)۔",
    jurisdictionRoman: "Tehsil aur District level per cases ki sunwai.",
    casesHeardEn: [
      "Theft & Burglary (Sec 379/380 PPC)",
      "Cheating & Dishonest Check Bounce (Sec 489-F PPC)",
      "Voluntarily causing hurt (Sec 337 PPC)",
      "Criminal Trespass & Intimidation",
      "Remand Applications & Sec 164 Confessions"
    ],
    casesHeardUr: [
      "چوری اور نقد چوری (دفعہ 379/380 PPC)",
      "بوگس چیک بائونسنگ (دفعہ 489-F PPC)",
      "معمولی لڑائی جھگڑا اور چوٹیں (دفعہ 337 PPC)",
      "غیر قانونی قبضہ اور دھمکیاں",
      "پولیس ریمانڈ اور دفعہ 164 کا بیان"
    ],
    casesHeardRoman: [
      "Theft & Cheque Bounce (489-F)",
      "Hurt cases (337 PPC)",
      "Remand & 164 Statements"
    ],
    whoCanFileEn: "Victim/Complainant via FIR, Private Complaint (Istighasa), or Police Patrol Report.",
    whoCanFileUr: "متاثرہ شہری، سائل بذرائع استغاثہ، یا پولیس رپورٹ بذرائع چالان۔",
    whoCanFileRoman: "Victim via FIR/Istighasa ya Police Challan.",
    basicProcedureEn: [
      "Cognizance taken on Police Challan or Private Complaint (Istighasa).",
      "Supply of copies to accused (Sec 241-A CrPC).",
      "Formal Charge Framing (Sec 242 CrPC).",
      "Recording Prosecution Evidence & Cross Examination.",
      "Statement of Accused (Sec 342 CrPC) & Final Judgment."
    ],
    basicProcedureUr: [
      "چالان یا نجی استغاثہ پر کیس کی سماعت شروع ہونا۔",
      "ملزم کو نقول کی بلا معاوضہ فراہمی (دفعہ 241-A)۔",
      "فردِ جرم کا عائد ہونا (دفعہ 242)۔",
      "استغاثہ کے گواہوں کے بیانات اور جرح۔",
      "ملزم کا بیان (دفعہ 342) اور حتمی فیصلہ۔"
    ],
    basicProcedureRoman: [
      "Challan/Istighasa par sunwai",
      "Charge framing & copies delivery",
      "Evidence recording & Final Order"
    ],
    importantDocumentsEn: [
      "Certified Copy of FIR / Istighasa Application",
      "Police Challan (Sec 173 CrPC Report)",
      "Medical Certificate (MLC) if hurt involved",
      "Recovery Memos & Bail Bond Copies"
    ],
    importantDocumentsUr: [
      "تصدیق شدہ کاپی ایف آئی آر / درخواستِ استغاثہ",
      "چالان رپورٹ (دفعہ 173)",
      "میڈیکو لیگل سرٹیفکیٹ (MLC)",
      "فردِ مقبوضگی اور ضمانت نامہ"
    ],
    importantDocumentsRoman: [
      "FIR copy, Challan report, MLC certificate"
    ],
    possibleOutcomesEn: [
      "Conviction (Sentence up to 3/7 years + Fine)",
      "Acquittal (Release under Sec 245 CrPC)",
      "Discharge under Sec 249-A CrPC"
    ],
    possibleOutcomesUr: [
      "سزا (قید بمعہ جرمانہ)",
      "بریت (باعزت رہائی زیرِ دفعہ 245)",
      "ڈسچارج (عدم ثبوت کی بنا پر برتری زیرِ 249-A)"
    ],
    possibleOutcomesRoman: [
      "Saza (Imprisonment), Acquittal (Bari hona)"
    ],
    appealProcessEn: "Appeal lies to the Sessions Judge within 30 days of the judgment under Sec 408 CrPC.",
    appealProcessUr: "فیصلے کے 30 دن کے اندر سیشن جج کے پاس اپیل دائر کی جاتی ہے (دفعہ 408)۔",
    appealProcessRoman: "Sessions Court mein 30 days ke andar appeal.",
    relatedLaws: ["Code of Criminal Procedure (CrPC) 1898", "Pakistan Penal Code (PPC) 1860", "Qanun-e-Shahadat Order 1984"],
    relatedGuides: [
      { id: "fir-registration-guide", titleEn: "FIR Registration Guide", titleUr: "ایف آئی آر کا مکمل طریقہ" },
      { id: "arrest-remand-rights", titleEn: "Arrest & Remand Rights", titleUr: "گرفتاری اور ریمانڈ کے حقوق" }
    ],
    relatedFaqs: [
      {
        questionEn: "Can a Judicial Magistrate grant bail in 489-F check bounce?",
        questionUr: "کیا جوڈیشل میجسٹریٹ 489-F بوگس چیک کیس میں ضمانت دے سکتا ہے؟",
        questionRoman: "Kya Magistrate 489-F case mein bail de sakta hai?",
        answerEn: "Yes, 489-F is a non-bailable offense carrying up to 3 years punishment, and Magistrate Class I is competent to grant post-arrest bail.",
        answerUr: "جی ہاں، جوڈیشل میجسٹریٹ کلاس ون 489-F کے مقدمے میں بعد از گرفتاری ضمانت منظور کر سکتا ہے۔",
        answerRoman: "Ji han, Class I Magistrate post-arrest bail grant kar sakta hai."
      }
    ],
    roleViews: {
      citizen: {
        overviewEn: "Magistrate Courts are your primary contact point for local criminal complaints, bail applications, and check bounce cases.",
        overviewUr: "میجسٹریٹ کی عدالت عام شہری کی جرم کی اطلاع، ضمانت، اور چیک باؤنسنگ کی سماعت کا پہلا مرکز ہے۔",
        tipEn: "Always retain certified copies of your FIR and bail orders.",
        tipUr: "ہمیشہ اپنے فیصلے اور ایف آئی آر کی تصدیق شدہ کاپیاں محفوظ رکھیں۔"
      },
      police: {
        overviewEn: "IOs must submit physical remand applications within 24 hours and final 173 Challan within 14 days to the Magistrate.",
        overviewUr: "تھانے کا تفتیشی افسر 24 گھنٹے میں ریمانڈ اور 14 دن میں چالان میجسٹریٹ کو جمع کرانے کا پابند ہے۔",
        tipEn: "Ensure witness statements (161 CrPC) are complete prior to filing Challan.",
        tipUr: "چالان جمع کرانے سے قبل تمام گواہوں کے بیانات مکمل رکھیں۔"
      },
      student: {
        overviewEn: "Focus on Sections 61, 167 (Remand), 173 (Challan), 241-A to 245 (Magistrate Trial) of CrPC 1898.",
        overviewUr: "ضابطہ فوجداری کی دفعات 61، 167، 173، اور 241 تا 245 کے باریک نکات کا مطالعہ کریں۔",
        tipEn: "Compare Magistrate Trial procedure (Sec 241-A) with Sessions Trial (Sec 265-A).",
        tipUr: "میجسٹریٹ ٹرائل اور سیشن ٹرائل کے تقابلی فرق کو سمجھیں۔"
      },
      aspirant: {
        overviewEn: "PCS/Judicial Exam favorite area: Distinction between Judicial vs Executive Magistrate, and Sec 30 Powers.",
        overviewUr: "عدالتی امتحانات میں جوڈیشل میجسٹریٹ کی سزا دینے کی حد اور ریمانڈ کے اصول اہم ترین سوال ہیں۔",
        tipEn: "Memorize Section 30 powers (punishment up to 7 years except death/life imprisonment).",
        tipUr: "سیکشن 30 کے خصوصی اختیارات کی حدود یاد رکھیں۔"
      }
    },
    trustMetadata: {
      officialSource: "CrPC 1898 & West Pakistan Civil Courts Ordinance 1962",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "court-civil",
    nameEn: "Civil Courts (Civil Judge / Senior Civil Judge)",
    nameUr: "سول کورٹس (سول جج / سینئر سول جج)",
    nameRoman: "Civil Courts",
    category: "Judicial Courts",
    purposeEn: "Adjudication of civil disputes, property ownership, breach of contract, money recovery, and injunctions.",
    purposeUr: "جائیداد کے تنازعات، معاہدوں کی خلاف ورزی، رقم کی برآمدگی، اور اسٹے آرڈر کے سول مقدمات کا فیصلہ۔",
    purposeRoman: "Civil property disputes, contracts, money recovery aur stay orders ki sunwai.",
    jurisdictionEn: "Unlimited pecuniary jurisdiction for Senior Civil Judge Class I; Class II & III have pecuniary monetary caps.",
    jurisdictionUr: "سینئر سول جج کلاس ون کی بلاحدود مالیاتی حد؛ کلاس ٹو اور تھری کی مخصوص حد۔",
    jurisdictionRoman: "Senior Civil Judge Class 1 unlimited valuation jurisdiction.",
    casesHeardEn: [
      "Property Ownership & Title Suit (Declaration)",
      "Suit for Permanent & Temporary Injunction (Stay Order)",
      "Money Recovery Suits & Breach of Contract",
      "Specific Performance of Contract (Property Sale)",
      "Partition Suits for Joint Property"
    ],
    casesHeardUr: [
      "جائیداد کی ملکیت اور دعویٰ استقرارِ حق",
      "سٹے آرڈر (دعوے حکمِ امتناعی)",
      "رقم کی برآمدگی اور معاہدے کی خلاف ورزی",
      "تکمیلِ مختص (جائیداد بیع نامہ)",
      "مشترکہ جائیداد کی تقسیم کا دعویٰ"
    ],
    casesHeardRoman: [
      "Property ownership & Declaration suits",
      "Stay orders & Partition suits"
    ],
    whoCanFileEn: "Any aggrieved person or legal entity through a Plaint (Dawa) filed by an advocate.",
    whoCanFileUr: "کوئی بھی متاثرہ فرد یا ادارہ بذریعہ وکیل دعویٰ (Plaint) جمع کرا سکتا ہے۔",
    whoCanFileRoman: "Koi bhi mutasira person advocate ke zariye Plaint dakhil kar sakta hai.",
    basicProcedureEn: [
      "Institution of Suit via Plaint (Sec 26 CPC / Order VII).",
      "Issuance of Summons to Defendant (Order V).",
      "Filing of Written Statement (Order VIII).",
      "Framing of Issues by Court (Order XIV).",
      "Evidence of Plaintiff & Defendant, Arguments, and Decree/Judgment (Order XX)."
    ],
    basicProcedureUr: [
      "دعوے (Plaint) کا باضابطہ دائر ہونا۔",
      "مخالف فریق کو سمن یا نوٹس کا اجراء۔",
      "مدعا علیہ کا تحریری جوابِ دعویٰ۔",
      "عدالت کی طرف سے تنقیحات (Issues) کی وضع۔",
      "فریقین کی شہادتیں، بحث، اور حتمی ڈگری/فیصلہ۔"
    ],
    basicProcedureRoman: [
      "Plaint dakhil hona, Summons issue, Jawab Dawa, Issues framing, Evidence & Decree."
    ],
    importantDocumentsEn: [
      "Plaint (Dawa) & Supporting Affidavit",
      "Property Title Documents (Registry, Fard Malkiyat)",
      "Court Fee Stamp Paper as per valuation",
      "Vakalatnama (Power of Attorney for Lawyer)"
    ],
    importantDocumentsUr: [
      "عرضی دعویٰ اور حلف نامہ",
      "مالکیت دستاویزات (رجسٹری، فردِ ملکیت)",
      "کورٹ فیس سٹامپ پیپر",
      "وکالت نامہ"
    ],
    importantDocumentsRoman: [
      "Plaint, Registry/Fard, Court Fee, Vakalatnama."
    ],
    possibleOutcomesEn: [
      "Decree in favor of Plaintiff (Suit Allowed)",
      "Dismissal of Suit (Suit Dismissed)",
      "Temporary Stay Order / Injunction Granted"
    ],
    possibleOutcomesUr: [
      "دعوے کی ڈگری (مدعی کے حق میں فیصلہ)",
      "دعوے کا خارج ہونا",
      "عارضی سٹے آرڈر کی منظوری"
    ],
    possibleOutcomesRoman: [
      "Decree granted, Suit dismissed, Stay granted."
    ],
    appealProcessEn: "Appeal lies to District Judge within 30 days under Sec 96 CPC; High Court Second Appeal under Sec 100 CPC.",
    appealProcessUr: "سول جج کے فیصلے کے خلاف 30 دن میں ڈسٹرکٹ جج اور بعد ازاں ہائی کورٹ میں سیکنڈ اپیل۔",
    appealProcessRoman: "District Judge ke paas 30 days mein appeal.",
    relatedLaws: ["Code of Civil Procedure (CPC) 1908", "Specific Relief Act 1877", "Court Fees Act 1870"],
    relatedGuides: [
      { id: "property-verification-guide", titleEn: "Property Rights Guide", titleUr: "جائیداد کے حقوق اور تصدیق" }
    ],
    relatedFaqs: [
      {
        questionEn: "How long does a civil suit take in Pakistan?",
        questionUr: "پاکستان میں سول مقدمہ فیصلہ ہونے میں کتنا وقت لیتا ہے؟",
        questionRoman: "Civil suit kitna time leta hai?",
        answerEn: "Under modern CPC amendments (2020), trial courts are mandated to conclude evidence within 9 to 12 months.",
        answerUr: "جدید قانونی ترمیم (2020) کے تحت سول کورٹس پر 9 تا 12 ماہ میں شہادت مکمل کرنا لازم ہے۔",
        answerRoman: "New CPC amendments ke tehat 9-12 months mandate hai."
      }
    ],
    roleViews: {
      citizen: {
        overviewEn: "Civil courts deal with non-criminal financial and property ownership disputes.",
        overviewUr: "سول کورٹس میں جائیداد اور رقم کے لین دین کے غیر فوجداری مقدمات سنے جاتے ہیں۔",
        tipEn: "Check your property Fard Malkiyat at Arazi Record Center before filing.",
        tipUr: "دعویٰ دائر کرنے سے قبل اراضی ریکارڈ سینٹر سے فردِ ملکیت درست کروائیں۔"
      },
      police: {
        overviewEn: "Police have no jurisdiction in pure civil disputes; police strictly enforce civil court status-quo orders when directed.",
        overviewUr: "پولیس خالص سول تنازعات میں مداخلیت نہیں کر سکتی؛ صرف عدالت کے حکم پر امن و امان قائم کرتی ہے۔",
        tipEn: "Do not interfere in land possession unless court issues explicit Police Aid order.",
        tipUr: "عدالتی پولیس امداد کے حکم کے بغیر قبضہ کی کارروائی میں مداخلت نہ کریں۔"
      },
      student: {
        overviewEn: "Master CPC Orders: Order 6 (Pleadings), Order 7 (Plaint), Order 8 (Written Statement), Order 39 (Injunctions).",
        overviewUr: "سی پی سی کے ارڈرز 6، 7، 8، اور 39 کا عمیق مطالعہ کریں۔",
        tipEn: "Understand difference between Res Judicata (Sec 11) and Res Sub-Judice (Sec 10).",
        tipUr: "دفعہ 10 اور 11 سی پی سی کا باہمی فرق لازمی یاد رکھیں۔"
      },
      aspirant: {
        overviewEn: "High yield exam focus: Rejection of Plaint (Order VII Rule 11) and Temporary Injunctions (Order XXXIX Rules 1 & 2).",
        overviewUr: "امتحانات کا پسندیدہ سوال: رددِ دعویٰ (ارڈر 7 رول 11) اور سٹے آرڈر کے اصول۔",
        tipEn: "Memorize 4 grounds of Order VII Rule 11 CPC.",
        tipUr: "ارڈر 7 رول 11 کے چاروں نکات زبانی یاد کریں۔"
      }
    },
    trustMetadata: {
      officialSource: "Code of Civil Procedure 1908 & West Pakistan Civil Courts Ordinance 1962",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "court-family",
    nameEn: "Family Courts (Family Judge)",
    nameUr: "فیملی کورٹس (فیملی جج)",
    nameRoman: "Family Courts",
    category: "Judicial Courts",
    purposeEn: "Exclusive jurisdiction over matrimonial disputes, Khula, divorce, maintenance, child custody, and dowry recovery.",
    purposeUr: "خلع، طلاق، نان نفقہ، بچوں کی تحویل (کسٹڈی)، اور سامانِ جہیز کی برآمدگی کے لیے مخصوص عدالتی نظام۔",
    purposeRoman: "Khula, maintenance, child custody aur dowry recovery ke family cases.",
    jurisdictionEn: "Districts across Pakistan under Family Courts Act 1964; simplified procedures & no technical CPC evidence rules apply.",
    jurisdictionUr: "فیملی کورٹس ایکٹ 1964 کے تحت قائم؛ جہاں عام پیچیدہ سی پی سی لاگو نہیں ہوتی تاکہ جلد فیصلہ ہو۔",
    jurisdictionRoman: "Family Courts Act 1964 ke tehat fast-track resolution.",
    casesHeardEn: [
      "Dissolution of Marriage (Khula) / Divorce",
      "Maintenance of Wife & Children (Nan-Nafaqa)",
      "Custody of Children & Guardianship Matters",
      "Recovery of Dowry Articles (Saman-e-Jahez) & Dower (Mahr)",
      "Restoration of Conjugal Rights"
    ],
    casesHeardUr: [
      "تنسیخِ نکاح بذرائع خلع یا طلاق",
      "خاتون اور بچوں کا نان نفقہ (خرچہ)",
      "بچوں کی تحویل اور سرپرستی (گارڈین شپ)",
      "سامانِ جہیز اور حقِ مہر کی برآمدگی",
      "حقوقِ زوجیت کی بحالی"
    ],
    casesHeardRoman: [
      "Khula/Divorce, Maintenance, Child Custody, Dowry recovery."
    ],
    whoCanFileEn: "Wife, Husband, or Guardian of minor child through Family Court petition.",
    whoCanFileUr: "بیوی، شوہر، یا بچے کا سرپرست/گارڈین۔",
    whoCanFileRoman: "Wife, Husband ya Minor Child ka Guardian.",
    basicProcedureEn: [
      "Filing of Family Suit along with list of witnesses & documents.",
      "Summons issued via Courier, Newspaper & Notice.",
      "Pre-Trial Reconciliation session conducted by Family Judge.",
      "Evidence recording (Affidavits & Cross examination).",
      "Post-Trial Reconciliation & Final Judgment."
    ],
    basicProcedureUr: [
      "فیملی سوٹ کا اندراج اور تمام دستاویزات کا ساتھ منسلک ہونا۔",
      "سمن کا اجراء بذرائع کوریئر اور اخبار اشتہار۔",
      "فیملی جج کے سامنے پری ٹرائل مصالحتی سیشن (سمجھوتہ کوشش)۔",
      "شہادتوں کا قلمبند ہونا۔",
      "پوسٹ ٹرائل مصالحتی سیشن اور حتمی فیصلہ۔"
    ],
    basicProcedureRoman: [
      "Family Suit dakhil hona, Pre-trial reconciliation, Evidence, Final Judgment."
    ],
    importantDocumentsEn: [
      "Nikahnama (Marriage Certificate) Copy",
      "List of Dowry Articles (Saman-e-Jahez List)",
      "Birth Certificates / B-Form of Minor Children",
      "Proof of Husband's Income (Salary slip / Business proof)"
    ],
    importantDocumentsUr: [
      "نکاح نامہ کی کاپی",
      "سامانِ جہیز کی فرشت",
      "بچوں کا نادرا بی فارم / برتھ سرٹیفکیٹ",
      "شوہر کی آمدنی کا ثبوت (سیلری سلپ)"
    ],
    importantDocumentsRoman: [
      "Nikahnama, Jahez list, Children B-form, Husband income proof."
    ],
    possibleOutcomesEn: [
      "Decree of Khula / Dissolution of Marriage",
      "Monthly Maintenance order for Wife/Children",
      "Custody Schedule & Visitation Rights for Father",
      "Decree for Dowry Articles / Equivalent Value"
    ],
    possibleOutcomesUr: [
      "خلع کی ڈگری",
      "ماہانہ نان نفقہ کی منظوری (بچوں و بیوی کے لیے)",
      "بچوں کی ملاقات کا باقاعدہ شیڈول",
      "سامانِ جہیز یا اس کی مالی قیمت کی واپسی کا حکم"
    ],
    possibleOutcomesRoman: [
      "Khula decree, Maintenance fixed, Visitation schedule, Dowry decree."
    ],
    appealProcessEn: "Appeal lies to District Judge within 30 days under Sec 14 Family Courts Act 1964 (Khula decree is non-appealable).",
    appealProcessUr: "سیشن جج کے پاس 30 دن میں اپیل (خلع کی ڈگری کے خلاف اپیل نہیں ہو سکتی)۔",
    appealProcessRoman: "District Judge ke paas 30 days mein appeal (Khula non-appealable).",
    relatedLaws: ["West Pakistan Family Courts Act 1964", "Guardians and Wards Act 1890", "Muslim Family Laws Ordinance 1961"],
    relatedGuides: [
      { id: "family-law-guide", titleEn: "Family Law & Khula Guide", titleUr: "فیملی لا، نان نفقہ اور خلع کی رہنما کتاب" }
    ],
    relatedFaqs: [
      {
        questionEn: "Is Khula appealable by the husband in Family Court?",
        questionUr: "کیا فیملی کورٹ کے خلع کے فیصلے پر شوہر اپیل کر سکتا ہے؟",
        questionRoman: "Kya Khula decree par husband appeal kar sakta hai?",
        answerEn: "No, under Section 14(2) of the Family Courts Act 1964, a decree for dissolution of marriage / Khula is final and non-appealable.",
        answerUr: "جی نہیں، فیملی کورٹس ایکٹ کی دفعہ 14(2) کے تحت خلع کی ڈگری حتمی ہوتی ہے اور اس کے خلاف اپیل نہیں ہو سکتی۔",
        answerRoman: "Nahi, Khula decree final hoti hai aur appeal-able nahi hoti."
      }
    ],
    roleViews: {
      citizen: {
        overviewEn: "Family Courts focus on speedy resolution of marital and child maintenance issues.",
        overviewUr: "فیملی کورٹس خاندانی تنازعات اور بچوں کے نان نفقہ کو جلد حل کرنے کے لیے بنائی گئی ہیں۔",
        tipEn: "Keep proof of monthly household expenses and school fee slips.",
        tipUr: "بچوں کی اسکول فیس اور گھریلو اخراجات کی رسیدیں محفوظ رکھیں۔"
      },
      police: {
        overviewEn: "Police have no role in family court proceedings except serving court warrants or executing custody orders upon specific court direction.",
        overviewUr: "فیملی کورٹ میں پولیس کا کردار صرف عدالتی وارنٹ اور تحویلِ طفل کے احکامات پر عمل درآمد تک محدود ہوتا ہے۔",
        tipEn: "Ensure female police officer accompanies during child recovery search warrants.",
        tipUr: "بچے کی برآمدگی کے عدالتی وارنٹ پر ہمیشہ خاتون پولیس کانسٹیبل کو ساتھ رکھیں۔"
      },
      student: {
        overviewEn: "Study Schedule of Family Courts Act 1964, Summary Procedures, and Pre/Post Trial Reconciliation Mandate.",
        overviewUr: "فیملی کورٹس ایکٹ 1964 کے شیڈول اور لازمی مصالحتی سیشنز کا مطالعہ کریں۔",
        tipEn: "Focus on Section 12-A regarding 6-month trial completion mandate.",
        tipUr: "دفعہ 12-A کے تحت 6 ماہ میں کیس کا فیصلہ کرنے کے قانون کو لکھیے۔"
      },
      aspirant: {
        overviewEn: "Key Judicial Exam question: Dower entitlement upon Khula, Maintenance for past vs future period, and Interim Maintenance under Sec 17-A.",
        overviewUr: "امتحانات کا اہم ترین سوال: عبوری نان نفقہ زیرِ دفعہ 17-A اور خلع کے وقت حقِ مہر کی واپسی۔",
        tipEn: "Memorize Section 17-A provisions regarding interim maintenance of children.",
        tipUr: "دفعہ 17-A کے تحت بچوں کا عبوری خرچہ لگوانے کے قوانین پڑھیں۔"
      }
    },
    trustMetadata: {
      officialSource: "West Pakistan Family Courts Act 1964 & Guardians and Wards Act 1890",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "court-juvenile",
    nameEn: "Juvenile Courts (Juvenile Justice System)",
    nameUr: "جووینائل کورٹس (کم سن / نابالغ افراد کی عدالت)",
    nameRoman: "Juvenile Courts",
    category: "Judicial Courts",
    purposeEn: "Specialized trial of children below 18 years under Juvenile Justice System Act 2018 ensuring rehabilitation and privacy.",
    purposeUr: "18 سال سے کم عمر بچوں کے ٹرائل کے لیے مخصوص عدالت جو بچوں کی اصلاح اور رازداری کو یقینی بناتی ہے۔",
    purposeRoman: "18 saal se kam umar bacchon ka trial aur rehabilitation.",
    jurisdictionEn: "Exclusive Juvenile Courts established under JJSA 2018 in every district across Pakistan.",
    jurisdictionUr: "جووینائل جسٹس سسٹم ایکٹ 2018 کے تحت ہر ضلع میں قائم۔",
    jurisdictionRoman: "Juvenile Justice System Act 2018 ke tehat district level.",
    casesHeardEn: [
      "Offenses committed by persons under 18 years of age (Minor, Major, Heinous)",
      "Bail applications for juvenile accused",
      "Rehabilitation & Observation Home placements"
    ],
    casesHeardUr: [
      "18 سال سے کم عمر افراد کا ہر قسم کا جرم",
      "کم سن ملزمان کی ضمانتیں",
      "اصلاحی گھروں (ری ہیبلی ٹیشن) میں منتقل کرنا"
    ],
    casesHeardRoman: [
      "Juveniles under 18 offenses & Rehabilitation orders."
    ],
    whoCanFileEn: "Police via Challan, Probation Officer, or Legal Guardian of the child.",
    whoCanFileUr: "پولیس بذرائع چالان، پروبیشن افسر، یا کم سن بچے کا سرپرست۔",
    whoCanFileRoman: "Police, Probation Officer ya Child ka Guardian.",
    basicProcedureEn: [
      "Age determination by Court/Medical Board (NADRA Birth Cert/Bone OSS Test).",
      "Trial conducted in camera (private court room without public/media).",
      "Assistance by Legal Aid Member & Probation Officer report.",
      "Concluded within 6 months of trial commencement."
    ],
    basicProcedureUr: [
      "عمر کا تعین بذریعہ میڈیکل بورڈ يا نادرا ریکارڈ۔",
      "ان کیمرہ ٹرائل (میڈیا یا عام عوام کی عدم موجودگی میں بند کمرہ سماعت)۔",
      "پروبیشن افسر کی رپورٹ اور مفت قانونی امداد۔",
      "6 ماہ میں ٹرائل مکمل کرنے کا قانونی لازمی وقت۔"
    ],
    basicProcedureRoman: [
      "In-camera trial, age determination, 6 months deadline."
    ],
    importantDocumentsEn: [
      "NADRA B-Form or Matriculation Certificate",
      "Medical Board Ossification Report for Age",
      "Probation Officer Social Investigation Report",
      "Juvenile Bail Bond Application"
    ],
    importantDocumentsUr: [
      "نادرا بی فارم یا میٹرک کی سند",
      "عمر کے تعئین کے لیے میڈیکل بورڈ رپورٹ",
      "پروبیشن افسر کی سماجی اصلاحی رپورٹ",
      "جووینائل ضمانت نامہ"
    ],
    importantDocumentsRoman: [
      "NADRA B-Form, Medical Age Report, Probation report."
    ],
    possibleOutcomesEn: [
      "Release on Probation under care of Guardian",
      "Placement in Certified Observation Home / Juvenile Rehabilitation Center",
      "No juvenile can be awarded Death Penalty or Handcuffed"
    ],
    possibleOutcomesUr: [
      "پروبیشن افسر یا سرپرست کی نگرانی میں مشروط رہائی",
      "اصلاحی سنٹر یا ابزروبیشن ہوم بھیجنا",
      "کسی نابالغ کو سزائے موت یا ہتھکڑی نہیں لگائی جا سکتی"
    ],
    possibleOutcomesRoman: [
      "Probation release, Observation home, No death penalty."
    ],
    appealProcessEn: "Appeal lies to High Court within 30 days under Section 19 of Juvenile Justice System Act 2018.",
    appealProcessUr: "ہائی کورٹ میں 30 دن کے اندر اپیل (دفعہ 19)۔",
    appealProcessRoman: "High Court mein 30 days ke andar appeal.",
    relatedLaws: ["Juvenile Justice System Act (JJSA) 2018", "Probation of Offenders Ordinance 1960", "CrPC 1898"],
    relatedGuides: [
      { id: "juvenile-rights-guide", titleEn: "Juvenile Rights Guide", titleUr: "کم سن بچوں کے عدالتی حقوق" }
    ],
    relatedFaqs: [
      {
        questionEn: "Can a juvenile under 18 be given the death penalty in Pakistan?",
        questionUr: "کیا پاکستان میں 18 سال سے کم عمر بچے کو سزائے موت دی جا سکتی ہے؟",
        questionRoman: "Kya juvenile ko death penalty di ja sakti hai?",
        answerEn: "No, Section 16 of JJSA 2018 strictly prohibits death penalty and corporal punishment for any child below 18 years.",
        answerUr: "جی نہیں، جووینائل ایکٹ کی دفعہ 16 کے تحت 18 سال سے کم عمر فرد کو سزائے موت نہیں دی جا سکتی۔",
        answerRoman: "Nahi, JJSA 2018 ke tehat Death Penalty bilkul mana hai."
      }
    ],
    roleViews: {
      citizen: {
        overviewEn: "Juvenile courts protect children under 18 from harsh adult jail systems.",
        overviewUr: "جووینائل کورٹس بچوں کو بالغوں کی سخت جیل کی ماحول سے بچاتی ہیں۔",
        tipEn: "Immediately present B-form or Matric cert if child is wrongfully arrested.",
        tipUr: "بچے کی گرفتاری پر فوراً نادرا بی فارم یا میٹرک کا رزلٹ کارڈ پیش کریں۔"
      },
      police: {
        overviewEn: "Strictly prohibited from putting handcuffs on juveniles or detaining them in police lockups with adult criminals.",
        overviewUr: "کم سن بچوں کو ہتھکڑی لگانا اور بالغ مجرموں کے ساتھ لاک اپ میں رکھنا سخت ممنوع ہے۔",
        tipEn: "Inform Probation Officer immediately upon arresting a child.",
        tipUr: "کم سن بچے کی گرفتاری پر فوراً پروبیشن افسر کو مطلع کریں۔"
      },
      student: {
        overviewEn: "Study classification of offenses under JJSA 2018: Minor, Major, and Heinous Offenses.",
        overviewUr: "جووینائل قانون میں جرائم کی تینوں اقسام (معمولی، درمیانے، اور سنگین) کا مطالعہ کریں۔",
        tipEn: "Understand distinction between Observation Home and Juvenile Rehabilitation Center.",
        tipUr: "ابزرویشن ہوم اور ری ہیبلی ٹیشن سنٹر کا فرق لازمی سمجھیں۔"
      },
      aspirant: {
        overviewEn: "Important Judicial Exam Topic: Age determination criteria and Sec 6 JJSA 2018 bail mandate.",
        overviewUr: "امتحانات کا اہم نقطہ: عمر کے تعین کا طریقہ کار اور جووینائل ضمانت کے اصول۔",
        tipEn: "Memorize Section 6 JJSA regarding mandatory bail in minor/major offenses.",
        tipUr: "دفعہ 6 کے لازمی ضمانت کے نکات یاد کریں۔"
      }
    },
    trustMetadata: {
      officialSource: "Juvenile Justice System Act 2018",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "court-sessions",
    nameEn: "Sessions & Additional Sessions Courts",
    nameUr: "سیشنز و ایڈیشنل سیشنز کورٹس",
    nameRoman: "Sessions & Additional Sessions Courts",
    category: "Judicial Courts",
    purposeEn: "Principal criminal court for major offenses (Murder 302, Dacoity, Rape) and appellate authority over Magistrates.",
    purposeUr: "قتل، ڈکیتی اور زنا جیسے سنگین جرائم کا مرکزی ٹرائل کورٹ اور میجسٹریٹ کے فیصلوں کا اپیلٹ فورم۔",
    purposeRoman: "Major crimes (Murder, Dacoity) ka main trial court.",
    jurisdictionEn: "District-wide jurisdiction headed by District & Sessions Judge and Additional Sessions Judges.",
    jurisdictionUr: "ضلعی سطح کا سب سے بڑا عدالتی فورم جہاں سیشن جج اور ایڈیشنل سیشن ججز کیسز سنتے ہیں۔",
    jurisdictionRoman: "District level main Criminal Trial and Appeal Court.",
    casesHeardEn: [
      "Murder Trials (Sec 302 PPC / Qisas & Diyat)",
      "Dacoity & Robbery (Sec 392/395 PPC)",
      "Rape & Sexual Assault Cases (Sec 376 PPC)",
      "Pre-Arrest Bail Applications (Sec 498 CrPC)",
      "Appeals against Magistrate Decisions"
    ],
    casesHeardUr: [
      "قتل کے مقدمات (دفعہ 302 PPC قصاص و دیت)",
      "ڈکیتی اور رہزنی (دفعہ 392/395 PPC)",
      "زنا بالجبرا کے مقدمات (دفعہ 376 PPC)",
      "قبل از گرفتاری ضمانت (دفعہ 498 CrPC)",
      "میجسٹریٹ کے فیصلوں کے خلاف اپیلیں"
    ],
    casesHeardRoman: [
      "Murder 302, Dacoity, Pre-arrest bail 498, Appeals."
    ],
    whoCanFileEn: "State via Public Prosecutor (Challan) or Aggrieved Citizen (Private Murder Complaint).",
    whoCanFileUr: "سرکار بذرائع پبلک پراسیکیوٹر یا سائل بذریعہ نجی استغاثہ۔",
    whoCanFileRoman: "State Public Prosecutor ya Private Complainant.",
    basicProcedureEn: [
      "Committal of trial from Magistrate to Sessions Court.",
      "Supply of Statements under Sec 265-C CrPC.",
      "Charge Framing under Sec 265-D CrPC.",
      "Prosecution Evidence, Medical Expert Testimony & Defense Evidence.",
      "Judgment (Death Sentence / Life Imprisonment / Acquittal)."
    ],
    basicProcedureUr: [
      "کیس کی میجسٹریٹ سے سیشن کورٹ کو منتقلی۔",
      "ملزم کو تمام نقول کا مفت ملنا (دفعہ 265-C)۔",
      "فردِ جرم کا عائد ہونا (دفعہ 265-D)۔",
      "گواہان و میڈیکل ڈاکٹر کی شہادت اور بحث۔",
      "حتمی فیصلہ (سزائے موت، عمر قید یا بریت)۔"
    ],
    basicProcedureRoman: [
      "Committal, Copies supply, Charge framing, Evidence, Sentence."
    ],
    importantDocumentsEn: [
      "Full Police Challan (Sec 173 CrPC)",
      "Autopsy / Post-Mortem Medical Report",
      "Forensic Science Agency (PFSA) Ballistic Report",
      "Ocular Witness Statements (Sec 161 CrPC)"
    ],
    importantDocumentsUr: [
      "مکمل پولیس چالان رپورٹ",
      "پوسٹ مارٹم رپورٹ (پوسٹ مارٹم میڈیکل)",
      "پنجاب فارنزک سائنس ایجنسی رپورٹ",
      "چشم دید گواہوں کے بیانات"
    ],
    importantDocumentsRoman: [
      "Challan, Post-Mortem Report, PFSA Forensic Report."
    ],
    possibleOutcomesEn: [
      "Capital Punishment / Death Sentence (Subject to High Court confirmation)",
      "Life Imprisonment (25 Years)",
      "Acquittal giving benefit of doubt"
    ],
    possibleOutcomesUr: [
      "سزائے موت (ہائی کورٹ کی توثیق کے مشروط)",
      "عمر قید (25 سال)",
      "شک کا فائدہ دے کر باکثرت بریت"
    ],
    possibleOutcomesRoman: [
      "Death sentence, Life imprisonment, Acquittal."
    ],
    appealProcessEn: "Appeal lies to Provincial High Court within 30 days under Sec 410 CrPC (Death sentence requires Sec 374 High Court Reference).",
    appealProcessUr: "ہائی کورٹ میں 30 دن کے اندر اپیل (سزائے موت پر ہائی کورٹ کی توثیق لازم ہے)۔",
    appealProcessRoman: "High Court mein 30 days ke andar appeal.",
    relatedLaws: ["Code of Criminal Procedure 1898", "Pakistan Penal Code 1860", "Qanun-e-Shahadat Order 1984"],
    relatedGuides: [
      { id: "criminal-trial-guide", titleEn: "Criminal Trial Step-by-Step", titleUr: "فوجداری ٹرائل کا مکمل طریقہ" }
    ],
    relatedFaqs: [
      {
        questionEn: "Does a death sentence passed by a Sessions Judge execute immediately?",
        questionUr: "کیا سیشن جج کی سزائے موت پر فوری عمل درآمد ہوتا ہے؟",
        questionRoman: "Kya death sentence par fawran execution hoti hai?",
        answerEn: "No, under Section 374 CrPC, every death sentence MUST be confirmed by a Division Bench of the High Court before execution.",
        answerUr: "جی نہیں، دفعہ 374 کے تحت ہائی کورٹ کے دو ججوں کے بینچ کی توثیق کے بغیر سزائے موت پر عمل درآمد نہیں ہو سکتا۔",
        answerRoman: "Nahi, High Court ki confirmation (Sec 374) ke bina execution nahi ho sakti."
      }
    ],
    roleViews: {
      citizen: {
        overviewEn: "Sessions Courts handle major criminal offenses including murder and dacoity.",
        overviewUr: "سیشن کورٹس میں قتل اور ڈکیتی جیسے بڑے سنگین مقدمات کی سماعت ہوتی ہے۔",
        tipEn: "Ensure medical examination is conducted immediately after any physical assault.",
        tipUr: "کسی بھی حملے یا زدوکوب پر فوری میڈیکل معائنہ کروائیں۔"
      },
      police: {
        overviewEn: "Investigating Officers must ensure chain of custody for weapons recovered and send them to PFSA promptly.",
        overviewUr: "تفتشی افسر برآمد شدہ اسلۂ و دیگر شواہد کو فوری فارنزک لیبارٹری بھیجنے کا پابند ہے۔",
        tipEn: "Maintain strict parcel seal integrity for forensic evidence.",
        tipUr: "فارنزک پارسل کی مہر کو محفوظ رکھیں۔"
      },
      student: {
        overviewEn: "Study Chapter XXII-A CrPC (Charge & Trial before Court of Session) Sections 265-A to 265-N.",
        overviewUr: "ضابطہ فوجداری کی دفعات 265-A تا 265-N سیشنز ٹرائل کا عمیق مطالعہ کریں۔",
        tipEn: "Understand Sec 265-K power of acquittal at any stage.",
        tipUr: "دفعہ 265-K کے تحت کسی بھی مرحلے پر بریت کے اختیارات پڑھیں۔"
      },
      aspirant: {
        overviewEn: "Core Exam Topic: Section 374 Murder Reference and difference between Sec 497 and 498 CrPC Bails.",
        overviewUr: "امتحان کا سب سے اہم سوال: آرٹیکل 374 مرڈر ریفرنس اور ضمانت قبل از گرفتاری و بعد از گرفتاری کا فرق۔",
        tipEn: "Memorize principles of bail under Section 497 CrPC (prohibitory clause).",
        tipUr: "دفعہ 497 کی ممنوعہ شق اور ضمانت کے اصول ازبر کریں۔"
      }
    },
    trustMetadata: {
      officialSource: "Code of Criminal Procedure 1898",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "court-atc",
    nameEn: "Anti-Terrorism Courts (ATC)",
    nameUr: "انسدادِ دہشت گردی کی خصوصیت عدالتیں (ATC)",
    nameRoman: "Anti-Terrorism Courts (ATC)",
    category: "Special Courts & Tribunals",
    purposeEn: "Speedy trial of terrorist acts, sectarian violence, extortion (Parcha Bhatta), and heinous crimes under ATA 1997.",
    purposeUr: "دہشت گردی، بھتہ خوری، فرقہ وارانہ تشدد اور سنگین جرائم کے فوری ٹرائل کے لیے قائم خصوصی عدالتیں۔",
    purposeRoman: "Anti-Terrorism Act 1997 ke tehat speedy trial.",
    jurisdictionEn: "Specialized ATC Courts designated per region under Anti-Terrorism Act 1997 with 7-day trial timelines.",
    jurisdictionUr: "انسدادِ دہشت گردی ایکٹ 1997 کے تحت قائم جہاں 7 دن کے اندر روزانہ کی بنیاد پر ٹرائل کا قانون ہے۔",
    jurisdictionRoman: "Anti-Terrorism Act 1997, fast-track daily trial.",
    casesHeardEn: [
      "Acts of Terrorism & Bomb Blasts (Sec 6/7 ATA)",
      "Extortion & Bhatta Demands (Sec 6(2)(k) ATA)",
      "Kidnapping for Ransom (Sec 365-A PPC / ATA)",
      "Sectarian Target Killing & Hate Speech",
      "Attacks on Armed Forces & State Infrastructure"
    ],
    casesHeardUr: [
      "دہشت گردی اور بم دھماکے (دفعہ 6/7 ATA)",
      "بھتہ خوری اور پرچہ بھتہ (دفعہ 6 ATA)",
      "تاوان کے لیے اغواء (دفعہ 365-A)",
      "فرقہ وارانہ ٹارگٹ کلنگ",
      "سرکاری و عسکری تنصیبات پر حملے"
    ],
    casesHeardRoman: [
      "Terrorism, Extortion/Bhatta, Ransom kidnapping."
    ],
    whoCanFileEn: "State via Counter-Terrorism Department (CTD) Police or Joint Investigation Team (JIT).",
    whoCanFileUr: "محکمہ انسدادِ دہشت گردی (CTD) یا جے آئی ٹی بذرائع چالان۔",
    whoCanFileRoman: "CTD Police ya JIT Challan.",
    basicProcedureEn: [
      "Investigation by Joint Investigation Team (JIT).",
      "7-Day day-to-day continuous trial mandate.",
      "Admissibility of confessions before Senior Police Officer (Sec 21-H ATA).",
      "Witness protection & Video Link testimony."
    ],
    basicProcedureUr: [
      "مشترکہ تفتیشی ٹیم (JIT) کی تحقیقات۔",
      "روزانہ کی بنیاد پر 7 دن میں ٹرائل مکمل کرنے کی ہدایت۔",
      "ایس ایس پی افسر کے سامنے اعترافی بیان کا قابلِ قبول ہونا (دفعہ 21-H)۔",
      "گواہوں کی حفاظت اور ویڈیو لنک کے ذریعے گواہی۔"
    ],
    basicProcedureRoman: [
      "JIT Investigation, 7-day daily trial, Witness protection."
    ],
    importantDocumentsEn: [
      "JIT Inquiry Report",
      "CTD FIR Copy & Explosive Material Recovery Memo",
      "Call Data Record (CDR) & Geofencing Analysis",
      "Forensic Explosive / Ballistic Analysis"
    ],
    importantDocumentsUr: [
      "جے آئی ٹی رپورٹ",
      "سی ٹی ڈی ایف آئی آر اور بارودی مواد کا فردِ مقبوضگی",
      "موبائل سی ڈی آر اور جیو فینسنگ رپورٹ",
      "فارنزک ایکسپلوسو تجزیہ"
    ],
    importantDocumentsRoman: [
      "JIT Report, CTD FIR, CDR & Geofencing data."
    ],
    possibleOutcomesEn: [
      "Death Penalty or Life Imprisonment + Property Forfeiture",
      "Acquittal due to lack of evidence"
    ],
    possibleOutcomesUr: [
      "سزائے موت یا عمر قید بمعہ جائیداد کی ضبطی",
      "عدم ثبوت پر بریت"
    ],
    possibleOutcomesRoman: [
      "Death Sentence / Life Imprisonment, Acquittal."
    ],
    appealProcessEn: "Appeal lies directly to High Court Division Bench within 15 days under Sec 25 ATA 1997.",
    appealProcessUr: "ہائی کورٹ کے دو رکنی بینچ کے پاس صرف 15 دن میں اپیل (دفعہ 25)۔",
    appealProcessRoman: "High Court Division Bench mein 15 days mein appeal.",
    relatedLaws: ["Anti-Terrorism Act (ATA) 1997", "Explosive Substances Act 1908", "Protection of Pakistan Act"],
    relatedGuides: [
      { id: "atc-procedure-guide", titleEn: "ATC & Special Courts Overview", titleUr: "انسدادِ دہشت گردی کی عدالت کا جائزہ" }
    ],
    relatedFaqs: [
      {
        questionEn: "What is the time limit for filing an appeal against an ATC judgment?",
        questionUr: "اے ٹی سی (ATC) کے فیصلے کے خلاف اپیل دائر کرنے کا وقت کتنا ہوتا ہے؟",
        questionRoman: "ATC appeal ka time limit kitna hai?",
        answerEn: "Under Section 25 ATA 1997, the appeal MUST be filed within 15 days before the High Court Division Bench.",
        answerUr: "انسدادِ دہشت گردی ایکٹ کی دفعہ 25 کے تحت 15 دن کے اندر ہائی کورٹ میں اپیل دائر کرنا لازم ہے۔",
        answerRoman: "Section 25 ATA ke tehat 15 days ke andar High Court appeal zaroori hai."
      }
    ],
    roleViews: {
      citizen: {
        overviewEn: "ATC courts handle heinous offenses like extortion, terrorism, and ransom kidnapping.",
        overviewUr: "بھتہ خوری اور دہشت گردی کے مقدمات کے لیے اے ٹی سی کورٹ سے رجوع کیا جاتا ہے۔",
        tipEn: "Immediately report extortion calls to CTD Helpline 1600.",
        tipUr: "بھتہ کی کال پر فوراً سی ٹی ڈی ہیلپ لائن 1600 پر رابطہ کریں۔"
      },
      police: {
        overviewEn: "CTD officers must complete JIT within 14 days and ensure proper geofencing CDR evidence.",
        overviewUr: "سی ٹی ڈی تفتیشی افسران 14 دن میں جے آئی ٹی مکمل کریں اور جیو فینسنگ ریکارڈ جمع کریں۔",
        tipEn: "Ensure witness anonymity protocols under Section 21-M ATA.",
        tipUr: "گواہوں کے نام اور شناخت خفیہ رکھیں۔"
      },
      student: {
        overviewEn: "Analyze Schedule III of ATA 1997 for Scheduled Offenses and Section 6 definition of Terrorism.",
        overviewUr: "دہشت گردی کی تعریف (دفعہ 6) اور شیڈول 3 کے جرائم کا مطالعہ کریں۔",
        tipEn: "Understand scope of Section 21-H regarding police confession admissibility.",
        tipUr: "دفعہ 21-H کے تحت اعترافِ جرم کے قوانین کا جائز لیں۔"
      },
      aspirant: {
        overviewEn: "Key Exam Topic: Section 6 ATA definition of Terrorism, JIT powers, and appeal limitation (15 days).",
        overviewUr: "امتحانی سوالات: دہشت گردی کی قانونی تعریف اور 15 دن کی اپیل کی محدود مدت۔",
        tipEn: "Memorize elements of Section 6 ATA 1997.",
        tipUr: "دفعہ 6 کے تمام اجزاء زبانی یاد کریں۔"
      }
    },
    trustMetadata: {
      officialSource: "Anti-Terrorism Act 1997",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "court-nab",
    nameEn: "Accountability Courts (NAB Courts)",
    nameUr: "احتساب کورٹس (نیب کورٹس)",
    nameRoman: "Accountability Courts (NAB)",
    category: "Special Courts & Tribunals",
    purposeEn: "Trial of mega financial corruption, abuse of official authority, and money laundering by public office holders.",
    purposeUr: "سرکاری افسران اور عوامی نمائندوں کی مالی بدعنوانی، کرپشن، اور منی لانڈرنگ کے مقدمات۔",
    purposeRoman: "Public office holders ki corruption aur money laundering trial.",
    jurisdictionEn: "Federal and Provincial Accountability Courts established under National Accountability Ordinance (NAO) 1999.",
    jurisdictionUr: "قومی احتساب آرڈیننس 1999 کے تحت قائم وفاقی و صوبائی عدالتیں۔",
    jurisdictionRoman: "NAO 1999 ke tehat mega financial corruption cases.",
    casesHeardEn: [
      "Corruption & Corruption Practices (Sec 9 NAO 1999)",
      "Assets Beyond Known Sources of Income",
      "Abuse of Authority by Public Servants",
      "Financial Fraud & Illegal Banking Schemes",
      "Money Laundering & Kickbacks in Govt Contracts"
    ],
    casesHeardUr: [
      "کرپشن اور کرپٹ پریکٹسز (دفعہ 9 NAO)",
      "آمدن سے زائد اثاثے بنانا",
      "اختیارات کا ناجائز استعمال",
      "عوامی دھوکہ دہی اور ڈبل شاہ طرز اسکیمیں",
      "سرکاری ٹھیکوں میں کک بیکس اور منی لانڈرنگ"
    ],
    casesHeardRoman: [
      "Corruption Sec 9, Assets beyond means, Abuse of power."
    ],
    whoCanFileEn: "National Accountability Bureau (NAB) via Reference filed by Prosecutor General Accountability.",
    whoCanFileUr: "نیب ہیڈکوارٹر بذرائع ریفرنس۔",
    whoCanFileRoman: "NAB Bureau via Corruption Reference.",
    basicProcedureEn: [
      "Inquiry and Investigation by NAB Officers.",
      "Approval of Reference by NAB Executive Board.",
      "Summons/Warrant and Trial in Accountability Court.",
      "Voluntary Return (VR) or Plea Bargain (Sec 25 NAO) option.",
      "Judgment within statutory period."
    ],
    basicProcedureUr: [
      "نیب کی انکوائری اور انویسٹی گیشن۔",
      "نیب ایگزیکٹو بورڈ سے ریفرنس کی منظوری۔",
      "احتساب عدالت میں ریفرنس کا دائر ہونا اور ٹرائل۔",
      "پلی بارگین یا رضاکارانہ واپسی کا آپشن (دفعہ 25)۔",
      "حتمی عدالتی فیصلہ۔"
    ],
    basicProcedureRoman: [
      "Inquiry, Executive Board approval, Reference filing, Plea Bargain option, Judgment."
    ],
    importantDocumentsEn: [
      "NAB Corruption Reference Document",
      "JIT Financial Audit & Money Trail Records",
      "FBR Wealth Statements & Tax Returns",
      "Bank Account Statements & Property Valuation Reports"
    ],
    importantDocumentsUr: [
      "نیب کرپشن ریفرنس کی کاپی",
      "مالیاتی آڈٹ اور منی ٹریل ریکارڈ",
      "ایف بی آر گوشوارے اور ٹیکس ریٹرنز",
      "بینک سٹیٹمنٹس اور جائیداد کی تصدیقی رپورٹس"
    ],
    importantDocumentsRoman: [
      "NAB Reference, Money Trail, FBR Tax returns, Bank Statements."
    ],
    possibleOutcomesEn: [
      "Rigorous Imprisonment up to 14 years + Disqualification from Public Office for 10 years",
      "Recovery of Corrupt Proceeds & Fine",
      "Acquittal / Quashing of Reference"
    ],
    possibleOutcomesUr: [
      "14 سال تک قیدِ با مشقت اور 10 سال کے لیے نااہلی",
      "کرپشن کے پیسے کی ضبطی اور بھاری جرمانہ",
      "عدم ثبوت کی بنا پر بریت"
    ],
    possibleOutcomesRoman: [
      "14 Yrs Imprisonment + 10 Yrs Disqualification, Fine, Acquittal."
    ],
    appealProcessEn: "Appeal lies directly to High Court Division Bench within 10 days of judgment under Sec 32 NAO 1997.",
    appealProcessUr: "ہائی کورٹ کے ڈویژن بینچ میں صرف 10 دن کے اندر اپیل (دفعہ 32)۔",
    appealProcessRoman: "High Court Division Bench mein 10 days mein appeal.",
    relatedLaws: ["National Accountability Ordinance (NAO) 1999", "Anti-Money Laundering Act 2010"],
    relatedGuides: [
      { id: "atc-procedure-guide", titleEn: "Special Courts & Anti-Corruption", titleUr: "نیب اور خصوصی عدالتوں کا قانون" }
    ],
    relatedFaqs: [
      {
        questionEn: "What is the disqualification period for a person convicted by NAB Court?",
        questionUr: "نیب کورٹ سے سزا یافتہ شخص کتنے عرصے کے لیے عوامی عہدے کے لیے نااہل ہوتا ہے؟",
        questionRoman: "NAB conviction par kitne saal disqualification hoti hai?",
        answerEn: "Under NAO 1999, any person convicted is disqualified from holding public office or applying for bank loans for 10 years.",
        answerUr: "نیب آرڈیننس کے تحت سزا یافتہ شخص 10 سال کے لیے سرکاری عہدے اور بینک قرض کے لیے نااہل ہو جاتا ہے۔",
        answerRoman: "10 years tak public office aur bank loans ke liye disqualify hota hai."
      }
    ],
    roleViews: {
      citizen: {
        overviewEn: "NAB courts deal with public money corruption, mega scams, and financial frauds.",
        overviewUr: "عوامی پیسے کی کرپشن اور بڑے فراڈز کے خلاف نیب کورٹ کارروائی کرتی ہے۔",
        tipEn: "File formal complaints with documentary evidence at NAB Regional Headquarters.",
        tipUr: "نیب کو شکایت کے ساتھ تحریری ثبوت منسلک کریں۔"
      },
      police: {
        overviewEn: "Standard police do not investigate NAB cases unless assigned on deputation to NAB.",
        overviewUr: "عام پولیس نیب کیسز کی تفتیش نہیں کرتی، صرف نیب کی ٹیم یہ اختیار رکھتی ہے۔",
        tipEn: "Assist NAB in serving warrants when officially requested.",
        tipUr: "نیب کے وارنٹ پر عدالتی معاونت فراہم کریں۔"
      },
      student: {
        overviewEn: "Study Section 9 NAO 1999 (Offenses), Section 25 (Plea Bargain), and 10-day appeal limit.",
        overviewUr: "دفعہ 9 (کرپشن کی تعریف) اور دفعہ 25 (پلی بارگین) کا عمیق مطالعہ کریں۔",
        tipEn: "Analyze impact of recent NAB Amendment Acts of 2022/2023 on monetary thresholds.",
        tipUr: "نیب ترمیمات کے مالیاتی حد پر اثرات پڑھیں۔"
      },
      aspirant: {
        overviewEn: "Key Exam Focus: Onus of proof shifting under Sec 14 NAO and Plea Bargain vs Voluntary Return.",
        overviewUr: "امتحانات کا نکتہ: بارِ ثبوت کا ملزم پر منتقل ہونا (دفعہ 14) اور پلی بارگین کے قوانین۔",
        tipEn: "Memorize Section 14 NAO regarding presumption of corruption.",
        tipUr: "دفعہ 14 کے تحت بوجھِ ثبوت کے اصول یاد کریں۔"
      }
    },
    trustMetadata: {
      officialSource: "National Accountability Ordinance 1999 & Amendments",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal Scope"
    }
  },
  {
    id: "court-banking",
    nameEn: "Banking Courts",
    nameUr: "بینکنگ کورٹس",
    nameRoman: "Banking Courts",
    category: "Special Courts & Tribunals",
    purposeEn: "Adjudication of bank loan defaults, financial recovery, and banking frauds under Financial Institutions Ordinance 2001.",
    purposeUr: "بینکاری قرضوں کے ڈیفالٹ، رقم کی برآمدگی اور بینک فراڈز کے مقدمات کا فیصلہ۔",
    purposeRoman: "Bank default cases aur financial recovery.",
    jurisdictionEn: "Specialized Banking Courts in major divisions established under Financial Institutions (Recovery of Finances) Ordinance 2001.",
    jurisdictionUr: "فنانشل انسٹی ٹیوشنز آرڈیننس 2001 کے تحت ڈویژنل سطح پر قائم۔",
    jurisdictionRoman: "Financial Institutions Ordinance 2001 ke tehat establishment.",
    casesHeardEn: [
      "Bank Loan Default & Finance Recovery Suits",
      "Mortgage Property Sale & Foreclosure Suits",
      "Credit Card & Personal Loan Recovery",
      "Banking Fraud & Forgery Offenses"
    ],
    casesHeardUr: [
      "بینک لون ڈیفالٹ اور ریکوری کیسز",
      "رہن شدہ جائیداد کی نیلامی کے مقدمات",
      "کریڈٹ کارڈ اور پرسنل لون ریکوری",
      "بینک فراڈ اور جعل سازی"
    ],
    casesHeardRoman: [
      "Loan Default, Mortgage sale, Fraud cases."
    ],
    whoCanFileEn: "Financial Institutions (Banks) or Customer via Suit for Recovery / Leave to Defend.",
    whoCanFileUr: "بینک یا کسٹمر (چھوٹے و بڑے کاروباری ادارے)۔",
    whoCanFileRoman: "Banks ya Customer.",
    basicProcedureEn: [
      "Institution of Recovery Suit by Bank.",
      "Customer MUST file Application for Leave to Defend (PLA) within 30 days.",
      "If Leave to Defend refused, instant Decree passed.",
      "Execution of Decree via Auction of Mortgaged Property."
    ],
    basicProcedureUr: [
      "بینک کی طرف سے ریکوری سوٹ کا اندراج۔",
      "کسٹمر پر 30 دن میں دفاع کی اجازت (PLA) کی درخواست دینا لازم ہے۔",
      "دفاع کی اجازت نہ ملنے پر فوراً ڈگری کا جاری ہونا۔",
      "جائیداد کی نیلامی کے ذریعے رقم کی وصولی۔"
    ],
    basicProcedureRoman: [
      "Bank Suit, 30 days Leave to Defend, Decree, Auction."
    ],
    importantDocumentsEn: [
      "Finance Agreement & Promissory Note (Pranote)",
      "Mortgage Deed & Property Title Documents",
      "Statement of Account certified under Bankers Books Evidence Act"
    ],
    importantDocumentsUr: [
      "لون معاہدہ اور پرامسری نوٹ",
      "رہن نامہ (Mortgage Deed) اور رجسٹری",
      "بینکرز بکس ایویڈینس ایکٹ کے تحت تصدیق شدہ سٹیٹمنٹ"
    ],
    importantDocumentsRoman: [
      "Finance Agreement, Mortgage Deed, Certified Statement."
    ],
    possibleOutcomesEn: [
      "Decree for Recovery of Outstanding Principal + Cost of Funds",
      "Auction Sale Order for Mortgaged Property",
      "Dismissal if bank claim proven incorrect"
    ],
    possibleOutcomesUr: [
      "رقم کی برآمدگی کی ڈگری بمعہ ڈیمجز",
      "رہن شدہ جائیداد کی کھلی نیلامی کا حکم",
      "بینک دعوے کا خارج ہونا"
    ],
    possibleOutcomesRoman: [
      "Recovery Decree, Property Auction, Dismissal."
    ],
    appealProcessEn: "Appeal lies directly to High Court Division Bench within 30 days under Section 22 FIO 2001.",
    appealProcessUr: "ہائی کورٹ ڈویژن بینچ کے پاس 30 دن کے اندر اپیل (دفعہ 22)۔",
    appealProcessRoman: "High Court Division Bench mein 30 days mein appeal.",
    relatedLaws: ["Financial Institutions (Recovery of Finances) Ordinance 2001", "Banking Companies Ordinance 1962"],
    relatedGuides: [
      { id: "atc-procedure-guide", titleEn: "Special Courts Overview", titleUr: "بینکنگ کورٹس کے قوانین" }
    ],
    relatedFaqs: [
      {
        questionEn: "What happens if a bank customer fails to file Leave to Defend within 30 days?",
        questionUr: "اگر بینک کسٹمر 30 دن کے اندر دفاع کی درخواست (PLA) جمع نہ کرائے تو کیا ہوگا؟",
        questionRoman: "Agar Leave to Defend 30 days mein dakhil na ho to kya hoga?",
        answerEn: "Under Sec 10 FIO 2001, allegations in the plaint are deemed admitted and the Banking Court immediately passes a decree.",
        answerUr: "30 دن گزرنے کے بعد عدالتی قانون کے تحت دعویٰ سچا تسلیم کر کے فوراً بینک کے حق میں ڈگری جاری کر دی جاتی ہے۔",
        answerRoman: "30 days baad claim admitted samjha jata hai aur fawran decree pass hoti hai."
      }
    ],
    roleViews: {
      citizen: {
        overviewEn: "Banking courts deal with loan defaults and bank disputes.",
        overviewUr: "بینک لون اور کریڈٹ کارڈ کی ریکوری کے کیسز بینکنگ کورٹ میں جاتے ہیں۔",
        tipEn: "NEVER ignore a summons from Banking Court; file Leave to Defend within 30 days.",
        tipUr: "بینکنگ کورٹ کے نوٹس کو کبھی نظر انداز نہ کریں، 30 دن میں وکالت نامہ جمع کرائیں۔"
      },
      police: {
        overviewEn: "Police assist in executing arrest warrants issued by Banking Courts in execution proceedings.",
        overviewUr: "پولیس بینکنگ کورٹ کے جاری کردہ گرفتاری وارنٹ پر عمل درآمد میں مدد کرتی ہے۔",
        tipEn: "Ensure proper execution report is submitted back to Banking Judge.",
        tipUr: "وارنٹ تعمیل کی رپورٹ وقت پر جمع کرائیں۔"
      },
      student: {
        overviewEn: "Study Section 10 (Leave to Defend) and Section 22 (Appeals) of FIO 2001.",
        overviewUr: "فنانشل انسٹی ٹیوشنز آرڈیننس کی دفعہ 10 اور 22 کا بغور مطالعہ کریں۔",
        tipEn: "Understand concept of 'Cost of Funds' vs Interest.",
        tipUr: "کاسٹ آف فنڈز کے قانونی تصور کو یاد رکھیں۔"
      },
      aspirant: {
        overviewEn: "Key Exam Topic: Section 10 summary procedure and 30-day strict limitation for PLA.",
        overviewUr: "امتحانی نکتہ: دفاع کی اجازت (PLA) کی 30 روزہ لازمی میعاد۔",
        tipEn: "Memorize Section 10 PLA filing requirements.",
        tipUr: "دفعہ 10 کے تحت دفاع کے طریقہ کار کے شقیں یاد کریں۔"
      }
    },
    trustMetadata: {
      officialSource: "Financial Institutions (Recovery of Finances) Ordinance 2001",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "court-consumer",
    nameEn: "Consumer Protection Courts",
    nameUr: "کنزیومر کورٹس (تحفظِ صارف عدالتیں)",
    nameRoman: "Consumer Protection Courts",
    category: "Special Courts & Tribunals",
    purposeEn: "Protection of consumers against defective products, faulty services, overcharging, and deceptive trade practices.",
    purposeUr: "صارفین کو ناقص اشیاء، ناقص خدمات، زیادہ قیمت کی وصولی اور دھوکہ دہی کے خلاف معاوضہ دلانا۔",
    purposeRoman: "Naqis ashya aur faulty services ke khilaf consumer compensation.",
    jurisdictionEn: "District-level Consumer Courts established under Provincial Consumer Protection Acts (e.g. Punjab Consumer Protection Act 2005).",
    jurisdictionUr: "ضلعی سطح پر قائم صوبائی تحفظِ صارف قوانین (پنجاب کنزیومر ایکٹ 2005) کے تحت۔",
    jurisdictionRoman: "District level Consumer Protection Courts.",
    casesHeardEn: [
      "Defective Electronics / Vehicles / Goods Sale",
      "Faulty Services by Hospitals, Mechanics, Telecom, or Airlines",
      "Overcharging & Lack of Price Tag / Expiry Date",
      "False Advertising & Broken Warranty Guarantees"
    ],
    casesHeardUr: [
      "ناقص الیکٹرانکس، گاڑیاں، یا خراب سامان کی فروخت",
      "ہسپتالوں، الیکٹریشن، یا ٹیلی کام کی ناقص خدمات",
      "زیادہ قیمت کی وصولی اور ایکسپائری سامان کی فروخت",
      "وارنٹی سے انحراف اور جھوٹے اشتہارات"
    ],
    casesHeardRoman: [
      "Defective goods, Faulty services, Warranty breach."
    ],
    whoCanFileEn: "Any consumer who purchased a product or hired a service for consideration after sending 15-day Legal Notice.",
    whoCanFileUr: "ہر وہ صارف جس نے رقم دے کر کوئی چیز خریدی ہو (15 دن کے قانونی نوٹس کے بعد)۔",
    whoCanFileRoman: "Har consumer jo 15-day Legal Notice bhej chuka ho.",
    basicProcedureEn: [
      "Issuance of mandatory 15-day Legal Notice to Manufacturer/Seller.",
      "Filing Consumer Claim before District Consumer Court within 30 days of cause of action.",
      "No Court Fee required; Summary fast-track procedure.",
      "Judgment & Compensation Award."
    ],
    basicProcedureUr: [
      "دکاندار/کمپنی کو 15 دن کا باضابطہ قانونی نوٹس بھیجنا۔",
      "کنزیومر کورٹ میں 30 دن کے اندر تحریری دعویٰ جمع کرانا۔",
      "کوئی کورٹ فیس نہیں؛ جلد سماعت۔",
      "معاوضہ اور ہرجانے کا عدالتی فیصلہ۔"
    ],
    basicProcedureRoman: [
      "15 days legal notice, file claim in 30 days, No court fee, Compensation award."
    ],
    importantDocumentsEn: [
      "Purchase Receipt / Invoice / Cash Memo",
      "Copy of 15-day Legal Notice along with Courier Slip & TCS receipt",
      "Photos / Videos / Expert Evidence of Defective Product"
    ],
    importantDocumentsUr: [
      "خریداری کی رسید / بِل / کیش میمو",
      "15 دن کے لیگل نوٹس کی کاپی اور کوریئر کی رسید",
      "ناقص سامان کی تصاویر یا ویڈیو ثبوت"
    ],
    importantDocumentsRoman: [
      "Purchase Receipt, 15-day Legal Notice copy & TCS slip, Defect photos."
    ],
    possibleOutcomesEn: [
      "Refund of Product Value + Financial Damages / Compensation",
      "Replacement of Defective Goods",
      "Fines on shopkeeper/company up to Rs 100,000"
    ],
    possibleOutcomesUr: [
      "سامان کی رقم کی واپسی بمعہ حرجانہ/معاوضہ",
      "خراب پروڈکٹ کی تبدیلی",
      "دکاندار یا کمپنی پر 1 لاکھ روپے تک جرمانہ"
    ],
    possibleOutcomesRoman: [
      "Full refund + Damages compensation, Replacement, Fine."
    ],
    appealProcessEn: "Appeal lies to Provincial High Court within 30 days under Consumer Protection Act.",
    appealProcessUr: "ہائی کورٹ میں 30 دن کے اندر اپیل۔",
    appealProcessRoman: "High Court mein 30 days ke andar appeal.",
    relatedLaws: ["Punjab Consumer Protection Act 2005", "Sindh / KPK / Balochistan Consumer Acts"],
    relatedGuides: [
      { id: "consumer-rights-guide", titleEn: "Consumer Protection Guide", titleUr: "کنزیومر کورٹس اور صارف کے حقوق" }
    ],
    relatedFaqs: [
      {
        questionEn: "Is sending a 15-day legal notice mandatory before filing a Consumer Court case?",
        questionUr: "کیا کنزیومر کورٹ میں کیس کرنے سے پہلے 15 دن کا لیگل نوٹس بھیجنا لازمی ہے؟",
        questionRoman: "Kya Consumer Court case se pehle 15-day legal notice mandatory hai?",
        answerEn: "Yes, under Section 28(1) of Consumer Protection Act, sending a 15-day written legal notice to the vendor is mandatory.",
        answerUr: "جی ہاں، قانون کے تحت دکاندار یا کمپنی کو 15 دن کا قانونی نوٹس بھیجے بغیر دائر دعویٰ خارج کر دیا جاتا ہے۔",
        answerRoman: "Ji han, 15-day written notice bhejana legally mandatory hai."
      }
    ],
    roleViews: {
      citizen: {
        overviewEn: "Consumer courts provide quick, cost-free compensation if you get cheated by shopkeepers or service providers.",
        overviewUr: "کنزیومر کورٹ بغیر کسی کورٹ فیس کے عام شہری کو خراب سامان کا پورا معاوضہ دلاتی ہے۔",
        tipEn: "Always demand an official written cash memo/receipt when buying electronics or appliances.",
        tipUr: "سامان خریدتے وقت ہمیشہ بِل یا رسید لازمی وصول کریں۔"
      },
      police: {
        overviewEn: "Police assist Consumer Courts in executing arrest warrants or collecting fines against non-compliant businesses.",
        overviewUr: "پولیس عدالتی فیصلے پر عمل نہ کرنے والے دکانداروں کے خلاف وارنٹ کی تعمیل کراتی ہے۔",
        tipEn: "Execute warrants as directed under Sec 32 Consumer Act.",
        tipUr: "عدالتی وارنٹ پر فوری قانونی تعمیل یقینی بنائیں۔"
      },
      student: {
        overviewEn: "Study definition of 'Consumer', 'Defect in Product', and 'Fault in Service'.",
        overviewUr: "صارف (Consumer)، ناقص پروڈکٹ اور سروس میں خرابی کی قانونی تعریفیں۔",
        tipEn: "Focus on mandatory 15-day notice requirement under Sec 28.",
        tipUr: "دفعہ 28 کے 15 روزہ نوٹس کے قانون پر توجہ دیں۔"
      },
      aspirant: {
        overviewEn: "Exam favorite question: Mandatory nature of 15-day notice and High Court appellate forum.",
        overviewUr: "امتحانی نکتہ: 15 روزہ نوٹس کی قانونیت اور ڈائریکٹ ہائی کورٹ اپیل کا نظام۔",
        tipEn: "Memorize Section 28 & 33 provisions of Punjab Consumer Act.",
        tipUr: "دفعہ 28 اور 33 کے تمام اجزاء یاد کریں۔"
      }
    },
    trustMetadata: {
      officialSource: "Provincial Consumer Protection Acts (e.g. Punjab Consumer Protection Act 2005)",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Provincial Scope"
    }
  },
  {
    id: "court-labour",
    nameEn: "Labour Courts & NIRC",
    nameUr: "لیبر کورٹس اور صنعتی تعلقات کمیشن (NIRC)",
    nameRoman: "Labour Courts & NIRC",
    category: "Special Courts & Tribunals",
    purposeEn: "Protection of industrial workers' rights, illegal termination, wage disputes, and trade union rights.",
    purposeUr: "مزدوروں کے حقوق، غیر قانونی برطرفی، اجرت کی عدم ادائیگی اور ٹریڈ یونین کے تنازعات۔",
    purposeRoman: "Workers rights, illegal termination aur wages disputes.",
    jurisdictionEn: "Labour Courts at District level and National Industrial Relations Commission (NIRC) for nationwide organizations under IRA 2012.",
    jurisdictionUr: "ضلعی سطح پر لیبر کورٹس اور وفاقی اداروں کے لیے نیشنل انڈسٹریل ریلیشنز کمیشن (NIRC)۔",
    jurisdictionRoman: "District Labour Courts & Federal NIRC under IRA 2012.",
    casesHeardEn: [
      "Illegal Termination & Dismissal from Job",
      "Non-payment of Gratuity, Provident Fund & Wages",
      "Workplace Injury Compensation claims",
      "Trade Union Registration & Unfair Labour Practices"
    ],
    casesHeardUr: [
      "ملازمت سے غیر قانونی برطرفی",
      "گریجوئیٹی، پروویڈنٹ فنڈ اور تنخواہ کی عدم ادائیگی",
      "دورانِ ڈیوٹی حادثاتی چوٹ کا معاوضہ",
      "ٹریڈ یونین رجسٹریشن اور ناانصافی"
    ],
    casesHeardRoman: [
      "Illegal Termination, Gratuity/PF non-payment, Workplace injury."
    ],
    whoCanFileEn: "Worker / Workman or registered Trade Union against Employer.",
    whoCanFileUr: "مزدور/ملازم یا رجسٹرڈ ٹریڈ یونین۔",
    whoCanFileRoman: "Worker, Workman ya Trade Union.",
    basicProcedureEn: [
      "Grievance Notice sent to Employer within statutory time (usually 3 months).",
      "Filing Grievance Petition before Labour Court / NIRC.",
      "Evidence & Record verification.",
      "Reinstatement & Back Benefits Order."
    ],
    basicProcedureUr: [
      "مالک کو شکایت نوٹس (Grievance Notice) بھیجنا۔",
      "لیبر کورٹ میں برطرفی کی پٹیشن کا دائر ہونا۔",
      "کمپنی ریکارڈ کی جرح و پڑتال۔",
      "ملازمت پر بحالی اور بقایا جات کی ادائیگی کا فیصلہ۔"
    ],
    basicProcedureRoman: [
      "Grievance Notice, Grievance Petition in Labour Court, Reinstatement order."
    ],
    importantDocumentsEn: [
      "Appointment Letter / Identity Card / Salary Slips",
      "Termination Letter / Show Cause Notice",
      "Copy of Grievance Notice & Courier Proof"
    ],
    importantDocumentsUr: [
      "لیٹر آف اپائنٹمنٹ / ایمپلائی کارڈ / سیلری سلپ",
      "برطرفی لیٹر یا شوکاز نوٹس",
      "گریوئنس نوٹس کی کاپی اور کوریئر رسید"
    ],
    importantDocumentsRoman: [
      "Appointment Letter, Termination Order, Grievance Notice copy."
    ],
    possibleOutcomesEn: [
      "Reinstatement in Service with Full Back Benefits",
      "Payment of Dues, Gratuity & Compensation",
      "Dismissal of Petition if applicant is deemed Executive"
    ],
    possibleOutcomesUr: [
      "تمام سابقہ مراعات و تنخواہ کے ساتھ ملازمت پر فوری بحالی",
      "گریجوئیٹی اور واجبات کی ادائیگی",
      "پٹیشن کا خارج ہونا"
    ],
    possibleOutcomesRoman: [
      "Reinstatement with full back benefits, Payment of gratuity."
    ],
    appealProcessEn: "Appeal lies to Labour Appellate Tribunal / High Court within 30 days under Industrial Relations Act.",
    appealProcessUr: "لیبر اپیلٹ ٹربیونل یا ہائی کورٹ میں 30 دن کے اندر اپیل۔",
    appealProcessRoman: "Labour Appellate Tribunal / High Court mein 30 days mein appeal.",
    relatedLaws: ["Industrial Relations Act (IRA) 2012", "Workmen's Compensation Act 1923", "West Pakistan Standing Orders 1968"],
    relatedGuides: [
      { id: "atc-procedure-guide", titleEn: "Labour Laws & Worker Rights", titleUr: "لیبر قوانین اور ملازمین کے حقوق" }
    ],
    relatedFaqs: [
      {
        questionEn: "What is the difference between a 'Workman' and an 'Executive' under Labour Law?",
        questionUr: "لیبر لا کے تحت ورکر (Workman) اور ایگزیکٹو (Manager) کا کیا فرق ہے؟",
        questionRoman: "Workman aur Manager ka Labour Law mein kya farq hai?",
        answerEn: "Only employees performing manual, clerical, or technical labor qualify as 'Workmen' entitled to Labour Court protection.",
        answerUr: "صرف دستی، کلریکل یا ٹیکنیکل کام کرنے والے ملازمین ہی ورکرز کی تعریف میں آتے ہیں جو لیبر کورٹ جا سکتے ہیں۔",
        answerRoman: "Manual, clerical ya technical kaam karne wale hi Workman kehlate hain."
      }
    ],
    roleViews: {
      citizen: {
        overviewEn: "Labour Courts defend workers against illegal termination and unpaid gratuity.",
        overviewUr: "غیر قانونی برطرفی پر لیبر کورٹ ملازم کو تمام پچھلی تنخواہوں سمیت بحال کراتی ہے۔",
        tipEn: "Always keep your job appointment letter and wage slips safe.",
        tipUr: "کمپنی کا اپائنٹمنٹ لیٹر ہمیشہ محفوظ رکھیں۔"
      },
      police: {
        overviewEn: "Police handle law and order during factory strikes or trade union protests upon magistrate orders.",
        overviewUr: "پولیس فیکٹری ہڑتال کے دوران صرف امن و امان برقرار رکھتی ہے۔",
        tipEn: "Do not intervene in labor disputes without court/magistrate presence.",
        tipUr: "عدالتی ہدایت کے بغیر کارخانے کے تنازعہ میں مداخلت نہ کریں۔"
      },
      student: {
        overviewEn: "Study definition of 'Workman' under Standing Orders 1968 and Section 33 IRA 2012.",
        overviewUr: "ورک مین کی تعریف اور انڈسٹریل ریلیشنز ایکٹ کی دفعہ 33 پڑھیں۔",
        tipEn: "Understand 30-day Grievance Notice limitation.",
        tipUr: "30 روزہ گریوئنس نوٹس کی قانونی میعاد یاد رکھیں۔"
      },
      aspirant: {
        overviewEn: "Key Exam Topic: Grievance Petition procedure under Sec 33 IRA 2012 and NIRC trans-provincial jurisdiction.",
        overviewUr: "امتحانی سوال: گریوئنس پٹیشن کا طریقہ کار اور این آئی آر سی کے اختیارات۔",
        tipEn: "Memorize Section 33 IRA 2012 provisions.",
        tipUr: "دفعہ 33 کے تمام نکات ازبر کریں۔"
      }
    },
    trustMetadata: {
      officialSource: "Industrial Relations Act 2012 & West Pakistan Standing Orders 1968",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & Provincial Scope"
    }
  },
  {
    id: "court-drug",
    nameEn: "Drug Courts",
    nameUr: "ڈرگ کورٹس (ادویات کی عدالتیں)",
    nameRoman: "Drug Courts",
    category: "Special Courts & Tribunals",
    purposeEn: "Trial of counterfeit, spurious, substandard, or unregistered medicines under Drugs Act 1976.",
    purposeUr: "جعلی، غیر معیاری، اور بغیر رجسٹریشن کی ادویات کی فروخت اور تیاری کے خلاف قانونی ٹرائل۔",
    purposeRoman: "Spurious & substandard drugs manufacture/sale trial.",
    jurisdictionEn: "Provincial Drug Courts established under Drugs Act 1976 headed by Senior Judicial Officers and Technical Pharmacy Experts.",
    jurisdictionUr: "ڈرگز ایکٹ 1976 کے تحت قائم ججوں اور ماہرینِ ادویات پر مشتمل عدالتیں۔",
    jurisdictionRoman: "Drugs Act 1976 ke tehat specialized Drug Courts.",
    casesHeardEn: [
      "Manufacturing & Sale of Spurious / Counterfeit Drugs",
      "Substandard & Misbranded Medicines",
      "Unregistered Drug Sale & Overpricing",
      "Sale of Controlled Drugs without License"
    ],
    casesHeardUr: [
      "جعلی اور نقلی ادویات کی تیاری اور فروخت",
      "غیر معیاری اور غلط برانڈڈ دوائیں",
      "بغیر رجسٹریشن دوائیں اور زائد قیمت",
      "بغیر لائسنس نشہ آور یا کنٹرولڈ دوائیوں کی فروخت"
    ],
    casesHeardRoman: [
      "Spurious medicines, Substandard drugs, Sale without license."
    ],
    whoCanFileEn: "Federal / Provincial Drug Inspector via Complaint.",
    whoCanFileUr: "وفاقی یا صوبائی ڈرگ انسپکٹر بذرائع تحریری شکایت۔",
    whoCanFileRoman: "Drug Inspector Complaint.",
    basicProcedureEn: [
      "Sampling of medicine by Drug Inspector & Sealing.",
      "Testing by Drug Testing Laboratory (DTL).",
      "Filing Complaint in Drug Court by Drug Inspector.",
      "Trial and Seizure of Illegal Medical Stocks."
    ],
    basicProcedureUr: [
      "ڈرگ انسپکٹر کی طرف سے دوا کا نمونہ لے کر سیل کرنا۔",
      "ڈرگ ٹیسٹنگ لیبارٹری (DTL) سے تجزیہ۔",
      "ڈرگ انسپکٹر کی طرف سے ڈرگ کورٹ میں چالان/کیس کا اندراج۔",
      "ٹرائل اور زہریلی/جعلی ادویات کی ضبطی۔"
    ],
    basicProcedureRoman: [
      "Sampling by Drug Inspector, DTL testing, Drug Court complaint, Stock seizure."
    ],
    importantDocumentsEn: [
      "Drug Inspector Inspection Report (Form 5 / Form 6)",
      "Drug Testing Laboratory (DTL) Chemical Analyst Report",
      "Seizure Memo of Confiscated Medicines"
    ],
    importantDocumentsUr: [
      "ڈرگ انسپکٹر کی معائنہ رپورٹ (فارم 5/6)",
      "ڈرگ ٹیسٹنگ لیبارٹری (DTL) کی کیمیائی تجزیہ رپورٹ",
      "ضبط شدہ ادویات کی فرشت"
    ],
    importantDocumentsRoman: [
      "Drug Inspector Form 5/6, DTL Report, Seizure Memo."
    ],
    possibleOutcomesEn: [
      "Rigorous Imprisonment up to 7-10 years + Heavy Fines up to Rs 5 Million",
      "Cancellation of Pharmacy / Manufacturing License",
      "Destruction of Counterfeit Drug Inventory"
    ],
    possibleOutcomesUr: [
      "7 تا 10 سال قید اور 50 لاکھ روپے تک جرمانہ",
      "میڈیکل سٹور یا مینوفیکچرنگ لائسنس کی منسوخی",
      "جعلی ادویات کو تلف کرنے کا حکم"
    ],
    possibleOutcomesRoman: [
      "7-10 Yrs Imprisonment, License cancellation, Stock destruction."
    ],
    appealProcessEn: "Appeal lies to High Court within 30 days under Section 31 of Drugs Act 1976.",
    appealProcessUr: "ہائی کورٹ کے پاس 30 دن کے اندر اپیل (دفعہ 31)۔",
    appealProcessRoman: "High Court mein 30 days ke andar appeal.",
    relatedLaws: ["Drugs Act 1976", "DRAP Act 2012 (Drug Regulatory Authority of Pakistan)"],
    relatedGuides: [
      { id: "atc-procedure-guide", titleEn: "Special Courts Overview", titleUr: "ڈرگ کورٹس کے قوانین" }
    ],
    relatedFaqs: [
      {
        questionEn: "Can a common citizen file a direct case in Drug Court against a fake medical store?",
        questionUr: "کیا ایک عام شہری براہِ راست ڈرگ کورٹ میں جعلی ادویات پر کیس کر سکتا ہے؟",
        questionRoman: "Kya common citizen direct Drug Court case kar sakta hai?",
        answerEn: "Under Drugs Act 1976, Cognizance is taken primarily upon the complaint of a Drug Inspector. A citizen files a complaint with the Drug Inspector or Consumer Court.",
        answerUr: "ڈرگز ایکٹ کے تحت براہِ راست ڈرگ انسپکٹر کی رپورٹ پر کارروائی ہوتی ہے؛ شہری ڈرگ انسپکٹر یا کنزیومر کورٹ رجوع کر سکتا ہے۔",
        answerRoman: "Drug Inspector ki complaint zarori hai; citizen Consumer Court bhi ja sakta hai."
      }
    ],
    roleViews: {
      citizen: {
        overviewEn: "Drug Courts punish sellers and makers of fake and substandard medicines.",
        overviewUr: "جعلی ادویات بیچنے والوں کو ڈرگ کورٹ سخت سزائیں اور قید دیتی ہے۔",
        tipEn: "Report fake medicines to DRAP Helpline or Provincial Quality Control Board.",
        tipUr: "جعلی دوائیوں کی اطلاع فوری ڈرگ کنٹرول بورڈ کو دیں۔"
      },
      police: {
        overviewEn: "Police accompany Drug Inspectors during raid operations and execute search warrants.",
        overviewUr: "پولیس ڈرگ انسپکٹر کے ساتھ چھاپوں میں معاونت کرتی ہے۔",
        tipEn: "Ensure protocol compliance during medical store sealing raid.",
        tipUr: "چھاپے کے دوران قانونی ریکارڈ محفوظ رکھیں۔"
      },
      student: {
        overviewEn: "Study distinction between 'Spurious', 'Substandard', and 'Unregistered' drugs under Drugs Act 1976.",
        overviewUr: "نقلی، غیر معیاری اور غیر رجسٹرڈ ادویات کا قانونی فرق پڑھیں۔",
        tipEn: "Understand DTL report re-testing rights under Sec 27.",
        tipUr: "دفعہ 27 کے تحت لیبارٹری رپورٹ چیلنج کرنے کے قوانین یاد رکھیں۔"
      },
      aspirant: {
        overviewEn: "Key Exam Topic: Section 27 penalty provisions and DTL conclusive proof mandate.",
        overviewUr: "امتحانی سوال: دفعہ 27 کی سزائیں اور ڈی ٹی ایل رپورٹ کی قانونی اہمیت۔",
        tipEn: "Memorize Section 27 & Section 31 Drugs Act provisions.",
        tipUr: "دفعہ 27 اور 31 کے شقیں ازبر کریں۔"
      }
    },
    trustMetadata: {
      officialSource: "Drugs Act 1976 & DRAP Act 2012",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  }
];
