import { Article } from "../guides";

export const policePracticalGuides: Article[] = [
  {
    id: 'fir-guide',
    category: 'Police Practical Work',
    categoryUr: 'پولیس کا عملی کام',
    categoryRomanUr: 'Police Ka Amli Kaam',
    parentSection: 'police',
    title: 'How to File a First Information Report (FIR)',
    titleUr: 'ایف آئی آر (First Information Report) درج کروانے کا طریقہ',
    titleRomanUr: 'FIR Darj Karwane Ka Tareeqah',
    shortDesc: 'Understand what an FIR is, who can file it, your legal rights, and step-by-step police station procedures under Section 154 CrPC.',
    shortDescUr: 'سمجھیں کہ ایف آئی آر کیا ہے، کون درج کروا سکتا ہے، آپ کے حقوق کیا ہیں اور دفعہ 154 CrPC کے تحت پولیس کا مرحلہ وار طریقہ کار کیا ہے۔',
    shortDescRomanUr: 'Samjhein ke FIR kya hai, kaun darj karwa sakta hai aur Dafa 154 CrPC ke taht tareeqah.',
    iconName: 'FileText',
    purpose: 'To guide citizens and law enforcement personnel on the exact legal and practical procedure for recording a First Information Report (FIR) under Section 154 CrPC without procedural delays or illegal rejection.',
    purposeUr: 'شہریوں اور قانون نافذ کرنے والے اداروں کی رہنمائی کرنا کہ دفعہ 154 CrPC کے تحت ایف آئی آر کیسے درج کی جاتی ہے۔',
    purposeRomanUr: 'Aam shehriyon aur police afsaran ki rehnmai Dafa 154 CrPC ke taht FIR darj karwane ke liye.',
    targetAudience: 'Crime victims, complainants, legal practitioners, police recruits, and civil rights advocates.',
    targetAudienceUr: 'متاثرین، شکایت کنندگان، وکلاء، زیرِ تربیت پولیس افسران اور عام شہری۔',
    targetAudienceRomanUr: 'Mutasreen, shikayat-kunandgan, vukala aur aam shehri.',
    eligibility: 'Any person who has knowledge of the commission of a cognizable offense (victim or eye-witness).',
    eligibilityUr: 'کوئی بھی شخص جسے قابلِ دست اندازی جرم کے ارتکاب کی علم ہو (متاثرہ شخص یا چشم دید گواہ)۔',
    timeline: 'Immediate (Must be recorded without delay upon receipt of information).',
    fees: 'Free of cost (Section 154 CrPC strictly prohibits charging any fee).',
    version: 'v2.4',
    lastUpdated: 'July 2026',
    sourceReference: 'Section 154, Code of Criminal Procedure (CrPC) 1898; Police Rules 1934 Chapter XXIV',
    
    steps: [
      {
        title: 'Go to the Relevant Police Station',
        titleUr: 'متعلقہ پولیس اسٹیشن جائیں',
        titleRomanUr: 'Mutaliqa Police Station Jayein',
        desc: 'Visit the local police station (Thana) having territorial jurisdiction over the place of crime.',
        descUr: 'اس مقامی پولیس اسٹیشن (تھانے) کا دورہ کریں جس کی حدود میں جرم ہوا ہو۔',
        descRomanUr: 'Us maqami police station (Thana) jayein jis ki hudood me jurm hua ho.'
      },
      {
        title: 'Narrate or Submit Written Statement',
        titleUr: 'بیان ریکارڈ کروائیں یا تحریری درخواست دیں',
        titleRomanUr: 'Bayan Record Karwayein Ya Tehreeri Darakhwast Dein',
        desc: 'Narrate the incident to the Station House Officer (SHO) or duty officer, or submit a signed written application.',
        descUr: 'ایس ایچ او یا ڈیوٹی افسر کو واقعے کی تفصیلات بتائیں یا تحریری درخواست پیش کریں۔',
        descRomanUr: 'SHO ya duty officer ko waqaye ki tafseelat batayein.'
      },
      {
        title: 'Read and Verify the Recorded Statement',
        titleUr: 'تحریر پڑھیں اور تصدیق کریں',
        titleRomanUr: 'Tehreer Parhein Aur Tasdeeq Karein',
        desc: 'Listen carefully as the officer reads back the entry in Book 243, or read it yourself to ensure exact accuracy.',
        descUr: 'پولیس افسر کا لکھا ہوا بیان غور سے سنیں یا خود پڑھ کر درستگی کی تصدیق کریں۔',
        descRomanUr: 'Police officer ka likha hua bayan ghor se sunhein aur tasdeeq karein.'
      },
      {
        title: 'Sign or Thumb Impression',
        titleUr: 'دستخط یا انگوٹھا لگائیں',
        titleRomanUr: 'Dastakhat Ya Angootha Lagayein',
        desc: 'Sign the recorded FIR in Book 243 as required under Section 154 CrPC.',
        descUr: 'قانون کے مطابق درج شدہ ایف آئی آر پر اپنے دستخط یا انگوٹھا درج کریں۔',
        descRomanUr: 'Kanoon ke mutabiq FIR par apne dastakhat karein.'
      },
      {
        title: 'Obtain Certified Copy Free of Cost',
        titleUr: 'مفت تصدیق شدہ نقل حاصل کریں',
        titleRomanUr: 'Muft Tasdeeq Shuda Naqal Hasil Karein',
        desc: 'Collect an official certified copy of the FIR immediately without paying any charge.',
        descUr: 'ایف آئی آر کی تصدیق شدہ نقل فوری اور بالکل مفت حاصل کریں۔',
        descRomanUr: 'FIR ki certified copy foran aur muft hasil karein.'
      }
    ],

    requiredDocuments: [
      { name: 'Complainant CNIC Copy', nameUr: 'شکایت کنندہ کے شناختی کارڈ کی کاپی', note: 'Recommended for identity verification' },
      { name: 'Written Complaint Application', nameUr: 'تحریری درخواست', note: 'Addressed to the SHO detailing date, time, and suspect names' },
      { name: 'Medical Certificate / MLC (if hurt caused)', nameUr: 'میڈیکل رپورٹ (اگر چوٹ لگی ہو)', note: 'Issued by Government Rural Health Center or DHQ Hospital' },
      { name: 'Photographic or Digital Evidence (if available)', nameUr: 'تصویری یا ڈیجیٹل ثبوت', note: 'CCTV footage, screenshots, or receipts' }
    ],

    legalPoints: [
      {
        title: 'Cognizable Offense Requirement',
        titleUr: 'قابلِ دست اندازی جرم کا ہونا',
        detail: 'Police can only register an FIR for cognizable offenses where arrest without warrant is permitted by law.'
      },
      {
        title: 'Mandatory Free Certified Copy',
        titleUr: 'مفت نقل کا قانون',
        detail: 'Under Section 154 CrPC, providing a copy of FIR to the informant free of cost is a mandatory statutory duty.'
      },
      {
        title: 'Remedy Against Police Refusal (Section 22-A/22-B CrPC)',
        titleUr: 'ایف آئی آر سے انکار کی صورت میں چارہ جوئی',
        detail: 'If the SHO refuses to register an FIR, apply to the Justice of the Peace (Sessions Judge) under Section 22-A CrPC for a court direction.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Delaying FIR registration without explaining the cause',
        mistakeUr: 'بغیر وجہ بتائے ایف آئی آر درج کروانے میں تاخیر کرنا',
        solution: 'If delayed due to medical treatment or shock, explicitly record the reason inside the FIR application.'
      },
      {
        mistake: 'Paying money to police for writing an FIR',
        mistakeUr: 'ایف آئی آر کے لیے پولیس کو پیسے دینا',
        solution: 'FIR registration is 100% free. Report any demand of bribe to 8787 or 15 immediately.'
      }
    ],

    practicalTips: [
      { tip: 'Always note down the FIR number, police station name, and year (e.g., FIR No. 142/2026 PS Civil Lines).' },
      { tip: 'If suspects are unknown, mention physical attributes, height, vehicle license numbers, or distinctive marks.' }
    ],

    sections: [
      {
        title: 'What is an FIR?',
        titleUr: 'ایف آئی آر کیا ہے؟',
        content: 'The First Information Report (FIR) is the earliest statement recorded by the police regarding the commission of a cognizable crime. It sets the criminal justice process in motion. It is recorded in Form 24.5(1) of the Police Rules 1934.',
        legalReference: 'Section 154 CrPC 1898; Police Rules 1934 Chapter XXIV'
      },
      {
        title: 'Cognizable vs. Non-Cognizable Offenses',
        titleUr: 'قابلِ دست اندازی بمقابلہ ناقابلِ دست اندازی جرائم',
        content: 'In cognizable crimes (murder, dacoity, robbery, kidnapping), police can arrest without warrant and must register an FIR. In non-cognizable crimes (minor defamation, simple quarrel), police record entry in the station diary (Roznamcha) under Section 155 CrPC and require Magistrate permission to investigate.',
        legalReference: 'Section 4(f) & Section 155 CrPC'
      },
      {
        title: 'Remedies for Refusal of FIR',
        titleUr: 'اگر پولیس ایف آئی آر نہ درج کرے تو کیا کریں؟',
        content: '1. File written application to District Police Officer (DPO/CPO).\n2. File petition under Section 22-A/22-B CrPC before Justice of the Peace (Sessions Court).\n3. File private complaint (Istighasa) under Section 200 CrPC before a Magistrate.',
        legalReference: 'Section 22-A & Section 200 CrPC 1898'
      }
    ],

    faqs: [
      {
        question: 'Does police charge any fee for writing an FIR?',
        answer: 'No. Registering an FIR and obtaining its official certified copy is 100% free under Section 154 CrPC.'
      },
      {
        question: 'What is a Zero FIR?',
        answer: 'A Zero FIR is registered at any police station irrespective of territorial jurisdiction during emergency, and subsequently transferred to the concerned station.'
      }
    ],

    relatedEducationalSamples: [
      {
        title: 'Standard FIR Application Draft to SHO',
        titleUr: 'ایس ایچ او کے نام ایف آئی آر کے لیے معیاری درخواست کا مسودہ',
        type: 'draft',
        content: `To,\nThe Station House Officer (SHO),\nPolice Station [Insert Name], [Insert City].\n\nSubject: APPLICATION FOR REGISTRATION OF FIR UNDER SECTION 154 CrPC FOR COGNIZABLE OFFENSE\n\nRespected Sir,\nI, [Your Full Name], S/o [Father Name], Resident of [Full Address], CNIC No. [xxxxx-xxxxxxx-x], Mobile No. [03xx-xxxxxxx], state as follows:\n\n1. That on [Date] at approximately [Time], I was present at [Exact Incident Location].\n2. That the following accused persons namely [Accused Names / Unidentified Persons] committed the crime of [Briefly mention crime, e.g. snatching/assault].\n3. That [Describe exact incident step by step, weapons used, stolen items, witness names].\n\nTherefore, it is respectfully prayed that an FIR may kindly be registered against the culprit(s) under relevant sections of PPC.\n\nApplicant Name: _________________\nSignature: ______________________\nDate: __________________________`
      }
    ],

    relatedMcqs: [
      {
        question: 'Under which section of the Code of Criminal Procedure (CrPC) is an FIR recorded?',
        options: ['Section 154', 'Section 161', 'Section 173', 'Section 497'],
        answerIndex: 0,
        explanation: 'Section 154 CrPC mandates the recording of information relating to cognizable offenses.'
      },
      {
        question: 'Who pays the fee for obtaining an FIR certified copy?',
        options: ['Rs. 500 Stamp', 'Rs. 100 Court fee', 'It is strictly free of cost', 'Rs. 50 Challan'],
        answerIndex: 2,
        explanation: 'Section 154 CrPC explicitly lays down that a copy of the FIR shall be given to the informant free of cost.'
      }
    ],

    relatedIds: ['police-investigation', 'arrest', 'bail', 'how-to-write-fir'],
    relatedLaws: [
      { name: 'Section 154 Code of Criminal Procedure 1898', sectionRef: 'CrPC 154' },
      { name: 'Police Rules 1934 Chapter XXIV', sectionRef: 'PR 24.5' },
      { name: 'Section 22-A / 22-B CrPC', sectionRef: 'CrPC 22-A' }
    ],
    officialSources: [
      { title: 'Punjab Police Official Portal', url: 'https://punjabpolice.gov.pk', reference: '8787 Complaint Center' },
      { title: 'Sindh Police Official Portal', url: 'https://sindhpolice.gov.pk', reference: 'Police Public Assistance' }
    ],
    helplines: [
      { name: 'Emergency Police Helpline', nameUr: 'پولیس ہنگامی ہیلپ لائن', number: '15' },
      { name: 'Punjab Police Complaints', nameUr: 'پنجاب پولیس شکایات', number: '8787' }
    ]
  },

  {
    id: 'police-investigation',
    category: 'Police Practical Work',
    categoryUr: 'پولیس کا عملی کام',
    parentSection: 'police',
    title: 'The Police Investigation & Case File Process',
    titleUr: 'پولیس تفتیش اور کیس فائل کا عمل',
    shortDesc: 'Learn how police conduct investigations, inspect crime scenes, record witness statements under Sec 161 CrPC, and compile case files.',
    iconName: 'ShieldAlert',
    purpose: 'To outline the step-by-step practical investigation process followed by an Investigation Officer (IO) under Chapter XIV of CrPC.',
    targetAudience: 'Complainants, defense counsel, police officers, and law students.',
    eligibility: 'Initiated automatically upon registration of a cognizable FIR or Magistrate order.',
    timeline: 'Mandatory 14-day completion limit for interim/final Challan report under Sec 173 CrPC.',
    fees: 'Free of cost.',
    version: 'v2.2',
    lastUpdated: 'July 2026',
    sourceReference: 'Sections 156-173 CrPC 1898; Police Rules 1934 Chapter XXV',
    
    steps: [
      {
        title: 'Appointment of Investigation Officer (IO)',
        titleUr: 'تفتیشی افسر کا تقرر',
        desc: 'An IO (Sub-Inspector / Assistant Sub-Inspector) is officially assigned to the registered FIR.'
      },
      {
        title: 'Crime Scene Inspection & Site Plan (Naksha Mauqa)',
        titleUr: 'موقع معائنہ اور نقشہ موقع',
        desc: 'IO inspects the spot, prepares visual Site Plan (Naksha Mauqa), and collects physical/forensic evidence.'
      },
      {
        title: 'Recording Witness Statements (Sec 161 CrPC)',
        titleUr: 'گواہوں کے بیانات (دفعہ 161)',
        desc: 'IO questions eyewitnesses and records their unsworn statements in the case diary.'
      },
      {
        title: 'Seizure & Recovery Memos (Fard-e-Inkishaf)',
        titleUr: 'برآمدگی و فردِ مقبوضگی',
        desc: 'Weapons, stolen property, or articles are seized in the presence of two independent witnesses.'
      },
      {
        title: 'Submission of Final Challan Report (Sec 173 CrPC)',
        titleUr: 'حتمی چالان کی پیشی',
        desc: 'IO compiles all evidence and submits the final investigation report to the Magistrate.'
      }
    ],

    requiredDocuments: [
      { name: 'Certified FIR Copy', nameUr: 'ایف آئی آر کی نقل' },
      { name: 'Witness List & 161 Statements', nameUr: 'گواہوں کے بیانات' },
      { name: 'Recovery Memos (Fard-e-Pashandgi/Inkishaf)', nameUr: 'فرد برآمدگی' },
      { name: 'Site Plan (Naksha Mauqa)', nameUr: 'نقشہ موقع' },
      { name: 'Medico-Legal Report (if hurt involved)', nameUr: 'میڈیکل رپورٹ' }
    ],

    legalPoints: [
      {
        title: 'Statements to Police Not Inadmissible directly as proof',
        titleUr: 'پولیس کے سامنے بیان کی قانونی حیثیت',
        detail: 'Statements recorded by IO under Section 161 CrPC cannot be signed by the witness and are not substantive evidence in court, but used for contradiction under Article 140 QSO.'
      },
      {
        title: '14-Day Mandatory Limit for Challan',
        titleUr: 'چالان کی 14 روزہ حد',
        detail: 'Under Section 173(1) CrPC, police must submit the investigation report within 14 days of FIR registration.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Failing to associate independent local witnesses during search and recoveries',
        mistakeUr: 'برآمدگی کے وقت مقامی گواہوں کو شامل نہ کرنا',
        solution: 'Section 103 CrPC requires two or more respectable inhabitants of the locality to witness any search.'
      }
    ],

    practicalTips: [
      { tip: 'Always ask the IO for the daily Zimni number and date when inquiring about investigation progress.' }
    ],

    sections: [
      {
        title: 'Power of Police to Investigate Cognizable Case',
        titleUr: 'تفتیش کا اختیار',
        content: 'Under Section 156 CrPC, any officer in charge of a police station may investigate any cognizable case without an order of a Magistrate.',
        legalReference: 'Section 156 CrPC'
      },
      {
        title: 'Police Diary (Zimni)',
        titleUr: 'پولیس ڈائری (ضمنی)',
        content: 'The IO must enter daily progress in special case diaries (Zimni) under Sec 172 CrPC. These contain time of search, places visited, and statement summaries.',
        legalReference: 'Section 172 CrPC'
      }
    ],

    faqs: [
      {
        question: 'What is a police Challan under Section 173 CrPC?',
        answer: 'A Challan is the final report submitted by police to court after completing investigation, stating whether accused should be tried or discharged.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Under which section of CrPC are witness statements recorded during police investigation?',
        options: ['Section 154', 'Section 161', 'Section 164', 'Section 173'],
        answerIndex: 1,
        explanation: 'Section 161 CrPC empowers police to examine witnesses and record their statements.'
      }
    ],

    relatedIds: ['fir-guide', 'case-diary-guide', 'police-file-challan', 'recovery-memo-guide'],
    relatedLaws: [
      { name: 'Section 161 CrPC', sectionRef: 'CrPC 161' },
      { name: 'Section 173 CrPC', sectionRef: 'CrPC 173' }
    ]
  },

  {
    id: 'case-diary-guide',
    category: 'Police Practical Work',
    categoryUr: 'پولیس کا عملی کام',
    parentSection: 'police',
    title: 'Case Diary (Zimni) Writing & Legal Rules',
    titleUr: 'کیس ڈائری (ضمنی) لکھنے کا طریقہ کار اور قوانین',
    shortDesc: 'A complete practical guide to writing Police Case Diaries (Zimni) under Section 172 CrPC and Police Rules 25.53.',
    iconName: 'BookOpen',
    purpose: 'To instruct police officers and legal practitioners on how Zimnis are recorded, maintained, and used in court proceedings.',
    targetAudience: 'Police officers, prosecutors, judges, and criminal defense attorneys.',
    timeline: 'Maintained daily during ongoing investigation.',
    fees: 'Free',
    version: 'v2.0',
    lastUpdated: 'July 2026',
    sourceReference: 'Section 172 CrPC 1898; Police Rules 1934 Rule 25.53',

    steps: [
      {
        title: 'Opening the Zimni',
        titleUr: 'ضمنی کا آغاز',
        desc: 'Enter FIR number, date, time, section of law, name of IO, and departure time from police station.'
      },
      {
        title: 'Recording Investigation Details',
        titleUr: 'تفتیش کی تفصیلات',
        desc: 'Document exact places visited, persons examined, items seized, and observations made.'
      },
      {
        title: 'Closing and Dispatch',
        titleUr: 'اختتام اور ارسال',
        desc: 'Sign the Zimni with date and timestamp, and dispatch carbon copies to superior police officers (DSP/SP).'
      }
    ],

    requiredDocuments: [
      { name: 'Police Form 25.53 (Zimni Book)', nameUr: 'فارم ضمنی 25.53' },
      { name: 'FIR Copy', nameUr: 'نقوشِ ایف آئی آر' }
    ],

    legalPoints: [
      {
        title: 'Privileged Document Status',
        titleUr: 'راز داری کی حیثیت',
        detail: 'Neither the accused nor his agent is entitled to call for or inspect police diaries except under narrow exceptions under Sec 172 CrPC.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Failing to record timestamps for movements and search operations',
        mistakeUr: 'وقت کا اندراج نہ کرنا',
        solution: 'Every entry in the Zimni must state the exact hour and minute of activity.'
      }
    ],

    practicalTips: [
      { tip: 'Courts can use case diaries to aid inquiry or trial, but not as substantive evidence of guilt.' }
    ],

    sections: [
      {
        title: 'Legal Requirement of Section 172 CrPC',
        titleUr: 'دفعہ 172 کا قانون',
        content: 'Every police officer making an investigation shall day by day enter his proceedings in a diary, setting forth the time at which information reached him, time of starting and ending investigation.',
        legalReference: 'Section 172 CrPC'
      }
    ],

    faqs: [
      {
        question: 'Can the defense lawyer inspect Zimnis in court?',
        answer: 'Generally no, unless the IO uses the diary to refresh memory or court uses it for contradicting the officer under QSO.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Under which section of CrPC is the Police Case Diary (Zimni) maintained?',
        options: ['Section 154', 'Section 167', 'Section 172', 'Section 173'],
        answerIndex: 2,
        explanation: 'Section 172 CrPC dictates the daily maintenance of police investigation diaries.'
      }
    ],

    relatedIds: ['police-investigation', 'police-file-challan', 'recovery-memo-guide'],
    relatedLaws: [{ name: 'Section 172 CrPC', sectionRef: 'CrPC 172' }],
    officialSources: [{ title: 'Police Rules 1934', reference: 'Chapter XXV Rule 53' }]
  },

  {
    id: 'police-file-challan',
    category: 'Police Practical Work',
    categoryUr: 'پولیس کا عملی کام',
    parentSection: 'police',
    title: 'Police File & Final Challan Report (Sec 173 CrPC)',
    titleUr: 'پولیس فائل اور حتمی چالان رپورٹ (دفعہ 173 CrPC)',
    shortDesc: 'Detailed procedural breakdown of preparing police file, interim/final Challan, Column 2, Column 3 & Column 4 accused classification.',
    iconName: 'FileCheck',
    purpose: 'To explain the structure of police report under Section 173 CrPC, including interim challan, final challan, and supplementary challan.',
    targetAudience: 'Police officers, magistrates, court clerks, and defense lawyers.',
    timeline: '14 days for completion after FIR registration.',
    fees: 'Free',
    version: 'v2.1',
    lastUpdated: 'July 2026',
    sourceReference: 'Section 173 CrPC 1898; Police Rules 1934 Chapter XXV',

    steps: [
      {
        title: 'Compilation of Misl-e-Tafteesh (Investigation File)',
        titleUr: 'مسل تفتیش کی تیاری',
        desc: 'Gather FIR, Zimnis, 161 statements, Recovery Memos, Site Plan, and Forensic Reports.'
      },
      {
        title: 'Classification of Accused into Columns',
        titleUr: 'ملزمان کی کالم وار درجہ بندی',
        desc: 'Column 2 (Innocent/Discharged), Column 3 (Absconders/Proclaimed), Column 4 (In Custody/Bail).'
      },
      {
        title: 'Scrutiny by Prosecution Branch',
        titleUr: 'پراسیکیوشن برانچ سے پڑتال',
        desc: 'Public Prosecutor reviews the file for legal defects before court submission.'
      },
      {
        title: 'Submission to Magistrate',
        titleUr: 'مجسٹریٹ کی عدالت میں پیشی',
        desc: 'Submit Challan to the concerned Magistrate for taking judicial cognizance.'
      }
    ],

    requiredDocuments: [
      { name: 'Challan Form 25.56(1)', nameUr: 'چالان فارم' },
      { name: 'Index of Documents', nameUr: 'فہرست دستاویزات' },
      { name: 'List of Prosecution Witnesses (PWs)', nameUr: 'فہرست گواہان' }
    ],

    legalPoints: [
      {
        title: 'Interim Challan (Kacha Challan)',
        titleUr: 'عاریتی/عبوری چالان',
        detail: 'If investigation is incomplete within 14 days, IO must submit an Interim Challan under Sec 173(1) proviso.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Delaying court trial by not submitting interim challan when expert report is pending',
        mistakeUr: 'لیبارٹری رپورٹ کا انتظار کر کے چالان روکنا',
        solution: 'Submit interim challan immediately and file supplementary challan when PFSA report arrives.'
      }
    ],

    practicalTips: [
      { tip: 'Check Column 2 carefully: if police place an accused in Column 2, court can still summon them if prima facie evidence exists.' }
    ],

    sections: [
      {
        title: 'Columns of a Police Challan',
        titleUr: 'چالان کے کالم',
        content: 'Challan contains 7 distinct columns detailing complainant, non-sent up accused, absconders, arrested accused, seized property, offense sections, and PW list.',
        legalReference: 'Section 173 CrPC'
      }
    ],

    faqs: [
      {
        question: 'Is Magistrate bound by police opinion in Challan?',
        answer: 'No. The Magistrate can disagree with police opinion and agree/disagree with placing accused in Column 2.'
      }
    ],

    relatedMcqs: [
      {
        question: 'In which column of police Challan are proclaimed offenders listed?',
        options: ['Column 1', 'Column 2', 'Column 3', 'Column 4'],
        answerIndex: 2,
        explanation: 'Column 3 lists absconding or proclaimed offenders.'
      }
    ],

    relatedIds: ['police-investigation', 'case-diary-guide', 'court-process', 'io-opinion-guide'],
    relatedLaws: [{ name: 'Section 173 CrPC', sectionRef: 'CrPC 173' }]
  },

  {
    id: 'recovery-memo-guide',
    category: 'Police Practical Work',
    categoryUr: 'پولیس کا عملی کام',
    parentSection: 'police',
    title: 'Recovery Memo (Fard-e-Inkishaf & Pashandgi) Guide',
    titleUr: 'فرد انکشاف اور فرد برآمدگی کا طریقہ کار',
    shortDesc: 'Comprehensive guide to drafting Recovery Memos, search rules under Sec 103 CrPC, and evidence admissibility under Article 40 QSO 1984.',
    iconName: 'Archive',
    purpose: 'To teach law enforcement and legal professionals how to prepare legally sound recovery memos for weapons, narcotics, stolen goods, or instruments of crime.',
    targetAudience: 'Investigation Officers, defense attorneys, and judges.',
    timeline: 'Prepared immediately at the time of recovery/seizure.',
    fees: 'Free',
    version: 'v2.0',
    lastUpdated: 'July 2026',
    sourceReference: 'Section 103 CrPC 1898; Article 40 Qanun-e-Shahadat Order 1984',

    steps: [
      {
        title: 'Disclosure Statement (Fard-e-Inkishaf)',
        titleUr: 'فردِ انکشاف',
        desc: 'Record accused statement while in police custody indicating knowledge of hidden object.'
      },
      {
        title: 'Associating Local Mashroods (Witnesses)',
        titleUr: 'گواہانِ موقع کی شمولیت',
        desc: 'Call two independent, respectable persons of the locality as required under Sec 103 CrPC.'
      },
      {
        title: 'Recovery and Seizure',
        titleUr: 'برآمدگی اور ضبطگی',
        desc: 'Proceed to location, recover item, put identification seal/parcel (Panda) on it.'
      },
      {
        title: 'Drafting Fard-e-Pashandgi (Seizure Memo)',
        titleUr: 'فردِ پشاندگی/مقبوضگی کا مسودہ',
        desc: 'Write item description, serial numbers, date, time, location, and obtain signatures of witnesses and accused.'
      }
    ],

    requiredDocuments: [
      { name: 'Recovery Memo Form', nameUr: 'فرد برآمدگی فارم' },
      { name: 'Seizure Seal Sample (Mohar)', nameUr: 'نمونہ مہر' }
    ],

    legalPoints: [
      {
        title: 'Article 40 QSO Admissibility',
        titleUr: 'آرٹیکل 40 کا قانون',
        detail: 'Only that portion of accused disclosure statement which directly leads to the discovery of a new fact is admissible in evidence.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Using police officials as recovery witnesses when independent citizens were easily available',
        mistakeUr: 'صرف پولیس اہلکاروں کو گواہ بنانا',
        solution: 'Section 103 CrPC mandates joining local independent citizens unless impossible.'
      }
    ],

    practicalTips: [
      { tip: 'Ensure the parcel (Panda) is sealed on spot and handed over to Malkhana Moharrir without delay.' }
    ],

    sections: [
      {
        title: 'Distinction Between Fard-e-Inkishaf and Fard-e-Mqboodgi',
        titleUr: 'فردِ انکشاف اور فردِ مقبوضگی میں فرق',
        content: 'Fard Inkishaf is the recorded disclosure statement of the suspect. Fard Mqboodgi is the actual seizure document made after recovering the weapon/item.',
        legalReference: 'Article 40 QSO 1984 & Sec 103 CrPC'
      }
    ],

    faqs: [
      {
        question: 'Does failure of Sec 103 CrPC compliance render recovery totally illegal?',
        answer: 'Courts scrutinize uncorroborated recoveries strictly if Sec 103 CrPC was deliberately flouted without valid explanation.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Which article of QSO 1984 makes information leading to discovery admissible?',
        options: ['Article 15', 'Article 37', 'Article 40', 'Article 164'],
        answerIndex: 2,
        explanation: 'Article 40 QSO governs information received from an accused leading to discovery.'
      }
    ],

    relatedIds: ['police-investigation', 'evidence-collection-guide', 'laws-qso'],
    relatedLaws: [{ name: 'Article 40 QSO 1984', sectionRef: 'QSO 40' }]
  },

  {
    id: 'arrest-memo-guide',
    category: 'Police Practical Work',
    categoryUr: 'پولیس کا عملی کام',
    parentSection: 'police',
    title: 'Arrest Memo (Fard-e-Gireftari) & Search Rules',
    titleUr: 'فرد گرفتاری، جامہ تلاشی اور قانونی طریقہ کار',
    shortDesc: 'Practical rules for preparing Arrest Memos (Fard-e-Gireftari), personal search (Jama Talashi), female arrest protocols, and Sec 54 CrPC compliance.',
    iconName: 'UserX',
    purpose: 'To explain the mandatory legal formalities during arrest, personal search, and drafting Fard-e-Gireftari under CrPC.',
    targetAudience: 'Police personnel, criminal lawyers, human rights defenders.',
    timeline: 'Prepared immediately upon arrest.',
    fees: 'Free',
    version: 'v2.1',
    lastUpdated: 'July 2026',
    sourceReference: 'Sections 46-54, 51 CrPC 1898; Article 10 Constitution of Pakistan',

    steps: [
      {
        title: 'Informing Grounds of Arrest',
        titleUr: 'گرفتاری کی وجہ بتانا',
        desc: 'Inform accused person immediately of the reasons for arrest under Article 10(1) Constitution.'
      },
      {
        title: 'Personal Search (Jama Talashi)',
        titleUr: 'جامہ تلاشی',
        desc: 'Conduct personal search under Sec 51 CrPC and prepare list of articles found (watch, cash, phone).'
      },
      {
        title: 'Drafting Fard-e-Gireftari',
        titleUr: 'فرد گرفتاری کا مسودہ',
        desc: 'Record date, time, location of arrest, physical condition of accused, and obtain witness signatures.'
      },
      {
        title: 'Informing Family/Counsel',
        titleUr: 'اہلِ خانہ یا وکیل کو اطلاع',
        desc: 'Allow suspect to inform relatives or lawyer of the arrest.'
      }
    ],

    requiredDocuments: [
      { name: 'Arrest Memo Form (Fard Gireftari)', nameUr: 'فرد گرفتاری فارم' },
      { name: 'Jama Talashi Register Form', nameUr: 'فارم جامہ تلاشی' }
    ],

    legalPoints: [
      {
        title: 'Female Arrest Safeguards',
        titleUr: 'خواتین کی گرفتاری کے قوانین',
        detail: 'Women must be arrested exclusively by female police officers and searched by female personnel with strict modesty under Sec 52 CrPC.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Detaining accused beyond 24 hours without Magistrate remand order',
        mistakeUr: '24 گھنٹے سے زائد غیر قانونی حراست',
        solution: 'Sec 61 CrPC strictly forbids police custody over 24 hours excluding journey time without judicial remand.'
      }
    ],

    practicalTips: [
      { tip: 'Always record exact bodily marks or injuries present on suspect at the time of arrest to prevent false torture allegations.' }
    ],

    sections: [
      {
        title: 'Constitutional & Statutory Framework',
        titleUr: 'آئینی و قانونی فریم ورک',
        content: 'Article 10 of Constitution and Sections 46-62 CrPC safeguard suspects against unlawful arrest and arbitrary detention.',
        legalReference: 'Article 10 Constitution & Sec 54 CrPC'
      }
    ],

    faqs: [
      {
        question: 'Must police show arrest warrant for cognizable crimes?',
        answer: 'No, under Sec 54 CrPC police can arrest without warrant for cognizable crimes, but grounds must be disclosed.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Within how many hours must an arrested person be produced before a Magistrate?',
        options: ['12 hours', '24 hours', '48 hours', '72 hours'],
        answerIndex: 1,
        explanation: 'Section 61 CrPC mandates production before Magistrate within 24 hours.'
      }
    ],

    relatedIds: ['arrest', 'remand-procedure-guide', 'police-investigation'],
    relatedLaws: [{ name: 'Section 51 & 61 CrPC', sectionRef: 'CrPC 51, 61' }]
  },

  {
    id: 'site-plan-guide',
    category: 'Police Practical Work',
    categoryUr: 'پولیس کا عملی کام',
    parentSection: 'police',
    title: 'Crime Scene Site Plan (Naksha Mauqa) Preparation',
    titleUr: 'جائے وقوعہ کا نقشہ موقع بنانے کا طریقہ کار',
    shortDesc: 'Step-by-step guide to drafting scaled and unscaled Site Plans (Naksha Mauqa) by IO and Revenue Patwari.',
    iconName: 'Map',
    purpose: 'To explain the legal importance, drafting methodology, and court admissibility of Site Plans in criminal cases.',
    targetAudience: 'IOs, draftsman, lawyers, and judiciary.',
    timeline: 'Prepared on first crime scene visit.',
    fees: 'Free',
    version: 'v2.0',
    lastUpdated: 'July 2026',
    sourceReference: 'Police Rules 1934 Chapter XXV Rule 25.13',

    steps: [
      {
        title: 'Unscaled Rough Sketch (Naksha Nazri)',
        titleUr: 'غیر پیمائشی نری نقشہ',
        desc: 'IO draws immediate hand sketch indicating North direction, crime spot, witness locations, and bullet shell points.'
      },
      {
        title: 'Scaled Revenue Plan (Naksha Paimashi)',
        titleUr: 'پیمائشی باقاعدہ نقشہ',
        desc: 'Revenue Patwari/Draftsman visits spot, measures exact distances in feet/inches, and creates scaled diagram.'
      },
      {
        title: 'Index Notes and Legend',
        titleUr: 'حاشیائی نوٹس اور علامات',
        desc: 'Assign alphabet points (A: Spot where victim stood, B: Culprit firing position, C: Eyewitness spot).'
      }
    ],

    requiredDocuments: [
      { name: 'Naksha Mauqa Sheet', nameUr: 'نقشہ موقع شیٹ' },
      { name: 'Patwari Khasra Map (if rural area)', nameUr: 'عکس شجرہ/کسرہ' }
    ],

    legalPoints: [
      {
        title: 'Evidentiary Status of Site Plan Notes',
        titleUr: 'نقشہ موقع پر درج تحریر کا ثبوتی مقام',
        detail: 'Explanatory notes written on site plan by IO based on 161 statements are not substantive evidence unless witness confirms them in court.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Discrepancy between distance mentioned in FIR/statements and scaled site plan',
        mistakeUr: 'بیانات اور نقشے میں فاصلے کا تضاد',
        solution: 'Ensure precise physical measurement with measuring tape instead of eye estimation.'
      }
    ],

    practicalTips: [
      { tip: 'Mark fixed landmarks (electricity pole, shop number, road milestone) to anchor the site plan permanently.' }
    ],

    sections: [
      {
        title: 'Rule 25.13 Police Rules 1934',
        titleUr: 'پولیس رولز 1934 کا طریقہ کار',
        content: 'In serious cases like murder or dacoity, IO must prepare a detailed site plan showing physical features, light sources, and line of sight.',
        legalReference: 'Police Rules 1934 Rule 25.13'
      }
    ],

    faqs: [
      {
        question: 'Who prepares the scaled site plan?',
        answer: 'A qualified Revenue Patwari or Police Draftsman prepares the scaled site plan.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Which rule of Police Rules 1934 governs crime scene site plans?',
        options: ['Rule 24.5', 'Rule 25.13', 'Rule 25.53', 'Rule 26.2'],
        answerIndex: 1,
        explanation: 'Rule 25.13 specifies instructions for preparing site plans.'
      }
    ],

    relatedIds: ['police-investigation', 'witness-statements-guide', 'court-file-guide'],
    relatedLaws: [{ name: 'Police Rules 1934 Rule 25.13', sectionRef: 'PR 25.13' }]
  },

  {
    id: 'remand-procedure-guide',
    category: 'Police Practical Work',
    categoryUr: 'پولیس کا عملی کام',
    parentSection: 'police',
    title: 'Remand Procedure: Physical vs Judicial Custody',
    titleUr: 'جسمانی اور جوڈیشل ریمانڈ کا مکمل طریقہ کار',
    shortDesc: 'Master the legal grounds for physical remand under Sec 167 CrPC, judicial remand, maximum limits, and Magistrate duties.',
    iconName: 'Clock',
    purpose: 'To elucidate the judicial process of granting or refusing police physical remand and transferring accused to judicial custody.',
    targetAudience: 'Magistrates, prosecutors, police officers, defense counsel.',
    timeline: 'First production within 24 hours of arrest; maximum 14 days total physical remand.',
    fees: 'Free',
    version: 'v2.2',
    lastUpdated: 'July 2026',
    sourceReference: 'Sections 61 & 167 CrPC 1898; High Court Rules & Orders Volume III',

    steps: [
      {
        title: 'Production Before Magistrate',
        titleUr: 'مجسٹریٹ کے سامنے پیشی',
        desc: 'Police present accused within 24 hours with application explaining reasons for physical custody.'
      },
      {
        title: 'Magistrate Judicial Scrutiny',
        titleUr: 'مجسٹریٹ کی عدالتی پڑتال',
        desc: 'Magistrate examines case diary (Zimni), listens to accused and defense attorney objections.'
      },
      {
        title: 'Passing Remand Order',
        titleUr: 'ریمانڈ کے احکامات',
        desc: 'Magistrate grants physical remand in small blocks (2-3 days) or refuses and sends accused to Judicial Lockup (Jail).'
      },
      {
        title: 'Mandatory Medical Examination',
        titleUr: 'لازمی طبی معائنہ',
        desc: 'Accused undergoes medical checkup before and after physical remand to prevent custodial torture.'
      }
    ],

    requiredDocuments: [
      { name: 'Remand Application Form', nameUr: 'درخواست ریمانڈ' },
      { name: 'Copies of Police Zimnis', nameUr: 'نقول ضمنیات' },
      { name: 'Initial MLC/Medical Report', nameUr: 'میڈیکل رپورٹ' }
    ],

    legalPoints: [
      {
        title: 'Remand is an Exception, Not Routine',
        titleUr: 'ریمانڈ معمول نہیں بلکہ استثناء ہے',
        detail: 'High Court guidelines strictly direct Magistrates not to grant physical remand mechanically without valid justification.'
      },
      {
        title: '14 Days Maximum Ceiling',
        titleUr: 'زیادہ سے زیادہ 14 دن کی حد',
        detail: 'Total physical remand cannot exceed 14 days in aggregate under Section 167 CrPC.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Requesting physical remand without producing accused physically in court',
        mistakeUr: 'ملزم کو پیش کیے بغیر ریمانڈ مانگنا',
        solution: 'Physical presence of the accused before the Magistrate is mandatory for granting remand.'
      }
    ],

    practicalTips: [
      { tip: 'Defense lawyers should immediately point out lack of progress in Zimni or physical torture signs to get remand rejected.' }
    ],

    sections: [
      {
        title: 'Physical Remand vs Judicial Remand',
        titleUr: 'جسمانی بمقابلہ جوڈیشل ریمانڈ',
        content: 'Physical Remand keeps accused in police station lockup for interrogation and evidence recovery. Judicial Remand transfers suspect to prison (Jail) under judicial custody.',
        legalReference: 'Section 167 CrPC'
      }
    ],

    faqs: [
      {
        question: 'Can police interrogate accused during judicial remand?',
        answer: 'No, unless special written permission is granted by the competent trial court judge.'
      }
    ],

    relatedMcqs: [
      {
        question: 'What is the maximum aggregate period of physical remand allowed under Section 167 CrPC?',
        options: ['7 days', '14 days', '30 days', '90 days'],
        answerIndex: 1,
        explanation: 'Section 167 CrPC limits total physical remand to 14 days.'
      }
    ],

    relatedIds: ['arrest', 'arrest-memo-guide', 'bail', 'police-investigation'],
    relatedLaws: [{ name: 'Section 167 CrPC', sectionRef: 'CrPC 167' }]
  },

  {
    id: 'medical-exam-guide',
    category: 'Police Practical Work',
    categoryUr: 'پولیس کا عملی کام',
    parentSection: 'police',
    title: 'Medical Examination & Medico-Legal Report (MLR)',
    titleUr: 'میڈیکل ایگزامینیشن اور میڈیکو لیگل رپورٹ (MLR) کا طریقہ',
    shortDesc: 'Guide to obtaining Medico-Legal Certificates (MLC/MLR), injuries classification under PPC, and DNA/forensic sample collection.',
    iconName: 'Activity',
    purpose: 'To detail the procedure for medical examination of victims/accused, injury documentation under Hurt Laws (Shajjah/Jurh), and MLR generation.',
    targetAudience: 'Doctors, Medical Officers, Police IOs, prosecutors, and injury victims.',
    timeline: 'Immediate upon arrival at hospital.',
    fees: 'Free in government hospitals.',
    version: 'v2.0',
    lastUpdated: 'July 2026',
    sourceReference: 'Sections 332-337 PPC 1860; Health Department MLR Instructions',

    steps: [
      {
        title: 'Police Docket (Chitti) Issuance',
        titleUr: 'پولیس چٹھی کا اجرا',
        desc: 'Police issue formal medical examination docket directing victim/accused to Government Hospital.'
      },
      {
        title: 'Examination by Woman/Male Medical Officer',
        titleUr: 'طبی معائنہ',
        desc: 'Doctor examines injuries, notes age, size, depth, nature of weapon, and takes photos.'
      },
      {
        title: 'Issuance of Provisional MLR',
        titleUr: 'ابتدائی میڈیکو لیگل رپورٹ',
        desc: 'Doctor issues initial MLR noting provisional injury classification.'
      },
      {
        title: 'Radiological / X-Ray / Forensic Opinions',
        titleUr: 'ایکسرے اور فارنزک رائے',
        desc: 'Send patient for X-Ray/CT-Scan to determine bone fracture before issuing Final MLR.'
      }
    ],

    requiredDocuments: [
      { name: 'Police Medical Docket', nameUr: 'پولیس چٹھی' },
      { name: 'Victim CNIC / B-Form', nameUr: 'شناختی کارڈ' }
    ],

    legalPoints: [
      {
        title: 'Classification of Hurts under PPC',
        titleUr: 'تعزیراتِ پاکستان میں زخموں کی اقسام',
        detail: 'Hurts are classified into Shajjah (head/face injuries) and Jurh (body injuries: Jaifah vs Ghayr-Jaifah) under Sections 332-337 PPC.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Delay in taking victim to hospital causing healing of superficial marks',
        mistakeUr: 'ہسپتال لے جانے میں تاخیر',
        solution: 'Always obtain police docket or visit emergency immediately to preserve injury evidence.'
      }
    ],

    practicalTips: [
      { tip: 'In sexual assault or rape cases, ensure Potency Test and DNA collection kits are processed immediately within strict timeframes.' }
    ],

    sections: [
      {
        title: 'Importance of Medico-Legal Certificate (MLC)',
        titleUr: 'میڈیکو لیگل سرٹیفکیٹ کی اہمیت',
        content: 'MLR is expert medical opinion under Article 59 QSO. It determines whether offense is bailable or non-bailable based on injury severity.',
        legalReference: 'Sections 332-337 PPC & Article 59 QSO'
      }
    ],

    faqs: [
      {
        question: 'Can private hospitals issue official MLR for criminal cases?',
        answer: 'Generally no, official MLR recognized by courts must be issued by designated Government Medical Officers.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Under PPC, what is an injury on the head or face called?',
        options: ['Jurh', 'Shajjah', 'Itlaf-i-Udw', 'Arsh'],
        answerIndex: 1,
        explanation: 'Shajjah refers specifically to hurt caused on head or face.'
      }
    ],

    relatedIds: ['fir-guide', 'police-investigation', 'laws-ppc'],
    relatedLaws: [{ name: 'Sections 332-337 PPC', sectionRef: 'PPC 332-337' }]
  },

  {
    id: 'witness-statements-guide',
    category: 'Police Practical Work',
    categoryUr: 'پولیس کا عملی کام',
    parentSection: 'police',
    title: 'Recording Witness Statements (Sec 161 & 164 CrPC)',
    titleUr: 'گواہوں کے بیانات کا طریقہ کار (دفعہ 161 اور 164 CrPC)',
    shortDesc: 'Understand the critical legal differences between Police Statements (Sec 161 CrPC) and Judicial Confessions/Statements (Sec 164 CrPC).',
    iconName: 'MessageSquare',
    purpose: 'To compare unsworn police statements with sworn judicial statements before Magistrates and their evidentiary value.',
    targetAudience: 'Lawyers, police officers, judges, eye-witnesses.',
    timeline: '161 recorded during police investigation; 164 recorded before Magistrate.',
    fees: 'Free',
    version: 'v2.1',
    lastUpdated: 'July 2026',
    sourceReference: 'Sections 161, 164 CrPC 1898; Articles 37-43 QSO 1984',

    steps: [
      {
        title: 'Recording Sec 161 CrPC Statement',
        titleUr: 'دفعہ 161 کا بیان',
        desc: 'IO questions witness, writes down narrative in case diary. Witness does NOT sign it.'
      },
      {
        title: 'Application for Sec 164 CrPC Judicial Statement',
        titleUr: 'دفعہ 164 کے بیان کی درخواست',
        desc: 'IO or witness applies to Magistrate for recording sworn statement/confession.'
      },
      {
        title: 'Magistrate Warning & Reflection Time',
        titleUr: 'مجسٹریٹ کی تنبیہ اور سوچنے کا وقت',
        desc: 'Magistrate warns suspect that confession is voluntary and gives reflection time free from police presence.'
      },
      {
        title: 'Recording Sec 164 Certificate',
        titleUr: 'دفعہ 164 کا اندراج اور تصدیق',
        desc: 'Magistrate records statement under oath and appends mandatory judicial certificate.'
      }
    ],

    requiredDocuments: [
      { name: 'Sec 161 Statement Form', nameUr: 'فارم بیان 161' },
      { name: 'Sec 164 Judicial Form', nameUr: 'فارم بیان 164' }
    ],

    legalPoints: [
      {
        title: 'Sec 161 Statements Cannot be Signed',
        titleUr: 'دفعہ 161 کے بیان پر دستخط نہیں ہوتے',
        detail: 'Under Sec 162 CrPC, statements made to police shall not be signed by the person making them.'
      },
      {
        title: 'Retracted Confession Warning',
        titleUr: 'انحرافی بیان کا انتباہ',
        detail: 'Confession recorded under Sec 164 must be completely voluntary; forced confessions are void under Article 37 QSO.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Police remaining inside court room while Magistrate records Sec 164 statement',
        mistakeUr: 'بیان کے وقت پولیس کا عدالت میں موجود رہنا',
        solution: 'Magistrate must remove all police personnel from court room to ensure free and voluntary atmosphere.'
      }
    ],

    practicalTips: [
      { tip: 'For vulnerable victims (female victims, child witnesses), request Sec 164 CrPC recording immediately to preserve testimony.' }
    ],

    sections: [
      {
        title: 'Sec 161 vs Sec 164 CrPC Comparison',
        titleUr: 'تقابلی جائزہ',
        content: 'Sec 161 statement is unsworn before police and non-substantive. Sec 164 statement is sworn before Magistrate and holds strong evidentiary value.',
        legalReference: 'Sec 161 & 164 CrPC'
      }
    ],

    faqs: [
      {
        question: 'Can a witness be prosecuted for changing Sec 164 statement in trial?',
        answer: 'Yes, perjury proceedings under Section 193 PPC can be initiated for making conflicting sworn statements.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Under which section of CrPC is a judicial confession recorded by a Magistrate?',
        options: ['Section 154', 'Section 161', 'Section 164', 'Section 342'],
        answerIndex: 2,
        explanation: 'Section 164 CrPC authorizes Magistrates to record statements and confessions.'
      }
    ],

    relatedIds: ['police-investigation', 'court-process', 'laws-qso'],
    relatedLaws: [{ name: 'Section 161 & 164 CrPC', sectionRef: 'CrPC 161, 164' }]
  },

  {
    id: 'evidence-collection-guide',
    category: 'Police Practical Work',
    categoryUr: 'پولیس کا عملی کام',
    parentSection: 'police',
    title: 'Evidence Collection, Chain of Custody & Malkhana Rules',
    titleUr: 'شواہد کا حصول، زنجیرِ تحویل (Chain of Custody) اور مالخانہ کے قواعد',
    shortDesc: 'A practical guide to securing physical evidence, forensic packaging, PFSA dispatch, and Malkhana register maintenance.',
    iconName: 'Package',
    purpose: 'To teach proper evidence preservation, preventing contamination, and establishing unbroken chain of custody for court trial.',
    targetAudience: 'Forensic experts, IOs, Malkhana Moharrir, and criminal attorneys.',
    timeline: 'Immediate dispatch to Punjab Forensic Science Agency (PFSA) within 72 hours.',
    fees: 'Free',
    version: 'v2.0',
    lastUpdated: 'July 2026',
    sourceReference: 'Police Rules 1934 Chapter XXII; PFSA Standard Operating Procedures',

    steps: [
      {
        title: 'Evidence Collection at Crime Scene',
        titleUr: 'جائے وقوعہ سے شواہد اٹھانا',
        desc: 'Collect blood samples, empty shells, weapons, fingerprints using sterile gloves and containers.'
      },
      {
        title: 'Sealing in Parcels (Panda / Parcel)',
        titleUr: 'پارسل تیار کرنا اور مہر لگانا',
        desc: 'Wrap item in cloth parcel, place wax seals (Mohar), and assign distinctive mark.'
      },
      {
        title: 'Deposit in Station Malkhana (Register No. 19)',
        titleUr: 'مالخانہ میں جمع کروانا (رجسٹر 19)',
        desc: 'Hand over parcel to Malkhana Moharrir and record entry in Register 19.'
      },
      {
        title: 'Dispatch to Forensic Lab (PFSA)',
        titleUr: 'فارنزک لیبارٹری ارسال کرنا',
        desc: 'Send parcel through police constable (Road Certificate) ensuring unbroken Chain of Custody.'
      }
    ],

    requiredDocuments: [
      { name: 'Road Certificate (RC)', nameUr: 'روڈ سرٹیفکیٹ' },
      { name: 'Malkhana Register No. 19 Copy', nameUr: 'رجسٹر نمبر 19 کی کاپی' },
      { name: 'PFSA Dispatch Docket', nameUr: 'پی ایف ایس اے فارم' }
    ],

    legalPoints: [
      {
        title: 'Unbroken Chain of Custody Requirement',
        titleUr: 'زنجیرِ تحویل کی باقاعدگی',
        detail: 'If police fail to produce the Road Constable or Malkhana Moharrir to prove safe custody, the forensic report loses evidentiary value.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Delaying dispatch of blood/semen/DNA samples causing decomposition',
        mistakeUr: 'ڈی این اے یا خون کے نمونے بھیجنے میں تاخیر',
        solution: 'Biological samples must be preserved in cold storage and dispatched to PFSA immediately.'
      }
    ],

    practicalTips: [
      { tip: 'Defense lawyers must always cross-examine the Road Constable who carried parcels to PFSA to find custody gaps.' }
    ],

    sections: [
      {
        title: 'Register No. 19 Police Rules',
        titleUr: 'رجسٹر نمبر 19 کی اہمیت',
        content: 'Register 19 is the official property register maintained at every police station recording all seized items, case number, and disposal.',
        legalReference: 'Police Rules Chapter XXII'
      }
    ],

    faqs: [
      {
        question: 'What is PFSA?',
        answer: 'Punjab Forensic Science Agency (PFSA) is a state-of-the-art forensic laboratory handling DNA, ballistics, narcotics, and digital forensics.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Which police register is used for recording seized case property (Malkhana)?',
        options: ['Register No. 2', 'Register No. 9', 'Register No. 19', 'Register No. 24'],
        answerIndex: 2,
        explanation: 'Register No. 19 is the official Malkhana property register.'
      }
    ],

    relatedIds: ['recovery-memo-guide', 'police-investigation', 'laws-qso'],
    relatedLaws: [{ name: 'Police Rules Chapter XXII', sectionRef: 'PR 22.18' }]
  },

  {
    id: 'identification-parade-guide',
    category: 'Police Practical Work',
    categoryUr: 'پولیس کا عملی کام',
    parentSection: 'police',
    title: 'Identification Parade (Shanakht Parade) Guide',
    titleUr: 'شناخت پریڈ کا قانونی و عملی طریقہ کار',
    shortDesc: 'Learn the strict legal safeguards for conducting Identification Parade under Article 22 QSO 1984 before a Judicial Magistrate.',
    iconName: 'Eye',
    purpose: 'To guide Magistrates, police, and lawyers on conducting untainted identification parades for unknown accused persons.',
    targetAudience: 'Magistrates, IOs, defense counsel, eye-witnesses.',
    timeline: 'Must be conducted promptly after arrest without revealing suspect face.',
    fees: 'Free',
    version: 'v2.0',
    lastUpdated: 'July 2026',
    sourceReference: 'Article 22 Qanun-e-Shahadat Order 1984; High Court Rules & Orders',

    steps: [
      {
        title: 'Keeping Suspect Bapardah (Veiled)',
        titleUr: 'ملزم کو باپردہ رکھنا',
        desc: 'Suspect must be kept muffled/veiled from police station to jail to prevent witnesses from seeing his face beforehand.'
      },
      {
        title: 'Application to Judicial Magistrate',
        titleUr: 'مجسٹریٹ کو درخواست',
        desc: 'IO applies to Magistrate for arranging identification parade in District Jail.'
      },
      {
        title: 'Mixing Dummy Dummies (Dummies Ratio)',
        titleUr: 'ڈمی افراد کی شمولیت',
        desc: 'Mix 9 or 10 dummy persons of similar age, height, build, and attire for each suspect (1:9 or 1:10 ratio).'
      },
      {
        title: 'Conducting Test in Jail',
        titleUr: 'جیل میں ٹیسٹ کا انعقاد',
        desc: 'Magistrate conducts test, allows witness to identify suspect, and notes specific role assigned by witness.'
      }
    ],

    requiredDocuments: [
      { name: 'Identification Parade Application', nameUr: 'درخواست شناخت پریڈ' },
      { name: 'Magistrate Proceeding Certificate', nameUr: 'کارروائی سرٹیفکیٹ' }
    ],

    legalPoints: [
      {
        title: 'Ratio of Dummies',
        titleUr: 'ڈمی افراد کا تناسب',
        detail: 'Legal standard requires mixing at least 9 to 10 dummy persons per suspect.'
      },
      {
        title: 'Fatal Delay',
        titleUr: 'غیر ضروری تاخیر',
        detail: 'Unexplained delay in holding identification parade renders it suspicious in court.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Showing suspect face to witness at police station or court premises prior to parade',
        mistakeUr: 'پریڈ سے پہلے ملزم کا چہرہ گواہ کو دکھانا',
        solution: 'Keep suspect strictly Bapardah (muffled) and record certificate to that effect.'
      }
    ],

    practicalTips: [
      { tip: 'Magistrate must ask suspect if he has any objection regarding dummy placement or attire before bringing in witnesses.' }
    ],

    sections: [
      {
        title: 'Article 22 QSO 1984 Provisions',
        titleUr: 'آرٹیکل 22 کا قانون',
        content: 'Facts necessary to establish identity of any person or thing whose identity is relevant are admissible under Article 22 QSO.',
        legalReference: 'Article 22 QSO 1984'
      }
    ],

    faqs: [
      {
        question: 'Is identification parade needed if accused is already named in FIR?',
        answer: 'No. Identification parade is only required for unknown suspects whose names/identities were not known prior to crime.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Under which article of Qanun-e-Shahadat Order 1984 is Identification Parade conducted?',
        options: ['Article 17', 'Article 22', 'Article 37', 'Article 164'],
        answerIndex: 1,
        explanation: 'Article 22 QSO 1984 governs facts establishing identity.'
      }
    ],

    relatedIds: ['police-investigation', 'court-process', 'laws-qso'],
    relatedLaws: [{ name: 'Article 22 QSO 1984', sectionRef: 'QSO 22' }]
  },

  {
    id: 'io-opinion-guide',
    category: 'Police Practical Work',
    categoryUr: 'پولیس کا عملی کام',
    parentSection: 'police',
    title: 'Investigation Officer Final Opinion & Discharge',
    titleUr: 'تفتیشی افسر کی حتمی رائے اور ڈسچارج کا قانون',
    shortDesc: 'Understand how IO forms legal opinion, placing accused in Column 2, and discharge procedures under Sec 63 & 169 CrPC.',
    iconName: 'CheckCircle',
    purpose: 'To explain how police form final investigation opinion, legal weight of IO opinion, and Magistrate discharge powers.',
    targetAudience: 'IOs, Prosecutors, Criminal Defense Lawyers, Complainants.',
    timeline: 'Concluded at finalization of investigation.',
    fees: 'Free',
    version: 'v2.0',
    lastUpdated: 'July 2026',
    sourceReference: 'Sections 63, 169, 170, 173 CrPC 1898',

    steps: [
      {
        title: 'Evaluation of Evidence',
        titleUr: 'شواہد کا جائزہ',
        desc: 'IO weighs witness statements, alibi proof, forensic reports, and recoveries.'
      },
      {
        title: 'Forming Opinion (Innocent vs Guilty)',
        titleUr: 'رائے قائم کرنا (بے گناہ یا گناہگار)',
        desc: 'If evidence is deficient, IO forms opinion of innocence and recommends discharge.'
      },
      {
        title: 'Submission under Sec 169 CrPC / Discharge Application',
        titleUr: 'دفعہ 169 کے تحت رپورٹ یا ڈسچارج',
        desc: 'Submit report to Magistrate under Sec 169 CrPC or apply for discharge under Sec 63 CrPC.'
      }
    ],

    requiredDocuments: [
      { name: 'Discharge Application Form', nameUr: 'درخواست ڈسچارج' },
      { name: 'Zimnis Summary', nameUr: 'خلاصہ ضمنیات' }
    ],

    legalPoints: [
      {
        title: 'IO Opinion is Not Binding on Court',
        titleUr: 'تفتیشی افسر کی رائے عدالت پر لازم نہیں',
        detail: 'Police opinion regarding innocence or guilt is not binding on the court; Magistrate evaluates evidence independently.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Confusing "Discharge" under Sec 63 CrPC with "Acquittal" under Sec 245/265-K CrPC',
        mistakeUr: 'ڈسچارج کو بریت (Acquittal) سمجھنا',
        solution: 'Discharge is an administrative release from custody without full trial; fresh evidence can lead to re-arrest.'
      }
    ],

    practicalTips: [
      { tip: 'If IO declares an accused innocent falsely, complainant can file a protest petition before the Magistrate.' }
    ],

    sections: [
      {
        title: 'Sec 169 vs Sec 170 CrPC',
        titleUr: 'دفعہ 169 بمقابلہ 170',
        content: 'Sec 169 applies when evidence is deficient (release on bond). Sec 170 applies when evidence is sufficient (send accused to court for trial).',
        legalReference: 'Sections 169 & 170 CrPC'
      }
    ],

    faqs: [
      {
        question: 'Can police re-investigate a case after declaring accused innocent?',
        answer: 'Yes, police can conduct re-investigation or supplementary investigation if new material evidence emerges.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Under which section of CrPC is an accused released by police when evidence is deficient?',
        options: ['Section 154', 'Section 169', 'Section 173', 'Section 497'],
        answerIndex: 1,
        explanation: 'Section 169 CrPC provides for release of accused when evidence is deficient.'
      }
    ],

    relatedIds: ['police-file-challan', 'police-investigation', 'court-process'],
    relatedLaws: [{ name: 'Section 169 CrPC', sectionRef: 'CrPC 169' }]
  },

  {
    id: 'court-file-guide',
    category: 'Police Practical Work',
    categoryUr: 'پولیس کا عملی کام',
    parentSection: 'police',
    title: 'Preparation of Court File (Misl-e-Muqadma)',
    titleUr: 'کورٹ فائل (مسلِ مقدمہ) کی ترتیب اور تیاری',
    shortDesc: 'Step-by-step practical guide to arranging court files, exhibits, index, and page numbering for criminal trials.',
    iconName: 'Folder',
    purpose: 'To standardise the arrangement of judicial files and police dockets for judicial trial scrutiny.',
    targetAudience: 'Court Readers, Ahlmad, police Naib Court, prosecutors, junior lawyers.',
    timeline: 'Prepared prior to filing Challan in court.',
    fees: 'Free',
    version: 'v2.0',
    lastUpdated: 'July 2026',
    sourceReference: 'High Court Rules & Orders Volume IV; Police Rules 1934 Chapter XXVII',

    steps: [
      {
        title: 'Page Numbering and Indexing',
        titleUr: 'صفحہ بندی اور انڈیکس',
        desc: 'Number all pages sequentially and draft comprehensive index sheet (Fahrist Aurāq).'
      },
      {
        title: 'Separating Part A (Judicial File) and Part B (Administrative)',
        titleUr: 'پارٹ اے اور پارٹ بی میں تقسیم',
        desc: 'Part A contains FIR, Challan, 161 statements, Charge sheet, Judgment. Part B contains summons, notices, execution slips.'
      },
      {
        title: 'Labeling Exhibits (Ex. P1, Ex. D1)',
        titleUr: 'نمائش شواہد (Exhibits)',
        desc: 'Mark prosecution documents as Ex. P1, P2... and defense documents as Ex. D1, D2...'
      }
    ],

    requiredDocuments: [
      { name: 'Index Sheet Form', nameUr: 'فارم انڈیکس' },
      { name: 'Court Docket Folder', nameUr: 'کورٹ فائل فولڈر' }
    ],

    legalPoints: [
      {
        title: 'Supply of Copies to Accused (Sec 241-A / 265-C CrPC)',
        titleUr: 'ملزم کو نقلیں فراہم کرنا',
        detail: 'Under Sec 241-A or 265-C CrPC, court must deliver free copies of FIR, Challan, 161 statements, and inspection notes to accused at least 7 days before charge framing.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Failing to attach certified original copies of recovery memos in Part A',
        mistakeUr: 'اصل تصدیق شدہ کاپیاں لف نہ کرنا',
        solution: 'Ensure all primary documentary exhibits are safely stitched into Part A.'
      }
    ],

    practicalTips: [
      { tip: 'Always maintain a duplicate office copy (Naql File) at the police station for IO reference.' }
    ],

    sections: [
      {
        title: 'High Court Rules & Orders Instructions',
        titleUr: 'ہائی کورٹ رولز و آرڈرز کی ہدایات',
        content: 'Judicial files must be stitched neatly with durable covers, maintaining chronological order of ordersheets (Robaakar).',
        legalReference: 'High Court Rules Volume IV'
      }
    ],

    faqs: [
      {
        question: 'What is an Order Sheet (Fard-e-Hukm)?',
        answer: 'An Order Sheet is the official chronological log maintained by the judge recording every hearing date order.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Under which section of CrPC are copies of statements provided free of cost to the accused before trial?',
        options: ['Section 154', 'Section 173', 'Section 241-A / 265-C', 'Section 342'],
        answerIndex: 2,
        explanation: 'Section 241-A (Magistrate trial) and Sec 265-C (Sessions trial) mandate providing trial copies free of cost.'
      }
    ],

    relatedIds: ['police-file-challan', 'court-process', 'judgment-sentence-guide'],
    relatedLaws: [{ name: 'Section 241-A & 265-C CrPC', sectionRef: 'CrPC 241-A, 265-C' }]
  }
];
