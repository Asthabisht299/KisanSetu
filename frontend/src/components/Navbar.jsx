import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
  const { language, changeLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHindi = language === "hi";

  const closeMenu = () => setMenuOpen(false);
  const linkClass = ({ isActive }) => isActive ? "active" : "";

  let staff = null;
  try {
    staff = JSON.parse(localStorage.getItem("kisansetuStaff") || "null");
  } catch {
    staff = null;
  }
  const hasStaffSession = Boolean(localStorage.getItem("kisansetuStaffToken") && staff);
  const isManager = hasStaffSession && staff?.role === "manager";
  const isStaff = hasStaffSession && !isManager;
  const isFarmer = Boolean(localStorage.getItem("kisansetuToken"));

  useEffect(() => {
    if (!location.hash) return;
    const targetId = decodeURIComponent(location.hash.slice(1));
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  function logout() {
    localStorage.removeItem("kisansetuToken");
    localStorage.removeItem("kisansetuFarmer");
    localStorage.removeItem("kisansetuStaffToken");
    localStorage.removeItem("kisansetuStaff");
    closeMenu();
    navigate("/");
  }

  const navLink = (to, english, hindi, key = to) => (
    <NavLink key={key} className={linkClass} to={to} onClick={closeMenu}>
      {isHindi ? hindi : english}
    </NavLink>
  );

  return (
    <header className="navbar">
      <Link className="brand" to={isManager ? "/manager-dashboard" : isStaff ? "/staff-dashboard" : "/"} onClick={closeMenu} aria-label="KisanSetu home">
        <span className="brand-icon" aria-hidden="true">🌾</span>
        <span>
          KisanSetu
          <small>
            {isHindi ? "किसानों को खरीद केंद्रों से जोड़ना" : "Connecting Farmers to Procurement"}
          </small>
        </span>
      </Link>

      <button
        className="nav-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? (isHindi ? "बंद करें ✕" : "Close ✕") : (isHindi ? "मेन्यू ☰" : "Menu ☰")}
      </button>

      <nav
        id="primary-navigation"
        className={`nav-links ${menuOpen ? "is-open" : ""}`}
        aria-label="Main navigation"
      >
        {isManager ? (
          <>
            {navLink("/manager-dashboard", "Dashboard", "डैशबोर्ड")}
            {navLink("/manager-dashboard#manager-overview", "Overview", "अवलोकन")}
            {navLink("/manager-dashboard#manager-create-slot", "Create Slot", "समय जोड़ें")}
            {navLink("/manager-dashboard#manager-slots", "Procurement Slots", "खरीद स्लॉट")}
            {navLink("/manager-dashboard#manager-bookings", "Farmer Bookings", "किसान बुकिंग")}
            {navLink("/manager-dashboard#manager-tools", "Reports & Staff", "रिपोर्ट और कर्मचारी")}
            {navLink("/help-centre", "Help Centre", "सहायता केंद्र")}
            <button className="nav-logout" type="button" onClick={logout}>{isHindi ? "लॉगआउट" : "Logout"}</button>
          </>
        ) : isStaff ? (
          <>
            {navLink("/staff-dashboard", "Booking Desk", "बुकिंग डेस्क")}
            {navLink("/help-centre", "Help Centre", "सहायता केंद्र")}
            <button className="nav-logout" type="button" onClick={logout}>{isHindi ? "लॉगआउट" : "Logout"}</button>
          </>
        ) : isFarmer ? (
          <>
            {navLink("/", "Home", "होम")}
            {navLink("/booking", "Book a Slot", "स्लॉट बुक करें")}
            {navLink("/my-bookings", "My Bookings", "मेरी बुकिंग")}
            {navLink("/centres", "Procurement Centres", "खरीद केंद्र")}
            {navLink("/profile", "My Profile", "मेरी प्रोफ़ाइल")}
            {navLink("/notifications", "Notifications", "सूचनाएँ")}
            {navLink("/payments", "Payment History", "भुगतान इतिहास")}
            {navLink("/farmer-pass", "Farmer Pass", "किसान पास")}
            {navLink("/help-centre", "Help Centre", "सहायता केंद्र")}
            <button className="nav-logout" type="button" onClick={logout}>{isHindi ? "लॉगआउट" : "Logout"}</button>
          </>
        ) : (
          <>
            {navLink("/", "Home", "होम")}
            {navLink("/#about", "About", "हमारे बारे में")}
            {navLink("/centres", "Procurement Centres", "खरीद केंद्र")}
            {navLink("/#how-it-works", "How It Works", "कैसे काम करता है")}
            {navLink("/#contact", "Contact", "संपर्क")}
            {navLink("/login", "Farmer Login", "किसान लॉगिन")}
            {navLink("/register", "Register", "रजिस्टर करें")}
            {navLink("/staff-login", "Staff Login", "कर्मचारी लॉगिन")}
            {navLink("/help-centre", "Help Centre", "सहायता केंद्र")}
          </>
        )}
        <label className="sr-only" htmlFor="language-select">Choose language</label>
        <select
          id="language-select"
          value={language}
          onChange={(event) => changeLanguage(event.target.value)}
          aria-label="Choose language"
        >
          <option value="en">English</option>
          <option value="hi">हिंदी</option>
        </select>
      </nav>
    </header>
  );
}
