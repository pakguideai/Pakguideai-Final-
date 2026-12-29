import { normalizeUrdu, normalizeUrduFuzzy } from "../utils/search";
import { expandedGeneralKnowledgeItems } from "./generalKnowledgeDataExpanded";

export type CurrentAffairsCategory = 
  | "pakistan"
  | "punjab"
  | "world"
  | "government"
  | "law"
  | "judiciary"
  | "police"
  | "economy"
  | "technology"
  | "health"
  | "education"
  | "sports"
  | "international"
  | "environment";

export type CurrentAffairsTimeframe = "daily" | "weekly" | "monthly" | "yearly";

export type GeneralKnowledgeCategory =
  | "pakistan"
  | "world"
  | "history"
  | "geography"
  | "science"
  | "technology"
  | "constitution"
  | "pakistan_studies"
  | "islamic_studies"
  | "current_affairs"
  | "international_organizations"
  | "economy"
  | "environment"
  | "sports"
  | "awards"
  | "books_authors"
  | "important_personalities"
  | "everyday_knowledge"
  | "computer"
  | "islamiat"
  | "constitutions"
  | "organizations"
  | "capitals"
  | "currencies"
  | "personalities"
  | "national_days"
  | (string & {});

export interface MCQItem {
  id: string;
  question: string;
  questionUr: string;
  options: string[];
  optionsUr: string[];
  answerIndex: number;
  explanation: string;
  explanationUr: string;
}

export interface FAQItem {
  question: string;
  questionUr: string;
  answer: string;
  answerUr: string;
}

export interface CurrentAffairsItem {
  id: string;
  title: string;
  titleUr: string;
  titleRomanUr?: string;
  category: CurrentAffairsCategory;
  timeframe: CurrentAffairsTimeframe;
  date: string;
  lastUpdated: string;
  sourceReference: string;
  sourceReferenceUr: string;
  version: string;
  isVerifiedFact: boolean;
  summary: string;
  summaryUr: string;
  keyPoints: string[];
  keyPointsUr: string[];
  importantFacts: string[];
  importantFactsUr: string[];
  faqs: FAQItem[];
  relatedTopics: string[];
  relatedGuideIds?: string[];
  relatedStatuteIds?: string[];
  mcqs: MCQItem[];
}

export interface GeneralKnowledgeItem {
  id: string;
  title: string;
  titleUr: string;
  titleRomanUr?: string;
  category: GeneralKnowledgeCategory;
  date: string;
  lastUpdated: string;
  lastVerifiedDate?: string;
  sourceReference: string;
  sourceReferenceUr: string;
  version: string;
  isVerifiedFact: boolean;
  authoritativeBody?: string;
  applicableScope?: string;
  applicableScopeUr?: string;
  summary: string;
  summaryUr: string;
  keyPoints: string[];
  keyPointsUr: string[];
  importantFacts: string[];
  importantFactsUr: string[];
  didYouKnow?: { text: string; textUr?: string }[];
  examHighlights?: {
    oneLiners: string[];
    oneLinersUr?: string[];
    memoryTricks?: string[];
    memoryTricksUr?: string[];
    commonMistakes?: string[];
    commonMistakesUr?: string[];
  };
  policeLawRelevance?: {
    summary: string;
    summaryUr?: string;
    sections?: string[];
  };
  historicalBackground?: string;
  historicalBackgroundUr?: string;
  practicalImportance?: string;
  practicalImportanceUr?: string;
  detailedContent?: string;
  detailedContentUr?: string;
  faqs: FAQItem[];
  relatedTopics: string[];
  relatedGuideIds?: string[];
  relatedStatuteIds?: string[];
  relatedGkIds?: string[];
  mcqs: MCQItem[];
}

export const currentAffairsCategories: { id: CurrentAffairsCategory; labelEn: string; labelUr: string }[] = [
  { id: "pakistan", labelEn: "Pakistan Affairs", labelUr: "پاکستان کے امور" },
  { id: "punjab", labelEn: "Punjab Province", labelUr: "صوبہ پنجاب" },
  { id: "world", labelEn: "World Events", labelUr: "عالمی واقعات" },
  { id: "government", labelEn: "Government & Governance", labelUr: "حکومت و حکمرانی" },
  { id: "law", labelEn: "Law & Legislation", labelUr: "قانون و قانون سازی" },
  { id: "judiciary", labelEn: "Judiciary & Courts", labelUr: "عدلیہ و عدالتیں" },
  { id: "police", labelEn: "Police & Security", labelUr: "پولیس و امن و امان" },
  { id: "economy", labelEn: "Economy & Finance", labelUr: "معیشت و مالیات" },
  { id: "technology", labelEn: "Technology & Digital", labelUr: "ٹیکنالوجی و ڈیجیٹل" },
  { id: "health", labelEn: "Health & Care", labelUr: "صحت و نگہداشت" },
  { id: "education", labelEn: "Education & Literacy", labelUr: "تعلیم و خواندگی" },
  { id: "sports", labelEn: "Sports & Athletics", labelUr: "کھیل و کھلاڑی" },
  { id: "international", labelEn: "International Affairs", labelUr: "بین الاقوامی تعلقات" },
  { id: "environment", labelEn: "Environment & Climate", labelUr: "ماحول و موسمیات" }
];

export const generalKnowledgeCategories: {
  id: GeneralKnowledgeCategory;
  labelEn: string;
  labelUr: string;
  descEn?: string;
  descUr?: string;
  iconName?: string;
}[] = [
  { id: "pakistan", labelEn: "Pakistan", labelUr: "پاکستان", descEn: "National symbols, state structure, and key facts about Pakistan", descUr: "قومی علامات، ریاستی ڈھانچہ اور پاکستان کے بنیادی حقائق", iconName: "Flag" },
  { id: "world", labelEn: "World", labelUr: "دنیا", descEn: "World capitals, currencies, continents, and international facts", descUr: "دنیا کے دارالحکومت، کرنسی، براعظم اور عالمی حقائق", iconName: "Globe" },
  { id: "history", labelEn: "History", labelUr: "تاریخ", descEn: "Subcontinent & Pakistan Movement history and ancient civilizations", descUr: "تحریکِ پاکستان کی تاریخ اور قدیم تہذیبیں", iconName: "History" },
  { id: "geography", labelEn: "Geography", labelUr: "جغرافیہ", descEn: "Rivers, mountain ranges, passes, coastlines, and maps", descUr: "دریا، پہاڑی سلسلے، درے، ساحلی پٹی اور نقشے", iconName: "Navigation" },
  { id: "science", labelEn: "Science", labelUr: "سائنس", descEn: "Everyday Physics, Chemistry, Biology, and scientific discoveries", descUr: "روزمرہ فزکس، کیمسٹری، بائیولوجی اور سائنسی دریافعتیں", iconName: "Sparkles" },
  { id: "technology", labelEn: "Technology", labelUr: "ٹیکنالوجی", descEn: "Computer hardware, networking, AI, cybersecurity, and IT", descUr: "کمپیوٹر، نیٹ ورکنگ، سائبر سیکیورٹی اور ڈیجیٹل ڈیوائسز", iconName: "Smartphone" },
  { id: "constitution", labelEn: "Constitution", labelUr: "آئین", descEn: "Constitutional history, 1973 Constitution, and key articles", descUr: "آئینی تاریخ، 1973ء کا آئین اور بنیادی حقوق کے آرٹیکلز", iconName: "BookOpen" },
  { id: "pakistan_studies", labelEn: "Pakistan Studies", labelUr: "مطالعہ پاکستان", descEn: "Comprehensive CSS/PMS Pakistan Affairs exam prep", descUr: "مسابقتی امتحانات (CSS/PMS) کے مطالعہ پاکستان کا نصاب", iconName: "GraduationCap" },
  { id: "islamic_studies", labelEn: "Islamic Studies", labelUr: "اسلامیات", descEn: "Islamic jurisprudence (Fiqh), Quran, Hadith, and Islamic history", descUr: "فقہ اسلامی، قرآن مجید، حدیث شریف اور اسلامی تاریخ", iconName: "BookMarked" },
  { id: "current_affairs", labelEn: "Current Affairs", labelUr: "حالاتِ حاضرہ", descEn: "Recent national and international developments & facts", descUr: "حالیہ قومی و بین الاقوامی پیش رفت اور اہم حقائق", iconName: "Clock" },
  { id: "international_organizations", labelEn: "International Organizations", labelUr: "بین الاقوامی تنظیمیں", descEn: "UN, Security Council, OIC, SCO, SAARC, and treaties", descUr: "اقوامِ متحدہ، سلامتی کونسل، او آئی سی، ایس سی او اور معاہدے", iconName: "Building2" },
  { id: "economy", labelEn: "Economy", labelUr: "معیشت", descEn: "Financial institutions, state budget, SBP, and trade facts", descUr: "مالیاتی ادارے، اسٹیٹ بینک آف پاکستان اور تجارتی حقائق", iconName: "Tag" },
  { id: "environment", labelEn: "Environment", labelUr: "ماحول", descEn: "Climate change, ecological zones, forests, and green energy", descUr: "موسمیاتی تبدیلیاں، جنگلات اور ماحولیاتی تحفظ", iconName: "Sun" },
  { id: "sports", labelEn: "Sports", labelUr: "کھیل", descEn: "Cricket, Hockey, Olympic records, and national sports history", descUr: "کرکٹ، ہاکی، اولمپکس اور قومی کھیلوں کی تاریخ", iconName: "Award" },
  { id: "awards", labelEn: "Awards", labelUr: "اعزازات", descEn: "Nishan-e-Haider, Civil Awards, Nobel Prizes, and honors", descUr: "نشانِ حیدر، سول ایوارڈز، نوبل انعامات اور اعزازات", iconName: "Award" },
  { id: "books_authors", labelEn: "Books & Authors", labelUr: "کتب و مصنفین", descEn: "Famous literature, historic manuscripts, and legal classics", descUr: "مشہور تصانیف، قانونی کتب اور تاریخی تحریریں", iconName: "BookOpen" },
  { id: "important_personalities", labelEn: "Important Personalities", labelUr: "اہم شخصیات", descEn: "Quaid-e-Azam, Allama Iqbal, jurists, and historic figures", descUr: "قائدِ اعظم، علامہ اقبال، نامور قانونی و تاریخی شخصیات", iconName: "User" },
  { id: "cyber_security", labelEn: "AI & Cyber Security", labelUr: "سائبر سیکیورٹی و اے آئی", descEn: "Artificial Intelligence, LLMs, PECA laws, and digital forensics", descUr: "مصنوعی ذہانت، پیکا ایکٹ اور ڈیجیٹل تفتیش", iconName: "Shield" },
  { id: "police_knowledge", labelEn: "Police & Security", labelUr: "پولیس و امن و امان", descEn: "Police Order 2002, CTD, FIA, investigation, and security hierarchy", descUr: "پولیس آرڈر 2002ء، سی ٹی ڈی، ایف آئی اے اور سیکیورٹی قوانین", iconName: "ShieldCheck" },
  { id: "heritage_culture", labelEn: "Heritage & Parks", labelUr: "ثقافت و قومی پارک", descEn: "UNESCO World Heritage, ancient sites, and national reserves", descUr: "یونیسکو عالمی ورثہ، تاریخی مقامات اور قومی پارکس", iconName: "MapPin" },
  { id: "everyday_knowledge", labelEn: "Everyday Knowledge", labelUr: "روزمرہ معلومات", descEn: "Essential general facts, abbreviations, units, and quiz data", descUr: "ضروری روزمرہ عمومی معلومات، مخففات اور مختصر حقائق", iconName: "HelpCircle" }
];

export const currentAffairsData: CurrentAffairsItem[] = [
  {
    id: "ca-001",
    title: "Supreme Court Practice and Procedure Act Amendments 2024–2026 Overview",
    titleUr: "سپریم کورٹ پریکٹس اینڈ پروسیجر ایکٹ کی ترامیم کا تفصیلی جائزہ",
    titleRomanUr: "Supreme Court Practice and Procedure Act Taramim Jaiza",
    category: "judiciary",
    timeframe: "daily",
    date: "2026-07-22",
    lastUpdated: "2026-07-22",
    sourceReference: "Gazette of Pakistan, Official Gazette Notification & SC Judgments",
    sourceReferenceUr: "گزٹ آف پاکستان اور سپریم کورٹ آف پاکستان سرکاری اعلامیہ",
    version: "v2.1",
    isVerifiedFact: true,
    summary: "Comprehensive study of the legislative framework governing the formation of benches, listing of cases, and exercise of suo motu powers under Article 184(3) of the Constitution of Pakistan.",
    summaryUr: "سپریم کورٹ آف پاکستان میں بینچوں کی تشکیل، مقدمات کے اندراج اور آئین کے آرٹیکل 184(3) کے تحت سوموٹو اختیارات کے استعمال کے بارے میں قانون سازی کا باضابطہ اور تعلیمی جائزہ۔",
    keyPoints: [
      "Bench formation panel consists of the Chief Justice of Pakistan and the two next senior-most judges.",
      "Right of appeal provided against orders passed under Article 184(3) within 30 days.",
      "Fixation of urgent applications within 14 working days before a constituted bench.",
      "Standardized judicial transparency aiming to eliminate unilateral decision-making in case distribution."
    ],
    keyPointsUr: [
      "بینچوں کی تشکیل کا کمیٹی پینل چیف جسٹس اور دو سینئر ترین جج صاحبان پر مشتمل ہوتا ہے۔",
      "آئین کے آرٹیکل 184(3) کے تحت دیے گئے احکامات کے خلاف 30 دن کے اندر اپیل کا حق دیا گیا ہے۔",
      "ارجنٹ درخواستوں کو 14 کاری دنوں کے اندر مقررہ بینچ کے سامنے سماعت کے لیے پیش کرنا۔",
      "کیسز کی تقسیم میں انفرادی فیصلے ختم کر کے عدالتی شفافیت قائم کی گئی۔"
    ],
    importantFacts: [
      "Enacted to structure discretionary powers under Article 184(3).",
      "Upheld by Full Court Bench as constitutionally valid legislative regulation.",
      "Requires 3-member committee approval for bench assignments."
    ],
    importantFactsUr: [
      "آرٹیکل 184(3) کے تحت اختیاراتِ تمیزی کو باضابطہ اصولوں کا پابند بنایا گیا۔",
      "فل کورٹ بینچ نے اس ایکٹ کی آئینی قانونی حیثیت کو برقرار رکھا۔",
      "بینچوں کی تشکیل کے لیے 3 رکنی ججز کمیٹی کی منظوری ضروری ہے۔"
    ],
    faqs: [
      {
        question: "Who forms judicial benches in the Supreme Court under this Act?",
        questionUr: "اس ایکٹ کے تحت سپریم کورٹ میں بینچ کون تشکیل دیتا ہے؟",
        answer: "A committee comprising the Chief Justice of Pakistan and the two next most senior Supreme Court judges decides bench compositions and case assignments.",
        answerUr: "چیف جسٹس آف پاکستان اور اگلے دو سینئر ترین سپریم کورٹ ججز کی 3 رکنی کمیٹی بینچ اور مقدمات کا تعین کرتی ہے۔"
      },
      {
        question: "Is there a right to appeal against a Suo Motu decision under Article 184(3)?",
        questionUr: "کیا آرٹیکل 184(3) کے سوموٹو فیصلے کے خلاف اپیل کا حق موجود ہے؟",
        answer: "Yes, an appeal can be filed within 30 days, which must be heard by a larger bench than the one that passed the original order.",
        answerUr: "جی ہاں، 30 دن کے اندر اپیل دائر کی جا سکتی ہے جسے اصل حکم دینے والے بینچ سے بڑے بینچ کے سامنے سماعت کے لیے پیش کیا جاتا ہے۔"
      }
    ],
    relatedTopics: ["26th Constitutional Amendment", "Article 184(3) Jurisdiction", "Supreme Court Rules 1980"],
    relatedGuideIds: ["court-process", "laws-crpc"],
    relatedStatuteIds: ["art-184-3-constitution"],
    mcqs: [
      {
        id: "mcq-ca-101",
        question: "Under the Supreme Court Practice and Procedure Act, how many members comprise the bench assignment committee?",
        questionUr: "سپریم کورٹ پریکٹس اینڈ پروسیجر ایکٹ کے تحت بینچ تشکیل دینے والی کمیٹی کتنے ارکان پر مشتمل ہوتی ہے؟",
        options: ["2 Members", "3 Members", "5 Members", "7 Members"],
        optionsUr: ["2 ارکان", "3 ارکان", "5 ارکان", "7 ارکان"],
        answerIndex: 1,
        explanation: "The committee consists of 3 members: the CJP and the 2 next senior-most judges.",
        explanationUr: "یہ کمیٹی 3 ارکان پر مشتمل ہے: چیف جسٹس اور دو سینئر ترین ججز۔"
      },
      {
        id: "mcq-ca-102",
        question: "What is the time limit for filing an appeal against an order passed under Article 184(3)?",
        questionUr: "آرٹیکل 184(3) کے تحت دیے گئے فیصلے کے خلاف اپیل دائر کرنے کی میعاد کتنی ہے؟",
        options: ["15 Days", "30 Days", "60 Days", "90 Days"],
        optionsUr: ["15 دن", "30 دن", "60 دن", "90 دن"],
        answerIndex: 1,
        explanation: "Section 5 of the Act prescribes a 30-day limitation period for filing an appeal.",
        explanationUr: "ایکٹ کی دفعہ 5 کے تحت اپیل کے لیے 30 دن کی حد مقرر کی گئی ہے۔"
      }
    ]
  },
  {
    id: "ca-002",
    title: "Punjab Police Smart Digital Policing & Special Initiative Police Stations (SIPS)",
    titleUr: "پنجاب پولیس سمارٹ ڈیجیٹل پولسنگ اور سپیشل انیشی ایٹو پولیس اسٹیشنز (SIPS)",
    titleRomanUr: "Punjab Police Smart Digital Policing aur SIPS Nizam",
    category: "police",
    timeframe: "weekly",
    date: "2026-07-18",
    lastUpdated: "2026-07-20",
    sourceReference: "Punjab Police Headquarters / PITB Digital Policing Portal",
    sourceReferenceUr: "پنجاب پولیس ہیڈ کوارٹرز و پی آئی ٹی بی ڈیجیٹل پولسنگ رپورٹس",
    version: "v1.4",
    isVerifiedFact: true,
    summary: "Educational breakdown of Special Initiative Police Stations (SIPS), Khidmat Markaz, Smart Crime Monitoring System, and E-Gadget Monitoring App deployed across Punjab districts.",
    summaryUr: "پنجاب کے تمام اضلاع میں قائم کردہ سپیشل انیشی ایٹو پولیس اسٹیشنز (SIPS)، خدمت مراکز، سمارٹ کرائم مانیٹرنگ سسٹم اور ای-گیجٹ ایپ کا تعلیمی و باضابطہ جائزہ۔",
    keyPoints: [
      "Standardization of police station front desks to separate public facilitation from custody areas.",
      "Digital integration of FIR, Zimni entries, and Evidence Tagging via Police Station Record Management System (PSRMS).",
      "Khidmat Markaz services offering 14 key citizen services including police character certificate and driving learner.",
      "Real-time surveillance with facial recognition connected to Safe City CCTVs for proclaimed offenders."
    ],
    keyPointsUr: [
      "پولیس اسٹیشنز کے فرنٹ ڈیسک کی معیاری سازی جس سے عوامی سہولت کو حوالہ جات سے الگ کیا گیا۔",
      "ایف آئی آر، ضمنی اور برآمدگیوں کا پولیس اسٹیشن ریکارڈ مینجمنٹ سسٹم (PSRMS) پر ڈیجیٹل اندراج۔",
      "خدمت مراکز کے ذریعے کریکٹر سرٹیفکیٹ اور ڈرائیونگ لائسنس سمیت 14 شہری خدمات کی فراہمی۔",
      "سیف سٹی کیمروں اور فیشل ریکگنیشن کے ذریعے اشتہاری ملزمان کی ریئل ٹائم مانیٹرنگ۔"
    ],
    importantFacts: [
      "Over 700 SIPS operational across Punjab.",
      "PSRMS handles over 500,000 electronic FIR records digitally.",
      "E-Gadget app prevents stolen mobile devices sales across phone markets."
    ],
    importantFactsUr: [
      "پنجاب بھر میں 700 سے زائد SIPS پولیس اسٹیشنز فعال ہیں۔",
      "PSRMS سسٹم 5 لاکھ سے زائد ڈیجیٹل ایف آئی آر ریکارڈ منظم کر چکا ہے۔",
      "ای-گیجٹ ایپ مسروقہ موبائل فونز کی مارکیٹ میں خریدو فروخت کو روکتی ہے۔"
    ],
    faqs: [
      {
        question: "What is the primary function of Khidmat Markaz?",
        questionUr: "پولیس خدمت مرکز کا بنیادی کام کیا ہے؟",
        answer: "To provide non-litigious public facilitation services like Character Certificates, Driving Licenses, Missing Report copies, and Tenant Verification without entering a police custody facility.",
        answerUr: "شہریوں کو پولیس تھانے جائے بغیر ڈرائیونگ لائسنس، کریکٹر سرٹیفکیٹ، کرایہ داری تصدیق اور گمشدگی رپورٹ جیسی سہولیات ایک چھت تلے فراہم کرنا۔"
      },
      {
        question: "How does PSRMS protect police investigation integrity?",
        questionUr: "پی ایس آر ایم ایس (PSRMS) تفتیش کی شفافیت کو کیسے محفوظ رکھتا ہے؟",
        answer: "It creates immutable, timestamped digital logs of FIRs, arrest entries, and investigation diaries, preventing back-dated alterations.",
        answerUr: "یہ ایف آئی آر، گرفتاری کے روزنامچے اور تفتیشی ضمنیوں کا ناقابلِ تبدیلی ڈیجیٹل ٹائم اسٹیمپ ریکارڈ محفوظ رکھتا ہے۔"
      }
    ],
    relatedTopics: ["Police Rules 1934 Chapter 22", "CRPC Section 154", "Digital Forensic Evidence"],
    relatedGuideIds: ["fir-guide", "police-investigation"],
    relatedStatuteIds: ["sec-154-crpc"],
    mcqs: [
      {
        id: "mcq-ca-201",
        question: "What software application manages electronic FIRs and daily diaries in Punjab Police?",
        questionUr: "پنجاب پولیس میں الیکٹرانک ایف آئی آر اور روزنامچہ کو کون سا سافٹ ویئر منظم کرتا ہے؟",
        options: ["PSRMS", "NADRA Verisys", "CRMS", "LIMS"],
        optionsUr: ["PSRMS", "نادرا ویری سس", "CRMS", "LIMS"],
        answerIndex: 0,
        explanation: "PSRMS stands for Police Station Record Management System developed by PITB.",
        explanationUr: "پی ایس آر ایم ایس کا مطلب پولیس اسٹیشن ریکارڈ مینجمنٹ سسٹم ہے جو پی آئی ٹی بی نے تیار کیا ہے۔"
      }
    ]
  },
  {
    id: "ca-003",
    title: "State Bank of Pakistan Interest Rate & Monetary Policy Framework 2026",
    titleUr: "اسٹیٹ بینک آف پاکستان کی مانیٹری پالیسی اور شرحِ سود کا فریم ورک",
    titleRomanUr: "State Bank of Pakistan Monetary Policy aur Monetary Rate Framework",
    category: "economy",
    timeframe: "monthly",
    date: "2026-07-10",
    lastUpdated: "2026-07-15",
    sourceReference: "State Bank of Pakistan Official Policy Statement",
    sourceReferenceUr: "اسٹیٹ بینک آف پاکستان کی رسمی پالیسی دستاویز",
    version: "v1.1",
    isVerifiedFact: true,
    summary: "Educational guide on SBP Monetary Policy Committee (MPC) functions, policy interest rate adjustments, consumer price index (CPI) inflation targeting, and foreign currency reserve management.",
    summaryUr: "اسٹیٹ بینک آف پاکستان کی مانیٹری پالیسی کمیٹی، شرحِ سود کے تعین، افراطِ زر (مہنگائی) کنٹرول اور زرِ مبادلہ کے ذخائر کے انتظام کا تعلیمی خاکہ۔",
    keyPoints: [
      "Monetary Policy Committee meets 8 times a year to decide the key policy rate.",
      "Primary objective is price stability and targeting medium-term CPI inflation.",
      "Policy rate influences commercial bank lending rates, KIBOR, and treasury bills.",
      "Autonomy of SBP strengthened under SBP Act Amendments."
    ],
    keyPointsUr: [
      "مانیٹری پالیسی کمیٹی سال میں 8 بار پالیسی شرحِ سود کا تعین کرنے کے لیے بیٹھتی ہے۔",
      "بنیادی مقصد قیمتوں کا استحکام اور درمیانی مدت کے لیے افراطِ زر کو مقررہ حد میں رکھنا ہے۔",
      "پالیسی ریٹ تجارتی بینکوں کے قرضہ جات کی شرح اور کائیبور (KIBOR) پر براہِ راست اثر انداز ہوتا ہے۔",
      "اسٹیٹ بینک ایکٹ کی ترامیم کے تحت مرکزی بینک کی خودمختاری کو مضبوط بنایا گیا۔"
    ],
    importantFacts: [
      "KIBOR (Karachi Interbank Offered Rate) serves as reference rate for commercial loans.",
      "Foreign exchange reserves maintained to cover essential import bills.",
      "Sovereign debt yields benchmarked against SBP Policy Rate."
    ],
    importantFactsUr: [
      "کائیبور تجارتی بینکوں کے صنعتی و ذاتی قرضوں کے لیے بنیاد فراہم کرتا ہے۔",
      "زرِ مبادلہ کے ذخائر ضروری در آمدی بلوں کی ادائیگی کے لیے رکھے جاتے ہیں۔",
      "حکومتی ٹی بِلز اور سُکوک کی قیمتوں کا تعاقب اسٹیٹ بینک پالیسی ریٹ سے ہوتا ہے۔"
    ],
    faqs: [
      {
        question: "What is KIBOR and why is it important?",
        questionUr: "کائیبور (KIBOR) کیا ہے اور اس کی کیا اہمیت ہے؟",
        answer: "KIBOR is the benchmark interest rate at which commercial banks lend funds to each other in Pakistan. It directly dictates monthly installments for consumer and corporate loans.",
        answerUr: "کائیبور وہ بنیادی شرح ہے جس پر تجارتی بینک ایک دوسرے کو فنڈز دیتے ہیں۔ یہ بینکنگ سیکٹر کے تمام تجارتی و ذاتی قرضوں کی قسطیں طے کرتا ہے۔"
      }
    ],
    relatedTopics: ["Inflation Indexing", "Banking Law Ordinance 1962", "Foreign Reserve Targets"],
    relatedGuideIds: ["laws-ppc"],
    relatedStatuteIds: ["sec-489f-ppc"],
    mcqs: [
      {
        id: "mcq-ca-301",
        question: "How many times a year does the SBP Monetary Policy Committee typically meet?",
        questionUr: "اسٹیٹ بینک کی مانیٹری پالیسی کمیٹی سال میں معمولاً کتنی بار اجلاس کرتی ہے؟",
        options: ["4 Times", "6 Times", "8 Times", "12 Times"],
        optionsUr: ["4 بار", "6 بار", "8 بار", "12 بار"],
        answerIndex: 2,
        explanation: "The MPC meets 8 times annually according to the SBP advance calendar.",
        explanationUr: "اسٹیٹ بینک کے پہلے سے شائع کردہ کیلنڈر کے مطابق ایم پی سی سالانہ 8 بار بیٹھتی ہے۔"
      }
    ]
  },
  {
    id: "ca-004",
    title: "National Cyber Crime Investigation Agency (NCCIA) & PECA Act Framework",
    titleUr: "نیشنل سائبر کرائم انویسٹی گیشن ایجنسی (NCCIA) اور پیکا ایکٹ کا ڈھانچہ",
    titleRomanUr: "National Cyber Crime Agency aur PECA Act Framework",
    category: "technology",
    timeframe: "daily",
    date: "2026-07-21",
    lastUpdated: "2026-07-22",
    sourceReference: "Federal Ministry of Information Technology & PECA 2016 Law Text",
    sourceReferenceUr: "وفاقی وزارتِ آئی ٹی اور پیکا 2016 قانون کی باضابطہ متن",
    version: "v2.0",
    isVerifiedFact: true,
    summary: "Detailed look at Pakistan's cybercrime prevention structure under PECA (Prevention of Electronic Crimes Act), digital fraud, identity theft, and NCCIA jurisdiction.",
    summaryUr: "پیکا ایکٹ (الیکٹرانک جرائم کی روکتھام کا قانون)، ڈیجیٹل دھوکہ دہی، کاپی رائٹ کی خلاف ورزی اور این سی سی آئی اے کے دائرہ اختیار کا باضابطہ تعلیمی جائزہ۔",
    keyPoints: [
      "NCCIA was constituted as the specialized agency dedicated exclusively to investigating electronic and online offenses.",
      "Offenses covered: Unauthorized access to critical data, identity theft, cyber harassment, financial fraud, and malware deployment.",
      "Sections 13 & 14 PECA protect citizens against electronic forgery and un-authorized issuance of SIM cards.",
      "Search and seizure of digital evidence requires strict compliance with forensic protocols and Magistrate search warrants under PECA."
    ],
    keyPointsUr: [
      "این سی سی آئی اے کو خصوصی طور پر سائبر و آن لائن جرائم کی تفتیش کے لیے قائم کیا گیا۔",
      "احاطہ شدہ جرائم: حساس ڈیٹا تک غیر مجاز رسائی، شناخت کی چوری، سائبر ہراسمنٹ، آن لائن مالیاتی فراڈ اور وائرس حملے۔",
      "پیکا کی دفعہ 13 اور 14 الیکٹرانک جعل سازی اور غیر قانونی سمز کے اجراء کے خلاف تحفظ دیتی ہیں۔",
      "ڈیجیٹل شواہد کے ضبط اور تلاشی کے لیے فارنزک پروٹوکولز اور مجسٹریٹ سے وارنٹ کا حصول لازم ہے۔"
    ],
    importantFacts: [
      "PECA Section 20 deals with offenses against dignity of natural persons.",
      "Digital evidence extracted must follow hash-value verification to be admissible in court.",
      "NCCIA operates dedicated online portal and 1991 helpline for instant complaint lodging."
    ],
    importantFactsUr: [
      "پیکا کی دفعہ 20 کسی فرد کی عزّتِ نفس کو نقصان پہنچانے کے جرائم سے متعلق ہے۔",
      "عدالت میں قابلِ قبول بنانے کے لیے ڈیجیٹل فورنزک ثبوت کا ہیش ویلیو (Hash Value) ملاپ ضروری ہے۔",
      "این سی سی آئی اے شہریوں کی سہولت کے لیے آن لائن پورٹل اور 1991 ہیلپ لائن چلاتا ہے۔"
    ],
    faqs: [
      {
        question: "Where can a citizen report online financial scams and hacked accounts in Pakistan?",
        questionUr: "پاکستان میں شہری آن لائن مالیاتی فراڈ اور ہیک شدہ اکاؤنٹس کی شکایت کہاں درج کروائیں؟",
        answer: "Complaints can be lodged directly at NCCIA reporting portals, Khidmat Markaz Cyber Desks, or helpline 1991.",
        answerUr: "شکایات این سی سی آئی اے کے پورٹل، پولیس خدمت مرکز کے سائبر ڈیسک یا 1991 ہیلپ لائن پر کی جا سکتی ہیں۔"
      }
    ],
    relatedTopics: ["Electronic Transactions Ordinance 2002", "Digital Forensic Standards", "PECA Special Courts"],
    relatedGuideIds: ["police-investigation", "laws-ppc"],
    relatedStatuteIds: ["peca-2016-sec-13"],
    mcqs: [
      {
        id: "mcq-ca-401",
        question: "Under which Act are online harassment and electronic fraud primarily penalized in Pakistan?",
        questionUr: "پاکستان میں آن لائن ہراسمنٹ اور الیکٹرانک فراڈ پر کس قانون کے تحت سزا دی جاتی ہے؟",
        options: ["PPC 1860", "PECA 2016", "CrPC 1898", "Police Order 2002"],
        optionsUr: ["تعزیراتِ پاکستان 1860", "پیکا ایکٹ 2016", "ضابطہ فوجداری 1898", "پولیس آرڈر 2002"],
        answerIndex: 1,
        explanation: "Prevention of Electronic Crimes Act (PECA) 2016 is the primary statute for cyber offenses.",
        explanationUr: "پیکا ایکٹ 2016 الیکٹرانک جرائم کے لیے بنیادی وفاقی قانون ہے۔"
      }
    ]
  },
  {
    id: "ca-005",
    title: "Pakistan Green Climate Initiative & Living Indus Project Strategy",
    titleUr: "پاکستان گرین کلائمیٹ انیشی ایٹو اور لیونگ انڈس پروجیکٹ حکمتِ عملی",
    titleRomanUr: "Pakistan Green Climate Initiative aur Living Indus Project",
    category: "environment",
    timeframe: "yearly",
    date: "2026-06-15",
    lastUpdated: "2026-07-01",
    sourceReference: "Ministry of Climate Change & UNDP Environmental Reports",
    sourceReferenceUr: "وزارتِ موسمیاتی تبدیلی و اقوامِ متحدہ کے ماحول پسندانہ رپورٹس",
    version: "v1.0",
    isVerifiedFact: true,
    summary: "Educational guide on Pakistan's climate adaptation policies, flood protection infrastructure along the River Indus basin, and carbon credit trade mechanisms.",
    summaryUr: "پاکستان کی موسمیاتی تبدیلیوں سے نپٹنے کی پالیسیوں، دریائے سندھ کے بیسن میں سیلاب سے بچاؤ کے منصوبوں اور کاربن کریڈٹ میکانزم کی تعلیمی وضاحت۔",
    keyPoints: [
      "The Living Indus Project encompasses 25 major initiatives to restore the health of the Indus River ecosystem.",
      "Focuses on mangrove restoration along the Arabian Sea coast, wetland preservation, and urban forestry.",
      "Pakistan accounts for under 1% of global greenhouse emissions yet ranks among top climate-vulnerable nations.",
      "Green Climate Fund support utilized for climate-resilient agriculture and Glacier Lake Outburst Flood (GLOF) warning systems."
    ],
    keyPointsUr: [
      "لیونگ انڈس منصوبے میں دریائے سندھ کے قدرتی ماحولیاتی نظام کی بحالی کے 25 بڑے اقدامات شامل ہیں۔",
      "ساحلی پٹی پر مینگروو کے جنگلات کی بحالی، جھیلوں کے تحفظ اور شہری شجرکاری پر توجہ۔",
      "پاکستان عالمی کاربن اخراج میں 1% سے کم حصہ دار ہے لیکن سب سے زیادہ متاثرہ ممالک میں شامل ہے۔",
      "گلیشیئر جھیلوں کے پھٹنے (GLOF) کے ابتدائی انتباہی سسٹمز کی تنصیب اور زراعت کی پائیداری۔"
    ],
    importantFacts: [
      "Living Indus initiative backed by the UN General Assembly Flagship Restoration award.",
      "Pakistan holds world records for coastal mangrove planting drives.",
      "GLOF warning stations deployed across Gilgit-Baltistan and Khyber Pakhtunkhwa."
    ],
    importantFactsUr: [
      "لیونگ انڈس انیشی ایٹو کو اقوامِ متحدہ کی جنرل اسمبلی کا اعلیٰ بحالی اعزاز ملا۔",
      "پاکستان کے پاس ساحلی مینگرووز کی شجرکاری کے عالمی ریکارڈز ہیں۔",
      "گلگت بلتستان اور کے پی کے میں گلیشیئرز کے خطرے والے علاقوں میں وارننگ اسٹیشنز فعال ہیں۔"
    ],
    faqs: [
      {
        question: "What is GLOF and why is it monitored in Northern Pakistan?",
        questionUr: "گلیکوف (GLOF) کیا ہے اور شمالی پاکستان میں اس کی نگرانی کیوں کی جاتی ہے؟",
        answer: "GLOF stands for Glacial Lake Outburst Flood. Rising temperatures cause glacial lakes to burst rapidly, requiring early warning telemetry to protect mountain communities.",
        answerUr: "گلیکوف کا مطلب گلیشیئر جھیل کا اچانک پھٹنا اور سیلاب آنا ہے۔ بڑھتے درجہ حرارت کی وجہ سے آبادیوں کو محفوظ رکھنے کے لیے پیشگی انتباہ ضروری ہے۔"
      }
    ],
    relatedTopics: ["Climate Finance", "COP Global Climate Summits", "National Disaster Management Authority (NDMA)"],
    relatedGuideIds: ["services-traffic"],
    relatedStatuteIds: ["env-protection-act"],
    mcqs: [
      {
        id: "mcq-ca-501",
        question: "What major ecosystem restoration project focuses on restoring Pakistan's primary river basin?",
        questionUr: "پاکستان کی مرکزی درِیا کے بیسن کی بحالی پر مبنی سب سے بڑا انیشی ایٹو کون سا ہے؟",
        options: ["Living Indus Project", "Green Ravi Plan", "Indus Highway Project", "Clean Water Mission"],
        optionsUr: ["لیونگ انڈس پروجیکٹ", "گرین راوی پلان", "انڈس ہائی وے پروجیکٹ", "کلین واٹر مشن"],
        answerIndex: 0,
        explanation: "Living Indus Project is Pakistan's umbrella initiative for restoring the River Indus ecosystem.",
        explanationUr: "لیونگ انڈس پروجیکٹ دریائے سندھ اور اس کے جڑے نظام کی بحالی کا بنیادی قومی منصوبہ ہے۔"
      }
    ]
  }
];

export const generalKnowledgeData: GeneralKnowledgeItem[] = [
  {
    id: "gk-001",
    title: "Constitution of Pakistan 1973: Fundamental Rights & Judicial Structure",
    titleUr: "دستورِ پاکستان 1973: بنیادی حقوق اور عدالتی ڈھانچہ",
    titleRomanUr: "Aaeen-e-Pakistan 1973 Bunyadi Huqooq aur Adalati Dhancha",
    category: "constitution",
    date: "2026-07-01",
    lastUpdated: "2026-07-15",
    lastVerifiedDate: "2026-07-20",
    sourceReference: "Official Constitution of the Islamic Republic of Pakistan (1973 Text)",
    sourceReferenceUr: "دستورِ اسلامی جمہوریہ پاکستان (1973ء متن)",
    authoritativeBody: "Ministry of Law & Justice / Supreme Court of Pakistan",
    version: "v3.0",
    isVerifiedFact: true,
    applicableScope: "Federal & All Provincial Jurisdictions, CSS / PMS / Law Syllabus",
    applicableScopeUr: "وفاقی و تمام صوبائی دائرہ اختیار، سی ایس ایس / پی ایم ایس / نالج سلیبس",
    summary: "Essential educational overview of Articles 8 to 28 of the 1973 Constitution, defining civil liberties, right to fair trial (Article 10A), freedom of speech (Article 19), and power separation.",
    summaryUr: "1973ء کے آئین کے آرٹیکل 8 سے 28 تک کا تعلیمی خاکہ جس میں شہریوں کے بنیادی حقوق، فیئر ٹرائل کا حق (آرٹیکل 10A) اور آزادیِ اظہارِ رائے شامل ہیں۔",
    didYouKnow: [
      {
        text: "The 1973 Constitution is Pakistan's first Constitution passed with unanimous consent of all political parties in the National Assembly on April 10, 1973.",
        textUr: "1973ء کا آئین پاکستان کا پہلا آئین ہے جو 10 اپریل 1973ء کو قومی اسمبلی کی تمام سیاسی جماعتوں کے متفقہ ووٹوں سے منظور ہوا۔"
      },
      {
        text: "Article 10A (Right to Fair Trial) was incorporated via the historic 18th Constitutional Amendment in 2010.",
        textUr: "آرٹیکل 10A (منصفانہ سماعت کا حق) 2010ء میں تاریخی 18ویں آئینی ترمیم کے ذریعے آئین میں شامل کیا گیا۔"
      }
    ],
    keyPoints: [
      "Passed unanimously by the National Assembly on April 10, 1973 and enforced on August 14, 1973.",
      "Articles 8–28 guarantee fundamental human rights that cannot be overridden by ordinary parliamentary law.",
      "Article 10A guarantees the fundamental right to a fair trial and due process of law.",
      "Bicameral Parliament consisting of the Senate (Upper House) and National Assembly (Lower House)."
    ],
    keyPointsUr: [
      "10 اپریل 1973 کو قومی اسمبلی سے متفقہ طور پر منظور ہوا اور 14 اگست 1973 کو نافذ العمل ہوا۔",
      "آرٹیکل 8 سے 28 تمام شہریوں کے بنیادی حقوق کی ضمانت دیتے ہیں جنہیں عام قانون سے معطّل نہیں کیا جا سکتا۔",
      "آرٹیکل 10A ہر شہری کو شفاف ٹرائل (Fair Trial) اور باقاعدہ قانونی کارروائی کا حق دیتا ہے۔",
      "دو ایوانی پارلیمنٹ یعنی سینیٹ (ایوانِ بالا) اور قومی اسمبلی (ایوانِ زیریں)۔"
    ],
    importantFacts: [
      "Drafted under the chairmanship of Abdul Hafeez Pirzada.",
      "Islamic Republic declared as state name and Islam as state religion (Article 2).",
      "Supreme Court of Pakistan stands as highest constitutional interpreter under Article 184(3)."
    ],
    importantFactsUr: [
      "عبدالحفیظ پیرزادہ کی سربراہی میں آئینی کمیٹی نے ڈرافٹ تیار کیا۔",
      "پاکستان کو اسلامی جمہوریہ اور اسلام کو مملکت کا سرکاری مذہب قرار دیا گیا (آرٹیکل 2)۔",
      "سپریم کورٹ آف پاکستان آرٹیکل 184(3) کے تحت آئین کی تعبیر و تشریح کی اعلیٰ ترین عدالت ہے۔"
    ],
    examHighlights: {
      oneLiners: [
        "Article 8 makes laws void if inconsistent with Fundamental Rights.",
        "Article 14 guarantees the Inviolability of Dignity of Man.",
        "Article 25 provides equality before law and forbids discrimination based on sex."
      ],
      oneLinersUr: [
        "آرٹیکل 8 بنیادی حقوق سے متصادم تمام قوانین کو منسوخ قرار دیتا ہے۔",
        "آرٹیکل 14 انسان کی عزت اور وقار کی حرمت کی ضمانت دیتا ہے۔",
        "آرٹیکل 25 قانون کے سامنے مساوات اور جنس کی بنیاد پر تفریق کے خاتمے کا ضامن ہے۔"
      ],
      memoryTricks: [
        "Mnemonic for Key Articles: 9 (Life), 10 (Arrest), 10A (Trial), 14 (Dignity), 19 (Speech), 25 (Equality)."
      ],
      memoryTricksUr: [
        "آرٹیکلز کی ترتیبی ترکیب: 9 (زندگی)، 10 (گرفتاری)، 10A (منصفانہ ٹرائل)، 14 (وقار)، 19 (اظہار)، 25 (مساوات)۔"
      ],
      commonMistakes: [
        "Confusing Article 184(3) Original Jurisdiction of Supreme Court with Article 199 High Court Writ Jurisdiction."
      ],
      commonMistakesUr: [
        "سپریم کورٹ کے آرٹیکل 184(3) کے ازخود نوٹس کے اختیارات کو ہائی کورٹ کے آرٹیکل 199 کے رٹ دائرہ اختیار سے خلط ملط کرنا۔"
      ]
    },
    policeLawRelevance: {
      summary: "Directly governs police arrest procedures (Article 10 requires production before magistrate within 24 hours), protection against forced confession (Article 14), and prohibition of torture under Police Rules.",
      summaryUr: "پولیس کے لیے ملزم کو 24 گھنٹے کے اندر مجسٹریٹ کے سامنے پیش کرنا (آرٹیکل 10) اور تشدد کے خلاف تحفظ (آرٹیکل 14) آئینی طور پر لازم ہے۔",
      sections: ["Article 9", "Article 10", "Article 10A", "Article 14", "Police Order 2002"]
    },
    historicalBackground: "After the 1971 crisis, Pakistan adopted a temporary Constitution in 1972 followed by the 1973 landmark draft bridging federalism and Islamic principles.",
    historicalBackgroundUr: "1971ء کے بحران کے بعد 1972ء میں عبوری آئین اور بعد ازاں 1973ء میں وفاقی و اسلامی اصولوں پر مبنی مستقل آئین نافذ ہوا۔",
    practicalImportance: "Establishes judicial review so any police action or executive order violating civil rights can be challenged in High Courts via Article 199.",
    practicalImportanceUr: "شہریوں کے حقوق کی خلاف ورزی کی صورت میں پولیس یا انتظامیہ کے اقدام کو ہائی کورٹ میں آرٹیکل 199 کے تحت چیلنج کرنے کی بنیادی ضمانت۔",
    faqs: [
      {
        question: "Which constitutional article guarantees the Right to Fair Trial in Pakistan?",
        questionUr: "پاکستان کے آئین کا کون سا آرٹیکل فیئر ٹرائل کے حق کی ضمانت دیتا ہے؟",
        answer: "Article 10A, inserted via the 18th Constitutional Amendment, guarantees due process and a fair trial for every citizen.",
        answerUr: "آرٹیکل 10A (جو 18ویں ترمیم کے تحت شامل کیا گیا) ہر شہری کے لیے قانونی اور شفاف سماعت کے حق کی ضمانت دیتا ہے۔"
      }
    ],
    relatedTopics: ["18th Amendment", "Principles of Policy", "Supreme Court Original Jurisdiction"],
    relatedGuideIds: ["court-process", "police-investigation"],
    relatedStatuteIds: ["art-10a-constitution", "art-184-3-constitution"],
    mcqs: [
      {
        id: "mcq-gk-101",
        question: "On which date was the 1973 Constitution of Pakistan formally enacted?",
        questionUr: "پاکستان کا 1973ء کا آئین باضابطہ طور پر کس تاریخ کو نافذ العمل ہوا؟",
        options: ["23 March 1973", "14 August 1973", "25 December 1973", "14 August 1974"],
        optionsUr: ["23 مارچ 1973", "14 اگست 1973", "25 دسمبر 1973", "14 اگست 1974"],
        answerIndex: 1,
        explanation: "The constitution was enforced on Pakistan's Independence Day, August 14, 1973.",
        explanationUr: "آئین پاکستان کے یومِ آزادی یعنی 14 اگست 1973ء کو نافذ کیا گیا۔"
      },
      {
        id: "mcq-gk-102",
        question: "Which Article of the 1973 Constitution provides the Right to Information?",
        questionUr: "1973ء کے آئین کا کون سا آرٹیکل معلومات تک رسائی کا حق فراہم کرتا ہے؟",
        options: ["Article 19", "Article 19A", "Article 25A", "Article 10A"],
        optionsUr: ["آرٹیکل 19", "آرٹیکل 19A", "آرٹیکل 25A", "آرٹیکل 10A"],
        answerIndex: 1,
        explanation: "Article 19A guarantees the right to access information in all matters of public importance.",
        explanationUr: "آرٹیکل 19A عوامی اہمیت کے تمام امور میں معلومات حاصل کرنے کے حق کی ضمانت دیتا ہے۔"
      }
    ]
  },
  {
    id: "gk-002",
    title: "Pakistan Geography: Rivers, Mountain Ranges, & Provinces Boundary Facts",
    titleUr: "جغرافیہ پاکستان: دریا، پہاڑی سلسلے اور صوبائی حدود کے اہم حقائق",
    titleRomanUr: "Pakistan Geography Daryaa Pahari Silsilay aur Soobai Hadood",
    category: "geography",
    date: "2026-07-02",
    lastUpdated: "2026-07-10",
    sourceReference: "Survey of Pakistan & Geological Survey Reports",
    sourceReferenceUr: "سروے آف پاکستان و جیولوجیکل سروے رپورٹس",
    version: "v2.0",
    isVerifiedFact: true,
    summary: "Educational guide on Pakistan's topography, mountain peaks (K2, Nanga Parbat), Indus River System, coastal line length, and international borders.",
    summaryUr: "پاکستان کی سطحِ زمین، دنیا کی دوسری بلند ترین چوٹی (کے ٹو)، دریائے سندھ کے نظام، ساحلی پٹی کی لمبائی اور بین الاقوامی سرحدوں پر مبنی تعلیمی مواد۔",
    keyPoints: [
      "K2 (Mount Godwin-Austen) is the world's 2nd highest peak at 8,611 meters located in the Karakoram Range.",
      "The Indus River is Pakistan's longest river, originating from Lake Mansarovar in Tibet.",
      "Pakistan shares international borders with India (Radcliffe Line/LOC), Afghanistan (Durand Line), Iran, and China.",
      "Makran coast along the Arabian Sea stretches approximately 1,046 kilometers."
    ],
    keyPointsUr: [
      "کے ٹو (K2) 8,611 میٹر بلندی کے ساتھ قراقرم کے سلسلے میں دنیا کی دوسری بلند ترین چوٹی ہے۔",
      "دریائے سندھ پاکستان کا سب سے لمبا دریا ہے جو تبت کی جھیل مانسروور سے نکلتا ہے۔",
      "پاکستان کی بین الاقوامی سرحدیں بھارت (ریڈکلف / ایل او سی)، افغانستان (ڈیورنڈ لائن)، ایران اور چین سے ملتی ہیں۔",
      "بحیرہ عرب کے ساتھ مکران ساحلی پٹی کی مجموعی لمبائی تقریباً 1,046 کلومیٹر ہے۔"
    ],
    importantFacts: [
      "Durand Line border agreement signed in 1893 between Sir Mortimer Durand and Amir Abdur Rahman.",
      "Thar Desert is the world's 9th largest subtropical desert spanning Sindh and Punjab.",
      "Nanga Parbat (8,126m) is the 9th highest mountain in the world, known as the Killer Mountain."
    ],
    importantFactsUr: [
      "ڈیورنڈ لائن سرحدی معاہدہ 1893ء میں طے پایا۔",
      "صحراۓ تھر دنیا کا 9واں بڑا ذیلی استوائی صحرا ہے جو سندھ اور پنجاب پر پھیلا ہوا ہے۔",
      "ننگا پربت (8,126 میٹر) دنیا کی نویں بلند ترین چوٹی ہے جسے قاتل پہاڑ بھی کہا جاتا ہے۔"
    ],
    faqs: [
      {
        question: "What is the total length of Pakistan's coastline along the Arabian Sea?",
        questionUr: "بحیرہ عرب کے ساتھ پاکستان کی ساحلی پٹی کی کل لمبائی کتنی ہے؟",
        answer: "Approximately 1,046 kilometers, spanning the coastal belts of Balochistan and Sindh.",
        answerUr: "تقریباً 1,046 کلومیٹر، جو بلوچستان اور سندھ کی ساحلی پٹی پر مشتمل ہے۔"
      }
    ],
    relatedTopics: ["Indus Waters Treaty 1960", "Passes of Pakistan", "Geological Zones"],
    relatedGuideIds: ["services-traffic"],
    relatedStatuteIds: [],
    mcqs: [
      {
        id: "mcq-gk-201",
        question: "What is the name of the boundary line between Pakistan and Afghanistan?",
        questionUr: "پاکستان اور افغانستان کے درمیان سرحدی لائن کا کیا نام ہے؟",
        options: ["Radcliffe Line", "Durand Line", "McMahon Line", "Line of Control"],
        optionsUr: ["ریڈکلف لائن", "ڈیورنڈ لائن", "میک موہن لائن", "لائن آف کنٹرول"],
        answerIndex: 1,
        explanation: "The Durand Line was established in 1893 as the international border.",
        explanationUr: "ڈیورنڈ لائن کو 1893ء میں بین الاقوامی سرحد کے طور پر تسلیم کیا گیا۔"
      }
    ]
  },
  {
    id: "gk-003",
    title: "United Nations (UN) & International Organizations Structural Reference",
    titleUr: "اقوامِ متحدہ (UN) اور عالمی تنظیموں کے تنظیمی ڈھانچے کے حقائق",
    titleRomanUr: "United Nations aur Aalami Tanzeemay Organizational Knowledge",
    category: "international_organizations",
    date: "2026-07-05",
    lastUpdated: "2026-07-12",
    sourceReference: "UN Charter & Official Secretariat Publications",
    sourceReferenceUr: "اقوامِ متحدہ چارٹر و باضابطہ سیکرٹریٹ دستاویزات",
    version: "v1.2",
    isVerifiedFact: true,
    summary: "Educational facts on the UN General Assembly, Security Council (UNSC) 5 permanent members, International Court of Justice (ICJ) headquarters, and multilateral forums (SAARC, SCO, OIC).",
    summaryUr: "اقوامِ متحدہ کی جنرل اسمبلی، سلامتی کونسل کے 5 مستقل ارکان، عالمی عدالتِ انصاف (ICJ) کے ہیڈکوارٹر اور بین الاقوامی بلاکس (سارک، ایس سی او، او آئی سی) کے تعلیمی حقائق۔",
    keyPoints: [
      "UN Charter signed on June 26, 1945 in San Francisco and entered into force on October 24, 1945.",
      "UN Security Council (UNSC) consists of 5 Permanent Members (P5: USA, UK, France, Russia, China) with Veto Power and 10 Non-Permanent Members.",
      "International Court of Justice (ICJ) is headquartered in The Hague, Netherlands.",
      "Organization of Islamic Cooperation (OIC) was established in 1969 with secretariat in Jeddah, Saudi Arabia."
    ],
    keyPointsUr: [
      "اقوامِ متحدہ چارٹر پر 26 جون 1945ء کو سان فرانسسکو میں دستخط ہوئے اور 24 اکتوبر 1945ء کو نافذ ہوا۔",
      "سلامتی کونسل 5 مستقل ارکان (ویٹو پاور: امریکہ، برطانیہ، فرانس، روس، چین) اور 10 غیر مستقل ارکان پر مشتمل ہے۔",
      "بین الاقوامی عدالتِ انصاف (ICJ) کا ہیڈ کوارٹر دی ہیگ (نیدرلینڈز) میں واقع ہے۔",
      "اسلامی تعاون تنظیم (OIC) 1969ء میں قائم ہوئی جس کا سیکرٹریٹ جدہ (سعودی عرب) میں ہے۔"
    ],
    importantFacts: [
      "Pakistan joined the United Nations on September 30, 1947.",
      "Shanghai Cooperation Organization (SCO) founded in 2001; Pakistan became full member in 2017.",
      "SAARC Secretariat is located in Kathmandu, Nepal."
    ],
    importantFactsUr: [
      "پاکستان نے 30 ستمبر 1947ء کو اقوامِ متحدہ میں شمولیت اختیار کی۔",
      "شنگھائی تعاون تنظیم (SCO) 2001ء میں بنی؛ پاکستان 2017ء میں مکمل رکن بنا۔",
      "سارک (SAARC) کا سیکرٹریٹ کاٹھمنڈو (نیپال) میں ہے۔"
    ],
    faqs: [
      {
        question: "Where is the headquarters of the International Court of Justice (ICJ) located?",
        questionUr: "بین الاقوامی عدالتِ انصاف (ICJ) کا ہیڈ کوارٹر کہاں ہے؟",
        answer: "In The Hague, Netherlands, situated at the Peace Palace.",
        answerUr: "دی ہیگ (نیدرلینڈز) کے پیس پیلس میں واقع ہے۔"
      }
    ],
    relatedTopics: ["UN Veto Power", "Diplomatic Immunity", "Geneva Conventions 1949"],
    relatedGuideIds: ["court-process"],
    relatedStatuteIds: [],
    mcqs: [
      {
        id: "mcq-gk-301",
        question: "On which date did Pakistan officially join the United Nations?",
        questionUr: "پاکستان نے کس تاریخ کو اقوامِ متحدہ میں باقاعدہ شمولیت اختیار کی؟",
        options: ["14 August 1947", "30 September 1947", "24 October 1947", "1 January 1948"],
        optionsUr: ["14 اگست 1947", "30 ستمبر 1947", "24 اکتوبر 1947", "1 جنوری 1948"],
        answerIndex: 1,
        explanation: "Pakistan was admitted to the UN as a full member state on September 30, 1947.",
        explanationUr: "پاکستان 30 ستمبر 1947ء کو اقوامِ متحدہ کا باقاعدہ رکن بنا۔"
      }
    ]
  },
  {
    id: "gk-004",
    title: "Islamiat & Islamic Jurisprudence (Fiqh) Foundations for Legal Studies",
    titleUr: "اسلامیات اور فقہ اسلامی کے بنیادی اصول برائے قانون و مسابقتی امتحانات",
    titleRomanUr: "Islamiat aur Fiqh-e-Islami ke Bunyadi Usool",
    category: "islamic_studies",
    date: "2026-07-08",
    lastUpdated: "2026-07-14",
    sourceReference: "Primary Islamic Legal Texts & Federal Shariat Court References",
    sourceReferenceUr: "فقہ اسلامی کی بنیادی کتب و وفاقی شرعی عدالت کے تعلیمی ماخذ",
    version: "v2.2",
    isVerifiedFact: true,
    summary: "Educational guide on primary sources of Islamic Shariah (Quran, Sunnah, Ijma, Qiyas), evolution of Hudood and Qisas laws in Pakistan's Penal Code.",
    summaryUr: "شریعتِ اسلامیہ کے چار بنیادی ماخذات (قرآن، سنت، اجماع، قیاس) اور تعزیراتِ پاکستان میں قصاص و دیت اور حدود قوانین کا باضابطہ خاکہ۔",
    keyPoints: [
      "Primary sources of Islamic Law are Quran and Sunnah; secondary sources include Ijma (Consensus) and Qiyas (Analogical deduction).",
      "Federal Shariat Court (FSC) established in 1980 under Article 203C of the Constitution of Pakistan.",
      "Qisas & Diyat Ordinance introduced into the Pakistan Penal Code (Sections 299 to 338 PPC).",
      "Offenses Against Property (Enforcement of Hudood) Ordinance 1979 regulates specific criminal thresholds."
    ],
    keyPointsUr: [
      "فقہ اسلامی کے بنیادی ماخذات قرآن اور سنت ہیں؛ ثانوی ماخذات میں اجماع اور قیاس شامل ہیں۔",
      "وفاقی شرعی عدالت (FSC) 1980ء میں آئین کے آرٹیکل 203C کے تحت قائم کی گئی۔",
      "قصاص و دیت کے قوانین کو تعزیراتِ پاکستان (دفعات 299 تا 338) میں شامل کیا گیا۔",
      "حدود آرڈیننس 1979ء کے تحت بعض مخصوص جرائم کے نصاب اور حدود کا تعیّن کیا گیا۔"
    ],
    importantFacts: [
      "Federal Shariat Court comprises up to 8 Muslim judges including the Chief Justice.",
      "Appeals from FSC decisions lie before the Shariat Appellate Bench of the Supreme Court.",
      "Diyat value is declared annually by the Federal Government based on silver weight."
    ],
    importantFactsUr: [
      "وفاقی شرعی عدالت میں چیف جسٹس سمیت 8 مسلم جج صاحبان شامل ہو سکتے ہیں۔",
      "وفاقی شرعی عدالت کے فیصلے کے خلاف اپیل سپریم کورٹ کے شریعت اپیلٹ بینچ میں ہوتی ہے۔",
      "حکومتِ پاکستان ہر سال چاندی کے مقررہ وزن کے مطابق دیت کی کم از کم رقم کا اعلان کرتی ہے۔"
    ],
    faqs: [
      {
        question: "What are the four primary and secondary sources of Islamic Jurisprudence?",
        questionUr: "اسلامی فقہ کے چار بنیادی و ثانوی ماخذ کون سے ہیں؟",
        answer: "Quran (Divine Scripture), Sunnah (Prophetic Practices), Ijma (Consensus of Scholars), and Qiyas (Analogical Reasoning).",
        answerUr: "قرآن مجید، سنتِ نبویﷺ، اجماعِ امت اور قیاس۔"
      }
    ],
    relatedTopics: ["Diyat Amount Calculation", "Article 203-D Constitution", "PPC Section 302 Qisas"],
    relatedGuideIds: ["laws-ppc", "court-process"],
    relatedStatuteIds: ["sec-302-ppc"],
    mcqs: [
      {
        id: "mcq-gk-401",
        question: "Under which Article of the Constitution of Pakistan was the Federal Shariat Court constituted?",
        questionUr: "پاکستان کے آئین کے کس آرٹیکل کے تحت وفاقی شرعی عدالت قائم کی گئی؟",
        options: ["Article 175", "Article 184", "Article 203C", "Article 212"],
        optionsUr: ["آرٹیکل 175", "آرٹیکل 184", "آرٹیکل 203C", "آرٹیکل 212"],
        answerIndex: 2,
        explanation: "Article 203C establishes the Federal Shariat Court and its composition.",
        explanationUr: "آرٹیکل 203C وفاقی شرعی عدالت کے قیام اور دائرہ اختیار کو بیان کرتا ہے۔"
      }
    ]
  },
  {
    id: "gk-005",
    title: "Computer & Information Technology Essentials for Public Service Exams",
    titleUr: "کمپیوٹر و انفارمیشن ٹیکنالوجی کے بنیادی مفاہیم برائے مسابقتی امتحانات",
    titleRomanUr: "Computer aur Information Technology Essentials",
    category: "technology",
    date: "2026-07-10",
    lastUpdated: "2026-07-16",
    sourceReference: "Federal & Provincial Public Service Commission IT Syllabi",
    sourceReferenceUr: "پبلک سروس کمیشن کے باضابطہ کمپیوٹر نصاب و گائیڈز",
    version: "v1.3",
    isVerifiedFact: true,
    summary: "Educational guide on hardware components, operating systems, networking protocols (TCP/IP, HTTP/HTTPS), cybersecurity basics, and MS Office keyboard shortcuts.",
    summaryUr: "کمپیوٹر ہاروڈویئر، آپریٹنگ سسٹمز، نیٹ ورکنگ پروٹوکولز (TCP/IP, HTTPS)، سائبر سیکورٹی کے قواعد اور شارٹ کٹ کیز کا تعلیمی جائزہ۔",
    keyPoints: [
      "CPU (Central Processing Unit) consists of ALU (Arithmetic Logic Unit) and Control Unit (CU).",
      "RAM is volatile primary memory; ROM is non-volatile permanent firmware storage.",
      "HTTPS uses SSL/TLS encryption to secure data packets over the public internet.",
      "Common shortcuts: Ctrl+C (Copy), Ctrl+V (Paste), Ctrl+Z (Undo), Ctrl+F (Find)."
    ],
    keyPointsUr: [
      "سی پی یو (CPU) کے دو اہم حصے لاجک یونٹ (ALU) اور کنٹرول یونٹ (CU) ہیں۔",
      "ریم (RAM) عارضی میموری ہے جبکہ روم (ROM) مستقل بائوس اور فرم ویئر رکھتی ہے۔",
      "ایچ ٹی ٹی پی ایس (HTTPS) ڈیٹا پیکٹس کی اینکرپشن کے لیے SSL/TLS پروٹوکول استعمال کرتا ہے۔",
      "عام شارٹ کٹس: Ctrl+C (کاپی)، Ctrl+V (پیسٹ)، Ctrl+Z (انڈو)، Ctrl+F (تلاش)۔"
    ],
    importantFacts: [
      "IPv4 addresses are 32-bit; IPv6 addresses are 128-bit.",
      "1 Gigabyte (GB) equals 1024 Megabytes (MB).",
      "Phishing is a fraudulent attempt to obtain sensitive personal data like passwords and credit card details."
    ],
    importantFactsUr: [
      "آئی پی وی 4 (IPv4) ایڈریس 32 بٹس کا ہوتا ہے؛ IPv6 ایڈریس 128 بٹس کا ہوتا ہے۔",
      "ایک گیگا بائٹ (1 GB) میں 1024 میگا بائٹس (MB) ہوتے ہیں۔",
      "فشنگ (Phishing) آن لائن دھوکہ دہی سے پاس ورڈ اور شناختی تفصیلات چوری کرنے کی کوشش ہے۔"
    ],
    faqs: [
      {
        question: "What is the key security difference between HTTP and HTTPS?",
        questionUr: "ایچ ٹی ٹی پی اور ایچ ٹی ٹی پی ایس میں بنیادی سیکیورٹی فرق کیا ہے؟",
        answer: "HTTPS encrypts communications using SSL/TLS, protecting user data from eavesdropping or tampering, whereas HTTP sends plain text.",
        answerUr: "ایچ ٹی ٹی پی ایس ایس ایس ایل اینکرپشن استعمال کرتا ہے جس سے ڈیٹا چوری نہیں ہوتا، جبکہ ایچ ٹی ٹی پی پرپلین ٹیکسٹ بھیجتا ہے۔"
      }
    ],
    relatedTopics: ["Cyber Security Standards", "PECA Digital Evidence", "Data Encryption"],
    relatedGuideIds: ["police-investigation"],
    relatedStatuteIds: ["peca-2016-sec-13"],
    mcqs: [
      {
        id: "mcq-gk-501",
        question: "How many bits are used in an IPv6 address?",
        questionUr: "آئی پی وی 6 (IPv6) ایڈریس میں کتنے بٹس ہوتے ہیں؟",
        options: ["32 Bits", "64 Bits", "128 Bits", "256 Bits"],
        optionsUr: ["32 بٹس", "64 بٹس", "128 بٹس", "256 بٹس"],
        answerIndex: 2,
        explanation: "IPv6 uses 128-bit addresses allowing a vast expansion of unique IP network addresses.",
        explanationUr: "آئی پی وی 6 میں 128 بٹس استعمال ہوتے ہیں جس سے بے شمار نیٹ ورک ایڈریس ممکن ہیں۔"
      }
    ]
  },
  ...expandedGeneralKnowledgeItems
];

// Helper search utilities for Current Affairs & GK
export function searchCurrentAffairs(query: string, lang: "en" | "ur"): CurrentAffairsItem[] {
  const normQ = normalizeUrdu(query);
  if (!normQ) return currentAffairsData;
  const fuzzyQ = normalizeUrduFuzzy(normQ);
  
  return currentAffairsData.filter(item => {
    const titleMatch = (item.title || "").toLowerCase().includes(normQ) ||
      normalizeUrdu(item.titleUr || "").includes(normQ) ||
      normalizeUrduFuzzy(item.titleUr || "").includes(fuzzyQ) ||
      (item.titleRomanUr ? item.titleRomanUr.toLowerCase().includes(normQ) : false);

    const summaryMatch = (item.summary || "").toLowerCase().includes(normQ) ||
      normalizeUrdu(item.summaryUr || "").includes(normQ);

    const categoryMatch = (item.category || "").toLowerCase().includes(normQ);

    const topicMatch = (item.relatedTopics || []).some(t =>
      (t || "").toLowerCase().includes(normQ) || normalizeUrdu(t || "").includes(normQ)
    );

    const pointMatch = (item.keyPoints || []).some(k => (k || "").toLowerCase().includes(normQ)) ||
      (item.keyPointsUr || []).some(k => normalizeUrdu(k || "").includes(normQ));
    
    return titleMatch || summaryMatch || categoryMatch || topicMatch || pointMatch;
  });
}

export function searchGeneralKnowledge(query: string, lang: "en" | "ur"): GeneralKnowledgeItem[] {
  const normQ = normalizeUrdu(query);
  if (!normQ) return generalKnowledgeData;
  const fuzzyQ = normalizeUrduFuzzy(normQ);
  
  return generalKnowledgeData.filter(item => {
    const titleMatch = (item.title || "").toLowerCase().includes(normQ) ||
      normalizeUrdu(item.titleUr || "").includes(normQ) ||
      normalizeUrduFuzzy(item.titleUr || "").includes(fuzzyQ) ||
      (item.titleRomanUr ? item.titleRomanUr.toLowerCase().includes(normQ) : false);

    const summaryMatch = (item.summary || "").toLowerCase().includes(normQ) ||
      normalizeUrdu(item.summaryUr || "").includes(normQ);

    const categoryMatch = (item.category || "").toLowerCase().includes(normQ);

    const topicMatch = (item.relatedTopics || []).some(t =>
      (t || "").toLowerCase().includes(normQ) || normalizeUrdu(t || "").includes(normQ)
    );

    const pointMatch = (item.keyPoints || []).some(k => (k || "").toLowerCase().includes(normQ)) ||
      (item.keyPointsUr || []).some(k => normalizeUrdu(k || "").includes(normQ));

    return titleMatch || summaryMatch || categoryMatch || topicMatch || pointMatch;
  });
}

export function getCurrentAffairsById(id: string): CurrentAffairsItem | undefined {
  return currentAffairsData.find(item => item.id === id);
}

export function getGeneralKnowledgeById(id: string): GeneralKnowledgeItem | undefined {
  return generalKnowledgeData.find(item => item.id === id);
}
