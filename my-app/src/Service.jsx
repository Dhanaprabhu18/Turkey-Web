


import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./service.css";

// =============================================
// LOAD IMAGES FROM src/assets
// =============================================

const imageFiles = import.meta.glob("./assets/*", {
  eager: true,
  query: "?url",
  import: "default",
});

const getImage = (fileName) => {
  const imagePath = Object.keys(imageFiles).find(
    (path) =>
      path.split("/").pop().toLowerCase() ===
      fileName.toLowerCase()
  );

  return imagePath ? imageFiles[imagePath] : "";
};

// =============================================
// SERVICE IMAGES
// =============================================

const images = {
  // Luminous
  luminousInverter: getImage("Luminous Invertor.png"),
  luminousBattery: getImage("Luminous Battery.png"),
  luminousFlatPlate: getImage("Luminous Flate plate.jpg"),
  luminousShortTubular: getImage("Luminous Short Tubular.jpg"),
  luminousTallTubular: getImage("Luminous Tall Tubular.jpg"),

  // Exide
  exideInverter: getImage("Exide Invertor.png"),
  exideBattery: getImage("Exide Battery.png"),
  exideTubular: getImage("Exide Tubular.jpg"),
  exideTwoWheeler: getImage("Exide-Two Battery.jpeg"),
  exideFourWheeler: getImage("Exide Four Wheeler.jpeg"),

  // Other brands
  amaronTwoWheeler: getImage("Amaron-Two Battery.jpeg"),
  amaronFourWheeler: getImage("Amaron Four Wheeler.jpeg"),
  livfastTwoWheeler: getImage("Livefast.png"),
};

// =============================================
// HOME PAGE SERVICE ITEMS
// =============================================

const services = [
  {
    name: "Luminous Inverter",
    image: images.luminousInverter,
    description: "Reliable home and office power backup solutions.",
    target: "inverter-collection",
  },
  {
    name: "Luminous Battery",
    image: images.luminousBattery,
    description: "Dependable battery solutions for everyday backup.",
    target: "luminous-battery",
  },
  {
    name: "Exide Inverter",
    image: images.exideInverter,
    description: "Efficient inverter solutions for power requirements.",
    target: "inverter-collection",
  },
  {
    name: "Exide Battery",
    image: images.exideBattery,
    description: "Quality batteries for different applications.",
    target: "exide-collection",
  },
  {
    name: "Exide Two-Wheeler Battery",
    image: images.exideTwoWheeler,
    description: "Battery solutions for bikes and scooters.",
    target: "two-wheeler-brands",
  },
  {
    name: "Exide Four-Wheeler Battery",
    image: images.exideFourWheeler,
    description: "Automotive batteries for cars and SUVs.",
    target: "four-wheeler-brands",
  },
  {
    name: "Amaron Two-Wheeler Battery",
    image: images.amaronTwoWheeler,
    description: "Battery solutions for two-wheelers.",
    target: "two-wheeler-brands",
  },
  {
    name: "Amaron Four-Wheeler Battery",
    image: images.amaronFourWheeler,
    description: "Reliable automotive battery solutions.",
    target: "four-wheeler-brands",
  },
  {
    name: "LiveFast Two-Wheeler Battery",
    image: images.livfastTwoWheeler,
    description: "Battery solutions for motorcycles and scooters.",
    target: "two-wheeler-brands",
  },
];

// =============================================
// IMAGE COMPONENT
// =============================================

function ServiceImage({ src, alt, className = "" }) {
  return (
    <div className={`service-image-frame ${className}`}>
      {src ? (
        <img src={src} alt={alt} loading="lazy" />
      ) : (
        <div className="service-image-missing">
          Image not found
          <small>{alt}</small>
        </div>
      )}
    </div>
  );
}

// =============================================
// HOME PAGE SERVICE PREVIEW
// =============================================

function ServicePreview() {
  return (
    <section className="services-section" id="service">
      <div className="services-heading">
        <span>WHAT WE OFFER</span>
        <h2>Our Services</h2>
        <p>
          Explore our range of battery and inverter solutions
          from trusted brands.
        </p>
      </div>

      <div className="services-container">
        {services.map((service) => (
          <article className="service-card" key={service.name}>
            <ServiceImage
              src={service.image}
              alt={service.name}
              className="service-preview-image"
            />

            <div className="service-content">
              <h3>{service.name}</h3>
              <p>{service.description}</p>

              <Link
                to={`/services#${service.target}`}
                className="service-card-button"
              >
                View Details <span>→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// =============================================
// FEATURE LIST
// =============================================

function FeatureList({ items }) {
  return (
    <ul className="service-feature-list">
      {items.map((item) => (
        <li key={item}>
          <span className="feature-check">✓</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

// =============================================
// PRODUCT TYPE CARD
// =============================================

function ProductTypeCard({ image, title, description }) {
  return (
    <article className="service-type-card">
      <ServiceImage src={image} alt={title} />
      <div className="service-type-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}

// =============================================
// FULL PAGE HERO
// =============================================

function ServiceHero() {
  return (
    <section className="service-hero">
      <div className="service-hero-background" />

      <div className="service-hero-inner">
        <div className="service-hero-content">
          <span className="service-hero-label">
            POWER SOLUTIONS FOR EVERY NEED
          </span>

          <h1>
            Battery &amp; Inverter
            <br />
            <span>Solutions</span>
          </h1>

          <h2>Reliable Power. Peace of Mind.</h2>

          <p>
            Explore our wide range of premium batteries and
            inverters from trusted brands like Luminous,
            Exide, Amaron and Livfast.
          </p>

          <a
            href="#service-collection"
            className="service-hero-button"
          >
            Explore Our Collection <span>→</span>
          </a>
        </div>

        <div className="service-hero-products">
          <div className="service-hero-product hero-luminous">
            <ServiceImage
              src={images.luminousBattery}
              alt="Luminous Battery"
            />
          </div>

          <div className="service-hero-product hero-exide">
            <ServiceImage
              src={images.exideBattery}
              alt="Exide Battery"
            />
          </div>

          <div className="service-hero-product hero-inverter">
            <ServiceImage
              src={images.luminousInverter}
              alt="Luminous Inverter"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// =============================================
// SECTION HEADING
// =============================================

function SectionHeading({
  number,
  eyebrow,
  title,
  subtitle,
  text,
}) {
  return (
    <div className="service-section-heading">
      <span className="service-section-eyebrow">
        {number ? `${number} / ` : ""}
        {eyebrow}
      </span>
      <h2>{title}</h2>
      {subtitle && <h3>{subtitle}</h3>}
      {text && <p>{text}</p>}
    </div>
  );
}

// =============================================
// LUMINOUS BATTERY
// =============================================

function LuminousBatterySection() {
  const types = [
    {
      image: images.luminousTallTubular,
      title: "Tall Tubular Battery",
      description: "Extended backup for home and business.",
    },
    {
      image: images.luminousShortTubular,
      title: "Short Tubular Battery",
      description: "Compact battery for suitable backup needs.",
    },
    {
      image: images.luminousFlatPlate,
      title: "Flat Plate Battery",
      description: "Economical option for everyday backup.",
    },
  ];

  return (
    <section
      className="service-detail-section luminous-section"
      id="luminous-battery"
    >
      <div className="luminous-intro">
        <div className="luminous-intro-content">
          <span className="service-number green-number">01</span>
          <h2>Luminous Battery</h2>
          <h3>Long Lasting Power, Maximum Performance</h3>
          <p>
            Luminous batteries are known for their durability,
            high performance and reliable backup. Explore
            battery options for your power requirements.
          </p>

          <FeatureList
            items={[
              "Long Life",
              "High Backup",
              "Low Maintenance",
            ]}
          />
        </div>

        <div className="luminous-types-panel">
          <h3>Our Luminous Battery Types</h3>
          <div className="service-types-grid three-column">
            {types.map((item) => (
              <ProductTypeCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// =============================================
// BRAND FEATURE CARD
// =============================================

function BrandFeatureCard({
  number,
  title,
  subtitle,
  description,
  image,
  features,
  theme = "green",
  buttonLink,
  buttonText,
}) {
  return (
    <article className={`service-brand-feature ${theme}`}>
      <div className="service-brand-feature-image">
        <ServiceImage src={image} alt={title} />
      </div>

      <div className="service-brand-feature-content">
        <span className="service-number">{number}</span>
        <h2>{title}</h2>
        <h3>{subtitle}</h3>
        <p>{description}</p>

        <FeatureList items={features} />

        <a href={buttonLink} className="service-small-button">
          {buttonText} <span>→</span>
        </a>
      </div>
    </article>
  );
}

// =============================================
// INVERTER COLLECTION
// =============================================

function InverterSection() {
  return (
    <section
      className="service-detail-section"
      id="inverter-collection"
    >
      <SectionHeading
        number="02"
        eyebrow="INVERTER SOLUTIONS"
        title="Inverter Collection"
        subtitle="Power Backup for Home & Business"
        text="Explore inverter options for household and commercial power backup requirements."
      />

      <div className="service-brand-grid">
        <BrandFeatureCard
          number="01"
          title="Luminous Inverter"
          subtitle="Smart Power Management"
          description="Luminous inverters provide stable and pure power backup with advanced features."
          image={images.luminousInverter}
          features={[
            "Pure Sine Wave Technology",
            "Energy Efficient",
            "Suitable for Home & Office",
          ]}
          theme="green"
          buttonLink="#luminous-battery"
          buttonText="Explore Luminous"
        />

        <BrandFeatureCard
          number="02"
          title="Exide Inverter"
          subtitle="Trusted Power Solutions"
          description="Explore Exide inverter solutions for dependable power backup at home and work."
          image={images.exideInverter}
          features={[
            "Reliable Backup",
            "Dependable Performance",
            "Home & Business Use",
          ]}
          theme="red"
          buttonLink="#exide-collection"
          buttonText="Explore Exide"
        />
      </div>
    </section>
  );
}

// =============================================
// EXIDE BATTERY
// =============================================

function ExideBatterySection() {
  const types = [
    {
      image: images.exideBattery,
      title: "Exide Inverter Battery",
      description: "Reliable home inverter backup.",
    },
    {
      image: images.exideTubular,
      title: "Exide Tubular Battery",
      description: "Longer life and dependable performance.",
    },
    {
      image: images.exideFourWheeler,
      title: "Exide Automotive Battery",
      description: "Battery solutions for cars and vehicles.",
    },
    {
      image: images.exideTwoWheeler,
      title: "Exide Two Wheeler Battery",
      description: "Battery options for bikes and scooters.",
    },
  ];

  return (
    <section
      className="service-detail-section exide-section"
      id="exide-collection"
    >
      <SectionHeading
        number="03"
        eyebrow="EXIDE BATTERY"
        title="Exide Battery Types"
        subtitle="Trusted Quality, Lasting Power"
        text="Explore Exide battery options for inverter, automotive and two-wheeler applications."
      />

      <div className="service-types-grid four-column">
        {types.map((item) => (
          <ProductTypeCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}

// =============================================
// TWO WHEELER BATTERY
// =============================================

function TwoWheelerSection() {
  const types = [
    {
      image: images.exideTwoWheeler,
      title: "Exide Two Wheeler",
      description: "Battery solutions for motorcycles and scooters.",
    },
    {
      image: images.amaronTwoWheeler,
      title: "Amaron Two Wheeler",
      description: "Two-wheeler battery options for everyday riding.",
    },
    {
      image: images.livfastTwoWheeler,
      title: "Livfast Two Wheeler",
      description: "Battery solutions for bikes and scooters.",
    },
  ];

  return (
    <section
      className="service-detail-section automotive-section"
      id="two-wheeler-brands"
    >
      <SectionHeading
        number="04"
        eyebrow="TWO WHEELER"
        title="Two Wheeler Battery"
        subtitle="Power for Your Ride"
        text="We provide battery options for motorcycles and scooters from trusted brands."
      />

      <div className="service-types-grid three-column">
        {types.map((item) => (
          <ProductTypeCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}

// =============================================
// FOUR WHEELER BATTERY
// =============================================

function FourWheelerSection() {
  const types = [
    {
      image: images.exideFourWheeler,
      title: "Exide Four Wheeler",
      description: "Automotive batteries for cars and SUVs.",
    },
    {
      image: images.amaronFourWheeler,
      title: "Amaron Four Wheeler",
      description: "Battery options for suitable vehicle applications.",
    },
  ];

  return (
    <section
      className="service-detail-section automotive-section"
      id="four-wheeler-brands"
    >
      <SectionHeading
        number="05"
        eyebrow="FOUR WHEELER"
        title="Four Wheeler Battery"
        subtitle="Drive with Confidence"
        text="Explore battery options for cars, SUVs and other compatible vehicles."
      />

      <div className="service-types-grid two-column">
        {types.map((item) => (
          <ProductTypeCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}

// =============================================
// WHY CHOOSE US
// =============================================

function ServiceBenefits() {
  const benefits = [
    {
      icon: "🛡️",
      title: "Genuine Products",
      description: "From Trusted Brands",
    },
    {
      icon: "🎧",
      title: "Expert Guidance",
      description: "& Support",
    },
    {
      icon: "🛠️",
      title: "Wide Range",
      description: "of Options",
    },
    {
      icon: "🤝",
      title: "Customer Satisfaction",
      description: "Our Priority",
    },
  ];

  return (
    <section className="service-benefits">
      {benefits.map((item) => (
        <article className="service-benefit" key={item.title}>
          <span className="service-benefit-icon">{item.icon}</span>
          <div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

// =============================================
// CONTACT BANNER
// =============================================

function ServiceContactBanner() {
  return (
    <section className="service-contact-banner">
      <div className="service-contact-icon">🔋</div>

      <div className="service-contact-copy">
        <span>LET'S CONNECT</span>
        <h2>Need Help Choosing a Battery?</h2>
        <p>
          Contact our team for the best advice and support.
        </p>
      </div>

      <div className="service-contact-actions">
        <a
          href="mailto:?subject=Battery%20and%20Inverter%20Enquiry"
          className="service-whatsapp-button"
        >
          Contact by Email <span>→</span>
        </a>

        <Link
          to="/#contact"
          className="service-contact-button"
        >
          Contact Us <span>→</span>
        </Link>
      </div>
    </section>
  );
}

// =============================================
// COMPLETE SERVICES PAGE
// =============================================

function FullServicePage() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const sectionId = location.hash.replace("#", "");

    const timer = window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 150);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash]);

  return (
    <main className="services-page">
      <ServiceHero />

      <div className="service-page-container">
        <div
          className="service-intro-banner"
          id="service-collection"
        >
          <span>OUR COMPLETE COLLECTION</span>
          <h2>Battery &amp; Inverter Services</h2>
          <p>
            Explore our range of power backup and automotive
            battery solutions.
          </p>
        </div>

        <LuminousBatterySection />
        <InverterSection />
        <ExideBatterySection />
        <TwoWheelerSection />
        <FourWheelerSection />
        <ServiceBenefits />
      </div>

      <ServiceContactBanner />
    </main>
  );
}

// =============================================
// MAIN SERVICE COMPONENT
// =============================================

function Service({ preview = false }) {
  return preview ? <ServicePreview /> : <FullServicePage />;
}

export default Service;
