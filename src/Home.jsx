import React from "react";
import "./App.css";
import { 
  ArrowRight, Scissors, Sparkles, Flower2, Star, 
  Palette, Eye, Feather, Heart 
} from "lucide-react";

const Services = [
  { id: "hair", label: "Hair", sub: "Cutting, styling, coloring", img: "photo-1560066984-138dadb4c035", Icon: Scissors },
  { id: "nails", label: "Nails", sub: "Manicure, pedicure, gel", img: "photo-1604654894610-df63bc536371", Icon: Sparkles },
  { id: "spa", label: "Spa", sub: "Massage, scrub, sauna", img: "photo-1544161515-4ab6ce6db874", Icon: Flower2 },
  { id: "facial", label: "Facial", sub: "Cleansing, hydration, anti-aging", img: "photo-1570172619644-dfd03ed5d881", Icon: Star },
  { id: "makeup", label: "Makeup", sub: "Party, bridal, photoshoot", img: "photo-1487412947147-5cebf100ffc2", Icon: Palette },
  { id: "brows", label: "Brows & Lashes", sub: "Eyebrows, lashes, threading", img: "photo-1616394584738-fc6e612e71b9", Icon: Eye },
  { id: "waxing", label: "Waxing", sub: "Face, legs, arms, full body", img: "photo-1540555700478-4be289fbecef", Icon: Feather },
  { id: "bridal", label: "Bridal", sub: "Hair, makeup, nails, packages", img: "photo-1519741497674-611481863552", Icon: Heart },
];

const Features = [
  { Icon: Star, title: "Expert Stylists", desc: "Years of international training and local expertise at every appointment." },
  { Icon: Flower2, title: "Premium Products", desc: "Only the finest professional-grade products for lasting, beautiful results." },
  { Icon: Sparkles, title: "Serene Atmosphere", desc: "A space designed for total relaxation — your personal sanctuary in Addis." },
];

function Home({ setPage }) {
  return (
    <>
      <header className="header">
        <p className="logo">Lumière</p>
        <nav className="nav">

          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("services")}>Book Services</button>
        </nav>
      </header>

      <section className="hero">
        <div className="text">
          <h1>Feel <em>Beautiful.</em><br />Feel <em>Confident.</em></h1>
          <p>Professional beauty, hair & wellness services all in one place. Your transformation begins here.</p>
          <div className="buttons">
            <button onClick={() => setPage("services")}>Explore Services and Book Appointment</button>
            
          </div>
          <hr />
          <div className="stats">
            <div><p>10+</p><p>Years</p></div>
            <div><p>2,400+</p><p>Clients</p></div>
            <div><p>40+</p><p>Services</p></div>
          </div>
        </div>
        <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900&h=1100&fit=crop&auto=format" alt="salon" className="image" />
      </section>

      <section className="services">
        <div className="services-header">
          <p className="subtitle">What We Offer</p>
          <h2>Our Services</h2>
          <button className="view-all" onClick={() => setPage("services")}>View all services <ArrowRight size={14} /></button>
        </div>
        <div className="grid">
          {Services.map(cat => (
            <div key={cat.id} className="card">
              <img src={`https://images.unsplash.com/${cat.img}?w=400&h=533&fit=crop&auto=format`} alt={cat.label} />
              <div className="overlay" />
              <div className="content">
                <cat.Icon size={16} />
                <h3>{cat.label}</h3>
                <p>{cat.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="strip">
        <div className="strip-container">
          {Features.map(item => (
            <div key={item.title} className="strip-item">
              <item.Icon size={24} />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="cta-section">
  <div className="cta-content">
    <p className="cta-subtitle">Ready to Begin</p>

    <h2>
      Your transformation is
      <br />
      <em>one appointment away.</em>
    </h2>

    <p className="cta-description">
      Available seven days a week, 9 AM – 6 PM.
    </p>

    <button
      className="cta-button"
      onClick={() => setPage("services")}
    >
      Book Your Services
    </button>
  </div>
</section>
      

      <footer className="footer">
        <div className="footer-container">
          <h2>Lumière</h2>
          <div className="contact-inline">
            <span>Email: info@lumiere.com</span>
            <span>Phone: +251 900 000 000</span>
            <span>Address: Addis Ababa, Ethiopia</span>
          </div>
        </div>
        <p className="footer-bottom">© 2026 Lumière. All rights reserved.</p>
      </footer>
    </>
  );
}

export default Home;
