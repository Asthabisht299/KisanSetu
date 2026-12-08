import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./FarmerProfile.css";

const API = "https://kisansetu-0gfp.onrender.com/api";
const emptyProfile = { full_name: "", phone: "", preferred_language: "en", village: "", district: "", state: "", pincode: "", address: "" };
const labels = {
  en: { title: "Farmer Profile", subtitle: "Keep your contact and location details up to date.", name: "Full name", phone: "Registered phone", village: "Village", district: "District", state: "State", pincode: "PIN code", address: "Address", save: "Save profile", documents: "Document register", docInfo: "Add a record of documents shared for verification. This prototype stores document details only, not files or Aadhaar numbers.", type: "Document type", docName: "Document display name", consent: "I consent to storing this document record for verification.", add: "Add document record", land: "Land record", bank: "Bank proof", offline: "Identity checked offline", other: "Other", submitted: "Submitted", verified: "Verified", rejected: "Rejected", noDocs: "No document records yet.", success: "Profile updated.", docSuccess: "Document record added.", loading: "Loading…" },
  hi: { title: "किसान प्रोफ़ाइल", subtitle: "अपनी संपर्क और स्थान जानकारी अपडेट रखें।", name: "पूरा नाम", phone: "रजिस्टर्ड मोबाइल", village: "गाँव", district: "ज़िला", state: "राज्य", pincode: "पिन कोड", address: "पता", save: "प्रोफ़ाइल सेव करें", documents: "दस्तावेज़ रजिस्टर", docInfo: "सत्यापन के लिए साझा किए गए दस्तावेज़ों का रिकॉर्ड जोड़ें। यह प्रोटोटाइप केवल विवरण रखता है, फाइल या आधार नंबर नहीं।", type: "दस्तावेज़ का प्रकार", docName: "दस्तावेज़ का नाम", consent: "मैं इस सत्यापन रिकॉर्ड को सेव करने की सहमति देता/देती हूँ।", add: "दस्तावेज़ रिकॉर्ड जोड़ें", land: "भूमि रिकॉर्ड", bank: "बैंक प्रमाण", offline: "ऑफ़लाइन पहचान जाँची गई", other: "अन्य", submitted: "जमा", verified: "सत्यापित", rejected: "अस्वीकृत", noDocs: "अभी कोई दस्तावेज़ रिकॉर्ड नहीं है।", success: "प्रोफ़ाइल अपडेट हुई।", docSuccess: "दस्तावेज़ रिकॉर्ड जोड़ा गया।", loading: "लोड हो रहा है…" }
};

export default function FarmerProfile() {
  const { language } = useLanguage();
  const t = labels[language === "hi" ? "hi" : "en"];
  const navigate = useNavigate();
  const token = localStorage.getItem("kisansetuToken");
  const [profile, setProfile] = useState(emptyProfile);
  const [documents, setDocuments] = useState([]);
  const [doc, setDoc] = useState({ document_type: "land_record", display_name: "", consent_confirmed: false, notes: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function request(path, options = {}) {
    const response = await fetch(API + path, { ...options, headers: { Authorization: `Bearer ${token}`, ...(options.body ? { "Content-Type": "application/json" } : {}), ...options.headers } });
    const data = await response.json();
    if (response.status === 401 || response.status === 403) { localStorage.removeItem("kisansetuToken"); localStorage.removeItem("kisansetuFarmer"); navigate("/login"); throw new Error("Please log in again."); }
    if (!response.ok || data.success === false) throw new Error(data.message || "Request failed.");
    return data;
  }

  async function load() {
    if (!token) { navigate("/login"); return; }
    setLoading(true);
    try {
      const [p, d] = await Promise.all([request("/farmers/me"), request("/farmers/me/documents")]);
      setProfile({ ...emptyProfile, ...p.farmer });
      setDocuments(d.documents || []);
      setError("");
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }

  useEffect(() => { load(); }, []);

  async function saveProfile(e) {
    e.preventDefault(); setSaving(true); setMessage(""); setError("");
    try {
      const data = await request("/farmers/me", { method: "PUT", body: JSON.stringify(profile) });
      setProfile({ ...emptyProfile, ...data.farmer });
      const farmer = JSON.parse(localStorage.getItem("kisansetuFarmer") || "{}");
      localStorage.setItem("kisansetuFarmer", JSON.stringify({ ...farmer, full_name: data.farmer.full_name }));
      setMessage(t.success);
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  }

  async function addDocument(e) {
    e.preventDefault(); setMessage(""); setError("");
    try {
      await request("/farmers/me/documents", { method: "POST", body: JSON.stringify(doc) });
      setDoc({ document_type: "land_record", display_name: "", consent_confirmed: false, notes: "" });
      const data = await request("/farmers/me/documents");
      setDocuments(data.documents || []);
      setMessage(t.docSuccess);
    } catch (e) { setError(e.message); }
  }

  const update = (e) => setProfile((p) => ({ ...p, [e.target.name]: e.target.value }));
  const typeNames = { land_record: t.land, bank_proof: t.bank, identity_verified_offline: t.offline, other: t.other };

  return <main className="farmer-profile-page">
    <header className="farmer-profile-heading"><p>KISANSETU</p><h1>{t.title}</h1><span>{t.subtitle}</span></header>
    {message && <div className="fp-success" role="status">{message}</div>}
    {error && <div className="fp-error" role="alert">{error}</div>}
    {loading ? <p>{t.loading}</p> : <>
      <section className="fp-panel"><h2>{t.title}</h2>
        <form className="fp-form" onSubmit={saveProfile}>
          {["full_name","phone","village","district","state","pincode","address"].map((field) => <label key={field}>{t[{full_name:"name",phone:"phone",village:"village",district:"district",state:"state",pincode:"pincode",address:"address"}[field]]}
            <input name={field} value={profile[field] || ""} onChange={update} disabled={field === "phone"} required={field === "full_name"} maxLength={field === "address" ? 255 : 100} />
          </label>)}
          <button disabled={saving}>{saving ? t.loading : t.save}</button>
        </form>
      </section>
      <section className="fp-panel"><h2>{t.documents}</h2><p>{t.docInfo}</p>
        <form className="fp-form" onSubmit={addDocument}>
          <label>{t.type}<select value={doc.document_type} onChange={e=>setDoc({...doc,document_type:e.target.value})}><option value="land_record">{t.land}</option><option value="bank_proof">{t.bank}</option><option value="identity_verified_offline">{t.offline}</option><option value="other">{t.other}</option></select></label>
          <label>{t.docName}<input value={doc.display_name} maxLength={120} onChange={e=>setDoc({...doc,display_name:e.target.value})} required /></label>
          <label className="fp-consent"><input type="checkbox" checked={doc.consent_confirmed} onChange={e=>setDoc({...doc,consent_confirmed:e.target.checked})} required />{t.consent}</label>
          <button>{t.add}</button>
        </form>
        <div className="fp-doc-list">{documents.length ? documents.map(item=><article key={item.id}><strong>{item.display_name}</strong><span>{typeNames[item.document_type] || item.document_type}</span><small>{t[item.verification_status] || item.verification_status}</small></article>) : <p>{t.noDocs}</p>}</div>
      </section>
    </>}
  </main>;
}
