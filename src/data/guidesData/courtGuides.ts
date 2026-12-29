import { Article } from "../guides";

export const courtGuides: Article[] = [
  {
    id: 'complaint-private-guide',
    category: 'Court Procedure',
    categoryUr: 'عدالتی طریقہ کار',
    parentSection: 'court',
    title: 'Private Criminal Complaint (Istighasa - Sec 200 CrPC)',
    titleUr: 'نجی استغاثہ (Private Complaint - دفعہ 200 CrPC)',
    shortDesc: 'A complete legal guide to filing a Private Complaint (Istighasa) directly in court when police refuse to register an FIR or conduct biased investigation.',
    iconName: 'Scale',
    purpose: 'To explain the procedural mechanism under Section 200 CrPC for initiating criminal proceedings directly before a Magistrate.',
    targetAudience: 'Complainants, victims of police inaction, criminal advocates, and law students.',
    timeline: 'Process initiated upon examination of complainant under oath.',
    fees: 'Nominal court fee stamp (Rs. 10 to Rs. 50).',
    version: 'v2.1',
    lastUpdated: 'July 2026',
    sourceReference: 'Sections 200-204, Code of Criminal Procedure (CrPC) 1898',

    steps: [
      {
        title: 'Drafting Istighasa Petition',
        titleUr: 'استغاثہ کا مسودہ',
        desc: 'Draft formal criminal complaint detailing facts, accused names, offense sections, and witness list.'
      },
      {
        title: 'Filing Before Area Magistrate',
        titleUr: 'علاوہ مجسٹریٹ کی خدمت میں پیشی',
        desc: 'File petition before the competent Judicial Magistrate having territorial jurisdiction.'
      },
      {
        title: 'Examination of Complainant under Oath (Sec 200 CrPC)',
        titleUr: 'حلف پر بیان (دفعہ 200)',
        desc: 'Magistrate records initial statement of complainant under oath and signs the proceeding.'
      },
      {
        title: 'Preliminary Inquiry or Police Report (Sec 202 CrPC)',
        titleUr: 'ابتدائی انکوائری (دفعہ 202)',
        desc: 'Magistrate may hold preliminary inquiry himself or direct police inquiry under Sec 202 CrPC.'
      },
      {
        title: 'Issuance of Process / Summons (Sec 204 CrPC)',
        titleUr: 'ملزم کو طلب کرنا (دفعہ 204)',
        desc: 'If prima facie case is made out, Magistrate issues summons/warrant to accused for trial.'
      }
    ],

    requiredDocuments: [
      { name: 'Signed Istighasa Petition', nameUr: 'دستخط شدہ درخواست استغاثہ' },
      { name: 'Affidavit of Complainant', nameUr: 'بیانِ حلفی' },
      { name: 'List of Prosecution Witnesses (PWs)', nameUr: 'فہرست گواہان' },
      { name: 'Documentary/Medical Evidence Copies', nameUr: 'نقول شواہد و میڈیکل رپورٹ' }
    ],

    legalPoints: [
      {
        title: 'Superiority of Private Complaint over Police Case',
        titleUr: 'استغاثہ کا پولیس چالان پر فوقیت',
        detail: 'Under High Court practice, if both a police challan and private complaint are pending for the same incident, the private complaint is tried first.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Failing to provide exact residential addresses of accused for process service',
        mistakeUr: 'ملزمان کے مکمل پتے درج نہ کرنا',
        solution: 'Always specify exact father names, CNICs, and verified residential addresses in the complaint.'
      }
    ],

    practicalTips: [
      { tip: 'Filing an Istighasa is the most effective remedy when police officers themselves are accused of crime or torture.' }
    ],

    sections: [
      {
        title: 'Procedure under Section 200 CrPC',
        titleUr: 'دفعہ 200 کا طریقہ کار',
        content: 'A Magistrate taking cognizance of an offense on complaint shall at once examine the complainant upon oath, reducing the substance to writing.',
        legalReference: 'Section 200 CrPC'
      }
    ],

    faqs: [
      {
        question: 'Can Istighasa be filed for non-bailable offences like murder?',
        answer: 'Yes, private complaint can be filed for any cognizable or non-cognizable crime. If murder, Magistrate commits file to Sessions Court.'
      }
    ],

    relatedEducationalSamples: [
      {
        title: 'Private Complaint (Istighasa) Draft under Sec 200 CrPC',
        titleUr: 'دفعہ 200 کے تحت نجی استغاثہ کا نمونہ',
        type: 'draft',
        content: `IN THE COURT OF ILLaQA MAGISTRATE, [CITY NAME]\n\nComplaint Case No. ____ / 2026\n\n[Complainant Name] S/o [Father Name] R/o [Address] ..... COMPLAINANT\nVERSUS\n1. [Accused 1 Name] S/o [Father Name] R/o [Address]\n2. [Accused 2 Name] S/o [Father Name] R/o [Address] ..... ACCUSED PERSONS\n\nPRIVATE COMPLAINT UNDER SECTION 200 CrPC FOR OFFENSES UNDER SECTIONS [Mention Sections e.g., 506/337-A PPC]\n\nRespectfully Sheweth:\n1. That complainant is a law-abiding citizen of Pakistan.\n2. That on [Date] at [Location], the accused persons committed [Brief facts].\n3. That complainant approached police station for FIR but police refused due to political influence.\n\nPRAYER:\nIt is humbly prayed that accused persons may kindly be summoned and tried in accordance with law.\n\nComplainant Signature: __________________`
      }
    ],

    relatedMcqs: [
      {
        question: 'Under which section of CrPC is a private criminal complaint recorded by a Magistrate?',
        options: ['Section 154', 'Section 164', 'Section 200', 'Section 497'],
        answerIndex: 2,
        explanation: 'Section 200 CrPC governs private criminal complaints before Magistrates.'
      }
    ],

    relatedIds: ['court-process', 'fir-guide', 'bail'],
    relatedLaws: [{ name: 'Section 200-204 CrPC', sectionRef: 'CrPC 200-204' }]
  },

  {
    id: 'court-process',
    category: 'Court Procedure',
    categoryUr: 'عدالتی طریقہ کار',
    parentSection: 'court',
    title: 'Criminal Trial & Court Hierarchy in Pakistan',
    titleUr: 'پاکستان میں فوجداری ٹرائل اور عدالتی نظام کا ڈھانچہ',
    shortDesc: 'Understand court jurisdiction, Magistrate Class 1/2/3, Sessions Court, High Court, and criminal trial stages.',
    iconName: 'Building',
    purpose: 'To provide a bird’s eye view of Pakistan criminal justice hierarchy and trial stages from charge framing to verdict.',
    targetAudience: 'Law students, litigants, journalists, police recruits.',
    timeline: 'Varies from 3 months to 2 years depending on court forum.',
    fees: 'Free / Court fees as applicable.',
    version: 'v2.3',
    lastUpdated: 'July 2026',
    sourceReference: 'CrPC 1898 Chapters XX (Magistrate Trial) & XXII-A (Sessions Trial)',

    steps: [
      {
        title: 'Cognizance & Supply of Copies (Sec 241-A / 265-C)',
        titleUr: 'سماعت اور نقلوں کی فراہمی',
        desc: 'Court takes cognizance of Challan and supplies free copies of evidence to accused.'
      },
      {
        title: 'Framing of Charge (Fard-e-Jurm)',
        titleUr: 'فردِ جرم کا عائد ہونا',
        desc: 'Judge reads out exact accusation to accused. Accused pleads Guilty or Claims Trial.'
      },
      {
        title: 'Prosecution Evidence (PWs & Exhibits)',
        titleUr: 'استغاثہ کی شہادت',
        desc: 'Prosecution witnesses give evidence on oath (Exam-in-Chief) and defense counsel cross-examines them.'
      },
      {
        title: 'Statement of Accused (Sec 342 CrPC)',
        titleUr: 'ملزم کا بیان (دفعہ 342)',
        desc: 'Court questions accused directly regarding incriminating circumstances in evidence.'
      },
      {
        title: 'Final Arguments & Judgment',
        titleUr: 'حتمی دلائل اور فیصلہ',
        desc: 'Prosecutor and Defense Counsel deliver oral arguments before Judge issues written verdict (Acquittal or Conviction).'
      }
    ],

    requiredDocuments: [
      { name: 'Police Challan File', nameUr: 'چالان مسل' },
      { name: 'Charge Sheet (Fard Jurm)', nameUr: 'فردِ جرم' },
      { name: 'Deposition Sheets (PW Statements)', nameUr: 'بیاناتِ گواہان' }
    ],

    legalPoints: [
      {
        title: 'Presumption of Innocence',
        titleUr: 'بے گناہی کا مفروضہ',
        detail: 'In Pakistani criminal jurisprudence, an accused is presumed innocent until proven guilty beyond reasonable doubt by prosecution.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Pleading guilty blindly at charge stage without consulting legal counsel',
        mistakeUr: 'وکیل سے مشورے کے بغیر صحتِ جرم تسلیم کرنا',
        solution: 'Pleading guilty leads to immediate conviction without full trial.'
      }
    ],

    practicalTips: [
      { tip: 'Always obtain certified copies (Naql Atta) of PW testimonies immediately after each court hearing.' }
    ],

    sections: [
      {
        title: 'Magistrate Trial vs Sessions Trial',
        titleUr: 'مجسٹریٹ بمقابلہ سیشنز ٹرائل',
        content: 'Magistrate tries offenses punishable up to 7 years imprisonment (Sec 241-A CrPC). Sessions Court tries serious crimes like murder, dacoity, rape (Sec 265-A CrPC).',
        legalReference: 'CrPC Chapters XX & XXII-A'
      }
    ],

    faqs: [
      {
        question: 'What happens if a prosecution witness turns hostile?',
        answer: 'Prosecutor can request court to declare witness hostile and cross-examine them under Article 150 QSO.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Under which section of CrPC is the statement of accused recorded after prosecution evidence closes?',
        options: ['Section 161', 'Section 164', 'Section 200', 'Section 342'],
        answerIndex: 3,
        explanation: 'Section 342 CrPC provides for examining the accused at the close of prosecution evidence.'
      }
    ],

    relatedIds: ['complaint-private-guide', 'bail', 'judgment-sentence-guide', 'appeal-revision-guide'],
    relatedLaws: [{ name: 'Section 241-A & 265-A CrPC', sectionRef: 'CrPC 241-A, 265-A' }]
  },

  {
    id: 'bail',
    category: 'Court Procedure',
    categoryUr: 'عدالتی طریقہ کار',
    parentSection: 'court',
    title: 'Bail & Pre-Arrest Zamanat (Sections 496, 497, 498 CrPC)',
    titleUr: 'ضمانت قبل از گرفتاری اور بعد از گرفتاری (دفعہ 496, 497, 498 CrPC)',
    shortDesc: 'A comprehensive guide to Pre-Arrest Bail (Sec 498), Post-Arrest Bail (Sec 497), Bailable vs Non-Bailable offenses, and Surety Bonds (Zamanat Nama).',
    iconName: 'Unlock',
    purpose: 'To teach citizens and lawyers the exact legal requirements for securing pre-arrest, post-arrest, and protective bail in Pakistani courts.',
    targetAudience: 'Accused persons, defense counsel, sureties, and judicial officers.',
    timeline: 'Pre-arrest interim bail granted instantly on same day; post-arrest bail decided in 3 to 7 days.',
    fees: 'Court fee stamp Rs. 15 to Rs. 50 + surety bond amount as fixed by court.',
    version: 'v2.4',
    lastUpdated: 'July 2026',
    sourceReference: 'Sections 496, 497, 498 CrPC 1898; High Court Bail Guidelines',

    steps: [
      {
        title: 'Determining Bail Eligibility',
        titleUr: 'ضمانت کی اہلیت کا تعین',
        desc: 'Check Schedule II of CrPC whether offense is Bailable (Sec 496) or Non-Bailable (Sec 497).'
      },
      {
        title: 'Filing Pre-Arrest Bail Petition (Sec 498 CrPC)',
        titleUr: 'ضمانت قبل از گرفتاری (دفعہ 498)',
        desc: 'If fearing arrest due to ulterior motive, file bail in Sessions/High Court to obtain interim protection.'
      },
      {
        title: 'Filing Post-Arrest Bail Petition (Sec 497 CrPC)',
        titleUr: 'ضمانت بعد از گرفتاری (دفعہ 497)',
        desc: 'If arrested and in judicial lockup, file bail petition before Magistrate or Sessions Court.'
      },
      {
        title: 'Submitting Surety Bond (Zamanat Nama)',
        titleUr: 'مچلکاہ و ضمانت نامہ جمع کروانا',
        desc: 'Submit solvency certificate / property registry and surety bond as ordered by court.'
      },
      {
        title: 'Release Order (Robaakar) to Jail',
        titleUr: 'روبکار کی جیل میں وصولی',
        desc: 'Court issues Robaakar to Superintendent Jail for releasing accused immediately.'
      }
    ],

    requiredDocuments: [
      { name: 'Certified Copy of FIR', nameUr: 'نقلِ ایف آئی آر' },
      { name: 'Signed Bail Petition', nameUr: 'درخواست ضمانت' },
      { name: 'Surety CNIC & Solvency Proof (Fard Malkiyat / Registry / Paystub)', nameUr: 'ضامن کے کاغذاتِ ملکیت' }
    ],

    legalPoints: [
      {
        title: 'Bail is Rule, Refusal Exception in Non-Prohibitory Clause',
        titleUr: 'ضمانت ایک قاعدہ ہے اور انکار استثناء',
        detail: 'Supreme Court of Pakistan ruled that for offenses carrying punishment under 10 years (Non-Prohibitory Clause), bail is a rule and refusal an exception.'
      },
      {
        title: 'Statutory Ground for Delay (Sec 497(1) Proviso)',
        titleUr: 'تاخیر کی بنیاد پر ضمانت',
        detail: 'If trial is delayed beyond 1 year (or 2 years in capital offenses) without fault of accused, bail must be granted.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Providing fake or forged property documents for surety bond',
        mistakeUr: 'جعلی ضامن یا جعلی کاغذات پیش کرنا',
        solution: 'Court verifies surety documents through Revenue Department; fake bonds lead to 420/468 PPC forgery FIR.'
      }
    ],

    practicalTips: [
      { tip: 'In pre-arrest bail hearings, accused must personally appear in court; non-appearance leads to dismissal and immediate arrest.' }
    ],

    sections: [
      {
        title: 'Pre-Arrest vs Post-Arrest Bail',
        titleUr: 'ضمانت قبل از گرفتاری بمقابلہ بعد از گرفتاری',
        content: 'Pre-arrest bail (Sec 498) protects against malicious arrest. Post-arrest bail (Sec 497) releases suspect from judicial lockup.',
        legalReference: 'Sections 497 & 498 CrPC'
      }
    ],

    faqs: [
      {
        question: 'What is Protective Bail?',
        answer: 'Protective bail is granted by a High Court to enable an accused to approach the competent territorial court in another province without being arrested enroute.'
      }
    ],

    relatedEducationalSamples: [
      {
        title: 'Post-Arrest Bail Application Draft under Sec 497 CrPC',
        titleUr: 'دفعہ 497 کے تحت درخواست ضمانت بعد از گرفتاری کا مسودہ',
        type: 'draft',
        content: `IN THE COURT OF SESSIONS JUDGE, [CITY NAME]\n\nBail Application No. _____ / 2026\n\n[Accused Name] (Currently in Judicial Lockup Jail) ..... APPLICANT\nVERSUS\nThe State ..... RESPONDENT\n\nFIR No. [142/2026], Dated: [01-05-2026], U/S: [379/411 PPC], P.S: [Civil Lines]\n\nAPPLICATION UNDER SECTION 497 CrPC FOR GRANT OF POST-ARREST BAIL\n\nRespectfully Sheweth:\n1. That applicant was falsely implicated in the above FIR and arrested on [Date].\n2. That offense does not fall within the Prohibitory Clause of Section 497 CrPC.\n3. That investigation is complete and applicant is no longer required for recovery.\n4. That applicant is ready to furnish solvent surety to satisfaction of court.\n\nPRAYER:\nIt is prayed that applicant may kindly be released on bail pending trial.\n\nApplicant Counsel: ___________________`
      }
    ],

    relatedMcqs: [
      {
        question: 'Under which section of CrPC is Pre-Arrest Bail granted in Pakistan?',
        options: ['Section 496', 'Section 497', 'Section 498', 'Section 561-A'],
        answerIndex: 2,
        explanation: 'Section 498 CrPC confers power on High Court and Sessions Court to grant Pre-Arrest Bail.'
      }
    ],

    relatedIds: ['court-process', 'fir-guide', 'arrest'],
    relatedLaws: [{ name: 'Sections 496, 497, 498 CrPC', sectionRef: 'CrPC 496-498' }]
  },

  {
    id: 'judgment-sentence-guide',
    category: 'Court Procedure',
    categoryUr: 'عدالتی طریقہ کار',
    parentSection: 'court',
    title: 'Judgment, Sentencing & Acquittal Procedure',
    titleUr: 'عدالتی فیصلہ، بریت اور سزا کا طریقہ کار',
    shortDesc: 'Rules regarding pronouncing judgment under Sec 366 CrPC, Benefit of Doubt acquittal, section 245/265-K premature acquittal, and sentence execution.',
    iconName: 'Gavel',
    purpose: 'To explain how judicial verdicts are drafted, pronounced, and enforced under CrPC.',
    targetAudience: 'Judges, prosecutors, defense lawyers, convicted/acquitted persons.',
    timeline: 'Pronounced immediately or within reasonable timeframe after arguments.',
    fees: 'Certified copy issued on prescribed court stamp fee.',
    version: 'v2.0',
    lastUpdated: 'July 2026',
    sourceReference: 'Sections 366-373, 245, 265-K CrPC 1898',

    steps: [
      {
        title: 'Pronouncement in Open Court (Sec 366 CrPC)',
        titleUr: 'عدالتِ عالیہ میں فیصلہ سنانا',
        desc: 'Judge reads out operative verdict in open court in presence of accused.'
      },
      {
        title: 'Acquittal (Bariyat) or Conviction (Saza)',
        titleUr: 'بریت یا سزا کا حکم',
        desc: 'If acquitted, accused is released immediately. If convicted, sentence order (Death, Rigorous Imprisonment, Fine) is issued.'
      },
      {
        title: 'Benefit of Doubt (Subhan Law)',
        titleUr: 'شفیق المتاثرین / شک کا فائدہ',
        desc: 'If single reasonable doubt exists in prosecution story, benefit is given to accused as of right.'
      }
    ],

    requiredDocuments: [
      { name: 'Certified Copy of Judgment', nameUr: 'نقلِ فیصلہ' },
      { name: 'Conviction Warrant (if convicted)', nameUr: 'وارنٹ سزا' }
    ],

    legalPoints: [
      {
        title: 'Premature Acquittal (Sec 245-K / 265-K CrPC)',
        titleUr: 'قبل از وقت بریت',
        detail: 'Court can acquit accused at any stage of trial if it considers that charge is groundless or no probability of conviction exists.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Failing to apply for certified copy of judgment immediately on date of decision',
        mistakeUr: 'فیصلے کی نقل وقت پر نہ لینا',
        solution: 'Limitation period for filing appeal starts running from the date judgment is signed.'
      }
    ],

    practicalTips: [
      { tip: 'When acquitted, ensure police delete your name from regional criminal records database (CRO).' }
    ],

    sections: [
      {
        title: 'Benefit of Doubt Rule',
        titleUr: 'شک کا فائدہ قانون',
        content: 'Single circumstance creating reasonable doubt is sufficient to acquit accused. Benefit of doubt is a matter of right, not grace.',
        legalReference: 'Section 366 CrPC & Supreme Court Rulings'
      }
    ],

    faqs: [
      {
        question: 'What is Sec 265-K CrPC acquittal?',
        answer: 'Sec 265-K CrPC empowers Sessions Court to acquit accused at any stage of trial if prosecution evidence is utterly hopeless.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Which section of CrPC empowers a Sessions Judge to acquit an accused at any stage of trial?',
        options: ['Section 200', 'Section 245-A', 'Section 265-K', 'Section 342'],
        answerIndex: 2,
        explanation: 'Section 265-K CrPC authorizes premature acquittal at any stage.'
      }
    ],

    relatedIds: ['court-process', 'appeal-revision-guide', 'execution-decree-guide'],
    relatedLaws: [{ name: 'Section 265-K & 366 CrPC', sectionRef: 'CrPC 265-K, 366' }]
  },

  {
    id: 'appeal-revision-guide',
    category: 'Court Procedure',
    categoryUr: 'عدالتی طریقہ کار',
    parentSection: 'court',
    title: 'Appeals, Revisions & Constitutional Writs Guide',
    titleUr: 'اپیل، نظرِ ثانی (Revision) اور آئینی رٹ (Writs) کا طریقہ کار',
    shortDesc: 'A comprehensive guide to filing Criminal Appeals (Sec 410 CrPC), Criminal Revisions (Sec 439 CrPC), and High Court Writs under Art 199 Constitution.',
    iconName: 'FileSpreadsheet',
    purpose: 'To teach litigants and attorneys how to challenge trial court convictions or orders before High Courts and Supreme Court.',
    targetAudience: 'Appellate lawyers, convicts, complainants, judicial officers.',
    timeline: 'Limitation period: 30 days for Sessions appeal; 60 days for High Court appeal.',
    fees: 'Court fee stamp as per High Court Rules.',
    version: 'v2.2',
    lastUpdated: 'July 2026',
    sourceReference: 'Sections 404-439 CrPC 1898; Article 199 Constitution of Pakistan 1973',

    steps: [
      {
        title: 'Obtaining Certified Copies of Judgment & Testimonies',
        titleUr: 'فیصلے اور بیانات کی نقلیں حاصل کرنا',
        desc: 'Apply for certified copies (Naql Atta) of full trial record.'
      },
      {
        title: 'Drafting Grounds of Appeal / Revision',
        titleUr: 'اپیل کے نکات کا مسودہ',
        desc: 'Identify misappreciation of evidence, procedural illegalities, or severity of sentence.'
      },
      {
        title: 'Filing in Appellate Court',
        titleUr: 'اپیل کی پیشی',
        desc: 'File appeal before Sessions Court (against Magistrate) or High Court (against Sessions Judge).'
      },
      {
        title: 'Suspension of Sentence (Sec 426 CrPC)',
        titleUr: 'سزا کی معطلی (دفعہ 426)',
        desc: 'Apply under Sec 426 CrPC for release on bail during pendency of appeal.'
      }
    ],

    requiredDocuments: [
      { name: 'Certified Copy of Impugned Order / Judgment', nameUr: 'نقلِ فیصلہ' },
      { name: 'Memof Grounds of Appeal', nameUr: 'درخواست اپیل' },
      { name: 'Power of Attorney (Vakalatnama)', nameUr: 'وکالت نامہ' }
    ],

    legalPoints: [
      {
        title: 'Limitation Period Strictness',
        titleUr: 'میعادِ سماعت کی پابندی',
        detail: 'Appeals must be filed strictly within limitation periods; delay requires filing condonation application under Sec 5 Limitation Act.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Filing Criminal Revision where a statutory Appeal was provided by law',
        mistakeUr: 'اپیل کی جگہ ریویژن دائر کرنا',
        solution: 'Under Sec 439(5) CrPC, revision is barred where an appeal lies but was not brought.'
      }
    ],

    practicalTips: [
      { tip: 'Always pray for suspension of sentence under Sec 426 CrPC in short sentences (under 3 years) for immediate release.' }
    ],

    sections: [
      {
        title: 'Appeal vs Revision',
        titleUr: 'اپیل بمقابلہ نظرثانی',
        content: 'Appeal is a statutory right reheard on facts and law. Revision checks jurisdictional error or gross illegality under Sec 435/439 CrPC.',
        legalReference: 'Sections 410 & 439 CrPC'
      }
    ],

    faqs: [
      {
        question: 'Can complainant file appeal against acquittal of accused?',
        answer: 'Yes, complainant can file Appeal Against Acquittal under Sec 417(2-A) CrPC before High Court.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Which section of CrPC empowers the High Court to suspend a sentence pending appeal?',
        options: ['Section 410', 'Section 426', 'Section 439', 'Section 497'],
        answerIndex: 1,
        explanation: 'Section 426 CrPC empowers appellate courts to suspend sentence and release appellant on bail.'
      }
    ],

    relatedIds: ['judgment-sentence-guide', 'court-process', 'laws-crpc'],
    relatedLaws: [{ name: 'Section 410, 426, 439 CrPC', sectionRef: 'CrPC 410, 426, 439' }]
  },

  {
    id: 'execution-decree-guide',
    category: 'Court Procedure',
    categoryUr: 'عدالتی طریقہ کار',
    parentSection: 'court',
    title: 'Execution of Decrees, Sentences & Fine Recoveries',
    titleUr: 'عدالتی ڈگری، سزاؤں اور جرمانے کی تعمیل کا طریقہ کار',
    shortDesc: 'Procedural breakdown of civil decree execution (CPC Order XXI), fine recovery under Sec 386 CrPC, and sentence execution warrants.',
    iconName: 'Award',
    purpose: 'To outline how civil court decrees and criminal sentence fines are realized through court machinery.',
    targetAudience: 'Decree holders, execution bailiffs, revenue officials, and advocates.',
    timeline: 'Civil execution within 3 years; fine warrants issued immediately.',
    fees: 'Process fee (Talbana) + Court fee.',
    version: 'v2.0',
    lastUpdated: 'July 2026',
    sourceReference: 'Section 386 CrPC 1898; Order XXI Code of Civil Procedure (CPC) 1908',

    steps: [
      {
        title: 'Issuance of Warrant of Execution',
        titleUr: 'وارنٹ تعمیل کا اجرا',
        desc: 'Court issues execution warrant to District Collector or Police Bailiff.'
      },
      {
        title: 'Attachment of Property (Kurki)',
        titleUr: 'جائیداد کی قرقی',
        desc: 'Attach moveable/immoveable property of defaulter to recover fine or decree amount.'
      },
      {
        title: 'Auction and Recovery',
        titleUr: 'نیلامی اور رقم کی وصولی',
        desc: 'Auction attached property in public and deposit proceeds in court for decree holder.'
      }
    ],

    requiredDocuments: [
      { name: 'Certified Decree Sheet / Judgment Copy', nameUr: 'نقلِ ڈگری' },
      { name: 'Execution Petition Form', nameUr: 'درخواست تعمیلِ ڈگری' }
    ],

    legalPoints: [
      {
        title: 'Imprisonment in Default of Fine',
        titleUr: 'جرمانہ نہ دینے پر قید',
        detail: 'Under Sec 64 PPC, if convict fails to pay fine, court mandates additional default imprisonment term.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Failing to file execution petition within 3-year limitation period',
        mistakeUr: '3 سالہ میعاد کے اندر درخواست تعمیل دائر نہ کرنا',
        solution: 'File execution petition promptly after decree becomes final.'
      }
    ],

    practicalTips: [
      { tip: 'In civil execution, request attachment of bank accounts (Garnishee Order) for quick money recovery.' }
    ],

    sections: [
      {
        title: 'Section 386 CrPC Fine Recovery',
        titleUr: 'دفعہ 386 کا طریقہ کار',
        content: 'Court can issue warrant for levy of fine by attachment and sale of moveable property or issue warrant to District Collector.',
        legalReference: 'Section 386 CrPC'
      }
    ],

    faqs: [
      {
        question: 'Does default imprisonment discharge liability to pay fine?',
        answer: 'No. Serving imprisonment in default of fine does not extinguish obligation to pay fine unless court orders otherwise.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Under which section of CrPC is a warrant for recovery of fine issued?',
        options: ['Section 154', 'Section 386', 'Section 497', 'Section 561-A'],
        answerIndex: 1,
        explanation: 'Section 386 CrPC governs warrants for levy of fine.'
      }
    ],

    relatedIds: ['judgment-sentence-guide', 'court-process'],
    relatedLaws: [{ name: 'Section 386 CrPC', sectionRef: 'CrPC 386' }]
  }
];
