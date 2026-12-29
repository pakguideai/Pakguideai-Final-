import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client helper to avoid startup crashes if key is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required but not set in the secrets panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

import { guidesData } from "./src/data/guides.js";
import { legalDatabase } from "./src/data/legalDatabase.js";
import { currentAffairsData, generalKnowledgeData } from "./src/data/knowledgeBaseData.js";
import { policePracticalDocuments } from "./src/data/policePracticalData.js";
import { verifiedHelplinesData } from "./src/data/verifiedHelplinesData.js";
import { officialGovernmentApps } from "./src/data/governmentAppsData.js";
import { officialServiceGuides } from "./src/data/officialServiceGuidesData.js";
import { sampleCourtDocs } from "./src/data/courtSampleDocs.js";
import { criminalWorkflowStages } from "./src/data/criminalWorkflowData.js";

// Multi-domain intent classification helper
export interface IntentClassification {
  domains: string[];
  primaryDomain: string;
  confidenceScore: number;
}

export function detectUserIntent(query: string): IntentClassification {
  const norm = query.toLowerCase();
  const domains: Set<string> = new Set();
  
  if (/\b(ppc|penal code|302|489|420|365|376|murder|theft|fraud|chori|qatl|saza|تعزیرات|قتل|چوری|سزا|دھوکہ)\b/i.test(norm)) {
    domains.add("PPC");
    domains.add("Laws");
  }
  if (/\b(crpc|criminal procedure|154|155|173|497|498|161|164|107|151|144|bail|zamanat|remand|challan|zimni|ضابطہ|فوجداری|ضمانت|ریمانڈ|چالان|ضمنی)\b/i.test(norm)) {
    domains.add("CrPC");
    domains.add("Laws");
  }
  if (/\b(qanun-e-shahadat|shahadat|witness|evidence|article 164|article 71|dying declaration|gawahi|گواہی|شہادت|قانون شہادت)\b/i.test(norm)) {
    domains.add("Qanun-e-Shahadat");
    domains.add("Laws");
  }
  if (/\b(constitution|article 10|article 9|article 14|fundamental rights|supreme court|high court|aayeena|aain|آئین|حقوق)\b/i.test(norm)) {
    domains.add("Constitution");
    domains.add("Laws");
  }
  if (/\b(fir|f\.i\.r|report|thana|police station|sho|complaint|parcha|ایف آئی آر|تھانہ|پرچہ|شکایت)\b/i.test(norm)) {
    domains.add("FIR");
    domains.add("Police Practical");
  }
  if (/\b(zimni|inspection note|case diary|sop|police register|police practical|checkpoint|naka|search|chhaapa|تفتيش|ضمنی|پولیس عملی)\b/i.test(norm)) {
    domains.add("Police Practical");
    domains.add("Investigation");
  }
  if (/\b(investigation|tafteesh|crime scene|forensic|post mortem|inquest|challan|remand|تفتیش|کرائم سین|پوسٹ مارٹم)\b/i.test(norm)) {
    domains.add("Investigation");
    domains.add("Police Practical");
  }
  if (/\b(court|trial|magistrate|sessions court|prosecutor|defense lawyer|appeal|revision|judgment|summary trial|عدالت|ٹرائل|جج|سماعت|وکیل|اپیل)\b/i.test(norm)) {
    domains.add("Court Procedures");
  }
  if (/\b(cnic|nadra|passport|license|licence|domicile|b-form|frc|smart card|driving|vehicle|fard|registry|نادرا|شناختی کارڈ|پاسپورٹ|لائسنس|ڈومیسائل|بی فارم|فرد)\b/i.test(norm)) {
    domains.add("Government Services");
  }
  if (/\b(app|application|mobile app|pukar 15|safe city|pm portal|lisms|dlims|e-khidmat|اپلیکیشن|ایپ)\b/i.test(norm)) {
    domains.add("Official Apps");
    domains.add("Government Services");
  }
  if (/\b(helpline|emergency number|call 15|1124|1099|1717|1122|1094|contact number|ہیلپ لائن|ایمرجنسی نمبر)\b/i.test(norm)) {
    domains.add("Helplines");
    domains.add("Government Services");
  }
  if (/\b(general knowledge|gk|history|geography|pakistan affairs|world affairs|islamic studies|heritage|unesco|climate|معلومات عامہ|پاکستان افیئرز|تاریخ)\b/i.test(norm)) {
    domains.add("General Knowledge");
  }
  if (/\b(current affairs|ca|news|recent|cpec|gdp|election|policy|summit|حالات حاضرہ|خبریں|معاہدہ)\b/i.test(norm)) {
    domains.add("Current Affairs");
  }
  if (/\b(css|pms|ppsc|fpsc|law gat|exam|preparation|mcq|syllabus|امتحان|ٹیسٹ|سی ایس ایس)\b/i.test(norm)) {
    domains.add("Exams");
  }

  const domainList = Array.from(domains);
  if (domainList.length === 0) {
    domainList.push("General Knowledge");
  } else if (domainList.length > 2) {
    domainList.push("Mixed Queries");
  }

  const primaryDomain = domainList[0] || "General Knowledge";
  const confidenceScore = domainList.length > 1 ? 0.95 : 0.88;

  return {
    domains: domainList,
    primaryDomain,
    confidenceScore
  };
}

// Synonym dictionary to expand queries for Urdu and Roman Urdu terms
const keywordSynonyms: { [key: string]: string[] } = {
  "fir-guide": ["fir", "f.i.r", "report", "police station", "thana", "sho", "complaint", "ایف آئی آر", "رپورٹ", "تھانہ", "شکایت"],
  "police-investigation": ["investigation", "challan", "zimni", "remand", "physical remand", "judicial remand", "تفتیش", "چالان", "ضمنی", "ریمانڈ"],
  "arrest": ["arrest", "giraftar", "giraftari", "rights upon arrest", "warrant", "article 10", "section 54", "گرفتار", "گرفتاری", "وارنٹ", "حقوق"],
  "bail": ["bail", "zamanat", "zamanat nama", "pre-arrest", "post-arrest", "transit bail", "surety", "ضمانت", "مچلکہ", "قبل از گرفتاری"],
  "court-process": ["court", "trial", "trial phase", "judge", "magistrate", "prosecutor", "defense lawyer", "evidence", "prosecution evidence", "examination in chief", "cross examination", "re examination", "judgment", "appeal", "cognizance", "charge", "framing of charge", "fard e jurm", "fard-e-jurm", "section 190", "section 221", "section 242", "section 265-d", "section 265-f", "section 342", "section 340", "342 crpc", "340(2) crpc", "statement of accused", "defence evidence", "defence witness", "alibi", "article 11 qso", "bayan e mulzim", "article 132", "article 140", "190 crpc", "221 crpc", "242 crpc", "265d crpc", "265f crpc", "عدالت", "مقدمہ", "جج", "سماعت", "اپیل", "ادراک", "فرد جرم", "الزام", "استغاثہ", "شهادت", "جرح", "بیان ملزم", "دفاعی شہادت", "علیبی"],
  "laws-crpc": ["crpc", "procedure", "criminal procedure", "section 144", "section 103", "section 190", "section 173", "section 221", "section 242", "section 265-d", "section 265-f", "section 342", "section 340", "article 11", "article 132", "article 140", "qanun-e-shahadat", "qso 1984", "فرد جرم", "استغاثہ کی شہادت", "بیان ملزم", "دفاعی شہادت", "ضابطہ فوجداری"],
  "laws-ppc": ["ppc", "penal code", "punishment", "murder", "theft", "fraud", "section 302", "section 420", "section 489-f", "bounced cheque", "تعزیرات پاکستان", "سزا", "قتل", "چوری", "دھوکہ", "باؤنس"],
  "laws-family": ["family", "marriage", "divorce", "nikah", "nikahnama", "talaq", "khula", "custody", "maintenance", "mehr", "شادی", "طلاق", "خلع", "حق مہر", "نکاح", "نکاح نامہ", "بچے", "نگہداشت"],
  "services-nadra": ["nadra", "cnic", "frc", "shanaxti card", "birth certificate", "correction", "identity", "نادرا", "شناختی کارڈ", "پیدائشی سرٹیفکیٹ", "درستگی"],
  "services-passport": ["passport", "e-passport", "travel document", "minor passport", "پاسپورٹ", "سفر"],
  "services-licence": ["licence", "license", "driving licence", "learner", "driving test", "lisms", "ڈرائیونگ لائسنس", "لرنر"],
  "services-traffic": ["traffic", "challan", "e-challan", "speed limit", "motorway", "130", "ٹریفک", "چالان", "موٹروے"]
};

// In-memory cache for RAG search results to ensure high performance
const ragQueryCache = new Map<string, any>();
const MAX_CACHE_SIZE = 200;

// Query normalization & expansion helper for abbreviations and common typos
function normalizeAndExpandQuery(query: string): string {
  let norm = query.toLowerCase().trim();
  
  // Clean up punctuation in common abbreviations
  norm = norm.replace(/\bf\.i\.r\.?\b/g, "fir");
  norm = norm.replace(/\bc\.r\.p\.c\.?\b/g, "crpc");
  norm = norm.replace(/\bp\.p\.c\.?\b/g, "ppc");
  norm = norm.replace(/\bq\.s\.o\.?\b/g, "qso qanun-e-shahadat");
  norm = norm.replace(/\bzimanat\b/g, "zamanat bail");
  norm = norm.replace(/\btaftish\b/g, "tafteesh investigation");
  norm = norm.replace(/\bcalan\b/g, "challan");
  norm = norm.replace(/\bgiraftary\b/g, "giraftari arrest");
  
  return norm;
}

// Search helper to find relevant guides & statutes across ALL PakGuide data repositories for RAG
function searchKnowledgeBase(query: string) {
  const normalized = normalizeAndExpandQuery(query);
  
  // Return cached result if available
  if (ragQueryCache.has(normalized)) {
    return ragQueryCache.get(normalized);
  }

  const matchedGuides: typeof guidesData = [];
  const matchedStatutes: typeof legalDatabase = [];

  // 1. Synonym expansions for guides
  const guideScores: { [key: string]: number } = {};
  guidesData.forEach(g => {
    guideScores[g.id] = 0;
    
    if (g.title.toLowerCase().includes(normalized)) guideScores[g.id] += 15;
    if (g.shortDesc.toLowerCase().includes(normalized)) guideScores[g.id] += 8;

    const synonyms = keywordSynonyms[g.id] || [];
    synonyms.forEach(syn => {
      if (normalized.includes(syn)) {
        guideScores[g.id] += 10;
      }
    });

    g.sections.forEach(s => {
      if (s.title.toLowerCase().includes(normalized)) guideScores[g.id] += 5;
      if (s.content.toLowerCase().includes(normalized)) guideScores[g.id] += 3;
    });

    g.faqs.forEach(f => {
      if (f.question.toLowerCase().includes(normalized)) guideScores[g.id] += 5;
      if (f.answer.toLowerCase().includes(normalized)) guideScores[g.id] += 2;
    });
  });

  Object.keys(guideScores).forEach(id => {
    if (guideScores[id] > 0) {
      const guide = guidesData.find(g => g.id === id);
      if (guide) matchedGuides.push(guide);
    }
  });

  matchedGuides.sort((a, b) => (guideScores[b.id] || 0) - (guideScores[a.id] || 0));

  // 2. Statute matching
  const numMatch = normalized.match(/\b\d+(-\w+)?\b/);
  const matchedNumber = numMatch ? numMatch[0] : null;

  legalDatabase.forEach(s => {
    let score = 0;
    if (matchedNumber && s.section.toLowerCase().includes(matchedNumber)) {
      score += 25;
    }
    if (s.title.toLowerCase().includes(normalized)) score += 12;
    if (s.description.toLowerCase().includes(normalized)) score += 6;
    if (s.detailedContent?.toLowerCase().includes(normalized)) score += 3;

    if (score > 0) {
      matchedStatutes.push({ ...s, score } as any);
    }
  });

  matchedStatutes.sort((a: any, b: any) => b.score - a.score);

  // 3. Police Practical Documents matching
  const matchedPolicePractical = policePracticalDocuments.filter(doc =>
    doc.title.toLowerCase().includes(normalized) ||
    doc.purpose.toLowerCase().includes(normalized) ||
    doc.category.toLowerCase().includes(normalized) ||
    (doc.titleUr && doc.titleUr.includes(normalized))
  );

  // 4. Verified Helplines matching
  const matchedHelplines = verifiedHelplinesData.filter(h =>
    h.departmentEn.toLowerCase().includes(normalized) ||
    h.departmentUr.includes(normalized) ||
    h.purposeEn.toLowerCase().includes(normalized) ||
    h.officialNumber.includes(normalized)
  );

  // 5. Official Government Apps matching
  const matchedApps = officialGovernmentApps.filter(app =>
    app.nameEn.toLowerCase().includes(normalized) ||
    app.nameUr.includes(normalized) ||
    app.purposeEn.toLowerCase().includes(normalized) ||
    app.category.toLowerCase().includes(normalized)
  );

  // 6. Official Public Service Guides matching
  const matchedServiceGuides = officialServiceGuides.filter(sg =>
    sg.titleEn.toLowerCase().includes(normalized) ||
    sg.titleUr.includes(normalized) ||
    sg.shortSummaryEn.toLowerCase().includes(normalized)
  );

  // 7. Court Sample Docs & Criminal Workflow matching
  const matchedCourtDocs = sampleCourtDocs.filter(doc =>
    doc.titleEn.toLowerCase().includes(normalized) ||
    doc.titleUr.includes(normalized) ||
    doc.descriptionEn.toLowerCase().includes(normalized) ||
    doc.applicableLaw.toLowerCase().includes(normalized)
  );

  const matchedWorkflowStages = criminalWorkflowStages.filter(stage =>
    stage.titleEn.toLowerCase().includes(normalized) ||
    stage.titleUr.includes(normalized) ||
    stage.purposeEn.toLowerCase().includes(normalized) ||
    stage.sectionRef.toLowerCase().includes(normalized)
  );

  // 8. Current Affairs matching
  const matchedCa = currentAffairsData.filter(item => 
    item.title.toLowerCase().includes(normalized) ||
    item.summary.toLowerCase().includes(normalized) ||
    item.relatedTopics.some(t => t.toLowerCase().includes(normalized))
  );

  // 9. General Knowledge matching
  const matchedGk = generalKnowledgeData.filter(item =>
    item.title.toLowerCase().includes(normalized) ||
    item.summary.toLowerCase().includes(normalized) ||
    item.relatedTopics.some(t => t.toLowerCase().includes(normalized))
  );

  // Cross-module automatic linking for comprehensive multi-domain RAG retrieval
  const isCriminalOrPoliceQuery = matchedStatutes.some(s => s.type === "ppc" || s.type === "crpc") || 
    matchedGuides.some(g => g.parentSection === "police") || 
    matchedPolicePractical.length > 0;

  if (isCriminalOrPoliceQuery) {
    // Ensure core CrPC/QSO procedural sections (FIR 154, Remand 167, Challan 173, Cognizance 190, Charge 221/242/265-D, Evidence 265-F / Art 132/140, Judgment 366/367/382-B, Appeal/Revision 408/410/417/423/426/435/439, Bail 497/498) are included in RAG context
    legalDatabase.forEach(s => {
      if ((s.section === "154" || s.section === "497" || s.section === "498" || s.section === "167" || s.section === "173" || s.section.includes("190") || s.section.includes("221") || s.section.includes("242") || s.section.includes("265") || s.section.includes("366") || s.section.includes("367") || s.section.includes("382") || s.section.includes("408") || s.section.includes("410") || s.section.includes("417") || s.section.includes("423") || s.section.includes("426") || s.section.includes("435") || s.section.includes("439") || s.section.includes("132") || s.section.includes("140")) && !matchedStatutes.some(m => m.id === s.id)) {
        matchedStatutes.push({ ...s, score: 5 } as any);
      }
    });

    // Ensure emergency helpline (15) is included
    if (!matchedHelplines.some(h => h.officialNumber === "15")) {
      const pukar15 = verifiedHelplinesData.find(h => h.officialNumber === "15");
      if (pukar15) matchedHelplines.push(pukar15);
    }
  }

  const result = {
    guides: matchedGuides.slice(0, 4),
    statutes: matchedStatutes.slice(0, 6),
    policePractical: matchedPolicePractical.slice(0, 4),
    helplines: matchedHelplines.slice(0, 3),
    officialApps: matchedApps.slice(0, 3),
    serviceGuides: matchedServiceGuides.slice(0, 3),
    courtDocs: matchedCourtDocs.slice(0, 3),
    workflowStages: matchedWorkflowStages.slice(0, 4),
    currentAffairs: matchedCa.slice(0, 2),
    generalKnowledge: matchedGk.slice(0, 2)
  };

  if (ragQueryCache.size >= MAX_CACHE_SIZE) {
    const firstKey = ragQueryCache.keys().next().value;
    if (firstKey) ragQueryCache.delete(firstKey);
  }
  ragQueryCache.set(normalized, result);

  return result;
}

function determineSourceConfidence(ragData: ReturnType<typeof searchKnowledgeBase>) {
  const { statutes, guides, helplines, officialApps, policePractical, serviceGuides } = ragData;
  if (statutes.length > 0 || helplines.length > 0 || officialApps.length > 0 || serviceGuides.length > 0) {
    return {
      level: "verified_official",
      labelEn: "Verified Official Source (PPC/CrPC & Govt Records)",
      labelUr: "تصدیق شدہ سرکاری قوانین و ڈیٹا بیس",
      badgeColor: "emerald"
    };
  }
  if (guides.length > 0 || policePractical.length > 0) {
    return {
      level: "verified_educational",
      labelEn: "Verified Educational Guide & SOP",
      labelUr: "تصدیق شدہ تعلیمی گائیڈ و طریقہ کار",
      badgeColor: "blue"
    };
  }
  return {
    level: "general_educational",
    labelEn: "General Educational Legal Principles",
    labelUr: "عمومی تعلیمی و قانونی رہنمائی",
    badgeColor: "amber"
  };
}

// Helper function to build high-quality structured fallback response if Gemini API fails or times out
function buildLocalFallbackResponse(userQuery: string, ragData: ReturnType<typeof searchKnowledgeBase>) {
  const { guides, statutes, policePractical, helplines, officialApps, serviceGuides, courtDocs, currentAffairs, generalKnowledge } = ragData;
  const intent = detectUserIntent(userQuery);
  const confidence = determineSourceConfidence(ragData);
  const isUrdu = /[\u0600-\u06FF]/.test(userQuery);

  let title = isUrdu ? "پاک گائیڈ قانونی اور شہری معلومات" : "PakGuide Legal & Procedural Reference";
  let shortDirectAnswer = isUrdu
    ? "پاک گائیڈ کے ڈیٹا بیس سے آپ کے سوال کے مطابق تصدیق شدہ پاکستانی قانونی معلومات درج ذیل ہیں۔"
    : "Based on PakGuide's verified legal repository and official Pakistani procedures, here is the relevant guidance for your query.";

  const importantPoints: string[] = [];
  const nextSteps: string[] = [];
  const references: { statute: string; context: string; statuteId?: string }[] = [];
  const suggestedGuideIds: string[] = [];

  const recommendations = {
    laws: [] as any[],
    guides: [] as any[],
    policePractical: [] as any[],
    governmentServices: [] as any[],
    helplines: [] as any[],
    courtProcedures: [] as any[],
    knowledge: [] as any[]
  };

  if (guides.length > 0) {
    const topGuide = guides[0];
    title = topGuide.title;
    shortDirectAnswer = topGuide.shortDesc;
    guides.forEach(g => {
      suggestedGuideIds.push(g.id);
      recommendations.guides.push({ id: g.id, title: g.title, category: g.category });
    });

    topGuide.sections.slice(0, 3).forEach(s => {
      importantPoints.push(`${s.title}: ${s.content.length > 180 ? s.content.substring(0, 180) + '...' : s.content}`);
    });

    if (topGuide.steps && topGuide.steps.length > 0) {
      topGuide.steps.slice(0, 4).forEach(st => {
        nextSteps.push(`${st.title}: ${st.desc}`);
      });
    }
  }

  if (statutes.length > 0) {
    statutes.slice(0, 3).forEach(s => {
      references.push({
        statute: `${s.section} (${s.actName || "Pakistani Law"})`,
        context: s.description || s.title,
        statuteId: s.id
      });
      recommendations.laws.push({
        id: s.id,
        title: s.title,
        section: s.section,
        type: s.type
      });
      if (importantPoints.length < 5) {
        importantPoints.push(`${s.section} - ${s.title}: ${s.description}`);
      }
    });
  }

  if (policePractical.length > 0) {
    policePractical.forEach(p => {
      recommendations.policePractical.push({
        id: p.id,
        title: p.title,
        category: p.category
      });
    });
  }

  if (helplines.length > 0) {
    helplines.forEach(h => {
      recommendations.helplines.push({
        id: h.id,
        department: h.departmentEn,
        number: h.officialNumber
      });
    });
  }

  if (officialApps.length > 0) {
    officialApps.forEach(a => {
      recommendations.governmentServices.push({
        id: a.id,
        title: a.nameEn,
        type: 'app'
      });
    });
  }

  if (serviceGuides.length > 0) {
    serviceGuides.forEach(sg => {
      recommendations.governmentServices.push({
        id: sg.id,
        title: sg.titleEn,
        type: 'guide'
      });
    });
  }

  if (courtDocs.length > 0) {
    courtDocs.forEach(cd => {
      recommendations.courtProcedures.push({
        id: cd.id,
        title: cd.titleEn,
        type: cd.category
      });
    });
  }

  if (currentAffairs.length > 0) {
    currentAffairs.forEach(ca => {
      recommendations.knowledge.push({
        id: ca.id,
        title: ca.title,
        category: 'ca'
      });
    });
  }

  if (generalKnowledge.length > 0) {
    generalKnowledge.forEach(gk => {
      recommendations.knowledge.push({
        id: gk.id,
        title: gk.title,
        category: 'gk'
      });
    });
  }

  if (importantPoints.length === 0) {
    importantPoints.push(
      isUrdu
        ? "تفصیلی معلومات کے لیے متعلقہ پولیس اسٹیشن یا قانونی ماہر سے رابطہ کریں۔"
        : "For detailed assistance, consult a licensed advocate or visit the relevant department portal."
    );
  }

  if (nextSteps.length === 0) {
    nextSteps.push(
      isUrdu ? "سرکاری ہیلپ لائن 15 یا متعلقہ پورٹل گائیڈ دیکھیں" : "Contact Official Emergency Helpline 15 or review related portal guides."
    );
  }

  const timeline: { stepNumber: number; title: string; description: string }[] = [];
  if (ragData.workflowStages.length > 0) {
    ragData.workflowStages.forEach((ws, idx) => {
      timeline.push({
        stepNumber: idx + 1,
        title: isUrdu ? ws.titleUr : ws.titleEn,
        description: isUrdu ? ws.purposeUr : ws.purposeEn
      });
    });
  } else if (nextSteps.length > 0) {
    nextSteps.forEach((ns, idx) => {
      const parts = ns.split(":");
      timeline.push({
        stepNumber: idx + 1,
        title: parts[0]?.trim() || (isUrdu ? `مرحلہ ${idx + 1}` : `Step ${idx + 1}`),
        description: parts.slice(1).join(":").trim() || ns
      });
    });
  }

  return {
    title,
    detectedDomains: intent.domains,
    primaryDomain: intent.primaryDomain,
    sourceConfidence: confidence,
    shortDirectAnswer,
    importantPoints,
    nextSteps,
    answer: `${shortDirectAnswer}\n\n${importantPoints.join("\n\n")}`,
    officialSource: "PakGuide Official Legal Knowledge Base / Police Helpline 15",
    educationalDisclaimer: isUrdu
      ? "یہ جواب خودکار تعلیمی ریکارڈ سے تیار کیا گیا ہے۔ باضابطہ قانونی کارروائی کے لیے وکیل سے مشورہ کریں۔"
      : "This response is compiled from PakGuide educational legal records. For official legal representation, consult a licensed advocate.",
    timeline,
    references,
    relatedRecommendations: recommendations,
    suggestedGuideIds: Array.from(new Set(suggestedGuideIds)).slice(0, 3),
    followUpQuestions: isUrdu
      ? ["ایف آئی آر کا طریقہ کار کیا ہے؟", "ضمانت کی درخواست کیسے دیں؟", "نادرا شناختی کارڈ میں تبدیلی کے کیا قواعد ہیں؟"]
      : ["What are my rights if police arrest me?", "How do I file an FIR and obtain a copy?", "What is the procedure for pre-arrest bail?"]
  };
}

// AI Legal Assistant API Route
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "Invalid request payload. 'messages' array is required." });
      return;
    }

    const ai = getGeminiClient();

    // Extract last user query
    const lastUserMsg = messages[messages.length - 1];
    const userQuery = lastUserMsg ? lastUserMsg.content : "";

    // 1. Detect Intent Domains
    const intent = detectUserIntent(userQuery);

    // 2. Query offline RAG search
    const ragData = searchKnowledgeBase(userQuery);
    const confidence = determineSourceConfidence(ragData);

    // 3. Build context string
    let contextStr = `=== DETECTED INTENT DOMAINS ===\nPrimary Domain: ${intent.primaryDomain}\nDomains: ${intent.domains.join(", ")}\n\n`;

    if (ragData.statutes.length > 0) {
      contextStr += "=== RELEVANT STATUTES (PPC / CrPC / Laws) ===\n";
      ragData.statutes.forEach(s => {
        contextStr += `Statute ID: ${s.id} | Section: ${s.section} - ${s.title} (${s.type.toUpperCase()})\n`;
        contextStr += `Act: ${s.actName}\n`;
        if (s.purpose) contextStr += `Purpose: ${s.purpose}\n`;
        contextStr += `Description: ${s.description}\n`;
        if (s.punishment) contextStr += `Punishment: ${s.punishment}\n`;
        if (s.detailedContent) contextStr += `Details: ${s.detailedContent}\n\n`;
      });
    }

    if (ragData.guides.length > 0) {
      contextStr += "=== RELEVANT PORTAL GUIDES ===\n";
      ragData.guides.forEach(g => {
        contextStr += `Guide ID: ${g.id} | Title: ${g.title}\nDescription: ${g.shortDesc}\n`;
        g.sections.forEach(s => {
          contextStr += `- Section: ${s.title}: ${s.content}\n`;
        });
        if (g.steps && g.steps.length > 0) {
          contextStr += `- Steps:\n`;
          g.steps.forEach((step, idx) => {
            contextStr += `  ${idx + 1}. ${step.title}: ${step.desc}\n`;
          });
        }
        contextStr += "\n";
      });
    }

    if (ragData.policePractical.length > 0) {
      contextStr += "=== RELEVANT POLICE PRACTICAL SOPs & SAMPLE DOCS ===\n";
      ragData.policePractical.forEach(p => {
        contextStr += `Doc ID: ${p.id} | Title: ${p.title} (${p.category})\nPurpose: ${p.purpose}\n\n`;
      });
    }

    if (ragData.helplines.length > 0) {
      contextStr += "=== RELEVANT VERIFIED HELPLINES ===\n";
      ragData.helplines.forEach(h => {
        contextStr += `Helpline ID: ${h.id} | Dept: ${h.departmentEn} (${h.officialNumber})\nPurpose: ${h.purposeEn}\n\n`;
      });
    }

    if (ragData.officialApps.length > 0) {
      contextStr += "=== RELEVANT OFFICIAL GOVERNMENT APPS ===\n";
      ragData.officialApps.forEach(a => {
        contextStr += `App ID: ${a.id} | Name: ${a.nameEn}\nPurpose: ${a.purposeEn}\n\n`;
      });
    }

    if (ragData.courtDocs.length > 0 || ragData.workflowStages.length > 0) {
      contextStr += "=== RELEVANT COURT PROCEDURES & TRIAL STAGES ===\n";
      ragData.courtDocs.forEach(cd => {
        contextStr += `Court Doc ID: ${cd.id} | Title: ${cd.titleEn} (${cd.applicableLaw})\nDescription: ${cd.descriptionEn}\n\n`;
      });
      ragData.workflowStages.forEach(ws => {
        contextStr += `Workflow Stage: ${ws.titleEn} (${ws.sectionRef})\nPurpose: ${ws.purposeEn}\n\n`;
      });
    }

    if (ragData.currentAffairs.length > 0 || ragData.generalKnowledge.length > 0) {
      contextStr += "=== RELEVANT GENERAL KNOWLEDGE & CURRENT AFFAIRS ===\n";
      ragData.currentAffairs.forEach(ca => {
        contextStr += `CA ID: ${ca.id} | Title: ${ca.title}\nSummary: ${ca.summary}\n\n`;
      });
      ragData.generalKnowledge.forEach(gk => {
        contextStr += `GK ID: ${gk.id} | Title: ${gk.title}\nSummary: ${gk.summary}\n\n`;
      });
    }

    // Build clean contents history ensuring it starts with 'user' and alternates roles
    const cleanedContents: { role: "user" | "model"; parts: { text: string }[] }[] = [];

    let startIndex = 0;
    while (startIndex < messages.length && messages[startIndex].role === "model") {
      startIndex++;
    }

    const conversationHistory = messages.slice(startIndex, -1);
    for (const msg of conversationHistory) {
      let text = msg.content;
      if (msg.role === "model") {
        try {
          let trimmed = text.trim();
          if (trimmed.startsWith("```")) {
            trimmed = trimmed.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
          }
          const parsed = JSON.parse(trimmed);
          if (parsed && typeof parsed === "object") {
            text = parsed.shortDirectAnswer || parsed.answer || parsed.title || text;
          }
        } catch (e) {
          // Keep raw text if not JSON
        }
      }

      const currentRole = msg.role === "user" ? "user" : "model";
      const lastItem = cleanedContents.length > 0 ? cleanedContents[cleanedContents.length - 1] : null;

      if (lastItem && lastItem.role === currentRole) {
        lastItem.parts[0].text += `\n${text}`;
      } else {
        cleanedContents.push({
          role: currentRole,
          parts: [{ text }]
        });
      }
    }

    cleanedContents.push({
      role: "user",
      parts: [
        {
          text: `Verified PakGuide Database Context:\n${contextStr}\n\nUser Question:\n${userQuery}`
        }
      ]
    });

    const systemInstruction = `You are 'PakGuide AI Recommendation & Context Engine', a unified intelligent decision layer for Pakistan's legal, police, judicial, government service, and educational platform.

CONVERSATION CONTEXT ENGINE:
- Maintain strict continuity across turns. Use preceding conversation history to resolve follow-up questions (e.g. "what is the punishment for this?" -> inspect previous user/assistant turn to locate section/crime).
- Avoid repeating previous explanations or re-introducing yourself.
- Detect topic shifts naturally and adapt context smoothly without losing pertinent background.

MODE INTELLIGENCE:
- Determine active operational mode: 'learning' (for students, candidates preparing for CSS/PMS/Police/Law GAT exams or general study) vs 'professional' (for practical legal, police, judicial, or citizen procedures).
- In 'professional' mode: Prioritize Official Statutory Laws, Police Rules, Court Workflows, Practical SOPs, and Actionable Steps.
- In 'learning' mode: Include a 'learningPack' containing Related Study Topics, Practice MCQs, Quick Revision summary points, Important Concepts, and Common Legal/Procedural Mistakes.

INTELLIGENT DECISION FLOW & RESPONSE PRIORITY:
Always answer in this strict order:
1. Verified Internal Knowledge (Facts & SOPs from PakGuide Database Context)
2. Official Legal References (PPC, CrPC, Qanun-e-Shahadat, Constitution citations)
3. Official Government Information (Official Apps, Helplines, Citizen Portals)
4. Educational AI Explanation

CRITICAL DIRECTIVES:
1. SMART INTENT DETECTION: Classify the query into relevant domains: Laws, PPC, CrPC, Qanun-e-Shahadat, Constitution, Police Practical, Investigation, FIR, Court Procedures, Government Services, Official Apps, Helplines, General Knowledge, Current Affairs, Exams, Mixed Queries. Set 'detectedDomains', 'primaryDomain', and 'mode' ('learning' | 'professional').
2. MULTI-MODULE SYNTHESIS: Seamlessly combine statutory law, police SOP, court procedure, evidence requirements, and emergency helplines into one structured response without duplication.
3. INTERNAL KNOWLEDGE BASE PRIORITIZATION: Use the provided PakGuide Database Context as your absolute primary knowledge source.
4. ABSOLUTELY NO FABRICATED LEGAL CITATIONS: Never invent laws, section numbers, punishments, or statistics.
5. SOURCE CONFIDENCE: Set 'sourceConfidence' object with level ('verified_official', 'verified_educational', or 'general_educational'), labelEn, labelUr, and badgeColor.
6. SMART RECOMMENDATIONS ENGINE: Populate 'relatedRecommendations' with matching items from the context or platform. Deduplicate by ID and ensure 100% domain relevance.
7. STRICT MULTILINGUAL SUPPORT: Detect query script (Urdu script, Roman Urdu, English) and return ALL response fields in the corresponding language cleanly.
8. LEARNING PACK: When in learning mode or study context, populate 'learningPack' with quickRevision, importantConcepts, commonMistakes, practiceMcqs, and relatedTopics.
9. ACTIONABLE NEXT STEPS & TIMELINE: Provide practical steps for citizens/officers and step-by-step procedure timeline when applicable.
10. INTELLIGENT FOLLOW-UP QUESTIONS: Provide 2-3 logical follow-up questions relevant to the query.`;

    let replyStr = "";
    try {
      const fetchWithTimeout = Promise.race([
        ai.models.generateContent({
          model: "gemini-3.6-flash",
          contents: cleanedContents,
          config: {
            systemInstruction,
            temperature: 0.2,
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                title: { 
                  type: Type.STRING, 
                  description: "Short clear title summarizing the response." 
                },
                mode: {
                  type: Type.STRING,
                  description: "'learning' or 'professional'"
                },
                detectedDomains: {
                  type: Type.ARRAY,
                  description: "Array of detected intent domains (e.g., ['PPC', 'Laws', 'Police Practical']).",
                  items: { type: Type.STRING }
                },
                primaryDomain: {
                  type: Type.STRING,
                  description: "Main primary domain for the query."
                },
                sourceConfidence: {
                  type: Type.OBJECT,
                  description: "Source verification confidence metadata.",
                  properties: {
                    level: { type: Type.STRING, description: "'verified_official' | 'verified_educational' | 'general_educational'" },
                    labelEn: { type: Type.STRING },
                    labelUr: { type: Type.STRING },
                    badgeColor: { type: Type.STRING }
                  },
                  required: ["level", "labelEn", "labelUr", "badgeColor"]
                },
                shortDirectAnswer: { 
                  type: Type.STRING, 
                  description: "Concise 1-2 sentence direct answer to the user's question." 
                },
                importantPoints: { 
                  type: Type.ARRAY, 
                  description: "Array of key highlights or important facts.",
                  items: { type: Type.STRING }
                },
                nextSteps: { 
                  type: Type.ARRAY, 
                  description: "Practical actionable next steps for the citizen or officer.",
                  items: { type: Type.STRING }
                },
                answer: { 
                  type: Type.STRING, 
                  description: "Complete detailed explanation with clear formatting." 
                },
                officialSource: { 
                  type: Type.STRING, 
                  description: "Official government source, department name, or helpline number." 
                },
                educationalDisclaimer: { 
                  type: Type.STRING, 
                  description: "Informative educational disclaimer." 
                },
                timeline: {
                  type: Type.ARRAY,
                  description: "Chronological step-by-step procedure/actions.",
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      stepNumber: { type: Type.INTEGER },
                      title: { type: Type.STRING },
                      description: { type: Type.STRING }
                    },
                    required: ["stepNumber", "title", "description"]
                  }
                },
                references: {
                  type: Type.ARRAY,
                  description: "Statutory or procedural citations from PPC, CrPC, Qanun-e-Shahadat, etc.",
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      statute: { type: Type.STRING },
                      context: { type: Type.STRING },
                      statuteId: { type: Type.STRING }
                    },
                    required: ["statute", "context"]
                  }
                },
                learningPack: {
                  type: Type.OBJECT,
                  description: "Educational revision and MCQ pack for learning mode.",
                  properties: {
                    quickRevision: { type: Type.ARRAY, items: { type: Type.STRING } },
                    importantConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
                    commonMistakes: { type: Type.ARRAY, items: { type: Type.STRING } },
                    relatedTopics: { type: Type.ARRAY, items: { type: Type.STRING } },
                    practiceMcqs: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          question: { type: Type.STRING },
                          options: { type: Type.ARRAY, items: { type: Type.STRING } },
                          answer: { type: Type.INTEGER, description: "0-based index of correct option" },
                          explanation: { type: Type.STRING }
                        },
                        required: ["question", "options", "answer", "explanation"]
                      }
                    }
                  }
                },
                relatedRecommendations: {
                  type: Type.OBJECT,
                  description: "Structured recommended items across the PakGuide platform.",
                  properties: {
                    laws: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          id: { type: Type.STRING },
                          title: { type: Type.STRING },
                          section: { type: Type.STRING },
                          type: { type: Type.STRING }
                        },
                        required: ["id", "title", "section"]
                      }
                    },
                    guides: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          id: { type: Type.STRING },
                          title: { type: Type.STRING },
                          category: { type: Type.STRING }
                        },
                        required: ["id", "title"]
                      }
                    },
                    policePractical: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          id: { type: Type.STRING },
                          title: { type: Type.STRING },
                          category: { type: Type.STRING }
                        },
                        required: ["id", "title"]
                      }
                    },
                    governmentServices: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          id: { type: Type.STRING },
                          title: { type: Type.STRING },
                          type: { type: Type.STRING }
                        },
                        required: ["id", "title"]
                      }
                    },
                    helplines: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          id: { type: Type.STRING },
                          department: { type: Type.STRING },
                          number: { type: Type.STRING }
                        },
                        required: ["id", "department", "number"]
                      }
                    },
                    courtProcedures: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          id: { type: Type.STRING },
                          title: { type: Type.STRING },
                          type: { type: Type.STRING }
                        },
                        required: ["id", "title"]
                      }
                    },
                    knowledge: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          id: { type: Type.STRING },
                          title: { type: Type.STRING },
                          category: { type: Type.STRING }
                        },
                        required: ["id", "title"]
                      }
                    }
                  }
                },
                suggestedGuideIds: {
                  type: Type.ARRAY,
                  description: "List of related portal article IDs.",
                  items: { type: Type.STRING }
                },
                followUpQuestions: {
                  type: Type.ARRAY,
                  description: "2 to 3 logical follow-up questions.",
                  items: { type: Type.STRING }
                }
              },
              required: ["title", "detectedDomains", "primaryDomain", "sourceConfidence", "shortDirectAnswer", "importantPoints", "nextSteps", "answer", "educationalDisclaimer", "timeline", "references", "suggestedGuideIds", "followUpQuestions"]
            }
          },
        }),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error("Gemini API call timed out after 22 seconds")), 22000)
        )
      ]);

      const response = await fetchWithTimeout;
      let rawText = response.text || "";
      let trimmed = rawText.trim();
      if (trimmed.startsWith("```")) {
        trimmed = trimmed.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
      }

      JSON.parse(trimmed);
      replyStr = trimmed;
    } catch (genAiErr: any) {
      console.warn("Gemini API call failed or timed out. Falling back to structured local Knowledge Base response:", genAiErr?.message || genAiErr);
      const fallbackObj = buildLocalFallbackResponse(userQuery, ragData);
      replyStr = JSON.stringify(fallbackObj);
    }

    res.json({ content: replyStr });
  } catch (error: any) {
    console.error("Gemini API Error in backend:", error);
    res.status(500).json({
      error: error.message || "An error occurred while communicating with the AI Assistant backend.",
    });
  }
});

// Serve health status
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Configure Vite middleware in development, and serve static assets in production
async function configureApp() {
  if (process.env.NODE_ENV !== "production") {
    // Dynamically import Vite dev server to prevent loading production bundle dependencies in dev
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[PakGuide AI] Full-stack server running on http://localhost:${PORT} in ${process.env.NODE_ENV || "development"} mode.`);
  });
}

configureApp().catch((err) => {
  console.error("Error configuring Full-Stack Server:", err);
});
