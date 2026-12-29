import { Article } from "../guides";

export const trafficGuides: Article[] = [
  {
    id: 'services-traffic',
    category: 'Traffic Rules',
    categoryUr: 'ٹریفک قوانین و نشانات',
    parentSection: 'services',
    title: 'Pakistan Traffic Rules, Mandatory Road Signs & Challan Fines',
    titleUr: 'پاکستان ٹریفک قوانین، لازمی اشارے، سگنل گائیڈ اور چالان ریٹ',
    shortDesc: 'Master traffic signs (Mandatory, Warning, Informational), motorway speed limits, traffic signal rules, and challan fine rates across Pakistan.',
    iconName: 'Compass',
    purpose: 'To provide a comprehensive interactive guide for drivers, motorcyclists, and learners on passing driving sign tests and avoiding traffic challans.',
    targetAudience: 'Motorists, motorcyclists, learner permit holders, driving test candidates.',
    eligibility: 'All drivers and pedestrians.',
    timeline: 'Immediate compliance on roads.',
    fees: 'Varies based on traffic violation challan rate.',
    version: 'v2.5',
    lastUpdated: 'July 2026',
    sourceReference: 'Motor Vehicles Ordinance 1965 & National Highways Safety Ordinance (NHSO) 2000',

    steps: [
      {
        title: 'Understanding Mandatory Traffic Signs (Red Circles)',
        titleUr: 'لازمی اشارے (سرخ دائرے)',
        desc: 'Red circular signs are strictly mandatory orders (e.g. Stop, No Entry, Speed Limit, No Overtaking, Give Way).'
      },
      {
        title: 'Understanding Warning Traffic Signs (Red Triangles)',
        titleUr: 'دفاعی یا تنبیہی اشارے (سرخ تکون)',
        desc: 'Triangular signs warn drivers of upcoming road hazards (e.g. Sharp Turn, Steep Downward Slope, Pedestrian Crossing, Slippery Road).'
      },
      {
        title: 'Understanding Informational Signs (Blue / Green Rectangles)',
        titleUr: 'معلوماتی اشارے (نیلے / سبز مستطیل)',
        desc: 'Rectangular signs provide directional and facility information (e.g. Hospital, Mosque, Petrol Pump, Parking, Motorway Routes).'
      },
      {
        title: 'Speed Limits & Lane Discipline on Motorways & Cities',
        titleUr: 'اسپیڈ لمٹ اور لین ڈسپلن',
        desc: 'Motorway M-2 cars max speed: 120 km/h | LTV/HTV: 110 km/h | Urban roads: 50 km/h | School zones: 30 km/h.'
      },
      {
        title: 'Traffic Signals Rules (Red, Amber, Green)',
        titleUr: 'ٹریفک سگنل قوانین',
        desc: 'Red = Full Stop behind stop line | Amber/Yellow = Prepare to stop (or clear intersection safely) | Green = Proceed if intersection is clear.'
      }
    ],

    requiredDocuments: [
      { name: 'Original Driving Licence / E-License', nameUr: 'ڈرائیونگ لائسنس' },
      { name: 'Vehicle Registration Smart Card / File', nameUr: 'گاڑی کی رجسٹریشن سمارٹ کارڈ' },
      { name: 'Route Permit & Fitness Certificate (for commercial vehicles)', nameUr: 'روٹ پرمٹ' }
    ],

    legalPoints: [
      {
        title: 'Sec 99 Motor Vehicles Ord: Reckless & Dangerous Driving',
        titleUr: 'خطرناک ڈرائیونگ کا جرم',
        detail: 'Reckless driving jeopardizing public safety is an offense punishable with imprisonment up to 6 months and vehicle impounding.'
      },
      {
        title: 'Helmet Mandate for Motorcyclists (Sec 89-A)',
        titleUr: 'ہیلمٹ پہننے کا لازمی قانون',
        detail: 'Riding motorcycle without safety helmet is punishable with immediate challan for both driver and pillion rider.'
      }
    ],

    commonMistakes: [
      {
        mistake: 'Overtaking from the left side (Blind Spot Overtaking)',
        mistakeUr: 'بائیں جانب سے اوور ٹیک کرنا',
        solution: 'Always overtake strictly from the RIGHT side after indicating and checking side mirrors.'
      }
    ],

    practicalTips: [
      { tip: 'Use seatbelts in both front seats; modern Highway Patrol uses AI cameras to fine unbelted drivers automatically.' }
    ],

    sections: [
      {
        title: 'Motorway & Highway Challan Rates (NHMP)',
        titleUr: 'موٹر وے چالان کی شرح',
        content: 'Overspeeding: Rs. 2,500 - Rs. 5,000 | Seatbelt violation: Rs. 1,500 | Mobile phone while driving: Rs. 2,000 | Line/Lane violation: Rs. 1,000.',
        legalReference: 'NHSO 2000'
      }
    ],

    faqs: [
      {
        question: 'What is the safe stopping distance behind another vehicle at 100 km/h?',
        answer: 'Apply the 2-second rule (approx. 50 meters distance) on dry roads, and double it during rain or fog.'
      },
      {
        question: 'Can traffic wardens impound my car for an unpaid challan?',
        answer: 'Yes, if you drive with expired license, un-registered vehicle, or fail to produce documents, police can impound vehicle.'
      }
    ],

    relatedMcqs: [
      {
        question: 'What shape are strictly Mandatory Traffic Signs in Pakistan?',
        options: ['Triangle', 'Circle', 'Rectangle', 'Diamond'],
        answerIndex: 1,
        explanation: 'Mandatory traffic signs are circular in shape with red borders.'
      },
      {
        question: 'What is the maximum allowed speed limit for motorcars on Pakistani Motorways (e.g. M-2 Lahore-Islamabad)?',
        options: ['100 km/h', '110 km/h', '120 km/h', '140 km/h'],
        answerIndex: 2,
        explanation: 'Maximum speed limit for motorcars on M-2 Motorway is 120 km/h.'
      },
      {
        question: 'What does a flashing Amber/Yellow traffic signal indicate?',
        options: ['Full Stop immediately', 'Proceed with caution after checking intersection', 'Speed up to cross', 'Road Closed'],
        answerIndex: 1,
        explanation: 'Flashing yellow signal means slow down and proceed with caution.'
      }
    ],

    relatedIds: ['services-licence', 'fir-guide', 'citizen-rights-guide'],
    relatedLaws: [{ name: 'Motor Vehicles Ordinance 1965', sectionRef: 'MVO 1965' }],
    officialSources: [{ title: 'National Highways & Motorway Police (NHMP)', url: 'https://nhmp.gov.pk' }]
  }
];
