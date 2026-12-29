import { Article } from "../guides";

export const servicesVehiclesUtilitiesLegal: Article[] = [
  {
    id: "services-vehicle-reg",
    category: "Vehicles & Licenses",
    categoryUr: "گاڑیاں و ڈرائیونگ لائسنس",
    parentSection: "services",
    title: "New Vehicle Registration & Excise Smart Card",
    titleUr: "نئی گاڑی کی رجسٹریشن اور ایچ آر پی ایس سمارٹ کارڈ",
    shortDesc: "Official Excise & Taxation Department guide for registering new cars, motorcycles, commercial vehicles, e-Pay challan, and biometric verification.",
    iconName: "Car",

    purpose: "To guide citizens on registering new locally assembled or imported motor vehicles at Excise & Taxation Departments to receive legal registration plates and Smart Cards.",
    purposeUr: "ایکسائز ڈیپارٹمنٹ سے نئی کار و موٹر سائیکل کی باضابطہ رجسٹریشن اور نمبر پلیٹ حاصل کرنے کا طریقہ۔",

    targetAudience: "New car & motorcycle buyers, auto dealers, commercial fleet owners.",
    targetAudienceUr: "نئی گاڑیوں کے خریدار اور آٹو ڈیلرز۔",
    whoCanApply: "Purchaser holding active CNIC and sales invoice/documents from authorized auto dealer.",
    whoCanApplyUr: "گاڑی کا خریدار معہ شو روم چالان و انوائس۔",

    eligibility: "Valid CNIC + Factory Invoice / Customs Import Documents + FBR Filer status verification.",
    eligibilityUr: "اصل شناختی کارڈ + فیکٹری انوائس / کسٹمز ڈاکیومنٹس۔",

    timeline: "Biometric Approval: Instant | Registration Smart Card & Universal Number Plate: 7 to 15 Days",
    timelineUr: "بائیو میٹرک: فوری | سمارٹ کارڈ و نمبر پلیٹ: 7 سے 15 ایام",

    fees: "Registration Fee (1% to 3% of vehicle value) + Smart Card Fee (Rs. 1,500) + Number Plate Fee (Rs. 1,500) + FBR Advance Tax (Filer vs Non-Filer)",
    feesUr: "رجسٹریشن فیس (1% سے 3%) + سمارٹ کارڈ 1,500 + نمبر پلیٹ 1,500 روپے؛",

    validity: "Permanent registration.",
    validityUr: "مستقل رجسٹریشن۔",

    renewalProcess: "Vehicle Token Tax paid annually via e-Pay Punjab/Sindh/KPK app.",
    renewalProcessUr: "ٹوکن ٹیکس کی ادائیگی ہر سال آن لائن کی جاتی ہے۔",

    officialDepartment: "Excise, Taxation & Narcotics Control Department",
    officialDepartmentUr: "محکمہ ایکسائز، ٹیکسیشن اینڈ نارکوٹکس کنٹرول",
    officialWebsite: "https://excise.punjab.gov.pk",

    applicableProvince: "Punjab / Sindh / KPK / Balochistan / ICT Excise",
    applicableProvinceUr: "تمام صوبائی ایکسائز دفاتر",

    lastVerifiedDate: "July 2026",
    lastVerifiedDateUr: "جولائی 2026",
    lastUpdated: "July 2026",
    version: "v3.1",

    whatIsThis: "Motor Vehicle Registration is an official state assignment of a unique license plate number and ownership registration card.",
    whatIsThisUr: "موٹر وہیکل رجسٹریشن گاڑی کا سرکاری نمبر اور ایکسائز سمارٹ کارڈ ہے۔",

    whyNeeded: "Driving an un-registered vehicle (Without Plate) is an offense leading to immediate impounding under Motor Vehicles Act.",
    whyNeededUr: "بغیر نمبر پلیٹ گاڑی چلانا قانوناً جرم ہے جس پر گاڑی بند کر دی جاتی ہے۔",

    howToApply: "1. Generate Registration Fee Challan on e-Pay App / Excise portal.\n2. Complete buyer biometric verification at e-Sahulat / NADRA counter.\n3. Showroom submits Invoice / Bill of Entry to Excise office.\n4. Collect Excise Smart Card & official High Security Retro-Reflective Number Plates.",
    howToApplyUr: "1. ای-پے ایپ سے ایکسائز چالان بنا کر فیس ادا کریں۔\n2. نادرا ای-سہولت سے خریدار کی بائیو میٹرک تصدیق کروائیں۔\n3. سمارٹ کارڈ اور سرکاری نمبر پلیٹ حاصل کریں۔",

    afterSubmission: "Excise issues official computer smart card with microchip and computerized number plates.",
    afterSubmissionUr: "سمارٹ کارڈ بذریعہ کورئیر گھر پر ڈلیور ہوتا ہے۔",

    ifRejected: "Ensure sales invoice name matches CNIC name exactly. FBR Non-Filers must pay higher advance tax.",
    ifRejectedUr: "شو روم انوائس پر نام شناختی کارڈ سے ملائیں۔",

    whereToComplain: "Director Excise & Taxation / Excise Complaint Portal.",
    whereToComplainUr: "ڈائریکٹر ایکسائز و ٹیکسیشن یا ہیلپ لائن۔",

    steps: [
      {
        title: "e-Pay Fee Payment",
        titleUr: "ای-پے فیس ادائیگی",
        desc: "Pay registration fee via e-Pay App using 1Bill."
      },
      {
        title: "Biometric Verification",
        titleUr: "بائیو میٹرک تصدیق",
        desc: "Complete buyer biometric fingerprint scan at e-Sahulat."
      },
      {
        title: "Smart Card & Plate Delivery",
        titleUr: "سمارٹ کارڈ و نمبر پلیٹ",
        desc: "Receive official Excise Smart Card and computerized number plates."
      }
    ],

    requiredDocuments: [
      { name: "Original Factory Sales Invoice & Sale Certificate", nameUr: "فیکٹری سیلز انوائس و سرٹیفکیٹ" },
      { name: "Buyer Original CNIC Copy & Active Filer Proof", nameUr: "خریدار کا شناختی کارڈ و ٹیکس فائلر کارڈ" },
      { name: "Customs Bill of Entry & GD (for imported vehicles)", nameUr: "کسٹمز جی ڈی کاپی (امپورٹڈ گاڑی)" }
    ],

    legalPoints: [
      {
        title: "Section 23 Motor Vehicles Ordinance 1965",
        titleUr: "موٹر وہیکلز آرڈیننس دفعہ 23",
        detail: "Prohibits driving any motor vehicle on public roads without valid registration."
      }
    ],

    commonMistakes: [
      {
        mistake: "Using unauthorized fancy number plates instead of official Excise computerized plates",
        mistakeUr: "سرکاری پلیٹ کے بجائے فینسی نمبر پلیٹ لگانا",
        solution: "Fancy or improper size plates attract heavy traffic police challans and impounding."
      }
    ],

    practicalTips: [
      { tip: "Verify vehicle registration status online via MTMIS app/portal before finalizing transaction." }
    ],

    sections: [
      {
        title: "Smart Card Features",
        titleUr: "ایکسائز سمارٹ کارڈ کی خصوصیات",
        content: "Excise Smart Cards contain encrypted microchip with engine number, chassis number, seating capacity, and owner biometrics.",
        legalReference: "Motor Vehicles Rules 1969"
      }
    ],

    faqs: [
      {
        question: "Can I choose an attractive registration number?",
        answer: "Yes, Excise conducts periodic online e-Auctions for attractive and VIP registration numbers."
      }
    ],

    relatedIds: ["services-vehicle-transfer", "services-token-tax", "services-licence"],
    relatedLaws: [{ name: "Motor Vehicles Ordinance 1965", sectionRef: "Sec 23" }],
    officialSources: [{ title: "MTMIS Excise Portal", url: "https://mtmis.punjab.gov.pk" }],
    helplines: [{ name: "Excise Helpline", nameUr: "ایکسائز ہیلپ لائن", number: "0800-08786" }],
    keywords: ["vehicle registration", "excise smart card", "mtmis", "car registration", "گاڑی رجسٹریشن", "نمبر پلیٹ"]
  },

  {
    id: "services-vehicle-transfer",
    category: "Vehicles & Licenses",
    categoryUr: "گاڑیاں و ڈرائیونگ لائسنس",
    parentSection: "services",
    title: "Vehicle Ownership Transfer & Biometric Procedure",
    titleUr: "گاڑی کی ملکیت کی منتقلی (ٹرانسفر) اور بائیو میٹرک کا طریقہ",
    shortDesc: "Official Excise procedure for transferring used cars, bikes, biometric seller/buyer verification, e-Pay challan, and Smart Card re-issuance.",
    iconName: "Repeat",

    purpose: "To guide citizens on legally transferring vehicle ownership from seller to buyer in Excise database via mandatory biometric verification.",
    purposeUr: "پرانی گاڑی یا موٹر سائیکل کی خرید و فروخت پر ایکسائز ریکارڈ میں بائیو میٹرک کے ذریعے سمارٹ کارڈ خریدار کے نام کروانا۔",

    targetAudience: "Used car buyers, sellers, auto dealers, vehicle owners.",
    targetAudienceUr: "استعمال شدہ گاڑیوں کے خریدار اور بیچنے والے۔",
    whoCanApply: "Vehicle buyer and seller holding valid CNICs.",
    whoCanApplyUr: "گاڑی کا بائع اور خریدار۔",

    eligibility: "Vehicle registered with clear token tax and no police impound or bank lien.",
    eligibilityUr: "گاڑی کا ٹوکن ٹیکس کلیئر ہو اور کوئی پولیس کیس یا بینک لیئن نہ ہو۔",

    timeline: "Biometric: Instant | Updated Excise Smart Card: 5 to 10 Days",
    timelineUr: "بائیو میٹرک: فوری | نیا سمارٹ کارڈ: 5 سے 10 ایام",

    fees: "Transfer Fee (based on Engine Capacity e.g. 1000cc: Rs. 1,200) + Smart Card Fee (Rs. 1,500) + Advance Tax (Filer vs Non-Filer)",
    feesUr: "انتقال فیس (سی سی کے مطابق) + سمارٹ کارڈ 1,500 روپے؛",

    validity: "Permanent transfer to buyer.",
    validityUr: "مستقل خریدار کے نام منتقلی۔",

    renewalProcess: "Not applicable.",
    renewalProcessUr: "قابلِ اطلاق نہیں۔",

    officialDepartment: "Excise, Taxation & Narcotics Control Department",
    officialDepartmentUr: "محکمہ ایکسائز و ٹیکسیشن",
    officialWebsite: "https://mtmis.punjab.gov.pk",

    applicableProvince: "Punjab / Sindh / KPK / ICT Excise",
    applicableProvinceUr: "تمام ایکسائز دفاتر",

    lastVerifiedDate: "July 2026",
    lastVerifiedDateUr: "جولائی 2026",
    lastUpdated: "July 2026",
    version: "v3.2",

    whatIsThis: "Biometric Vehicle Transfer is the mandatory Excise procedure updating ownership records upon resale of motor vehicles.",
    whatIsThisUr: "گاڑی کی بائیو میٹرک منتقلی ایکسائز کے ریکارڈ میں ملکیت تبدیل کرنے کا قانونی عمل ہے۔",

    whyNeeded: "Selling a vehicle on open transfer letter is illegal; seller remains criminally liable for accidents or crimes committed using the vehicle.",
    whyNeededUr: "اوپن لیٹر پر گاڑی بیچنا قانوناً جرم ہے؛ ایکسیڈنٹ کی صورت میں بائع پر پرچہ درج ہو سکتا ہے۔",

    howToApply: "1. Generate Transfer Application PSID on e-Pay App.\n2. Seller records biometric fingerprint scan at e-Sahulat / NADRA counter.\n3. Buyer records biometric fingerprint scan within 30 days.\n4. Original Smart Card surrendered and new Smart Card issued in buyer's name.",
    howToApplyUr: "1. ای-پے ایپ سے گاڑی کا ٹرانسفر چالان بنائیں۔\n2. بیچنے والا نادرا ای-سہولت سے بائیو میٹرک انگوٹھا لگائے۔\n3. خریدار 30 دن کے اندر بائیو میٹرک انگوٹھا لگا کر نیا سمارٹ کارڈ حاصل کرے۔",

    afterSubmission: "Ownership transferred in MTMIS Excise database and fresh Smart Card delivered to buyer address.",
    afterSubmissionUr: "ایکسائز ڈیش بورڈ پر گاڑی خریدار کے نام منتقل ہو جاتی ہے۔",

    ifRejected: "If seller is deceased, transfer requires NADRA Succession Certificate first.",
    ifRejectedUr: "اگر اصل مالک فوت ہو چکا ہو تو پہلے نادرا وراثت سرٹیفکیٹ درکار ہے۔",

    whereToComplain: "Excise Director / MTMIS Complaint Desk.",
    whereToComplainUr: "ایکسائز ڈائریکٹر یا ہیلپ لائن۔",

    steps: [
      {
        title: "PSID Generation & Fee Payment",
        titleUr: "چالان و فیس ادائیگی",
        desc: "Generate PSID on e-Pay app and pay transfer fee via ATM / Mobile Banking."
      },
      {
        title: "Seller Biometric Verification",
        titleUr: "بیچنے والے کی بائیو میٹرک",
        desc: "Seller performs biometric thumbprint scan at NADRA e-Sahulat center."
      },
      {
        title: "Buyer Biometric & Smart Card",
        titleUr: "خریدار بائیو میٹرک و سمارٹ کارڈ",
        desc: "Buyer performs biometric scan and receives updated Excise Smart Card."
      }
    ],

    requiredDocuments: [
      { name: "Original Excise Registration Smart Card / Log Book", nameUr: "اصل سمارٹ کارڈ یا فائل" },
      { name: "CNIC Copies of Buyer & Seller", nameUr: "خریدار اور بیچنے والے کے شناختی کارڈ" },
      { name: "Biometric Slip Receipts (Seller & Buyer)", nameUr: "بائیو میٹرک تصدیقی پرچی" }
    ],

    legalPoints: [
      {
        title: "Section 31 Motor Vehicles Ordinance 1965",
        titleUr: "موٹر وہیکلز آرڈیننس دفعہ 31",
        detail: "Mandates that transfer of vehicle ownership must be reported to the licensing authority within 30 days of transaction."
      }
    ],

    commonMistakes: [
      {
        mistake: "Handing over vehicle on open delivery letter without completing NADRA biometric transfer at e-Sahulat",
        mistakeUr: "اوپن ٹرانسفر لیٹر پر گاڑی کا سودا کرنا",
        solution: "Never release vehicle without verifying seller biometric verification receipt on Excise portal."
      }
    ],

    practicalTips: [
      { tip: "Verify vehicle chassis number physically on the engine block against MTMIS database before paying seller." }
    ],

    sections: [
      {
        title: "Transfer of Vehicle of Deceased Owner",
        titleUr: "متوفی کی گاڑی کی منتقلی",
        content: "Requires NADRA Succession Certificate, death certificate, and biometric consent of all legal heirs.",
        legalReference: "Excise Transfer Rules"
      }
    ],

    faqs: [
      {
        question: "How long is a seller biometric verification valid?",
        answer: "Seller biometric verification remains valid for 30 days on Excise portal for buyer to complete transfer."
      }
    ],

    relatedIds: ["services-vehicle-reg", "services-token-tax", "services-licence"],
    relatedLaws: [{ name: "Motor Vehicles Ordinance 1965", sectionRef: "Sec 31" }],
    officialSources: [{ title: "MTMIS Excise Portal", url: "https://mtmis.punjab.gov.pk" }],
    helplines: [{ name: "Excise Helpline", nameUr: "ایکسائز ہیلپ لائن", number: "0800-08786" }],
    keywords: ["vehicle transfer", "biometric transfer", "car transfer", "excise biometric", "گاڑی ٹرانسفر", "بائیو میٹرک"]
  },

  {
    id: "services-token-tax",
    category: "Vehicles & Licenses",
    categoryUr: "گاڑیاں و ڈرائیونگ لائسنس",
    parentSection: "services",
    title: "Vehicle Token Tax Payment & e-Pay Online Process",
    titleUr: "ٹوکن ٹیکس کی آن لائن ادائیگی اور ای-پے چالان کا طریقہ",
    shortDesc: "Official guide for paying annual motor vehicle token tax, lifetime tax, checking arrears, and downloading tax payment stickers online.",
    iconName: "CreditCard",

    purpose: "To provide vehicle owners with the procedure for paying annual token tax through e-Pay mobile apps without visiting Excise offices.",
    purposeUr: "گاڑیوں کا سالانہ ٹوکن ٹیکس موبائل ایپ اور آن لائن 1بل کے ذریعے جمع کروانے کا طریقہ۔",

    targetAudience: "All motor vehicle owners, car drivers, motorcyclists, commercial vehicle operators.",
    targetAudienceUr: "تمام گاڑیوں اور موٹر سائیکلوں کے مالکان۔",
    whoCanApply: "Registered vehicle owner or driver holding vehicle registration number.",
    whoCanApplyUr: "گاڑی کا کوئی بھی مالک یا ڈرائیور۔",

    eligibility: "Vehicle registered with provincial Excise Department.",
    eligibilityUr: "ایکسائز ڈیپارٹمنٹ میں رجسٹرڈ گاڑی۔",

    timeline: "Instant online receipt generation.",
    timelineUr: "آن لائن فوری ادائیگی رسید۔",

    fees: "Varies by engine capacity (Under 1000cc: Lifetime Tax Rs. 10,000 | 1000cc to 1300cc: Rs. 1,800/yr | 1800cc+: Rs. 4,500+/yr)",
    feesUr: "انجن سی سی کے مطابق (1000 سی سی سے کم: تاحیات ٹیکس 10,000 روپے؛ 1300 سی سی: 1,800 روپے سالانہ)؛",

    validity: "1 Year (July 1 to June 30 fiscal year) or Lifetime for small vehicles.",
    validityUr: "1 مالیاتی سال (یکم جولائی تا 30 جون)۔",

    renewalProcess: "Pay annual PSID before June 30 to avoid 20% late surcharge penalty.",
    renewalProcessUr: "ہر سال 30 جون سے پہلے آن لائن ادا کریں۔",

    officialDepartment: "Excise, Taxation & Narcotics Control Department",
    officialDepartmentUr: "محکمہ ایکسائز و ٹیکسیشن",
    officialWebsite: "https://epay.punjab.gov.pk",

    applicableProvince: "Punjab (e-Pay) / Sindh (Zameen/e-Pay) / KPK (Zameen) / ICT",
    applicableProvinceUr: "تمام صوبے و ای-پے ایپ",

    lastVerifiedDate: "July 2026",
    lastVerifiedDateUr: "جولائی 2026",
    lastUpdated: "July 2026",
    version: "v3.1",

    whatIsThis: "Motor Vehicle Token Tax is an annual statutory Road Tax levied under Motor Vehicles Taxation Act 1958.",
    whatIsThisUr: "ٹوکن ٹیکس گاڑیوں پر سڑکوں کے استعمال کا سالانہ سرکاری ٹیکس ہے۔",

    whyNeeded: "Failing to pay token tax results in 20% to 100% late surcharge penalty and impounding of vehicle by Traffic Police.",
    whyNeededUr: "ٹوکن ٹیکس نہ دینے پر بھاری جرمانہ اور گاڑی ٹریفک وارڈن کی طرف سے بند ہو سکتی ہے۔",

    howToApply: "1. Open e-Pay Punjab / e-Payment app on mobile.\n2. Select 'Excise & Taxation' -> 'Token Tax'.\n3. Enter vehicle registration number (e.g., LEB-12-3456) to auto-generate PSID.\n4. Pay PSID using mobile banking, ATM, or JazzCash / EasyPaisa.\n5. Download verified e-Receipt.",
    howToApplyUr: "1. موبائل پر ای-پے ایپ کھولیں۔\n2. ٹوکن ٹیکس آپشن منتخب کر کے گاڑی کا نمبر درج کریں۔\n3. پی ایس آئی ڈی (PSID) حاصل کر کے موبائل بینکنگ سے فیس ادا کریں۔",

    afterSubmission: "Tax status updates instantly to PAID in MTMIS Excise database.",
    afterSubmissionUr: "ایکسائز ڈیٹا بیس میں ٹیکس ادا شدہ (PAID) اپ ڈیٹ ہو جاتا ہے۔",

    ifRejected: "If tax amount displays previous arrears wrongly, visit Excise office with previous physical token stamps for record correction.",
    ifRejectedUr: "سابقہ بقایاجات کا غلط اندارج ہو تو پرانی رسیدیں ایکسائز آفس دکھائیں۔",

    whereToComplain: "e-Pay Customer Care Helpline / Excise Director.",
    whereToComplainUr: "ای-پے ہیلپ لائن یا ایکسائز آفس۔",

    steps: [
      {
        title: "Vehicle Registration Entry",
        titleUr: "گاڑی نمبر کی درج کروائی",
        desc: "Enter registration number in e-Pay app to fetch tax bill."
      },
      {
        title: "PSID Payment",
        titleUr: "پی ایس آئی ڈی ادائیگی",
        desc: "Pay PSID amount using 1Bill on banking app or EasyPaisa."
      },
      {
        title: "e-Receipt Save",
        titleUr: "رابطہ و رسید ڈاؤن لوڈ",
        desc: "Save digital e-Receipt on phone as legal tax proof."
      }
    ],

    requiredDocuments: [
      { name: "Vehicle Registration Number & Chassis Number", nameUr: "گاڑی کا رجسٹریشن نمبر و چیسس نمبر" },
      { name: "CNIC Number of Owner", nameUr: "مالک کا شناختی کارڈ نمبر" }
    ],

    legalPoints: [
      {
        title: "Motor Vehicles Taxation Act 1958",
        titleUr: "موٹر وہیکلز ٹیکسیشن ایکٹ 1958",
        detail: "Section 3 mandates every motor vehicle owner to pay annual road tax prior to using public thoroughfares."
      }
    ],

    commonMistakes: [
      {
        mistake: "Delaying token tax payment beyond June 30 fiscal deadline, triggering automatic 20% late penalty surcharge",
        mistakeUr: "30 جون کے بعد ٹیکس ادا کرنا جس سے 20% جرمانہ لگتا ہے",
        solution: "Pay in the first week of July to enjoy early-bird rebate discounts offered by Provincial Governments."
      }
    ],

    practicalTips: [
      { tip: "Keep digital e-Receipt PDF saved on smartphone; traffic police accept e-Receipt during road checks." }
    ],

    sections: [
      {
        title: "Lifetime vs Annual Token Tax",
        titleUr: "تاحیات بمقابلہ سالانہ ٹوکن ٹیکس",
        content: "Vehicles with engine displacement up to 1000cc pay one-time Lifetime Token Tax upon new registration.",
        legalReference: "Taxation Act 1958"
      }
    ],

    faqs: [
      {
        question: "Is physical stamp sticker still required on registration book?",
        answer: "No, Excise has digitized token records; MTMIS online database verification replaced physical paper stickers."
      }
    ],

    relatedIds: ["services-vehicle-reg", "services-vehicle-transfer", "services-licence"],
    relatedLaws: [{ name: "Motor Vehicles Taxation Act 1958", sectionRef: "Sec 3, 9" }],
    officialSources: [{ title: "e-Pay Punjab Portal", url: "https://epay.punjab.gov.pk" }],
    helplines: [{ name: "e-Pay Helpline", nameUr: "ای-پے ہیلپ لائن", number: "0800-02345" }],
    keywords: ["token tax", "vehicle tax", "epay", "car token", "excise tax", "ٹوکن ٹیکس", "ای پے"]
  },

  {
    id: "services-electricity",
    category: "Utilities & Public Services",
    categoryUr: "افادیت عامہ و بجلی گیس",
    parentSection: "services",
    title: "New Electricity Connection & Meter Application (DISCOs)",
    titleUr: "نئے بجلی کنکشن اور میٹر کا آن لائن طریقہ کار (میپکو، لیسکو، کے-الیکٹرک)",
    shortDesc: "Official NEPRA & DISCOs guide for applying for domestic/commercial new electricity meters via Electricity New Connection (ENC) portal.",
    iconName: "Zap",

    purpose: "To guide citizens on applying for new residential or commercial electricity connections across distribution companies (LESCO, MEPCO, FESCO, IESCO, K-Electric) via ENC system.",
    purposeUr: "شہریوں کو نیپرا کی ای این سی پورٹل کے ذریعے نئے بجلی میٹر کی آن لائن درخواست اور ڈیمانڈ نوٹس کی معلومات دینا۔",

    targetAudience: "Homeowners, shop owners, commercial building developers, tenants.",
    targetAudienceUr: "مکانات و دکانوں کے مالکان اور تاجر۔",
    whoCanApply: "Property owner or legal occupant holding premises ownership proof.",
    whoCanApplyUr: "جائیداد کا مالک یا شرعی قابض۔",

    eligibility: "Premises free from past electricity bill arrears with approved wiring test report.",
    eligibilityUr: "جائیداد پر سابقہ بجلی کا کوئی بقایا نہ ہو اور وائرنگ ٹیسٹ پاس ہو۔",

    timeline: "Category 1 (up to 15kW): 30 Working Days | Category 2 (15kW to 70kW): 45 Working Days",
    timelineUr: "کٹیگری 1 (گھریلو): 30 ایام | کٹیگری 2 (کمرشل): 45 ایام",

    fees: "Demand Notice Security Deposit + Meter Cost (As per NEPRA Consumer Service Manual e.g. Single Phase: Rs. 15,000 - Rs. 25,000)",
    feesUr: "ڈیمانڈ نوٹس فیس (نیپرا مینوئل کے مطابق مثلاً سنگل فیز 15,000 سے 25,000 روپے)؛",

    validity: "Permanent utility connection.",
    validityUr: "مستقل کنکشن۔",

    renewalProcess: "Not applicable. Meter replacement done via DISCO Sub-Division office in case of damage.",
    renewalProcessUr: "قابلِ اطلاق نہیں۔",

    officialDepartment: "NEPRA & Power Distribution Companies (LESCO, MEPCO, IESCO, FESCO, PESCO, K-Electric)",
    officialDepartmentUr: "نیپرا و لیسکو/میپکو/کے-الیکٹرک",
    officialWebsite: "https://www.enc.com.pk",

    applicableProvince: "All Pakistan / DISCO Regions",
    applicableProvinceUr: "تمام پاکستان",

    lastVerifiedDate: "July 2026",
    lastVerifiedDateUr: "جولائی 2026",
    lastUpdated: "July 2026",
    version: "v3.1",

    whatIsThis: "Electricity New Connection (ENC) is the standardized national online portal for processing electric meter installations.",
    whatIsThisUr: "ای این سی نئے بجلی میٹر کے حصول کا سرکاری قومی پورٹل ہے۔",

    whyNeeded: "Mandatory for getting legal electricity supply to new houses, plazas, shops, and agricultural tube-wells.",
    whyNeededUr: "نئے مکانات، دکانوں اور ٹیوب ویل کے لیے بجلی کی قانونی فرامہی کے لیے لازمی ہے۔",

    howToApply: "1. Apply online on ENC portal (www.enc.com.pk).\n2. Select respective DISCO (LESCO, MEPCO, IESCO, etc.) and Sub-Division.\n3. Upload CNIC, property ownership document, neighbor bill, and wiring test certificate.\n4. Pay Demand Notice challan at designated bank branch.\n5. DISCO line team installs electric meter at premises.",
    howToApplyUr: "1. ای این سی پورٹل (www.enc.com.pk) پر لاگ ان کریں۔\n2. شناختی کارڈ، رجسٹری کاپی اور وائرنگ ٹیسٹ اپلوڈ کریں۔\n3. ڈیمانڈ نوٹس بینک میں جمع کروائیں۔\n4. ٹیم جا کر میٹر انسٹال کرتی ہے۔",

    afterSubmission: "Sub-Divisional Officer (SDO) site inspection conducted before Demand Notice generation.",
    afterSubmissionUr: "ایس ڈی او کی سائٹ انسپیکشن کے بعد ڈیمانڈ نوٹس جاری ہوتا ہے۔",

    ifRejected: "If rejected due to premises arrears, clear past default arrears of previous owner/tenant.",
    ifRejectedUr: "سابقہ بقایاجات کلیئر کر کے دوبارہ اپلائی کریں۔",

    whereToComplain: "SDO Office / DISCO Helpline 118 / NEPRA Consumer Complaint Cell.",
    whereToComplainUr: "ایس ڈی او آفس یا بجلی ہیلپ لائن 118۔",

    steps: [
      {
        title: "Online ENC Registration",
        titleUr: "آن لائن درخواست لاگ ان",
        desc: "Fill online form on enc.com.pk and upload ownership proof."
      },
      {
        title: "SDO Site Survey & Demand Notice",
        titleUr: "سائٹ سروے و ڈیمانڈ نوٹس",
        desc: "SDO surveys premises and issues official Demand Notice."
      },
      {
        title: "Demand Notice Payment & Meter Fitting",
        titleUr: "فیس ادائیگی و میٹر لٹکانا",
        desc: "Pay Demand Notice at bank; DISCO installs meter."
      }
    ],

    requiredDocuments: [
      { name: "Owner CNIC Copy & Property Ownership Deed / Fard / Registry", nameUr: "مالک کا شناختی کارڈ اور رجسٹری کاپی" },
      { name: "Wiring Test Certificate from Licensed Electrician", nameUr: "وائرنگ ٹیسٹ سرٹیفکیٹ" },
      { name: "Neighbor Electricity Bill Copy (for location reference)", nameUr: "ہمسائے کے بجلی بل کی کاپی" },
      { name: "Attested Affidavit confirming no past arrears on premises", nameUr: "بیان حلفی عدم بقایاجات" }
    ],

    legalPoints: [
      {
        title: "NEPRA Consumer Manual Regulations",
        titleUr: "نیپرا کنزیومر مینول",
        detail: "Mandates that DISCOs must process Category-1 domestic applications within 30 days of Demand Notice payment."
      }
    ],

    commonMistakes: [
      {
        mistake: "Applying for a new meter on property with unpaid past default electricity bills without clearing arrears first",
        mistakeUr: "سابقہ نادہندہ پراپرٹی پر نیا میٹر مانگنا",
        solution: "Clear all past premises default bills or apply for official bill installment from XEN office."
      }
    ],

    practicalTips: [
      { tip: "Note your ENC Application Tracking ID to track status online via DISCO portal." }
    ],

    sections: [
      {
        title: "Net Metering Solar Connection",
        titleUr: "نیٹ میٹرنگ سولر کنکشن",
        content: "Consumers with rooftop solar PV systems can apply for Bi-Directional Net Metering to sell excess solar electricity back to the grid.",
        legalReference: "NEPRA Net Metering Rules 2015"
      }
    ],

    faqs: [
      {
        question: "Can a tenant apply for a new electricity meter?",
        answer: "Yes, tenant can apply with Landlord NOC and registered Rental Agreement."
      }
    ],

    relatedIds: ["services-gas", "services-water", "services-property-reg"],
    relatedLaws: [{ name: "Electricity Act 1910", sectionRef: "Sec 21" }],
    officialSources: [{ title: "ENC Official Portal", url: "https://www.enc.com.pk" }],
    helplines: [{ name: "Electricity Complaint Helpline", nameUr: "بجلی ہیلپ لائن", number: "118" }],
    keywords: ["electricity connection", "enc", "lesco meter", "mepco meter", "nepra", "بجلی میٹر", "ای این سی"]
  },

  {
    id: "services-gas",
    category: "Utilities & Public Services",
    categoryUr: "افادیت عامہ و بجلی گیس",
    parentSection: "services",
    title: "New Gas Connection Application (SNGPL & SSGC)",
    titleUr: "سوئی گیس کے نئے کنکشن اور میٹر کا آن لائن طریقہ کار (SNGPL / SSGC)",
    shortDesc: "Official procedure for applying for domestic Sui Northern (SNGPL) or Sui Southern (SSGC) gas connections, demand notice, and safety testing.",
    iconName: "Flame",

    purpose: "To guide citizens on applying for new domestic or commercial Sui Gas connections across SNGPL and SSGC network areas.",
    purposeUr: "سوئی ناردرن اور سوئی سدرن گیس کے نئے میٹر کے حصول کا باضابطہ طریقہ۔",

    targetAudience: "Homeowners, house builders, commercial restaurant operators.",
    targetAudienceUr: "مکان مالکان اور تجارتی ادارے؛",
    whoCanApply: "Property owner holding valid CNIC and registered property deed.",
    whoCanApplyUr: "جائیداد کا مالک معہ شناختی کارڈ۔",

    eligibility: "Premises located in gas-pipeline laid locality with clear precedent bill arrears.",
    eligibilityUr: "گیس پائپ لائن والی گلی میں واقع جائیداد۔",

    timeline: "Subject to Gas Merit Waiting List & RLNG / Natural Gas quota availability.",
    timelineUr: "گیس میرٹ لسٹ کے مطابق پروسیسنگ۔",

    fees: "Demand Notice Security Deposit: Rs. 6,000 - Rs. 15,000 (depending on house size & piping length).",
    feesUr: "سیکیورٹی ڈیمانڈ نوٹس: 6,000 سے 15,000 روپے؛",

    validity: "Permanent utility connection.",
    validityUr: "مستقل گیس کنکشن۔",

    renewalProcess: "Not applicable.",
    renewalProcessUr: "قابلِ اطلاق نہیں۔",

    officialDepartment: "Sui Northern Gas Pipelines Ltd (SNGPL) & Sui Southern Gas Company (SSGC) / OGRA",
    officialDepartmentUr: "ایس این جی پی ایل / ایس ایس جی سی و اوگرا",
    officialWebsite: "https://www.sngpl.com.pk",

    applicableProvince: "Punjab / KPK / Federal (SNGPL) | Sindh / Balochistan (SSGC)",
    applicableProvinceUr: "تمام صوبائی گیس نیٹ ورکس",

    lastVerifiedDate: "July 2026",
    lastVerifiedDateUr: "جولائی 2026",
    lastUpdated: "July 2026",
    version: "v3.0",

    whatIsThis: "Sui Gas Connection is the official piped natural gas or RLNG supply line meter installation.",
    whatIsThisUr: "سوئی گیس میٹر گھروں میں سوئی گیس کی فراہمی کا سرکاری میٹر ہے۔",

    whyNeeded: "Essential utility service for residential cooking, heating, and commercial catering.",
    whyNeededUr: "گھریلو کھانا پکانے اور حرارت کے لیے بنیادی افادیت ہے۔",

    howToApply: "1. Apply online on SNGPL (www.sngpl.com.pk) or SSGC portal.\n2. Enter neighbor gas consumer number for line verification.\n3. Upload CNIC and property registry copy.\n4. When turn arrives on Seniority Merit List, pay Demand Notice at bank.\n5. Gas company installs service pipe and meter.",
    howToApplyUr: "1. ایس این جی پی ایل پورٹل پر آن لائن فارم پرُ کریں۔\n2. ہمسائے کا کنزیومر نمبر درج کریں۔\n3. میرٹ لسٹ پر باری آنے پر ڈیمانڈ نوٹس ادا کریں۔\n4. کمپنی میٹر نصب کرتی ہے۔",

    afterSubmission: "Seniority tracking number issued to monitor position on official Gas Merit Waiting List.",
    afterSubmissionUr: "میرٹ لسٹ پر باری ٹریک کرنے کا نمبر ملتا ہے۔",

    ifRejected: "If line distance exceeds standard 100 feet from main, additional pipe extension cost estimate applies.",
    ifRejectedUr: "مين لائن سے فاصلہ زیادہ ہونے پر اضافی پائپ فیس لاگو ہوتی ہے۔",

    whereToComplain: "SNGPL Regional Manager / Helpline 1199 / OGRA Complaints Cell.",
    whereToComplainUr: "گیس کمپنی ہیلپ لائن 1199 یا اوگرا۔",

    steps: [
      {
        title: "Online Application Entry",
        titleUr: "آن لائن درخواست",
        desc: "Fill online form on SNGPL/SSGC website with neighbor consumer reference."
      },
      {
        title: "Merit Position & Survey",
        titleUr: "میرٹ لسٹ و سروے",
        desc: "Company surveys site when applicant turn arrives on merit list."
      },
      {
        title: "Demand Notice & Meter Fitting",
        titleUr: "ڈیمانڈ نوٹس و فِٹنگ",
        desc: "Pay Demand Notice and get meter installed."
      }
    ],

    requiredDocuments: [
      { name: "Owner CNIC Copy & Property Registry / Fard", nameUr: "مالک کا شناختی کارڈ اور رجسٹری" },
      { name: "Neighbor Gas Bill Copy", nameUr: "ہمسائے کے گیس بل کی کاپی" },
      { name: "House Internal Piping Gas Test Certificate", nameUr: "اندرونی پائپنگ ٹیسٹ سرٹیفکیٹ" }
    ],

    legalPoints: [
      {
        title: "OGRA Ordinance 2002",
        titleUr: "اوگرا آرڈیننس 2002",
        detail: "Prohibits illegal direct gas line tapping (Gas Theft) carrying non-bailable imprisonment under Gas Offences Act 2016."
      }
    ],

    commonMistakes: [
      {
        mistake: "Tapping gas from neighbor line or installing illegal gas compressor booster pumps",
        mistakeUr: "غیر قانونی گیس کمپریسر کا استعمال",
        solution: "Gas compressors are illegal; violations lead to instant meter disconnection and criminal FIR."
      }
    ],

    practicalTips: [
      { tip: "Track your SNGPL application status using your Consumer Reference Number on sngpl.com.pk." }
    ],

    sections: [
      {
        title: "RLNG vs Natural Gas Tariff",
        titleUr: "ایل این جی بمقابلہ قدرتی گیس ٹیرف",
        content: "New connections in expanded housing societies are processed under RLNG tariff guidelines issued by OGRA.",
        legalReference: "Gas Offences Act 2016"
      }
    ],

    faqs: [
      {
        question: "How to check SNGPL new connection merit list online?",
        answer: "Visit SNGPL website -> Consumer Services -> Check New Connection Status using CNIC."
      }
    ],

    relatedIds: ["services-electricity", "services-water", "services-property-reg"],
    relatedLaws: [{ name: "Gas Offences Act 2016", sectionRef: "Sec 3, 7" }],
    officialSources: [{ title: "SNGPL Official Portal", url: "https://www.sngpl.com.pk" }],
    helplines: [{ name: "Sui Gas Helpline", nameUr: "سوئی گیس ہیلپ لائن", number: "1199" }],
    keywords: ["sui gas", "sngpl", "ssgc", "gas connection", "gas meter", "سوئی گیس", "گیس میٹر"]
  },

  {
    id: "services-water",
    category: "Utilities & Public Services",
    categoryUr: "افادیت عامہ و بجلی گیس",
    parentSection: "services",
    title: "WASA & Municipal Water & Sanitation Connection",
    titleUr: "واسا (WASA) اور بلدیاتی پانی و سیوریج کنکشن کا طریقہ",
    shortDesc: "Official Municipal & WASA guide for applying for new residential water supply lines, sewerage connections, and bill name change.",
    iconName: "Droplet",

    purpose: "To guide citizens on applying for new drinking water supply and sewerage connections from Water and Sanitation Agency (WASA) or Municipal Corporations.",
    purposeUr: "واسا اور بلدیاتی اداروں سے پانی و سیوریج کنکشن حاصل کرنے کا باضابطہ طریقہ۔",

    targetAudience: "Homeowners, plaza developers, shop owners.",
    targetAudienceUr: "رہائشی و تجارتی مکان مالکان۔",
    whoCanApply: "Property owner holding property tax record / registry.",
    whoCanApplyUr: "جائیداد کا مالک معہ پراپرٹی ٹیکس چالان۔",

    eligibility: "Property located within WASA / Municipal Corporation water network jurisdiction.",
    eligibilityUr: "واسا سروس ایریا میں واقع پراپرٹی۔",

    timeline: "7 to 14 Working Days.",
    timelineUr: "7 سے 14 ایام۔",

    fees: "WASA Connection Fee & Road Cutting Charges (Varies by marla size e.g. 5 Marla: Rs. 5,000 - Rs. 12,000).",
    feesUr: "واسا فیس و روڈ کٹنگ فیس (مکان رقبہ کے مطابق)؛",

    validity: "Permanent municipal connection.",
    validityUr: "مستقل بلدیاتی کنکشن۔",

    renewalProcess: "Not applicable. Bi-monthly WASA bill paid at bank.",
    renewalProcessUr: "قابلِ اطلاق نہیں۔",

    officialDepartment: "Water and Sanitation Agency (WASA) & Municipal Corporations",
    officialDepartmentUr: "واسا و میونسپل کارپوریشنز",
    officialWebsite: "https://wasa.punjab.gov.pk",

    applicableProvince: "All Major Cities (Lahore, Rawalpindi, Karachi, Multan, Faisalabad, Peshawar, Quetta)",
    applicableProvinceUr: "تمام بڑے شہر",

    lastVerifiedDate: "July 2026",
    lastVerifiedDateUr: "جولائی 2026",
    lastUpdated: "July 2026",
    version: "v3.0",

    whatIsThis: "WASA Connection is the official municipal drinking water pipeline and main sewer connection authorization.",
    whatIsThisUr: "واسا کنکشن پینے کے پانی اور فاضل پانی کے اخراج کا سرکاری قانونی منظور شدہ سسٹم ہے۔",

    whyNeeded: "Prevents illegal water road cuts and ensures clean metered water supply.",
    whyNeededUr: "صاف پانی کی فراہمی اور سڑک کی قانونی کٹنگ کے لیے لازمی ہے۔",

    howToApply: "1. Apply at WASA Director Revenue Office or One-Window Citizen Center.\n2. Submit property registry, CNIC, and Property Tax PIN.\n3. WASA Sub-Engineer inspects site and calculates Road Cutting Fee.\n4. Pay challan at Bank of Punjab / NBP.\n5. WASA team connects ferrule to main pipeline.",
    howToApplyUr: "1. واسا کے ون ونڈو کاؤنٹر پر درخواست دیں۔\n2. رجسٹری اور پراپرٹی ٹیکس چالان لف کریں۔\n3. واسا انجینئر کی سروے کے بعد چالان جمع کروائیں۔\n4. ٹیم فیرول کنکشن کرتی ہے۔",

    afterSubmission: "WASA Inspector certifies ferrule tap insertion and issues new Consumer Account Number.",
    afterSubmissionUr: "نیا کنزیومر کھاتہ نمبر جاری کیا جاتا ہے۔",

    ifRejected: "If main sewer line is absent in street, municipal approval required for soakage pit.",
    ifRejectedUr: "مین لائن نہ ہونے کی صورت میں متبادل خاکہ منظور کروائیں۔",

    whereToComplain: "WASA Managing Director / Complaint Helpline 1334.",
    whereToComplainUr: "واسا ہیلپ لائن 1334۔",

    steps: [
      {
        title: "WASA Application Submission",
        titleUr: "درخواست جمع کروائی",
        desc: "Submit application with property deed and Property Tax receipt."
      },
      {
        title: "Road Cutting Assessment",
        titleUr: "روڈ کٹنگ اسیسمنٹ",
        desc: "Engineer measures street distance for road restoration fee."
      },
      {
        title: "Ferrule Pipe Connection",
        titleUr: "پائپ فیرول کنکشن",
        desc: "Pay challan and get water line connected."
      }
    ],

    requiredDocuments: [
      { name: "Owner CNIC Copy & Property Registry / Fard", nameUr: "مالک کا شناختی کارڈ اور رجسٹری" },
      { name: "Excise Property Tax Paid Receipt (PT-10)", nameUr: "پراپرٹی ٹیکس چالان پی ٹی-10" },
      { name: "Site Map / Layout Plan", nameUr: "عمارت کا نقشہ" }
    ],

    legalPoints: [
      {
        title: "WASA Act & Municipal Regulations",
        titleUr: "واسا قانون و بلدیاتی ضوابط",
        detail: "Unauthorized road cutting without WASA NOC attracts heavy penalty under Municipal Public Property Damage Laws."
      }
    ],

    commonMistakes: [
      {
        mistake: "Cutting carpeted roads illegally at night without WASA NOC and paying road cutting fee",
        mistakeUr: "بغیر اجازت روڈ کاٹ کر پائپ ڈالنا",
        solution: "Obtain formal WASA NOC to prevent municipal fine and road damage FIR."
      }
    ],

    practicalTips: [
      { tip: "Use e-Khidmat Markaz to submit WASA water connection applications in major Punjab cities." }
    ],

    sections: [
      {
        title: "Commercial vs Residential Tariff",
        titleUr: "تجارتی بمقابلہ رہائشی ٹیرف",
        content: "Commercial premises (shops, factories, car washes) pay commercial water tariff based on discharge volume.",
        legalReference: "WASA Revenue Rules"
      }
    ],

    faqs: [
      {
        question: "How to change name on WASA bill?",
        answer: "Submit new property registry copy and CNIC at WASA Revenue Office to update bill title."
      }
    ],

    relatedIds: ["services-electricity", "services-gas", "services-property-reg"],
    relatedLaws: [{ name: "Development of Cities Act 1976", sectionRef: "Sec 14" }],
    officialSources: [{ title: "WASA Official Portal", url: "https://wasa.punjab.gov.pk" }],
    helplines: [{ name: "WASA Helpline", nameUr: "واسا ہیلپ لائن", number: "1334" }],
    keywords: ["wasa", "water connection", "sewerage connection", "wasa bill", "واسا", "پانی کنکشن"]
  },

  {
    id: "services-affidavit",
    category: "Legal & Stamps",
    categoryUr: "قانونی و سٹامپ پیپر",
    parentSection: "services",
    title: "Court Affidavit & Oath Commissioner Formats",
    titleUr: "عدالتی بیانِ حلفی (ایفی ڈیوٹ) اور اوتھ کمشنر کی تصدیق",
    shortDesc: "Official practical guide for drafting legal affidavits (Bayan-e-Halfi), Oath Commissioner attestation, e-Stamp paper, and court admissibility.",
    iconName: "FileCheck",

    purpose: "To provide citizens with standard legal templates and procedures for executing sworn Affidavits (Bayan-e-Halfi) attested by Oath Commissioners.",
    purposeUr: "شہریوں کو قانونی طور پر معتبر بیانِ حلفی کا خاکہ، اوتھ کمشنر کی تصدیق اور ای-سٹامپ پیپر کا طریقہ سکھانا۔",

    targetAudience: "Court litigants, passport applicants, NADRA applicants, student scholarship candidates.",
    targetAudienceUr: "عدالتی سائلین، نادرا و پاسپورٹ درخواست دہندگان، اور طلباء۔",
    whoCanApply: "Any adult citizen capable of taking a solemn oath.",
    whoCanApplyUr: "حلف اٹھانے کا اہل کوئی بھی بالغ شہری۔",

    eligibility: "Applicant holding valid CNIC and personal knowledge of sworn facts.",
    eligibilityUr: "اصل شناختی کارڈ معہ سچے واقعات کا ذاتی علم۔",

    timeline: "Same-day instant attestation (15 Minutes).",
    timelineUr: "اسی وقت 15 منٹ میں تصدیق۔",

    fees: "e-Stamp Paper: Rs. 100 - Rs. 500 + Oath Commissioner Attestation Fee: Rs. 100 - Rs. 200.",
    feesUr: "ای-سٹامپ پیپر 100 سے 500 روپے + اوتھ کمشنر فیس 100 روپے؛",

    validity: "Valid for the specified legal transaction or proceeding.",
    validityUr: "مخصوص مقصد کے لیے کارآمد۔",

    renewalProcess: "Not applicable.",
    renewalProcessUr: "قابلِ اطلاق نہیں۔",

    officialDepartment: "High Courts, District & Sessions Courts & Oath Commissioners",
    officialDepartmentUr: "ضلعی و سیشن عدالتیں اور اوتھ کمشنر",
    officialWebsite: "https://estamps.punjab.gov.pk",

    applicableProvince: "All Provinces & ICT Courts",
    applicableProvinceUr: "تمام عدالتیں و اوتھ کمشنرز",

    lastVerifiedDate: "July 2026",
    lastVerifiedDateUr: "جولائی 2026",
    lastUpdated: "July 2026",
    version: "v3.1",

    whatIsThis: "Affidavit (Bayan-e-Halfi) is a written statement of facts sworn solemnly under oath before an authorized officer.",
    whatIsThisUr: "بیانِ حلفی حلفیہ طور پر تحریر شدہ وہ قانونی تحریر ہے جس کی اوتھ کمشنر تصدیق کرتا ہے۔",

    whyNeeded: "Required for court evidence, NADRA name correction, lost passport duplicate application, and employment undertakings.",
    whyNeededUr: "عدالتی ثبوت، نادرا ریکارڈ کی درستی اور پاسپورٹ گمشدگی کے لیے لازمی ہے۔",

    howToApply: "1. Generate e-Stamp Paper (Rs. 100 / Rs. 500) on estamps.punjab.gov.pk.\n2. Print specified affidavit draft text (e.g. Lost Document / Domicile / Undertaking).\n3. Deponent appears in person before licensed Oath Commissioner with CNIC.\n4. Oath Commissioner verifies identity, administers oath, seals, and signs affidavit register.",
    howToApplyUr: "1. ای-سٹامپ پورٹل سے بیانِ حلفی چالان نکال کر پرنٹ لیں۔\n2. بیان حلفی کا تحریری متن پرنٹ کریں۔\n3. اوتھ کمشنر کے سامنے خود پیش ہو کر دستخط و انگوٹھا لگائیں۔\n4. اوتھ کمشنر مہر اور دستخط کر کے رجسٹر میں اندراج کرتا ہے۔",

    afterSubmission: "Attested Affidavit recorded in Oath Commissioner official Court Register with serial index number.",
    afterSubmissionUr: "اوتھ کمشنر کے سرکاری رجسٹر میں سیریل نمبر درج ہوتا ہے۔",

    ifRejected: "False statements in affidavit constitute perjury punishable under PPC Section 193 with up to 7 years imprisonment.",
    ifRejectedUr: "جھوٹا بیانِ حلفی دینا تعزیراتِ پاکستان کے تحت سنگین جرم ہے۔",

    whereToComplain: "Bar Association / Sessions Judge / High Court Registrar.",
    whereToComplainUr: "ڈسٹرکٹ بار ایسوسی ایشن یا سیشن جج۔",

    steps: [
      {
        title: "e-Stamp Purchase",
        titleUr: "ای-سٹامپ کا حصول",
        desc: "Purchase Rs. 100/500 non-judicial e-Stamp paper."
      },
      {
        title: "Text Drafting",
        titleUr: "متن کی تحریر",
        desc: "Print precise sworn facts on e-Stamp paper."
      },
      {
        title: "Oath Commissioner Seal",
        titleUr: "اوتھ کمشنر مہر و تصدیق",
        desc: "Deponent signs before Oath Commissioner for official court stamp & serial entry."
      }
    ],

    requiredDocuments: [
      { name: "Original CNIC of Deponent", nameUr: "بیان دہندہ کا اصل شناختی کارڈ" },
      { name: "e-Stamp Paper (Rs. 100 or Rs. 500)", nameUr: "ای-سٹامپ پیپر" }
    ],

    legalPoints: [
      {
        title: "Section 193 Pakistan Penal Code (PPC)",
        titleUr: "تعزیراتِ پاکستان دفعہ 193",
        detail: "Giving false evidence on affidavit in a judicial proceeding carries up to 7 years imprisonment and fine."
      }
    ],

    commonMistakes: [
      {
        mistake: "Getting an affidavit signed by an unauthorized fake stamp vendor without an official Oath Commissioner licensed red stamp and court register entry",
        mistakeUr: "جعلی مہر والے فرد سے تصدیق کروانا",
        solution: "Ensure Oath Commissioner writes their official High Court license number and court register entry number."
      }
    ],

    practicalTips: [
      { tip: "Always keep a photocopy of the attested affidavit for your personal legal record." }
    ],

    sections: [
      {
        title: "Key Standard Affidavit Types",
        titleUr: "بیانِ حلفی کی اہم اقسام",
        content: "1. Affidavit for Lost CNIC / Passport\n2. Affidavit for Domicile Residence\n3. Affidavit for No-Objection Certificate (NOC)\n4. Affidavit for Educational Gap",
        legalReference: "Oaths Act 1873"
      }
    ],

    faqs: [
      {
        question: "Is a Notary Public stamp same as Oath Commissioner?",
        answer: "Oath Commissioner is authorized for judicial court filings; Notary Public is authorized for international documents and commercial deeds."
      }
    ],

    relatedIds: ["services-stamp-paper", "services-domicile", "services-passport"],
    relatedLaws: [{ name: "Oaths Act 1873", sectionRef: "Sec 4, 13" }, { name: "Pakistan Penal Code 1860", sectionRef: "Sec 193" }],
    officialSources: [{ title: "Punjab e-Stamping Portal", url: "https://estamps.punjab.gov.pk" }],
    helplines: [{ name: "High Court Bar Helpline", nameUr: "ہائی کورٹ بار ہیلپ لائن", number: "042-99211325" }],
    keywords: ["affidavit", "bayan e halfi", "oath commissioner", "stamp paper", "e-stamp", "بیان حلفی", "اوتھ کمشنر"]
  },

  {
    id: "services-stamp-paper",
    category: "Legal & Stamps",
    categoryUr: "قانونی و سٹامپ پیپر",
    parentSection: "services",
    title: "e-Stamp Paper Generation & Verification",
    titleUr: "ای-سٹامپ پیپر کا آن لائن چالان اور سیکیورٹی کی تصدیق",
    shortDesc: "Official step-by-step guide for purchasing e-Stamp papers online, Judicial & Non-Judicial stamps, 32-A Challan, and QR code fraud verification.",
    iconName: "FileCheck",

    purpose: "To guide citizens on generating and verifying official Judicial and Non-Judicial e-Stamp papers online via the e-Stamping System.",
    purposeUr: "ای-سٹامپ پورٹل سے جوڈیشل اور نان-جوڈیشل سٹامپ پیپر کا آن لائن چالان اور جعلی پیپر کی تصدیق کا طریقہ۔",

    targetAudience: "Property buyers, agreement drafters, rent contract parties, court litigants.",
    targetAudienceUr: "جائیداد کے خریدار، معاہدر کنندگان اور کورٹ سائلین۔",
    whoCanApply: "Any citizen purchasing stamp paper for legal agreements or court fees.",
    whoCanApplyUr: "کوئی بھی شہری جو معاہدہ یا عدالتی فیس کا سٹامپ خریدنا چاہے۔",

    eligibility: "Valid CNIC numbers of First Party and Second Party.",
    eligibilityUr: "فریقِ اول اور فریقِ دوم کے شناختی کارڈ۔",

    timeline: "Instant online PSID challan generation & Bank of Punjab printout (10 Minutes).",
    timelineUr: "آن لائن پورٹل سے فوری 10 منٹ میں برنٹ۔",

    fees: "Calculated based on Stamp Act rates (e.g. Rent Agreement: Rs. 300 - Rs. 1,000 | Property Sale: 2% of DC rate).",
    feesUr: "معاہدے کی نوعیت کے مطابق آن لائن کیلکولیٹ ہوتی ہے؛",

    validity: "Valid for execution within prescribed statutory period.",
    validityUr: "قانونی مدت کے اندر کارآمد۔",

    renewalProcess: "Unused e-Stamp paper can be refunded at District Collector / Treasury Office within 6 months.",
    renewalProcessUr: "غیر استعمال شدہ سٹامپ 6 ماہ کے اندر ٹریژری آفس سے ریفنڈ ہو سکتا ہے۔",

    officialDepartment: "Board of Revenue & Punjab Information Technology Board (PITB)",
    officialDepartmentUr: "بورڈ آف ریونیو و پی آئی ٹی بی",
    officialWebsite: "https://estamps.punjab.gov.pk",

    applicableProvince: "Punjab (e-Stamping) / Sindh / KPK / Balochistan / ICT",
    applicableProvinceUr: "تمام صوبے و وفاق",

    lastVerifiedDate: "July 2026",
    lastVerifiedDateUr: "جولائی 2026",
    lastUpdated: "July 2026",
    version: "v3.2",

    whatIsThis: "e-Stamp Paper is a web-based electronic stamp paper system replacing old paper stamp papers with high-security QR coded paper.",
    whatIsThisUr: "ای-سٹامپ پیپر ویب بیسڈ الیکٹرانک سیکیورٹی سٹامپ پیپر ہے جس پر کیو آر کوڈ ہوتا ہے۔",

    whyNeeded: "Prevents back-dated stamp paper forgery, land fraud, and fake manual stamp papers.",
    whyNeededUr: "جعلی اور بیک ڈیٹڈ (پرانی تاریخوں کے) سٹامپ پیپر کے فراڈ کو ختم کرتا ہے۔",

    howToApply: "1. Visit estamps.punjab.gov.pk (or Sindh e-Stamp portal).\n2. Select Stamp category (Judicial or Non-Judicial) and Agreement type.\n3. Enter First Party, Second Party CNIC numbers, and land/transaction value.\n4. System auto-calculates stamp duty and generates 16-digit PSID.\n5. Pay at Bank of Punjab / NBP branch or via mobile banking and collect e-Stamp printout.",
    howToApplyUr: "1. ای-سٹامپ ویب سائٹ پر جائیں۔\n2. فریقین کے شناختی کارڈ اور معاہدہ کی قسم درج کریں۔\n3. پی ایس آئی ڈی (PSID) حاصل کر کے بینک میں فیس جمع کروائیں۔\n4. واٹر مارک ای-سٹامپ کا پرنٹ حاصل کریں۔",

    afterSubmission: "e-Stamp paper is registered in Board of Revenue central server and verified via QR scan.",
    afterSubmissionUr: "بورڈ آف ریونیو کے سرور میں 16 ہندسوں کا کیو آر کوڈ درج ہو جاتا ہے۔",

    ifRejected: "Verify PSID on e-Stamp mobile app to confirm authenticity before signing any land agreement.",
    ifRejectedUr: "دستخط کرنے سے پہلے کیو آر کوڈ سکین کر کے سٹامپ کی اصلیت چیک کریں۔",

    whereToComplain: "e-Stamping Helpline 0800-08786 / Treasury Officer.",
    whereToComplainUr: "ای-سٹامپ ہیلپ لائن 0800-08786۔",

    steps: [
      {
        title: "PSID Challan Generation",
        titleUr: "چالان بنانا",
        desc: "Fill online form on estamps portal and get 16-digit PSID."
      },
      {
        title: "Bank Fee Payment",
        titleUr: "بینک میں فیس جمع کروانا",
        desc: "Pay PSID at Bank of Punjab / NBP counter or 1Bill."
      },
      {
        title: "e-Stamp Paper Collection",
        titleUr: "ای-سٹامپ پیپر کا حصول",
        desc: "Collect green security e-Stamp paper with official barcode."
      }
    ],

    requiredDocuments: [
      { name: "First Party and Second Party CNIC Numbers", nameUr: "فریقِ اول اور فریقِ دوم کے شناختی کارڈ" },
      { name: "Property DC Valuation / Agreement Amount Details", nameUr: "پراپرٹی رقم یا کرایہ کی تفصیل" }
    ],

    legalPoints: [
      {
        title: "Stamp Act 1899 & e-Stamping Rules",
        titleUr: "سٹامپ ایکٹ 1899",
        detail: "Unstamped or under-stamped legal agreements are inadmissible as evidence in court under Stamp Act Section 35 until deficit stamp duty plus penalty is paid."
      }
    ],

    commonMistakes: [
      {
        mistake: "Buying manual paper stamp papers from illegal vendors on back-dated years",
        mistakeUr: "پرانی تاریخوں والا دستی سٹامپ پیپر خریدنا",
        solution: "Manual stamp papers for high value agreements are legally abolished; courts recognize e-Stamp papers with online verification."
      }
    ],

    practicalTips: [
      { tip: "Scan the e-Stamp QR code using your smartphone camera to verify the genuine stamp paper value and party names." }
    ],

    sections: [
      {
        title: "Judicial vs Non-Judicial Stamps",
        titleUr: "جوڈیشل بمقابلہ نان-جوڈیشل سٹامپ",
        content: "1. Judicial Stamps: Used for paying Court Fees in civil suits and appeals.\n2. Non-Judicial Stamps: Used for contracts, rent agreements, sale deeds, and powers of attorney.",
        legalReference: "Stamp Act 1899"
      }
    ],

    faqs: [
      {
        question: "How to verify if an e-Stamp paper is real or fake?",
        answer: "Visit estamps.punjab.gov.pk -> Verification tab -> Enter 16-digit e-Stamp number to view official party details."
      }
    ],

    relatedIds: ["services-affidavit", "services-property-reg", "services-mutation"],
    relatedLaws: [{ name: "Stamp Act 1899", sectionRef: "Sec 27, 35" }],
    officialSources: [{ title: "Punjab e-Stamping Portal", url: "https://estamps.punjab.gov.pk" }],
    helplines: [{ name: "e-Stamping Helpline", nameUr: "ای-سٹامپ ہیلپ لائن", number: "0800-08786" }],
    keywords: ["e-stamp", "stamp paper", "estamp punjab", "psid challan", "32-a challan", "ای سٹامپ", "سٹامپ پیپر"]
  },

  {
    id: "services-khidmat-markaz",
    category: "Certificates & Police Clearance",
    categoryUr: "سرٹیفکیٹس و پولیس کلیئرنس",
    parentSection: "services",
    title: "Citizen Facilitation Centers (e-Khidmat Markaz / Police Khidmat Markaz)",
    titleUr: "ای-خدمت مرکز اور پولیس خدمت مرکز (ون-وینڈو شہری خدمات)",
    shortDesc: "Complete official directory and operational guide for accessing 30+ government citizen services under one roof at e-Khidmat & Police Khidmat Markaz.",
    iconName: "Building",

    purpose: "To provide citizens with a single unified guide on accessing multi-departmental services at One-Window Citizen Facilitation Centers (e-Khidmat Markaz & Police Khidmat Markaz).",
    purposeUr: "شہریوں کو ایک ہی چھت تلے 30 سے زائد سرکاری خدمات فراہم کرنے والے ای-خدمت اور پولیس خدمت مراکز کی مکمل معلومات۔",

    targetAudience: "All Pakistani citizens needing fast-track one-window government documentation.",
    targetAudienceUr: "تمام شہری جنہیں سرکاری اسناد و خدمات درکار ہوں۔",
    whoCanApply: "Any citizen holding valid CNIC.",
    whoCanApplyUr: "شناختی کارڈ کا حامل کوئی بھی شہری۔",

    eligibility: "Open to all public citizens.",
    eligibilityUr: "تمام شہریوں کے لیے یکساں۔",

    timeline: "Same-Day / Fast-Track Counter Processing.",
    timelineUr: "ایک ہی چھت تلے فوری پروسیسنگ۔",

    fees: "Standard official government fees without token agent markups.",
    feesUr: "صرف سرکاری مقررہ فیس؛",

    validity: "Varies by service category.",
    validityUr: "خدمت کے مطابق۔",

    renewalProcess: "Varies by service.",
    renewalProcessUr: "سروس کے مطابق۔",

    officialDepartment: "Punjab Information Technology Board (PITB) & Provincial Police Departments",
    officialDepartmentUr: "پی آئی ٹی بی و پولیس ڈیپارٹمنٹ",
    officialWebsite: "https://khidmat.punjab.gov.pk",

    applicableProvince: "Punjab / Sindh / KPK / ICT Citizen Facilitation Centers",
    applicableProvinceUr: "تمام صوبائی سہولت مراکز",

    lastVerifiedDate: "July 2026",
    lastVerifiedDateUr: "جولائی 2026",
    lastUpdated: "July 2026",
    version: "v3.2",

    whatIsThis: "Citizen Facilitation Center (e-Khidmat Markaz / Police Khidmat Markaz) is a state-of-the-art automated one-window complex delivering 30+ government services.",
    whatIsThisUr: "خدمت مرکز جدید ترین ون-ونڈو کمپلیکس ہے جہاں تمام سرکاری محکموں کی کاؤنٹر سروسز ایک جگہ دستیاب ہیں۔",

    whyNeeded: "Eliminates political agent mafias, bribe demands, long delays, and travelling to multiple disparate government offices.",
    whyNeededUr: "ایجنٹ مافیا، رشوت اور متعدد دفاتر کے چکروں سے نجات دلاتا ہے۔",

    howToApply: "1. Book appointment online on e-Khidmat Markaz App or walk in to nearest center.\n2. Get automated queue token at reception counter.\n3. Present required documents at specified service counter.\n4. Pay official fee at integrated Bank counter and track status via SMS.",
    howToApplyUr: "1. ای-خدمت ایپ سے آن لائن وقت بوک کریں یا سینٹر تشریف لائیں۔\n2. رسیپشن سے کیو ٹوکن لیں۔\n3. کاؤنٹر پر بائیو میٹرک اور فیس ادا کریں۔",

    afterSubmission: "SMS tracking link sent to mobile phone for real-time application monitoring.",
    afterSubmissionUr: "موبائل پر لائیو ایس ایم ایس ٹریکنگ لنک موصول ہوتا ہے۔",

    ifRejected: "Helpdesk counters assist applicants in rectifying missing documents immediately.",
    ifRejectedUr: "ہیلپ ڈیسک پر موجود عملہ خامیوں کو درست کرواتا ہے۔",

    whereToComplain: "e-Khidmat Center Incharge / PITB Helpline 0800-02345.",
    whereToComplainUr: "مرکز انچارج یا ہیلپ لائن 0800-02345۔",

    steps: [
      {
        title: "Token & Queue Management",
        titleUr: "ٹوکن و اینٹری",
        desc: "Scan CNIC at entrance kiosk to get automated queue token."
      },
      {
        title: "One-Window Counter Processing",
        titleUr: "ون ونڈو کاؤنٹر پروسیسنگ",
        desc: "Submit documents, biometrics, and photo at ergonomic counter."
      },
      {
        title: "Bank Fee & Document Receipt",
        titleUr: "بینک فیس و رسید",
        desc: "Pay fee at integrated bank counter and receive tracking receipt."
      }
    ],

    requiredDocuments: [
      { name: "Original CNIC & Photocopies", nameUr: "اصل شناختی کارڈ اور کاپیاں" },
      { name: "Service-Specific Required Documents (e.g. Birth Certificate / Driving License / Domicile files)", nameUr: "متعلقہ سروس کی درکار اسناد" }
    ],

    legalPoints: [
      {
        title: "Right to Services Act",
        titleUr: "رائٹ ٹو سروسز ایکٹ",
        detail: "Mandates time-bound delivery of public services to citizens with statutory compensation for un-explained officer delays."
      }
    ],

    commonMistakes: [
      {
        mistake: "Paying cash to unauthorized private agents outside the Khidmat Markaz premises",
        mistakeUr: "سینٹر کے باہر ایجنٹوں کو پیسے دینا",
        solution: "Pay fees strictly inside the center at the official bank counter against printed computerized receipt."
      }
    ],

    practicalTips: [
      { tip: "Book an advance appointment on the e-Khidmat Mobile App to skip reception queues completely." }
    ],

    sections: [
      {
        title: "Services Offered at e-Khidmat Markaz",
        titleUr: "ای-خدمت مرکز پر دستیاب اہم خدمات",
        content: "1. Domicile Certificate\n2. Birth/Death/Marriage Certificates\n3. Character Clearance Certificate\n4. Driving License Learner & Renewal\n5. Vehicle Registration & Token Tax\n6. e-Stamp Paper\n7. Route Permits\n8. Arms License Smart Card",
        legalReference: "Right to Services Act"
      }
    ],

    faqs: [
      {
        question: "What are the operating hours of Khidmat Markaz?",
        answer: "Most centers operate from 9:00 AM to 5:00 PM (Monday to Saturday), with major 24/7 Police Khidmat Centers in mega cities."
      }
    ],

    relatedIds: ["services-domicile", "services-character-cert", "services-licence", "services-stamp-paper"],
    relatedLaws: [{ name: "Punjab Right to Public Services Act 2019", sectionRef: "Sec 4" }],
    officialSources: [{ title: "e-Khidmat Punjab Portal", url: "https://khidmat.punjab.gov.pk" }],
    helplines: [{ name: "e-Khidmat Helpline", nameUr: "ای-خدمت ہیلپ لائن", number: "0800-02345" }],
    keywords: ["e-khidmat markaz", "police khidmat markaz", "one window center", "khidmat center", "خدمت مرکز", "ای خدمت"]
  }
];
