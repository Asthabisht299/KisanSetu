import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./FarmerDigitalPass.css";

const API = "https://kisansetu-0gfp.onrender.com/api";

export default function FarmerDigitalPass() {
  const { language } = useLanguage();
  const hi = language === "hi";
  const navigate = useNavigate();
  const [farmer, setFarmer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [passCode, setPassCode] = useState("");

  useEffect(() => {
    let active = true;
    async function loadPass() {
      const token = localStorage.getItem("kisansetuToken");
      if (!token) { navigate("/login"); return; }
      try {
        const response = await fetch(`${API}/farmers/me`, { headers: { Authorization: `Bearer ${token}` } });
        const data = await response.json();
        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("kisansetuToken");
          localStorage.removeItem("kisansetuFarmer");
          navigate("/login");
          return;
        }
        if (!response.ok || !data.success || !data.farmer) throw new Error(data.message || "Unable to load your farmer pass.");
        if (active) {
          setFarmer(data.farmer);
          let savedCode = localStorage.getItem("kisansetuPassCode");
          if (!savedCode) {
            const bytes = new Uint8Array(6);
            window.crypto.getRandomValues(bytes);
            savedCode = `KS-${Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
            localStorage.setItem("kisansetuPassCode", savedCode);
          }
          setPassCode(savedCode);
        }
      } catch (err) {
        if (active) setError(err.message || "Unable to load your farmer pass.");
      } finally {
        if (active) setLoading(false);
      }
    }
    loadPass();
    return () => { active = false; };
  }, [navigate]);

  const passCode = farmer?.id ? `KS-F-${String(farmer.id).padStart(6, "0")}` : "";
  const qrValue = encodeURIComponent(`KisanSetu Farmer Pass: ${passCode}`);
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=12&data=${qrValue}`;

  return <main className="farmer-pass-page">
    <header className="farmer-pass-heading">
      <span>{hi ? "किसानसेतु डिजिटल सुविधा" : "KISANSETU DIGITAL SERVICE"}</span>
      <h1>{hi ? "किसान डिजिटल पास" : "Farmer Digital Pass"}</h1>
      <p>{hi ? "खरीद केंद्र पर अपनी किसानसेतु प्रोफ़ाइल का संदर्भ दिखाएँ।" : "A handy reference to your KisanSetu farmer profile when visiting a procurement centre."}</p>
    </header>

    {loading ? <div className="pass-state">{hi ? "पास लोड हो रहा है…" : "Loading your pass…"}</div> :
      error ? <div className="pass-state pass-error" role="alert">{error}<p><Link to="/login">{hi ? "लॉगिन करें" : "Go to login"}</Link></p></div> :
      farmer ? <>
        <section className="farmer-pass-card">
          <div className="pass-card-top">
            <div className="pass-brand"><span>🌾</span><div><strong>KisanSetu</strong><small>{hi ? "किसान डिजिटल पास" : "FARMER DIGITAL PASS"}</small></div></div>
            <span className="pass-status">{hi ? "प्रोफ़ाइल लिंक्ड" : "PROFILE LINKED"}</span>
          </div>
          <div className="pass-card-body">
            <div className="pass-person">
              <span className="pass-avatar" aria-hidden="true">👨‍🌾</span>
              <span className="pass-label">{hi ? "किसान का नाम" : "FARMER NAME"}</span>
              <h2>{farmer.full_name || (hi ? "नाम उपलब्ध नहीं" : "Name not available")}</h2>
              <p>{[farmer.village, farmer.district, farmer.state].filter(Boolean).join(", ") || (hi ? "स्थान विवरण नहीं जोड़ा गया" : "Location details not added")}</p>
            </div>
            <div className="pass-qr-wrap">
              <img src={qrUrl} alt={hi ? "किसानसेतु पास कोड का QR कोड" : "QR code containing the KisanSetu pass code"} />
              <small>{hi ? "पास कोड स्कैन करें" : "SCAN PASS CODE"}</small>
            </div>
          </div>
          <div className="pass-card-bottom">
            <div><span>{hi ? "पास नंबर" : "PASS NUMBER"}</span><strong>{passCode}</strong></div>
            <div><span>{hi ? "रजिस्टर्ड मोबाइल" : "REGISTERED PHONE"}</span><strong>{farmer.phone ? `••••••${String(farmer.phone).slice(-4)}` : "—"}</strong></div>
          </div>
          <div className="pass-card-footer"><span>🌱 {hi ? "किसानों को खरीद केंद्रों से जोड़ना" : "Connecting Farmers to Procurement"}</span><span>{hi ? "सुरक्षित रखें" : "KEEP IT SAFE"}</span></div>
        </section>

        <div className="pass-actions">
          <button type="button" onClick={() => window.print()}>🖨️ {hi ? "पास प्रिंट करें" : "Print pass"}</button>
          <Link to="/my-bookings">📋 {hi ? "मेरी बुकिंग देखें" : "View my bookings"}</Link>
          <Link to="/profile">👤 {hi ? "प्रोफ़ाइल अपडेट करें" : "Update profile"}</Link>
        </div>
        <p className="pass-disclaimer">{hi
          ? "ध्यान दें: QR में केवल एक रैंडम लोकल पास रेफरेंस है। यह डेटाबेस ID, आधार नंबर, भुगतान प्रमाण या लाइव पहचान/बुकिंग सत्यापन से जुड़ा नहीं है। केंद्र पर QR स्कैन करके सत्यापन की सुविधा अभी उपलब्ध नहीं है।"
          : "Important: The QR contains a random local pass reference only. It is not linked to your database ID, Aadhaar number, proof of payment, or live identity/booking verification. Centre-side QR scanning is not enabled yet."}</p>
      </> : null}
  </main>;
}
