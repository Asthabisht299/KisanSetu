import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { language } = useLanguage();
  const hi = language === "hi";

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-about">
          <Link className="footer-brand" to="/">
            <span aria-hidden="true">🌾</span>
            <span>KisanSetu</span>
          </Link>
          <p>
            {hi
              ? "किसानों को खरीद केंद्रों की जानकारी देखने और अपनी फसल लाने की योजना बनाने में मदद।"
              : "Helping farmers explore procurement-centre information and plan their crop visits."}
          </p>
          <small>
            {hi ? "शैक्षणिक प्रोटोटाइप · जानकारी उपलब्धता के अनुसार दिखाई जाती है" : "Academic prototype · Information is shown according to available project data"}
          </small>
        </div>

        <div className="footer-links-group">
          <strong>{hi ? "त्वरित लिंक" : "Quick links"}</strong>
          <Link to="/">{hi ? "होम" : "Home"}</Link>
          <Link to="/centres">{hi ? "खरीद केंद्र" : "Procurement Centres"}</Link>
          <Link to="/booking">{hi ? "बुकिंग" : "Book a Slot"}</Link>
        </div>

        <div className="footer-links-group">
          <strong>{hi ? "आपका खाता" : "Your account"}</strong>
          <Link to="/login">{hi ? "किसान लॉगिन" : "Farmer Login"}</Link>
          <Link to="/register">{hi ? "पंजीकरण" : "Register"}</Link>
          <Link to="/staff-login">{hi ? "कर्मचारी लॉगिन" : "Staff Login"}</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} KisanSetu</span>
        <span>{hi ? "किसानों के लिए सरल डिजिटल सुविधा" : "A simpler digital experience for farmers"}</span>
      </div>
    </footer>
  );
}
