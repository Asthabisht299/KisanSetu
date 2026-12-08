
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function Home() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const steps = isHindi
    ? [
        { number: "01", icon: "🌾", title: "अपनी फसल चुनें", description: "जिस फसल को खरीद केंद्र पर लाना है, उसकी जानकारी भरें।" },
        { number: "02", icon: "📍", title: "केंद्र और समय चुनें", description: "उपलब्ध खरीद केंद्र और खाली स्लॉट देखकर अपनी योजना बनाएं।" },
        { number: "03", icon: "📋", title: "बुकिंग देखें", description: "अपनी बुकिंग की जानकारी और स्थिति अपने खाते में देखें।" },
      ]
    : [
        { number: "01", icon: "🌾", title: "Choose your crop", description: "Enter the crop details you want to bring to a procurement centre." },
        { number: "02", icon: "📍", title: "Choose a centre and time", description: "Explore available centres and select an available procurement slot." },
        { number: "03", icon: "📋", title: "Track your booking", description: "Review your booking details and current status from your account." },
      ];

  const benefits = isHindi
    ? [
        ["🗓️", "पहले से योजना", "अपनी सुविधा के अनुसार उपलब्ध तारीख और समय चुनें।"],
        ["🏢", "केंद्र की जानकारी", "खरीद केंद्रों की जानकारी एक ही जगह देखें।"],
        ["🔔", "बुकिंग अपडेट", "अपने खाते में बुकिंग की स्थिति और जरूरी सूचनाएं देखें।"],
      ]
    : [
        ["🗓️", "Plan ahead", "Choose an available date and time that works for your visit."],
        ["🏢", "Centre information", "Explore procurement-centre details in one place."],
        ["🔔", "Booking updates", "Review your booking status and important notices in your account."],
      ];

  return (
    <>
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">
            {isHindi ? "किसानों के काम को आसान बनाने के लिए" : "SMART FARMER ASSISTANCE"}
          </span>

          <h1>
            {isHindi ? (
              <>आपकी फसल।<br />आपका समय। <span>आपका फैसला।</span></>
            ) : (
              <>Your harvest.<br />Your time. <span>Your choice.</span></>
            )}
          </h1>

          <p>
            {isHindi
              ? "अपनी फसल की खरीद के लिए यात्रा की योजना बनाएं, नज़दीकी खरीद केंद्रों की जानकारी देखें और अपना समय चुनें।"
              : "Plan your procurement visit, explore procurement-centre information, and choose an available time, all in one place."}
          </p>

          <div className="hero-actions">
            <Link className="primary-button" to="/booking">
              {isHindi ? "फसल लाने का समय चुनें" : "Plan Your Visit"} <span aria-hidden="true">→</span>
            </Link>
            <Link className="secondary-button" to="/centres">
              {isHindi ? "खरीद केंद्र देखें" : "Explore Centres"}
            </Link>
          </div>

          <div className="hero-note">
            <span>✓</span>{" "}
            {isHindi
              ? "पहले से समय चुनें और अपनी बुकिंग की जानकारी साथ रखें"
              : "Simple scheduling to help you prepare for your visit"}
          </div>
        </div>

        <div className="hero-visual" role="img" aria-label={isHindi ? "हरे-भरे खेतों का चित्र" : "Illustration of green agricultural fields"}>
          <div className="sun" />
          <div className="hill hill-back" />
          <div className="hill hill-front" />
          <div className="field-label">
            <span>🌱</span>
            <div>
              <strong>{isHindi ? "बेहतर योजना" : "Better planning"}</strong>
              <small>{isHindi ? "आसान खरीद प्रक्रिया" : "A simpler procurement visit"}</small>
            </div>
          </div>
        </div>
      </section>

      <section className="quick-stats" aria-label={isHindi ? "मुख्य सुविधाएं" : "Key features"}>
        <div className="stat">
          <span className="stat-icon">📅</span>
          <div>
            <strong>{isHindi ? "पहले से योजना बनाएं" : "Plan ahead"}</strong>
            <small>{isHindi ? "उपलब्ध तारीख चुनें" : "Choose an available date"}</small>
          </div>
        </div>
        <div className="stat">
          <span className="stat-icon">📍</span>
          <div>
            <strong>{isHindi ? "खरीद केंद्र देखें" : "Explore centres"}</strong>
            <small>{isHindi ? "केंद्र की जानकारी देखें" : "View centre information"}</small>
          </div>
        </div>
        <div className="stat">
          <span className="stat-icon">🔔</span>
          <div>
            <strong>{isHindi ? "बुकिंग अपडेट पाएं" : "Stay informed"}</strong>
            <small>{isHindi ? "अपने खाते में स्थिति देखें" : "Review updates in your account"}</small>
          </div>
        </div>
      </section>

      <section className="main-section home-about" id="about">
        <div className="home-about-copy">
          <span className="eyebrow">{isHindi ? "किसानसेतु के बारे में" : "ABOUT KISANSETU"}</span>
          <h2>{isHindi ? "खरीद की तैयारी, अब थोड़ी और आसान" : "A clearer way to prepare for procurement"}</h2>
          <p>
            {isHindi
              ? "किसानसेतु किसानों को खरीद केंद्रों की जानकारी देखने और फसल लाने के लिए उपलब्ध समय की योजना बनाने में मदद करता है। इसका उद्देश्य जरूरी जानकारी को सरल और आसानी से उपलब्ध बनाना है।"
              : "KisanSetu helps farmers explore procurement-centre information and plan a visit using available crop slots. The goal is to make essential information easier to find and the booking journey easier to follow."}
          </p>
          <Link className="text-button" to="/centres">
            {isHindi ? "खरीद केंद्रों की जानकारी देखें →" : "Explore procurement centres →"}
          </Link>
        </div>
        <div className="home-about-panel">
          <span className="home-about-icon">🌱</span>
          <h3>{isHindi ? "किसान-केंद्रित डिजिटल सुविधा" : "Designed around farmers"}</h3>
          <p>
            {isHindi
              ? "सरल भाषा, साफ जानकारी और मोबाइल पर आसानी से इस्तेमाल होने वाला अनुभव।"
              : "Simple language, clear information and an experience designed to work comfortably on mobile devices."}
          </p>
          <div className="home-about-points">
            <span>✓ {isHindi ? "हिंदी और अंग्रेज़ी" : "Hindi and English"}</span>
            <span>✓ {isHindi ? "मोबाइल के अनुकूल" : "Mobile-friendly"}</span>
            <span>✓ {isHindi ? "एक जगह जरूरी जानकारी" : "Essential information in one place"}</span>
          </div>
        </div>
      </section>

      <section className="main-section home-how" id="how-it-works">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{isHindi ? "कैसे काम करता है" : "HOW IT WORKS"}</span>
            <h2>{isHindi ? "तीन आसान चरण" : "Three simple steps"}</h2>
            <p>{isHindi ? "किसानसेतु पर अपनी खरीद यात्रा की तैयारी करें।" : "Get ready for your procurement visit with a simple flow."}</p>
          </div>
        </div>
        <div className="how-grid">
          {steps.map((step) => (
            <article className="step-card" key={step.number}>
              <div className="step-card-top">
                <span className="step-icon">{step.icon}</span>
                <span className="step-number">{step.number}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="main-section home-benefits">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{isHindi ? "आपके लिए सुविधाएं" : "MADE TO BE USEFUL"}</span>
            <h2>{isHindi ? "जरूरी जानकारी, एक ही जगह" : "The essentials, all in one place"}</h2>
          </div>
        </div>
        <div className="benefit-grid">
          {benefits.map(([icon, title, description]) => (
            <article className="benefit-card" key={title}>
              <span className="benefit-icon">{icon}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="main-section home-faq" id="faq">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{isHindi ? "सामान्य सवाल" : "HELPFUL INFORMATION"}</span>
            <h2>{isHindi ? "अक्सर पूछे जाने वाले सवाल" : "Frequently asked questions"}</h2>
          </div>
        </div>
        <div className="faq-list">
          <details className="faq-item">
            <summary>{isHindi ? "मैं खरीद केंद्र कैसे देख सकता/सकती हूं?" : "How can I explore procurement centres?"}</summary>
            <p>{isHindi ? "नेविगेशन में खरीद केंद्र चुनें। वहां उपलब्ध केंद्रों की जानकारी देखें।" : "Open Procurement Centres from the navigation to view the centre information available on KisanSetu."}</p>
          </details>
          <details className="faq-item">
            <summary>{isHindi ? "मैं फसल लाने का समय कैसे चुनूं?" : "How do I choose a procurement slot?"}</summary>
            <p>{isHindi ? "बुकिंग पेज खोलें, फसल और केंद्र चुनें और उपलब्ध स्लॉट में से समय चुनें।" : "Open the booking page, choose your crop and centre, then select from the slots returned as available."}</p>
          </details>
          <details className="faq-item">
            <summary>{isHindi ? "मैं अपनी बुकिंग की स्थिति कहां देखूं?" : "Where can I check my booking status?"}</summary>
            <p>{isHindi ? "लॉगिन करने के बाद मेरी बुकिंग पेज पर अपनी बुकिंग की जानकारी देखें।" : "After signing in, open My Bookings to review your booking details and the latest status available to your account."}</p>
          </details>
        </div>
      </section>

      <section className="main-section home-contact" id="contact">
        <div className="contact-panel">
          <div>
            <span className="eyebrow">{isHindi ? "अगला कदम" : "READY WHEN YOU ARE"}</span>
            <h2>{isHindi ? "अपनी खरीद यात्रा की तैयारी शुरू करें" : "Take the next step with KisanSetu"}</h2>
            <p>
              {isHindi
                ? "केंद्रों की जानकारी देखें या उपलब्ध समय के लिए बुकिंग पेज पर जाएं। सहायता के लिए अपने चुने हुए केंद्र के कर्मचारियों से संपर्क करें।"
                : "Explore centre information or visit the booking page to review available slots. For assistance, contact the staff at your selected procurement centre."}
            </p>
          </div>
          <div className="contact-actions">
            <Link className="primary-button" to="/booking">{isHindi ? "बुकिंग शुरू करें" : "Start a Booking"} →</Link>
            <Link className="secondary-button" to="/centres">{isHindi ? "केंद्र देखें" : "View Centres"}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
