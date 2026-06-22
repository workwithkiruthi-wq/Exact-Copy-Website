import { useEffect, useState } from "react";
import "./index.css";
import AOS from "aos";

/* ── WhatsApp form redirect helper ── */
function sendToWhatsApp(fields: Record<string, string>) {
  const phone = "911234567890";
  const lines = Object.entries(fields)
    .filter(([, v]) => v)
    .map(([k, v]) => `*${k}:* ${v}`);
  const msg = encodeURIComponent("New Property Enquiry\n\n" + lines.join("\n"));
  window.open(`https://wa.me/${phone}?text=${msg}`, "_blank", "noreferrer");
}

/* ── SVG Icons (accessible, consistent across OS) ── */
const Icons = {
  Home: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  Handshake: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M20.42 4.58a5.4 5.4 0 00-7.65 0l-.77.78-.77-.78a5.4 5.4 0 00-7.65 7.65l.77.79L12 21l7.65-7.65.77-.79a5.4 5.4 0 000-7.65z" strokeWidth={1.5}/><path d="M8 10l2 2 4-4" strokeWidth={2}/></svg>,
  Key: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="7.5" cy="15.5" r="5.5"/><path d="M21 2l-9.6 9.6"/><path d="M15.5 7.5l3 3L22 7l-3-3"/></svg>,
  TrendingUp: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  FileText: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  Shield: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Eye: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  Users: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
  Headphones: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0118 0v6"/><path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3z"/><path d="M3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z"/></svg>,
  ClipboardCheck: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1" ry="1"/><path d="M9 12l2 2 4-4"/></svg>,
  Star: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  MessageCircle: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
  Search: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  MapPin: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  CheckCircle: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
  Phone: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 01.1 3.18 2 2 0 012.18 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 8.1a16 16 0 006 6l.62-.62a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>,
  Mail: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  Globe: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>,
  AlertTriangle: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  WhatsApp: () => <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>,
};

const FAQS = [
  { q: "What types of properties does Tamilnadu Property Solutions deal in?", a: "We deal in a wide range of properties including residential plots, villas, apartments, commercial spaces, and farmland across Tamil Nadu." },
  { q: "How do I start the process of buying a property?", a: "Simply contact us via phone, WhatsApp, or fill out our enquiry form. Our team will schedule a consultation to understand your requirements and suggest the best options." },
  { q: "Are all the properties legally verified?", a: "Yes. Every property listed with us undergoes thorough legal verification including title deeds, encumbrance certificates, and RERA compliance checks." },
  { q: "Do you assist with home loans and documentation?", a: "Yes, we provide end-to-end support including guidance on home loans, legal documentation, registration, and post-purchase formalities." },
  { q: "Which areas in Tamil Nadu do you serve?", a: "We operate across Chennai, Coimbatore, Madurai, Trichy, Salem, Erode, Tiruppur, Hosur, Karur, and Namakkal — and continue to expand." },
  { q: "Can I sell my property through Tamilnadu Property Solutions?", a: "Absolutely. We offer professional property selling services with market valuation, buyer reach, and negotiation support to help you get the best price." },
];

const SERVICES = [
  { Icon: Icons.Home, title: "Property Buying", desc: "Find the perfect property that suits your needs and budget with expert guidance." },
  { Icon: Icons.Handshake, title: "Property Selling", desc: "Get the best value for your property with our expert marketing and reach." },
  { Icon: Icons.Key, title: "Rental Assistance", desc: "We help you find the right rental property with ease and reliability." },
  { Icon: Icons.TrendingUp, title: "Property Investment", desc: "Smart investment options for long-term growth and high returns." },
  { Icon: Icons.FileText, title: "Documentation Support", desc: "End-to-end support for hassle-free documentation and registration." },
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
  { Icon: Icons.Shield, title: "Verified & Clear Titles", desc: "All properties are verified for safe and legally compliant investment decisions." },
  { Icon: Icons.Eye, title: "Transparent Process", desc: "We believe in complete transparency at every step of the transaction." },
  { Icon: Icons.Users, title: "Expert Guidance", desc: "Our experienced team guides you to make the most informed decisions." },
  { Icon: Icons.Headphones, title: "End-to-End Support", desc: "From property selection to registration, we are with you all the way." },
  { Icon: Icons.ClipboardCheck, title: "Clear Documentation", desc: "We ensure all legal documents are accurate, verified, and compliant." },
  { Icon: Icons.Star, title: "Trusted by Clients", desc: "Families across Tamil Nadu have trusted us for their property needs." },
];

const JOURNEY_STEPS = [
  { num: "01", Icon: Icons.MessageCircle, title: "Consultation", desc: "Understand your needs and preferences" },
  { num: "02", Icon: Icons.Search, title: "Property Selection", desc: "We suggest the best-matched options" },
  { num: "03", Icon: Icons.MapPin, title: "Site Visit", desc: "Visit and ensure it's the right fit" },
  { num: "04", Icon: Icons.FileText, title: "Documentation", desc: "We handle all paperwork smoothly" },
  { num: "05", Icon: Icons.CheckCircle, title: "Registration", desc: "Complete registration and ownership" },
];

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Areas We Serve", href: "#areas" },
  { label: "Investment", href: "#investment" },
  { label: "Why Choose Us", href: "#why" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

/* ── FAQ Item ── */
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = q.slice(0, 20).replace(/\s/g, "-").toLowerCase();
  return (
    <div className={`faq-item${open ? " open" : ""}`}>
      <button
        className="faq-question"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={`faq-answer-${id}`}
        id={`faq-btn-${id}`}
      >
        <span>{q}</span>
        <span className="faq-icon" aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      <div
        className="faq-answer"
        id={`faq-answer-${id}`}
        role="region"
        aria-labelledby={`faq-btn-${id}`}
      >
        {a}
      </div>
    </div>
  );
}

/* ── Hero Enquiry Form ── */
function HeroForm() {
  const [form, setForm] = useState({ Name: "", Phone: "", Email: "", "Property Type": "", City: "", Budget: "" });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.Name || !form.Phone) return;
    sendToWhatsApp(form);
  };

  return (
    <form className="hero-form fade-up delay-2" onSubmit={handleSubmit} noValidate>
      <h3>Property Enquiry</h3>
      <p>Get a free consultation — we'll call you back</p>

      <div className="form-group">
        <label htmlFor="h-name">Full Name <span className="req" aria-label="required">*</span></label>
        <input id="h-name" type="text" placeholder="Your full name" required value={form.Name} onChange={set("Name")} autoComplete="name" />
      </div>
      <div className="form-group">
        <label htmlFor="h-phone">Phone Number <span className="req" aria-label="required">*</span></label>
        <input id="h-phone" type="tel" placeholder="+91 XXXXX XXXXX" required value={form.Phone} onChange={set("Phone")} autoComplete="tel" />
      </div>
      <div className="form-group">
        <label htmlFor="h-email">Email Address</label>
        <input id="h-email" type="email" placeholder="your@email.com" value={form.Email} onChange={set("Email")} autoComplete="email" />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="h-type">Property Type</label>
          <select id="h-type" value={form["Property Type"]} onChange={set("Property Type")}>
            <option value="">Select type</option>
            <option>Residential Plot</option>
            <option>Villa</option>
            <option>Apartment</option>
            <option>Commercial Property</option>
            <option>Farmland</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="h-city">Preferred City</label>
          <select id="h-city" value={form.City} onChange={set("City")}>
            <option value="">Select city</option>
            {AREAS.map(a => <option key={a}>{a}</option>)}
          </select>
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="h-budget">Budget Range</label>
        <select id="h-budget" value={form.Budget} onChange={set("Budget")}>
          <option value="">Select budget</option>
          <option>Under ₹25 Lakhs</option>
          <option>₹25 – ₹50 Lakhs</option>
          <option>₹50 Lakhs – ₹1 Crore</option>
          <option>₹1 Crore – ₹2 Crore</option>
          <option>Above ₹2 Crore</option>
        </select>
      </div>
      <button type="submit" className="btn-gold" style={{ width: "100%", justifyContent: "center" }}>
        <span aria-hidden="true">💬</span> Submit via WhatsApp
      </button>
    </form>
  );
}

/* ── Contact Form ── */
function ContactForm() {
  const [form, setForm] = useState({ Name: "", Email: "", Phone: "", Service: "", Budget: "", Message: "" });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.Name || !form.Phone) return;
    sendToWhatsApp(form);
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="contact-form">
      <h3>Send Us a Message</h3>
      {sent && (
        <div style={{ background: "#dcfce7", border: "1.5px solid #86efac", borderRadius: 8, padding: "12px 16px", marginBottom: 16, fontSize: "0.85rem", color: "#166534", fontWeight: 600 }}>
          ✅ Opening WhatsApp with your details. We'll respond shortly!
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="c-name">Full Name <span className="req" aria-label="required">*</span></label>
            <input id="c-name" type="text" placeholder="Your name" required value={form.Name} onChange={set("Name")} autoComplete="name" />
          </div>
          <div className="form-group">
            <label htmlFor="c-phone">Phone <span className="req" aria-label="required">*</span></label>
            <input id="c-phone" type="tel" placeholder="+91 XXXXX XXXXX" required value={form.Phone} onChange={set("Phone")} autoComplete="tel" />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="c-email">Email Address</label>
          <input id="c-email" type="email" placeholder="your@email.com" value={form.Email} onChange={set("Email")} autoComplete="email" />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="c-service">Service Needed</label>
            <select id="c-service" value={form.Service} onChange={set("Service")}>
              <option value="">Select service</option>
              <option>Property Buying</option>
              <option>Property Selling</option>
              <option>Rental Assistance</option>
              <option>Property Investment</option>
              <option>Documentation Support</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="c-budget">Budget Range</label>
            <select id="c-budget" value={form.Budget} onChange={set("Budget")}>
              <option value="">Select budget</option>
              <option>Under ₹25 Lakhs</option>
              <option>₹25 – ₹50 Lakhs</option>
              <option>₹50 Lakhs – ₹1 Crore</option>
              <option>₹1 Crore – ₹2 Crore</option>
              <option>Above ₹2 Crore</option>
            </select>
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="c-msg">Your Message</label>
          <textarea id="c-msg" placeholder="Tell us about your property requirement..." rows={4} value={form.Message} onChange={set("Message")} />
        </div>
        <button type="submit" className="btn-gold" style={{ width: "100%", justifyContent: "center", padding: "14px" }}>
          <span aria-hidden="true">💬</span> Send via WhatsApp
        </button>
        <p style={{ fontSize: "0.73rem", color: "#94a3b8", textAlign: "center", marginTop: 10 }}>
          Your details will be sent securely via WhatsApp.
        </p>
      </form>
    </div>
  );
}

/* ── Main App ── */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 700, once: true, offset: 60 });
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div>
      {/* Skip to content */}
      <a href="#main-content" className="skip-link">Skip to main content</a>

      {/* WhatsApp Float */}
      <a
        href="https://wa.me/911234567890"
        className="whatsapp-float"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="Chat on WhatsApp"
      >
        <Icons.WhatsApp />
      </a>

      {/* ── NAVBAR ── */}
      <header className="navbar" id="home">
        <div className="navbar-inner">
          <a href="#home" className="logo" aria-label="Tamilnadu Property Solutions — Home">
            <div className="logo-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22" fill="none" stroke="white" strokeWidth="2"/></svg>
            </div>
            <div>
              <div className="logo-text-top">TAMILNADU</div>
              <div className="logo-text-sub">PROPERTY SOLUTIONS</div>
            </div>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            {NAV_LINKS.map(l => (
              <a key={l.label} href={l.href} className="nav-link">{l.label}</a>
            ))}
            <a href="tel:+911234567890" className="nav-phone" aria-label="Call us at +91 12345 67890">
              <span aria-hidden="true"><Icons.Phone /></span> +91 12345 67890
            </a>
          </nav>

          <button
            className={`hamburger${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      <nav
        id="mobile-nav"
        className={`mobile-nav${menuOpen ? " open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map(l => (
          <a key={l.label} href={l.href} className="mobile-nav-link" onClick={closeMenu}>{l.label}</a>
        ))}
        <a href="tel:+911234567890" className="mobile-nav-phone" onClick={closeMenu}>
          <span aria-hidden="true">📞 </span>+91 12345 67890
        </a>
        <a href="https://wa.me/911234567890" className="btn-whatsapp" target="_blank" rel="noreferrer" style={{ justifyContent: "center", marginTop: 8 }}>
          WhatsApp Us
        </a>
      </nav>

      <main id="main-content">

        {/* ── HERO ── */}
        <section className="hero" aria-label="Hero">
          <div className="hero-bg" role="img" aria-label="Modern Tamil Nadu real estate" />
          <div className="hero-overlay" aria-hidden="true" />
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
                <a href="tel:+911234567890" className="btn-outline-white" aria-label="Call us now">
                  <span aria-hidden="true"><Icons.Phone /></span> Call Now
                </a>
                <a href="https://wa.me/911234567890" className="btn-whatsapp" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
                  <span aria-hidden="true"><Icons.WhatsApp /></span> WhatsApp
                </a>
              </div>
            </div>
            <HeroForm />
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section className="section" id="about" aria-labelledby="about-heading">
          <div className="container">
            <div className="about-grid">
              <div data-aos="fade-right">
                <div className="about-image">
                  <img
                    src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=700&h=500&fit=crop"
                    alt="Tamilnadu Property Solutions office and team"
                    width={700} height={500} loading="lazy"
                  />
                </div>
              </div>
              <div data-aos="fade-left">
                <div className="section-label">ABOUT US</div>
                <h2 className="section-title" id="about-heading">Building Trust,<br />Delivering Value</h2>
                <p className="section-subtitle">
                  We are a Tamil Nadu based real estate company committed to providing transparent, reliable and customer-focused property solutions. Whether you are looking to buy your dream home, invest in land, or sell your property, we are here to make the journey smooth and successful.
                </p>
                <div className="about-mission">
                  <div className="about-card">
                    <h4>Our Mission</h4>
                    <p>To make property transactions transparent, simple, and trustworthy for every client across Tamil Nadu.</p>
                  </div>
                  <div className="about-card">
                    <h4>Our Vision</h4>
                    <p>To be Tamil Nadu's most trusted real estate partner, known for integrity and client-first service.</p>
                  </div>
                </div>
                <a href="#contact" className="btn-gold" style={{ marginTop: 28, display: "inline-flex" }}>Contact Us</a>
              </div>
            </div>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section className="section section-alt" id="services" aria-labelledby="services-heading">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: 48 }} data-aos="fade-up">
              <div className="section-label">OUR SERVICES</div>
              <h2 className="section-title" id="services-heading" style={{ margin: "0 auto" }}>What We Offer</h2>
              <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
                Comprehensive real estate services tailored to your property goals across Tamil Nadu.
              </p>
            </div>
            <div className="services-grid">
              {SERVICES.map((s, i) => (
                <div key={s.title} className="service-card" data-aos="fade-up" data-aos-delay={i * 80}>
                  <div className="service-icon" aria-hidden="true"><s.Icon /></div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── AREAS ── */}
        <section className="section" id="areas" aria-labelledby="areas-heading">
          <div className="container">
            <div className="areas-layout">
              <div data-aos="fade-right">
                <div className="section-label">AREAS WE SERVE</div>
                <h2 className="section-title" id="areas-heading">Across Tamil Nadu</h2>
                <p className="section-subtitle" style={{ marginBottom: 28 }}>
                  We serve major cities and growing corridors across Tamil Nadu with local expertise and on-ground support.
                </p>
                <ul className="areas-list" aria-label="Cities we serve">
                  {AREAS.map(area => (
                    <li key={area} className="area-item">
                      <span className="area-dot" aria-hidden="true" />
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
              <div data-aos="fade-left">
                <div className="tn-map" role="img" aria-label="Map of Tamil Nadu showing our service areas">
                  <svg viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 180 }} aria-hidden="true">
                    <title>Tamil Nadu coverage map</title>
                    <path d="M80 10 L120 8 L145 30 L155 60 L150 90 L160 120 L155 150 L145 175 L130 200 L110 230 L95 260 L85 280 L75 260 L65 235 L55 200 L48 170 L45 140 L50 110 L48 80 L55 55 L65 30 Z"
                      fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2"/>
                    {[[90,40,"Chennai"],[75,80,"Erode"],[72,100,"Coimbatore"],[82,120,"Trichy"],[88,155,"Madurai"],[105,195,"Tirunelveli"]].map(([x,y,n]) => (
                      <g key={String(n)}>
                        <circle cx={Number(x)} cy={Number(y)} r={5} fill="#F59E0B"/>
                        <circle cx={Number(x)} cy={Number(y)} r={9} fill="#F59E0B" fillOpacity={0.25}/>
                      </g>
                    ))}
                  </svg>
                  <p style={{ fontSize: "0.8rem", color: "#1d4ed8", fontWeight: 700, marginTop: 8 }}>Tamil Nadu — Cities We Cover</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── INVESTMENT ── */}
        <section className="section section-alt" id="investment" aria-labelledby="investment-heading">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: 48 }} data-aos="fade-up">
              <div className="section-label">INVESTMENT OPPORTUNITIES</div>
              <h2 className="section-title" id="investment-heading">Wide Range of Properties</h2>
              <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
                Explore diverse property categories for the right investment that matches your goals.
              </p>
            </div>
            <div className="investment-grid">
              {PROPERTY_TYPES.map((p, i) => (
                <div key={p.label} className="invest-card" data-aos="zoom-in" data-aos-delay={i * 70}>
                  <img src={p.img} alt={p.label + " in Tamil Nadu"} width={300} height={200} loading="lazy" />
                  <div className="invest-label">{p.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHY CHOOSE ── */}
        <section className="section section-dark" id="why" aria-labelledby="why-heading">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: 48 }} data-aos="fade-up">
              <div className="section-label">WHY CHOOSE US</div>
              <h2 className="section-title" id="why-heading" style={{ color: "#fff" }}>The Tamilnadu Property Advantage</h2>
              <p style={{ color: "#94a3b8", fontSize: "0.95rem", maxWidth: 520, margin: "12px auto 0", lineHeight: 1.7 }}>
                We go beyond transactions — we build lasting relationships built on trust, transparency and results.
              </p>
            </div>
            <div className="why-grid">
              {WHY_CHOOSE.map((w, i) => (
                <div key={w.title} className="why-card" data-aos="fade-up" data-aos-delay={i * 80}>
                  <div className="why-icon" aria-hidden="true"><w.Icon /></div>
                  <h3>{w.title}</h3>
                  <p>{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CLIENT JOURNEY ── */}
        <section className="section" id="journey" aria-labelledby="journey-heading">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: 48 }} data-aos="fade-up">
              <div className="section-label">OUR CLIENT JOURNEY</div>
              <h2 className="section-title" id="journey-heading">Simple Steps, Smooth Experience</h2>
              <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
                Our streamlined process makes buying, selling or investing in property hassle-free.
              </p>
            </div>
            <ol className="journey-steps" aria-label="Our 5-step client journey">
              {JOURNEY_STEPS.map((step, i) => (
                <li key={step.num} className="journey-step" data-aos="fade-up" data-aos-delay={i * 100}>
                  <div className="step-circle" aria-hidden="true"><step.Icon /></div>
                  <div className="step-num">STEP {step.num}</div>
                  <div className="step-title">{step.title}</div>
                  <div className="step-desc">{step.desc}</div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="section section-alt" id="faq" aria-labelledby="faq-heading">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: 48 }} data-aos="fade-up">
              <div className="section-label">FAQ</div>
              <h2 className="section-title" id="faq-heading">Frequently Asked Questions</h2>
              <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
                Have questions? We have answers. Here are the most common queries from our clients.
              </p>
            </div>

            {/* RERA Notice */}
            <div className="rera-banner" role="note" data-aos="fade-up">
              <span aria-hidden="true"><Icons.AlertTriangle /></span>
              <span>
                <strong>RERA Notice:</strong> Please update your RERA Registration Number here before client delivery. Under India's Real Estate (Regulation and Development) Act 2016, this is legally mandatory for all property agents and companies operating in Tamil Nadu (TNRERA).
              </span>
            </div>

            <div className="faq-list" data-aos="fade-up">
              {FAQS.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section className="section" id="contact" aria-labelledby="contact-heading">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: 48 }} data-aos="fade-up">
              <div className="section-label">GET IN TOUCH</div>
              <h2 className="section-title" id="contact-heading">We Are Here to Help You</h2>
              <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
                Reach out to us for any property enquiry. Our team is ready to assist you.
              </p>
            </div>
            <div className="contact-grid">
              <div data-aos="fade-right">
                <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--navy)", marginBottom: 8 }}>Contact Information</h3>
                <p style={{ color: "var(--gray)", fontSize: "0.88rem", lineHeight: 1.7 }}>
                  Contact us via phone, WhatsApp, email or visit our office.
                </p>
                <address style={{ fontStyle: "normal" }}>
                  <div className="contact-info-items">
                    <div className="contact-info-item">
                      <div className="contact-info-icon" aria-hidden="true"><Icons.Phone /></div>
                      <div>
                        <h4>Phone</h4>
                        <p><a href="tel:+911234567890">+91 12345 67890</a></p>
                      </div>
                    </div>
                    <div className="contact-info-item">
                      <div className="contact-info-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
                      </div>
                      <div>
                        <h4>WhatsApp</h4>
                        <p><a href="https://wa.me/911234567890" target="_blank" rel="noreferrer">+91 12345 67890</a></p>
                      </div>
                    </div>
                    <div className="contact-info-item">
                      <div className="contact-info-icon" aria-hidden="true"><Icons.Mail /></div>
                      <div>
                        <h4>Email</h4>
                        <p><a href="mailto:info@tamilnadupropertysolutions.com">info@tamilnadupropertysolutions.com</a></p>
                      </div>
                    </div>
                    <div className="contact-info-item">
                      <div className="contact-info-icon" aria-hidden="true"><Icons.Globe /></div>
                      <div>
                        <h4>Website</h4>
                        <p><a href="https://www.tamilnadupropertysolutions.com" target="_blank" rel="noreferrer">www.tamilnadupropertysolutions.com</a></p>
                      </div>
                    </div>
                    <div className="contact-info-item">
                      <div className="contact-info-icon" aria-hidden="true"><Icons.MapPin /></div>
                      <div>
                        <h4>Office Location</h4>
                        <p>Tamil Nadu, India</p>
                      </div>
                    </div>
                  </div>
                </address>
                <div className="map-embed" aria-label="Google Map showing Tamil Nadu">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d80.2707!3d13.0827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1699999999999"
                    title="Tamil Nadu location on Google Maps"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <a href="https://wa.me/911234567890" className="btn-whatsapp" style={{ marginTop: 18, display: "inline-flex" }} target="_blank" rel="noreferrer">
                  <span aria-hidden="true"><Icons.WhatsApp /></span> Chat on WhatsApp
                </a>
              </div>
              <div data-aos="fade-left">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <h3>Tamilnadu Property Solutions</h3>
            <p>Your trusted real estate partner for buying, selling and investing in properties across Tamil Nadu with transparency and confidence.</p>
            <div className="social-links" aria-label="Follow us on social media">
              <a href="#" className="social-link" aria-label="Facebook">FB</a>
              <a href="#" className="social-link" aria-label="Instagram">IG</a>
              <a href="#" className="social-link" aria-label="LinkedIn">LI</a>
              <a href="#" className="social-link" aria-label="YouTube">YT</a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              {NAV_LINKS.map(l => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {SERVICES.map(s => <li key={s.title}><a href="#services">{s.title}</a></li>)}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+911234567890">+91 12345 67890</a></li>
              <li><a href="https://wa.me/911234567890" target="_blank" rel="noreferrer">WhatsApp Us</a></li>
              <li><a href="mailto:info@tamilnadupropertysolutions.com">Email Us</a></li>
              <li><a href="#areas">Areas We Serve</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Tamilnadu Property Solutions. All Rights Reserved.</p>
          <p>
            <a href="#">Privacy Policy</a>
            {" · "}
            <a href="#">Terms of Service</a>
            {" · "}
            <a href="#">RERA Registration</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
