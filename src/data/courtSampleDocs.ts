export interface SampleCourtDoc {
  id: string;
  titleEn: string;
  titleUr: string;
  titleRoman: string;
  category: "Police & FIR" | "Bail & Petitions" | "Courts & Trials" | "Family & Civil";
  relatedStageId?: string;
  relatedCourtId?: string;
  descriptionEn: string;
  descriptionUr: string;
  templateTextEn: string;
  templateTextUr: string;
  applicableLaw: string;
}

export const sampleCourtDocs: SampleCourtDoc[] = [
  {
    id: "sample-fir-application",
    titleEn: "Sample FIR Registration Application",
    titleUr: "درخواستِ اندراجِ مقدمہ (ایف آئی آر کا نمونہ)",
    titleRoman: "Darkhwast Indraj-e-Muqaddama (FIR Sample)",
    category: "Police & FIR",
    relatedStageId: "stage-1-complaint",
    descriptionEn: "Standard legal draft for filing a complaint at Front Desk or SHO for cognizable offenses under Section 154 CrPC.",
    descriptionUr: "دفعہ 154 ضابطہ فوجداری کے تحت تھانے میں ایف آئی آر کا باضابطہ تحریری نمونہ۔",
    applicableLaw: "Sec 154 CrPC / Police Rules 1934",
    templateTextEn: `TO THE STATION HOUSE OFFICER (SHO)
Police Station: [Insert Station Name], District: [Insert District]

SUBJECT: APPLICATION FOR REGISTRATION OF FIR UNDER SECTION 154 CrPC REGARDING [OFFENSE TYPE]

Respected Sir,

I, [Complainant Name], S/o [Father Name], CNIC No: [CNIC Number], Resident of [Address], Mobile: [Phone Number], state as under:

1. That on [Date] at approximately [Time], I was present at [Exact Location of Incident].
2. That the accused persons, namely:
   (i) [Accused Name 1 / Unknown]
   (ii) [Accused Name 2 / Unknown]
   came at the spot and committed [brief details of crime/robbery/assault/theft].
3. That the incident was witnessed by eyewitnesses:
   (i) [Witness 1 Name & Address]
   (ii) [Witness 2 Name & Address]
4. That the accused fled from the scene leaving behind [any evidence/vehicle/damage].

PRAYER:
It is humbly requested that an FIR may kindly be registered against the aforementioned accused under the relevant sections of the Pakistan Penal Code (PPC) and immediate legal action be initiated to recover the stolen property/arrest the accused.

Complainant Signature: __________________
Name: [Complainant Name]
Date: [DD/MM/YYYY]`,
    templateTextUr: `بخدمت جناب ایس ایچ او صاحب
تھانہ: [تھانہ کا نام]، ضلع: [ضلع کا نام]

عنوان: درخواست برائے اندراجِ مقدمہ (ایف آئی آر) زیرِ دفعہ 154 ضابطہ فوجداری

جنابِ عالی!
سائل [نام سائل] ولد [والد کا نام]، شناختی کارڈ نمبر: [نمبر]، ساکن [پتہ] مؤدبانہ گزارش کرتا ہے:

1۔ یہ کہ مورخہ [تاریخ] بوقت [وقت] سائل مقام [موقع کا پتہ] پر موجود تھا۔
2۔ یہ کہ نامزد ملزمان [ملزم کا نام] نے موقع پر آ کر سائل پر [جرم کی تفصیل/چوری/حملہ] ارتکاب کیا۔
3۔ یہ کہ وقوعہ کو گواہان [گواہ 1 کا نام] اور [گواہ 2 کا نام] نے اپنی آنکھوں سے دیکھا۔

استدعا:
حضور سے استدعا ہے کہ ملزمان کے خلاف متعلقہ دفعات مجموعہ تعزیراتِ پاکستان کے تحت فوری ایف آئی آر درج فرما کر قانونی کارروائی کی جائے۔

العارض:
دستخط سائل: __________________
نام: [سائل کا نام]
تاریخ: [تاریخ]`
  },
  {
    id: "sample-bail-application-498",
    titleEn: "Sample Pre-Arrest Bail Petition (Sec 498 CrPC)",
    titleUr: "درخواست برائے ضمانت قبل از گرفتاری (دفعہ 498)",
    titleRoman: "Darkhwast Zamanat Qabl-az-Giraftari (Sec 498 CrPC)",
    category: "Bail & Petitions",
    relatedStageId: "stage-7-bail",
    descriptionEn: "Legal petition form for seeking interim pre-arrest bail before Sessions Court or High Court to prevent unlawful arrest.",
    descriptionUr: "ناحق گرفتاری اور پولیس کی بدنیتی سے بچاؤ کے لیے سیشن یا ہائی کورٹ میں عبوری ضمانت کا نمونہ۔",
    applicableLaw: "Sec 498 CrPC & Art 10-A Constitution",
    templateTextEn: `IN THE COURT OF SESSIONS JUDGE, [DISTRICT NAME]

Bail Application No. _____ / 2026

[Petitioner Name] S/o [Father Name] R/o [Address] ..... PETITIONER

VERSUS

1. The State
2. [Complainant Name] R/o [Address] ..... RESPONDENTS

FIR No. [FIR Number] / 2026, Dated: [Date]
Offense U/S: [Sections e.g. 379/337 PPC], P.S: [Police Station Name]

PETITION UNDER SECTION 498 CrPC FOR GRANT OF PRE-ARREST BAIL

Respectfully Sheweth:
1. That the petitioner has been falsely nominated in the above-mentioned FIR with ulterior motives and malafide intention.
2. That the petitioner is innocent and has committed no offense whatsoever.
3. That the allegations against petitioner are vague, false, and baseless.
4. That the petitioner is ready to join police investigation whenever required and will not misuse the concession of bail.

PRAYER:
In view of the above, it is humbly prayed that interim pre-arrest bail may kindly be granted to the petitioner till the final disposal of this petition.

Petitioner / Counsel Signature: __________________
Date: [DD/MM/YYYY]`,
    templateTextUr: `بعدالت جناب سیشن جج صاحب، [ضلع کا نام]

درخواست ضمانت نمبر: _____ / 2026

[سائل کا نام] ولد [والد کا نام] ..... سائل / مستدعی

بمقابلہ

1۔ سرکار
2۔ [مدعی کا نام] ..... مسؤل علیہم

مقدمہ نمبر: [نمبر] / 2026، بجرم: [دفعات]، تھانہ: [تھانہ]

درخواست برائے ضمانت قبل از گرفتاری زیر دفعہ 498 ضابطہ فوجداری

جنابِ عالی!
1۔ یہ کہ سائل کو مذکورہ ایف آئی آر میں محض بدنیتی اور بلیک میلنگ کی غرض سے ملوث کیا گیا ہے۔
2۔ یہ کہ سائل بالکل بے گناہ ہے اور اس نے کوئی جرم سرانجام نہیں دیا۔
3۔ یہ کہ سائل شاملِ تفتیش ہونے اور مچلا ضمانت جمع کرانے کے لیے تیار ہے۔

استدعا:
استدعا ہے کہ سائل کو تا فیصلہ حتمی عبوری ضمانت قبل از گرفتاری منظور فرمائی جائے۔

دستخط سائل / کونسل: __________________`
  },
  {
    id: "sample-22a-justice-of-peace",
    titleEn: "Sample Sec 22-A Petition (Ex-Officio Justice of Peace)",
    titleUr: "درخواست زیر دفعہ 22-A (جسPage 22-A سیشن کورٹ)",
    titleRoman: "Darkhwast U/S 22-A CrPC (Justice of Peace)",
    category: "Bail & Petitions",
    relatedStageId: "stage-2-fir",
    descriptionEn: "Petition filed before Sessions Court (Justice of Peace) when police refuses to register FIR.",
    descriptionUr: "پولیس کی جانب سے ایف آئی آر درج نہ کرنے پر سیشن کورٹ (جسPage 22-A) میں دائر کی جانے والی درخواست۔",
    applicableLaw: "Sec 22-A & 22-B CrPC",
    templateTextEn: `BEFORE THE EX-OFFICIO JUSTICE OF PEACE / SESSIONS JUDGE, [DISTRICT]

Petition No. _____ / 2026

[Petitioner Name] ..... PETITIONER
VERSUS
1. SHO, Police Station [Name]
2. SP / DPO [District]
3. [Proposed Accused Name] ..... RESPONDENTS

PETITION UNDER SECTION 22-A & 22-B CrPC FOR DIRECTION TO REGISTER FIR

Respectfully Sheweth:
1. That the petitioner submitted a written application to SHO Respondent No. 1 on [Date] regarding cognizable offense committed by Respondent No. 3.
2. That Respondent No. 1 has refused to register FIR under Section 154 CrPC due to political/unlawful pressure.
3. That petitioner approached SP Respondent No. 2, but no legal action was taken.

PRAYER:
It is prayed that Respondent No. 1 be directed to record statement of petitioner under Section 154 CrPC and register FIR accordingly.

Petitioner Signature: __________________`,
    templateTextUr: `بعدالت جناب جسPage 22-A / سیشن جج صاحب، [ضلع کا نام]

پٹیشن نمبر: _____ / 2026

[سائل کا نام] ..... سائل
بمقابلہ
1۔ ایس ایچ او، تھانہ [تھانہ کا نام]
2۔ ایس پی / ڈی پی او [ضلع]
3۔ [نامزد ملزم] ..... مسؤل علیہم

درخواست زیر دفعہ 22-A و 22-B ضابطہ فوجداری برائے ہدایت اندراجِ مقدمہ

جنابِ عالی!
1۔ یہ کہ سائل نے مورخہ [تاریخ] کو ایس ایچ او مسؤل نمبر 1 کو قابلِ دست اندازی جرم کی تحریری درخواست دی۔
2۔ یہ کہ ایس ایچ او نے قانون کی خلاف ورزی کرتے ہوئے ایف آئی آر درج کرنے سے انکار کیا ہے۔

استدعا:
استدعا ہے کہ ایس ایچ او کو ہدایت فرمائی جائے کہ سائل کا بیان زیر دفعہ 154 درج کر کے ایف آئی آر کا اندراج کریں۔`
  },
  {
    id: "sample-vakalatnama",
    titleEn: "Standard Court Vakalatnama (Power of Attorney Form)",
    titleUr: "وکالت نامہ (عدالتی وکالت نامہ کا فارم)",
    titleRoman: "Vakalatnama (Power of Attorney Form)",
    category: "Courts & Trials",
    descriptionEn: "Official power of attorney form authorizing an advocate to represent a litigant before any court in Pakistan.",
    descriptionUr: "پاکستان کی کسی بھی عدالت میں وکیل مقرر کرنے کا باضابطہ قانونی وکالت نامہ۔",
    applicableLaw: "Legal Practitioners & Bar Councils Act 1973",
    templateTextEn: `VAKALATNAMA (POWER OF ATTORNEY)

IN THE COURT OF: [Court Name, District]
Case / Petition Title: [Plaintiff/State vs Defendant/Accused]

I/We, the undersigned [Client Name(s)], do hereby appoint and constitute:
[Advocate Name], Advocate High Court / Subordinate Courts, Enrolment No: [No]

To be my/our Advocate in the above-mentioned case. I authorize my advocate to file pleadings, lead evidence, conduct cross-examination, apply for bail, accept notices, and represent me before court.

Accepted By Advocate: __________________
Client Signature / Thumb Impression: __________________
Date: [DD/MM/YYYY]`,
    templateTextUr: `وکالت نامہ

بعدالت: [عدالت کا نام، ضلع]
عنوانِ مقدمہ: [سائل / مدعی بمقابلہ مسؤل علیہ / ملزم]

میں / ہم [سائل کا نام] بذریعہ تحریر ہذا [وکیل کا نام] ایڈووکیٹ کو اپنا باضابطہ وکیل مقرر کرتا ہوں/کرتے ہیں۔ وکیل موصوف کو مقدمہ کی پیروکاری، جواب دہی، شہادت و جرح، اور ضمانت دائر کرنے کے مکمل اختیارات حاصل ہوں گے۔

مقبول بحق وکیل: __________________
دستخط / نشانِ انگوٹھا موکل: __________________
تاریخ: [تاریخ]`
  },
  {
    id: "sample-family-khula-suit",
    titleEn: "Sample Family Suit Plaint for Khula (Dissolution of Marriage)",
    titleUr: "دعویٰ تنسیخِ نکاح بایں ہمہ خلع (فیملی کورٹ)",
    titleRoman: "Dawa Tanseekh-e-Nikah Khula (Family Court Plaint)",
    category: "Family & Civil",
    relatedCourtId: "family-court",
    descriptionEn: "Plaint format for filing dissolution of marriage on grounds of Khula before Family Court under Family Courts Act 1964.",
    descriptionUr: "فیملی کورٹس ایکٹ 1964 کے تحت تنسیخِ نکاح بربنائے خلع کے دعوے کا نمونہ۔",
    applicableLaw: "West Pakistan Family Courts Act 1964",
    templateTextEn: `IN THE COURT OF FAMILY JUDGE, [DISTRICT NAME]

Family Suit No. _____ / 2026

[Plaintiff Wife Name] D/o [Father Name] R/o [Address] ..... PLAINTIFF

VERSUS

[Defendant Husband Name] S/o [Father Name] R/o [Address] ..... DEFENDANT

SUIT FOR DISSOLUTION OF MARRIAGE ON THE GROUND OF KHULA, RECOVERY OF DOWER & MAINTENANCE

Respectfully Sheweth:
1. That marriage between plaintiff and defendant was solemnized on [Date] against Dower of [Amount].
2. That severe aversion has developed between parties and plaintiff cannot live with defendant within limits prescribed by Almighty Allah.
3. That plaintiff hereby relinquishes her un-received dower in lieu of Khula.

PRAYER:
Decree for dissolution of marriage on ground of Khula may kindly be passed in favor of plaintiff.

Plaintiff Signature: __________________`,
    templateTextUr: `بعدالت جناب فیملی جج صاحب، [ضلع کا نام]

فیملی دعویٰ نمبر: _____ / 2026

[مدعیہ / بیوی کا نام] دختر [والد کا نام] ..... مدعیہ
بمقابلہ
[مدعا علیہ / شوہر کا نام] ولد [والد کا نام] ..... مدعا علیہ

دعویٰ تنسیخِ نکاح بربنائے خلع و استردادِ حقِ مہر نفقہ

جنابِ عالی!
1۔ یہ کہ فریقین کے درمیان نکاح مورخہ [تاریخ] کو حق مہر [رقم] کے عوض طے پایا۔
2۔ یہ کہ فریقین کے درمیان شدید ترین ناچاقی پیدا ہو چکی ہے اور مدعیہ مدعا علیہ کے ساتھ حدودِ الٰہیہ کے اندر رہتے ہوئے ناطہ زوجیت قائم نہیں رکھ سکتی۔
3۔ یہ کہ مدعیہ اپنا غیر معجل حقِ مہر خلع کے عوض چھوڑنے کے لیے تیار ہے۔

استدعا:
ڈگری تنسیخِ نکاح بربنائے خلع بحق مدعیہ صادر فرمائی جائے۔`
  }
];
