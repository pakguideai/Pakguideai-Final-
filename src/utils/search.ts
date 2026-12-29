import { Article } from "../data/guides";
import { LegalStatute, legalDatabase } from "../data/legalDatabase";
import { searchCurrentAffairs, searchGeneralKnowledge } from "../data/knowledgeBaseData";
import { policePracticalDocuments } from "../data/policePracticalData";
import { verifiedHelplinesData } from "../data/verifiedHelplinesData";
import { officialGovernmentApps } from "../data/governmentAppsData";
import { officialServiceGuides } from "../data/officialServiceGuidesData";
import { sampleCourtDocs } from "../data/courtSampleDocs";
import { criminalWorkflowStages } from "../data/criminalWorkflowData";
import { ioSectionsData } from "../data/ioGuideData";
import { roznamchaSectionsData, policeRegistersData } from "../data/roznamchaData";
import { sopsSectionsData } from "../data/sopsData";

/**
 * Normalizes Urdu Unicode characters to their standard simplified forms,
 * removing diacritics and correcting regional variations.
 */
export function normalizeUrdu(text: string): string {
  if (!text) return "";
  let norm = text.toLowerCase();

  // 1. Remove Bidi & control characters inserted by mobile OS / virtual keyboards
  norm = norm.replace(/[\u200e\u200f\u061c\ufeff\u202a-\u202e\u2066-\u2069]/g, "");

  // 2. Normalize smart hyphens, dashes, and minus signs to standard ASCII '-'
  norm = norm.replace(/[\u2010-\u2015\u2212\ufe63\uff0d\u00ad]/g, "-");

  // 3. Normalize all whitespace variants (NBSP, thin space, zero-width spaces, etc.) to standard ASCII space
  norm = norm.replace(/[\u00a0\u2000-\u200d\u202f\u205f\u3000]/g, " ");

  // 4. Normalize Arabic / Persian / Swash Keheh / Kaf / Gaf to standard Urdu Kaf ('ک')
  norm = norm.replace(/[\u0643\u06aa\u06a9\u06af]/g, "ک");

  // 5. Normalize Arabic Yeh / Farsi Yeh / Bari Yeh / Alif Maksura / Hamza on Yeh to standard Urdu Yeh ('ی')
  norm = norm.replace(/[\u064a\u06cc\u06c0\u06c2\u06d2\u0626\u0649\u063d]/g, "ی");

  // 6. Normalize Alif Mad / Alif with Hamza to standard Alif ('ا')
  norm = norm.replace(/[\u0622\u0623\u0625\u0671]/g, "ا");

  // 7. Normalize Heh goals / Arabic Teh Marbuta / Do-Chashmi Heh / Teh Marbuta Goal to standard Urdu Heh ('ہ')
  norm = norm.replace(/[\u0629\u06c1\u06be\u0647\u06c3]/g, "ہ");

  // 8. Normalize Waw with Hamza to Waw ('و')
  norm = norm.replace(/[\u0624]/g, "و");

  // 9. Remove diacritics (Urdu Zabar, Zer, Pesh, Shad, Tanween, etc.)
  norm = norm.replace(/[\u064b-\u065f\u0670]/g, "");

  // 10. Trim and collapse multiple spaces
  norm = norm.replace(/\s+/g, " ").trim();

  return norm;
}

/**
 * Phonetic / Homophone mapping for Urdu search to tolerate spelling variations
 * (e.g., matching "ضمانت" with "زمانت", "تھانہ" with "طانہ").
 */
export function normalizeUrduFuzzy(text: string): string {
  let norm = normalizeUrdu(text);

  // Homophone simplifications for phonetic matching
  norm = norm.replace(/[\u0635\u062b]/g, "س"); // Sad, Se -> Sin
  norm = norm.replace(/[\u0637]/g, "ت"); // Toi -> Te
  norm = norm.replace(/[\u0630\u0636\u0638]/g, "ز"); // Zal, Zad, Zoi -> Ze
  norm = norm.replace(/[\u062d]/g, "ہ"); // Arabic Hah -> Heh
  norm = norm.replace(/[\u0642]/g, "ک"); // Qaf -> Kaf

  return norm;
}

/**
 * Normalizes query string for legal section parsing.
 * Handles digits, English conversion, and standardizing common prefixes.
 */
export function cleanAndNormalizeQuery(query: string): string {
  let q = normalizeUrdu(query);
  
  // Replace Urdu and Arabic-Indic numerals with English numerals
  const urduNumerals: { [key: string]: string } = {
    "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4",
    "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9",
    "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4",
    "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9"
  };
  for (const [key, val] of Object.entries(urduNumerals)) {
    q = q.split(key).join(val);
  }

  // Ensure spacing around digits so that attached words/characters like "دفعہ365" or "365ppc" or "365-b"
  // can be matched cleanly with word boundaries in parsing/regex.
  q = q.replace(/(\d+)/g, " $1 ");

  // Standardize common legal terminology to make matching robust
  q = q.replace(/دفعہ/g, "section");
  q = q.replace(/قانون/g, "law");
  q = q.replace(/ضابطہ/g, "code");
  q = q.replace(/تعزیراتِ? پاکستان/g, "ppc");
  q = q.replace(/تعزیرات/g, "ppc");
  q = q.replace(/ت\s*پ/g, "ppc");
  q = q.replace(/پی\s*پی\s*سی/g, "ppc");
  q = q.replace(/پ\s*پ\s*سی/g, "ppc");
  q = q.replace(/پ\s*پ\s*س/g, "ppc");
  q = q.replace(/سی\s*آر\s*پی\s*سی/g, "crpc");
  q = q.replace(/ضابطہ\s*فوجداری/g, "crpc");
  q = q.replace(/فوجداری/g, "crpc");

  // Transliterate alphabetic suffixes in Urdu
  // e.g., "الف" -> "a", "اے" -> "a", "ب" -> "b", "بی" -> "b", "ایف" -> "f"
  q = q.replace(/[-\s]*(الف|اے)/g, "-a");
  q = q.replace(/([0-9])(الف|اے)/g, "$1-a");
  
  q = q.replace(/[-\s]*(ب|بی)/g, "-b");
  q = q.replace(/([0-9])(ب|بی)/g, "$1-b");

  q = q.replace(/[-\s]*(ایف)/g, "-f");
  q = q.replace(/([0-9])(ایف)/g, "$1-f");

  // Collapse consecutive whitespaces and trim
  q = q.replace(/\s+/g, " ").trim();

  return q;
}

export interface ParsedSection {
  num: string; // e.g., "365"
  suffix?: string; // e.g., "a"
  type?: "ppc" | "crpc";
}

/**
 * Parses legal section parameters from query string.
 * Accurately extracts numbers and letter suffixes.
 */
export function parseSectionFromQuery(query: string): ParsedSection | null {
  const normalized = cleanAndNormalizeQuery(query);
  
  // Detect type
  let type: "ppc" | "crpc" | undefined = undefined;
  if (normalized.includes("ppc") || normalized.includes("penal code") || normalized.includes("ت پ") || normalized.includes("تعزیرات")) {
    type = "ppc";
  } else if (normalized.includes("crpc") || normalized.includes("cr.pc") || normalized.includes("criminal procedure") || normalized.includes("ضابطہ") || normalized.includes("فوجداری")) {
    type = "crpc";
  }

  // Matches pattern like "365", "365-a", "365a", "489-f", "22-a"
  const regex = /(?:^|\s|\b)(\d+)\s*(?:-?\s*([a-fA-F]))?(?:\s|\b|$)/;
  const match = normalized.match(regex);
  if (match) {
    return {
      num: match[1],
      suffix: match[2] ? match[2].toLowerCase() : undefined,
      type
    };
  }
  return null;
}

/**
 * Verifies if a LegalStatute exactly matches the parsed section number and optional suffix.
 */
export function isExactSectionMatch(statute: LegalStatute, parsed: ParsedSection): boolean {
  const statSectionClean = statute.section.toLowerCase();
  const statRegex = /(?:^|\s|\b)(\d+)\s*(?:-?\s*([a-fA-F]))?(?:\s|\b|$)/;
  const statMatch = statSectionClean.match(statRegex);
  
  if (!statMatch) return false;
  
  const statNum = statMatch[1];
  const statSuffix = statMatch[2] ? statMatch[2].toLowerCase() : undefined;

  // Number must match exactly
  if (statNum !== parsed.num) return false;

  // Suffix must match exactly (prevent confusing 365, 365-A, and 365-B)
  // FALLBACK: If the query has a suffix (e.g. 365-B) but the statute database doesn't have a specialized entry
  // for that specific suffix, we allow it to match the base section so the user gets relevant results instead of none.
  if (statSuffix !== parsed.suffix) {
    const hasSpecializedEntry = legalDatabase.some(s => {
      const sClean = s.section.toLowerCase();
      const sMatch = sClean.match(statRegex);
      if (sMatch) {
        const sNum = sMatch[1];
        const sSuffix = sMatch[2] ? sMatch[2].toLowerCase() : undefined;
        return s.type === statute.type && sNum === parsed.num && sSuffix === parsed.suffix;
      }
      return false;
    });
    
    // Only fallback if the statute is the base section (no suffix) and there is no specialized entry for the queried suffix
    if (statSuffix === undefined && !hasSpecializedEntry) {
      // Allowed fallback
    } else {
      return false;
    }
  }

  // If a specific statute type (PPC / CrPC) was explicitly queried, make sure it matches
  if (parsed.type && statute.type !== parsed.type) {
    return false;
  }

  return true;
}

export interface SearchEntity {
  name: string;
  type: "organization" | "document" | "service" | "procedure";
  synonyms: string[];
  primaryGuideId: string;
  relatedGuideIds: string[];
}

/**
 * Specific Search Entities to prevent merging or confusing organizations, documents, and services,
 * while allowing correct mapping of related items.
 */
export const SEARCH_ENTITIES: SearchEntity[] = [
  {
    name: "NADRA",
    type: "organization",
    synonyms: ["nadra", "نادرا", "national database and registration authority", "national database & registration authority"],
    primaryGuideId: "services-cnic",
    relatedGuideIds: ["services-bform", "services-nicop", "services-passport", "services-inheritance"]
  },
  {
    name: "CNIC",
    type: "document",
    synonyms: [
      "cnic", "شناختی کارڈ", "قومی شناختی کارڈ", "computerized national identity card", "id card", "identity card", "shanaxti", "shanakhti", "smart card", "b-form", "b form", "frc", "family registration certificate", "بے فارم", "ایف آر سی"
    ],
    primaryGuideId: "services-cnic",
    relatedGuideIds: ["services-bform", "services-passport", "services-licence"]
  },
  {
    name: "Passport",
    type: "document",
    synonyms: ["passport", "پاسپورٹ", "e-passport", "mrp", "travel document", "سفر"],
    primaryGuideId: "services-passport",
    relatedGuideIds: ["services-cnic", "services-nicop", "services-intl-licence"]
  },
  {
    name: "FIR",
    type: "document",
    synonyms: ["fir", "f.i.r", "first information report", "ایف آئی آر", "پرچہ", "parcha", "complaint", "shikayat", "شکایت"],
    primaryGuideId: "fir-guide",
    relatedGuideIds: ["police-investigation", "arrest"]
  },
  {
    name: "Bail",
    type: "procedure",
    synonyms: ["bail", "zamanat", "zmanat", "zamaanat", "ضمانت", "زمانت", "surety", "bond", "machalka", "مچلکہ"],
    primaryGuideId: "bail",
    relatedGuideIds: ["arrest", "court-process"]
  },
  {
    name: "Arrest",
    type: "procedure",
    synonyms: ["arrest", "giraftar", "giraftari", "hirasat", "custody", "گرفتار", "گرفتاری", "حراست"],
    primaryGuideId: "arrest",
    relatedGuideIds: ["fir-guide", "bail"]
  }
];

export interface SearchConcept {
  id: string;
  synonyms: string[];
}

export const SEARCH_CONCEPTS: SearchConcept[] = [
  {
    id: "fir-guide",
    synonyms: [
      "fir", "f.i.r", "report", "police station", "thana", "sho", "complaint", "shikayat", "parcha", "dpo", "154",
      "ایف آئی آر", "رپورٹ", "تھانہ", "شکایت", "پرچہ", "ایس ایچ او", "پولیس سٹیشن", "پولیس تھانہ"
    ]
  },
  {
    id: "police-investigation",
    synonyms: [
      "investigation", "challan", "zimni", "remand", "physical remand", "judicial remand", "police custody", "crpc", "tafteesh",
      "تفتیش", "چالان", "ضمنی", "ریمانڈ", "جسمانی ریمانڈ", "جوڈیشل ریمانڈ"
    ]
  },
  {
    id: "arrest",
    synonyms: [
      "arrest", "giraftar", "giraftari", "hirasat", "custody", "warrant", "section 54", "article 10", "rights", "lockup", "jail", "qaid",
      "گرفتار", "گرفتاری", "حراست", "وارنٹ", "حقوق"
    ]
  },
  {
    id: "bail",
    synonyms: [
      "bail", "zamanat", "zmanat", "zamaanat", "pre-arrest", "post-arrest", "transit bail", "surety", "bond", "machalka", "497",
      "ضمانت", "زمانت", "مچلکہ", "قبل از گرفتاری"
    ]
  },
  {
    id: "court-process",
    synonyms: [
      "court", "trial", "judge", "magistrate", "prosecutor", "lawyer", "advocate", "appeal", "evidence", "hearing", "moqadma", "muqadma", "adalat", "wakeel",
      "عدالت", "مقدمہ", "جج", "سماعت", "اپیل", "وکیل"
    ]
  },
  {
    id: "laws-crpc",
    synonyms: [
      "crpc", "procedure", "criminal procedure", "section 144", "section 103", "cr.pc",
      "ضابطہ فوجداری", "فوجداری"
    ]
  },
  {
    id: "laws-ppc",
    synonyms: [
      "ppc", "penal code", "punishment", "murder", "theft", "fraud", "section 302", "section 420", "section 489-f", "cheque", "bounced cheque", "chori", "qatl", "saza",
      "تعزیرات پاکستان", "سزا", "قتل", "چوری", "دھوکہ", "باؤنس", "چیک", "دفعہ 302", "دفعہ 420"
    ]
  },
  {
    id: "laws-family",
    synonyms: [
      "family", "marriage", "divorce", "nikah", "nikahnama", "talaq", "khula", "custody", "maintenance", "mehr", "shadi", "kharch", "bache", "mflo",
      "شادی", "طلاق", "خلع", "حق مہر", "نکاح", "نکاح نامہ", "بچے", "نگہداشت", "نان نفقہ", "خرچہ"
    ]
  },
  {
    id: "services-cnic",
    synonyms: [
      "cnic", "smart card", "nadra", "shanakhti", "shanaxti", "id card", "identity card", "nadra card",
      "شناختی کارڈ", "سمارٹ کارڈ", "نادرا", "قومی شناختی کارڈ"
    ]
  },
  {
    id: "services-bform",
    synonyms: [
      "b-form", "bform", "crc", "child registration certificate", "child birth", "bay form",
      "بی فارم", "چائلڈ رجسٹریشن", "بے فارم"
    ]
  },
  {
    id: "services-nicop",
    synonyms: [
      "nicop", "overseas cnic", "overseas card", "pak id", "expatriate card",
      "نائیکوپ", "اوورسیز کارڈ", "اوورسیز نادرا"
    ]
  },
  {
    id: "services-poc",
    synonyms: [
      "poc", "pakistan origin card", "foreign spouse card", "origin card",
      "پی او سی", "پاکستان اوریجن کارڈ"
    ]
  },
  {
    id: "services-passport",
    synonyms: [
      "passport", "e-passport", "travel", "minor", "renewal", "fees", "mrp", "passport fee asaan",
      "پاسپورٹ", "ای پاسپورٹ", "سفر", "تجدید"
    ]
  },
  {
    id: "services-licence",
    synonyms: [
      "licence", "license", "driving", "learner", "driving test", "lisms", "dlims", "driving permit",
      "لائسنس", "ڈرائیونگ لائسنس", "ٹیسٹ", "لرنر"
    ]
  },
  {
    id: "services-intl-licence",
    synonyms: [
      "international driving permit", "idp", "international licence", "foreign driving permit",
      "انٹرنیشنل ڈرائیونگ پرمٹ", "انٹرنیشنل لائسنس"
    ]
  },
  {
    id: "services-domicile",
    synonyms: [
      "domicile", "prc", "permanent residence certificate", "district domicile", "e-domicile",
      "ڈومیسائل", "پی آر سی", "مستقل رہائشی"
    ]
  },
  {
    id: "services-birth-cert",
    synonyms: [
      "birth certificate", "crms birth", "union council birth", "hospital birth slip",
      "پیدائشی سرٹیفکیٹ", "پیدائش کی سند"
    ]
  },
  {
    id: "services-death-cert",
    synonyms: [
      "death certificate", "crms death", "burial slip", "tadfeen",
      "وفات سرٹیفکیٹ", "موت کا سرٹیفکیٹ", "تدفین پرچی"
    ]
  },
  {
    id: "services-marriage-reg",
    synonyms: [
      "marriage certificate", "mrc", "nikahnama", "nikah registration", "shadi certificate",
      "شادی سرٹیفکیٹ", "نکاح نامہ", "نکاح رجسٹریشن"
    ]
  },
  {
    id: "services-divorce-reg",
    synonyms: [
      "divorce certificate", "effectiveness certificate", "talaq registration", "khula certificate",
      "طلاق سرٹیفکیٹ", "موثریت طلاق", "خلع سرٹیفکیٹ"
    ]
  },
  {
    id: "services-character-cert",
    synonyms: [
      "character certificate", "police character certificate", "police clearance", "police khidmat markaz",
      "کریکٹر سرٹیفکیٹ", "کردار سرٹیفکیٹ", "پولیس کریکٹر"
    ]
  },
  {
    id: "services-police-clearance",
    synonyms: [
      "police clearance", "police clearance certificate", "immigration clearance", "mofa clearance",
      "پولیس کلیئرنس", "امیگریشن کلیئرنس"
    ]
  },
  {
    id: "services-arms-licence",
    synonyms: [
      "arms licence", "arms license", "weapon licence", "npb licence", "gun license",
      "اسلحہ لائسنس", "ہتھیار لائسنس"
    ]
  },
  {
    id: "services-vehicle-reg",
    synonyms: [
      "vehicle registration", "car registration", "excise smart card", "number plate", "mtmis",
      "گاڑی رجسٹریشن", "ایکسائز سمارٹ کارڈ", "نمبر پلیٹ"
    ]
  },
  {
    id: "services-vehicle-transfer",
    synonyms: [
      "vehicle transfer", "car transfer", "biometric transfer", "ownership transfer",
      "گاڑی ٹرانسفر", "ملکیت کی منتقلی", "بائیو میٹرک ٹرانسفر"
    ]
  },
  {
    id: "services-token-tax",
    synonyms: [
      "token tax", "vehicle token", "epay token", "car tax", "excise token",
      "ٹوکن ٹیکس", "گاڑی کا ٹیکس", "ای پے"
    ]
  },
  {
    id: "services-property-reg",
    synonyms: [
      "property registration", "registry", "sub-registrar", "sale deed", "baye nama",
      "پراپرٹی رجسٹریشن", "رجسٹری", "بیع نامہ", "سب رجسٹرار"
    ]
  },
  {
    id: "services-fard",
    synonyms: [
      "fard", "fard malkiyat", "plra", "arazi record", "land record", "jamabandi",
      "فرد", "فردِ ملکیت", "اراضی ریکارڈ"
    ]
  },
  {
    id: "services-mutation",
    synonyms: [
      "mutation", "intiqal", "land mutation", "tehsildar intiqal",
      "انتقال", "انتقالِ ملکیت", "اراضی منتقلی"
    ]
  },
  {
    id: "services-electricity",
    synonyms: [
      "electricity connection", "lesco", "mepco", "iesco", "fesco", "enc", "electric meter",
      "بجلی کنکشن", "نیپرا", "بجلی میٹر", "لیسکو"
    ]
  },
  {
    id: "services-gas",
    synonyms: [
      "gas connection", "sui gas", "sngpl", "ssgc", "gas meter",
      "سوئی گیس", "گیس کنکشن", "گیس میٹر"
    ]
  },
  {
    id: "services-water",
    synonyms: [
      "water connection", "wasa", "sewerage connection", "wasa bill",
      "واسا", "پانی کنکشن", "سیوریج"
    ]
  },
  {
    id: "services-inheritance",
    synonyms: [
      "succession certificate", "letter of administration", "inheritance certificate", "nadra succession",
      "وراثت سرٹیفکیٹ", "جانشینی", "لیٹر آف ایڈمنسٹریشن"
    ]
  },
  {
    id: "services-affidavit",
    synonyms: [
      "affidavit", "bayan e halfi", "oath commissioner", "court affidavit",
      "بیانِ حلفی", "اوتھ کمشنر", "ایفی ڈیوٹ"
    ]
  },
  {
    id: "services-stamp-paper",
    synonyms: [
      "stamp paper", "e-stamp", "e stamp", "challan 32a", "judicial stamp",
      "ای-سٹامپ", "سٹامپ پیپر", "چالان"
    ]
  },
  {
    id: "services-khidmat-markaz",
    synonyms: [
      "e-khidmat markaz", "police khidmat markaz", "citizen facilitation center", "one window center",
      "ای-خدمت مرکز", "پولیس خدمت مرکز", "سہولت مرکز"
    ]
  }
];

/**
 * Performs a comprehensive multilingual search on the guides data.
 * Scores results based on Entity mappings, Synonym matches, Title, Section matches, and Fuzzy evaluation.
 */
export function searchGuides(query: string, articles: Article[]): Article[] {
  const cleanQuery = normalizeUrdu(query);
  if (!cleanQuery) return [];

  const normQuery = cleanQuery.toLowerCase();
  const urduNormQuery = cleanQuery;
  const urduFuzzyQuery = normalizeUrduFuzzy(cleanQuery);

  // Break the query into tokens for individual word checking
  const queryTokens = normQuery.split(/\s+/).filter(t => t.length > 0);
  const urduFuzzyTokens = urduFuzzyQuery.split(/\s+/).filter(t => t.length > 0);

  // 1. Detect matched entities from SEARCH_ENTITIES
  const matchedEntities: SearchEntity[] = [];
  const relatedGuideIdsSet = new Set<string>();

  SEARCH_ENTITIES.forEach(entity => {
    let matched = false;
    entity.synonyms.forEach(synonym => {
      const normSynonym = normalizeUrdu(synonym);
      const urduFuzzySynonym = normalizeUrduFuzzy(synonym);

      // Match exact word or substring
      if (normQuery === normSynonym || normQuery.split(/\s+/).includes(normSynonym) || normQuery.includes(normSynonym)) {
        matched = true;
      } else if (urduFuzzyQuery === urduFuzzySynonym || urduFuzzyQuery.split(/\s+/).includes(urduFuzzySynonym) || urduFuzzyQuery.includes(urduFuzzySynonym)) {
        matched = true;
      }
    });

    if (matched) {
      matchedEntities.push(entity);
      entity.relatedGuideIds.forEach(id => relatedGuideIdsSet.add(id));
    }
  });

  const scoredArticles = articles.map(article => {
    let score = 0;

    // A. ENTITY BOOSTING (Highest priority: Level 1 - Exact entity matches)
    const exactEntityMatch = matchedEntities.find(e => e.primaryGuideId === article.id);
    if (exactEntityMatch) {
      score += 500; // Giant boost for exact entity match
    }

    // Related suggestions (Level 3 - Related information suggestions)
    if (relatedGuideIdsSet.has(article.id)) {
      score += 150; // Boost for related guides
    }

    // B. EXACT TITLE MATCHING (High relevance)
    const normTitle = (article.title || "").toLowerCase();
    const urduNormTitle = normalizeUrdu(article.titleUr || article.title || "");
    const urduFuzzyTitle = normalizeUrduFuzzy(article.titleUr || article.title || "");

    if (normTitle === normQuery || urduNormTitle === urduNormQuery) {
      score += 400; // Exact title match
    } else if (normTitle.includes(normQuery) || urduNormTitle.includes(urduNormQuery)) {
      score += 200; // Substring title match
    } else if (urduFuzzyTitle.includes(urduFuzzyQuery)) {
      score += 100; // Fuzzy title match
    }

    // Token-based title matches
    queryTokens.forEach(token => {
      if (token.length > 1 && normTitle.includes(token)) score += 15;
    });
    urduFuzzyTokens.forEach(token => {
      if (token.length > 1 && urduFuzzyTitle.includes(token)) score += 15;
    });

    // C. SYNONYM INDEX MATCHING (Level 2 - Synonym match)
    const concept = SEARCH_CONCEPTS.find(c => c.id === article.id);
    if (concept) {
      let matchedSynonymCount = 0;
      concept.synonyms.forEach(synonym => {
        const normSynonym = normalizeUrdu(synonym);
        const urduFuzzySynonym = normalizeUrduFuzzy(synonym);

        if (normQuery.includes(normSynonym) || normSynonym.includes(normQuery)) {
          matchedSynonymCount++;
        } else if (urduFuzzyQuery.includes(urduFuzzySynonym) || urduFuzzySynonym.includes(urduFuzzyQuery)) {
          matchedSynonymCount++;
        }
      });

      if (matchedSynonymCount > 0) {
        score += 80 * Math.min(matchedSynonymCount, 3);
      }
    }

    // D. SHORT DESCRIPTION MATCHING
    const normDesc = (article.shortDesc || "").toLowerCase();
    const urduNormDesc = normalizeUrdu(article.shortDescUr || article.shortDesc || "");
    const urduFuzzyDesc = normalizeUrduFuzzy(article.shortDescUr || article.shortDesc || "");

    if (normDesc.includes(normQuery) || urduNormDesc.includes(urduNormQuery)) {
      score += 60;
    } else if (urduFuzzyDesc.includes(urduFuzzyQuery)) {
      score += 30;
    }

    // E. CATEGORY MATCHING
    const normCat = (article.category || "").toLowerCase();
    const urduNormCat = normalizeUrdu(article.categoryUr || article.category || "");
    if (normCat.includes(normQuery) || urduNormCat.includes(urduNormQuery)) score += 40;

    // F. SECTIONS AND FAQS SEARCH (Level 4 - Fuzzy/approximate matches)
    (article.sections || []).forEach(sec => {
      const normSecTitle = (sec.title || "").toLowerCase();
      const normSecContent = (sec.content || "").toLowerCase();
      const urduSecTitle = normalizeUrdu(sec.titleUr || sec.title || "");
      const urduSecContent = normalizeUrdu(sec.contentUr || sec.content || "");
      const fuzzySecTitle = normalizeUrduFuzzy(sec.titleUr || sec.title || "");

      if (normSecTitle.includes(normQuery) || urduSecTitle.includes(urduNormQuery) || fuzzySecTitle.includes(urduFuzzyQuery)) score += 20;
      if (normSecContent.includes(normQuery) || urduSecContent.includes(urduNormQuery)) score += 10;
    });

    (article.faqs || []).forEach(faq => {
      const normQ = (faq.question || "").toLowerCase();
      const normA = (faq.answer || "").toLowerCase();
      const urduQ = normalizeUrdu(faq.questionUr || faq.question || "");
      const urduA = normalizeUrdu(faq.answerUr || faq.answer || "");
      const fuzzyQ = normalizeUrduFuzzy(faq.questionUr || faq.question || "");

      if (normQ.includes(normQuery) || urduQ.includes(urduNormQuery) || fuzzyQ.includes(urduFuzzyQuery)) score += 15;
      if (normA.includes(normQuery) || urduA.includes(urduNormQuery)) score += 5;
    });

    return { article, score };
  });

  // Filter out non-matching articles, and sort by score descending
  return scoredArticles
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(item => item.article);
}

/**
 * Performs a comprehensive search on the 500+ Legal Statute Database (PPC & CrPC).
 * Highly prioritized for exact section number matches, avoiding suffix confusions.
 */
export function searchLegalDatabase(query: string): LegalStatute[] {
  const cleanQuery = normalizeUrdu(query);
  if (!cleanQuery) return [];

  const parsed = parseSectionFromQuery(cleanQuery);
  const normalizedQuery = cleanQuery;
  const urduNormQuery = cleanQuery;
  const urduFuzzyQuery = normalizeUrduFuzzy(cleanQuery);

  const scoredStatutes = legalDatabase.map(statute => {
    let score = 0;

    // 1. Exact legal section match (Top priority: Level 1)
    if (parsed && isExactSectionMatch(statute, parsed)) {
      score += 1000; // Giant boost to guarantee first place
    }

    // 2. Partial section match (e.g. if query contains the section number)
    const statuteSection = (statute.section || "").toLowerCase();
    if (parsed && statuteSection.includes(parsed.num)) {
      score += 50;
      // If suffix matches too
      if (parsed.suffix && statuteSection.includes(parsed.suffix)) {
        score += 30;
      }
    }

    // 3. Exact title / keyword matching
    const normTitle = (statute.title || "").toLowerCase();
    const urduNormTitle = normalizeUrdu(statute.titleUr || statute.title || "");
    const urduFuzzyTitle = normalizeUrduFuzzy(statute.titleUr || statute.title || "");

    if (normTitle === normalizedQuery || urduNormTitle === urduNormQuery) {
      score += 500; // Exact title match is extremely high value
    } else if (normTitle.includes(normalizedQuery) || urduNormTitle.includes(urduNormQuery)) {
      score += 150;
    } else if (urduFuzzyTitle.includes(urduFuzzyQuery)) {
      score += 80; // Fuzzy match
    }

    // 4. Description and Detailed Content matches
    const normDesc = (statute.description || "").toLowerCase();
    const urduNormDesc = normalizeUrdu(statute.descriptionUr || statute.description || "");
    const urduFuzzyDesc = normalizeUrduFuzzy(statute.descriptionUr || statute.description || "");

    if (normDesc.includes(normalizedQuery) || urduNormDesc.includes(urduNormQuery)) {
      score += 40;
    } else if (urduFuzzyDesc.includes(urduFuzzyQuery)) {
      score += 20;
    }

    if (statute.detailedContent) {
      const normContent = (statute.detailedContent || "").toLowerCase();
      const urduNormContent = normalizeUrdu(statute.detailedContentUr || statute.detailedContent || "");
      const urduFuzzyContent = normalizeUrduFuzzy(statute.detailedContentUr || statute.detailedContent || "");

      if (normContent.includes(normalizedQuery) || urduNormContent.includes(urduNormQuery)) {
        score += 20;
      } else if (urduFuzzyContent.includes(urduFuzzyQuery)) {
        score += 10;
      }
    }

    // Chapter Match
    const normChapter = (statute.chapter || "").toLowerCase();
    const urduNormChapter = normalizeUrdu(statute.chapterUr || statute.chapter || "");
    if ((normChapter && normChapter.includes(normalizedQuery)) || (urduNormChapter && urduNormChapter.includes(urduNormQuery))) {
      score += 30;
    }

    return { statute, score };
  });

  // Filter items with positive score, sort by score descending
  return scoredStatutes
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(item => item.statute);
}

/* ==========================================================================
   ADVANCED CATEGORIZED SEARCH ENGINE & HISTORY UTILITIES
   ========================================================================== */

export type SearchCategoryKey = "all" | "laws" | "court" | "police" | "services" | "apps" | "helplines" | "knowledge" | "faqs" | "guides" | "traffic";

export interface CategorizedSearchResult {
  categoryKey: SearchCategoryKey;
  categoryLabelEn: string;
  categoryLabelUr: string;
  iconName: string;
  items: {
    id: string;
    titleEn: string;
    titleUr: string;
    descEn: string;
    descUr: string;
    badgeEn: string;
    badgeUr: string;
    type: "guide" | "statute" | "faq" | "police" | "court" | "service" | "app" | "helpline" | "knowledge";
    parentSection?: string;
    score: number;
    targetUrl?: string;
  }[];
}

export interface GroupedSearchResponse {
  categories: CategorizedSearchResult[];
  totalCount: number;
  isFallback: boolean;
  suggestedTerms: string[];
  suggestedCorrections?: string[];
}

/**
  Performs intelligent grouped search across ALL 9 internal PakGuide AI data repositories:
  Legal Statutes (PPC/CrPC/QSO/Constitution), Police Practical SOPs, Court Sample Docs & Workflows,
  Citizen Services, Government Apps, Emergency Helplines, Educational Guides, GK/Current Affairs, and FAQs.
  Guarantees NO empty screen by returning relevant fallbacks if query has no direct match.
 */
export function performCategorizedSearch(
  query: string,
  articles: Article[],
  statutes: LegalStatute[],
  categoryFilter: SearchCategoryKey = "all"
): GroupedSearchResponse {
  const cleanQuery = normalizeUrdu(query);
  if (!cleanQuery) {
    return { categories: [], totalCount: 0, isFallback: false, suggestedTerms: [] };
  }

  const normQuery = cleanQuery.toLowerCase();
  const urduNormQuery = cleanQuery;
  const urduFuzzyQuery = normalizeUrduFuzzy(cleanQuery);
  const parsed = parseSectionFromQuery(cleanQuery);

  const addedKeys = new Set<string>();
  let isFallback = false;

  // 1. Search Statutory Legal Database (PPC & CrPC)
  const statuteItems: CategorizedSearchResult["items"] = [];
  searchLegalDatabase(cleanQuery).forEach(statute => {
    const key = `statute-${statute.id}`;
    if (!addedKeys.has(key)) {
      addedKeys.add(key);
      let score = 90;
      if (parsed && isExactSectionMatch(statute, parsed)) score += 1000;
      statuteItems.push({
        id: statute.id,
        titleEn: `${statute.section}: ${statute.title}`,
        titleUr: `${statute.sectionUr || statute.section}: ${statute.titleUr || statute.title}`,
        descEn: statute.description,
        descUr: statute.descriptionUr || statute.description,
        badgeEn: statute.type.toUpperCase(),
        badgeUr: statute.type.toUpperCase(),
        type: "statute",
        parentSection: statute.parentSection,
        score
      });
    }
  });

  // 2. Search Educational Guides
  const guideItems: CategorizedSearchResult["items"] = [];
  const policeGuideItems: CategorizedSearchResult["items"] = [];
  const citizenServiceItems: CategorizedSearchResult["items"] = [];
  const trafficGuideItems: CategorizedSearchResult["items"] = [];

  searchGuides(cleanQuery, articles).forEach(g => {
    const key = `guide-${g.id}`;
    if (!addedKeys.has(key)) {
      addedKeys.add(key);
      const item: CategorizedSearchResult["items"][0] = {
        id: g.id,
        titleEn: g.title,
        titleUr: g.titleUr || g.title,
        descEn: g.shortDesc,
        descUr: g.shortDescUr || g.shortDesc,
        badgeEn: g.category,
        badgeUr: g.categoryUr || g.category,
        type: "guide",
        parentSection: g.parentSection,
        score: 100
      };

      if (g.parentSection === "police") {
        policeGuideItems.push(item);
      } else if (g.parentSection === "services" && !g.id.includes("traffic")) {
        citizenServiceItems.push(item);
      } else if (g.id.includes("traffic") || g.id.includes("licence")) {
        trafficGuideItems.push(item);
      } else {
        guideItems.push(item);
      }
    }
  });

  // 3. Search Police Practical Workflows & SOPs
  const policePracticalItems: CategorizedSearchResult["items"] = [];
  policePracticalDocuments.forEach(doc => {
    const key = `police-${doc.id}`;
    if (!addedKeys.has(key)) {
      const normTitle = doc.title.toLowerCase();
      const urduTitle = normalizeUrdu(doc.titleUr);
      const purpose = doc.purpose.toLowerCase();
      const purposeUr = normalizeUrdu(doc.purposeUr);

      let score = 0;
      if (normTitle.includes(normQuery) || urduTitle.includes(urduNormQuery)) score += 300;
      else if (purpose.includes(normQuery) || purposeUr.includes(urduNormQuery)) score += 150;
      else if (doc.relevantLaw.toLowerCase().includes(normQuery)) score += 100;

      if (score > 0) {
        addedKeys.add(key);
        policePracticalItems.push({
          id: doc.id,
          titleEn: doc.title,
          titleUr: doc.titleUr,
          descEn: doc.purpose,
          descUr: doc.purposeUr,
          badgeEn: doc.category,
          badgeUr: doc.category,
          type: "police",
          parentSection: "police-practical",
          score
        });
      }
    }
  });

  // 3b. Search Investigating Officer (IO) Professional Guide
  const ioGuideItems: CategorizedSearchResult["items"] = [];
  ioSectionsData.forEach(ioSec => {
    const key = `io-${ioSec.id}`;
    if (!addedKeys.has(key)) {
      const normTitle = ioSec.title.toLowerCase();
      const urduTitle = normalizeUrdu(ioSec.titleUr);
      const romanTitle = ioSec.titleRomanUr.toLowerCase();
      const objEn = ioSec.objective.toLowerCase();
      const objUr = normalizeUrdu(ioSec.objectiveUr);

      let score = 0;
      if (normTitle.includes(normQuery) || urduTitle.includes(urduNormQuery) || romanTitle.includes(normQuery)) score += 400;
      else if (objEn.includes(normQuery) || objUr.includes(urduNormQuery)) score += 200;
      else if (ioSec.category.toLowerCase().includes(normQuery)) score += 120;

      if (score > 0) {
        addedKeys.add(key);
        ioGuideItems.push({
          id: ioSec.id,
          titleEn: `IO Guide: ${ioSec.title}`,
          titleUr: `آئی او رہنما: ${ioSec.titleUr}`,
          descEn: ioSec.objective,
          descUr: ioSec.objectiveUr,
          badgeEn: ioSec.category,
          badgeUr: ioSec.category,
          type: "police",
          parentSection: "io-guide",
          score
        });
      }
    }
  });

  // 3c. Search Roznamcha & Official Police Registers
  roznamchaSectionsData.forEach(roz => {
    const key = `roznamcha-${roz.id}`;
    if (!addedKeys.has(key)) {
      const normTitle = roz.title.toLowerCase();
      const urduTitle = normalizeUrdu(roz.titleUr);
      const romanTitle = roz.titleRomanUr.toLowerCase();
      const objEn = roz.purpose.toLowerCase();
      const objUr = normalizeUrdu(roz.purposeUr);

      let score = 0;
      if (normTitle.includes(normQuery) || urduTitle.includes(urduNormQuery) || romanTitle.includes(normQuery)) score += 400;
      else if (objEn.includes(normQuery) || objUr.includes(urduNormQuery)) score += 200;
      else if (roz.keywords.some(k => k.toLowerCase().includes(normQuery))) score += 250;

      if (score > 0) {
        addedKeys.add(key);
        ioGuideItems.push({
          id: roz.id,
          titleEn: `Roznamcha: ${roz.title}`,
          titleUr: `روزنامچہ: ${roz.titleUr}`,
          descEn: roz.purpose,
          descUr: roz.purposeUr,
          badgeEn: roz.category,
          badgeUr: roz.category,
          type: "police",
          parentSection: "roznamcha",
          score
        });
      }
    }
  });

  // 3d. Search Investigation SOPs & Checklists
  sopsSectionsData.forEach(sop => {
    const key = `sop-${sop.id}`;
    if (!addedKeys.has(key)) {
      const normTitle = sop.title.toLowerCase();
      const urduTitle = normalizeUrdu(sop.titleUr);
      const romanTitle = sop.titleRomanUr.toLowerCase();
      const objEn = sop.objective.toLowerCase();
      const objUr = normalizeUrdu(sop.objectiveUr);

      let score = 0;
      if (normTitle.includes(normQuery) || urduTitle.includes(urduNormQuery) || romanTitle.includes(normQuery)) score += 400;
      else if (objEn.includes(normQuery) || objUr.includes(urduNormQuery)) score += 200;
      else if (sop.keywords.some(k => k.toLowerCase().includes(normQuery))) score += 250;

      if (score > 0) {
        addedKeys.add(key);
        ioGuideItems.push({
          id: sop.id,
          titleEn: `SOP: ${sop.title}`,
          titleUr: `ایس او پی: ${sop.titleUr}`,
          descEn: sop.objective,
          descUr: sop.objectiveUr,
          badgeEn: sop.category,
          badgeUr: sop.category,
          type: "police",
          parentSection: "sops",
          score
        });
      }
    }
  });

  // 4. Search Court Procedures & Sample Petitions
  const courtItems: CategorizedSearchResult["items"] = [];
  sampleCourtDocs.forEach(doc => {
    const key = `court-doc-${doc.id}`;
    if (!addedKeys.has(key)) {
      const titleEn = doc.titleEn.toLowerCase();
      const titleUr = normalizeUrdu(doc.titleUr);
      const descEn = doc.descriptionEn.toLowerCase();

      let score = 0;
      if (titleEn.includes(normQuery) || titleUr.includes(urduNormQuery)) score += 300;
      else if (descEn.includes(normQuery)) score += 150;

      if (score > 0) {
        addedKeys.add(key);
        courtItems.push({
          id: doc.id,
          titleEn: doc.titleEn,
          titleUr: doc.titleUr,
          descEn: doc.descriptionEn,
          descUr: doc.descriptionUr,
          badgeEn: doc.category,
          badgeUr: doc.category,
          type: "court",
          parentSection: "court",
          score
        });
      }
    }
  });

  criminalWorkflowStages.forEach(stage => {
    const key = `workflow-${stage.id}`;
    if (!addedKeys.has(key)) {
      const titleEn = stage.titleEn.toLowerCase();
      const titleUr = normalizeUrdu(stage.titleUr);
      const purposeEn = stage.purposeEn.toLowerCase();

      let score = 0;
      if (titleEn.includes(normQuery) || titleUr.includes(urduNormQuery)) score += 250;
      else if (purposeEn.includes(normQuery)) score += 120;

      if (score > 0) {
        addedKeys.add(key);
        courtItems.push({
          id: stage.id,
          titleEn: `${stage.stepNumber}. ${stage.titleEn}`,
          titleUr: `${stage.stepNumber}. ${stage.titleUr}`,
          descEn: stage.purposeEn,
          descUr: stage.purposeUr,
          badgeEn: stage.category,
          badgeUr: stage.categoryUr || stage.category,
          type: "court",
          parentSection: "court",
          score
        });
      }
    }
  });

  // 5. Search Official Citizen Services
  officialServiceGuides.forEach(service => {
    const key = `service-${service.id}`;
    if (!addedKeys.has(key)) {
      const titleEn = service.titleEn.toLowerCase();
      const titleUr = normalizeUrdu(service.titleUr);
      const summaryEn = service.shortSummaryEn.toLowerCase();

      let score = 0;
      if (titleEn.includes(normQuery) || titleUr.includes(urduNormQuery)) score += 300;
      else if (summaryEn.includes(normQuery)) score += 150;

      if (score > 0) {
        addedKeys.add(key);
        citizenServiceItems.push({
          id: service.id,
          titleEn: service.titleEn,
          titleUr: service.titleUr,
          descEn: service.shortSummaryEn,
          descUr: service.shortSummaryUr,
          badgeEn: service.category,
          badgeUr: service.category,
          type: "service",
          parentSection: "services",
          score
        });
      }
    }
  });

  // 6. Search Official Mobile Apps
  const appItems: CategorizedSearchResult["items"] = [];
  officialGovernmentApps.forEach(app => {
    const key = `app-${app.id}`;
    if (!addedKeys.has(key)) {
      const nameEn = app.nameEn.toLowerCase();
      const nameUr = normalizeUrdu(app.nameUr);
      const purposeEn = app.purposeEn.toLowerCase();

      let score = 0;
      if (nameEn.includes(normQuery) || nameUr.includes(urduNormQuery)) score += 300;
      else if (purposeEn.includes(normQuery)) score += 150;

      if (score > 0) {
        addedKeys.add(key);
        appItems.push({
          id: app.id,
          titleEn: app.nameEn,
          titleUr: app.nameUr,
          descEn: app.purposeEn,
          descUr: app.purposeUr,
          badgeEn: app.category,
          badgeUr: app.category,
          type: "app",
          parentSection: "services",
          score
        });
      }
    }
  });

  // 7. Search Verified Emergency Helplines
  const helplineItems: CategorizedSearchResult["items"] = [];
  verifiedHelplinesData.forEach(hl => {
    const key = `helpline-${hl.id}`;
    if (!addedKeys.has(key)) {
      const deptEn = hl.departmentEn.toLowerCase();
      const deptUr = normalizeUrdu(hl.departmentUr);
      const num = hl.officialNumber;

      let score = 0;
      if (deptEn.includes(normQuery) || deptUr.includes(urduNormQuery) || normQuery.includes(num)) score += 350;
      else if (hl.purposeEn.toLowerCase().includes(normQuery)) score += 150;

      if (score > 0) {
        addedKeys.add(key);
        helplineItems.push({
          id: hl.id,
          titleEn: `${hl.departmentEn} (${hl.officialNumber})`,
          titleUr: `${hl.departmentUr} (${hl.officialNumber})`,
          descEn: hl.purposeEn,
          descUr: hl.purposeUr,
          badgeEn: "Emergency Helpline",
          badgeUr: "ہیلپ لائن",
          type: "helpline",
          parentSection: "services",
          score
        });
      }
    }
  });

  // 8. Search Current Affairs & General Knowledge
  const knowledgeItems: CategorizedSearchResult["items"] = [];
  searchCurrentAffairs(cleanQuery, "en").forEach(item => {
    const key = `ca-${item.id}`;
    if (!addedKeys.has(key)) {
      addedKeys.add(key);
      knowledgeItems.push({
        id: item.id,
        titleEn: item.title,
        titleUr: item.titleUr,
        descEn: item.summary,
        descUr: item.summaryUr,
        badgeEn: "Current Affairs",
        badgeUr: "حالاتِ حاضرہ",
        type: "knowledge",
        parentSection: "knowledge",
        score: 85
      });
    }
  });

  searchGeneralKnowledge(cleanQuery, "en").forEach(item => {
    const key = `gk-${item.id}`;
    if (!addedKeys.has(key)) {
      addedKeys.add(key);
      knowledgeItems.push({
        id: item.id,
        titleEn: item.title,
        titleUr: item.titleUr,
        descEn: item.summary,
        descUr: item.summaryUr,
        badgeEn: "General Knowledge",
        badgeUr: "معلوماتِ عامہ",
        type: "knowledge",
        parentSection: "knowledge",
        score: 85
      });
    }
  });

  // 9. Search Legal FAQs across all articles
  const faqItems: CategorizedSearchResult["items"] = [];
  articles.forEach(art => {
    art.faqs.forEach((faq, idx) => {
      const q = faq.question.toLowerCase();
      const qUr = faq.questionUr ? normalizeUrdu(faq.questionUr) : "";
      const a = faq.answer.toLowerCase();
      const aUr = faq.answerUr ? normalizeUrdu(faq.answerUr) : "";

      if (q.includes(normQuery) || qUr.includes(urduNormQuery) || a.includes(normQuery) || aUr.includes(urduNormQuery)) {
        const key = `faq-${art.id}-${idx}`;
        if (!addedKeys.has(key)) {
          addedKeys.add(key);
          faqItems.push({
            id: art.id,
            titleEn: faq.question,
            titleUr: faq.questionUr || faq.question,
            descEn: faq.answer,
            descUr: faq.answerUr || faq.answer,
            badgeEn: "FAQ",
            badgeUr: "سوالات",
            type: "faq",
            parentSection: art.parentSection,
            score: 80
          });
        }
      }
    });
  });

  // Fallback Logic if total results are 0
  const initialTotalCount =
    statuteItems.length +
    guideItems.length +
    policeGuideItems.length +
    policePracticalItems.length +
    courtItems.length +
    citizenServiceItems.length +
    appItems.length +
    helplineItems.length +
    knowledgeItems.length +
    faqItems.length;

  if (initialTotalCount === 0) {
    isFallback = true;
    // Fallback: Return essential popular legal topics so the user is never left stranded
    const defaultGuides = articles.slice(0, 4);
    defaultGuides.forEach(g => {
      guideItems.push({
        id: g.id,
        titleEn: g.title,
        titleUr: g.titleUr || g.title,
        descEn: g.shortDesc,
        descUr: g.shortDescUr || g.shortDesc,
        badgeEn: g.category,
        badgeUr: g.categoryUr || g.category,
        type: "guide",
        parentSection: g.parentSection,
        score: 10
      });
    });

    statutes.slice(0, 3).forEach(s => {
      statuteItems.push({
        id: s.id,
        titleEn: `${s.section}: ${s.title}`,
        titleUr: `${s.sectionUr || s.section}: ${s.titleUr || s.title}`,
        descEn: s.description,
        descUr: s.descriptionUr || s.description,
        badgeEn: s.type.toUpperCase(),
        badgeUr: s.type.toUpperCase(),
        type: "statute",
        parentSection: s.parentSection,
        score: 10
      });
    });
  }

  // Construct Category Groups
  const categories: CategorizedSearchResult[] = [];

  if (statuteItems.length > 0 && (categoryFilter === "all" || categoryFilter === "laws")) {
    categories.push({
      categoryKey: "laws",
      categoryLabelEn: "⚖ Statutory Codes (PPC, CrPC, QSO & Constitution)",
      categoryLabelUr: "⚖ قانونی دفعات (تعزیرات، ضابطہ و آئین)",
      iconName: "Scale",
      items: statuteItems.sort((a, b) => b.score - a.score)
    });
  }

  if (courtItems.length > 0 && (categoryFilter === "all" || categoryFilter === "court")) {
    categories.push({
      categoryKey: "court",
      categoryLabelEn: "🏛 Court Procedures & Petitions",
      categoryLabelUr: "🏛 عدالتی کارروائی و نمونہ درخواستیں",
      iconName: "Scale",
      items: courtItems.sort((a, b) => b.score - a.score)
    });
  }

  const combinedPolice = [...ioGuideItems, ...policeGuideItems, ...policePracticalItems].sort((a, b) => b.score - a.score);
  if (combinedPolice.length > 0 && (categoryFilter === "all" || categoryFilter === "police")) {
    categories.push({
      categoryKey: "police",
      categoryLabelEn: "👮 Police Practical SOPs & Rights",
      categoryLabelUr: "👮 پولیس کے عمل اور حقوق",
      iconName: "Shield",
      items: combinedPolice
    });
  }

  if (citizenServiceItems.length > 0 && (categoryFilter === "all" || categoryFilter === "services")) {
    categories.push({
      categoryKey: "services",
      categoryLabelEn: "🏛 Citizen Public Services",
      categoryLabelUr: "🏛 شہری عوامی خدمات",
      iconName: "User",
      items: citizenServiceItems.sort((a, b) => b.score - a.score)
    });
  }

  if (appItems.length > 0 && (categoryFilter === "all" || categoryFilter === "apps")) {
    categories.push({
      categoryKey: "apps",
      categoryLabelEn: "📱 Official Mobile Apps & Portals",
      categoryLabelUr: "📱 سرکاری موبائل ایپس پورٹل",
      iconName: "PhoneCall",
      items: appItems.sort((a, b) => b.score - a.score)
    });
  }

  if (helplineItems.length > 0 && (categoryFilter === "all" || categoryFilter === "helplines")) {
    categories.push({
      categoryKey: "helplines",
      categoryLabelEn: "📞 Emergency Verified Helplines",
      categoryLabelUr: "📞 ایمرجنسی ہیلپ لائنز",
      iconName: "PhoneCall",
      items: helplineItems.sort((a, b) => b.score - a.score)
    });
  }

  if (knowledgeItems.length > 0 && (categoryFilter === "all" || categoryFilter === "knowledge")) {
    categories.push({
      categoryKey: "knowledge",
      categoryLabelEn: "🎓 Current Affairs & General Knowledge",
      categoryLabelUr: "🎓 معلوماتِ عامہ و حالاتِ حاضرہ",
      iconName: "GraduationCap",
      items: knowledgeItems.sort((a, b) => b.score - a.score)
    });
  }

  if (guideItems.length > 0 && (categoryFilter === "all" || categoryFilter === "guides")) {
    categories.push({
      categoryKey: "guides",
      categoryLabelEn: "📚 Educational Legal Guides",
      categoryLabelUr: "📚 تعلیمی و قانونی گائیڈز",
      iconName: "BookOpen",
      items: guideItems.sort((a, b) => b.score - a.score)
    });
  }

  if (faqItems.length > 0 && (categoryFilter === "all" || categoryFilter === "faqs")) {
    categories.push({
      categoryKey: "faqs",
      categoryLabelEn: "❓ Legal FAQs & Direct Answers",
      categoryLabelUr: "❓ اکثر پوچھے گئے سوالات",
      iconName: "HelpCircle",
      items: faqItems.sort((a, b) => b.score - a.score)
    });
  }

  const totalCount = categories.reduce((sum, cat) => sum + cat.items.length, 0);

  const suggestedTerms = [
    "FIR Registration", "Bail Rules", "302 PPC", "NADRA CNIC", "Section 154 CrPC",
    "Section 489-F", "Passport Renewal", "Driving License", "Rescue 1122"
  ];

  const suggestedCorrections = isFallback ? [
    "Check section number (e.g., 302, 154, 489-F)",
    "Try searching in Urdu script (e.g. ایف آئی آر, ضمانت)",
    "Use Roman Urdu keywords (e.g. zamanat, chori, tafteesh)"
  ] : undefined;

  return {
    categories,
    totalCount,
    isFallback,
    suggestedTerms,
    suggestedCorrections
  };
}

/**
  Search History LocalStorage Manager
 */
const SEARCH_HISTORY_KEY = "pakguide-search-history-v2";

export function getSearchHistory(): string[] {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const saved = window.localStorage.getItem(SEARCH_HISTORY_KEY);
      return saved ? JSON.parse(saved) : [];
    }
  } catch (e) {
    console.warn("Error reading search history:", e);
  }
  return [];
}

export function saveSearchHistory(term: string): string[] {
  const clean = term.trim();
  if (!clean || clean.length < 2) return getSearchHistory();

  try {
    const existing = getSearchHistory();
    const updated = [clean, ...existing.filter(item => item.toLowerCase() !== clean.toLowerCase())].slice(0, 10);
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(updated));
    }
    return updated;
  } catch (e) {
    console.warn("Error saving search history:", e);
  }
  return getSearchHistory();
}

export function clearSearchHistory(): void {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.removeItem(SEARCH_HISTORY_KEY);
    }
  } catch (e) {
    console.warn("Error clearing search history:", e);
  }
}

/**
  Provides quick auto-complete suggestions while typing
 */
export function getSearchSuggestions(query: string, lang: "en" | "ur"): string[] {
  const q = normalizeUrdu(query);
  if (!q) return [];

  const suggestions: string[] = [];

  const popularPhrases = [
    "FIR", "Bail", "302", "302 PPC", "CNIC", "NADRA", "Passport", "Arrest",
    "Section 154", "Section 489-F", "Driving License", "Cyber Crime", "PECA",
    "Court Trial", "Divorce", "Khula", "130 Motorway", "Diyat", "Custody", "Rescue 1122"
  ];

  popularPhrases.forEach(phrase => {
    if (normalizeUrdu(phrase).includes(q) && normalizeUrdu(phrase) !== q) {
      suggestions.push(phrase);
    }
  });

  SEARCH_ENTITIES.forEach(entity => {
    if (normalizeUrdu(entity.name).includes(q)) {
      suggestions.push(entity.name);
    }
  });

  return Array.from(new Set(suggestions)).slice(0, 6);
}

/**
 * Universal Navigation Helper for Search Results
 */
export function navigateToSearchItem(item: { id: string; type: string; parentSection?: string }): void {
  if (item.parentSection === "sops") {
    window.location.hash = `#/sops/${item.id}`;
  } else if (item.parentSection === "roznamcha") {
    window.location.hash = `#/roznamcha/${item.id}`;
  } else if (item.parentSection === "io-guide") {
    window.location.hash = `#/io-guide/${item.id}`;
  } else if (item.type === "statute") {
    window.location.hash = `#/statute/${item.id}`;
  } else if (item.type === "police") {
    window.location.hash = `#/police-practical/${item.id}`;
  } else if (item.type === "knowledge") {
    if (item.id.startsWith("ca-")) {
      window.location.hash = `#/ca/${item.id}`;
    } else if (item.id.startsWith("gk-")) {
      window.location.hash = `#/gk/${item.id}`;
    } else {
      window.location.hash = `#/article/${item.id}`;
    }
  } else if (item.type === "service" || item.type === "app" || item.type === "helpline") {
    window.location.hash = `#/services`;
  } else if (item.type === "court") {
    window.location.hash = `#/court`;
  } else {
    window.location.hash = `#/article/${item.id}`;
  }
}


