
import React, { useEffect, useMemo, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import About from "./About.jsx";
import Product from "./Product.jsx";
import Service from "./Service.jsx";
import Contact from "./Contact.jsx";

import SolarWaterHeater from "./assets/solarwaterheater.png";

import SolarWaterHeater100 from "./assets/solar water heater-100L.png";
import SolarWaterHeater150 from "./assets/solar water heater-150L.png";
import SolarWaterHeater200 from "./assets/solar water heater-200L.png";
import SolarWaterHeater250 from "./assets/Solar Water Heater-250L.png";
import SolarWaterHeater300 from "./assets/Solar Water Heater-300L.png";
import SolarWaterHeater500 from "./assets/Solar water Heater-500L.png";

import "./index.css";
import "./solar-product-view.css";

// =============================================
// SOLAR WATER HEATER CAPACITY DATA
// =============================================

const solarProducts = [
  {
    capacity: 100,
    name: "100 LPD Solar Water Heater",
    model: "Compact Domestic Solar Water Heater",
    colour: "Blue",
    technology: "Solar Thermal Technology",
    application: "Small Household",
    description:
      "A compact solar water heating solution designed for everyday domestic hot water requirements.",
    features: [
      "100 Litres Per Day Capacity",
      "Solar Energy Water Heating",
      "Stainless Steel Finish",
      "Compact System Design",
      "Suitable for Domestic Applications",
      "Energy Saving Solution",
    ],
    suitableFor: "Small homes, apartments and individual households.",
    image: SolarWaterHeater100,
  },
  {
    capacity: 150,
    name: "150 LPD Solar Water Heater",
    model: "Domestic Solar Water Heating System",
    colour: "Red",
    technology: "Solar Thermal Technology",
    application: "Family Household",
    description:
      "Designed for households with regular daily hot water requirements.",
    features: [
      "150 Litres Per Day Capacity",
      "Renewable Solar Energy",
      "Stainless Steel Finish",
      "Designed for Regular Usage",
      "Domestic Water Heating",
      "Energy Efficient Operation",
    ],
    suitableFor: "Family residences, apartments and domestic properties.",
    image: SolarWaterHeater150,
  },
  {
    capacity: 200,
    name: "200 LPD Solar Water Heater",
    model: "Standard Capacity Solar Water Heater",
    colour: "Grey",
    technology: "Solar Thermal Technology",
    application: "Medium Household",
    description:
      "Designed for medium-sized households requiring a regular supply of hot water.",
    features: [
      "200 Litres Per Day Capacity",
      "Solar Powered Water Heating",
      "Stainless Steel Finish",
      "Medium Capacity System",
      "Suitable for Residential Usage",
      "Helps Reduce Electricity Consumption",
    ],
    suitableFor: "Family houses, small offices and guest houses.",
    image: SolarWaterHeater200,
  },
  {
    capacity: 250,
    name: "250 LPD Solar Water Heater",
    model: "High Capacity Domestic Solar Water Heater",
    colour: "Orange",
    technology: "Solar Thermal Technology",
    application: "Large Household",
    description:
      "Designed for properties with higher daily hot water requirements.",
    features: [
      "250 Litres Per Day Capacity",
      "Solar Thermal Water Heating",
      "Stainless Steel Finish",
      "Higher Capacity System",
      "Suitable for Larger Families",
      "Domestic and Selected Commercial Usage",
    ],
    suitableFor: "Larger homes, guest houses and small commercial properties.",
    image: SolarWaterHeater250,
  },
  {
    capacity: 300,
    name: "300 LPD Solar Water Heater",
    model: "Large Capacity Solar Water Heater",
    colour: "Purple",
    technology: "Solar Thermal Technology",
    application: "Large Residential and Commercial",
    description:
      "Designed for larger properties requiring a higher volume of hot water.",
    features: [
      "300 Litres Per Day Capacity",
      "Solar Energy Technology",
      "Stainless Steel Finish",
      "Large Capacity System",
      "Suitable for Large Residences",
      "Selected Commercial Applications",
    ],
    suitableFor:
      "Large residences, guest houses, offices and commercial buildings.",
    image: SolarWaterHeater300,
  },
  {
    capacity: 500,
    name: "500 LPD Solar Water Heater",
    model: "Commercial Solar Water Heating System",
    colour: "Green",
    technology: "Solar Thermal Technology",
    application: "Commercial and Institutional",
    description:
      "Designed for properties with substantial daily hot water requirements.",
    features: [
      "500 Litres Per Day Capacity",
      "Commercial Solar Water Heating",
      "Stainless Steel Finish",
      "Large Scale Water Heating",
      "Suitable for Commercial Properties",
      "Solar Energy Based Operation",
    ],
    suitableFor:
      "Hotels, hostels, institutions and commercial establishments.",
    image: SolarWaterHeater500,
  },
];

// =============================================
// SOLAR PRODUCT DETAIL VIEW
// =============================================

function SolarProductView({ product, onClose }) {
  return (
    <div className="solar-product-view">
      <div className="solar-product-view-heading">
        <h1>{product.name}</h1>
        <p>Solar Water Heating Solutions for Modern Living</p>
      </div>

      <div className="solar-product-view-layout">
        <div className="solar-product-photo">
          <img src={product.image} alt={product.name} />
          <span className="solar-photo-tag">SOLAR WATER HEATER</span>
          <p>Product image for reference.</p>
        </div>

        <div className="solar-product-info">
          <span className="solar-product-category">
            PRODUCT INFORMATION
          </span>

          <h2>{product.name}</h2>

          <p className="solar-product-description">
            {product.description}
          </p>

          <div className="solar-product-specs">
            <div className="solar-spec-item">
              <span>Capacity</span>
              <strong>{product.capacity} LPD</strong>
            </div>

            <div className="solar-spec-item">
              <span>Brand</span>
              <strong>TURKEYBERRY</strong>
            </div>

            <div className="solar-spec-item">
              <span>Model</span>
              <strong>{product.model}</strong>
            </div>

            <div className="solar-spec-item">
              <span>Colour / Finish</span>
              <strong>{product.colour}</strong>
            </div>

            <div className="solar-spec-item">
              <span>Technology</span>
              <strong>{product.technology}</strong>
            </div>

            <div className="solar-spec-item">
              <span>Application</span>
              <strong>{product.application}</strong>
            </div>
          </div>

          <div className="solar-product-benefits">
            <h3>Product Features &amp; Benefits</h3>

            <ul>
              {product.features.map((feature) => (
                <li key={feature}>
                  <span>✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="solar-product-usage">
            <strong>Recommended Applications</strong>
            <p>{product.suitableFor}</p>
          </div>

          <div className="solar-product-actions">
            <a
              href={`mailto:?subject=${encodeURIComponent(
                `${product.name} - Product Enquiry`
              )}`}
              className="solar-product-quote"
            >
              ✉ Request Best Quote
            </a>

            <button
              type="button"
              onClick={onClose}
              className="solar-product-back"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>

      <div className="solar-product-bottom-note">
        ☀ Smart Energy Solutions by Turkeyberry Private Limited
      </div>
    </div>
  );
}

// =============================================
// WEBSITE
// =============================================

function Website() {
  const location = useLocation();
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // PAGE ROUTE CHECKING

  const isHome = location.pathname === "/";
  const isAbout = location.pathname === "/aboutus";
  const isProducts = location.pathname.startsWith("/products");
  const isService = location.pathname === "/services";
  const isContact = location.pathname === "/contact";

  const enquiryProduct = location.state?.enquiryProduct || "";

  // =============================================
  // PRODUCT SEARCH
  // =============================================

  const filteredProducts = useMemo(() => {
    const query = searchText.trim().toLowerCase();

    if (!query) return [];

    const capacityMatch = query.match(/\d{2,3}/);

    if (capacityMatch) {
      return solarProducts.filter(
        (item) => item.capacity === Number(capacityMatch[0])
      );
    }

    return solarProducts.filter((item) =>
      item.name.toLowerCase().includes(query)
    );
  }, [searchText]);

  // =============================================
  // OPEN PRODUCT
  // =============================================

  const openProduct = (item) => {
    setSelectedProduct(item);
    setSearchText("");
    setMenuOpen(false);

    if (location.pathname !== "/") {
      navigate("/", { replace: true });
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =============================================
  // HOME NAVIGATION
  // =============================================

  const resetHome = () => {
    setSelectedProduct(null);
    setSearchText("");
    setMenuOpen(false);
    setActiveSection("home");

    if (location.pathname !== "/") {
      navigate("/");
    } else if (location.hash) {
      navigate("/", { replace: true });
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =============================================
  // HOME SECTION NAVIGATION
  // =============================================

  const navigateSection = (section) => {
    setSelectedProduct(null);
    setMenuOpen(false);

    if (location.pathname !== "/") {
      navigate(`/#${section}`);
      return;
    }

    window.history.replaceState(
      null,
      "",
      `/#${section}`
    );

    document.getElementById(section)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setActiveSection(section);
  };

  // =============================================
  // PAGE ROUTE EFFECT
  // =============================================

  useEffect(() => {
    setMenuOpen(false);

    if (isProducts || !isHome) {
      setSelectedProduct(null);

      setActiveSection(
        isProducts
          ? "product"
          : isService
          ? "service"
          : isAbout
          ? "about"
          : isContact
          ? "contact"
          : ""
      );

      window.scrollTo({
        top: 0,
        behavior: "auto",
      });

      return undefined;
    }

    if (location.hash) {
      const targetId = location.hash.slice(1);

      const timer = window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        setActiveSection(targetId);
      }, 250);

      return () => window.clearTimeout(timer);
    }

    if (!selectedProduct) {
      setActiveSection("home");

      window.scrollTo({
        top: 0,
        behavior: "auto",
      });
    }

    return undefined;
  }, [
    location.pathname,
    location.hash,
    location.key,
    isHome,
    isProducts,
    isService,
    isAbout,
    isContact,
    selectedProduct,
  ]);

  // =============================================
  // HOME SCROLL ACTIVE NAVIGATION
  // =============================================

  useEffect(() => {
    if (!isHome || selectedProduct) return undefined;

    const sections = document.querySelectorAll(
      "#home, #home-about, #product, #service, #contact"
    );

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [isHome, selectedProduct]);

  // =============================================
  // NAVBAR ACTIVE CLASS
  // =============================================

  const navClass = (section) =>
    isHome && activeSection === section ? "active" : "";

  const closeMenu = () => setMenuOpen(false);

  // =============================================
  // WEBSITE UI
  // =============================================

  return (
    <div className="website">

      {/* MAIN NAVBAR */}

      <header className="navbar">
        <div className="navbar-container">

          <div className="navbar-left">

            <button
              type="button"
              className={`menu-toggle ${
                menuOpen ? "menu-active" : ""
              }`}
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? "✕" : "☰"}
            </button>

            <Link
              to="/"
              className="logo-section"
              onClick={resetHome}
            >
              <div className="brand flex flex-col items-start leading-none select-none">
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-[0.12em] text-white">
                  TURKEYBERRY
                </h2>

                <span className="mt-1 text-[10px] md:text-xs font-semibold tracking-[0.35em] text-emerald-400">
                  PRIVATE LIMITED
                </span>
              </div>
            </Link>

          </div>

          <nav className="nav-links">

            <Link
              to="/"
              className={navClass("home")}
              onClick={resetHome}
            >
              Home
            </Link>

            <Link
              to="/aboutus"
              className={isAbout ? "active" : ""}
              onClick={() => {
                setSelectedProduct(null);
                setMenuOpen(false);
              }}
            >
              About
            </Link>

            <Link
              to="/products"
              className={
                isProducts
                  ? "active"
                  : navClass("product")
              }
              onClick={() => {
                setSelectedProduct(null);
                setMenuOpen(false);
              }}
            >
              Products
            </Link>

            <Link
              to="/services"
              className={isService ? "active" : ""}
              onClick={() => {
                setSelectedProduct(null);
                setMenuOpen(false);
              }}
            >
              Services
            </Link>

            {/* UPDATED CONTACT NAVIGATION */}

            <Link
              to="/contact"
              className={isContact ? "active" : ""}
              onClick={() => {
                setSelectedProduct(null);
                setMenuOpen(false);
              }}
            >
              Contact Us
            </Link>

          </nav>

        </div>
      </header>

      {/* SIDE MENU BACKDROP */}

      <div
        className={`menu-backdrop ${
          menuOpen ? "show" : ""
        }`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* SIDE MENU */}

      <aside
        className={`side-menu ${
          menuOpen ? "open" : ""
        }`}
      >

        <div className="side-menu-header">

          <div>
            <h3>TURKEYBERRY</h3>
            <span>PRIVATE LIMITED</span>
          </div>

          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            ✕
          </button>

        </div>

        <div className="side-menu-links">

          <Link to="/" onClick={resetHome}>
            <span>⌂</span> Home
          </Link>

          <Link
            to="/aboutus"
            onClick={() => {
              setSelectedProduct(null);
              closeMenu();
            }}
          >
            <span>▣</span> About
          </Link>

          <Link
            to="/products"
            onClick={() => {
              setSelectedProduct(null);
              closeMenu();
            }}
          >
            <span>▤</span> Products
          </Link>

          <Link
            to="/services"
            onClick={() => {
              setSelectedProduct(null);
              closeMenu();
            }}
          >
            <span>⚙</span> Services
          </Link>

          {/* UPDATED SIDE MENU CONTACT */}

          <Link
            to="/contact"
            onClick={() => {
              setSelectedProduct(null);
              closeMenu();
            }}
          >
            <span>✉</span> Contact Us
          </Link>

        </div>

        {/* SOLAR WATER HEATER SEARCH */}

        <div className="side-menu-product-search">

          <label className="side-menu-search-label">
            ☀ Solar Water Heater
          </label>

          <div className="search-box-wrapper side-menu-search-box">

            <input
              type="search"
              placeholder="Search capacity (100, 150, 200...)"
              value={searchText}
              onChange={(event) =>
                setSearchText(event.target.value)
              }
              aria-label="Search Solar Water Heater capacity"
            />

            {searchText && (
              <button
                type="button"
                className="clear-search"
                onClick={() => setSearchText("")}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}

            <span className="search-icon">⌕</span>

          </div>

          {searchText.trim() ? (

            <div className="search-results side-menu-search-results">

              {filteredProducts.length > 0 ? (

                filteredProducts.map((item) => (

                  <button
                    type="button"
                    key={item.capacity}
                    className="search-result-item"
                    onClick={() => openProduct(item)}
                  >

                    <img
                      src={item.image}
                      alt=""
                      className="search-product-image"
                    />

                    <span className="result-product-name">
                      <strong>{item.name}</strong>
                      <small>View Product Details</small>
                    </span>

                    <span className="result-arrow">→</span>

                  </button>

                ))

              ) : (

                <div className="no-search-result">
                  No matching Solar Water Heater found.
                </div>

              )}

            </div>

          ) : (

            <div className="solar-capacity-menu">

              {solarProducts.map((item) => (

                <button
                  key={item.capacity}
                  type="button"
                  onClick={() => openProduct(item)}
                >
                  {item.name}
                  <span>→</span>
                </button>

              ))}

            </div>

          )}

        </div>

        <div className="side-menu-footer">
          TURKEYBERRY PRIVATE LIMITED
        </div>

      </aside>

      {/* WEBSITE PAGE ROUTES */}

      <Routes>

        {/* HOME PAGE */}

        <Route
          path="/"
          element={

            <>

              <main
                className={`hero ${
                  selectedProduct
                    ? "hero-product-mode"
                    : ""
                }`}
                id="home"
              >

                {selectedProduct ? (

                  <SolarProductView
                    product={selectedProduct}
                    onClose={resetHome}
                  />

                ) : (

                  <>

                    <div className="hero-overlay" />
                    <div className="hero-light" />

                    <div className="hero-layout">

                      <div className="hero-content">

                        <h1>
                          Smart Energy
                          <span> Solutions.</span>
                          <br />
                          Powering a
                          <span> Brighter Future.</span>
                        </h1>

                        <p>
                          Harness the Power of Solar Energy.
                          Innovative Solar Water Heating and
                          Power Backup Solutions for Modern Living.
                        </p>

                        <div className="hero-buttons">

                          <Link
                            to="/#home-about"
                            className="primary-btn"
                            onClick={() =>
                              navigateSection("home-about")
                            }
                          >
                            Explore Us →
                          </Link>

                          {/* UPDATED CONTACT BUTTON */}

                          <Link
                            to="/contact"
                            className="secondary-btn"
                            onClick={() => {
                              setSelectedProduct(null);
                              setMenuOpen(false);
                            }}
                          >
                            Contact Us ↗
                          </Link>

                        </div>

                        <div className="hero-bottom-text">
                          <span>Solar Water Heater</span>
                          <span>Battery</span>
                          <span>Inverter</span>
                        </div>

                      </div>

                      <div className="hero-visual" />

                    </div>

                  </>

                )}

              </main>

              {!selectedProduct && (

                <>

                  {/* HOME ABOUT SECTION */}

                  <section
                    id="home-about"
                    className="about-section"
                  >

                    <div className="about-container">

                      <div className="about-image">

                        <img
                          src={SolarWaterHeater}
                          alt="Turkeyberry Solar Water Heater"
                        />

                      </div>

                      <div className="about-content">

                        <span className="about-subtitle">
                          ABOUT US
                        </span>

                        <h2>
                          Welcome to <span>Turkey Berry</span>
                        </h2>

                        <h3>Who We Are</h3>

                        <p>
                          Welcome to Turkey Berry Pvt Ltd.
                          We are committed to providing quality
                          products and reliable solutions to
                          our customers.
                        </p>

                        <p>
                          Our focus is on product quality,
                          customer satisfaction and excellent
                          service. We continuously work to
                          provide dependable solutions for
                          our customers.
                        </p>

                        <Link
                          to="/aboutus"
                          className="primary-btn about-read-btn"
                        >
                          Read More →
                        </Link>

                      </div>

                    </div>

                  </section>

                  {/* HOME PRODUCT SECTION */}

                  <section
                    id="product"
                    className="page-section product-wrapper"
                  >
                    <Product preview={true} />
                  </section>

                  {/* HOME SERVICES PREVIEW */}

                  <section
                    id="service"
                    className="page-section service-wrapper"
                  >

                    <Service preview={true} />

                    <div className="service-page-link">
                      <Link
                        to="/services"
                        className="primary-btn"
                      >
                        Explore All Services →
                      </Link>
                    </div>

                  </section>

                  {/* HOME CONTACT PREVIEW - KEPT AS BEFORE */}

                  <section
                    id="contact"
                    className="contact-section page-section"
                  >

                    <div className="contact-content">

                      <span className="section-tag">
                        GET IN TOUCH
                      </span>

                      <h2>
                        Let's Build a
                        <span> Brighter Future.</span>
                      </h2>

                      {enquiryProduct && (

                        <div className="selected-enquiry">
                          <p>PRODUCT ENQUIRY</p>
                          <h3>{enquiryProduct}</h3>
                        </div>

                      )}

                      <p>
                        Looking for reliable solar energy,
                        solar water heating or power backup
                        solutions? Connect with Turkeyberry
                        Private Limited.
                      </p>

                      <Link
                        to="/contact"
                        className="contact-btn"
                      >
                        Contact Our Team ↗
                      </Link>

                    </div>

                  </section>

                </>

              )}

            </>

          }
        />

        {/* PRODUCTS PAGE */}

        <Route
          path="/products"
          element={<Product preview={false} />}
        />

        <Route
          path="/products/:slug"
          element={<Product preview={false} />}
        />

        {/* ABOUT PAGE */}

        <Route
          path="/aboutus"
          element={<About />}
        />

        {/* SERVICES PAGE */}

        <Route
          path="/services"
          element={<Service preview={false} />}
        />

        {/* NEW CONTACT PAGE */}

        <Route
          path="/contact"
          element={<Contact />}
        />

        {/* NOT FOUND PAGE */}

        <Route
          path="*"
          element={

            <div className="not-found">

              <h2>Page Not Found</h2>

              <p>
                Sorry, the page you are looking for
                does not exist.
              </p>

              <Link
                to="/"
                className="primary-btn"
                onClick={resetHome}
              >
                Back to Home
              </Link>

            </div>

          }
        />

      </Routes>

      {/* FOOTER */}

      {!selectedProduct && (

        <footer className="footer">

          <p>
            TURKEYBERRY PRIVATE LIMITED – All Rights Reserved
          </p>

        </footer>

      )}

    </div>
  );
}

// =============================================
// MAIN APP
// =============================================

function App() {
  return (
    <BrowserRouter>
      <Website />
    </BrowserRouter>
  );
}

export default App;


