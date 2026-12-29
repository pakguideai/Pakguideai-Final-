import { urduGuidesTranslations } from "./guidesUrdu";
import { policePracticalGuides } from "./guidesData/policePracticalGuides";
import { courtGuides } from "./guidesData/courtGuides";
import { citizenServicesGuides } from "./guidesData/citizenServicesGuides";
import { legalAwarenessGuides } from "./guidesData/legalAwarenessGuides";
import { trafficGuides } from "./guidesData/trafficGuides";
import { examPrepGuides } from "./guidesData/examPrepGuides";
import { officeProceduresGuides } from "./guidesData/officeProceduresGuides";

export interface ArticleSection {
  title: string;
  titleUr?: string;
  titleRomanUr?: string;
  content: string;
  contentUr?: string;
  contentRomanUr?: string;
  legalReference?: string;
}

export interface ArticleFaq {
  question: string;
  questionUr?: string;
  questionRomanUr?: string;
  answer: string;
  answerUr?: string;
  answerRomanUr?: string;
}

export interface ArticleStep {
  title: string;
  titleUr?: string;
  titleRomanUr?: string;
  desc: string;
  descUr?: string;
  descRomanUr?: string;
}

export interface ArticleLegalPoint {
  title: string;
  titleUr?: string;
  titleRomanUr?: string;
  detail: string;
  detailUr?: string;
  detailRomanUr?: string;
}

export interface ArticleCommonMistake {
  mistake: string;
  mistakeUr?: string;
  mistakeRomanUr?: string;
  solution: string;
  solutionUr?: string;
  solutionRomanUr?: string;
}

export interface ArticlePracticalTip {
  tip: string;
  tipUr?: string;
  tipRomanUr?: string;
}

export interface ArticleRequiredDoc {
  name: string;
  nameUr?: string;
  nameRomanUr?: string;
  note?: string;
  noteUr?: string;
}

export interface ArticleEducationalSample {
  title: string;
  titleUr?: string;
  titleRomanUr?: string;
  type: string;
  content: string;
}

export interface ArticleMcq {
  question: string;
  questionUr?: string;
  questionRomanUr?: string;
  options: string[];
  answerIndex: number;
  explanation?: string;
  explanationUr?: string;
  explanationRomanUr?: string;
}

export interface ArticleRelatedLaw {
  name: string;
  nameUr?: string;
  sectionRef?: string;
}

export interface ArticleOfficialSource {
  title: string;
  titleUr?: string;
  url?: string;
  reference?: string;
}

export interface ArticleOfficialApp {
  name: string;
  nameUr?: string;
  platform?: string;
  url?: string;
  description?: string;
  descriptionUr?: string;
}

export interface Article {
  id: string;
  category: string;
  categoryUr?: string;
  categoryRomanUr?: string;
  parentSection: string;
  title: string;
  titleUr?: string;
  titleRomanUr?: string;
  shortDesc: string;
  shortDescUr?: string;
  shortDescRomanUr?: string;
  iconName: string;

  purpose?: string;
  purposeUr?: string;
  purposeRomanUr?: string;
  targetAudience?: string; // Who Can Apply
  targetAudienceUr?: string;
  targetAudienceRomanUr?: string;
  whoCanApply?: string;
  whoCanApplyUr?: string;
  whoCanApplyRomanUr?: string;
  eligibility?: string;
  eligibilityUr?: string;
  eligibilityRomanUr?: string;
  timeline?: string;
  timelineUr?: string;
  fees?: string;
  feesUr?: string;
  validity?: string;
  validityUr?: string;
  renewalProcess?: string;
  renewalProcessUr?: string;
  version?: string;
  lastUpdated?: string;
  lastVerifiedDate?: string;
  lastVerifiedDateUr?: string;
  sourceReference?: string;
  applicableProvince?: string; // Federal / Punjab / Sindh / KPK / Balochistan / AJK / Gilgit Baltistan
  applicableProvinceUr?: string;
  officialDepartment?: string;
  officialDepartmentUr?: string;
  officialWebsite?: string;

  // User Journey Fields
  whatIsThis?: string;
  whatIsThisUr?: string;
  whyNeeded?: string;
  whyNeededUr?: string;
  howToApply?: string;
  howToApplyUr?: string;
  afterSubmission?: string;
  afterSubmissionUr?: string;
  ifRejected?: string;
  ifRejectedUr?: string;
  whereToComplain?: string;
  whereToComplainUr?: string;

  steps?: ArticleStep[];
  requiredDocuments?: ArticleRequiredDoc[];
  legalPoints?: ArticleLegalPoint[];
  commonMistakes?: ArticleCommonMistake[];
  practicalTips?: ArticlePracticalTip[];
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  relatedEducationalSamples?: ArticleEducationalSample[];
  relatedMcqs?: ArticleMcq[];
  relatedIds: string[];
  relatedLaws?: ArticleRelatedLaw[];
  relatedOfficialApps?: ArticleOfficialApp[];
  officialSources?: ArticleOfficialSource[];
  helplines?: { name: string; nameUr?: string; number: string }[];
  keywords?: string[];
}

const rawGuidesData: any[] = [
  {
    id: 'fir-guide',
    category: 'FIR Guide',
    parentSection: 'police',
    title: 'How to File a First Information Report (FIR)',
    shortDesc: 'Understand what an FIR is, who can file it, your rights, and step-by-step police procedures under Section 154 CrPC.',
    iconName: 'FileText',
    steps: [
      {
        title: 'Go to the Police Station',
        desc: 'Visit the local police station (Thana) having jurisdiction over the area where the crime occurred.'
      },
      {
        title: 'Provide the Statement',
        desc: 'Narrate the incident to the Station House Officer (SHO) or duty officer. This can be given orally or in written form.'
      },
      {
        title: 'Review and Verify',
        desc: 'The police officer must write down your oral statement. Listen to it carefully as it is read back, or read it yourself to ensure accuracy.'
      },
      {
        title: 'Sign the Document',
        desc: 'Sign the recorded statement. Under the law, the complainant must sign the written FIR report.'
      },
      {
        title: 'Get Your Free Copy',
        desc: 'The police must provide you with a certified copy of the FIR immediately, completely free of charge.'
      }
    ],
    sections: [
      {
        title: 'What is an FIR?',
        content: 'The First Information Report (FIR) is the earliest information about the commission of a cognizable offense recorded by the police. It sets the criminal law in motion. It is not an encyclopedic record of the crime, but a basic account of the incident containing the date, time, location, suspect details, and victim narrative.',
        legalReference: 'Section 154, Code of Criminal Procedure (CrPC) 1898'
      },
      {
        title: 'Cognizable vs. Non-Cognizable Offenses',
        content: 'Police can only file an FIR for "cognizable" offenses (crimes where the police can arrest suspects without a warrant, such as robbery, murder, kidnapping, or severe assault). For non-cognizable offenses (minor offenses like simple disputes), the police will record the details in the station diary (Roznamcha) but cannot investigate or make arrests without a court order.',
        legalReference: 'Section 4(f) & 4(n), CrPC 1898'
      },
      {
        title: 'What to do if Police Refuse to Register an FIR?',
        content: 'If the local police refuse to register your FIR, you have several legal remedies:\n\n1. **Approach High Police Officers**: Submit a written complaint to the Superintendent of Police (SP) or District Police Officer (DPO).\n2. **Justice of the Peace (Section 22-A / 22-B)**: File an application in the Sessions Court acting as the Justice of the Peace. The judge can order the police to immediately register the FIR if a cognizable offense is made out.\n3. **Writ Petition**: File a constitutional writ petition in the High Court for police negligence.',
        legalReference: 'Section 22-A & 22-B, CrPC 1898'
      }
    ],
    faqs: [
      {
        question: 'Does police charge any fee for writing an FIR?',
        answer: 'Absolutely not. Registering an FIR and obtaining a copy is 100% free under Section 154 CrPC.'
      },
      {
        question: 'Can a delay in filing an FIR harm my case?',
        answer: 'Yes, unnecessary delay can cause suspicion in court as it might suggest the story was fabricated. If there is a delay, explain the reason (such as seeking medical help first) inside the FIR statement.'
      }
    ],
    helplines: [
      { name: 'Police Helpline', number: '15' },
      { name: 'Punjab Police Complaints', number: '8787' }
    ],
    relatedIds: ['police-investigation', 'arrest', 'bail']
  }
];

// Map over raw guides data and safely apply Urdu translations
const legacyGuides: Article[] = rawGuidesData.map((guide) => {
  const translation = (urduGuidesTranslations as Record<string, any>)[guide.id] || {};

  return {
    ...guide,
    categoryUr: translation.categoryUr || guide.category,
    titleUr: translation.titleUr || guide.title,
    shortDescUr: translation.shortDescUr || guide.shortDesc,
    steps: guide.steps?.map((step: any, idx: number) => ({
      ...step,
      titleUr: translation.steps?.[idx]?.titleUr || step.title,
      descUr: translation.steps?.[idx]?.descUr || step.desc,
    })),
    sections: guide.sections.map((sec: any, idx: number) => ({
      ...sec,
      titleUr: translation.sections?.[idx]?.titleUr || sec.title,
      contentUr: translation.sections?.[idx]?.contentUr || sec.content,
    })),
    faqs: guide.faqs.map((faq: any, idx: number) => ({
      ...faq,
      questionUr: translation.faqs?.[idx]?.questionUr || faq.question,
      answerUr: translation.faqs?.[idx]?.answerUr || faq.answer,
    })),
    helplines: guide.helplines?.map((hp: any, idx: number) => ({
      ...hp,
      nameUr: translation.helplines?.[idx]?.nameUr || hp.name,
    })),
  };
});

// Combine legacy guides with all newly structured domain guide files
export const guidesData: Article[] = [
  ...policePracticalGuides,
  ...courtGuides,
  ...citizenServicesGuides,
  ...legalAwarenessGuides,
  ...trafficGuides,
  ...examPrepGuides,
  ...officeProceduresGuides,
  ...legacyGuides.filter(lg => 
    !policePracticalGuides.some(p => p.id === lg.id) &&
    !courtGuides.some(c => c.id === lg.id) &&
    !citizenServicesGuides.some(cs => cs.id === lg.id) &&
    !legalAwarenessGuides.some(la => la.id === lg.id) &&
    !trafficGuides.some(t => t.id === lg.id) &&
    !examPrepGuides.some(e => e.id === lg.id) &&
    !officeProceduresGuides.some(o => o.id === lg.id)
  )
];
