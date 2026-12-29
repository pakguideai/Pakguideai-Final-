export interface WorkflowStage {
  id: string;
  stepNumber: number;
  titleEn: string;
  titleUr: string;
  titleRoman: string;
  sectionRef: string;
  category: "Police Investigation Phase" | "Judicial Trial Phase" | "Post-Trial & Remedies";
  categoryUr: string;
  categoryRoman: string;
  purposeEn: string;
  purposeUr: string;
  purposeRoman: string;
  responsibleEn: string;
  responsibleUr: string;
  responsibleRoman: string;
  requiredDocuments: Array<{ nameEn: string; nameUr: string; nameRoman: string; descEn?: string }>;
  stepByStepProcess: Array<{ stepNo: number; titleEn: string; titleUr: string; titleRoman: string; descEn: string; descUr: string; descRoman: string }>;
  possibleOutcomes: Array<{ outcomeEn: string; outcomeUr: string; outcomeRoman: string }>;
  commonMistakes: Array<{ mistakeEn: string; mistakeUr: string; mistakeRoman: string; solutionEn: string; solutionUr: string; solutionRoman: string }>;
  importantNotes: Array<{ noteEn: string; noteUr: string; noteRoman: string }>;
  relatedSections: Array<{ title: string; section: string; descriptionEn: string; descriptionUr: string }>;
  relatedGuides: Array<{ id: string; titleEn: string; titleUr: string }>;
  relatedFaqs: Array<{ questionEn: string; questionUr: string; questionRoman: string; answerEn: string; answerUr: string; answerRoman: string }>;
  trustMetadata: {
    officialSource: string;
    lastVerifiedDate: string;
    lastUpdatedDate: string;
    versionNumber: string;
    applicableScope: string;
  };
}

export const criminalWorkflowStages: WorkflowStage[] = [
  {
    id: "stage-1-complaint",
    stepNumber: 1,
    titleEn: "Complaint Received",
    titleUr: "شکایت کی وصولی",
    titleRoman: "Shikayat Ki Wosooli",
    sectionRef: "Sec 154 / 155 CrPC",
    category: "Police Investigation Phase",
    categoryUr: "پولیس تفتیشی مرحلہ",
    categoryRoman: "Police Taftishi Marhala",
    purposeEn: "Initial reporting of an offense at the local police station (Thana) or Front Desk to initiate police inquiry or immediate FIR registration.",
    purposeUr: "مقامی پولیس تھانے یا فرنٹ ڈیسک پر جرم کی ابتدائی اطلاع دینا تاکہ پولیس انکوائری یا فوری ایف آئی آر کا اندراج ہو سکے۔",
    purposeRoman: "Maqami police thanay ya Front Desk par jurm ki ibtidai ittila dena taake police inquiry ya fawri FIR ka indraj ho sake.",
    responsibleEn: "Station House Officer (SHO) / Duty Officer / Front Desk Operator",
    responsibleUr: "ایس ایچ او (SHO) / ڈیوٹی افسر / فرنٹ ڈیسک آپریٹر",
    responsibleRoman: "SHO / Duty Officer / Front Desk Operator",
    requiredDocuments: [
      { nameEn: "Written Application / Complaint", nameUr: "تحریری درخواستِ شکایت", nameRoman: "Tehreeri Darkhwast Shikayat", descEn: "Stating facts, date, time, location, accused names, eyewitnesses, and loss/injury." },
      { nameEn: "Complainant CNIC Copy", nameUr: "سائل کے شناختی کارڈ کی کاپی", nameRoman: "CNIC Copy", descEn: "Proof of identity of the applicant." }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Submission at Front Desk", titleUr: "فرنٹ ڈیسک پر جمع کروائیں", titleRoman: "Front Desk par jamah karwayen", descEn: "Citizen presents written complaint or narrates oral statement at computerized Front Desk.", descUr: "شہری تحریری درخواست پیش کرتا ہے یا کمپیوٹرائزڈ فرنٹ ڈیسک پر زبانی بیان دیتا ہے۔", descRoman: "Citizen tehreeri darkhwast pesh karta hai ya Front Desk par zabani bayan deta hai." },
      { stepNo: 2, titleEn: "Entry in Police Record", titleUr: "پولیس ریکارڈ میں اندراج", titleRoman: "Police Record mein indraj", descEn: "Entry logged into PSRMS / 87-A Register; computer token issued to complainant.", descUr: "پی ایس آر ایم ایس یا 87-A رجسٹر میں اندراج ہوتا ہے اور ٹوکن جاری کیا جاتا ہے۔", descRoman: "Record enter hota hai aur computer token issue hota hai." },
      { stepNo: 3, titleEn: "Cognizability Scrutiny", titleUr: "قابلِ دست اندازی کی جانچ", titleRoman: "Cognizability check", descEn: "SHO checks if crime is Cognizable (Sec 154 CrPC) or Non-Cognizable (Sec 155 CrPC).", descUr: "ایس ایچ او چیک کرتا ہے کہ جرم قابلِ دست اندازی ہے (دفعہ 154) یا نا قابلِ دست اندازی (دفعہ 155)۔", descRoman: "SHO check karta hai ke jurm Cognizable hai ya Non-Cognizable." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Immediate FIR Registration (Sec 154 CrPC)", outcomeUr: "فوری ایف آئی آر کا اندراج (دفعہ 154)", outcomeRoman: "Fawri FIR ka indraj" },
      { outcomeEn: "Roznamcha (Daily Diary) Entry & Referral to Magistrate (Sec 155 CrPC)", outcomeUr: "روزنامچہ میں اندراج اور مجسٹریٹ کا رجوع (دفعہ 155)", outcomeRoman: "Roznamcha indraj aur Magistrate rujoo" },
      { outcomeEn: "Preliminary Verification Inquiry (Sec 154 CrPC)", outcomeUr: "ابتدائی تصدیقی انکوائری", outcomeRoman: "Ibtidai tasdeeqi inquiry" }
    ],
    commonMistakes: [
      { mistakeEn: "Unexplained delay in reporting complaint to police.", mistakeUr: "تھانے رپورٹ کرنے میں بغیر کسی جواز کے تاخیر کرنا۔", mistakeRoman: "Baghair jawaz ke darkhwast mein takheer.", solutionEn: "File complaint immediately after incident to prevent suspicion of fabrication.", solutionUr: "واقعہ کے فوراً بعد درخواست دیں تاکہ ثبوت اور شہادت متاثر نہ ہو۔", solutionRoman: "Waqia ke fawran baad darkhwast dein." }
    ],
    importantNotes: [
      { noteEn: "Police are bound under Police Rules 1934 to provide a free copy/token receipt for every complaint.", noteUr: "پولیس ہر درخواست کی مفت کمپیوٹرائزڈ رسید یا کاپی دینے کی قانونی پابند ہے۔", noteRoman: "Police har darkhwast ki muft raseed dene ki qanooni paband hai." }
    ],
    relatedSections: [
      { title: "Sec 154 CrPC", section: "154 CrPC", descriptionEn: "Information in cognizable cases", descriptionUr: "قابلِ دست اندازی جرائم کی اطلاع" },
      { title: "Sec 155 CrPC", section: "155 CrPC", descriptionEn: "Information as to non-cognizable cases", descriptionUr: "ناقابلِ دست اندازی جرائم کا طریقہ کار" }
    ],
    relatedGuides: [
      { id: "fir-registration-guide", titleEn: "FIR Registration Guide", titleUr: "ایف آئی آر کا مکمل طریقہ کار" }
    ],
    relatedFaqs: [
      { questionEn: "What if police refuse to take my complaint?", questionUr: "اگر پولیس درخواست لینے سے انکار کرے تو کیا کریں؟", questionRoman: "Agar police darkhwast lene se inkar kare?", answerEn: "Apply to Superintendent of Police (SP) or file 22-A petition before Sessions Judge (Ex-Officio Justice of Peace).", answerUr: "ایس پی یا سیشن جج (جسPage 22-A) کے پاس درخواست دائر کریں۔", answerRoman: "SP ya Sessions Judge (Sec 22-A) ke paas darkhwast dein." }
    ],
    trustMetadata: {
      officialSource: "Code of Criminal Procedure (CrPC) 1898 & Police Rules 1934",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces (Punjab, Sindh, KPK, Balochistan, ICT)"
    }
  },
  {
    id: "stage-2-fir",
    stepNumber: 2,
    titleEn: "FIR Registration",
    titleUr: "ایف آئی آر (First Information Report) کا اندراج",
    titleRoman: "FIR Registration",
    sectionRef: "Section 154 CrPC",
    category: "Police Investigation Phase",
    categoryUr: "پولیس تفتیشی مرحلہ",
    categoryRoman: "Police Taftishi Marhala",
    purposeEn: "Formal entry of the first information regarding a cognizable offense into Register No. 24 (FIR Book).",
    purposeUr: "قابلِ دست اندازی جرم کی پہلی اطلاع کا باضابطہ اندراج رجسٹر نمبر 24 (ایف آئی آر بک) میں کرنا۔",
    purposeRoman: "Cognizable offense ki pehli ittila ka ba-zaabita indraj FIR Book mein karna.",
    responsibleEn: "Station House Officer (SHO) / Duty Officer / Moharrir",
    responsibleUr: "ایس ایچ او (SHO) / محرر / ڈیوٹی افسر",
    responsibleRoman: "SHO / Moharrir / Duty Officer",
    requiredDocuments: [
      { nameEn: "Signed Written Complaint / Statement", nameUr: "دستخط شدہ تحریری درخواست / بیان", nameRoman: "Signed Application / Statement" },
      { nameEn: "Complainant CNIC", nameUr: "شناختی کارڈ کاپی", nameRoman: "CNIC Copy" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Reading and Verifying Statement", titleUr: "بیان پڑھ کر سنانا اور تصدیق", titleRoman: "Bayan parh kar sunana", descEn: "Officer transcribes oral statement or verifies written application and reads it back to complainant.", descUr: "افسر تحریری بیان شکایت کنندہ کو پڑھ کر سناتا ہے اور اس کے دستخط یا انگوٹھا لیتا ہے۔", descRoman: "Officer bayan sunata hai aur signature/thumb impression leta hai." },
      { stepNo: 2, titleEn: "Assigning FIR Number", titleUr: "ایف آئی آر نمبر کا تخصیص", titleRoman: "FIR number dena", descEn: "FIR assigned annual serial number (e.g. FIR No. 142/2026) and recorded in PSRMS system.", descUr: "ایف آئی آر کو سالانہ سیریل نمبر دیا جاتا ہے اور آن لائن سسٹم میں محفوظ کیا جاتا ہے۔", descRoman: "FIR ko serial number aur PSRMS entry di jaati hai." },
      { stepNo: 3, titleEn: "Free Certified Copy Issuance", titleUr: "مفت تصدیق شدہ کاپی کا اجراء", titleRoman: "Muft copy dena", descEn: "A free certified copy of FIR is delivered to complainant on the spot.", descUr: "ایف آئی آر کی تصدیق شدہ نقل سائل کو فوراً بلا معاوضہ فراہم کی جاتی ہے۔", descRoman: "FIR ki copy complainant ko fawran muft di jaati hai." }
    ],
    possibleOutcomes: [
      { outcomeEn: "FIR Registered and Investigation assigned to IO", outcomeUr: "ایف آئی آر کا اندراج اور تفتیش افسر (IO) کا مقرر ہونا", outcomeRoman: "FIR registered aur IO assign hona" }
    ],
    commonMistakes: [
      { mistakeEn: "Not taking a stamped certified copy of the FIR immediately.", mistakeUr: "اندراج کے فوراً بعد دستخط و مہر شدہ کاپی حاصل نہ کرنا۔", mistakeRoman: "Stamped copy hasil na karna.", solutionEn: "Demand free certified copy right after FIR is generated.", solutionUr: "مہر شدہ فری کاپی کے حصول کا اپنا قانونی حق فوراً استعمال کریں۔", solutionRoman: "Certified copy fawran manguage." }
    ],
    importantNotes: [
      { noteEn: "No fee or charge can be demanded for registering an FIR under Pakistani Law.", noteUr: "پاکستان کے قانون کے تحت ایف آئی آر کا اندراج بالکل مفت ہے۔", noteRoman: "FIR indraj bilkul muft hai." }
    ],
    relatedSections: [
      { title: "Sec 154 CrPC", section: "154 CrPC", descriptionEn: "First Information Report in cognizable offenses", descriptionUr: "قابلِ دست اندازی جرائم کی ایف آئی آر" }
    ],
    relatedGuides: [
      { id: "fir-registration-guide", titleEn: "FIR Guide", titleUr: "ایف آئی آر گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "Can FIR be altered after registration?", questionUr: "کیا ایف آئی آر درج ہونے کے بعد تبدیل ہو سکتی ہے؟", questionRoman: "Kya FIR badli ja sakti hai?", answerEn: "No, main text cannot be altered; subsequent findings are recorded in Zimnis or Supplementary Statement.", answerUr: "جی نہیں، متن تبدیل نہیں ہوتا بلکہ بعد کے حقائق ضمنی اور ضمنی بیان میں آتے ہیں۔", answerRoman: "Main text badla nahi ja sakta." }
    ],
    trustMetadata: {
      officialSource: "Code of Criminal Procedure 1898 (Section 154)",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-3-investigation",
    stepNumber: 3,
    titleEn: "Investigation Begins",
    titleUr: "تفتیش کا باضابطہ آغاز",
    titleRoman: "Taftish Ka Aaghaz",
    sectionRef: "Sec 156 & 157 CrPC",
    category: "Police Investigation Phase",
    categoryUr: "پولیس تفتیشی مرحلہ",
    categoryRoman: "Police Taftishi Marhala",
    purposeEn: "Empowering the assigned Investigation Officer (IO) to collect evidence, visit crime scene, and examine witnesses.",
    purposeUr: "مقرر کردہ تفتیشی افسر (IO) کو شواہد اکٹھے کرنے، جائے وقوعہ کا دورہ کرنے اور گواہوں کی جانچ کا قانونی اختیار دینا۔",
    purposeRoman: "IO ko shawahed ikathe karne aur jaye waqoa ka daura karne ka ikhtiyar milna.",
    responsibleEn: "Investigation Officer (IO) / Sub-Inspector (SI)",
    responsibleUr: "تفتیشی افسر (IO) / سب انسپکٹر",
    responsibleRoman: "Investigation Officer (IO)",
    requiredDocuments: [
      { nameEn: "Copy of FIR", nameUr: "ایف آئی آر کی نقل", nameRoman: "FIR Copy" },
      { nameEn: "Police Case Diary (Zimni)", nameUr: "پولیس ڈائری / ضمنی رجسٹر", nameRoman: "Zimni Register" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Assignment of IO", titleUr: "تفتیشی افسر کی تعیناتی", titleRoman: "IO ki tainati", descEn: "SHO assigns case to IO and logs order in Daily Diary.", descUr: "ایس ایچ او کیس آئی او کے سپرد کرتا ہے اور روزنامچے میں درج کرتا ہے۔", descRoman: "SHO case IO ko deta hai." },
      { stepNo: 2, titleEn: "Opening Case Diary (Zimni)", titleUr: "ضمنی (کیس ڈائری) کھولنا", titleRoman: "Zimni kholna", descEn: "IO opens chronological Zimni record under Sec 172 CrPC.", descUr: "دفعہ 172 کے تحت ضمنی کارروائی کا باضابطہ آغاز ہوتا ہے۔", descRoman: "Zimni record shuru hota hai." },
      { stepNo: 3, titleEn: "Informing SP Investigation", titleUr: "ایس پی انویسٹی گیشن کو اطلاع", titleRoman: "SP Investigation ko report", descEn: "Report dispatched to SP Investigation and Magistrate.", descUr: "ابتدائی رپورٹ ایس پی اور مجسٹریٹ کو بھجوائی جاتی ہے۔", descRoman: "Report SP aur Magistrate ko bhejte hain." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Field investigation commences on ground.", outcomeUr: "میدانی تفتیش کا باضابطہ آغاز۔", outcomeRoman: "Field investigation shuru." }
    ],
    commonMistakes: [
      { mistakeEn: "Failure by IO to record daily Zimni entries.", mistakeUr: "ضمنی کی روزانہ بنیادوں پر لکھائی میں غفلت۔", mistakeRoman: "Zimni daily na likhna.", solutionEn: "IO is legally mandated to update Zimni numbered sheets daily.", solutionUr: "آئی او قانونی طور پر روزانہ ضمنی قلمبند کرنے کا پابند ہے۔", solutionRoman: "Zimni daily likhna zaroori hai." }
    ],
    importantNotes: [
      { noteEn: "Under Sec 172 CrPC, defense counsel can inspect Zimnis during trial with court permission.", noteUr: "دفعہ 172 کے تحت عدالت کی اجازت سے ٹرائل میں ضمنی کا معائنہ ممکن ہے۔", noteRoman: "Court permission se Zimni check ki ja sakti hai." }
    ],
    relatedSections: [
      { title: "Sec 156 CrPC", section: "156 CrPC", descriptionEn: "Police powers to investigate cognizable case", descriptionUr: "پولیس کا تفتیش کا اختیار" },
      { title: "Sec 172 CrPC", section: "172 CrPC", descriptionEn: "Diary of proceedings in investigation", descriptionUr: "پولیس کیس ڈائری (ضمنی)" }
    ],
    relatedGuides: [
      { id: "investigation-procedure", titleEn: "Investigation Procedure Guide", titleUr: "تفتیش کا طریقہ کار" }
    ],
    relatedFaqs: [
      { questionEn: "Can I request change of Investigation Officer if biased?", questionUr: "کیا تفتیشی افسر کی تبدیلی کی درخواست دی جا سکتی ہے؟", questionRoman: "Kya IO change ho sakta hai?", answerEn: "Yes, apply to CPO/DPO or SP Investigation Standing Committee for Change of Investigation.", answerUr: "جی ہاں، ایس پی انویسٹی گیشن یا تبدیلئی تفتیش بورڈ کو درخواست دیں۔", answerRoman: "SP Investigation ko darkhwast dein." }
    ],
    trustMetadata: {
      officialSource: "CrPC 1898 & Police Rules 1934 Chapter 25",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-4-crime-scene",
    stepNumber: 4,
    titleEn: "Crime Scene Examination",
    titleUr: "جائے وقوعہ کا معائنہ اور نقشہ موقع",
    titleRoman: "Jaye Waqoa Ka Muaina",
    sectionRef: "Police Rules Rule 25.13 & Sec 157 CrPC",
    category: "Police Investigation Phase",
    categoryUr: "پولیس تفتیشی مرحلہ",
    categoryRoman: "Police Taftishi Marhala",
    purposeEn: "Preserving, inspecting, and mapping the physical scene of crime to collect physical, blood, and trace evidence.",
    purposeUr: "جائے وقوعہ کو محفوظ بنانا، نقشہ موقع تیار کرنا اور خون یا دیگر جسمانی ثبوت اکٹھے کرنا۔",
    purposeRoman: "Jaye waqoa ko zabt karna, naksha mauqa banana aur physical evidence lena.",
    responsibleEn: "Investigation Officer (IO) / PFSA Crime Scene Unit",
    responsibleUr: "تفتیشی افسر (IO) / پی ایف ایس اے کرائم سین یونٹ",
    responsibleRoman: "IO / PFSA Crime Scene Unit",
    requiredDocuments: [
      { nameEn: "Naksha Mauqa (Site Plan / Scaled Map)", nameUr: "نقشہ موقع بلا پیمائش / با پیمائش", nameRoman: "Naksha Mauqa" },
      { nameEn: "Inspection Note / Photography Log", nameUr: "ملاحظہ موقع نوٹ و تصاویر", nameRoman: "Photography & Inspection Note" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Cordoning Off Crime Scene", titleUr: "جائے وقوعہ کو محفوظ بنانا", titleRoman: "Crime scene cordoning", descEn: "IO tapes area to prevent contamination or footprint destruction.", descUr: "آئی او وقوعہ کی جگہ کو ٹیپ لگا کر محفوظ کرتا ہے تاکہ ثبوت ضائع نہ ہوں۔", descRoman: "Crime scene ko seal kiya jata hai." },
      { stepNo: 2, titleEn: "Crime Scene Photography & Video", titleUr: "تصاویر اور ویڈیو ریکارڈنگ", titleRoman: "Photography & Video", descEn: "Crime Scene Unit photographs body, weapon marks, blood splatter.", descUr: "کرائم سین یونٹ تصاویر اور ویڈیو ریکارڈنگ کرتا ہے۔", descRoman: "Photos aur videos li jaati hain." },
      { stepNo: 3, titleEn: "Drawing Naksha Mauqa (Site Plan)", titleUr: "نقشہ موقع کی تیاری", titleRoman: "Naksha Mauqa drawing", descEn: "IO drafts map indicating north/south, distances, and positions of assailant and victim.", descUr: "آئی او جائے وقوعہ کی سمتوں، فاصلوں اور جگہوں کا مائنوٹ نقشہ بناتا ہے۔", descRoman: "Detailed Site Plan banaya jata hai." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Official Naksha Mauqa annexed to case file.", outcomeUr: "نقشہ موقع اور ملاحظہ رپورٹ پولیس فائل کا حصہ بنتی ہے۔", outcomeRoman: "Naksha Mauqa case file mein shamil." }
    ],
    commonMistakes: [
      { mistakeEn: "Allowing public entry before crime scene team finishes.", mistakeUr: "تفتیش سے قبل عوام یا غیر متعلقہ افراد کو جگہ پر آنے دینا۔", mistakeRoman: "Public ko andar aane dena.", solutionEn: "Immediately cordoning the perimeter saves fragile trace evidence.", solutionUr: "وقوعہ کی جگہ کو فوراً زرد ٹیپ سے سیل کریں۔", solutionRoman: "Scene ko cordoning karna zaroori hai." }
    ],
    importantNotes: [
      { noteEn: "In murder cases, scaled site plan (Naksha Mauqa ba-paimaish) drawn by Patwari/Draftsman is required during trial.", noteUr: "قتل کے مقدمات میں پٹواری / ڈرافٹس مین کا بنایا ہوا با پیمائش نقشہ موقع عدالت میں ضروری ہوتا ہے۔", noteRoman: "Naksha Mauqa ba-paimaish murder cases mein zaroori hai." }
    ],
    relatedSections: [
      { title: "Art 22 QSO 1984", section: "Art 22 QSO", descriptionEn: "Identification and relevant facts of scene", descriptionUr: "جائے وقوعہ کے متعلقہ حقائق" }
    ],
    relatedGuides: [
      { id: "evidence-collection-guide", titleEn: "Evidence Guide", titleUr: "شواہد جمع کرنے کی گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "Why is Naksha Mauqa crucial in court trial?", questionUr: "نقشہ موقع عدالت میں کیوں اتنی اہمیت رکھتا ہے؟", questionRoman: "Naksha Mauqa kyun ahem hai?", answerEn: "It verifies whether witness could visually see the incident from their stated distance.", answerUr: "یہ ثابت کرتا ہے کہ کیا گواہ بیان کردہ فاصلے سے واقعہ دیکھ سکتا تھا یا نہیں۔", answerRoman: "Yeh witness visibility test karta hai." }
    ],
    trustMetadata: {
      officialSource: "Police Rules 1934 (Rule 25.13) & QSO 1984",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-5-evidence-collection",
    stepNumber: 5,
    titleEn: "Evidence Collection",
    titleUr: "ثبوت اور اشیاء کا حصول (فرد مقبوضگی)",
    titleRoman: "Saboot Aur Ashya Ka Hasool",
    sectionRef: "Sec 103 CrPC & Art 22 QSO 1984",
    category: "Police Investigation Phase",
    categoryUr: "پولیس تفتیشی مرحلہ",
    categoryRoman: "Police Taftishi Marhala",
    purposeEn: "Lawfully seizing physical, weapons, documents, or biological evidence under strict chain of custody.",
    purposeUr: "جرم میں استعمال ہونے والے ہتھیار، ثبوت، اور دستاویزات کو قانونی طریقے سے قبضہ میں لینا۔",
    purposeRoman: "Physical evidence, hathyar aur documents ko ba-zaabita qabza mein lena.",
    responsibleEn: "Investigation Officer (IO) / Recovery Witnesses (Mashireen)",
    responsibleUr: "تفتیشی افسر (IO) / مشیران (گواہانِ برآمدگی)",
    responsibleRoman: "IO / Mashireen Witnesses",
    requiredDocuments: [
      { nameEn: "Fard Maqboozgi / Fard Posh (Seizure Memo)", nameUr: "فرد مقبوضگی / فردِ نمونہ مہر", nameRoman: "Fard Maqboozgi" },
      { nameEn: "Sealed Parcel Seals (Pullas)", nameUr: "مہر شدہ کپڑے کی پوٹلی (پلا)", nameRoman: "Sealed Parcels" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Seizure in Presence of Witnesses", titleUr: "گواہوں کی موجودگی میں برآمدگی", titleRoman: "Witness presence seizure", descEn: "IO seizes item in presence of two independent local inhabitants (Mashir).", descUr: "آئی او دو مقامی معزز گواہوں کی موجودگی میں شے قبضہ میں لیتا ہے۔", descRoman: "Do mashir witnesses ki maujoodgi mein qabza." },
      { stepNo: 2, titleEn: "Preparing Fard Maqboozgi", titleUr: "فرد مقبوضگی کی تحریر", titleRoman: "Fard Maqboozgi drafting", descEn: "Seizure memo drawn specifying details, signatures of IO and Mashireen.", descUr: "فردِ مقبوضگی لکھی جاتی ہے جس پر گواہوں کے دستخط لیے جاتے ہیں۔", descRoman: "Fard memo par signatures liye jaate hain." },
      { stepNo: 3, titleEn: "Sealing Parcel & Malkhana Deposit", titleUr: "پلا سیل کرنا اور مالخانہ جمع", titleRoman: "Sealing & Malkhana deposit", descEn: "Article sealed with wax stamp, logged in Police Malkhana Register No. 19.", descUr: "مہر لگا کر مالخانہ کے رجسٹر 19 میں درج کیا جاتا ہے۔", descRoman: "Wax seal ke saath Register 19 mein entry." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Physical evidence safely secured in Malkhana.", outcomeUr: "مالخانہ میں ثبوت محفوظ اور لیبارٹری کو بھجوانے کے لیے تیار۔", outcomeRoman: "Evidence Malkhana mein safe." }
    ],
    commonMistakes: [
      { mistakeEn: "Using only police officers as witnesses when private locals were present.", mistakeUr: "مقامی افراد کی موجودگی کے باوجود صرف پولیس اہلکاروں کو گواہ بنانا۔", mistakeRoman: "Sirf police ko witness banana.", solutionEn: "Sec 103 CrPC requires two independent local inhabitants as search witnesses.", solutionUr: "دفعہ 103 کے تحت علاقہ کے دو معززین کو گواہ بنانا ضروری ہے۔", solutionRoman: "Sec 103 CrPC ke tehat local witnesses zaroori hain." }
    ],
    importantNotes: [
      { noteEn: "Unbroken chain of custody from seizure to laboratory analysis is essential for court admissibility.", noteUr: "مالخانہ سے لیبارٹری تک مہر کا سلامت رہنا ثبوت کی قانونی قبولیت کا بنیادی معیار ہے۔", noteRoman: "Chain of custody ka intact rehna zaroori hai." }
    ],
    relatedSections: [
      { title: "Sec 103 CrPC", section: "103 CrPC", descriptionEn: "Search to be made in presence of witnesses", descriptionUr: "گواہان کی موجودگی میں تلاشی" }
    ],
    relatedGuides: [
      { id: "evidence-collection-guide", titleEn: "Evidence Guide", titleUr: "شواہد جمع کرنے کی گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "What is Fard Posh or Fard Maqboozgi?", questionUr: "فرد مقبوضگی کیا ہوتی ہے؟", questionRoman: "Fard Maqboozgi kya hai?", answerEn: "It is the official memo documenting exact details and location of items seized by police.", answerUr: "یہ وہ سرکاری دستاویز ہے جس میں پولیس کے ذریعے برآمد کی گئی چیزوں کی تفصیل درج ہوتی ہے۔", answerRoman: "Yeh police dwara zabt ashya ki raseed hai." }
    ],
    trustMetadata: {
      officialSource: "CrPC 1898 (Section 103) & Police Rules Chapter 27",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-6-arrest",
    stepNumber: 6,
    titleEn: "Arrest (where applicable)",
    titleUr: "گرفتاری اور ملزم کے بنیادی حقوق",
    titleRoman: "Arrest Aur Mulzim Ke Haqooq",
    sectionRef: "Sec 46, 54, 61, 167 CrPC & Art 10 Constitution",
    category: "Police Investigation Phase",
    categoryUr: "پولیس تفتیشی مرحلہ",
    categoryRoman: "Police Taftishi Marhala",
    purposeEn: "Taking suspect into legal custody while upholding fundamental rights under Article 10 of the Constitution.",
    purposeUr: "آئین پاکستان کے آرٹیکل 10 کے تحت بنیادی حقوق کا احترام کرتے ہوئے ملزم کو قانونی تحویل میں لینا اور مجسٹریٹ کے سامنے پیش کرنا۔",
    purposeRoman: "Mulzim ko arrest karna aur 24 ghante mein Magistrate ke samne pesh karna.",
    responsibleEn: "Investigation Officer (IO) / Police Station Staff",
    responsibleUr: "تفتیشی افسر (IO) / پولیس عملہ",
    responsibleRoman: "IO / Police Staff",
    requiredDocuments: [
      { nameEn: "Arrest Memo (Fard Giraftari)", nameUr: "فردِ گرفتاری و فردِ تلاشی", nameRoman: "Fard Giraftari" },
      { nameEn: "Intimation to Relatives Memo", nameUr: "اطلاع گرفتاری بحقِ عزیزاں", nameRoman: "Intimation Memo" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Execution of Arrest", titleUr: "گرفتاری کا عمل", titleRoman: "Arrest execution", descEn: "Officer explains grounds of arrest and touches/confines suspect.", descUr: "افسر گرفتاری کی وجوہات بتا کر ملزم کو تحویل میں لیتا ہے۔", descRoman: "Arrest ki waja bata kar arrest karna." },
      { stepNo: 2, titleEn: "Arrest Memo & Family Notification", titleUr: "فردِ گرفتاری اور ورثاء کو اطلاع", titleRoman: "Memo & Family Notification", descEn: "Fard Giraftari drawn; relative informed immediately.", descUr: "فرد گرفتاری لکھی جاتی ہے اور گھر والوں کو فوری اطلاع دی جاتی ہے۔", descRoman: "Ghar walon ko fawran inform kiya jata hai." },
      { stepNo: 3, titleEn: "Production before Magistrate (24 hrs)", titleUr: "24 گھنٹے میں مجسٹریٹ کے سامنے پیشی", titleRoman: "Production within 24 hours", descEn: "Mandatory production before Magistrate within 24 hours under Sec 61 CrPC.", descUr: "دفعہ 61 کے تحت 24 گھنٹے کے اندر علاقہ مجسٹریٹ کے سامنے پیش کرنا لازمی ہے۔", descRoman: "24 hours mein Magistrate ke paas peshi." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Physical Remand Granted (Sec 167 CrPC - max 14 days total)", outcomeUr: "جسمانی ریمانڈ کی منظوری (دفعہ 167 - زیادہ سے زیادہ 14 دن)", outcomeRoman: "Physical Remand (Max 14 days)" },
      { outcomeEn: "Judicial Custody / Sent to Jail", outcomeUr: "جوڈیشل ریمانڈ / جیل بھیجنا", outcomeRoman: "Judicial Remand / Jail" },
      { outcomeEn: "Bail Granted (Sec 496 / 497 CrPC)", outcomeUr: "ضمانت کی منظوری", outcomeRoman: "Bail Granted" }
    ],
    commonMistakes: [
      { mistakeEn: "Detaining suspect beyond 24 hours without Magistrate remand.", mistakeUr: "مجسٹریٹ کے ریمانڈ آرڈر کے بغیر 24 گھنٹے سے زیادہ تھانے رکھنا۔", mistakeRoman: "Baghair remand 24 hrs se zyada rakhna.", solutionEn: "Illegal detention entitles filing Habeas Corpus petition under Sec 491 CrPC.", solutionUr: "غیر قانونی حراست پر دفعہ 491 کے تحت حبسِ بے جا کی درخواست دیں۔", solutionRoman: "Sec 491 CrPC petition dakhil karein." }
    ],
    importantNotes: [
      { noteEn: "Article 10 Constitution guarantees the right to consult and be defended by a legal practitioner of choice.", noteUr: "آئین کا آرٹیکل 10 ملزم کو اپنے پسندیدہ وکیل سے مشورہ کرنے کا بنیادی حق دیتا ہے۔", noteRoman: "Lawyer se mashwara karna constitutional right hai." }
    ],
    relatedSections: [
      { title: "Sec 61 CrPC", section: "61 CrPC", descriptionEn: "Person arrested not to be detained more than 24 hours", descriptionUr: "24 گھنٹے سے زیادہ حراست پر ممانعت" },
      { title: "Sec 167 CrPC", section: "167 CrPC", descriptionEn: "Procedure when investigation cannot be completed in 24 hours (Remand)", descriptionUr: "ریمانڈ کا طریقہ کار" }
    ],
    relatedGuides: [
      { id: "arrest-remand-rights", titleEn: "Arrest & Remand Rights Guide", titleUr: "گرفتاری اور ریمانڈ کے حقوق" }
    ],
    relatedFaqs: [
      { questionEn: "What is the maximum police remand period allowed in law?", questionUr: "قانون میں پولیس ریمانڈ کی زیادہ سے زیادہ مدت کتنی ہے؟", questionRoman: "Police remand ki max duration kya hai?", answerEn: "Maximum total physical remand period cannot exceed 14 days under Section 167 CrPC.", answerUr: "دفعہ 167 کے تحت کل جسمانی ریمانڈ زیادہ سے زیادہ 14 دن سے تجاوز نہیں کر سکتا۔", answerRoman: "Max physical remand 14 days hai." }
    ],
    trustMetadata: {
      officialSource: "Constitution of Pakistan (Art 10) & CrPC 1898",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-7-medical-exam",
    stepNumber: 7,
    titleEn: "Medical Examination",
    titleUr: "میڈیکل معائنہ (MLC) اور پوسٹ مارٹم",
    titleRoman: "Medical Examination Aur MLC",
    sectionRef: "Sec 53, 174 CrPC & Medico-Legal Rules",
    category: "Police Investigation Phase",
    categoryUr: "پولیس تفتیشی مرحلہ",
    categoryRoman: "Police Taftishi Marhala",
    purposeEn: "Obtaining certified objective medical report (MLC) or Post-Mortem Autopsy report from authorized Government Hospital.",
    purposeUr: "سرکاری ہسپتال کے میڈیکل افسر سے مضروب کا ایم ایل سی (MLC) یا میت کا پوسٹ مارٹم حاصل کرنا۔",
    purposeRoman: "MLC certificate ya Post-Mortem report hasil karna.",
    responsibleEn: "Medico-Legal Officer (MLO) / Authorized Medical Officer (DHQ/THQ)",
    responsibleUr: "میڈیکو لیگل افسر (MLO) / نامزد ڈاکٹر",
    responsibleRoman: "Medico-Legal Officer (MLO)",
    requiredDocuments: [
      { nameEn: "Police Medical Docket / Requisition Form", nameUr: "پولیس ڈاکٹ برائے میڈیکل معائنہ", nameRoman: "Police Medical Docket" },
      { nameEn: "Patient CNIC / Identification", nameUr: "مضروب / مقتول شناختی کوائف", nameRoman: "CNIC / Identity proof" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Police Docket Issuance", titleUr: "پولیس ڈاکٹ کا اجراء", titleRoman: "Police Docket issue karna", descEn: "IO issues police docket and escorts injured or body to hospital.", descUr: "آئی او پولیس ڈاکٹ جاری کر کے مضروب کو ہسپتال بھیجتا ہے۔", descRoman: "Police Docket lekar hospital jana." },
      { stepNo: 2, titleEn: "Clinical Examination by MLO", titleUr: "ڈاکٹر کے ذریعے معائنہ", titleRoman: "Doctor muaina", descEn: "MLO notes injury count, length, depth, nature (sharp/blunt weapon), and age.", descUr: "ڈاکٹر زخموں کا سائز، نوعیت (تیز دھار / کند ہتھیار) اور عمر نوٹ کرتا ہے۔", descRoman: "MLO zakham ki type aur size note karta hai." },
      { stepNo: 3, titleEn: "Issuance of MLC / Autopsy Report", titleUr: "ایم ایل سی یا پوسٹ مارٹم رپورٹ کا اجراء", titleRoman: "MLC / Autopsy Report issue", descEn: "MLC certificate generated and sent to IO / Court.", descUr: "میڈیکو لیگل سرٹیفکیٹ جاری کر کے تفتیشی افسر کے سپرد کیا جاتا ہے۔", descRoman: "MLC report IO ko bhej di jaati hai." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Official MLC Report issued establishing hurt sections (Sec 332-338 PPC) or Murder (Sec 302 PPC).", outcomeUr: "ایم ایل سی رپورٹ جاری جو چوٹوں کی تعزیراتی دفعات طے کرتی ہے۔", outcomeRoman: "MLC report zakhmon ki PPC sections tay karti hai." }
    ],
    commonMistakes: [
      { mistakeEn: "Unreasonable delay in getting medical examination done.", mistakeUr: "واقعہ کے بعد میڈیکل معائنہ کروانے میں بلاوجہ تاخیر کرنا۔", mistakeRoman: "Medical exam mein delay karna.", solutionEn: "Prompt examination ensures exact fresh injury traits are recorded.", solutionUr: "فوری میڈیکل سے زخموں کی تازگی درست ثابت ہوتی ہے۔", solutionRoman: "Medical exam fawran karwayen." }
    ],
    importantNotes: [
      { noteEn: "Medico-legal examination in Government Hospitals is completely free of charge.", noteUr: "سرکاری ہسپتالوں میں میڈیکو لیگل معائنہ بلا معاوضہ ہوتا ہے۔", noteRoman: "MLC exam bilkul muft hota hai." }
    ],
    relatedSections: [
      { title: "Sec 174 CrPC", section: "174 CrPC", descriptionEn: "Police to inquire and report on suicide / murder", descriptionUr: "پوسٹ مارٹم اور ناگہانی موت کا طریقہ کار" }
    ],
    relatedGuides: [
      { id: "medico-legal-guide", titleEn: "Medico-Legal Guide", titleUr: "میڈیکو لیگل گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "Who issues the police medical docket?", questionUr: "پولیس میڈیکل ڈاکٹ کون جاری کرتا ہے؟", questionRoman: "Medical docket kaun issue karta hai?", answerEn: "The Station House Officer (SHO) or Duty Officer of the police station issues the docket.", answerUr: "تھانے کا ایس ایچ او یا ڈیوٹی افسر ڈاکٹ جاری کرتا ہے۔", answerRoman: "SHO ya Duty Officer issue karta hai." }
    ],
    trustMetadata: {
      officialSource: "Punjab/Provincial Medico-Legal Rules & CrPC 1898",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-8-recovery",
    stepNumber: 8,
    titleEn: "Recovery Proceedings",
    titleUr: "برآمدگی کی کارروائی (دفعہ 27 کیو ایس او)",
    titleRoman: "Baramadgi Ki Karrawai",
    sectionRef: "Article 27 Qanun-e-Shahadat Order 1984",
    category: "Police Investigation Phase",
    categoryUr: "پولیس تفتیشی مرحلہ",
    categoryRoman: "Police Taftishi Marhala",
    purposeEn: "Recovery of weapon of offense or stolen property made directly upon disclosure statement by accused in custody.",
    purposeUr: "ملزم کے زیرِ حراست انکشافیہ بیان کی روشنی میں آلہِ قتل یا مسروقہ مال کی برآمدگی۔",
    purposeRoman: "Mulzim ke bayan par aala-e-qatl ya stolen property ki recovery.",
    responsibleEn: "Investigation Officer (IO) & Recovery Witnesses (Mashireen)",
    responsibleUr: "تفتیشی افسر (IO) اور مشیرانِ برآمدگی",
    responsibleRoman: "IO & Mashireen Witnesses",
    requiredDocuments: [
      { nameEn: "Fard Nishandehi (Pointing-Out Memo)", nameUr: "فردِ نشان دہی", nameRoman: "Fard Nishandehi" },
      { nameEn: "Fard Baramadgi (Recovery Memo)", nameUr: "فردِ برآمدگی آلہِ قتل / مسروقہ مال", nameRoman: "Fard Baramadgi" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Disclosure Statement in Custody", titleUr: "زیرِ حراست انکشافیہ بیان", titleRoman: "Custody disclosure statement", descEn: "Accused states: 'I have hidden weapon X at place Y and will lead police to it.'", descUr: "ملزم بیان دیتا ہے کہ میں نے فلاں جگہ آلہِ قتل چھپایا ہے برآمد کرواتا ہوں۔", descRoman: "Mulzim disclosure bayan deta hai." },
      { stepNo: 2, titleEn: "Leading Police to Hidden Place", titleUr: "پولیس کی جائے اختفاء پر رہنمائی", titleRoman: "Leading police to place", descEn: "Accused leads police party and 2 witnesses directly to the spot.", descUr: "ملزم پولیس اور دو گواہوں کی رہنمائی کرتے ہوئے جگہ پر لے جاتا ہے۔", descRoman: "Mulzim police ko jagah par le jata hai." },
      { stepNo: 3, titleEn: "Seizure & Recovery Memo", titleUr: "برآمدگی اور فردِ برآمدگی کی تحریر", titleRoman: "Recovery memo drafting", descEn: "Weapon recovered, sealed, and Fard Nishandehi/Baramadgi signed by witnesses.", descUr: "ہتھیار برآمد کر کے فرد لکھی جاتی ہے اور گواہوں کے دستخط لیے جاتے ہیں۔", descRoman: "Weapon recover karke Fard likhi jaati hai." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Admissible corroborative recovery evidence established in court file.", outcomeUr: "عدالت میں انتہائی اہم تائیدی ثبوت کا وجود میں آنا۔", outcomeRoman: "Admissible recovery evidence create hona." }
    ],
    commonMistakes: [
      { mistakeEn: "Showing recovery from open public places easily accessible to everyone.", mistakeUr: "عام شاہراہ یا کھلی جگہ سے برآمدگی ظاہر کرنا جو سب کی پہنچ میں ہو۔", mistakeRoman: "Open public place se recovery dikhana.", solutionEn: "Recovery must be from place of concealment known exclusively to accused.", solutionUr: "برآمدگی صرف ملزم کی مخصوص جائے اختفاء سے ہونی چاہیے۔", solutionRoman: "Recovery exclusive place of concealment se honi chahiye." }
    ],
    importantNotes: [
      { noteEn: "Under Article 27 QSO 1984, only that part of disclosure statement which leads directly to discovery is admissible.", noteUr: "دفعہ 27 کیو ایس او کے تحت بیان کا صرف وہی حصہ قابلِ قبول ہے جس سے برآمدگی ہوئی۔", noteRoman: "Sirf discovery part admissible hai." }
    ],
    relatedSections: [
      { title: "Art 27 QSO 1984", section: "Art 27 QSO", descriptionEn: "How much of information received from accused may be proved", descriptionUr: "ملزم کی اطلاعات پر مبنی برآمدگی کا طریقہ" }
    ],
    relatedGuides: [
      { id: "evidence-collection-guide", titleEn: "Evidence Guide", titleUr: "شواہد گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "Is weapon recovery mandatory for murder conviction?", questionUr: "کیا قتل کیس میں سزا کے لیے آلہِ قتل کی برآمدگی لازمی ہے؟", questionRoman: "Kya weapon recovery conviction ke liye zaroori hai?", answerEn: "No, if eyewitness account is reliable and trustworthy, conviction can be sustained even without weapon recovery.", answerUr: "جی نہیں، اگر چشم دید گواہی مضبوط ہو تو برآمدگی کے بغیر بھی سزا ہو سکتی ہے۔", answerRoman: "Eyewitness account strong ho toh recovery ke baghair bhi saza ho sakti hai." }
    ],
    trustMetadata: {
      officialSource: "Qanun-e-Shahadat Order 1984 (Article 27)",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-9-sec-161",
    stepNumber: 9,
    titleEn: "Statements under Section 161 CrPC",
    titleUr: "پولیس کے سامنے بیانات (دفعہ 161)",
    titleRoman: "Defa 161 Ke Bayanat",
    sectionRef: "Section 161 & 162 CrPC",
    category: "Police Investigation Phase",
    categoryUr: "پولیس تفتیشی مرحلہ",
    categoryRoman: "Police Taftishi Marhala",
    purposeEn: "Oral examination of witnesses acquainted with facts by IO during investigation, recorded in police diary.",
    purposeUr: "تفتیشی افسر کا واقعہ سے واقف گواہوں سے زبانی تفتیش کر کے ضمنی ڈائری میں بیانات قلمبند کرنا۔",
    purposeRoman: "IO dwara gawahon ke bayanat 161 CrPC ke tehat Zimni mein likhna.",
    responsibleEn: "Investigation Officer (IO)",
    responsibleUr: "تفتیشی افسر (IO)",
    responsibleRoman: "Investigation Officer (IO)",
    requiredDocuments: [
      { nameEn: "Witness Examination Sheets (161 Statements)", nameUr: "بیاناتِ گواہان زیر دفعہ 161", nameRoman: "161 Witness Statements" },
      { nameEn: "Case Diary (Zimni)", nameUr: "پولیس ڈائری", nameRoman: "Zimni Record" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Summoning Witnesses", titleUr: "گواہوں کی طلب", titleRoman: "Gawahon ki talabi", descEn: "IO calls eyewitnesses and material witnesses to police station or visits them.", descUr: "آئی او گواہوں کو بلاتا ہے یا خود موقع پر جا کر سوالات کرتا ہے۔", descRoman: "IO gawahon se sawalat karta hai." },
      { stepNo: 2, titleEn: "Recording Statement in Zimni", titleUr: "ضمنی میں بیان کا قلمبند ہونا", titleRoman: "Zimni mein bayan likhna", descEn: "IO writes down statements in Zimni sheets without taking witness signature.", descUr: "آئی او گواہوں کے بیانات بغیر دستخط کروائے ڈائری میں نوٹ کرتا ہے۔", descRoman: "Zimni mein bayan likha jata hai." },
      { stepNo: 3, titleEn: "Preserving Copies for Defense", titleUr: "کاپیوں کی تحفظ برائے ملزم", titleRoman: "Defense copies preservation", descEn: "Statements preserved to provide copies to defense under Sec 265-C / 241-A CrPC.", descUr: "بیانات کی کاپیاں چالان کے ساتھ ملزم کو فراہم کرنے کے لیے رکھی جاتی ہیں۔", descRoman: "Copies trial ke liye safe rakhi jaati hain." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Witness statements compiled to form basis of police challan.", outcomeUr: "گواہوں کے بیانات کیس ڈائری کا حصہ بن کر چالان کی بنیاد بنتے ہیں۔", outcomeRoman: "161 statements Challan ki bunyaad bante hain." }
    ],
    commonMistakes: [
      { mistakeEn: "Forcing witness to sign 161 CrPC statement (violates Sec 162 CrPC).", mistakeUr: "گواہ سے دفعہ 161 کے بیان پر دستخط کروانا (دفعہ 162 کی خلاف ورزی)۔", mistakeRoman: "161 statement par signature karwana.", solutionEn: "Section 162 CrPC strictly prohibits witness signatures on police statements.", solutionUr: "دفعہ 162 کے تحت پولیس بیان پر دستخط کروانا ممنوع ہے۔", solutionRoman: "Sec 162 Signature forbid karta hai." }
    ],
    importantNotes: [
      { noteEn: "161 statements are not substantive evidence; defense uses them to confront and contradict witnesses during trial (Art 140 QSO).", noteUr: "دفعہ 161 کے بیانات خود ثبوت نہیں ہوتے بلکہ وکیلِ صفائی عدالت میں گواہ کے تضادات ثابت کرنے کے لیے استعمال کرتا ہے۔", noteRoman: "161 statements cross-examination mein contradiction dikhane ke liye hote hain." }
    ],
    relatedSections: [
      { title: "Sec 161 CrPC", section: "161 CrPC", descriptionEn: "Examination of witnesses by police", descriptionUr: "پولیس کے سامنے گواہوں کا بیان" },
      { title: "Sec 162 CrPC", section: "162 CrPC", descriptionEn: "Statements to police not to be signed; use in evidence", descriptionUr: "بیانات پر دستخط نہ ہونا اور عدالت میں استعمال" }
    ],
    relatedGuides: [
      { id: "investigation-procedure", titleEn: "Investigation Guide", titleUr: "تفتیش گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "Is statement recorded before police admissible in court?", questionUr: "کیا پولیس کے سامنے دیا گیا بیان عدالت میں ثبوت بن سکتا ہے؟", questionRoman: "Kya police ke samne bayan court mein admissible hai?", answerEn: "No, police statements under 161 CrPC are inadmissble as main evidence, except to confront witnesses with contradictions.", answerUr: "جی نہیں، پولیس کے سامنے بیان مرکزی ثبوت نہیں بنتا صرف جرح کے لیے استعمال ہوتا ہے۔", answerRoman: "Main evidence nahi ban sakta." }
    ],
    trustMetadata: {
      officialSource: "CrPC 1898 (Sections 161 & 162) & QSO 1984 Art 140",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-10-sec-164",
    stepNumber: 10,
    titleEn: "Statements under Section 164 CrPC",
    titleUr: "مجسٹریٹ کے سامنے حلفیہ بیان / اعترافِ جرم (دفعہ 164)",
    titleRoman: "Defa 164 Ka Bayan",
    sectionRef: "Section 164 & 364 CrPC",
    category: "Police Investigation Phase",
    categoryUr: "پولیس تفتیشی مرحلہ",
    categoryRoman: "Police Taftishi Marhala",
    purposeEn: "Recording judicial confession of accused or sworn statement of victim/key witness before Judicial Magistrate during investigation.",
    purposeUr: "عدالتی مجسٹریٹ کے سامنے ملزم کا اعترافِ جرم یا متاثرہ فرد/اہم گواہ کا حلفیہ بیان قلمبند کرنا۔",
    purposeRoman: "Judicial Magistrate ke samne 164 CrPC ka bayan/confession record karna.",
    responsibleEn: "Judicial Magistrate",
    responsibleUr: "جوڈیشل مجسٹریٹ",
    responsibleRoman: "Judicial Magistrate",
    requiredDocuments: [
      { nameEn: "Application for Recording 164 Statement", nameUr: "درخواست برائے اندراج بیان زیر دفعہ 164", nameRoman: "Application for 164 statement" },
      { nameEn: "Magistrate Statutory Certificate", nameUr: "سرٹیفکیٹ بحقِ رضامندی برائے مجسٹریٹ", nameRoman: "Magistrate Statutory Certificate" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Production before Judicial Magistrate", titleUr: "جوڈیشل مجسٹریٹ کی عدالت میں پیشی", titleRoman: "Production before Magistrate", descEn: "Witness or accused produced in Magistrate's chamber.", descUr: "گواہ یا ملزم کو مجسٹریٹ کے چیمبر میں پیش کیا جاتا ہے۔", descRoman: "Magistrate chamber mein peshi." },
      { stepNo: 2, titleEn: "Removal of Police Guard", titleUr: "پولیس اہلکاروں کا باہر جانا", titleRoman: "Removal of police", descEn: "Magistrate clears court of all police personnel to eliminate coercion.", descUr: "مجسٹریٹ تمام پولیس اہلکاروں کو کمرے سے باہر بھیج دیتا ہے۔", descRoman: "Police ko room se bahar nikala jata hai." },
      { stepNo: 3, titleEn: "Warning & Reflection Time for Confession", titleUr: "انتباہ اور سوچنے کا وقت", titleRoman: "Warning & Reflection time", descEn: "For confession: Magistrate gives mandatory warning that confession can be used against accused, granting 30+ mins reflection time.", descUr: "اعتراف کی صورت میں مجسٹریٹ ملزم کو سوچنے کا وقت اور آگاہی دیتا ہے۔", descRoman: "30 mins reflection time aur warning di jaati hai." },
      { stepNo: 4, titleEn: "Recording Statement & Certificate", titleUr: "بیان کا اندراج اور سرٹیفکیٹ", titleRoman: "Recording & Certificate", descEn: "Statement recorded on oath (for witness) or without oath (for confession); signed with statutory certificate.", descUr: "بیان قلمبند کر کے مجسٹریٹ اپنے دستخطی سرٹیفکیٹ کے ساتھ تصدیق کرتا ہے۔", descRoman: "Magistrate sign aur certificate deta hai." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Highly solemn judicial record created carrying strong evidentiary value in trial.", outcomeUr: "عدالتی ریکارڈ کا وجود جو ٹرائل میں انتہائی وزنی ثبوت بنتا ہے۔", outcomeRoman: "Judicial record create hota hai." }
    ],
    commonMistakes: [
      { mistakeEn: "Presence of police officer in chamber during statement recording.", mistakeUr: "بیان کے وقت پولیس اہلکار کا چیمبر میں موجود ہونا۔", mistakeRoman: "Police officer ka chamber mein maujood hona.", solutionEn: "Presence of police vitiates voluntariness of 164 confession.", solutionUr: "پولیس کی موجودگی بیان کی رضاکارانہ حیثیت کو ختم کر دیتی ہے۔", solutionRoman: "Police presence confession void kar sakti hai." }
    ],
    importantNotes: [
      { noteEn: "Statement of victim recorded under Sec 164 CrPC binds victim, preventing subsequent police harassment or pressure.", noteUr: "دفعہ 164 کے تحت متاثرہ کا بیان ریکارڈ ہونے سے بعد میں دباؤ کے تحت منحرف ہونے کا خدشہ ختم ہوتا ہے۔", noteRoman: "164 statement victim ko protection deta hai." }
    ],
    relatedSections: [
      { title: "Sec 164 CrPC", section: "164 CrPC", descriptionEn: "Power to record statements and confessions", descriptionUr: "مجسٹریٹ کا بیان اور اعتراف ریکارڈ کرنے کا اختیار" },
      { title: "Sec 364 CrPC", section: "364 CrPC", descriptionEn: "Examination of accused how recorded", descriptionUr: "ملزم کے بیان کا طریقہ کار" }
    ],
    relatedGuides: [
      { id: "court-procedure-guide", titleEn: "Court Procedure Guide", titleUr: "عدالتی گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "Can an accused retract a confession made under 164 CrPC?", questionUr: "کیا ملزم دفعہ 164 کا اعتراف بعد میں واپس لے سکتا ہے؟", questionRoman: "Kya 164 confession retract ho sakta hai?", answerEn: "Yes, accused can retract confession during trial, but court scrutinizes if it was voluntarily recorded initially.", answerUr: "جی ہاں، لیکن عدالت جائزہ لیتی ہے کہ آیا وہ پہلے رضاکارانہ تھا یا نہیں۔", answerRoman: "Retract ho sakta hai lekin court scrutinize karta hai." }
    ],
    trustMetadata: {
      officialSource: "CrPC 1898 (Sections 164 & 364) & High Court Rules",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-11-identification-parade",
    stepNumber: 11,
    titleEn: "Identification Parade",
    titleUr: "شناختی پریڈ (مجسٹریٹ کی موجودگی میں)",
    titleRoman: "Shinaakhti Parade",
    sectionRef: "Article 22 Qanun-e-Shahadat Order 1984",
    category: "Police Investigation Phase",
    categoryUr: "پولیس تفتیشی مرحلہ",
    categoryRoman: "Police Taftishi Marhala",
    purposeEn: "Testing the veracity and memory of eyewitnesses to identify unknown culprits who were not previously known to them.",
    purposeUr: "نا معلوم ملزمان کی شناختی پریڈ کے ذریعے گواہوں کی سچائی اور شناخت کی تصدیق کرنا۔",
    purposeRoman: "Na-maloom mulziman ki identification karwana.",
    responsibleEn: "Judicial Magistrate & Jail Superintendent",
    responsibleUr: "جوڈیشل مجسٹریٹ اور سپرنٹنڈنٹ جیل",
    responsibleRoman: "Judicial Magistrate & Jail Superintendent",
    requiredDocuments: [
      { nameEn: "Application for Identification Parade", nameUr: "درخواست برائے انعقادِ شناختی پریڈ", nameRoman: "Application for Identification Parade" },
      { nameEn: "Magistrate Identification Parade Memo", nameUr: "کارروائی شناختی پریڈ باہم سرٹیفکیٹ مجسٹریٹ", nameRoman: "Magistrate Parade Memo" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Keeping Suspect Baparda", titleUr: "ملزم کا با پردہ رکھنا", titleRoman: "Suspect Baparda rehna", descEn: "Suspect kept veiled/baparda from arrest until parade to prevent pre-exposure to witnesses.", descUr: "گرفتاری سے پریڈ تک ملزم کا چہرہ ڈھانپ کر رکھا جاتا ہے۔", descRoman: "Mulzim ko Baparda rakha jata hai." },
      { stepNo: 2, titleEn: "Arranging Dummy Participants in Jail", titleUr: "جیل میں مشابہہ ڈمی افراد کی ترتیب", titleRoman: "Dummy participants arrangement", descEn: "Conducted inside Jail; 9-10 dummy persons of similar height/build mixed with suspect.", descUr: "جیل میں ملزم کے ساتھ 9 یا 10 ہم شکل/مشابہہ ڈمی افراد کھڑے کیے جاتے ہیں۔", descRoman: "9-10 dummy log khade kiye jaate hain." },
      { stepNo: 3, titleEn: "Witness Identification & Role Attribution", titleUr: "گواہ کا ملزم کو پہچاننا اور کردار بتانا", titleRoman: "Witness identification", descEn: "Witness touches suspect and specifies exact role played in crime.", descUr: "گواہ ملزم کو ہاتھ لگا کر پہچانتا ہے اور اس کا کردار بتاتا ہے۔", descRoman: "Witness suspect ko pehchanta hai aur role batata hai." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Identification memo prepared confirming identity or failing to identify.", outcomeUr: "شناختی رپورٹ کا وجود جو عدالت میں وزنی ثبوت بنتا ہے۔", outcomeRoman: "Identification memo ready." }
    ],
    commonMistakes: [
      { mistakeEn: "Showing suspect's photograph to witnesses before parade.", mistakeUr: "پریڈ سے قبل ملزم کی تصویر یا چہرہ گواہ کو دکھا دینا۔", mistakeRoman: "Parade se pehle photo dikhana.", solutionEn: "Pre-exposure completely destroys evidentiary value of identification parade.", solutionUr: "پہلے سے چہرہ دکھانے سے پریڈ کی قانونی حیثیت ختم ہو جاتی ہے۔", solutionRoman: "Pre-exposure se parade cancel ho jaati hai." }
    ],
    importantNotes: [
      { noteEn: "Under High Court Rules, ratio of dummy persons to suspect must be at least 9 or 10 to 1.", noteUr: "ہائی کورٹ قواعد کے تحت ایک ملزم کے ساتھ کم از کم 9 یا 10 ڈمی افراد ہونا ضروری ہیں۔", noteRoman: "1 suspect ke sath 9-10 dummies zaroori hain." }
    ],
    relatedSections: [
      { title: "Art 22 QSO 1984", section: "Art 22 QSO", descriptionEn: "Facts necessary to establish identity of person or thing", descriptionUr: "شناختِ اشخاص و اشیاء کا قانونی طریقہ" }
    ],
    relatedGuides: [
      { id: "identification-parade-guide", titleEn: "Identification Parade Guide", titleUr: "شناختی پریڈ گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "Where is the identification parade held?", questionUr: "شناختی پریڈ کہاں منعقد ہوتی ہے؟", questionRoman: "Identification parade kahan hoti hai?", answerEn: "It is strictly conducted inside District/Central Jail under supervision of Judicial Magistrate.", answerUr: "یہ جوڈیشل مجسٹریٹ کی زیرِ نگرانی ڈسٹرکٹ یا سینٹرل جیل کے اندر ہوتی ہے۔", answerRoman: "Jail ke andar Magistrate ki maujoodgi mein." }
    ],
    trustMetadata: {
      officialSource: "QSO 1984 (Art 22) & High Court Rules & Orders Vol III",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-12-forensic",
    stepNumber: 12,
    titleEn: "Forensic Examination",
    titleUr: "فارنسک معائنہ اور لیبارٹری رپورٹ (پی ایف ایس اے)",
    titleRoman: "Forensic Muaina",
    sectionRef: "Sec 510 CrPC, PFSA Act & Art 59 QSO 1984",
    category: "Police Investigation Phase",
    categoryUr: "پولیس تفتیشی مرحلہ",
    categoryRoman: "Police Taftishi Marhala",
    purposeEn: "Scientific analysis of firearm bullets, DNA swabs, digital phones, fingerprints, and chemical poisons by certified forensic scientists.",
    purposeUr: "فائر آرم، ڈی این اے، فرنگر پرنٹس اور ڈیجیٹل ڈیوائسز کا فارنسک سائنسدانوں کے ذریعے تجزیہ۔",
    purposeRoman: "PFSA lab dwara DNA, firearm, digital evidence ka scientific test.",
    responsibleEn: "Punjab Forensic Science Agency (PFSA) / NFSA Scientists",
    responsibleUr: "پنجاب فارنسک سائنس ایجنسی (PFSA) / کیمیکل ایگزامینر",
    responsibleRoman: "PFSA / Forensic Lab Scientists",
    requiredDocuments: [
      { nameEn: "Road Certificate (RC)", nameUr: "روڈ سرٹیفکیٹ (RC)", nameRoman: "Road Certificate (RC)" },
      { nameEn: "PFSA Test Requisition Form", nameUr: "فارنسک ریفرنس فارم باہم مہر نمونہ", nameRoman: "PFSA Requisition Form" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Dispatching Parcel via Constable", titleUr: "سرکاری کانسٹیبل کے ذریعے پارسل کی روانگی", titleRoman: "Parcel dispatch via Constable", descEn: "Sealed parcel carried from Malkhana to PFSA with Road Certificate.", descUr: "روڈ سرٹیفکیٹ کے ساتھ مہر شدہ پارسل لیبارٹری بھجوایا جاتا ہے۔", descRoman: "Road Certificate ke sath parcel lab jata hai." },
      { stepNo: 2, titleEn: "Scientific Laboratory Testing", titleUr: "سائنسی لیبارٹری تجزیہ", titleRoman: "Scientific Testing", descEn: "PFSA scientists test DNA, match casing bullets with seized pistol, extract deleted phone data.", descUr: "سائنسدان ڈی این اے، بلسٹک میچنگ اور موبائل ڈیٹا ریکور کرتے ہیں۔", descRoman: "Scientists DNA aur ballistics test karte hain." },
      { stepNo: 3, titleEn: "Issuance of Forensic Expert Report", titleUr: "فارنسک ایکسپرٹ رپورٹ کا اجراء", titleRoman: "Forensic Report issuance", descEn: "Signed Expert Report issued and submitted to court under Sec 510 CrPC.", descUr: "دستخط شدہ سائنسی رپورٹ حاصل کر کے چالان کا حصہ بنائی جاتی ہے۔", descRoman: "Forensic report court file mein shamil hoti hai." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Official scientific forensic report annexed proving guilt or innocence.", outcomeUr: "سرکاری فارنسک رپورٹ جو سائنسی بنیادوں پر کیس کا فیصلہ کرتی ہے۔", outcomeRoman: "Scientific Forensic report annexed." }
    ],
    commonMistakes: [
      { mistakeEn: "Delay in dispatching blood or biological samples to lab resulting in decomposition.", mistakeUr: "خون یا جسمانی نمونے لیبارٹری بھجوانے میں تاخیر جس سے نمونے خراب ہو جائیں۔", mistakeRoman: "Samples bhejne mein delay karna.", solutionEn: "Biological swabs must reach lab immediately under cold chain storage.", solutionUr: "حیاتیاتی نمونے فوراً کولڈ چین کے تحت منتقل کریں۔", solutionRoman: "Samples fawran cold chain ke tehat bhejein." }
    ],
    importantNotes: [
      { noteEn: "Under Section 510 CrPC, report of Chemical Examiner or Forensic Expert is admissible as evidence without calling expert in person.", noteUr: "دفعہ 510 کے تحت کیمیکل یا فارنسک ماہر کی رپورٹ بغیر ماہر کو عدالت بلائے قابلِ قبول ثبوت ہے۔", noteRoman: "Sec 510 ke tehat report direct admissible hai." }
    ],
    relatedSections: [
      { title: "Sec 510 CrPC", section: "510 CrPC", descriptionEn: "Report of Chemical Examiner / Forensic Expert", descriptionUr: "کیمیکل ایگزامینر و فارنسک ایکسپرٹ کی رپورٹ" }
    ],
    relatedGuides: [
      { id: "forensic-evidence-guide", titleEn: "Forensic Guide", titleUr: "فارنسک ایویڈنس گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "Is DNA report considered primary evidence in Pakistani courts?", questionUr: "کیا ڈی این اے رپورٹ پاکستان کی عدالتوں میں بنیادی ثبوت ہے؟", questionRoman: "Kya DNA report primary evidence hai?", answerEn: "Yes, under Supreme Court precedents, DNA and forensic evidence carries strong conclusive corroborative value.", answerUr: "جی ہاں، سپریم کورٹ کے فیصلوں کے مطابق ڈی این اے انتہائی مستند ثبوت ہے۔", answerRoman: "Ji han, DNA report conclusively admissible hai." }
    ],
    trustMetadata: {
      officialSource: "PFSA Act 2007 & CrPC 1898 Section 510",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-13-challan",
    stepNumber: 13,
    titleEn: "Challan / Police Report (Section 173 CrPC)",
    titleUr: "چالان / پولیس رپورٹ (دفعہ 173)",
    titleRoman: "Challan / Police Report",
    sectionRef: "Section 173 CrPC",
    category: "Police Investigation Phase",
    categoryUr: "پولیس تفتیشی مرحلہ",
    categoryRoman: "Police Taftishi Marhala",
    purposeEn: "Final submission of completed investigation findings, charge sheet, and evidence list by police to trial court.",
    purposeUr: "تفتیش کی مکمل رپورٹ، ثبوتوں کی فہرست اور چالان کا باضابطہ عدالت میں پیش کرنا۔",
    purposeRoman: "Completed investigation report aur Challan Form court mein submit karna.",
    responsibleEn: "SHO / IO / District Public Prosecutor (DPP)",
    responsibleUr: "ایس ایچ او / تفتیشی افسر / ڈسٹرکٹ پبلک پراسیکیوٹر",
    responsibleRoman: "SHO / IO / Public Prosecutor",
    requiredDocuments: [
      { nameEn: "Form No. 25.56 (Challan Form)", nameUr: "چالان فارم نمبر 25.56", nameRoman: "Challan Form 25.56" },
      { nameEn: "Complete Case File (FIR, 161 statements, MLC, Forensic, Recovery memos)", nameUr: "مکمل کیس فائل و فہرستِ گواہان", nameRoman: "Complete Case File & Witness Roster" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Completion of Investigation (14 days)", titleUr: "14 دنوں میں تفتیش کی تکمیل", titleRoman: "14 days investigation completion", descEn: "Police completes investigation within 14 days or files Interim Challan.", descUr: "پولیس 14 دن کے اندر تفتیش مکمل کر کے چالان یا عبوری چالان تیار کرتی ہے۔", descRoman: "14 days mein Challan ready karna." },
      { stepNo: 2, titleEn: "Prosecution Scrutiny", titleUr: "پراسیکیوشن کی قانونی چھان بین", titleRoman: "Prosecution Scrutiny", descEn: "District Public Prosecutor scrutinizes file for legal defects and missing links.", descUr: "پراسیکیوٹر چالان کی قانونی خامیاں چیک کرتا ہے۔", descRoman: "Prosecutor legal check karta hai." },
      { stepNo: 3, titleEn: "Formal Submission to Court", titleUr: "عدالت میں باضابطہ پیشی", titleRoman: "Formal Submission to Court", descEn: "Challan formally submitted before Judicial Magistrate / Trial Court.", descUr: "چالان عدالت کے روبرو پیش کیا جاتا ہے۔", descRoman: "Challan court mein pesh karna." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Case placed in trial queue; accused column specifies whether arrested, on bail, or absconding.", outcomeUr: "کیس کا عدالتی ٹرائل کے لیے مقرر ہونا۔", outcomeRoman: "Case court trial ke liye set." }
    ],
    commonMistakes: [
      { mistakeEn: "Unreasonable delay beyond statutory 14 days without Magistrate extension.", mistakeUr: "14 دن کی قانونی مدت کے بعد بغیر اجازت چالان میں تاخیر۔", mistakeRoman: "14 days ke baad delay karna.", solutionEn: "Interim Challan must be submitted under Sec 173(1) if investigation is pending.", solutionUr: "تفتیش جاری ہونے پر بھی عبوری چالان پیش کرنا لازمی ہے۔", solutionRoman: "Interim Challan submit karna zaroori hai." }
    ],
    importantNotes: [
      { noteEn: "Public Prosecutor has legal statutory power to return defective challans to IO for correction under Prosecution Act.", noteUr: "پراسیکیوٹر کو ناقص چالان تفتیشی افسر کو تصحیح کے لیے واپس بھیجنے کا قانونی اختیار حاصل ہے۔", noteRoman: "Prosecutor defective challan wapas bhej sakta hai." }
    ],
    relatedSections: [
      { title: "Sec 173 CrPC", section: "173 CrPC", descriptionEn: "Report of police officer on completion of investigation", descriptionUr: "تفتیش مکمل ہونے پر پولیس چالان رپورٹ" }
    ],
    relatedGuides: [
      { id: "challan-submission-guide", titleEn: "Challan Guide", titleUr: "چالان کی گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "What is the difference between Interim and Final Challan?", questionUr: "عبوری چالان اور حتمی چالان میں کیا فرق ہے؟", questionRoman: "Interim aur Final Challan mein kya farq hai?", answerEn: "Interim Challan is filed within 14 days when forensic/reports are pending; Final Challan is complete in all respects.", answerUr: "عبوری چالان رپورٹس کے انتظار میں 14 دن میں دیا جاتا ہے، حتمی چالان تمام رپورٹس کے ساتھ مکمل ہوتا ہے۔", answerRoman: "Interim pending reports par, Final complete hone par." }
    ],
    trustMetadata: {
      officialSource: "CrPC 1898 (Section 173) & Criminal Prosecution Act",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-14-cognizance",
    stepNumber: 14,
    titleEn: "Court Cognizance",
    titleUr: "عدالتی نوٹس / ادراکِ جرم (دفعہ 190)",
    titleRoman: "Court Cognizance",
    sectionRef: "Section 190, 193 & 204 CrPC",
    category: "Judicial Trial Phase",
    categoryUr: "عدالتی ٹرائل کا مرحلہ",
    categoryRoman: "Judicial Trial Marhala",
    purposeEn: "Judicial mind applied to police report or private complaint to initiate formal court proceedings and issue process.",
    purposeUr: "جج کے ذریعے پولیس رپورٹ یا شکایت کا قضائی جائزہ لے کر قانونی کارروائی کا باضابطہ آغاز اور سمن جاری کرنا۔",
    purposeRoman: "Judge dwara case par legal mind apply karke judicial process shuru karna.",
    responsibleEn: "Judicial Magistrate / Sessions Judge / Special Court Judge",
    responsibleUr: "جوڈیشل مجسٹریٹ / سیشن جج",
    responsibleRoman: "Judicial Magistrate / Sessions Judge",
    requiredDocuments: [
      { nameEn: "Complete Challan File", nameUr: "مکمل چالان فائل", nameRoman: "Complete Challan File" },
      { nameEn: "Summons / Warrants Notices", nameUr: "سمن / وارنٹ طلبیِ ملزم", nameRoman: "Summons / Warrants" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Examination of Challan File", titleUr: "چالان کا عدالتی جائزہ", titleRoman: "Challan judicial examination", descEn: "Judge scrutinizes facts to see if prima facie case is made out.", descUr: "جج حقائق کا جائزہ لیتا ہے کہ کیا بادی النظر میں کیس بنتا ہے۔", descRoman: "Judge facts check karta hai." },
      { stepNo: 2, titleEn: "Committal to Sessions Court (if applicable)", titleUr: "سیشن کورٹ کو منتقلی (اگر ضروری ہو)", titleRoman: "Committal to Sessions", descEn: "If offense is murder/sessions-triable, Magistrate sends file to Sessions Court under Sec 190(3).", descUr: "سیشن کیسز (مثلاً 302) میں فائل سیشن جج کو بھیجی جاتی ہے۔", descRoman: "Sessions case ho toh file Sessions Judge ko bhejte hain." },
      { stepNo: 3, titleEn: "Issuance of Process (Sec 204 CrPC)", titleUr: "ملزم کی طلبی کا حکم (دفعہ 204)", titleRoman: "Issuance of Process", descEn: "Court issues Summons or Bailable/Non-Bailable Warrants to secure accused presence.", descUr: "عدالت ملزم کی حاضری کے لیے سمن یا وارنٹ جاری کرتی ہے۔", descRoman: "Court Summons ya Warrant issue karti hai." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Cognizance taken and Process issued to secure accused attendance for trial.", outcomeUr: "عدالتی ادراک کا قیام اور ملزم کی طلبی کا اجراء۔", outcomeRoman: "Cognizance taken & Summons issued." }
    ],
    commonMistakes: [
      { mistakeEn: "Taking cognizance without required statutory government sanction in barred offenses.", mistakeUr: "مخصوص جرائم میں حکومت کی منظوری کے بغیر عدالتی ادراک لینا۔", mistakeRoman: "Baghair govt sanction cognizance lena.", solutionEn: "Statutory sanctions under Sec 195-199 CrPC must be attached.", solutionUr: "دفعہ 195-199 کی ضروری منظوری ساتھ ہونی چاہیے۔", solutionRoman: "Govt sanction zaroori hai." }
    ],
    importantNotes: [
      { noteEn: "Taking Cognizance marks the exact transition where police investigation ends and judicial court trial begins.", noteUr: "عدالتی ادراک وہ نقطہ ہے جہاں پولیس تفتیش ختم اور عدالتی ٹرائل شروع ہوتا ہے۔", noteRoman: "Cognizance se investigation end aur trial start hota hai." }
    ],
    relatedSections: [
      { title: "Sec 190 CrPC", section: "190 CrPC", descriptionEn: "Cognizance of offenses by Magistrates", descriptionUr: "مجسٹریٹ کا ادراکِ جرم کا اختیار" },
      { title: "Sec 204 CrPC", section: "204 CrPC", descriptionEn: "Issue of process (Summons/Warrant)", descriptionUr: "طلبی کے احکامات (سمن و وارنٹ)" }
    ],
    relatedGuides: [
      { id: "court-procedure-guide", titleEn: "Court Procedure Guide", titleUr: "عدالتی گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "What does taking cognizance mean?", questionUr: "عدالتی ادراک (Cognizance) کا کیا مطلب ہے؟", questionRoman: "Cognizance ka kya matlab hai?", answerEn: "It means a judge has judicially applied their mind to the facts to proceed against accused.", answerUr: "اس کا مطلب ہے کہ جج نے قانونی کارروائی شروع کرنے کے لیے کیس کے حقائق کا عدالتی جائزہ لے لیا ہے۔", answerRoman: "Judge dwara case ko judicial trial ke liye accept karna." }
    ],
    trustMetadata: {
      officialSource: "CrPC 1898 (Sections 190 & 204)",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-15-charge-framing",
    stepNumber: 15,
    titleEn: "Charge Framing",
    titleUr: "فردِ جرم عائد کرنا (Charge Framing)",
    titleRoman: "Fard-e-Jurm Aaid Karna",
    sectionRef: "Sec 242 (Magistrate) & 265-D (Sessions) CrPC",
    category: "Judicial Trial Phase",
    categoryUr: "عدالتی ٹرائل کا مرحلہ",
    categoryRoman: "Judicial Trial Marhala",
    purposeEn: "Formally reading out exact statutory charges and penal sections to accused in open court.",
    purposeUr: "کھلی عدالت میں ملزم کو اس پر عائد کردہ قانونی الزامات اور دفعات باضابطہ پڑھ کر سنانا۔",
    purposeRoman: "Accused ko court mein Fard-e-Jurm parh kar sunana.",
    responsibleEn: "Trial Judge (Judicial Magistrate / Sessions Judge)",
    responsibleUr: "ٹرائل جج (مجسٹریٹ / سیشن جج)",
    responsibleRoman: "Trial Judge",
    requiredDocuments: [
      { nameEn: "Supply of Copies Certificate (Sec 265-C / 241-A)", nameUr: "نقول چالان کی فراہمی کا سرٹیفکیٹ", nameRoman: "Copies Supply Certificate" },
      { nameEn: "Charge Sheet (Fard-e-Jurm Document)", nameUr: "فردِ جرم کی تحریر", nameRoman: "Charge Sheet document" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Supply of Free Copies (7 days prior)", titleUr: "7 دن قبل مفت نقول کی فراہمی", titleRoman: "7 days prior copies supply", descEn: "Accused supplied free copies of FIR, 161 statements, MLC at least 7 days before charge framing.", descUr: "فردِ جرم سے 7 دن پہلے ملزم کو چالان کی نقول مفت دی جاتی ہیں۔", descRoman: "7 days pehle copies supply ki jaati hain." },
      { stepNo: 2, titleEn: "Reading Charge in Open Court", titleUr: "کھلی عدالت میں فردِ جرم کی قرات", titleRoman: "Reading Charge in open court", descEn: "Judge reads exact charge in language understood by accused (Urdu/Regional).", descUr: "جج ملزم کو اس کی زبان میں الزامات پڑھ کر سناتا ہے۔", descRoman: "Judge charge parh kar sunata hai." },
      { stepNo: 3, titleEn: "Plea Recording (Guilty or Claim Trial)", titleUr: "بیانِ صحت / صحتِ جرم کا سوال", titleRoman: "Plea recording", descEn: "Judge asks: 'Do you plead guilty or claim trial?' Accused pleads Not Guilty.", descUr: "جج پوچھتا ہے: 'کیا آپ صحت جرم کا اعتراف کرتے ہیں؟' ملزم انکار کر کے ٹرائل کا تقاضا کرتا ہے۔", descRoman: "Accused Not Guilty plead karta hai." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Charge Framed; Trial ordered to proceed with Prosecution Evidence.", outcomeUr: "فردِ جرم عائد اور استغاثہ کو شہادت پیش کرنے کا حکم۔", outcomeRoman: "Charge framed; Prosecution evidence ordered." }
    ],
    commonMistakes: [
      { mistakeEn: "Framing charge without giving mandatory 7-day period for copies inspection.", mistakeUr: "7 دن کی قانونی مدت کے بغیر جلد بازی میں فردِ جرم عائد کرنا۔", mistakeRoman: "7 days period ke baghair charge frame karna.", solutionEn: "Mandatory supply of copies under Sec 265-C is a prerequisite.", solutionUr: "دفعہ 265-C کے تحت نقول کی فراہمی لازمی ہے۔", solutionRoman: "Sec 265-C compliance zaroori hai." }
    ],
    importantNotes: [
      { noteEn: "Under Sec 265-K / 249-A CrPC, accused can apply for acquittal at any stage if charge is groundless.", noteUr: "دفعہ 265-K کے تحت اگر الزام بے بنیاد ہو تو ملزم کسی بھی مرحلے پر بریت کی درخواست دے سکتا ہے۔", noteRoman: "Sec 265-K ke tehat acquittal application di ja sakti hai." }
    ],
    relatedSections: [
      { title: "Sec 242 CrPC", section: "242 CrPC", descriptionEn: "Charge to be framed by Magistrate", descriptionUr: "مجسٹریٹ کے ذریعے فردِ جرم" },
      { title: "Sec 265-D CrPC", section: "265-D CrPC", descriptionEn: "Framing of charge in Sessions Court", descriptionUr: "سیشن کورٹ میں فردِ جرم" }
    ],
    relatedGuides: [
      { id: "court-procedure-guide", titleEn: "Court Procedure Guide", titleUr: "عدالتی گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "What if the accused pleads guilty during charge framing?", questionUr: "اگر ملزم فردِ جرم کے وقت جرم تسلیم کر لے تو کیا ہوتا ہے؟", questionRoman: "Agar accused guilty plead kare?", answerEn: "Judge may convict accused on confession under Sec 243 / 265-E, or decide to proceed with trial.", answerUr: "جج اعتراف پر سزا سنا سکتا ہے یا حتمی ٹرائل کا حکم دے سکتا ہے۔", answerRoman: "Judge conviction de sakta hai ya trial karwa sakta hai." }
    ],
    trustMetadata: {
      officialSource: "CrPC 1898 (Sections 242, 265-C, 265-D)",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-16-prosecution-evidence",
    stepNumber: 16,
    titleEn: "Prosecution Evidence",
    titleUr: "استغاثہ کی شہادت (گواہان کا بیان و جرح)",
    titleRoman: "Istighasa Ki Shahadat",
    sectionRef: "Sec 244 / 265-F CrPC & Qanun-e-Shahadat 1984",
    category: "Judicial Trial Phase",
    categoryUr: "عدالتی ٹرائل کا مرحلہ",
    categoryRoman: "Judicial Trial Marhala",
    purposeEn: "Prosecution producing witnesses (PWs) and exhibits in court to prove charge beyond reasonable doubt.",
    purposeUr: "پراسیکیوشن کا عدالت میں گواہان (PWs) اور ثبوت پیش کر کے الزام کو شک سے بالاتر ثابت کرنا۔",
    purposeRoman: "Prosecution gawahon ko court mein pesh karke Jarah (cross-examination) karwana.",
    responsibleEn: "Public Prosecutor, Defense Counsel, Trial Judge",
    responsibleUr: "پبلک پراسیکیوٹر / وکیلِ صفائی / جج",
    responsibleRoman: "Public Prosecutor, Defense Lawyer, Judge",
    requiredDocuments: [
      { nameEn: "Summons for Witness Attendance", nameUr: "سمن برائے طلب گواہان", nameRoman: "Witness Summons" },
      { nameEn: "Exhibits (Ex. P1, Ex. P2 marks on weapons, documents)", nameUr: "نمائش شدہ ثبوت (ایگزبٹ P1، P2)", nameRoman: "Exhibits Markings" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Examination-in-Chief (Bayan)", titleUr: "جرح سے پہلے گواہ کا بیان (معائنہِ اول)", titleRoman: "Examination-in-Chief", descEn: "Prosecutor examines prosecution witness (PW) under oath.", descUr: "پراسیکیوٹر گواہ کا حلفیہ بیان عدالت میں قلمبند کرواتا ہے۔", descRoman: "Prosecutor gawah ka bayan karwata hai." },
      { stepNo: 2, titleEn: "Cross-Examination (Jarah)", titleUr: "وکیلِ صفائی کی جرح (Cross-Examination)", titleRoman: "Cross-Examination (Jarah)", descEn: "Defense lawyer cross-examines PW to test truthfulness and expose contradictions.", descUr: "وکیلِ صفائی سچائی پرکھنے اور تضادات سامنے لانے کے لیے جرح کرتا ہے۔", descRoman: "Defense lawyer Jarah karta hai." },
      { stepNo: 3, titleEn: "Re-Examination & Marking Exhibits", titleUr: "دوبارہ معائنہ اور ایگزبٹ مارکنگ", titleRoman: "Re-Examination & Exhibits", descEn: "Prosecutor clarifies points; articles marked Ex. P1, Ex. P2.", descUr: "نکات کی وضاحت کی جاتی ہے اور ثبوتوں پر نمائش نمبر لگائے جاتے ہیں۔", descRoman: "Exhibits par Ex. P1 marks lagate hain." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Prosecution evidence closed after examining all material PWs.", outcomeUr: "تمام گواہوں کا بیان مکمل ہونے پر استغاثہ کی شہادت بند۔", outcomeRoman: "Prosecution evidence closed." }
    ],
    commonMistakes: [
      { mistakeEn: "Failure by defense lawyer to confront witness with previous 161 CrPC statement.", mistakeUr: "وکیلِ صفائی کا جرح کے دوران گواہ کے پولیس بیان (161) سے تضاد نہ دہرانا۔", mistakeRoman: "161 statement se confrontation na karna.", solutionEn: "Art 140 QSO requires confronting witness with previous written statements.", solutionUr: "آرٹیکل 140 کے تحت سابقہ بیان سے تضاد کا سامنا کروانا ضروری ہے۔", solutionRoman: "Art 140 QSO confrontation zaroori karta hai." }
    ],
    importantNotes: [
      { noteEn: "Prosecution carries the complete burden of proving guilt beyond shadow of reasonable doubt. Benefit of doubt always goes to accused.", noteUr: "الزام ثابت کرنے کا تمام تر بوجھ پراسیکیوشن پر ہے۔ شک کا فائد ہ ہمیشہ ملزم کو ملتا ہے۔", noteRoman: "Benefit of doubt hamesha accused ko milta hai." }
    ],
    relatedSections: [
      { title: "Sec 265-F CrPC", section: "265-F CrPC", descriptionEn: "Evidence for prosecution", descriptionUr: "استغاثہ کی شہادت کا طریقہ" },
      { title: "Art 133 QSO 1984", section: "Art 133 QSO", descriptionEn: "Order of examinations (Chief, Cross, Re-examination)", descriptionUr: "شہادتوں کی ترتیب" }
    ],
    relatedGuides: [
      { id: "cross-examination-guide", titleEn: "Cross-Examination Guide", titleUr: "جرح کی گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "What is Cross-Examination (Jarah)?", questionUr: "جرح (Cross-Examination) کیا ہوتی ہے؟", questionRoman: "Jarah kya hoti hai?", answerEn: "It is the questioning of opposing witness by defense advocate to test truth and credibility.", answerUr: "یہ وکیلِ صفائی کی طرف سے گواہ کی سچائی پرکھنے کا قانونی طریقہ ہے۔", answerRoman: "Defense advocate dwara witness test karna." }
    ],
    trustMetadata: {
      officialSource: "CrPC 1898 (Sec 265-F) & QSO 1984 Arts 132-140",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-17-defence-evidence",
    stepNumber: 17,
    titleEn: "Defence Evidence",
    titleUr: "بیانِ ملزم (دفعہ 342) اور صفائی کی شہادت",
    titleRoman: "Bayan-e-Mulzim Aur Safai Ki Shahadat",
    sectionRef: "Sec 342 & 340(2) CrPC",
    category: "Judicial Trial Phase",
    categoryUr: "عدالتی ٹرائل کا مرحلہ",
    categoryRoman: "Judicial Trial Marhala",
    purposeEn: "Examining accused without oath regarding incriminating evidence, and allowing defense witnesses (DWs).",
    purposeUr: "بغیر حلف کے ملزم سے الزمات پر سوالات (دفعہ 342) اور صفائی کے گواہان (DWs) پیش کرنے کا موقع۔",
    purposeRoman: "Accused ka Sec 342 statement aur Defence Witnesses (DWs) record karna.",
    responsibleEn: "Trial Judge & Defense Counsel",
    responsibleUr: "ٹرائل جج اور وکیلِ صفائی",
    responsibleRoman: "Trial Judge & Defense Lawyer",
    requiredDocuments: [
      { nameEn: "Sec 342 CrPC Questionnaire", nameUr: "سوالنامہ زیر دفعہ 342 ضابطہ فوجداری", nameRoman: "342 Questionnaire" },
      { nameEn: "List of Defence Witnesses (DWs)", nameUr: "فہرست گواہانِ صفائی", nameRoman: "Defense Witnesses List" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "342 Statement Examination", titleUr: "دفعہ 342 کے تحت بیان", titleRoman: "342 Statement", descEn: "Judge puts every incriminating piece of evidence to accused: 'It has come in evidence that X. What do you say?'", descUr: "جج ہر ثبوت ملزم کے سامنے رکھ کر جواب مانگتا ہے۔", descRoman: "Judge har evidence accused ke samne rakhta hai." },
      { stepNo: 2, titleEn: "Option for Sworn Statement (Sec 340(2))", titleUr: "حلفیہ بیان کا انتخاب (دفعہ 340(2))", titleRoman: "340(2) Sworn Statement option", descEn: "Accused asked if they wish to give statement on oath subject to cross-examination.", descUr: "ملزم سے پوچھا جاتا ہے کہ کیا وہ حلفیہ بیان دینا چاہتا ہے۔", descRoman: "Accused se 340(2) oath statement poocha jata hai." },
      { stepNo: 3, titleEn: "Production of Defence Witnesses (DWs)", titleUr: "گواہانِ صفائی (DWs) کی پیشی", titleRoman: "Defence Witnesses production", descEn: "Defense produces witnesses or documents to prove alibi/innocence.", descUr: "صفائی کے گواہ عدالت میں اپنا بیان ریکارڈ کرواتے ہیں۔", descRoman: "Defense witnesses bayan dete hain." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Defence evidence recorded and closed.", outcomeUr: "صفائی کی شہادت مکمل اور بند۔", outcomeRoman: "Defence evidence closed." }
    ],
    commonMistakes: [
      { mistakeEn: "Failing by judge to put a critical piece of evidence to accused in 342 statement.", mistakeUr: "جج کا دفعہ 342 کے سوالنامے میں اہم ثبوت ملزم کے سامنے نہ رکھنا۔", mistakeRoman: "Critical evidence 342 mein na rakhna.", solutionEn: "Un-put evidence cannot be used by court against accused for conviction.", solutionUr: "جو ثبوت ملزم کے سامنے نہ رکھا جائے وہ سزا کی بنیاد نہیں بن سکتا۔", solutionRoman: "Un-put evidence conviction ke liye use nahi ho sakta." }
    ],
    importantNotes: [
      { noteEn: "Accused cannot be punished for giving false answers during Section 342 CrPC statement.", noteUr: "دفعہ 342 کے بیان میں غلط جواب دینے پر ملزم کو سزا نہیں دی جا سکتی۔", noteRoman: "342 statement mein galat jawab par saza nahi hoti." }
    ],
    relatedSections: [
      { title: "Sec 342 CrPC", section: "342 CrPC", descriptionEn: "Power to examine the accused", descriptionUr: "ملزم سے سوالات کا قانونی اختیار" },
      { title: "Sec 340(2) CrPC", section: "340(2) CrPC", descriptionEn: "Accused person to be competent witness on oath", descriptionUr: "ملزم کا حلفیہ گواہ بننا" }
    ],
    relatedGuides: [
      { id: "court-procedure-guide", titleEn: "Court Procedure Guide", titleUr: "عدالتی گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "Is it mandatory for accused to give evidence on oath under Sec 340(2)?", questionUr: "کیا دفعہ 340(2) کے تحت ملزم کا حلفیہ بیان دینا لازمی ہے؟", questionRoman: "Kya 340(2) statement compulsory hai?", answerEn: "It is the choice of accused; if given, accused will face cross-examination by prosecutor.", answerUr: "یہ ملزم کی مرضی پر ہے، حلفیہ بیان دینے پر پراسیکیوٹر جرح کر سکتا ہے۔", answerRoman: "Yeh accused ki choice hai." }
    ],
    trustMetadata: {
      officialSource: "CrPC 1898 (Sections 340(2) & 342)",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-18-final-arguments",
    stepNumber: 18,
    titleEn: "Final Arguments",
    titleUr: "حتمی دلائل (بحثِ آخری)",
    titleRoman: "Hatmi Dalail / Bahas Aakhri",
    sectionRef: "Sec 265-G / 245 CrPC",
    category: "Judicial Trial Phase",
    categoryUr: "عدالتی ٹرائل کا مرحلہ",
    categoryRoman: "Judicial Trial Marhala",
    purposeEn: "Both prosecution and defense advocates summing up evidence, law, and precedent citations before judge.",
    purposeUr: "طرفین کے وکلاء کا کیس کے تمام ثبوتوں، قانونی نکات اور اعلیٰ عدالتی فیصلوں کی روشنی میں حتمی دلائل دینا۔",
    purposeRoman: "Prosecution aur Defense lawyers dwara court mein final arguments pesh karna.",
    responsibleEn: "Public Prosecutor / Complainant Advocate & Defense Counsel",
    responsibleUr: "پراسیکیوٹر / وکیلِ مدعی اور وکیلِ صفائی",
    responsibleRoman: "Prosecution & Defense Lawyers",
    requiredDocuments: [
      { nameEn: "Written Arguments & Case Brief", nameUr: "تحریری دلائل و خلاصہ مقدمہ", nameRoman: "Written Arguments" },
      { nameEn: "Legal Citations (PLD, SCMR, YLR, PCrLJ)", nameUr: "عدالتی نظائر (PLD, SCMR)", nameRoman: "Law Report Citations" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Prosecution Arguments", titleUr: "پراسیکیوشن کے دلائل", titleRoman: "Prosecution arguments", descEn: "Prosecutor details how evidence proves guilt beyond doubt.", descUr: "پراسیکیوٹر بتاتا ہے کہ کس طرح ثبوت جرم ثابت کرتے ہیں۔", descRoman: "Prosecutor evidence explain karta hai." },
      { stepNo: 2, titleEn: "Defense Reply & Contradictions", titleUr: "وکیلِ صفائی کا جواب اور تضادات", titleRoman: "Defense arguments & contradictions", descEn: "Defense advocate highlights FIR delays, witness contradictions, and doubts.", descUr: "وکیلِ صفائی تاخیر، تضادات اور شک کے فوائد پر دلائل دیتا ہے۔", descRoman: "Defense lawyer doubts aur delay highlight karta hai." },
      { stepNo: 3, titleEn: "Reserving Case for Judgment", titleUr: "فیصلہ محفوظ کرنا", titleRoman: "Reserving Judgment", descEn: "Judge closes arguments and reserves case for judgment pronouncement under Sec 366.", descUr: "جج دلائل مکمل ہونے پر فیصلہ محفوظ کرتا ہے۔", descRoman: "Case judgment ke liye reserve." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Case reserved for formal Judgment.", outcomeUr: "کیس کا فیصلہ محفوظ۔", outcomeRoman: "Case reserved for judgment." }
    ],
    commonMistakes: [
      { mistakeEn: "Relying on overruled legal case citations.", mistakeUr: "منسوخ شدہ عدالتی نظائر پیش کرنا۔", mistakeRoman: "Overruled law citations pesh karna.", solutionEn: "Always verify latest Supreme Court / High Court precedent ratios.", solutionUr: "سپریم کورٹ کی جدید ترین رولنگز چیک کریں۔", solutionRoman: "Latest law ratios check karein." }
    ],
    importantNotes: [
      { noteEn: "Defense lawyer always has the final right of audience before judgment is reserved.", noteUr: "فیصلہ محفوظ ہونے سے قبل آخری دلائل کا حق ہمیشہ وکیلِ صفائی کے پاس ہوتا ہے۔", noteRoman: "Final right of audience defense lawyer ka hota hai." }
    ],
    relatedSections: [
      { title: "Sec 265-G CrPC", section: "265-G CrPC", descriptionEn: "Arguments by prosecution and defense", descriptionUr: "حتمی دلائل کا طریقہ کار" }
    ],
    relatedGuides: [
      { id: "court-procedure-guide", titleEn: "Court Procedure Guide", titleUr: "عدالتی گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "Can written arguments be submitted in court?", questionUr: "کیا عدالت میں تحریری دلائل جمع کروائے جا سکتے ہیں؟", questionRoman: "Kya written arguments submit ho sakte hain?", answerEn: "Yes, advocates routinely submit written briefs alongside oral arguments.", answerUr: "جی ہاں، زبانی دلائل کے ساتھ تحریری نوٹس بھی جمع کروائے جاتے ہیں۔", answerRoman: "Ji han, written arguments di ja sakti hain." }
    ],
    trustMetadata: {
      officialSource: "CrPC 1898 (Section 265-G) & High Court Rules",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-19-judgment",
    stepNumber: 19,
    titleEn: "Judgment",
    titleUr: "حتمی فیصلہ (بریت یا سزا)",
    titleRoman: "Hatmi Faisla (Barri Ya Saza)",
    sectionRef: "Sec 366, 367, 368 CrPC",
    category: "Judicial Trial Phase",
    categoryUr: "عدالتی ٹرائل کا مرحلہ",
    categoryRoman: "Judicial Trial Marhala",
    purposeEn: "Official judicial pronouncement determining guilt or innocence of accused based on law and evidence.",
    purposeUr: "قانون اور شواہد کی بنیاد پر ملزم کی بریت یا سزا کا باضابطہ عدالتی فیصلہ۔",
    purposeRoman: "Accused ki acquittal (Bari) ya conviction (Saza) ka official judgment.",
    responsibleEn: "Trial Judge (Magistrate / Sessions Judge)",
    responsibleUr: "ٹرائل جج (مجسٹریٹ / سیشن جج)",
    responsibleRoman: "Trial Judge",
    requiredDocuments: [
      { nameEn: "Signed Judgment Document", nameUr: "دستخط شدہ حتمی فیصلہ", nameRoman: "Signed Judgment" },
      { nameEn: "Warrant of Commitment / Acquittal Release Order", nameUr: "وارنٹِ سزایابی / روبکارِ بریت", nameRoman: "Commitment Warrant / Acquittal Order" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Pronouncement in Open Court", titleUr: "کھلی عدالت میں فیصلے کا سنانا", titleRoman: "Pronouncement in open court", descEn: "Judge announces judgment in open court in presence of accused.", descUr: "جج ملزم کی موجودگی میں کھلی عدالت میں فیصلہ سناتا ہے۔", descRoman: "Open court mein faisla sunana." },
      { stepNo: 2, titleEn: "Acquittal Order or Conviction Sentence", titleUr: "بریت کا حکم یا سزا کا سائز", titleRoman: "Acquittal or Conviction order", descEn: "If acquitted, release order issued; if convicted, sentence pronounced.", descUr: "بری ہونے پر فوری رہائی، سزا کی صورت میں قید و جرمانہ سنایا جاتا ہے۔", descRoman: "Bari hone par release, saza par conviction." },
      { stepNo: 3, titleEn: "Supply of Free Certified Copy (Sec 371)", titleUr: "مفت تصدیق شدہ نقل کی فراہمی", titleRoman: "Free copy supply", descEn: "Free certified copy of judgment delivered to convict immediately for appeal.", descUr: "اپیل کے لیے فیصلے کی مفت کاپی مجرم کو فوری دی جاتی ہے۔", descRoman: "Free copy convict ko fawran di jaati hai." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Acquittal (Barri) - Accused released immediately.", outcomeUr: "بریت - ملزم کی فوری رہائی۔", outcomeRoman: "Acquittal (Bari) - Fawri rehai." },
      { outcomeEn: "Conviction (Saza) - Sentenced to imprisonment, fine, or capital punishment.", outcomeUr: "سزایابی - قید، جرمانہ یا سزائے موت۔", outcomeRoman: "Conviction - Imprisonment ya fine." }
    ],
    commonMistakes: [
      { mistakeEn: "Announcing judgment in absence of accused.", mistakeUr: "ملزم کی غیر موجودگی میں فیصلہ سنانا۔", mistakeRoman: "Accused ki absence mein faisla sunana.", solutionEn: "Sec 366 CrPC requires presence of accused when judgment is pronounced.", solutionUr: "دفعہ 366 کے تحت فیصلے کے وقت ملزم کی موجودگی لازمی ہے۔", solutionRoman: "Sec 366 accused ki presence zaroori karta hai." }
    ],
    importantNotes: [
      { noteEn: "Death sentence passed by Sessions Court requires mandatory confirmation by High Court under Section 374 CrPC.", noteUr: "سیشن کورٹ کی طرف سے دی گئی سزائے موت کی توثیق ہائی کورٹ سے ہونا لازمی ہے (دفعہ 374)۔", noteRoman: "Death sentence ki High Court se confirmation zaroori hai." }
    ],
    relatedSections: [
      { title: "Sec 366 CrPC", section: "366 CrPC", descriptionEn: "Mode of delivering judgment", descriptionUr: "فیصلہ سنانے کا قانونی طریقہ" },
      { title: "Sec 371 CrPC", section: "371 CrPC", descriptionEn: "Copy of judgment to be given to accused", descriptionUr: "ملزم کو فیصلے کی نقل کی فراہمی" }
    ],
    relatedGuides: [
      { id: "court-procedure-guide", titleEn: "Court Procedure Guide", titleUr: "عدالتی گائیڈ" },
      { id: "appeal-revision-guide", titleEn: "Appeal & Revision Guide", titleUr: "اپیل و نگرانی گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "When is the free copy of judgment provided to convict?", questionUr: "مجرم کو فیصلے کی مفت کاپی کب ملتی ہے؟", questionRoman: "Judgment ki free copy kab milti hai?", answerEn: "Under Section 371 CrPC, it must be provided immediately upon pronouncement of sentence.", answerUr: "دفعہ 371 کے تحت فیصلہ سنائے جانے کے فوراً بعد بلا معاوضہ فراہم کی جاتی ہے۔", answerRoman: "Sec 371 ke tehat fawran milti hai." }
    ],
    trustMetadata: {
      officialSource: "CrPC 1898 (Sections 366, 368, 371, 374)",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-20-appeal",
    stepNumber: 20,
    titleEn: "Appeal",
    titleUr: "اپیل (سیشن کورٹ یا ہائی کورٹ میں)",
    titleRoman: "Appeal (Session ya High Court)",
    sectionRef: "Sec 408, 410, 417 CrPC & Limitation Act",
    category: "Post-Trial & Remedies",
    categoryUr: "ٹرائل کے بعد کا مرحلہ و اپیلیں",
    categoryRoman: "Post-Trial Marhala",
    purposeEn: "Statutory right to challenge trial court's conviction or acquittal before higher appellate court.",
    purposeUr: "ٹرائل کورٹ کے سزا یا بریت کے فیصلے کے خلاف برتر عدالت میں قانونی اپیل دائر کرنا۔",
    purposeRoman: "Trial court faisle ke khilaf higher court mein Appeal dakhil karna.",
    responsibleEn: "Appellate Court (Sessions Court / High Court / Supreme Court)",
    responsibleUr: "اپیلٹ کورٹ (سیشن / ہائی کورٹ / سپریم کورٹ)",
    responsibleRoman: "Sessions Court / High Court / Supreme Court",
    requiredDocuments: [
      { nameEn: "Memo of Appeal", nameUr: "میمورنڈم آف اپیل (عرضی اپیل)", nameRoman: "Memo of Appeal" },
      { nameEn: "Certified Copy of Impugned Judgment", nameUr: "فیصلے کی تصدیق شدہ نقل", nameRoman: "Certified Copy of Judgment" },
      { nameEn: "Application for Suspension of Sentence (Sec 426 CrPC)", nameUr: "درخواست برائے معطلی سزائے قید (دفعہ 426)", nameRoman: "Sec 426 Suspension Application" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Filing Appeal within Limitation", titleUr: "قانونی معیاد میں اپیل کا دائر ہونا", titleRoman: "Filing within Limitation period", descEn: "Filed within prescribed days (30 days to High Court, 60 days to Supreme Court).", descUr: "مقررہ دنوں کے اندر اپیل دائر کی جاتی ہے۔", descRoman: "Limitation period mein appeal submit karna." },
      { stepNo: 2, titleEn: "Admission & Calling Lower Court Record", titleUr: "اپیل کی منظوری اور ریکارڈ کی طلبی", titleRoman: "Admission & LCR call", descEn: "Appellate court admits appeal and calls Lower Court Record (LCR).", descUr: "عدالت اپیل منظور کر کے نچلی عدالت کا ریکارڈ طلب کرتی ہے۔", descRoman: "Court appeal admit karke record mangwati hai." },
      { stepNo: 3, titleEn: "Suspension of Sentence (Sec 426)", titleUr: "سزا کی معطلی پر سماعت", titleRoman: "Sentence Suspension hearing", descEn: "Bail pending appeal considered under Sec 426 CrPC.", descUr: "دفعہ 426 کے تحت اپیل کے دوران ضمانت پر سماعت ہوتی ہے۔", descRoman: "Sec 426 suspension hearing hoti hai." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Appeal Allowed - Conviction set aside & Accused acquitted.", outcomeUr: "اپیل منظور - سزا کالعدم اور ملزم بری۔", outcomeRoman: "Appeal Allowed - Acquittal." },
      { outcomeEn: "Appeal Dismissed - Sentence upheld.", outcomeUr: "اپیل خارج - سزا برقرار۔", outcomeRoman: "Appeal Dismissed - Sentence upheld." }
    ],
    commonMistakes: [
      { mistakeEn: "Filing appeal after expiration of limitation period without condonation application.", mistakeUr: "میعادی پابندی کی مدت ختم ہونے کے بعد تاخیر کی معافی کے بغیر اپیل دائر کرنا۔", mistakeRoman: "Limitation period expire hone ke baad appeal dakhil karna.", solutionEn: "Attach Sec 5 Limitation Act application if delayed.", solutionUr: "تاخیر کی صورت میں دفعہ 5 ایکٹ میعاد کی درخواست ساتھ لگائیں۔", solutionRoman: "Sec 5 Limitation application lagayein." }
    ],
    importantNotes: [
      { noteEn: "Filing an Appeal automatically gives the appellate court full power to re-appreciate the entire evidence afresh.", noteUr: "اپیل دائر ہونے سے برتر عدالت کو تمام ثبوتوں کا ازسرِنو جائز ہ لینے کا قانونی اختیار مل جاتا ہے۔", noteRoman: "Appellate court evidence ko re-appreciate karti hai." }
    ],
    relatedSections: [
      { title: "Sec 410 CrPC", section: "410 CrPC", descriptionEn: "Appeal from sentence of Court of Session", descriptionUr: "سیشن کورٹ کی سزا کے خلاف ہائی کورٹ میں اپیل" },
      { title: "Sec 426 CrPC", section: "426 CrPC", descriptionEn: "Pending appeal, court may order release of appellant on bail", descriptionUr: "اپیل کے دوران سزا کی معطلی اور ضمانت" }
    ],
    relatedGuides: [
      { id: "appeal-revision-guide", titleEn: "Appeal Guide", titleUr: "اپیل و نگرانی گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "What is Section 426 CrPC suspension of sentence?", questionUr: "دفعہ 426 کے تحت سزا کی معطلی کیا ہوتی ہے؟", questionRoman: "Sec 426 suspension kya hai?", answerEn: "It is the power of appellate court to release convict on bail while appeal is being decided.", answerUr: "یہ اپیل کا فیصلہ ہونے تک مجرم کو ضمانت پر رہا کرنے کا عدالتی اختیار ہے۔", answerRoman: "Appeal ke dauran bail par release karne ka power." }
    ],
    trustMetadata: {
      officialSource: "CrPC 1898 (Sections 404-431) & Limitation Act 1908",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-21-revision",
    stepNumber: 21,
    titleEn: "Revision (where applicable)",
    titleUr: "نگرانی / ریویژن (دفعہ 435/439)",
    titleRoman: "Nigrani / Revision",
    sectionRef: "Section 435 & 439 CrPC",
    category: "Post-Trial & Remedies",
    categoryUr: "ٹرائل کے بعد کا مرحلہ و اپیلیں",
    categoryRoman: "Post-Trial Marhala",
    purposeEn: "Supervisory jurisdiction exercised by High Court or Sessions Court to correct illegalities in lower court orders.",
    purposeUr: "نچلی عدالت کے غیر قانونی یا غلط احکامات کی تصحیح کے لیے ہائی کورٹ یا سیشن کورٹ کا نگرانی کا اختیار۔",
    purposeRoman: "Lower court ke illegal order ke khilaf Revision Petition dakhil karna.",
    responsibleEn: "High Court / Sessions Court",
    responsibleUr: "ہائی کورٹ / سیشن کورٹ",
    responsibleRoman: "High Court / Sessions Court",
    requiredDocuments: [
      { nameEn: "Criminal Revision Petition", nameUr: "نگرانی درخواست (کریمنل ریویژن)", nameRoman: "Revision Petition" },
      { nameEn: "Certified Copies of Impugned Orders & Applications", nameUr: "تنازعہ احکامات کی تصدیق شدہ نقول", nameRoman: "Certified Copies of Impugned Orders" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Filing Revision Petition", titleUr: "نگرانی کی درخواست دائر کرنا", titleRoman: "Filing Revision Petition", descEn: "Aggrieved party files revision against non-appealable interlocutory or final order.", descUr: "متاثرہ فریق غیر قانونی حکم کے خلاف نگرانی دائر کرتا ہے۔", descRoman: "Illegal order ke khilaf revision dakhil karna." },
      { stepNo: 2, titleEn: "Calling Lower Court Record (Sec 435)", titleUr: "نچلی عدالت کے ریکارڈ کی طلبی", titleRoman: "Calling Lower Court Record", descEn: "Court calls record to examine correctness, legality, or propriety.", descUr: "عدالت قانونی صحت جانچنے کے لیے ریکارڈ منگواتی ہے۔", descRoman: "Court record mangwa kar legal check karti hai." },
      { stepNo: 3, titleEn: "Passing Order Setting Aside Illegal Step", titleUr: "غیر قانونی حکم کی منسوخی", titleRoman: "Setting aside illegal order", descEn: "Court sets aside or modifies lower court's illegal order.", descUr: "عدالت نچلی عدالت کے غلط حکم کو کالعدم یا تبدیل کرتی ہے۔", descRoman: "Illegal order cancel ya modify hota hai." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Illegal order set aside or modified.", outcomeUr: "غیر قانونی حکم منسوخ یا تبدیل۔", outcomeRoman: "Illegal order set aside." }
    ],
    commonMistakes: [
      { mistakeEn: "Filing revision petition where direct statutory appeal lay.", mistakeUr: "جہاں اپیل کا حق موجود ہو وہاں اپیل کی بجائے نگرانی دائر کرنا۔", mistakeRoman: "Appeal ke bajaye revision dakhil karna.", solutionEn: "Section 439(5) CrPC bars revision if an appeal was available.", solutionUr: "اگر اپیل کا راستہ ہو تو پہلے اپیل ہی کی جائے گی۔", solutionRoman: "Agar appeal lagti ho toh revision nahi ho sakti." }
    ],
    importantNotes: [
      { noteEn: "Revision court cannot convert an acquittal into conviction directly, but can order retrial.", noteUr: "نگرانی کی عدالت بریت کو خود سزا میں تبدیل نہیں کر سکتی بلکہ دوبارہ ٹرائل کا حکم دے سکتی ہے۔", noteRoman: "Revision court acquittal ko direct conviction nahi kar sakti." }
    ],
    relatedSections: [
      { title: "Sec 435 CrPC", section: "435 CrPC", descriptionEn: "Power to call for records of inferior courts", descriptionUr: "نچلی عدالت کا ریکارڈ طلب کرنے کا اختیار" },
      { title: "Sec 439 CrPC", section: "439 CrPC", descriptionEn: "High Court powers of revision", descriptionUr: "ہائی کورٹ کی نگرانی کے اختیارات" }
    ],
    relatedGuides: [
      { id: "appeal-revision-guide", titleEn: "Revision Guide", titleUr: "اپیل و نگرانی گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "What is the difference between Appeal and Revision?", questionUr: "اپیل اور نگرانی میں کیا بنیادی فرق ہے؟", questionRoman: "Appeal aur Revision mein farq kya hai?", answerEn: "Appeal is a statutory right to challenge a final verdict; Revision is supervisory discretion to correct illegal procedural orders.", answerUr: "اپیل حتمی فیصلے کے خلاف بنیادی حق ہے، جبکہ نگرانی کسی بھی مرحلے پر غیر قانونی حکم کی تصحیح ہے۔", answerRoman: "Appeal final verdict par, Revision procedural illegality par." }
    ],
    trustMetadata: {
      officialSource: "CrPC 1898 (Sections 435, 439, 439-A)",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  },
  {
    id: "stage-22-execution",
    stepNumber: 22,
    titleEn: "Execution of Judgment",
    titleUr: "فیصلے پر عملدرآمد (سزا اور جزا کی تعمیل)",
    titleRoman: "Faisle Par Amal-Daramad",
    sectionRef: "Sec 381, 382-B, 383-400 CrPC & Jail Rules",
    category: "Post-Trial & Remedies",
    categoryUr: "ٹرائل کے بعد کا مرحلہ و اپیلیں",
    categoryRoman: "Post-Trial Marhala",
    purposeEn: "Enforcing and executing the legal sentence, imprisonment, fine recovery, or release order passed by court.",
    purposeUr: "عدالت کے دیئے گئے سزائے قید، جرمانہ، یا رہائی کے حتمی حکم پر عملدرآمد کروانا۔",
    purposeRoman: "Court dwara di gayi saza ya rehai ke order par amal-daramad karna.",
    responsibleEn: "Jail Superintendent, District Collector, Police",
    responsibleUr: "سپرنٹنڈنٹ جیل / ڈسٹرکٹ کلیکٹر / پولیس",
    responsibleRoman: "Jail Superintendent & District Collector",
    requiredDocuments: [
      { nameEn: "Warrant of Commitment to Jail", nameUr: "وارنٹِ سزایابی و تحویلِ جیل", nameRoman: "Warrant of Commitment" },
      { nameEn: "Benefit of Sec 382-B Certificate", nameUr: "سرٹیفکیٹ فائدہ زیر دفعہ 382-B", nameRoman: "Sec 382-B Certificate" }
    ],
    stepByStepProcess: [
      { stepNo: 1, titleEn: "Issuance of Commitment Warrant", titleUr: "تحویلِ جیل کے وارنٹ کا اجراء", titleRoman: "Commitment warrant issuance", descEn: "Court issues execution warrant to Jail Superintendent with sentence details.", descUr: "عدالت جیل سپرنٹنڈنٹ کو سزا پر عملدرآمد کا وارنٹ جاری کرتی ہے۔", descRoman: "Court execution warrant bhejti hai." },
      { stepNo: 2, titleEn: "Deduction of Undertrial Period (Sec 382-B)", titleUr: "حراست کی مدت کی منہائی (دفعہ 382-B)", titleRoman: "Undertrial period deduction", descEn: "Period spent as undertrial prisoner deducted from total sentence under Sec 382-B.", descUr: "دفعہ 382-B کے تحت مقدمے کے دوران جیل میں گزارا گیا وقت کل سزا سے وضع کیا جاتا ہے۔", descRoman: "Undertrial time total saza se minus hota hai." },
      { stepNo: 3, titleEn: "Fine Recovery / Release on Expiry", titleUr: "جرمانے کی وصولی اور رہائی", titleRoman: "Fine recovery & Release", descEn: "Fine recovered or default imprisonment served; convict released on sentence completion.", descUr: "سزا پوری ہونے پر روبکار جاری کر کے رہائی عمل میں آتی ہے۔", descRoman: "Saza poori hone par release hota hai." }
    ],
    possibleOutcomes: [
      { outcomeEn: "Sentence fully served, fine recovered, and convict released.", outcomeUr: "سزا کی باضابطہ تعمیل اور قیدی کی رہائی۔", outcomeRoman: "Sentence fully executed & convict released." }
    ],
    commonMistakes: [
      { mistakeEn: "Failing to claim benefit of Section 382-B CrPC for undertrial detention period.", mistakeUr: "کیس کے دوران قید میں گزارے گئے وقت (382-B) کا فائدہ نہ مانگنا۔", mistakeRoman: "Sec 382-B benefit claim na karna.", solutionEn: "382-B benefit is a statutory right mandatory in sentence calculation.", solutionUr: "دفعہ 382-B کا فائدہ قانونی حق ہے جو سزا میں منہا ہوتا ہے۔", solutionRoman: "Sec 382-B saza se minus hota hai." }
    ],
    importantNotes: [
      { noteEn: "Jail Superintendent is legally required to calculate Prison Remissions according to Pakistan Prison Rules.", noteUr: "سپرنٹنڈنٹ جیل پرائزن رولز کے مطابق معافیاں (Remissions) منہا کرنے کا پابند ہے۔", noteRoman: "Jail rules ke tehat remissions minus hoti hain." }
    ],
    relatedSections: [
      { title: "Sec 382-B CrPC", section: "382-B CrPC", descriptionEn: "Period of detention to be considered in awarding sentence of imprisonment", descriptionUr: "حراست کی مدت کا سزا میں شامل ہونا" }
    ],
    relatedGuides: [
      { id: "court-procedure-guide", titleEn: "Court Procedure Guide", titleUr: "عدالتی گائیڈ" },
      { id: "jail-rules-guide", titleEn: "Jail Rules Guide", titleUr: "جیل قواعد گائیڈ" }
    ],
    relatedFaqs: [
      { questionEn: "What is Section 382-B CrPC benefit?", questionUr: "دفعہ 382-B کا فائدہ کیا ہے؟", questionRoman: "Sec 382-B ka faida kya hai?", answerEn: "The time spent in jail as an undertrial prisoner is deducted from the total sentence awarded.", answerUr: "ٹرائل کے دوران جیل میں گزارا گیا وقت ملزم کی کل سزا سے منہا کر دیا جاتا ہے۔", answerRoman: "Undertrial period total saza se minus hota hai." }
    ],
    trustMetadata: {
      officialSource: "CrPC 1898 (Sections 381, 382-B, 386) & Pakistan Prison Rules",
      lastVerifiedDate: "July 2026",
      lastUpdatedDate: "July 2026",
      versionNumber: "v3.2-PK",
      applicableScope: "Federal & All Provinces"
    }
  }
];
