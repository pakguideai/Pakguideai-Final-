import { Article } from "../guides";

export const examPrepGuides: Article[] = [
  {
    id: 'exam-prep-guide',
    category: 'Exam Preparation',
    categoryUr: 'امتحانی تیاری و ایم سی کیوز',
    parentSection: 'education',
    title: 'PPSC / FPSC Exam Prep: Police ASI, Sub-Inspector & Legal Civil Judge MCQs',
    titleUr: 'پی پی ایس سی و ایف پی ایس سی امتحانی گائیڈ: پولیس اے ایس آئی، سب انسپکٹر اور جج امتحانات',
    shortDesc: 'A comprehensive preparation roadmap for PPSC / FPSC recruitment exams including Police Assistant Sub-Inspector (ASI), Sub-Inspector (SI), Inspector, and Judicial Service Civil Judge exams.',
    iconName: 'GraduationCap',
    purpose: 'To provide syllabus breakdown, past paper patterns, legal section notes, and practice MCQs for candidates preparing for competitive public service commission exams.',
    targetAudience: 'Law graduates, PPSC/FPSC candidates, police department promotion candidates, Civil Judge aspirants.',
    eligibility: 'Graduation (BA/BSc/BS/LLB) as per job ad criteria.',
    timeline: 'Syllabus coverage in 3 to 6 months study plan.',
    fees: 'PPSC/FPSC application challan fee Rs. 600.',
    version: 'v2.5',
    lastUpdated: 'July 2026',
    sourceReference: 'Punjab Public Service Commission (PPSC) & Federal Public Service Commission (FPSC) Exam Regulations',

    steps: [
      {
        title: 'Understanding Exam Syllabus & Weightage',
        titleUr: 'سلیبس اور مارکس کی تقسیم',
        desc: 'PPSC Sub-Inspector 100 MCQs paper breakdown: General Knowledge (40%), English Language & Grammar (30%), Computer / IT Proficiency (30%).'
      },
      {
        title: 'Mastering PPC & CrPC Legal Core Sections',
        titleUr: 'مجموعۂ تعزیراتِ پاکستان و ضابطہ فوجداری کا مطالعہ',
        desc: 'Focus on core sections: Cognizable offenses (Sec 154), Arrest (Sec 54), Remand (Sec 167), Bail (Sec 496-498), Murder/Homicide (Sec 302 PPC), Theft/Robbery (Sec 378/392 PPC).'
      },
      {
        title: 'Computer & Information Technology Module',
        titleUr: 'کمپیوٹر سائنس و انفارمیشن ٹیکنالوجی',
        desc: 'MS Office (Word, Excel, PowerPoint), Windows OS, Internet protocols, cyber safety basics, and keyboard shortcuts.'
      },
      {
        title: 'English Language & Precise Grammar',
        titleUr: 'انگریزی گرامر و محاورے',
        desc: 'Sentence correction, prepositions, active/passive voice, direct/indirect speech, idioms, and vocabulary synonyms/antonyms.'
      },
      {
        title: 'Daily Practice of Past MCQ Papers & Mock Tests',
        titleUr: 'ماضی کے پرچوں کی پریکٹس',
        desc: 'Solve last 10 years PPSC/FPSC past paper MCQs with negative marking timer.'
      }
    ],

    requiredDocuments: [
      { name: 'Original CNIC', nameUr: 'شناختی کارڈ' },
      { name: 'Educational Degrees & Transcripts (Matric, FA, BA, LLB)', nameUr: 'تعلیمی اسناد' },
      { name: 'Paid Treasury Challan Copy (Form 32-A)', nameUr: 'ٹریژری چالان' },
      { name: 'Domicile Certificate', nameUr: 'ڈومیسائل' }
    ],

    legalPoints: [
      {
        title: 'PPSC Negative Marking Formula',
        titleUr: 'منفی مارکنگ کا اصول',
        detail: 'PPSC applies 0.25 negative marks for every wrong MCQ answer. Leaving an unconfirmed question blank is safer than wild guessing.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Neglecting Computer Proficiency section in Sub-Inspector exam',
        mistakeUr: 'کمپیوٹر پورشن کو نظر انداز کرنا',
        solution: 'Computer section carries 30% marks and determines the merit list cutoff.'
      }
    ],

    practicalTips: [
      { tip: 'Use PakGuide AI interactive MCQ quizzes to test your speed and accuracy before the official exam.' }
    ],

    sections: [
      {
        title: 'PPSC Sub-Inspector Service Rules',
        titleUr: 'پولیس سروس رولز',
        content: 'Direct recruitment of Sub-Inspectors (BS-14) in Punjab Police is conducted by PPSC across regional divisions (Lahore, Gujranwala, Rawalpindi, Faisalabad, Multan, Sahiwal, Sargodha, Bahawalpur, DG Khan).',
        legalReference: 'Police Rules 1934 Chapter 12'
      }
    ],

    faqs: [
      {
        question: 'What is the upper age limit for PPSC Sub-Inspector direct candidate?',
        answer: 'Generally 25 years for general candidates (with relaxations for in-service police officers up to 35 years as per latest policy).'
      }
    ],

    relatedMcqs: [
      {
        question: 'Under Police Rules 1934, which chapter deals specifically with Appointments and Enrolments of Police Officers?',
        options: ['Chapter 1', 'Chapter 12', 'Chapter 22', 'Chapter 25'],
        answerIndex: 1,
        explanation: 'Chapter 12 of Police Rules 1934 governs Appointments and Enrolments.'
      },
      {
        question: 'In PPSC 100-mark MCQ tests, how many marks are deducted for each wrong answer?',
        options: ['0.10 marks', '0.25 marks', '0.50 marks', '1.00 mark'],
        answerIndex: 1,
        explanation: 'PPSC deducts 0.25 marks for every incorrect response.'
      },
      {
        question: 'Which key combination is used in MS Word to align selected text to the center?',
        options: ['Ctrl + C', 'Ctrl + E', 'Ctrl + J', 'Ctrl + R'],
        answerIndex: 1,
        explanation: 'Ctrl + E centers text in Microsoft Word.'
      },
      {
        question: 'What is the minimum qualification required to appear for the Civil Judge / Judicial Magistrate examination in Pakistan?',
        options: ['FA / FSc', 'BA / BS', 'LLB Degree with 2-year practice at bar', 'LLM Degree'],
        answerIndex: 2,
        explanation: 'Civil Judge recruitment requires an LLB degree plus mandatory advocate practice enrollment.'
      }
    ],

    relatedIds: ['fir-guide', 'laws-crpc', 'court-process', 'police-case-diary'],
    relatedLaws: [{ name: 'Police Rules 1934', sectionRef: 'PR 1934' }],
    officialSources: [
      { title: 'Punjab Public Service Commission (PPSC)', url: 'https://www.ppsc.gop.pk' },
      { title: 'Federal Public Service Commission (FPSC)', url: 'https://www.fpsc.gov.pk' }
    ]
  }
];
