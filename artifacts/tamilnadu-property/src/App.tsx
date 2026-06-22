import { useEffect, useState } from "react";
import "./index.css";
import AOS from "aos";

const FAQS = [
  { q: "What types of properties does Tamilnadu Property Solutions deal in?", a: "We deal in a wide range of properties including residential plots, villas, apartments, commercial spaces, and farmland across Tamil Nadu." },
  { q: "How do I start the process of buying a property?", a: "Simply contact us via phone, WhatsApp, or fill out our enquiry form. Our team will schedule a consultation to understand your requirements and suggest the best options." },
  { q: "Are all the properties verified?", a: "Yes. Every property listed with us undergoes thorough legal verification including title deeds, encumbrance certificates, and RERA compliance checks." },
  { q: "Do you assist with home loans and documentation?", a: "Yes, we provide end-to-end support including guidance on home loans, legal documentation, registration, and post-purchase formalities." },
  { q: "Which areas in Tamil Nadu do you serve?", a: "We operate across Chennai, Coimbatore, Madurai, Trichy, Salem, Erode, Tiruppur, Hosur, Karur, and Namakkal — and continue to expand." },
  { q: "Can I sell my property through Tamilnadu Property Solutions?", a: "Absolutely. We offer professional property selling services with market valuation, buyer reach, and negotiation support to help you get the best price." },
];

const SERVICES = [
  { icon: "🏠", title: "Property Buying", desc: "Find the perfect property that suits your needs and budget with expert guidance." },
  { icon: "🤝", title: "Property Selling", desc: "Get the best value for your property with our expert marketing and reach." },
  { icon: "🔑", title: "Rental Assistance", desc: "We help you find the right rental property with ease and reliability." },
  { icon: "📈", title: "Property Investment", desc: "Smart investment options for long-term growth and high returns." },
  { icon: "📄", title: "Documentation Support", desc: "End-to-end support for hassle-free documentation and registration." },
];

const AREAS = ["Chennai", "Coimbatore", "Madurai", "Trichy", "Salem", "Erode", "Tiruppur", "Hosur", "Karur", "Namakkal"];

const PROPERTY_TYPES = [
  { img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=300&h=200&fit=crop", label: "Residential Plots" },
  { img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=300&h=200&fit=crop", label: "Villas" },
  { img: "https://images.unsplash.com/photo-1515263487990-61b07816b324?w=300&h=200&fit=crop", label: "Apartments" },
  { img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=300&h=200&fit=crop", label: "Commercial Properties" },
  { img: "https://images.unsplash.com/photo-1500076656116-558758c991c1?w=300&h=200&fit=crop", label: "Farmland Investments" },
];

const WHY_CHOOSE = [
  { icon: "🛡️", title: "Verified & Clear Titles", desc: "All properties are verified for safe and legally compliant investment decisions." },
  { icon: "👁️", title: "Transparent Process", desc: "We believe in complete transparency at every step of the transaction." },
  { icon: "👤", title: "Expert Guidance", desc: "Our experienced team guides you to make the most informed decisions." },
  { icon: "🎧", title: "End-to-End Support", desc: "From property selection to registration, we are with you all the way." },
  { icon: "📋", title: "Clear Documentation", desc: "We ensure all legal documents are accurate, verified, and compliant." },
  { icon: "⭐", title: "Trusted by Clients", desc: "Hundreds of families across Tamil Nadu have trusted us for their property needs." },
];

const JOURNEY_STEPS = [
  { num: "01", icon: "💬", title: "Consultation", desc: "Understand your needs and preferences" },
  { num: "02", icon: "🔍", title: "Property Selection", desc: "We suggest the best-matched options" },
  { num: "03", icon: "📍", title: "Site Visit", desc: "Visit the property and ensure it's the right fit" },
  { num: "04", icon: "📃", title: "Documentation", desc: "We handle all the paperwork smoothly" },
  { num: "05", icon: "🏡", title: "Registration", desc: "Complete registration and ownership transfer" },
];

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Areas We Serve", href: "#areas" },
  { label: "Investment Opportunities", href: "#investment" },
  { label: "Why Choose Us", href: "#why" },
  { label: "Contact", href: "#contact" },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item${open ? " open" : ""}`}>
      <div className="faq-question" onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <span className="faq-icon">{open ? "−" : "+"}</span>
      </div>
      <div className="faq-answer">{a}</div>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    AOS.init({ duration: 700, once: true, offset: 60 });
  }, []);

  return (
    <div>
      {/* WhatsApp Float */}
      <a href="https://wa.me/911234567890" className="whatsapp-float" target="_blank" rel="noreferrer" title="Chat on WhatsApp">
        💬
      </a>

      {/* ── NAVBAR ── */}
      <header className="navbar" id="home">
        <div className="navbar-inner">
          <a href="#home" className="logo">
            <div className="logo-icon">🏡</div>
            <div>
              <div className="logo-text-top">TAMILNADU</div>
              <div className="logo-text-sub">PROPERTY SOLUTIONS</div>
            </div>
          </a>
          <nav className="nav-links">
            {NAV_LINKS.map(l => (
              <a key={l.label} href={l.href} className="nav-link">{l.label}</a>
            ))}
            <a href="tel:+911234567890" className="nav-phone">
              📞 +91 12345 67890
            </a>
          </nav>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-inner">
          <div className="hero-content fade-up">
            <h1>
              Your Trusted<br />
              <span>Real Estate Partner</span><br />
              in Tamil Nadu
            </h1>
            <p>Helping you buy, sell, and invest in premium properties across Tamil Nadu with confidence and transparency.</p>
            <div className="hero-buttons">
              <a href="#contact" className="btn-gold">Get in Touch</a>
              <a href="tel:+911234567890" className="btn-outline-white">📞 Call Now</a>
              <a href="https://wa.me/911234567890" className="btn-whatsapp" target="_blank" rel="noreferrer">💬 WhatsApp</a>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="hero-form fade-up delay-2">
            <h3>Property Enquiry</h3>
            <p>Get a free consultation from our experts</p>
            <div className="form-group">
              <input type="text" placeholder="Your Full Name" />
            </div>
            <div className="form-group">
              <input type="tel" placeholder="Phone Number" />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Email Address" />
            </div>
            <div className="form-group">
              <select>
                <option value="">Property Type</option>
                <option>Residential Plot</option>
                <option>Villa</option>
                <option>Apartment</option>
                <option>Commercial Property</option>
                <option>Farmland</option>
              </select>
            </div>
            <div className="form-group">
              <select>
                <option value="">Preferred City</option>
                {AREAS.map(a => <option key={a}>{a}</option>)}
              </select>
            </div>
            <button className="btn-gold" style={{ width: "100%", justifyContent: "center" }}>
              Submit Enquiry →
            </button>
          </div>
        </div>
      </section>

      {/* ── ABOUT US ── */}
      <section className="section" id="about">
        <div className="container">
          <div className="about-grid">
            <div data-aos="fade-right">
              <div className="about-image">
                <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=700&h=500&fit=crop" alt="About Tamilnadu Property Solutions" />
              </div>
            </div>
            <div data-aos="fade-left">
              <div className="section-label">ABOUT US</div>
              <h2 className="section-title">Building Trust,<br />Delivering Value</h2>
              <p className="section-subtitle">
                We are a Tamil Nadu based real estate company committed to providing transparent, reliable and customer-focused property solutions. Whether you are looking to buy your dream home, invest in land, or sell your property, we are here to make the journey smooth and successful.
              </p>
              <div className="about-mission" style={{ marginTop: 28 }}>
                <div className="about-card">
                  <h4>🎯 Our Mission</h4>
                  <p>To make property transactions transparent, simple, and trustworthy for every client across Tamil Nadu.</p>
                </div>
                <div className="about-card">
                  <h4>🌟 Our Vision</h4>
                  <p>To be Tamil Nadu's most trusted real estate partner, known for integrity and client-first service.</p>
                </div>
              </div>
              <a href="#contact" className="btn-gold" style={{ marginTop: 28, display: "inline-flex" }}>Learn More →</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="section section-alt" id="services">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }} data-aos="fade-up">
            <div className="section-label">OUR SERVICES</div>
            <h2 className="section-title" style={{ margin: "0 auto" }}>What We Offer</h2>
            <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
              Comprehensive real estate services tailored to your property goals across Tamil Nadu.
            </p>
          </div>
          <div className="services-grid">
            {SERVICES.map((s, i) => (
              <div key={s.title} className="service-card" data-aos="fade-up" data-aos-delay={i * 80}>
                <div className="service-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AREAS WE SERVE ── */}
      <section className="section" id="areas">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
            <div data-aos="fade-right">
              <div className="section-label">AREAS WE SERVE</div>
              <h2 className="section-title">Across Tamil Nadu</h2>
              <p className="section-subtitle" style={{ marginBottom: 28 }}>
                We serve major cities and growing corridors across Tamil Nadu with local expertise and on-ground support.
              </p>
              <div className="areas-list">
                {AREAS.map(area => (
                  <div key={area} className="area-item">
                    <div className="area-dot" />
                    {area}
                  </div>
                ))}
              </div>
            </div>
            <div data-aos="fade-left">
              <div className="tn-map">
                {/* SVG Tamil Nadu Map */}
                <svg viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 180, opacity: 0.8 }}>
                  <path d="M80 10 L120 8 L145 30 L155 60 L150 90 L160 120 L155 150 L145 175 L130 200 L110 230 L95 260 L85 280 L75 260 L65 235 L55 200 L48 170 L45 140 L50 110 L48 80 L55 55 L65 30 Z"
                    fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2" />
                  {/* City pins */}
                  {[
                    [90, 40, "Chennai"],
                    [75, 80, "Erode"],
                    [72, 100, "Coimbatore"],
                    [82, 120, "Trichy"],
                    [88, 155, "Madurai"],
                    [100, 185, "Tirunelveli"],
                  ].map(([x, y, name]) => (
                    <g key={String(name)}>
                      <circle cx={Number(x)} cy={Number(y)} r={5} fill="#F59E0B" />
                      <circle cx={Number(x)} cy={Number(y)} r={9} fill="#F59E0B" fillOpacity={0.25} />
                    </g>
                  ))}
                </svg>
                <p style={{ fontSize: "0.8rem", color: "#3b82f6", fontWeight: 600, marginTop: 8 }}>Tamil Nadu Coverage Map</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── INVESTMENT OPPORTUNITIES ── */}
      <section className="section section-alt" id="investment">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }} data-aos="fade-up">
            <div className="section-label">INVESTMENT OPPORTUNITIES</div>
            <h2 className="section-title">Wide Range of Properties</h2>
            <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
              Explore diverse property categories for the right investment that matches your goals.
            </p>
          </div>
          <div className="investment-grid">
            {PROPERTY_TYPES.map((p, i) => (
              <div key={p.label} className="invest-card" data-aos="zoom-in" data-aos-delay={i * 70}>
                <img src={p.img} alt={p.label} />
                <div className="invest-label">{p.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="section section-dark" id="why">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }} data-aos="fade-up">
            <div className="section-label">WHY CHOOSE US</div>
            <h2 className="section-title" style={{ color: "#fff" }}>The Tamilnadu Property Advantage</h2>
            <p style={{ color: "#94a3b8", fontSize: "0.95rem", maxWidth: 520, margin: "12px auto 0", lineHeight: 1.7 }}>
              We go beyond transactions — we build lasting relationships built on trust, transparency and results.
            </p>
          </div>
          <div className="why-grid">
            {WHY_CHOOSE.map((w, i) => (
              <div key={w.title} className="why-card" data-aos="fade-up" data-aos-delay={i * 80}>
                <div className="why-icon">{w.icon}</div>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLIENT JOURNEY ── */}
      <section className="section" id="journey">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }} data-aos="fade-up">
            <div className="section-label">OUR CLIENT JOURNEY</div>
            <h2 className="section-title">Simple Steps, Smooth Experience</h2>
            <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
              Our streamlined process makes buying, selling or investing in property hassle-free.
            </p>
          </div>
          <div className="journey-steps">
            {JOURNEY_STEPS.map((step, i) => (
              <div key={step.num} className="journey-step" data-aos="fade-up" data-aos-delay={i * 100}>
                <div className="step-circle">{step.icon}</div>
                <div className="step-num">{step.num}</div>
                <div className="step-title">{step.title}</div>
                <div className="step-desc">{step.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section section-alt" id="faq">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }} data-aos="fade-up">
            <div className="section-label">FAQ</div>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
              Have questions? We have answers. Here are the most common queries from our clients.
            </p>
          </div>
          <div className="faq-list" data-aos="fade-up">
            {FAQS.map((f, i) => (
              <FAQItem key={i} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section className="section" id="contact">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }} data-aos="fade-up">
            <div className="section-label">GET IN TOUCH</div>
            <h2 className="section-title">We Are Here to Help You</h2>
            <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
              Reach out to us for any property enquiry. Our team is ready to assist you.
            </p>
          </div>
          <div className="contact-grid">
            {/* Contact Info */}
            <div data-aos="fade-right">
              <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--navy)", marginBottom: 8 }}>Contact Information</h3>
              <p style={{ color: "var(--gray)", fontSize: "0.88rem", lineHeight: 1.7, marginBottom: 24 }}>
                We'd love to hear from you. Contact us via phone, WhatsApp, email, or visit our office in Tamil Nadu.
              </p>
              <div className="contact-info-items">
                <div className="contact-info-item">
                  <div className="contact-info-icon">📞</div>
                  <div>
                    <h4>Phone Number</h4>
                    <p>+91 12345 67890</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-icon">💬</div>
                  <div>
                    <h4>WhatsApp</h4>
                    <p>+91 12345 67890</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-icon">📧</div>
                  <div>
                    <h4>Email</h4>
                    <p>info@tamilnadupropertysolutions.com</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-icon">🌐</div>
                  <div>
                    <h4>Website</h4>
                    <p>www.tamilnadupropertysolutions.com</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-icon">📍</div>
                  <div>
                    <h4>Office Address</h4>
                    <p>Tamil Nadu, India</p>
                  </div>
                </div>
              </div>
              <div className="map-box">
                <span style={{ fontSize: 32 }}>📍</span>
                <span style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.88rem" }}>Tamilnadu Property Solutions</span>
                <span style={{ fontSize: "0.78rem" }}>Tamil Nadu, India</span>
              </div>
              <a href="https://wa.me/911234567890" className="btn-whatsapp" style={{ marginTop: 18, display: "inline-flex" }} target="_blank" rel="noreferrer">
                💬 Chat on WhatsApp
              </a>
            </div>

            {/* Contact Form */}
            <div data-aos="fade-left">
              <div className="contact-form">
                <h3>Send Us a Message</h3>
                <div className="form-group">
                  <input type="text" placeholder="Your Full Name" />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Email Address" />
                </div>
                <div className="form-group">
                  <input type="tel" placeholder="Phone Number" />
                </div>
                <div className="form-group">
                  <select>
                    <option value="">Select Service</option>
                    <option>Property Buying</option>
                    <option>Property Selling</option>
                    <option>Rental Assistance</option>
                    <option>Property Investment</option>
                    <option>Documentation Support</option>
                  </select>
                </div>
                <div className="form-group">
                  <textarea placeholder="Your Message" rows={4} />
                </div>
                <button className="btn-gold" style={{ width: "100%", justifyContent: "center", padding: "14px" }}>
                  Send Message →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, padding: "0 24px" }}>
          <p>© 2024 Tamilnadu Property Solutions. All Rights Reserved.</p>
          <p>
            <a href="tel:+911234567890">+91 12345 67890</a>
            {" · "}
            <a href="mailto:info@tamilnadupropertysolutions.com">info@tamilnadupropertysolutions.com</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
