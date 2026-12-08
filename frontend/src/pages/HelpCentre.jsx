import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./HelpCentre.css";

const content = {
  en: {
    eyebrow: "KISANSETU SUPPORT", title: "How can we help you?",
    subtitle: "Find quick answers about your account, bookings and procurement centre visits.",
    search: "Search help topics…", all: "All topics", account: "Account", booking: "Bookings", centre: "Procurement centres", pass: "Farmer Pass",
    faqs: [
      ["Account", "How do I create a farmer account?", "Open Register, enter your details and create your account. Use the same registered phone number when you log in."],
      ["Account", "I cannot log in. What should I check?", "Check that your phone number and password are correct, and that you are using your farmer login. If the issue continues, try again after a short while."],
      ["Bookings", "How do I book a procurement slot?", "Log in, open Book a Slot, choose an available crop slot, enter the quantity and submit. A booking is created only after the server confirms it."],
      ["Bookings", "Where can I see or cancel a booking?", "Open My Bookings to review your booking status. Pending or confirmed bookings may be cancelled when the cancellation action is available."],
      ["Bookings", "What do the booking statuses mean?", "Pending means the request is awaiting action. Confirmed means the centre accepted it. Checked in means you have arrived. Procurement in progress means the centre is processing your produce. Completed means the process is finished."],
      ["Centres", "How do I find a procurement centre?", "Open Procurement Centres to browse the centre information currently available on KisanSetu."],
      ["Farmer Pass", "What is the KisanSetu Farmer Digital Pass?", "It is a handy farmer identity reference showing your KisanSetu pass code and basic profile details. Keep it ready when visiting a procurement centre."],
      ["Farmer Pass", "Does the QR code verify my booking or identity automatically?", "Not yet. The QR currently carries only your KisanSetu pass code. It is not an Aadhaar ID, payment credential or live verification token. Centre-side QR scanning and verification can be added in a later integration."],
      ["Account", "How do I update my village or address?", "Open My Profile, edit your location details and save your changes. Your registered phone number is read-only in the current version."]
    ],
    quick: "Quick links", book: "Book a slot", bookings: "My bookings", centres: "Find a centre", profile: "Update profile", passLink: "Open farmer pass",
    noResults: "No matching help topics. Try another search phrase.",
    noteTitle: "Still need help?", note: "Keep your booking reference handy when asking the procurement-centre team for assistance. Never share your password, OTP or sensitive identity numbers."
  },
  hi: {
    eyebrow: "किसानसेतु सहायता", title: "हम आपकी कैसे मदद कर सकते हैं?",
    subtitle: "खाते, बुकिंग और खरीद केंद्र से जुड़ी जानकारी यहाँ पाएँ।",
    search: "सहायता विषय खोजें…", all: "सभी विषय", account: "खाता", booking: "बुकिंग", centre: "खरीद केंद्र", pass: "किसान पास",
    faqs: [
      ["खाता", "किसान खाता कैसे बनाएँ?", "रजिस्टर पेज खोलें, अपनी जानकारी भरें और खाता बनाएँ। लॉगिन करते समय वही रजिस्टर्ड मोबाइल नंबर इस्तेमाल करें।"],
      ["खाता", "लॉगिन नहीं हो रहा है, क्या जाँचें?", "मोबाइल नंबर और पासवर्ड जाँचें और किसान लॉगिन का उपयोग करें। समस्या बनी रहे तो कुछ देर बाद दोबारा प्रयास करें।"],
      ["बुकिंग", "खरीद स्लॉट कैसे बुक करें?", "लॉगिन करें, स्लॉट बुक करें पेज खोलें, उपलब्ध फसल स्लॉट चुनें, मात्रा भरें और सबमिट करें। बुकिंग तभी बनेगी जब सर्वर पुष्टि करेगा।"],
      ["बुकिंग", "बुकिंग कहाँ देखें या रद्द करें?", "मेरी बुकिंग पेज पर स्थिति देखें। जहाँ रद्द करने का विकल्प उपलब्ध हो, वहाँ लंबित या पुष्टि की गई बुकिंग रद्द की जा सकती है।"],
      ["बुकिंग", "बुकिंग की स्थितियों का क्या अर्थ है?", "लंबित का अर्थ अनुरोध की प्रतीक्षा है। पुष्टि का अर्थ केंद्र ने स्वीकार किया है। चेक-इन का अर्थ आप केंद्र पहुँच गए हैं। खरीद प्रक्रिया जारी का अर्थ केंद्र आपकी उपज की प्रक्रिया कर रहा है। पूर्ण का अर्थ प्रक्रिया समाप्त है।"],
      ["खरीद केंद्र", "खरीद केंद्र कैसे खोजें?", "किसानसेतु पर उपलब्ध केंद्रों की जानकारी देखने के लिए खरीद केंद्र पेज खोलें।"],
      ["किसान पास", "किसान डिजिटल पास क्या है?", "यह किसानसेतु पास कोड और प्रोफ़ाइल की सामान्य जानकारी वाला डिजिटल पहचान संदर्भ है। खरीद केंद्र जाते समय इसे तैयार रखें।"],
      ["किसान पास", "क्या QR कोड बुकिंग या पहचान की अपने-आप पुष्टि करता है?", "अभी नहीं। QR में केवल किसानसेतु पास कोड है। यह आधार, भुगतान क्रेडेंशियल या लाइव सत्यापन टोकन नहीं है। केंद्र पर QR स्कैन और सत्यापन अगली सुविधा के रूप में जोड़ा जा सकता है।"],
      ["खाता", "गाँव या पता कैसे बदलें?", "मेरी प्रोफ़ाइल खोलें, स्थान की जानकारी बदलें और सेव करें। वर्तमान संस्करण में रजिस्टर्ड मोबाइल नंबर बदला नहीं जा सकता।"]
    ],
    quick: "त्वरित लिंक", book: "स्लॉट बुक करें", bookings: "मेरी बुकिंग", centres: "केंद्र खोजें", profile: "प्रोफ़ाइल अपडेट करें", passLink: "किसान पास खोलें",
    noResults: "इस खोज से जुड़ा विषय नहीं मिला। दूसरे शब्दों में खोजें।",
    noteTitle: "अभी भी मदद चाहिए?", note: "सहायता माँगते समय अपना बुकिंग रेफरेंस पास रखें। अपना पासवर्ड, OTP या संवेदनशील पहचान संख्या कभी साझा न करें।"
  }
};

export default function HelpCentre() {
  const { language } = useLanguage();
  const hi = language === "hi";
  const t = content[hi ? "hi" : "en"];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  useEffect(() => setCategory("all"), [hi]);
  const filtered = useMemo(() => t.faqs.filter(([group, question, answer]) => {
    const categoryMatch = category === "all" || group === category;
    const textMatch = (group + " " + question + " " + answer).toLowerCase().includes(query.trim().toLowerCase());
    return categoryMatch && textMatch;
  }), [t, query, category]);

  return <main className="help-page">
    <header className="help-hero">
      <span className="help-eyebrow">{t.eyebrow}</span>
      <h1>{t.title}</h1>
      <p>{t.subtitle}</p>
      <label className="help-search">
        <span aria-hidden="true">⌕</span>
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder={t.search} aria-label={t.search} />
      </label>
    </header>

    <section className="help-content">
      <div className="help-faq-column">
        <div className="help-filters" aria-label={t.all}>
          {["all", ...new Set(t.faqs.map(item => item[0]))].map((item, index) => {
            const label = item === "all" ? t.all : item;
            return <button key={item} type="button" className={category === item ? "is-active" : ""} onClick={() => setCategory(item)}>{label}</button>;
          })}
        </div>
        <div className="help-faq-list">
          {filtered.length ? filtered.map(([group, question, answer], index) =>
            <details className="help-faq" key={question} open={Boolean(query.trim())}>
              <summary><span className="help-category">{group}</span><strong>{question}</strong><span className="help-chevron" aria-hidden="true">＋</span></summary>
              <p>{answer}</p>
            </details>
          ) : <div className="help-empty">{t.noResults}</div>}
        </div>
      </div>

      <aside className="help-sidebar">
        <section className="help-quick-card">
          <h2>{t.quick}</h2>
          <Link to="/booking">🌱 {t.book}<span>↗</span></Link>
          <Link to="/my-bookings">📋 {t.bookings}<span>↗</span></Link>
          <Link to="/centres">🏢 {t.centres}<span>↗</span></Link>
          <Link to="/profile">👤 {t.profile}<span>↗</span></Link>
          <Link to="/farmer-pass">🎫 {t.passLink}<span>↗</span></Link>
        </section>
        <section className="help-safety-card">
          <span aria-hidden="true">🛡️</span>
          <h2>{t.noteTitle}</h2>
          <p>{t.note}</p>
        </section>
      </aside>
    </section>
  </main>;
}
