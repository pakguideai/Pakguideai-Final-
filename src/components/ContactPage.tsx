import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Shield, AlertTriangle, Scale, UserCheck } from "lucide-react";
import { Language, translations } from "../data/translations";

interface ContactPageProps {
  lang: Language;
}

export default function ContactPage({ lang }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    city: "Lahore",
    category: "general",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const t = translations[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSubmitted(true);
  };

  const emergencyContactsDict = {
    en: [
      { name: "Police Emergency Helpline", number: "15", icon: Shield, desc: "Immediate police response in all major cities." },
      { name: "Motorway & Highway Police", number: "130", icon: AlertTriangle, desc: "Roadside rescue and vehicle breakdown safety." },
      { name: "Human Rights Ministry", number: "1399", icon: Scale, desc: "Reporting child labor, human rights or custodial abuse." },
      { name: "Legal Aid Society (LAS)", number: "021-35630012", icon: UserCheck, desc: "Free consultations for marginalized citizens." },
    ],
    ur: [
      { name: "پولیس ایمرجنسی ہیلپ لائن", number: "15", icon: Shield, desc: "تمام بڑے شہروں میں فوری پولیس کی کارروائی۔" },
      { name: "موٹر وے اور ہائی وے پولیس", number: "130", icon: AlertTriangle, desc: "سڑک کے کنارے بچاؤ اور گاڑیوں کی خرابی کی صورت میں مدد۔" },
      { name: "وزارت انسانی حقوق", number: "1399", icon: Scale, desc: "بچوں کی مزدوری، انسانی حقوق یا حراستی زیادتی کی رپورٹ۔" },
      { name: "لیگل ایڈ سوسائٹی (LAS)", number: "021-35630012", icon: UserCheck, desc: "محروم شہریوں کے لیے مفت قانونی مشورہ۔" },
    ]
  };

  const emergencyContacts = emergencyContactsDict[lang];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6" id="contact-page">
      
      {/* Header */}
      <div className="text-center space-y-3 mb-12">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 mx-auto">
          <Phone className="h-6 w-6" />
        </div>
        <h1 className="text-2xl sm:text-3.5xl font-bold tracking-tight text-slate-900 dark:text-white">
          {lang === "en" ? "Contact & Legal Resources" : "رابطہ اور قانونی ذرائع"}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
          {t.feedbackSub}
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Feedback Inquiry Form (Col Span 2) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs" id="contact-form-card">
          {isSubmitted ? (
            <div className="text-center py-10 space-y-4" id="contact-success-state">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 mx-auto">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {lang === "en" ? "Inquiry Submitted Successfully!" : "رائے کامیابی کے ساتھ جمع ہو گئی!"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                {lang === "en" 
                  ? "Shukriya. Your feedback has been logged into our public awareness system. Since we are an educational portal, we do not provide personal lawyer references, but we will use your query to expand our guides!"
                  : "شکریہ۔ آپ کی رائے ہمارے عوامی آگاہی کے نظام میں درج کر لی گئی ہے۔ چونکہ یہ ایک تعلیمی پورٹل ہے، ہم ذاتی وکیل کا حوالہ نہیں دیتے، لیکن ہم آپ کے سوال کو اپنے گائیڈز کو مزید وسعت دینے کے لیے استعمال کریں گے!"}
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ name: "", email: "", city: "Lahore", category: "general", message: "" });
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400 transition-colors"
              >
                {lang === "en" ? "Submit another feedback" : "ایک اور رائے جمع کروائیں"}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" id="contact-form">
              <h3 className="text-base font-bold text-slate-900 dark:text-white border-l-3 border-emerald-600 dark:border-emerald-500 pl-2.5">
                {t.feedbackTitle}
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-400">{t.fullName}</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={lang === "en" ? "Enter your name" : "اپنا نام درج کریں"}
                    className="w-full px-3.5 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-850 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-400">{t.emailAddress}</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@domain.com"
                    className="w-full px-3.5 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-850 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* City Selection */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-400">{t.cityProvince}</label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-850 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500"
                  >
                    <option value="Lahore">{lang === "en" ? "Lahore (Punjab)" : "لاہور (پنجاب)"}</option>
                    <option value="Karachi">{lang === "en" ? "Karachi (Sindh)" : "کراچی (سندھ)"}</option>
                    <option value="Peshawar">{lang === "en" ? "Peshawar (KPK)" : "پشاور (خیبر پختونخوا)"}</option>
                    <option value="Quetta">{lang === "en" ? "Quetta (Balochistan)" : "کوئٹہ (بلوچستان)"}</option>
                    <option value="Islamabad">{lang === "en" ? "Islamabad (ICT)" : "اسلام آباد (وفاقی دارالحکومت)"}</option>
                  </select>
                </div>

                {/* Query Category */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-400">{t.topicOfInterest}</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-850 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500"
                  >
                    <option value="general">{lang === "en" ? "General Procedural Query" : "عام طریقہ کار کا سوال"}</option>
                    <option value="police">{lang === "en" ? "Police Station / FIR Issues" : "تھانہ / ایف آئی آر کے مسائل"}</option>
                    <option value="nadra">{lang === "en" ? "NADRA or Passport Service" : "نادرا یا پاسپورٹ سروس"}</option>
                    <option value="feedback">{lang === "en" ? "Portal Suggestion" : "پورٹل کی تجویز"}</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 dark:text-slate-400">{t.yourMessage}</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={lang === "en" ? "Explain your procedural question or portal suggestion in detail..." : "اپنا سوال یا تجویز یہاں تفصیل سے درج کریں..."}
                  className="w-full px-3.5 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-850 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm shadow-md"
                id="btn-submit-contact"
              >
                <Send className="h-4 w-4" />
                {t.submitFeedback}
              </button>
            </form>
          )}
        </div>

        {/* Emergency Helplines Sidebar (Col Span 1) */}
        <div className="space-y-6" id="contact-helplines-sidebar">
          <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-150 dark:border-slate-850 p-5 rounded-2xl space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {lang === "en" ? "Emergency Helplines" : "ہنگامی ہیلپ لائنز"}
            </h3>
            
            <div className="space-y-4">
              {emergencyContacts.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex gap-3.5 items-start p-2.5 rounded-xl hover:bg-white dark:hover:bg-slate-900 transition-colors">
                    <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 shrink-0">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {item.name}
                      </h4>
                      <p className="text-[10px] text-slate-550 dark:text-slate-400 leading-relaxed mt-0.5">
                        {item.desc}
                      </p>
                      <a
                        href={`tel:${item.number}`}
                        className="inline-block text-xs font-black text-emerald-600 dark:text-emerald-400 mt-1 hover:underline"
                      >
                        {t.callText} {item.number}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
