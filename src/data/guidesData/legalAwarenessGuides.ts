import { Article } from "../guides";

export const legalAwarenessGuides: Article[] = [
  {
    id: 'how-to-write-fir',
    category: 'Legal Awareness',
    categoryUr: 'قانونی آگاهی',
    parentSection: 'laws',
    title: 'How to Write an FIR Application Draft',
    titleUr: 'ایف آئی آر کی درخواست لکھنے کا مکمل طریقہ اور نمونہ',
    shortDesc: 'Learn the exact legal formula for writing a strong, bulletproof FIR application for theft, robbery, assault, fraud, or cybercrime.',
    iconName: 'Edit3',
    purpose: 'To empower citizens with the practical skill of drafting legally sound police applications that cannot be easily dismissed by police officers.',
    targetAudience: 'General public, crime victims, social activists, students.',
    timeline: 'Drafted immediately after crime incident.',
    fees: 'Free',
    version: 'v2.1',
    lastUpdated: 'July 2026',
    sourceReference: 'Section 154 CrPC 1898',

    steps: [
      {
        title: 'Addressing the Correct Police Station Authority',
        titleUr: 'ایس ایچ او کے نام مخاطب ہونا',
        desc: 'Address application to "The Station House Officer (SHO), Police Station [Name], [City]".'
      },
      {
        title: 'Subject Line Mentioning Specific Crime',
        titleUr: 'عنوان درج کرنا',
        desc: 'Write clear subject line (e.g. "Application for registration of FIR under Sec 154 CrPC regarding armed robbery").'
      },
      {
        title: 'Applicant Particulars',
        titleUr: 'درخواست گزار کی تفصیل',
        desc: 'State applicant full name, father name, CNIC number, residential address, and active mobile number.'
      },
      {
        title: 'Chronological Incident Narrative',
        titleUr: 'واقعات کی ترتیب وار تفصیل',
        desc: 'Detail exact date, time, location, suspect description, weapons used, stolen items, and eyewitness names.'
      },
      {
        title: 'Specific Prayer Clause',
        titleUr: 'دعا و استدعا',
        desc: 'Conclude with explicit prayer for registration of FIR under relevant PPC sections and recovery of stolen property.'
      }
    ],

    requiredDocuments: [
      { name: 'Applicant CNIC Copy', nameUr: 'شناختی کارڈ کی کاپی' },
      { name: 'Supporting Evidence Copies (Receipts, CCTV, Medical Docket)', nameUr: 'شواہد و کاپیاں' }
    ],

    legalPoints: [
      {
        title: 'Avoid Contradictions',
        titleUr: 'تضاد سے پرہیز',
        detail: 'Facts stated in the written FIR application form the primary foundation of trial; avoid exaggerations or false allegations.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Failing to mention exact time and place of crime',
        mistakeUr: 'وقت اور جگہ کا ذکر نہ کرنا',
        solution: 'Always specify exact date, approximate hour, and precise location landmarks.'
      }
    ],

    practicalTips: [
      { tip: 'Keep 2 photocopy sets of signed FIR application and demand receiving stamp (Dairy Number) from police station operator.' }
    ],

    sections: [
      {
        title: 'Essential Components of FIR Application',
        titleUr: 'ایف آئی آر درخواست کے اہم اجزا',
        content: 'A strong FIR draft contains 5 core elements: Addressing SHO, Complainant Particulars, Incident Details with Date/Time, Accused Details, and Witness List.',
        legalReference: 'Section 154 CrPC'
      }
    ],

    faqs: [
      {
        question: 'Can I send an FIR application to SHO via registered post / courier?',
        answer: 'Yes, if SHO avoids receiving application in person, dispatch signed application via TCS/Urgent Mail with AD receipt.'
      }
    ],

    relatedEducationalSamples: [
      {
        title: 'Sample Application for Mobile Phone Snatching / Robbery',
        titleUr: 'موبائل فون چھیننے کی درخواست کا نمونہ',
        type: 'draft',
        content: `بخدمت جناب ایس ایچ او صاحب، تھانہ سول لائنز، لاہور۔\n\nعنوان: درخواست برائے درج کرنے ایف آئی آر بابت ڈکیتی وموبائل چھیننے بحساب دفعہ 392 PPC\n\nجناب عالی!\nگزارش ہے کہ سائل مسمیٰ احمد علی ولد محمد علی، ساکن مکان نمبر 12، گلی 4، شادمان، لاہور، شناختی کارڈ نمبر 35201-1234567-1، موبائل نمبر 0300-1234567 ہے۔\n\n1۔ یہ کہ مورخہ 20 جولائی 2026ء بوقت رات 9:30 بجے سائل اپنے موٹر سائیکل پر شادمان مارکیٹ سے گھر جا رہا تھا۔\n2۔ یہ کہ جیسے ہی سائل مین سڑک پر پہنچا تو پیچھے سے دو نامعلوم مسلح ملزمان بائیک پر آئے۔\n3۔ یہ کہ ملزمان نے پسٹل تان کر سائل سے آئی فون 15 پرو میکس اور نقد 25,000 روپے چھین لیے۔\n4۔ یہ کہ اس واقعے کو موقع پر موجود گواہان خالد محمود اور اسلم خان نے اپنی آنکھوں سے دیکھا۔\n\nاستدعا ہے کہ ملزمان کے خلاف فوری ایف آئی آر درج فرما کر قانونی کارروائی کی جائے۔\n\nالعارض: احمد علی\nدستخط: _______________\nتاریخ: _______________`
      }
    ],

    relatedMcqs: [
      {
        question: 'What is the receiving dairy number given by a police station on an application called?',
        options: ['FIR Number', 'Roznamcha / Dairy Number', 'Challan Number', 'Zimni Number'],
        answerIndex: 1,
        explanation: 'The initial entry number given upon submitting an application is the Roznamcha/Dairy number.'
      }
    ],

    relatedIds: ['fir-guide', 'police-investigation', 'citizen-rights-guide'],
    relatedLaws: [{ name: 'Section 154 CrPC', sectionRef: 'CrPC 154' }]
  },

  {
    id: 'citizen-rights-guide',
    category: 'Legal Awareness',
    categoryUr: 'قانونی آگاهی',
    parentSection: 'laws',
    title: 'Citizen Fundamental Rights & Police Interaction',
    titleUr: 'شہریوں کے بنیادی حقوق اور پولیس ناکے پر برتاؤ',
    shortDesc: 'Know your constitutional rights under Articles 9-14, police snap checking rules, vehicle search protocols, and women interaction safety.',
    iconName: 'Shield',
    purpose: 'To educate citizens on their fundamental rights during police nakas (checkposts), body search, and phone inspection.',
    targetAudience: 'General public, youth, drivers, travelers.',
    eligibility: 'Every citizen and resident of Pakistan.',
    timeline: 'Immediate protection under Constitution.',
    fees: 'Free',
    version: 'v2.2',
    lastUpdated: 'July 2026',
    sourceReference: 'Articles 9, 10, 14 Constitution of Pakistan 1973',

    steps: [
      {
        title: 'Identify Yourself Peacefully at Police Naka',
        titleUr: 'ناکے پر باوقار تعارف',
        desc: 'Remain calm, show CNIC and driving license when requested by uniformed police officer.'
      },
      {
        title: 'Verifying Officer Identity',
        titleUr: 'پولیس افسر کی شناخت',
        desc: 'You have the legal right to respectfully ask for the officer name, rank, and police station belt number.'
      },
      {
        title: 'Vehicle Search Rules',
        titleUr: 'گاڑی کی تلاشی کا قانون',
        desc: 'Police cannot arbitrarily dismantle vehicle parts without reasonable suspicion or search warrant.'
      },
      {
        title: 'Mobile Phone Privacy Protection',
        titleUr: 'موبائل فون پرائیویسی کا تحفظ',
        desc: 'Police officers CANNOT forcefully unlock or inspect your personal mobile phone photos/WhatsApp messages without formal criminal investigation cause.'
      }
    ],

    requiredDocuments: [
      { name: 'Original CNIC', nameUr: 'شناختی کارڈ' },
      { name: 'Vehicle Registration Book / Card', nameUr: 'گاڑی کی رجسٹریشن بک' },
      { name: 'Driving Licence', nameUr: 'ڈرایئونگ لائسنس' }
    ],

    legalPoints: [
      {
        title: 'Article 14 Inviolability of Dignity & Privacy',
        titleUr: 'عزتِ نفس اور پرائیویسی کا آئینی تحفظ',
        detail: 'Article 14(1) Constitution declares that dignity of man and privacy of home shall be inviolable.'
      },
      {
        title: 'Illegal Detention Remedy (Habeas Corpus - Sec 491 CrPC)',
        titleUr: 'غیر قانونی حراست کے خلاف حبسِ بے جا',
        detail: 'If police illegally detain anyone in Thana without formal FIR/remand, file Habeas Corpus petition under Sec 491 CrPC in High Court/Sessions Court.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Aggressive arguments or physical obstruction at police checkposts',
        mistakeUr: 'پولیس ناکے پر تلخ کلامی یا مزاحمت',
        solution: 'Maintain polite demeanor. If police misbehave, record belt number and report to Police Helpline 15 or 8787.'
      }
    ],

    practicalTips: [
      { tip: 'Always keep physical CNIC and driving license in vehicle glovebox.' }
    ],

    sections: [
      {
        title: 'Constitutional Fundamental Rights',
        titleUr: 'آئینی بنیادی حقوق',
        content: 'Articles 9 (Life & Liberty), 10 (Arrest Safeguards), 10-A (Fair Trial), and 14 (Dignity) protect citizens against state high-handedness.',
        legalReference: 'Constitution of Pakistan 1973'
      }
    ],

    faqs: [
      {
        question: 'Can police check my personal smartphone at a road checkpost?',
        answer: 'No. Arbitrary checking of smartphone contents at routine nakas is illegal and violates Article 14 Constitution unless linked to a registered cybercrime/terror investigation.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Which article of the 1973 Constitution guarantees the inviolability of dignity of man and privacy of home?',
        options: ['Article 9', 'Article 10', 'Article 14', 'Article 25'],
        answerIndex: 2,
        explanation: 'Article 14(1) guarantees the dignity of man and privacy of home.'
      }
    ],

    relatedIds: ['arrest', 'fir-guide', 'laws-peca'],
    relatedLaws: [{ name: 'Articles 9, 10, 14 Constitution 1973', sectionRef: 'Constitution 9, 10, 14' }]
  },

  {
    id: 'arrest',
    category: 'Legal Awareness',
    categoryUr: 'قانونی آگاهی',
    parentSection: 'laws',
    title: 'Legal Rights Upon Arrest (Article 10 Constitution)',
    titleUr: 'گرفتاری کے وقت شہریوں کے آئینی و قانونی حقوق',
    shortDesc: 'Know your statutory rights when arrested: Right to know grounds of arrest, right to counsel, 24-hour Magistrate rule, and protection against custodial torture.',
    iconName: 'Lock',
    purpose: 'To inform citizens and suspects of their constitutional immunity against unlawful detention and police abuse.',
    targetAudience: 'General public, suspects, families, defense lawyers.',
    eligibility: 'Every arrested individual in Pakistan.',
    timeline: 'Mandatory production before Magistrate within 24 hours.',
    fees: 'Free',
    version: 'v2.4',
    lastUpdated: 'July 2026',
    sourceReference: 'Article 10 & 10-A Constitution 1973; Sections 54, 60, 61 CrPC 1898',

    steps: [
      {
        title: 'Right to be Informed of Grounds of Arrest',
        titleUr: 'گرفتاری کی وجہ جاننے کا حق',
        desc: 'Police must immediately inform suspect why they are being arrested (Article 10(1)).'
      },
      {
        title: 'Right to Consult Legal Practitioner',
        titleUr: 'وکیل سے مشورے کا حق',
        desc: 'Suspect has the constitutional right to contact and be defended by a lawyer of choice.'
      },
      {
        title: 'Production Before Magistrate Within 24 Hours',
        titleUr: '24 گھنٹے میں مجسٹریٹ کے سامنے پیشی',
        desc: 'Police must produce arrested person before nearest Magistrate within 24 hours (excluding journey time).'
      },
      {
        title: 'Medical Examination for Injuries',
        titleUr: 'طبی معائنہ کا حق',
        desc: 'Demand medical checkup immediately to record any pre-existing injuries or custodial torture.'
      }
    ],

    requiredDocuments: [
      { name: 'Arrest Memo Copy (Fard Gireftari)', nameUr: 'فرد گرفتاری کی کاپی' },
      { name: 'Vakalatnama (Power of Attorney)', nameUr: 'وکالت نامہ' }
    ],

    legalPoints: [
      {
        title: 'Torture and Custodial Death Act 2022',
        titleUr: 'کسٹوڈیل ٹارچر کی ممانعت کا قانون 2022',
        detail: 'Custodial torture by police is a grave non-bailable offense under the Torture and Custodial Death (Prevention and Punishment) Act 2022 carrying up to 10 years imprisonment.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Signing blank papers or forced confessions while in police custody',
        mistakeUr: 'پولیس حراست میں سادے کاغذات پر دستخط کرنا',
        solution: 'Refuse to sign unread documents; police confessions are legally inadmissible under Article 38 QSO.'
      }
    ],

    practicalTips: [
      { tip: 'Family members should immediately file a Habeas Corpus petition under Sec 491 CrPC if police refuse to disclose arrest location.' }
    ],

    sections: [
      {
        title: 'Article 10 Safeguards',
        titleUr: 'آئین کا آرٹیکل 10',
        content: 'No person who is arrested shall be detained in custody without being informed of grounds for arrest nor denied right to consult lawyer.',
        legalReference: 'Article 10 Constitution 1973'
      }
    ],

    faqs: [
      {
        question: 'Can police arrest a woman at night?',
        answer: 'Police Rules mandate that female suspects should not be arrested at night unless extreme emergency exists, and strictly by female police officers.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Under Article 10 of Constitution, within what time limit must an arrested suspect be produced before a Magistrate?',
        options: ['12 hours', '24 hours', '48 hours', '72 hours'],
        answerIndex: 1,
        explanation: 'Article 10(2) mandates production before Magistrate within 24 hours.'
      }
    ],

    relatedIds: ['remand-procedure-guide', 'arrest-memo-guide', 'bail', 'citizen-rights-guide'],
    relatedLaws: [{ name: 'Article 10 Constitution & Sec 61 CrPC', sectionRef: 'Constitution 10, CrPC 61' }]
  },

  {
    id: 'laws-women-children',
    category: 'Legal Awareness',
    categoryUr: 'قانونی آگاهی',
    parentSection: 'laws',
    title: 'Women & Child Rights: Protection Laws in Pakistan',
    titleUr: 'خواتین اور بچوں کے حقوق: تحفظِ نسواں و اطفال کے قوانین',
    shortDesc: 'A comprehensive guide to Protection Against Harassment at Workplace 2010, Anti-Rape Act 2021, Domestic Violence laws, Child Marriage Restraint, and Zainab Alert Act.',
    iconName: 'HeartHandshake',
    purpose: 'To educate women and families on statutory protections against domestic violence, workplace harassment, cyber harassment, and child abuse.',
    targetAudience: 'Women, parents, working women, HR departments, police officers.',
    timeline: 'Immediate emergency relief via Special Helplines 1099 & 15.',
    fees: 'Free legal aid.',
    version: 'v2.3',
    lastUpdated: 'July 2026',
    sourceReference: 'Protection Against Harassment Act 2010; Zainab Alert, Response and Recovery Act 2020',

    steps: [
      {
        title: 'Filing Workplace Harassment Complaint to Inquiry Committee / Ombudsman',
        titleUr: 'کام کی جگہ ہراسانی کی شکایت',
        desc: 'Submit written complaint to 3-member Internal Inquiry Committee or Provincial Ombudsman (Mohtasib).'
      },
      {
        title: 'Reporting Domestic Violence to District Protection Committee',
        titleUr: 'گھریلو تشدد کی رپورٹ',
        desc: 'Contact Women Protection Officer / District Protection Committee for immediate protection order.'
      },
      {
        title: 'Zainab Alert System for Missing Children',
        titleUr: 'زینب الرٹ سسٹم کا استعمال',
        desc: 'Report missing child immediately on 1099 or Zainab Alert App to activate nationwide police broadcasts.'
      }
    ],

    requiredDocuments: [
      { name: 'Complainant CNIC Copy', nameUr: 'شناختی کارڈ' },
      { name: 'Harassment Proof (Messages, Emails, CCTV, Statements)', nameUr: 'ہراسانی کے ثبوت' },
      { name: 'Child Birth Certificate / B-Form (in child cases)', nameUr: 'بچے کا بی فارم' }
    ],

    legalPoints: [
      {
        title: 'Anti-Rape (Trial and Investigation) Act 2021',
        titleUr: 'اینٹی ریپ ایکٹ 2021',
        detail: 'Abolished two-finger virginity test, established Special Anti-Rape Courts, anti-rape crisis cells, and mandates trial completion within 4 months.'
      },
      {
        title: 'Child Marriage Prohibition',
        titleUr: 'کم عمری کی شادی کی ممانعت',
        detail: 'Child Marriage Restraint Act prohibits marriage of girls/boys below statutory age, making solemnizers and guardians punishable.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Failing to report workplace harassment promptly due to social stigma',
        mistakeUr: 'خاموش رہنا یا شکایت درج نہ کروانا',
        solution: 'Ombudsman handles complaints with strict confidentiality and protects victim against employment termination.'
      }
    ],

    practicalTips: [
      { tip: 'Download Punjab Women Safety App or dial Helpline 1099 for emergency police dispatch.' }
    ],

    sections: [
      {
        title: 'Protection Against Harassment Act 2010',
        titleUr: 'خواتین کو ہراساں کرنے کے خلاف قانون',
        content: 'Requires every organization (public and private) to constitute a 3-member Standing Inquiry Committee and display Code of Conduct.',
        legalReference: 'Harassment Act 2010'
      }
    ],

    faqs: [
      {
        question: 'What is the penalty for workplace harassment?',
        answer: 'Penalties range from censure and fine to compulsory retirement or dismissal from service.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Which nationwide app and system was created under the Zainab Alert Act 2020 for missing children?',
        options: ['Citizen Portal', 'Zainab Alert System', 'DLIMS', 'PM Cares'],
        answerIndex: 1,
        explanation: 'Zainab Alert System was established for rapid response to child abduction.'
      }
    ],

    relatedIds: ['laws-peca', 'fir-guide', 'citizen-rights-guide'],
    helplines: [
      { name: 'Human Rights Helpline', nameUr: 'انسانی حقوق ہیلپ لائن', number: '1099' },
      { name: 'Women Protection Helpline', nameUr: 'خواتین تحفظ ہیلپ لائن', number: '1043' }
    ]
  },

  {
    id: 'laws-peca',
    category: 'Legal Awareness',
    categoryUr: 'قانونی آگاهی',
    parentSection: 'laws',
    title: 'Cyber Crime, FIA Cybercrime Wing & Digital Safety (PECA 2016)',
    titleUr: 'سائبر کرائم، ایف آئی اے سائبر ونگ اور پی ای سی اے (PECA) 2016',
    shortDesc: 'A complete guide to reporting online harassment, blackmailing, fake social media accounts, financial phishing, and unauthorized access under Prevention of Electronic Crimes Act 2016.',
    iconName: 'Smartphone',
    purpose: 'To teach citizens how to file cybercrime complaints before FIA Cybercrime Wing and practice digital safety.',
    targetAudience: 'Internet users, women, students, online business owners, fraud victims.',
    timeline: 'Online complaint lodged in 5 minutes via FIA NR3C portal.',
    fees: 'Free',
    version: 'v2.4',
    lastUpdated: 'July 2026',
    sourceReference: 'Prevention of Electronic Crimes Act (PECA) 2016',

    steps: [
      {
        title: 'Preserve Digital Evidence (Screenshots & URLs)',
        titleUr: 'ڈیجیٹل ثبوت کا تحفظ',
        desc: 'Take clear screenshots showing account handle, profile URL, mobile numbers, and timestamp.'
      },
      {
        title: 'Lodge Online Complaint at FIA NR3C Portal',
        titleUr: 'ایف آئی اے آن لائن پورٹل پر شکایت',
        desc: 'Visit complaint.fia.gov.pk or NR3C portal and submit online cybercrime form.'
      },
      {
        title: 'Inquiry Assignment at FIA Cybercrime Reporting Center',
        titleUr: 'ایف آئی اے انکوائری افسر کا تقرر',
        desc: 'FIA assigns Inquiry Officer (IO) and issues inquiry tracking number.'
      },
      {
        title: 'Technical Investigation & Account Takedown',
        titleUr: 'تکنیکی تفتیش اور اکاؤنٹ بلاک کرنا',
        desc: 'FIA requests PTA / Meta / TikTok for IP logs and profile suspension.'
      },
      {
        title: 'FIR Registration & Suspect Arrest',
        titleUr: 'سائبر ایف آئی آر اور گرفتاری',
        desc: 'If offense under PECA 2016 is established, FIA registers Cyber FIR and arrests culprit.'
      }
    ],

    requiredDocuments: [
      { name: 'Complainant CNIC Copy', nameUr: 'شناختی کارڈ' },
      { name: 'Printed Screenshots of Defamatory / Blackmailing Content', nameUr: 'اسکرین شاٹس کے پرنٹ' },
      { name: 'URLs / Phone Numbers / Bank Account Details of Suspect', nameUr: 'یو آر ایل اور فون نمبر' }
    ],

    legalPoints: [
      {
        title: 'Sec 20 PECA: Dignity of Natural Person',
        titleUr: 'تصاویر یا ویڈیو کا غلط استعمال (دفعہ 20 اور 21)',
        detail: 'Transmitting morphed photos, non-consensual explicit media, or blackmailing is a non-bailable offense carrying up to 5 years imprisonment.'
      },
      {
        title: 'Sec 13 PECA: Electronic Fraud & Phishing',
        titleUr: 'سائبر فراڈ اور بینک فراڈ (دفعہ 13)',
        detail: 'Creating fake websites or spoofing calls to steal banking OTPs carries severe criminal penalties.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Deleting original chat history or profile links before taking screenshots',
        mistakeUr: 'اصل چیٹ ڈیلیٹ کرنا',
        solution: 'Never delete chat logs or accounts; export full WhatsApp chat history as .txt file.'
      }
    ],

    practicalTips: [
      { tip: 'Enable Two-Factor Authentication (2FA) on WhatsApp, Facebook, Gmail, and Instagram immediately.' }
    ],

    sections: [
      {
        title: 'FIA Cybercrime Reporting Centers',
        titleUr: 'ایف آئی اے سائبر کرائم رپورٹنگ سینٹرز',
        content: 'FIA operates dedicated Cybercrime Reporting Centers in major cities (Lahore, Karachi, Islamabad, Peshawar, Quetta, Multan, Faisalabad).',
        legalReference: 'PECA 2016'
      }
    ],

    faqs: [
      {
        question: 'How to block stolen mobile phone IMEI?',
        answer: 'Report to PTA DIRBS on 0800-25625 or www.dirbs.pta.gov.pk to block IMEI nationwide.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Which law governs digital safety, cyber blackmailing, and online fraud in Pakistan?',
        options: ['PPC 1860', 'PECA 2016', 'QSO 1984', 'CrPC 1898'],
        answerIndex: 1,
        explanation: 'Prevention of Electronic Crimes Act (PECA) 2016 is Pakistan’s primary cyber law.'
      }
    ],

    relatedIds: ['fraud-prevention-guide', 'laws-women-children', 'fir-guide'],
    helplines: [
      { name: 'FIA Cybercrime Helpline', nameUr: 'ایف آئی اے سائبر ہیلپ لائن', number: '1991' },
      { name: 'PTA Helpline', nameUr: 'پی ٹی اے ہیلپ لائن', number: '0800-25625' }
    ],
    officialSources: [{ title: 'FIA NR3C Cybercrime Portal', url: 'https://complaint.fia.gov.pk' }]
  },

  {
    id: 'fraud-prevention-guide',
    category: 'Legal Awareness',
    categoryUr: 'قانونی آگاهی',
    parentSection: 'laws',
    title: 'Financial Fraud, Online Scams & Cheque Bounce (Sec 489-F PPC)',
    titleUr: 'مالیاتی فراڈ، آن لائن گھپلے اور چیک ڈس آنر (دفعہ 489-F PPC)',
    shortDesc: 'Master legal remedies for Cheque Dishonor (Sec 489-F PPC), online banking scams, ATM fraud, and BISP/prize scheme impersonation.',
    iconName: 'AlertTriangle',
    purpose: 'To instruct citizens on recovering funds lost to bounced cheques or online banking scams.',
    targetAudience: 'Traders, businessmen, banking clients, online shoppers.',
    timeline: 'Immediate bank call within 2 hours of fraudulent transaction.',
    fees: 'Free',
    version: 'v2.2',
    lastUpdated: 'July 2026',
    sourceReference: 'Section 489-F Pakistan Penal Code 1860; SBP Banking Ombudsman Guidelines',

    steps: [
      {
        title: 'Dishonored Cheque Memo Collection',
        titleUr: 'بینک ڈس آنر میمو کا حصول',
        desc: 'Present cheque at bank; if returned unpaid, collect official Bank Dishonor Memo specifying reason (Insufficiency of Funds).'
      },
      {
        title: 'Serving Legal Notice',
        titleUr: 'قانونی نوٹس کی ارسال',
        desc: 'Send formal legal notice through advocate to cheque issuer demanding payment within 14 days.'
      },
      {
        title: 'FIR Registration under Sec 489-F PPC',
        titleUr: 'دفعہ 489-F کے تحت مقدمہ',
        desc: 'File police application for FIR under Section 489-F PPC for dishonestly issuing a cheque.'
      },
      {
        title: 'Reporting Online Banking Scam to State Bank & SBP Ombudsman',
        titleUr: 'اسٹیٹ بینک اور محتسب کو شکایت',
        desc: 'Call bank emergency helpline to freeze transaction and file complaint with Banking Mohtasib.'
      }
    ],

    requiredDocuments: [
      { name: 'Original Cheque & Bank Dishonor Slip', nameUr: 'اصل چیک اور ڈس آنر سلپ' },
      { name: 'Legal Notice Copy & Postal Receipt', nameUr: 'قانونی نوٹس اور رجسٹری رسید' },
      { name: 'Bank Statement Showing Fraudulent Debit', nameUr: 'بینک اسٹیٹمنٹ' }
    ],

    legalPoints: [
      {
        title: 'Sec 489-F PPC Dishonest Intention',
        titleUr: 'دفعہ 489-F کی سزا',
        detail: 'Dishonestly issuing a cheque towards repayment of loan or fulfillment of obligation carries up to 3 years imprisonment.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Sharing Banking OTP or ATM PIN with fake callers posing as Army / State Bank officers',
        mistakeUr: 'او ٹی پی یا پن کوڈ فون پر بتانا',
        solution: 'State Bank or commercial banks NEVER ask for OTP or PIN over phone calls.'
      }
    ],

    practicalTips: [
      { tip: 'Always write payee name and "Account Payee Only" cross lines on cheques issued for commercial transactions.' }
    ],

    sections: [
      {
        title: 'Banking Mohtasib Pakistan (BMP)',
        titleUr: 'بینکنگ محتسب پاکستان',
        content: 'Banking Mohtasib resolves disputes regarding unauthorized electronic fund transfers and bank negligence free of charge.',
        legalReference: 'Banking Companies Ordinance 1962'
      }
    ],

    faqs: [
      {
        question: 'Is post-dated cheque covered under Sec 489-F PPC?',
        answer: 'Yes, if issued towards discharge of an obligation and dishonored upon presentation on due date.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Which section of the Pakistan Penal Code (PPC) deals with dishonestly issuing a bounced cheque?',
        options: ['Section 420', 'Section 468', 'Section 489-F', 'Section 506'],
        answerIndex: 2,
        explanation: 'Section 489-F PPC penalizes dishonestly issuing a cheque that is dishonored.'
      }
    ],

    relatedIds: ['laws-peca', 'fir-guide', 'court-process'],
    officialSources: [{ title: 'Banking Mohtasib Pakistan', url: 'https://www.bankingmohtasib.gov.pk' }]
  },

  {
    id: 'property-dispute-guide',
    category: 'Legal Awareness',
    categoryUr: 'قانونی آگاهی',
    parentSection: 'laws',
    title: 'Property Disputes, Illegal Dispossession & Stay Orders',
    titleUr: 'جائیداد کے تنازعات، غیر قانونی قبضہ اور لینے کا طریقہ (Stay Order)',
    shortDesc: 'A practical guide to Illegal Dispossession Act 2005, filing Civil Stay Orders (Order 39 CPC), Partition Suits, and Land Revenue disputes.',
    iconName: 'Building',
    purpose: 'To guide land owners on legal remedies against land grabbers (Qabza Mafia) and civil stay order procedures.',
    targetAudience: 'Property owners, heirs, landlords, tenants, civil lawyers.',
    timeline: 'Illegal Dispossession Complaint decided in 60 days by Sessions Judge.',
    fees: 'Court fee as per Court Fees Act.',
    version: 'v2.1',
    lastUpdated: 'July 2026',
    sourceReference: 'Illegal Dispossession Act 2005; Code of Civil Procedure (CPC) 1908 Order 39',

    steps: [
      {
        title: 'Illegal Dispossession Complaint Filing (Sec 3 IDA 2005)',
        titleUr: 'غیر قانونی قبضہ ایکٹ 2005 کے تحت استغاثہ',
        desc: 'If dispossessed forcibly by Qabza Mafia, file complaint directly before Sessions Judge under Sec 3 Illegal Dispossession Act.'
      },
      {
        title: 'Police Verification Report within 15 Days',
        titleUr: 'پولیس و محکمۂ مال سے رپورٹ',
        desc: 'Sessions Judge directs SHO and Revenue Officer to verify possession status within 15 days.'
      },
      {
        title: 'Restoration of Possession & Criminal Trial',
        titleUr: 'قبضے کی واگزاری اور سزا',
        desc: 'Court issues immediate order restoring property possession to rightful owner and tries culprits (up to 10 years prison).'
      },
      {
        title: 'Filing Civil Suit for Injunction (Stay Order - Order 39 CPC)',
        titleUr: 'سٹے آرڈر (انجنکشن) کے لیے سول سوٹ',
        desc: 'File civil suit for Permanent / Temporary Injunction to restrain illegal interference or sale.'
      }
    ],

    requiredDocuments: [
      { name: 'Certified Ownership Title (Registry / Fard Malkiyat / Intiqal)', nameUr: 'ملکیت کا ثبوت (فرد/رجسٹری)' },
      { name: 'Photos / CCTV showing Illegal Possession', nameUr: 'تصاوير قبضہ' }
    ],

    legalPoints: [
      {
        title: '3 Golden Rules of Stay Order (Order 39 Rules 1 & 2 CPC)',
        titleUr: 'سٹے آرڈر کے تین سنہرے اصول',
        detail: 'Court grants temporary stay order only if applicant proves: 1. Prima Facie Case, 2. Irreparable Loss, 3. Balance of Convenience.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Filing civil suit when forcibly dispossessed instead of fast-track Illegal Dispossession Act 2005 complaint',
        mistakeUr: 'سلو سول سوٹ درج کرنا',
        solution: 'Illegal Dispossession Act in Sessions Court provides far faster possession restoration than standard civil suits.'
      }
    ],

    practicalTips: [
      { tip: 'Always construct boundary wall and display possession signboard on open vacant plots.' }
    ],

    sections: [
      {
        title: 'Illegal Dispossession Act 2005 Provisions',
        titleUr: 'غیر قانونی قبضہ ایکٹ 2005',
        content: 'Enacted specifically to protect property owners against illegal land grabbers. Sessions Court can restore possession at interim stage.',
        legalReference: 'Illegal Dispossession Act 2005'
      }
    ],

    faqs: [
      {
        question: 'Can a landlord use Illegal Dispossession Act against a non-paying tenant?',
        answer: 'No. Tenant landlord disputes are governed exclusively by Punjab/Sindh Rented Premises Act before Rent Tribunal.'
      }
    ],

    relatedMcqs: [
      {
        question: 'Which specialized court tries complaints under the Illegal Dispossession Act 2005?',
        options: ['Civil Court', 'Sessions Court', 'High Court', 'Revenue Court'],
        answerIndex: 1,
        explanation: 'Sessions Court has exclusive jurisdiction to try Illegal Dispossession Act complaints.'
      }
    ],

    relatedIds: ['services-property-reg', 'court-process', 'fir-guide'],
    relatedLaws: [{ name: 'Illegal Dispossession Act 2005', sectionRef: 'IDA 2005' }]
  },

  {
    id: 'consumer-rights-guide',
    category: 'Legal Awareness',
    categoryUr: 'قانونی آگاهی',
    parentSection: 'laws',
    title: 'Consumer Rights & Consumer Courts Guide',
    titleUr: 'کنزیومر رائٹس اور کنزیومر کورٹس کا استعمال',
    shortDesc: 'A complete legal guide to filing consumer claims for defective products, faulty services, deceptive advertising, and obtaining damages in Consumer Courts.',
    iconName: 'ShoppingBag',
    purpose: 'To inform consumers on claiming compensation against defective electronics, cars, medical negligence, or faulty services.',
    targetAudience: 'Buyers, shoppers, service clients, consumer activists.',
    timeline: '15-day legal notice requirement; court decides within 6 months.',
    fees: 'No court fee required for consumer claims.',
    version: 'v2.1',
    lastUpdated: 'July 2026',
    sourceReference: 'Punjab Consumer Protection Act 2005 & Provincial Consumer Laws',

    steps: [
      {
        title: 'Preserve Receipt / Cash Memo',
        titleUr: 'رسید اور وارنٹی کارڈ سنبھالنا',
        desc: 'Keep original purchase bill, warranty card, or service agreement.'
      },
      {
        title: 'Serving 15-Day Written Legal Notice',
        titleUr: '15 روزہ نوٹس بھیجنا',
        desc: 'Send written notice to manufacturer/seller via registered post giving 15 days to rectify flaw or pay damages.'
      },
      {
        title: 'Filing Claim in Consumer Court',
        titleUr: 'کنزیومر کورٹ میں کیس دائر کرنا',
        desc: 'If seller ignores notice, file claim petition before District Consumer Court Judge.'
      },
      {
        title: 'Award of Refund & Compensation Damages',
        titleUr: 'ہرجانے اور ریفنڈ کا حصول',
        desc: 'Consumer Court orders replacement of product, full refund, and heavy financial damages.'
      }
    ],

    requiredDocuments: [
      { name: 'Original Purchase Receipt / Bill', nameUr: 'اصل رسید یا بل' },
      { name: '15-Day Legal Notice & Courier Receipt', nameUr: 'نوٹس کی کاپی اور ڈاک رسید' },
      { name: 'Photos / Videos of Defective Product', nameUr: 'خراب پروڈکٹ کی تصویر' }
    ],

    legalPoints: [
      {
        title: 'Mandatory 15-Day Legal Notice Rule',
        titleUr: '15 دن کے قانونی نوٹس کی لازمی شرط',
        detail: 'Under Section 28(1) Consumer Protection Act, filing a 15-day prior written notice to the seller is a mandatory prerequisite before court filing.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Failing to file claim within 30 days limitation period after cause of action',
        mistakeUr: '30 دن کی میعاد کے بعد کیس دائر کرنا',
        solution: 'File claim within 30 days of defect disclosure or notice expiration.'
      }
    ],

    practicalTips: [
      { tip: 'Consumer Courts do not require hiring an expensive lawyer; consumers can present their own cases directly.' }
    ],

    sections: [
      {
        title: 'Scope of Consumer Laws',
        titleUr: 'کنزیومر قانون کا دائرہ کار',
        content: 'Covers defective products (mobiles, cars, appliances) and faulty services (dry cleaners, mechanics, doctors, private schools, airlines).',
        legalReference: 'Punjab Consumer Protection Act 2005'
      }
    ],

    faqs: [
      {
        question: 'Is "Goods once sold cannot be returned" legally valid in Pakistan?',
        answer: 'No. Displaying "Goods once sold will not be returned" is illegal under Consumer Protection Laws and punishable with fine.'
      }
    ],

    relatedMcqs: [
      {
        question: 'How many days prior written notice must be served to a seller before filing a claim in Consumer Court?',
        options: ['7 days', '15 days', '30 days', '60 days'],
        answerIndex: 1,
        explanation: 'Section 28 PCPA mandates serving a 15-day prior written notice.'
      }
    ],

    relatedIds: ['fraud-prevention-guide', 'laws-peca'],
    officialSources: [{ title: 'Punjab Consumer Protection Council', url: 'https://pcpc.punjab.gov.pk' }]
  }
];
