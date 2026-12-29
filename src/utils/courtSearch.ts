/**
 * Search & AI Prompt utilities for Court Module
 */

// Spelling variations & legal synonym mapping
const synonymDictionary: Record<string, string[]> = {
  fir: ["f.i.r", "first information report", "154", "shikayat", "complaint", "police report", "thana"],
  challan: ["chalan", "173", "investigation report", "taftish report", "police sheet", "charge sheet"],
  taftish: ["tafteesh", "investigation", "inquiry", "161", "interrogation", "statement"],
  crpc: ["c.r.p.c", "criminal procedure code", "code of criminal procedure", " ضابطہ فوجداری"],
  ppc: ["p.p.c", "penal code", "pakistan penal code", "مجموعہ تعزیرات پاکستان"],
  cpc: ["c.p.c", "civil procedure code", "ضابطہ دیوانی"],
  magistrate: ["majistrate", "magistrat", "ilqa magistrate", "sec 190", "judicial magistrate"],
  zamanat: ["bail", "pre-arrest", "post-arrest", "496", "497", "498", "interim bail", "damana"],
  sessions: ["session", "sessions judge", "additional sessions judge", "asj", "sessional court"],
  highcourt: ["high court", "lhc", "shc", "phc", "bhc", "ihc", "writ petition", "art 199"],
  supremecourt: ["supreme court", "sc", "cjp", "art 184", "appeal to sc"],
  family: ["family court", "khula", "khal", "dower", "haq mehar", "custody", "guardian", "maintenance", "nifqa"],
  remand: ["physical remand", "judicial remand", "167", "police custody", "jail custody"],
  charge: ["fard-e-jurm", "fard e jurm", "charge framing", "221", "242", "265-d", "265d", "indictment", "charge kya hota hai", "fard e jurm kab hoti hai", "charge kab frame hota hai", "190 ke baad kya hota hai", "cognizance ke baad charge", "accused plea", "guilty plea", "not guilty", "charge aur fir mein farq", "charge aur cognizance mein farq", "pakistan crpc charge", "فرد جرم", "فردِ جرم", "الزام عائد کرنا"],
  evidence: ["shahadat", "witness", "gawah", "cross examination", "342", "qanoon-e-shahadat", "qso", "prosecution evidence", "prosecution witness", "pw kya hota hai", "examination in chief", "re examination", "gawah ki shahadat", "gawah par jera", "io ki shahadat", "medical officer evidence", "pfsa evidence", "161 statement aur court evidence", "164 statement aur evidence", "fir evidence hai?", "pakistan evidence law", "qanun e shahadat prosecution evidence", "پراسیکیوشن ایویڈنس", "گواہ پر جرح", "استغاثہ کی شہادت", "معائنہ اول", "sec 265-f", "265f", "article 132", "article 140"],
  accused_statement: ["statement of accused", "accused ka bayan", "342 crpc", "342 ka bayan", "accused statement pakistan", "defence evidence", "defence witness", "defence evidence kya hoti hai", "prosecution evidence ke baad kya hota hai", "accused ka bayan kab hota hai", "alibi pakistan law", "pakistan crpc accused statement", "340(2)", "340(2) crpc", "dw kya hota hai", "defence witness pakistan", "ملزم کا بیان", "ملزم سے سوالات", "ملزم کا دفاع", "دفاعی شہادت", "دفاعی گواہ", "دفاعی دستاویزات", "علیبی"],
  cognizance: ["190", "sec 190", "section 190", "190 crpc", "ادراکِ جرم", "جرم کا نوٹس", "173 ke baad", "challan ke baad", "police report par cognizance", "magistrate cognizance"],
  judgment: ["faisla", "adalti faisla", "conviction", "acquittal", "barri", "saza", "benefit of doubt", "reasonable doubt", "judgment kya hota hai", "court ka faisla", "conviction kya hai", "acquittal kya hai", "saza kab hoti hai", "case ka final faisla", "judgment aur order mein farq", "conviction aur acquittal", "pakistan criminal court judgment", "appeal after conviction", "appeal after acquittal", "sec 366", "sec 367", "sec 382-b", "366 crpc", "367 crpc", "382-b", "عدالتی فیصلہ", "فیصلہ", "بریت", "سزا", "شک کا فائدہ", "مجرم قرار دینا"],
  appeal: ["appellate", "revision", "404", "408", "410", "417", "423", "426", "435", "439", "nazar-sani", "nazarsani", "criminal appeal pakistan", "appeal against conviction", "appeal against acquittal pakistan", "revision pakistan crpc", "appeal aur revision mein farq", "judgment ke baad kya hota hai", "conviction ke baad appeal", "sentence ke khilaf appeal", "post conviction bail", "sentence suspension", "criminal revision kya hai", "appeal kis court mein hoti hai", "pakistan mein criminal judgment ke baad kya remedy hoti hai", "اپیل", "فوجداری اپیل", "نظرثانی", "عدالتی نظرثانی", "سزا کے خلاف اپیل", "بریّت کے خلاف قانونی چارہ جوئی", "سزا معطل کرنا", "ضمانت", "اپیل کے نکات"],
  police_practical: ["police rules", "police practical", "police practical work", "zimni", "case diary", "25.54", "police report 173", "173 crpc", "fir vs complaint", "istaghasa", "investigation workflow", "police station", "thana work", "roznamcha", "police register", "police manual", "punjab police rules", "پولیس عملی کام", "ضمنی", "کیس ڈائری", "چالان 173", "استغاثہ", "پولیس رولز"],
  search_recovery: ["search warrant", "search without warrant", "personal search", "house search police", "recovery memo", "seizure memo", "case property", "chain of custody", "forensic evidence handling", "digital evidence police", "cctv evidence", "weapon recovery", "narcotics recovery", "talashi ka procedure", "search warrant kya hai", "baghair warrant talashi", "recovery memo kya hai", "baramadgi ka procedure", "case property kya hai", "chain of custody kya hoti hai", "cctv evidence kaise preserve hoti hai", "103 crpc", "165 crpc", "51 crpc", "52 crpc", "550 crpc", "article 40 qso", "peca 2016", "fard maqboozgi", "fard baramadgi", "maal muqadma", "malkhana", "register 19", "road certificate", "pfsa", "تلاشی", "تلاشی وارنٹ", "بغیر وارنٹ تلاشی", "ذاتی تلاشی", "مکان کی تلاشی", "برآمدگی", "ضبطی", "برآمدگی میمو", "مال مقدمہ", "حفاظتی تحویل", "چین آف کسٹڈی", "فارنزک معائنہ", "ڈیجیٹل شہادت"],
  case_property_malkhana: ["case property", "maal-e-muqadma", "malkhana", "register 19", "register xix", "ppr 22.70", "chain of custody", "brass seal", "road certificate", "dak chalan", "pfsa dispatch", "superdari", "516-a", "516a", "517 crpc", "disposal of property", "broken seal", "damaged parcel", "case property kya hoti hai", "malkhana kya hota hai", "malkhana register 19 kya hai", "chain of custody kya hoti hai", "superdari kaise hoti hai", "516-a kya hai", "517 kya hai", "maal muqadma kaise jama hota hai", "مال مقدمہ", "مالخانہ", "رجسٹر 19", "چین آف کسٹڈی", "روڈ سرٹیفکیٹ", "سپرداری", "دفعہ 516-A", "دفعہ 517", "تصفیہ مال مقدمہ"]
};

/**
 * Normalizes input search query and returns list of expanded search tokens
 */
export function expandSearchTerms(rawQuery: string): string[] {
  const query = rawQuery.toLowerCase().trim();
  if (!query) return [];

  const tokens = [query];

  // Check synonym matches
  Object.entries(synonymDictionary).forEach(([key, synonyms]) => {
    if (query.includes(key) || synonyms.some((s) => query.includes(s.toLowerCase()))) {
      tokens.push(key);
      synonyms.forEach((s) => tokens.push(s.toLowerCase()));
    }
  });

  return Array.from(new Set(tokens));
}

/**
 * Smart match test against multiple fields
 */
export function matchesSearchQuery(query: string, textFields: string[]): boolean {
  if (!query.trim()) return true;

  const searchTokens = expandSearchTerms(query);
  const combinedText = textFields.join(" ").toLowerCase();

  return searchTokens.some((token) => combinedText.includes(token));
}

/**
 * Contextual suggested AI questions for Criminal Stages
 */
export function getStageAiQuestions(stepNumber: number, titleEn: string, sectionRef: string): string[] {
  return [
    `What are the practical legal remedies if Stage ${stepNumber} (${sectionRef}) is delayed by authorities?`,
    `What fundamental constitutional rights does a citizen have during ${titleEn}?`,
    `What procedure should a lawyer follow in court during ${titleEn} under Pakistani law?`,
    `What landmark Supreme Court rulings apply to ${sectionRef} in Pakistan?`
  ];
}

/**
 * Contextual suggested AI questions for Court Types
 */
export function getCourtAiQuestions(courtNameEn: string, category: string): string[] {
  return [
    `How do I file a case in ${courtNameEn} without a lawyer?`,
    `What are the required documents and court fees for ${courtNameEn}?`,
    `Where does an appeal against a judgment of ${courtNameEn} lie in Pakistan's judicial hierarchy?`,
    `What is the average timeline for case disposal in ${courtNameEn}?`
  ];
}
