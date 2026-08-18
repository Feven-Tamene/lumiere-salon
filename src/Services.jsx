import { useState } from "react";

import {
  Scissors,
  Sparkles,
  Flower2,
  Star,
  Palette,
  Eye,
  Feather,
  Heart,
} from "lucide-react";

function Services({ setPage, goToBooking }) {
  const [selectedCategory, setSelectedCategory] = useState("hair");

  const categories = [
    {
      id: "hair",
      label: "Hair",
      Icon: Scissors,
      services: [
        {
          name: "Haircut",
          duration: "45 min",
          price: 500,
          desc: "Precision cut tailored to your face shape and lifestyle",
        },
        {
          name: "Blow Dry & Style",
          duration: "30 min",
          price: 300,
          desc: "Professional blow-dry for a smooth, polished finish",
        },
        {
          name: "Hair Coloring",
          duration: "2 hrs",
          price: 1500,
          desc: "Full color service with professional consultation and toning",
        },
        {
          name: "Highlights",
          duration: "2.5 hrs",
          price: 2000,
          desc: "Foil highlights for natural-looking dimension and depth",
        },
        {
          name: "Balayage",
          duration: "3 hrs",
          price: 2500,
          desc: "Hand-painted color for seamless, sun-kissed results",
        },
        {
          name: "Keratin Treatment",
          duration: "2 hrs",
          price: 2200,
          desc: "Smoothing treatment for frizz-free, glossy hair",
        },
        {
          name: "Deep Conditioning",
          duration: "1 hr",
          price: 800,
          desc: "Intensive repair and moisture treatment for damaged hair",
        },
        {
          name: "Braiding",
          duration: "1.5 hrs",
          price: 700,
          desc: "Protective styles and intricate braid patterns",
        },
        {
          name: "Hair Extensions",
          duration: "3 hrs",
          price: 3000,
          desc: "Seamless length and volume with premium extensions",
        },
      ],
    },

    {
      id: "nails",
      label: "Nails",
      Icon: Sparkles,
      services: [
        {
          name: "Classic Manicure",
          duration: "45 min",
          price: 400,
          desc: "Shaping, cuticle care, and polish of your choice",
        },
        {
          name: "Classic Pedicure",
          duration: "1 hr",
          price: 500,
          desc: "Foot soak, scrub, cuticle care, and polish",
        },
        {
          name: "Gel Manicure",
          duration: "1.5 hrs",
          price: 800,
          desc: "Long-lasting gel application with UV cure",
        },
        {
          name: "Acrylic Nails",
          duration: "2 hrs",
          price: 1000,
          desc: "Full set of acrylic extensions sculpted to perfection",
        },
        {
          name: "Nail Art",
          duration: "1 hr",
          price: 600,
          desc: "Custom hand-painted designs and embellishments",
        },
      ],
    },

    {
      id: "spa",
      label: "Spa",
      Icon: Flower2,
      services: [
        {
          name: "Full-Body Massage",
          duration: "1.5 hrs",
          price: 1200,
          desc: "Head-to-toe relaxation with aromatherapy oils",
        },
        {
          name: "Swedish Massage",
          duration: "1 hr",
          price: 1000,
          desc: "Gentle flowing strokes to ease tension and stress",
        },
        {
          name: "Deep Tissue Massage",
          duration: "1 hr",
          price: 1100,
          desc: "Targeted pressure for chronic muscle tension relief",
        },
        {
          name: "Hot Stone Massage",
          duration: "1.5 hrs",
          price: 1400,
          desc: "Heated basalt stones that melt away deep-set tension",
        },
        {
          name: "Body Scrub",
          duration: "1 hr",
          price: 900,
          desc: "Exfoliating treatment to reveal smooth, glowing skin",
        },
        {
          name: "Body Wrap",
          duration: "1.5 hrs",
          price: 1000,
          desc: "Nourishing wrap to hydrate and detoxify the skin",
        },
        {
          name: "Sauna Session",
          duration: "30 min",
          price: 400,
          desc: "Private sauna for deep cleansing and total relaxation",
        },
      ],
    },

    {
      id: "facial",
      label: "Facial",
      Icon: Star,
      services: [
        {
          name: "Classic Facial",
          duration: "1 hr",
          price: 800,
          desc: "Cleansing, exfoliation, and hydration for all skin types",
        },
        {
          name: "Deep Cleansing Facial",
          duration: "1.5 hrs",
          price: 1000,
          desc: "Pore-purifying treatment with steam and extractions",
        },
        {
          name: "Hydrating Facial",
          duration: "1 hr",
          price: 900,
          desc: "Intensive moisture boost for dry or dehydrated skin",
        },
        {
          name: "Acne Facial",
          duration: "1 hr",
          price: 950,
          desc: "Targeted treatment to calm breakouts and balance skin",
        },
        {
          name: "Anti-Aging Facial",
          duration: "1.5 hrs",
          price: 1200,
          desc: "Firming and lifting treatment with peptide serums",
        },
      ],
    },

    {
      id: "makeup",
      label: "Makeup",
      Icon: Palette,
      services: [
        {
          name: "Natural Makeup",
          duration: "1 hr",
          price: 700,
          desc: "Fresh, effortless look that enhances your features",
        },
        {
          name: "Party Makeup",
          duration: "1.5 hrs",
          price: 1000,
          desc: "Glamorous evening look for special occasions",
        },
        {
          name: "Bridal Makeup",
          duration: "3 hrs",
          price: 2500,
          desc: "Full bridal glam with a complimentary trial session",
        },
        {
          name: "Photoshoot Makeup",
          duration: "2 hrs",
          price: 1500,
          desc: "Camera-ready artistry for editorial or portrait shoots",
        },
      ],
    },

    {
      id: "brows",
      label: "Brows & Lashes",
      Icon: Eye,
      services: [
        {
          name: "Eyebrow Shaping",
          duration: "30 min",
          price: 250,
          desc: "Precision shaping to frame and define your brows",
        },
        {
          name: "Eyebrow Tinting",
          duration: "30 min",
          price: 300,
          desc: "Semi-permanent tint to enhance brow color and fullness",
        },
        {
          name: "Lash Lift",
          duration: "45 min",
          price: 600,
          desc: "Curl and lift your natural lashes for an eye-opening effect",
        },
        {
          name: "Lash Tinting",
          duration: "30 min",
          price: 400,
          desc: "Darken natural lashes for a mascara-free finish",
        },
        {
          name: "Classic Lash Extensions",
          duration: "1.5 hrs",
          price: 1200,
          desc: "Individual extensions applied to each natural lash",
        },
        {
          name: "Volume Lash Extensions",
          duration: "2 hrs",
          price: 1800,
          desc: "Full dramatic fans for an intense, voluminous look",
        },
        {
          name: "Threading",
          duration: "20 min",
          price: 200,
          desc: "Traditional thread removal for brows, lip, or face",
        },
        {
          name: "Henna Brows",
          duration: "45 min",
          price: 450,
          desc: "Natural henna stain with up to four weeks of lasting color",
        },
      ],
    },

    {
      id: "waxing",
      label: "Waxing",
      Icon: Feather,
      services: [
        {
          name: "Face Wax",
          duration: "30 min",
          price: 300,
          desc: "Gentle waxing for brows, lip, chin, or full face",
        },
        {
          name: "Leg Wax",
          duration: "1 hr",
          price: 600,
          desc: "Smooth, long-lasting hair removal for full legs",
        },
        {
          name: "Arm Wax",
          duration: "30 min",
          price: 400,
          desc: "Hair removal for full arms or underarms",
        },
        {
          name: "Full Body Wax",
          duration: "2 hrs",
          price: 1500,
          desc: "Comprehensive waxing service from head to toe",
        },
      ],
    },

    {
      id: "bridal",
      label: "Bridal",
      Icon: Heart,
      services: [
        {
          name: "Complete Bridal Package",
          duration: "6 hrs",
          price: 8000,
          desc: "Hair, makeup, nails, and facial — the full bridal experience",
        },
        {
          name: "Hair & Makeup",
          duration: "4 hrs",
          price: 5000,
          desc: "Bridal hair styling and full glam makeup service",
        },
        {
          name: "Bridal Nails",
          duration: "2 hrs",
          price: 1500,
          desc: "Gel or acrylic set with nail art for your wedding day",
        },
        {
          name: "Pre-Bridal Facial",
          duration: "2 hrs",
          price: 2000,
          desc: "Radiance-boosting facial recommended one week before the wedding",
        },
      ],
    },
  ];

  return (
    <>
      {/* HEADER */}
      <header className="header">
        <p className="logo" onClick={() => setPage("home")}>
          Lumière
        </p>

        <nav className="nav">
          <button onClick={() => setPage("home")}>Home</button>

          <button onClick={() => setPage("services")}>Book Services</button>
        </nav>
      </header>

      {/* SERVICES PAGE */}
      <section className="services-page">
        {/* HEADER */}
        <div className="services-header">
          <p>OUR SERVICES</p>

          <h1>Beauty & Wellness Services</h1>

          <p>
            Discover our range of professional beauty and wellness treatments.
          </p>
        </div>

        {/* CATEGORY BUTTONS */}
        <div className="category-list">
          {categories.map((category) => {
            const Icon = category.Icon;

            return (
              <button
                key={category.id}
                className={`category-button ${
                  selectedCategory === category.id ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <Icon size={20} />

                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* SELECTED CATEGORY */}
        <div className="services-list">
          {categories
            .filter((category) => category.id === selectedCategory)
            .map((category) => {
              const Icon = category.Icon;

              return (
                <div key={category.id} className="service-category">
                  {/* CATEGORY TITLE */}
                  <div className="category-title">
                    <div className="category-icon">
                      <Icon size={24} />
                    </div>

                    <h2>{category.label}</h2>
                  </div>

                  {/* SERVICE CARDS */}
                  <div className="service-grid">
                    {category.services.map((service) => (
                      <div key={service.name} className="service-card">
                        <div className="service-card-content">
                          <h3>{service.name}</h3>

                          <p>{service.desc}</p>

                          <div className="service-info">
                            <span>{service.duration}</span>

                            <span>{service.price} ETB</span>
                          </div>
                        </div>

                        <button
                          className="book-button"
                          onClick={() => goToBooking(service)}
                        >
                          Book Now
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
        </div>
      </section>
    </>
  );
}

export default Services;
