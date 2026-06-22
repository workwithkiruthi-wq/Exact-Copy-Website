import "./index.css";
import { Phone, Mail, Globe, MapPin, MessageSquare, Search, Eye, FileText, Home as HomeIcon, CheckCircle, ArrowRight } from "lucide-react";

const NAV_LINKS = ["Home", "About Us", "Services", "Areas We Serve", "Investment Opportunities", "Why Choose Us", "Contact Us"];

const SERVICES = [
  { icon: "🏠", title: "Property Buying", desc: "Find the perfect property that suits your needs and budget." },
  { icon: "🤝", title: "Property Selling", desc: "Get the best value for your property with our expert marketing." },
  { icon: "🔑", title: "Rental Assistance", desc: "We help you find the right rental property with ease." },
  { icon: "📈", title: "Property Investment", desc: "Smart investment options for long-term growth and high returns." },
  { icon: "📄", title: "Documentation Support", desc: "End-to-end support for hassle-free documentation and registration." },
];

const AREAS = ["Chennai", "Coimbatore", "Madurai", "Trichy", "Salem", "Erode", "Tiruppur", "Hosur", "Karur", "Namakkal"];

const PROPERTY_TYPES = [
  { img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=200&h=130&fit=crop", label: "Residential Plots" },
  { img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=200&h=130&fit=crop", label: "Villas" },
  { img: "https://images.unsplash.com/photo-1515263487990-61b07816b324?w=200&h=130&fit=crop", label: "Apartments" },
  { img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=200&h=130&fit=crop", label: "Commercial Properties" },
  { img: "https://images.unsplash.com/photo-1500076656116-558758c991c1?w=200&h=130&fit=crop", label: "Farmland Investments" },
];

const WHY_CHOOSE = [
  { icon: "🛡️", title: "Verified & Clear Titles", desc: "All properties are verified for a safe and secure investment." },
  { icon: "👁️", title: "Transparent Process", desc: "We believe in complete transparency at every step." },
  { icon: "👤", title: "Expert Guidance", desc: "Our experienced team guides you to make the right decisions." },
  { icon: "🎧", title: "End-to-End Support", desc: "From property selection to registration, we are with you all the way." },
];

const JOURNEY_STEPS = [
  { num: "1", icon: <MessageSquare size={28} />, title: "Consultation", desc: "Understand your needs and preferences" },
  { num: "2", icon: <Search size={28} />, title: "Property Selection", desc: "We suggest the best options" },
  { num: "3", icon: <MapPin size={28} />, title: "Site Visit", desc: "Visit the property and ensure it's the right fit" },
  { num: "4", icon: <FileText size={28} />, title: "Documentation", desc: "We handle all the paperwork smoothly" },
  { num: "5", icon: <HomeIcon size={28} />, title: "Registration", desc: "Complete registration and ownership" },
];

const TESTIMONIALS = [
  { quote: "Excellent service and professional approach. They helped me find the perfect plot for my dream home.", name: "Ramesh K.", location: "Coimbatore" },
  { quote: "Very transparent and trustworthy team. They guided us throughout the buying process smoothly.", name: "Priya S.", location: "Chennai" },
  { quote: "Great experience! From site visit to registration, everything was handled very professionally.", name: "Arun M.", location: "Trichy" },
];

export default function App() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: "#1a1a2e" }}>
      {/* NAVBAR */}
      <header style={{ background: "#fff", borderBottom: "1px solid #eee", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 44, height: 44, background: "#c8952a", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🏡</div>
            <div style={{ lineHeight: 1.2 }}>
              <div style={{ fontWeight: 800, fontSize: "0.95rem", color: "#1a1a2e", letterSpacing: 0.5 }}>TAMILNADU</div>
              <div style={{ fontWeight: 700, fontSize: "0.7rem", color: "#c8952a", letterSpacing: 1 }}>PROPERTY SOLUTIONS</div>
            </div>
          </div>
          {/* Nav links */}
          <nav style={{ display: "flex", gap: 20, alignItems: "center" }}>
            {NAV_LINKS.map(link => (
              <a key={link} href="#" style={{ color: "#1a1a2e", fontSize: "0.8rem", fontWeight: 500, textDecoration: "none", whiteSpace: "nowrap" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#c8952a")}
                onMouseLeave={e => (e.currentTarget.style.color = "#1a1a2e")}>
                {link}
              </a>
            ))}
            <a href="tel:+911234567890" style={{ background: "#1a1a2e", color: "#fff", padding: "8px 14px", borderRadius: 6, fontSize: "0.8rem", fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 6 }}>
              <Phone size={13} /> +91 12345 67890
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 60%)", minHeight: 460, display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "55%", background: "url(https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=500&fit=crop) center/cover no-repeat", opacity: 0.85 }} />
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "55%", background: "linear-gradient(to right, #1a1a2e 0%, transparent 40%)" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 20px", position: "relative", zIndex: 2, width: "100%" }}>
          <div style={{ maxWidth: 520 }}>
            <h1 style={{ fontSize: "2.6rem", fontWeight: 800, color: "#fff", lineHeight: 1.2, marginBottom: 16 }}>
              Your Trusted<br />
              <span style={{ color: "#c8952a" }}>Real Estate Partner</span><br />
              in Tamil Nadu
            </h1>
            <p style={{ color: "#ccc", fontSize: "1rem", lineHeight: 1.6, marginBottom: 32, maxWidth: 420 }}>
              Helping you buy, sell, and invest in premium properties across Tamil Nadu with confidence and transparency.
            </p>
            <div style={{ display: "flex", gap: 14 }}>
              <button style={{ background: "#c8952a", color: "#fff", border: "none", padding: "13px 28px", borderRadius: 6, fontWeight: 700, fontSize: "0.95rem", cursor: "pointer" }}>
                Get in Touch
              </button>
              <button style={{ background: "transparent", color: "#fff", border: "2px solid #fff", padding: "13px 28px", borderRadius: 6, fontWeight: 700, fontSize: "0.95rem", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                <Phone size={15} /> Call Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT + SERVICES */}
      <section style={{ background: "#fff", padding: "60px 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.8fr", gap: 60 }}>
          {/* About */}
          <div>
            <div style={{ color: "#c8952a", fontWeight: 700, fontSize: "0.8rem", letterSpacing: 1, marginBottom: 10, textTransform: "uppercase" }}>ABOUT US</div>
            <h2 style={{ fontSize: "1.7rem", fontWeight: 800, marginBottom: 16, lineHeight: 1.3 }}>Building Trust,<br />Delivering Value</h2>
            <p style={{ color: "#555", lineHeight: 1.7, marginBottom: 12, fontSize: "0.9rem" }}>
              We are a Tamil Nadu based real estate company committed to providing transparent, reliable and customer-focused property solutions.
            </p>
            <p style={{ color: "#555", lineHeight: 1.7, marginBottom: 24, fontSize: "0.9rem" }}>
              Whether you are looking to buy your dream home, invest in land, or sell your property, we are here to make the journey smooth and successful.
            </p>
            <button style={{ background: "#1a1a2e", color: "#fff", border: "none", padding: "10px 22px", borderRadius: 6, fontWeight: 600, fontSize: "0.85rem", cursor: "pointer" }}>
              Learn More
            </button>
          </div>
          {/* Services */}
          <div>
            <div style={{ color: "#c8952a", fontWeight: 700, fontSize: "0.8rem", letterSpacing: 1, marginBottom: 20, textTransform: "uppercase" }}>OUR SERVICES</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }}>
              {SERVICES.map(s => (
                <div key={s.title} style={{ textAlign: "center" }}>
                  <div style={{ width: 52, height: 52, background: "#f5f0e8", borderRadius: "50%", margin: "0 auto 10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{s.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: "0.8rem", marginBottom: 6, color: "#1a1a2e" }}>{s.title}</div>
                  <div style={{ fontSize: "0.72rem", color: "#666", lineHeight: 1.5 }}>{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AREAS + INVESTMENT */}
      <section style={{ background: "#fafafa", padding: "60px 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 60 }}>
          {/* Areas */}
          <div>
            <div style={{ color: "#c8952a", fontWeight: 700, fontSize: "0.8rem", letterSpacing: 1, marginBottom: 10, textTransform: "uppercase" }}>AREAS WE SERVE</div>
            <h2 style={{ fontSize: "1.7rem", fontWeight: 800, marginBottom: 24 }}>Across Tamil Nadu</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, marginBottom: 20 }}>
              {AREAS.map(area => (
                <div key={area} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", fontSize: "0.9rem", color: "#333" }}>
                  <MapPin size={14} style={{ color: "#c8952a", flexShrink: 0 }} /> {area}
                </div>
              ))}
            </div>
            {/* Tamil Nadu map placeholder */}
            <div style={{ width: 160, height: 180, background: "#e8e8f0", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", color: "#888", marginTop: 10 }}>
              🗺️ Tamil Nadu Map
            </div>
          </div>
          {/* Investment */}
          <div>
            <div style={{ color: "#c8952a", fontWeight: 700, fontSize: "0.8rem", letterSpacing: 1, marginBottom: 10, textTransform: "uppercase" }}>INVESTMENT OPPORTUNITIES</div>
            <h2 style={{ fontSize: "1.7rem", fontWeight: 800, marginBottom: 24 }}>Wide Range of Properties</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
              {PROPERTY_TYPES.map(p => (
                <div key={p.label} style={{ textAlign: "center" }}>
                  <img src={p.img} alt={p.label} style={{ width: "100%", height: 80, objectFit: "cover", borderRadius: 6, marginBottom: 6 }} />
                  <div style={{ fontSize: "0.72rem", fontWeight: 600, color: "#1a1a2e", lineHeight: 1.3 }}>{p.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US + CLIENT JOURNEY */}
      <section style={{ background: "#fff", padding: "60px 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, marginBottom: 60 }}>
            {/* Why Choose */}
            <div>
              <div style={{ color: "#c8952a", fontWeight: 700, fontSize: "0.8rem", letterSpacing: 1, marginBottom: 20, textTransform: "uppercase" }}>WHY CHOOSE US</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                {WHY_CHOOSE.map(w => (
                  <div key={w.title} style={{ display: "flex", gap: 12 }}>
                    <div style={{ fontSize: 24, flexShrink: 0, marginTop: 2 }}>{w.icon}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "0.85rem", marginBottom: 4, color: "#1a1a2e" }}>{w.title}</div>
                      <div style={{ fontSize: "0.78rem", color: "#666", lineHeight: 1.5 }}>{w.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Client Journey */}
            <div>
              <div style={{ color: "#c8952a", fontWeight: 700, fontSize: "0.8rem", letterSpacing: 1, marginBottom: 10, textTransform: "uppercase" }}>OUR CLIENT JOURNEY</div>
              <h2 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: 30 }}>Simple Steps, Smooth Experience</h2>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 0 }}>
                {JOURNEY_STEPS.map((step, i) => (
                  <div key={step.num} style={{ display: "flex", alignItems: "flex-start" }}>
                    <div style={{ textAlign: "center", width: 90 }}>
                      <div style={{ width: 50, height: 50, borderRadius: "50%", border: "2px solid #c8952a", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 6px", color: "#c8952a" }}>
                        {step.icon}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: "0.7rem", color: "#c8952a", marginBottom: 4 }}>{step.num}</div>
                      <div style={{ fontWeight: 700, fontSize: "0.75rem", color: "#1a1a2e", marginBottom: 4 }}>{step.title}</div>
                      <div style={{ fontSize: "0.65rem", color: "#666", lineHeight: 1.4 }}>{step.desc}</div>
                    </div>
                    {i < JOURNEY_STEPS.length - 1 && (
                      <div style={{ marginTop: 20, color: "#c8952a", flexShrink: 0 }}><ArrowRight size={18} /></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ background: "#f5f0e8", padding: "60px 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ color: "#c8952a", fontWeight: 700, fontSize: "0.8rem", letterSpacing: 1, marginBottom: 10, textTransform: "uppercase" }}>WHAT OUR CLIENTS SAY</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {TESTIMONIALS.map(t => (
              <div key={t.name} style={{ background: "#fff", borderRadius: 10, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
                <div style={{ fontSize: 28, color: "#c8952a", marginBottom: 12, fontFamily: "Georgia, serif" }}>"</div>
                <p style={{ color: "#444", fontSize: "0.87rem", lineHeight: 1.7, marginBottom: 20 }}>{t.quote}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12, borderTop: "1px solid #eee", paddingTop: 16 }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#e8e8f0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>👤</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.85rem", color: "#1a1a2e" }}>{t.name}</div>
                    <div style={{ fontSize: "0.75rem", color: "#888" }}>{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / GET IN TOUCH */}
      <section style={{ background: "#fff", padding: "60px 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 40 }}>
          {/* Contact Info */}
          <div>
            <div style={{ color: "#c8952a", fontWeight: 700, fontSize: "0.8rem", letterSpacing: 1, marginBottom: 10, textTransform: "uppercase" }}>GET IN TOUCH</div>
            <h2 style={{ fontSize: "1.7rem", fontWeight: 800, marginBottom: 24 }}>We Are Here to Help You</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, background: "#f5f0e8", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}><Phone size={16} style={{ color: "#c8952a" }} /></div>
                <span style={{ fontSize: "0.9rem", color: "#333" }}>+91 12345 67890</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, background: "#f5f0e8", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}><Mail size={16} style={{ color: "#c8952a" }} /></div>
                <span style={{ fontSize: "0.9rem", color: "#333" }}>info@tamilnadupropertysolutions.com</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, background: "#f5f0e8", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}><Globe size={16} style={{ color: "#c8952a" }} /></div>
                <span style={{ fontSize: "0.9rem", color: "#333" }}>www.tamilnadupropertysolutions.com</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, background: "#f5f0e8", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}><MapPin size={16} style={{ color: "#c8952a" }} /></div>
                <span style={{ fontSize: "0.9rem", color: "#333" }}>Tamil Nadu, India</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form style={{ display: "flex", flexDirection: "column", gap: 14, paddingTop: 50 }}>
              {["Your Name", "Your Email", "Your Phone"].map(ph => (
                <input key={ph} type="text" placeholder={ph} style={{ width: "100%", padding: "12px 14px", border: "1px solid #ddd", borderRadius: 6, fontSize: "0.88rem", outline: "none" }} />
              ))}
              <textarea placeholder="Your Message" rows={4} style={{ width: "100%", padding: "12px 14px", border: "1px solid #ddd", borderRadius: 6, fontSize: "0.88rem", outline: "none", resize: "none" }} />
              <button type="submit" style={{ background: "#c8952a", color: "#fff", border: "none", padding: "13px", borderRadius: 6, fontWeight: 700, fontSize: "0.95rem", cursor: "pointer", width: "100%" }}>
                Send Message
              </button>
            </form>
          </div>

          {/* Map placeholder */}
          <div style={{ paddingTop: 50 }}>
            <div style={{ width: "100%", height: 280, background: "#e8eaf0", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 10, color: "#888" }}>
              <MapPin size={32} style={{ color: "#c8952a" }} />
              <div style={{ fontWeight: 600, fontSize: "0.85rem", color: "#1a1a2e" }}>Tamilnadu Property Solutions</div>
              <div style={{ fontSize: "0.75rem" }}>Tamil Nadu, India</div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#1a1a2e", color: "#ccc", padding: "20px", textAlign: "center", fontSize: "0.8rem" }}>
        <p>© 2024 Tamilnadu Property Solutions. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
