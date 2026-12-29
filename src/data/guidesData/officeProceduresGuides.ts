import { Article } from "../guides";

export const officeProceduresGuides: Article[] = [
  {
    id: 'office-procedures-guide',
    category: 'Office Procedures',
    categoryUr: 'دفتر طریقہ کار اور مراسلت',
    parentSection: 'education',
    title: 'Government Secretariat Office Manual: Official Letters, Noting & Drafting',
    titleUr: 'سرکاری دفاتری طریقہ کار: دفتری چٹھی، نوٹنگ اور ڈرافٹنگ کا طریقہ',
    shortDesc: 'A complete practical guide to Pakistani Secretariat Office Manual procedures, drafting Official Communications, Office Memorandums (OM), D.O. Letters, and Green Note File management.',
    iconName: 'FileText',
    purpose: 'To teach civil servants, office superintendents, assistants, and public sector officers the standardized rules of official correspondence and file disposal.',
    targetAudience: 'Civil servants, government employees, clerks, assistants, section officers, administrative trainees.',
    eligibility: 'Public sector employees and administrative staff.',
    timeline: 'Standard file movement within 3 to 7 working days.',
    fees: 'Free',
    version: 'v2.3',
    lastUpdated: 'July 2026',
    sourceReference: 'Manual of Secretariat Instructions (Federal & Provincial Governments)',

    steps: [
      {
        title: 'Opening a Green Note File & File Numbering',
        titleUr: 'نوٹ فائل اور فائل نمبر لگانا',
        desc: 'Open a dual-section file: Green Note Sheet on left side for internal comments/noting; Correspondence/Letters on right side.'
      },
      {
        title: 'Writing Preprecise File Noting (Green Sheet)',
        titleUr: 'گرین شیٹ پر نوٹنگ تحریر کرنا',
        desc: 'Draft objective background summary of the case on green sheet, citing relevant rules, budget allocation, and proposal for officer approval.'
      },
      {
        title: 'Selecting Correct Official Communication Format',
        titleUr: 'مناسب دفتری خط کا انتخاب',
        desc: 'Choose appropriate draft format: Official Letter (to outside departments), Office Memorandum / OM (inter-departmental), Demiofficial / D.O. Letter (officer-to-officer confidential), Endorsement, or Circular.'
      },
      {
        title: 'Flagging & PUC Attachments',
        titleUr: 'فلیگنگ اور پی یو سی لگانا',
        desc: 'Flag the incoming letter as "PUC" (Paper Under Consideration) and flag previous reference rules as Flag A, Flag B.'
      },
      {
        title: 'Approval & Fair Letter Dispatch',
        titleUr: 'منظوری اور ڈسپیچ',
        desc: 'Competent Authority (Secretary/DG/DC) signs file. Issue fair signed copy through Dispatch Branch with Diary Number.'
      }
    ],

    requiredDocuments: [
      { name: 'Paper Under Consideration (PUC)', nameUr: 'زیرِ غور چٹھی (PUC)' },
      { name: 'Green Note Sheet', nameUr: 'گرین نوٹ شیٹ' },
      { name: 'Precedents & Rule Book Reference', nameUr: 'سروس رولز و ضوابط' }
    ],

    legalPoints: [
      {
        title: 'Delegation of Financial Powers',
        titleUr: 'مالیاتی اختیارات کی تفویض',
        detail: 'Every financial sanction or expenditure note must strictly reference the exact clause under Financial Rules and Delegation of Financial Powers.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Using informal or casual tone in official correspondence',
        mistakeUr: 'غیر رسمی زبان کا استعمال',
        solution: 'Official letters must strictly maintain a formal third-person impersonal tone ("I am directed to convey...") except D.O. letters.'
      }
    ],

    practicalTips: [
      { tip: 'Always maintain an accurate Diary and Dispatch Register (R&D) to track file movement and avoid file misplacement.' }
    ],

    sections: [
      {
        title: 'Types of Official Correspondence',
        titleUr: 'سرکاری مراسلت کی اقسام',
        content: '1. Official Letter (formal state communication) | 2. Office Memorandum / OM (routine departmental correspondence) | 3. D.O. Letter (semi-personal officer communication) | 4. Notification (Gazette published rules/orders).',
        legalReference: 'Secretariat Manual'
      }
    ],

    faqs: [
      {
        question: 'What does "PUC" stand for in government office file noting?',
        answer: 'PUC stands for "Paper Under Consideration", referring to the main incoming letter or application being processed.'
      },
      {
        question: 'When is a D.O. (Demi-Official) letter used?',
        answer: 'A D.O. letter is used when a senior officer wants to invite personal attention of another officer on an urgent or confidential matter.'
      }
    ],

    relatedEducationalSamples: [
      {
        title: 'Official Letter Draft Format (Government Standard)',
        titleUr: 'سرکاری دفتری خط کا معیاری فارمیٹ',
        type: 'draft',
        content: `GOVERNMENT OF THE PUNJAB\nHOME DEPARTMENT\n\nNo. SO(Pol-I)12-45/2026\nDated Lahore, the 20th July, 2026\n\nTo,\n    The Inspector General of Police, Punjab,\n    Lahore.\n\nSUBJECT:  PROPOSAL FOR ESTABLISHMENT OF NEW POLICE KHIDMAT MARKAZ IN DISTRICT MULTAN\n\nSir,\n    I am directed to refer to your letter No. 1420/G-I dated 10th June 2026 on the subject noted above and to convey the administrative approval of the Competent Authority for the establishment of a new Police Khidmat Markaz at Sub-Division Cantonment, Multan.\n\n2.  The expenditure involved will be met from within the sanctioned budget allocation under Demand No. PC-21013 (Police) for the current financial year 2026-27.\n\nYour obedient servant,\n\n\n(SECTION OFFICER - POLICE)\n\nNO. & DATE EVEN:\nCopy forwarded for information and necessary action to:\n1. The Deputy Commissioner, Multan.\n2. The District Accounts Officer, Multan.\n3. Master File 2026.\n\n\n(SECTION OFFICER)`
      }
    ],

    relatedMcqs: [
      {
        question: 'In Pakistani Secretariat procedures, what does the abbreviation "PUC" on a green file note stand for?',
        options: ['Public Urgent Communication', 'Paper Under Consideration', 'Pending Urgent Case', 'Prior Official Communication'],
        answerIndex: 1,
        explanation: 'PUC stands for Paper Under Consideration.'
      },
      {
        question: 'Which form of official communication begins with the phrase "I am directed to refer to..."?',
        options: ['Demi-Official (D.O.) Letter', 'Official Letter', 'Office Order', 'Telegram'],
        answerIndex: 1,
        explanation: 'Official Letters traditionally open with "I am directed to...".'
      }
    ],

    relatedIds: ['exam-prep-guide', 'laws-crpc', 'court-process'],
    relatedLaws: [{ name: 'Manual of Secretariat Instructions', sectionRef: 'MSI 2020' }]
  }
];
