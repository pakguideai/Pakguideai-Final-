import { officialGovernmentApps, OfficialApp } from "../data/governmentAppsData";
import { verifiedHelplinesData, VerifiedHelpline } from "../data/verifiedHelplinesData";
import { officialServiceGuides, OfficialServiceGuide } from "../data/officialServiceGuidesData";

// Normalizes query string by stripping special chars, extra whitespace, and converting to lowercase
export function normalizeSearchTerm(str: string): string {
  if (!str) return "";
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s\u0600-\u06FF]/gi, " ") // retain Urdu unicode range
    .replace(/\s+/g, " ");
}

// Check if search query matches any target text or alternative spellings
export function matchesGovQuery(query: string, fields: (string | undefined | null)[]): boolean {
  if (!query || !query.trim()) return true;

  const cleanQuery = normalizeSearchTerm(query);
  const queryTokens = cleanQuery.split(" ").filter((t) => t.length > 0);

  // Synonyms mapping for Pakistani legal and government service searches
  const synonymMap: Record<string, string[]> = {
    cnic: ["nadra", "identity", "card", "shanaakhti", "شناختی", "نائیکاپ", "nicop", "frc"],
    nadra: ["cnic", "identity", "pak", "1717", "شہری", "بی فارم"],
    passport: ["dgip", "mrp", "epassport", "پاسپورٹ", "امیگریشن", "0800-34477"],
    police: ["15", "khidmat", "fir", "pukar", "khidmat markaz", "پولیس", "کریکٹر"],
    rescue: ["1122", "ambulance", "fire", "emergency", "ایمبولینس", "ریسکیو"],
    gari: ["vehicle", "excise", "token", "tax", "epay", "گاڑی", "چالان"],
    vehicle: ["gari", "excise", "transfer", "registration", "chassis", "token"],
    license: ["dlims", "driving", "learner", "traffic", "لائسنس", "ڈرائیونگ"],
    health: ["sehat", "card", "hospital", "صحت", "8500", "9999"],
    complaint: ["citizen", "portal", "pcp", "pmdu", "1787", "شکایت", "محتسب"],
    cyber: ["fia", "nr3c", "1991", "hacking", "fraud", "سائبر"],
    women: ["1099", "harassment", "protection", "خواتین", "ہراسانی"],
    land: ["zameen", "plra", "fard", "زمین", "فرد", "کھیوٹ", "انتقال"]
  };

  // Expand query tokens with synonyms
  const expandedTokens = new Set<string>(queryTokens);
  queryTokens.forEach((token) => {
    if (synonymMap[token]) {
      synonymMap[token].forEach((syn) => expandedTokens.add(syn));
    }
  });

  // Combine all target field values into a single string
  const combinedTargetText = fields
    .filter(Boolean)
    .map((f) => normalizeSearchTerm(f as string))
    .join(" ");

  // Check if at least one token or synonym matches
  return Array.from(expandedTokens).some((token) => combinedTargetText.includes(token));
}

// Filter Official Mobile Apps
export function searchGovernmentApps(
  query: string,
  categoryFilter: string = "All",
  platformFilter: string = "All"
): OfficialApp[] {
  return officialGovernmentApps.filter((app) => {
    const matchesCategory = categoryFilter === "All" || app.category === categoryFilter;
    const matchesPlatform =
      platformFilter === "All" ||
      app.supportedPlatforms.includes(platformFilter as any);

    if (!matchesCategory || !matchesPlatform) return false;

    if (!query.trim()) return true;

    return matchesGovQuery(query, [
      app.nameEn,
      app.nameUr,
      app.nameRoman,
      app.purposeEn,
      app.purposeUr,
      app.purposeRoman,
      app.departmentEn,
      app.departmentUr,
      app.officialDeveloper,
      ...app.mainFeaturesEn,
      ...app.mainFeaturesUr,
      ...app.relatedServices,
      ...app.aiQuestions
    ]);
  });
}

// Filter Verified Helplines
export function searchVerifiedHelplines(
  query: string,
  coverageFilter: string = "All"
): VerifiedHelpline[] {
  return verifiedHelplinesData.filter((h) => {
    const matchesCoverage =
      coverageFilter === "All" ||
      h.coverageAreaEn.toLowerCase().includes(coverageFilter.toLowerCase()) ||
      h.trustMetadata.scope.toLowerCase().includes(coverageFilter.toLowerCase());

    if (!matchesCoverage) return false;

    if (!query.trim()) return true;

    return matchesGovQuery(query, [
      h.officialNumber,
      ...(h.alternativeNumbers || []),
      h.departmentEn,
      h.departmentUr,
      h.departmentRoman,
      h.purposeEn,
      h.purposeUr,
      h.purposeRoman,
      h.coverageAreaEn,
      h.coverageAreaUr,
      ...h.whenToCallEn,
      ...h.whenToCallUr,
      ...h.whatInfoReadyEn,
      ...h.aiQuestions
    ]);
  });
}

// Filter Service Guides
export function searchOfficialServiceGuides(
  query: string,
  categoryFilter: string = "All"
): OfficialServiceGuide[] {
  return officialServiceGuides.filter((g) => {
    const matchesCategory = categoryFilter === "All" || g.category === categoryFilter;

    if (!matchesCategory) return false;

    if (!query.trim()) return true;

    return matchesGovQuery(query, [
      g.titleEn,
      g.titleUr,
      g.titleRoman,
      g.departmentEn,
      g.departmentUr,
      g.shortSummaryEn,
      g.shortSummaryUr,
      ...g.requiredDocumentsEn,
      ...g.requiredDocumentsUr,
      ...g.eligibilityEn,
      ...g.relatedLaws,
      ...g.aiQuestions
    ]);
  });
}

// Suggested AI Prompts for Government Services
export function getGovAiQuestions(
  serviceOrAppName: string,
  type?: "app" | "helpline" | "guide"
): string[] {
  if (type === "helpline") {
    return [
      `When should I call ${serviceOrAppName} helpline and what details must I provide?`,
      `What are my legal rights when reporting an emergency via ${serviceOrAppName}?`,
      `How can I escalate if my emergency call to ${serviceOrAppName} is unresponded?`
    ];
  }
  if (type === "guide") {
    return [
      `What are the step-by-step procedures and required documents for ${serviceOrAppName}?`,
      `What is the official fee and processing time for ${serviceOrAppName}?`,
      `What legal options do I have if my application for ${serviceOrAppName} is delayed?`
    ];
  }
  return [
    `How to use ${serviceOrAppName} app step-by-step under official Pakistani regulations?`,
    `What are the required documents and eligibility criteria for ${serviceOrAppName}?`,
    `How to file a public complaint if my ${serviceOrAppName} service request is pending?`
  ];
}
