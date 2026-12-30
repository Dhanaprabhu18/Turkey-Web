

import React from "react";
import "./About2.css";

// =============================================
// LOAD IMAGES FROM SRC/ASSETS
// =============================================

const assetImages = import.meta.glob(
  "./assets/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
    query: "?url",
    import: "default"
  }
);

const getImage = (filename) => {
  return assetImages[`./assets/${filename}`] || "";
};

// =============================================
// MAIN SOLAR IMAGE
// =============================================

const mainSolarImage =
  getImage("solar-water-heater.png") ||
  getImage("solarwaterheater.png");

// =============================================
// SOLAR WATER HEATER MODELS
// =============================================

const models = [
  {
    litres: 100,
    image: getImage("solar water heater-100L.png") || mainSolarImage,
    color: "Blue",
    family: "Small Homes",
    description:
      "A compact solar water heating solution for everyday household requirements."
  },
  {
    litres: 150,
    image: getImage("solar water heater-150L.png") || mainSolarImage,
    color: "Red",
    family: "Medium Families",
    description:
      "Suitable for medium-sized families and regular hot water requirements."
  },
  {
    litres: 200,
    image: getImage("solar water heater-200L.png") || mainSolarImage,
    color: "Grey",
    family: "Large Families",
    description:
      "Designed for households requiring a higher daily hot water supply."
  },
  {
    litres: 250,
    image: getImage("Solar Water Heater -250L.png") || mainSolarImage,
    color: "Orange",
    family: "Large Homes",
    description:
      "A larger capacity option for independent houses and bigger families."
  },
  {
    litres: 300,
    image: getImage("Solar Water Heater-300L.png") || mainSolarImage,
    color: "Purple",
    family: "Large Homes",
    description:
      "High-capacity solar water heating for larger household requirements."
  },
  {
    litres: 500,
    image: getImage("Solar water Heater-500L.png") || mainSolarImage,
    color: "Green",
    family: "Commercial Buildings",
    description:
      "A high-capacity solution for larger residential and commercial requirements."
  }
];

// =============================================
// TECHNICAL SPECIFICATIONS
// =============================================

const specifications = [
  ["System Type", "Evacuated Tube Collector (ETC)"],
  ["Capacity Options", "100 | 150 | 200 | 250 | 300 | 500 LPD"],
  ["Inner Tank Material", "Glass lined GI or SS-304/316 inner tank"],
  ["Outer Cladding", "Powder coated Galvanised sheet / Aluminium sheet"],
  ["Insulation", "High-Density PUF (50 mm)"],
  [
    "Collector Tube",
    "Triple-Layer Borosilicate Vacuum Glass (58mm x 1800mm)"
  ],
  [
    "Stand / Frame",
    "Galvanized Iron / Powder-Coated Corrosion-Resistant"
  ],
  ["Max Operating Temp", "60°C - 85°C"],
  ["Warranty", "10 Years (Tank & System)"]
];

// =============================================
// FEATURES
// =============================================

const features = [
  {
    icon: "☀",
    title: "100% Eco-Friendly",
    description: "Saves energy & CO₂"
  },
  {
    icon: "✓",
    title: "Free Periodical Inspection",
    description: "Routine checkups"
  },
  {
    icon: "☀",
    title: "All-Weather Performance",
    description: "Hot water year-round"
  }
];

// =============================================
// ABOUT COMPONENT
// =============================================

function About() {
  return (
    <main className="about-page">

      {/* =====================================
          01 - BLUE GRADIENT HERO
          NO BACKGROUND IMAGE
      ===================================== */}

      <section className="about-hero">

        <div className="about-hero-overlay"></div>

        <div className="about-hero-content">

          <span className="about-tag">
            ABOUT TURKEYBERRY
          </span>

          <h1>
            Smart Solar Energy
            <span>For Better Living.</span>
          </h1>

          <p>
            Discover innovative solar water heating solutions
            designed for modern homes and businesses.
          </p>

        </div>

      </section>

      {/* =====================================
          02 - WHO WE ARE
      ===================================== */}

      <section className="about-intro">

        <div className="about-intro-left">

          <span className="about-small-title">
            WHO WE ARE
          </span>

          <h2>
            Bringing the Power
            <span>of the Sun Into Your Home.</span>
          </h2>

        </div>

        <div className="about-intro-right">

          <p>
            Turkeyberry Private Limited focuses on solar water
            heating and energy solutions for residential and
            commercial requirements.
          </p>

          <p>
            Our solar water heater range offers different
            capacities to help customers choose a suitable
            solution for their daily hot water needs.
          </p>

        </div>

      </section>

      {/* =====================================
          03 - SOLAR WATER HEATER MODELS
      ===================================== */}

      <section
        className="solar-model-section"
        id="solar-range"
      >

        <div className="solar-heading">

          <span>OUR SOLAR RANGE</span>

          <h2>
            Solar Water Heater
            <span>Models.</span>
          </h2>

          <p>
            Explore our six available solar water heater capacities.
          </p>

        </div>

        <div className="solar-model-grid">

          {models.map((model) => (

            <article
              className="solar-card"
              key={model.litres}
            >

              <div className="solar-image-box">

                {model.image ? (

                  <img
                    src={model.image}
                    alt={`${model.litres} litre solar water heater`}
                    className="solar-product-image"
                  />

                ) : (

                  <div className="image-missing">
                    Image not available
                  </div>

                )}

                <span className="solar-capacity">
                  {model.litres} L
                </span>

              </div>

              <div className="solar-card-content">

                <span className="solar-color">
                  {model.color} Series
                </span>

                <h3>
                  {model.litres} Litres
                </h3>

                <h4>
                  {model.family}
                </h4>

                <p>
                  {model.description}
                </p>

                <div className="solar-card-bottom">

                  <span>
                    Solar Water Heater
                  </span>

                  <span className="solar-arrow">
                    ↗
                  </span>

                </div>

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* =====================================
          04 - TECHNICAL SPECIFICATIONS
      ===================================== */}

      <section className="technical-spec-section">

        <div className="technical-spec-heading">

          <span>PRODUCT INFORMATION</span>

          <h2>
            Technical <span>Specifications</span>
          </h2>

          <p>
            Solar Water Heater – Technical Details
          </p>

        </div>

        <div className="technical-table-wrapper">

          <table className="technical-spec-table">

            <thead>
              <tr>
                <th>SPECIFICATION</th>
                <th>DETAILS / VALUE</th>
              </tr>
            </thead>

            <tbody>

              {specifications.map((item, index) => (

                <tr key={index}>
                  <td>{item[0]}</td>
                  <td>{item[1]}</td>
                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>

      {/* =====================================
          05 - BENEFITS
      ===================================== */}

      <section className="about-benefits">

        {features.map((feature) => (

          <article
            className="about-benefit-card"
            key={feature.title}
          >

            <div className="benefit-icon">
              {feature.icon}
            </div>

            <h3>
              {feature.title}
            </h3>

            <p>
              {feature.description}
            </p>

          </article>

        ))}

      </section>

      {/* =====================================
          06 - BOTTOM BANNER
      ===================================== */}

      <section className="about-bottom">

        <span>
          POWERING A BRIGHTER FUTURE
        </span>

        <h2>
          Make Every Day
          <br />
          <span>Sun Powered.</span>
        </h2>

        <p>
          Explore solar water heating solutions from
          Turkeyberry Private Limited.
        </p>

      </section>

    </main>
  );
}

export default About;


