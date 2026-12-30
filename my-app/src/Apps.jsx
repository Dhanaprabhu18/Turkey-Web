
// import React, { useEffect, useState } from "react";

// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link,
//   useLocation
// } from "react-router-dom";

// // COMPONENT IMPORTS
// import About from "./About.jsx";
// import Product from "./Product.jsx";
// import ProductDetail from "./ProductDetail.jsx";
// import Service from "./Service.jsx";

// // IMAGE IMPORT
// import SolarWaterHeater from "./assets/solarwaterheater.png";

// // CSS IMPORTS
// import "./index2.css";



// // ================= WEBSITE COMPONENT =================

// function Website() {

//   const location = useLocation();

//   const [activeSection, setActiveSection] = useState("home");

//   const isHome = location.pathname === "/";

//   const enquiryProduct = location.state?.enquiryProduct || "";


//   // ================= SCROLL MANAGEMENT =================

//   useEffect(() => {

//     if (!isHome) {

//       setActiveSection("about");

//       window.scrollTo({
//         top: 0,
//         behavior: "auto"
//       });

//       return;
//     }

//     if (location.hash) {

//       const targetId = location.hash.substring(1);

//       const timer = setTimeout(() => {

//         const target = document.getElementById(targetId);

//         if (target) {

//           target.scrollIntoView({
//             behavior: "smooth",
//             block: "start"
//           });

//           setActiveSection(targetId);

//         }

//       }, 100);

//       return () => clearTimeout(timer);

//     } else {

//       setActiveSection("home");

//       window.scrollTo({
//         top: 0,
//         behavior: "auto"
//       });

//     }

//   }, [
//     location.pathname,
//     location.hash,
//     location.state,
//     isHome
//   ]);


//   // ================= ACTIVE NAVBAR SECTION =================

//   useEffect(() => {

//     if (!isHome) return;

//     const sections = document.querySelectorAll(
//       "#home, #home-about, #product, #service, #contact"
//     );

//     if (!sections.length) return;

//     const observer = new IntersectionObserver(

//       (entries) => {

//         entries.forEach((entry) => {

//           if (entry.isIntersecting) {

//             setActiveSection(entry.target.id);

//           }

//         });

//       },

//       {
//         root: null,
//         rootMargin: "-20% 0px -65% 0px",
//         threshold: 0
//       }

//     );

//     sections.forEach((section) => {
//       observer.observe(section);
//     });

//     return () => observer.disconnect();

//   }, [isHome]);


//   // ================= NAVBAR LINK CLASS =================

//   const navClass = (section) => {

//     return isHome && activeSection === section
//       ? "active"
//       : "";

//   };


//   return (

//     <div className="website">

//       {/* ================= NAVBAR ================= */}

//       <header className="navbar">

//         <Link to="/" className="logo-section">

//           <div className="brand">

//             <h2>TURKEYBERRY</h2>

//             <span>PRIVATE LIMITED</span>

//           </div>

//         </Link>


//         <nav>

//           <Link
//             to="/"
//             className={navClass("home")}
//           >
//             Home
//           </Link>


//           <Link
//             to="/#home-about"
//             className={navClass("home-about")}
//           >
//             About
//           </Link>

         


//           <Link
//             to="/#product"
//             className={navClass("product")}
//           >
//             Product
//           </Link>


//           <Link
//             to="/#service"
//             className={navClass("service")}
//           >
//             Our Service
//           </Link>


//           <Link
//             to="/#contact"
//             className={navClass("contact")}
//           >
//             Contact
//           </Link>

//         </nav>

//       </header>


//       {/* ================= PAGE ROUTING ================= */}

//       <Routes>

//         {/* ================= HOME PAGE ================= */}

//         <Route
//           path="/"
//           element={

//             <>

//               {/* ================= HERO SECTION ================= */}

//               <main className="hero" id="home">

//                 <div className="hero-overlay"></div>

//                 <div className="hero-light"></div>


//                 <div className="hero-layout">


//                   {/* LEFT CONTENT */}

//                   <div className="hero-content">

//                     <span className="hero-tag">
//                       SMART ENERGY SOLUTIONS
//                     </span>


//                     <h1>

//                       Smart Energy

//                       <span> Solutions.</span>

//                       <br />

//                       Powering a

//                       <span> Brighter Future.</span>

//                     </h1>


//                     <p>

//                       Harness the Power of Solar Energy.

//                       Innovative Solar Water Heating

//                       and Power Backup Solutions

//                       for Modern Living.

//                     </p>


//                     <div className="hero-buttons">

//                       <Link
//                         to="/#home-about"
//                         className="primary-btn"
//                       >
//                         Explore Us →
//                       </Link>


//                       <Link
//                         to="/#contact"
//                         className="secondary-btn"
//                       >
//                         Contact Us ↗
//                       </Link>

//                     </div>


//                     <div className="hero-bottom-text">

//                       <span>Solar Water Heater</span>

//                       <span>Battery</span>

//                       <span>Inverter</span>

//                     </div>

//                   </div>


//                   {/* RIGHT SIDE EXIDE INVERTER */}

//                   <div className="hero-visual">

//                     <div className="inverter-glow"></div>

//                     <div className="inverter-ring"></div>

//                     <span className="inverter-caption">
//                       EXIDE HOME INVERTER
//                     </span>

//                   </div>


//                 </div>

//               </main>


//               {/* ================= HOME ABOUT ================= */}

//               <section
//                 id="home-about"
//                 className="about-section"
//               >

//                 <div className="about-container">


//                   {/* LEFT SIDE IMAGE */}

//                   <div className="about-image">

//                     <img
//                       src={SolarWaterHeater}
//                       alt="Turkey Berry Solar Water Heater"
//                     />

//                   </div>


//                   {/* RIGHT SIDE CONTENT */}

//                   <div className="about-content">

//                     <span className="about-subtitle">
//                       ABOUT US
//                     </span>


//                     <h2>
//                       Welcome to
//                       <span> Turkey Berry</span>
//                     </h2>


//                     <h3>Who We Are</h3>


//                     <p>

//                       Welcome to Turkey Berry Pvt Ltd.

//                       We are committed to providing quality

//                       products and reliable solutions to our

//                       customers.

//                     </p>


//                     <p>

//                       Our focus is on product quality,

//                       customer satisfaction and excellent

//                       service. We continuously work to provide

//                       dependable solutions for our customers.

//                     </p>


//                     <Link
//                       to="/aboutus"
//                       className="primary-btn about-read-btn"
//                     >
//                       Read More →
//                     </Link>

//                   </div>


//                 </div>

//               </section>


//               {/* ================= PRODUCT SECTION ================= */}

//               <section
//                 id="product"
//                 className="page-section product-wrapper"
//               >

//                 <Product />

//               </section>


//               {/* ================= SERVICE SECTION ================= */}

//               <section
//                 id="service"
//                 className="page-section service-wrapper"
//               >

//                 <Service />

//               </section>


//               {/* ================= CONTACT SECTION ================= */}

//               <section
//                 id="contact"
//                 className="contact-section page-section"
//               >

//                 <div className="contact-content">

//                   <span className="section-tag">
//                     GET IN TOUCH
//                   </span>


//                   <h2>

//                     Let's Build a

//                     <span> Brighter Future.</span>

//                   </h2>


//                   {/* SELECTED PRODUCT */}

//                   {enquiryProduct && (

//                     <div className="selected-enquiry">

//                       <p>PRODUCT ENQUIRY</p>

//                       <h3>{enquiryProduct}</h3>

//                     </div>

//                   )}


//                   <p>

//                     Looking for reliable solar energy,

//                     solar water heating or power backup

//                     solutions? Connect with

//                     Turkeyberry Private Limited.

//                   </p>


//                   <a
//                     href={`mailto:?subject=${encodeURIComponent(
//                       enquiryProduct
//                         ? `Enquiry about ${enquiryProduct}`
//                         : "Product Enquiry - Turkeyberry"
//                     )}`}
//                     className="contact-btn"
//                   >

//                     Contact Our Team ↗

//                   </a>


//                 </div>

//               </section>

//             </>

//           }
//         />


//         {/* ================= SEPARATE ABOUT PAGE ================= */}

//         <Route
//           path="/aboutus"
//           element={<About />}
//         />


//         {/* ================= 404 PAGE ================= */}

//         <Route
//           path="*"
//           element={

//             <div className="not-found">

//               <h2>Page Not Found</h2>

//               <p>
//                 Sorry, the page you are looking for
//                 does not exist.
//               </p>

//               <Link
//                 to="/"
//                 className="primary-btn"
//               >
//                 Back to Home
//               </Link>

//             </div>

//           }
//         />

//       </Routes>


//       {/* ================= FOOTER ================= */}

//       <footer className="footer">

//         <div className="footer-brand">

         

//         </div>


//         <p>

//           © 2026 TURKEYBERRY PRIVATE LIMITED

//           – All Rights Reserved

//         </p>

//       </footer>


//     </div>

//   );

// }


// // ================= MAIN APP =================

// function App() {

//   return (

//     <BrowserRouter>

//       <Website />

//     </BrowserRouter>

//   );

// }

// export default App;

// import React, { useEffect, useState } from "react";

// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link,
//   useLocation
// } from "react-router-dom";

// import About from "./About.jsx";
// import Product from "./Product.jsx";
// import Service from "./Service.jsx";

// import SolarWaterHeater from "./assets/solarwaterheater.png";

// import "./index.css";


// // =============================================
// // WEBSITE COMPONENT
// // =============================================

// function Website() {

//   const location = useLocation();

//   const [activeSection, setActiveSection] = useState("home");
//   const [menuOpen, setMenuOpen] = useState(false);

//   const isHome = location.pathname === "/";
//   const isProducts = location.pathname === "/products";

//   const enquiryProduct = location.state?.enquiryProduct || "";


//   // =============================================
//   // PAGE SCROLL MANAGEMENT
//   // =============================================

//   useEffect(() => {

//     setMenuOpen(false);

//     if (isProducts) {

//       setActiveSection("product");

//       if (location.hash) {

//         const targetId = location.hash.substring(1);

//         const timer = setTimeout(() => {

//           const target = document.getElementById(targetId);

//           if (target) {
//             target.scrollIntoView({
//               behavior: "smooth",
//               block: "start"
//             });
//           }

//         }, 150);

//         return () => clearTimeout(timer);

//       } else {

//         window.scrollTo({
//           top: 0,
//           behavior: "auto"
//         });

//       }

//       return;
//     }


//     if (!isHome) {

//       setActiveSection("");

//       window.scrollTo({
//         top: 0,
//         behavior: "auto"
//       });

//       return;
//     }


//     if (location.hash) {

//       const targetId = location.hash.substring(1);

//       const timer = setTimeout(() => {

//         const target = document.getElementById(targetId);

//         if (target) {

//           target.scrollIntoView({
//             behavior: "smooth",
//             block: "start"
//           });

//           setActiveSection(targetId);

//         }

//       }, 150);

//       return () => clearTimeout(timer);

//     } else {

//       setActiveSection("home");

//       window.scrollTo({
//         top: 0,
//         behavior: "auto"
//       });

//     }

//   }, [
//     location.pathname,
//     location.hash,
//     location.state,
//     isHome,
//     isProducts
//   ]);


//   // =============================================
//   // ACTIVE HOME NAVBAR SECTION
//   // =============================================

//   useEffect(() => {

//     if (!isHome) return;

//     const sections = document.querySelectorAll(
//       "#home, #home-about, #product, #service, #contact"
//     );

//     if (!sections.length) return;

//     const observer = new IntersectionObserver(

//       (entries) => {

//         entries.forEach((entry) => {

//           if (entry.isIntersecting) {
//             setActiveSection(entry.target.id);
//           }

//         });

//       },

//       {
//         root: null,
//         rootMargin: "-20% 0px -65% 0px",
//         threshold: 0
//       }

//     );

//     sections.forEach((section) => {
//       observer.observe(section);
//     });

//     return () => observer.disconnect();

//   }, [isHome]);


//   // =============================================
//   // NAVBAR ACTIVE CLASS
//   // =============================================

//   const navClass = (section) => {

//     return isHome && activeSection === section
//       ? "active"
//       : "";

//   };


//   return (

//     <div className="website">


//       {/* =====================================
//           NAVBAR
//       ===================================== */}

//       <header className="navbar">

//         <div className="navbar-container">

//           <Link to="/" className="logo-section">

//             <div className="brand">

//               <h2>TURKEYBERRY</h2>

//               <span>PRIVATE LIMITED</span>

//             </div>

//           </Link>




//           <nav className={menuOpen ? "nav-links open" : "nav-links"}>

//             <Link
//               to="/"
//               className={navClass("home")}
//             >
//               Home
//             </Link>


//             <Link
//               to="/#home-about"
//               className={navClass("home-about")}
//             >
//               About
//             </Link>


//             {/* EXISTING PRODUCT NAV LINK */}

//             <Link
//               to="/products"
//               className={isProducts ? "active" : navClass("product")}
//             >
//               Product
//             </Link>


//             <Link
//               to="/#service"
//               className={navClass("service")}
//             >
//               Our Service
//             </Link>


//             <Link
//               to="/#contact"
//               className={navClass("contact")}
//             >
//               Contact
//             </Link>

//           </nav>

//         </div>

//       </header>



//       {/* =====================================
//           ROUTING
//       ===================================== */}

//       <Routes>


//         {/* =====================================
//             HOME PAGE
//         ===================================== */}

//         <Route
//           path="/"
//           element={

//             <>

//               {/* HERO SECTION */}

//               <main className="hero" id="home">

//                 <div className="hero-overlay"></div>

//                 <div className="hero-light"></div>


//                 <div className="hero-layout">


//                   <div className="hero-content">

//                     <span className="hero-tag">
//                       SMART ENERGY SOLUTIONS
//                     </span>


//                     <h1>
//                       Smart Energy
//                       <span> Solutions.</span>
//                       <br />
//                       Powering a
//                       <span> Brighter Future.</span>
//                     </h1>


//                     <p>
//                       Harness the Power of Solar Energy.
//                       Innovative Solar Water Heating
//                       and Power Backup Solutions
//                       for Modern Living.
//                     </p>


//                     <div className="hero-buttons">

//                       <Link
//                         to="/#home-about"
//                         className="primary-btn"
//                       >
//                         Explore Us →
//                       </Link>


//                       <Link
//                         to="/#contact"
//                         className="secondary-btn"
//                       >
//                         Contact Us ↗
//                       </Link>

//                     </div>


//                     <div className="hero-bottom-text">

//                       <span>Solar Water Heater</span>
//                       <span>Battery</span>
//                       <span>Inverter</span>

//                     </div>

//                   </div>



//                   {/* RIGHT SIDE VISUAL */}

//                   <div className="hero-visual">

//                     <div className="inverter-glow"></div>

//                     <div className="inverter-ring"></div>

                 

//                   </div>


//                 </div>

//               </main>



//               {/* =====================================
//                   ABOUT SECTION
//               ===================================== */}

//               <section
//                 id="home-about"
//                 className="about-section"
//               >

//                 <div className="about-container">


//                   <div className="about-image">

//                     <img
//                       src={SolarWaterHeater}
//                       alt="Turkeyberry Solar Water Heater"
//                     />

//                   </div>



//                   <div className="about-content">

//                     <span className="about-subtitle">
//                       ABOUT US
//                     </span>


//                     <h2>
//                       Welcome to
//                       <span> Turkey Berry</span>
//                     </h2>


//                     <h3>Who We Are</h3>


//                     <p>
//                       Welcome to Turkey Berry Pvt Ltd.
//                       We are committed to providing quality
//                       products and reliable solutions to our
//                       customers.
//                     </p>


//                     <p>
//                       Our focus is on product quality,
//                       customer satisfaction and excellent
//                       service. We continuously work to provide
//                       dependable solutions for our customers.
//                     </p>


//                     <Link
//                       to="/aboutus"
//                       className="primary-btn about-read-btn"
//                     >
//                       Read More →
//                     </Link>

//                   </div>

//                 </div>

//               </section>



//               {/* =====================================
//                   HOME PRODUCT SECTION
//                   THREE PRODUCT CARDS
//               ===================================== */}

//               <section
//                 id="product"
//                 className="page-section product-wrapper"
//               >

//                 <Product preview={true} />

//               </section>



//               {/* =====================================
//                   SERVICE SECTION
//               ===================================== */}

//               <section
//                 id="service"
//                 className="page-section service-wrapper"
//               >

//                 <Service />

//               </section>



//               {/* =====================================
//                   CONTACT SECTION
//               ===================================== */}

//               <section
//                 id="contact"
//                 className="contact-section page-section"
//               >

//                 <div className="contact-content">

//                   <span className="section-tag">
//                     GET IN TOUCH
//                   </span>


//                   <h2>
//                     Let's Build a
//                     <span> Brighter Future.</span>
//                   </h2>


//                   {enquiryProduct && (

//                     <div className="selected-enquiry">

//                       <p>PRODUCT ENQUIRY</p>

//                       <h3>{enquiryProduct}</h3>

//                     </div>

//                   )}


//                   <p>
//                     Looking for reliable solar energy,
//                     solar water heating or power backup
//                     solutions? Connect with
//                     Turkeyberry Private Limited.
//                   </p>


//                   <a
//                     href={`mailto:?subject=${encodeURIComponent(
//                       enquiryProduct
//                         ? `Enquiry about ${enquiryProduct}`
//                         : "Product Enquiry - Turkeyberry"
//                     )}`}
//                     className="contact-btn"
//                   >
//                     Contact Our Team ↗
//                   </a>

//                 </div>

//               </section>

//             </>

//           }
//         />



//         {/* =====================================
//             FULL PRODUCTS PAGE
//         ===================================== */}

//         <Route
//           path="/products"
//           element={<Product />}
//         />



//         {/* =====================================
//             ABOUT PAGE
//         ===================================== */}

//         <Route
//           path="/aboutus"
//           element={<About />}
//         />


//         {/* =====================================
//             404 PAGE
//         ===================================== */}

//         <Route
//           path="*"
//           element={

//             <div className="not-found">

//               <h2>Page Not Found</h2>

//               <p>
//                 Sorry, the page you are looking for
//                 does not exist.
//               </p>

//               <Link
//                 to="/"
//                 className="primary-btn"
//               >
//                 Back to Home
//               </Link>

//             </div>

//           }
//         />

//       </Routes>



//       {/* =====================================
//           FOOTER
//       ===================================== */}

//       <footer className="footer">

//         <p>
//      TURKEYBERRY PRIVATE LIMITED
//           – All Rights Reserved
//         </p>

//       </footer>


//     </div>

//   );

// }



// // =============================================
// // MAIN APP
// // =============================================

// function App() {

//   return (

//     <BrowserRouter>

//       <Website />

//     </BrowserRouter>

//   );

// }

// export default App;



            





// import React, { useEffect, useState } from "react";

// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link,
//   useLocation,
//   useNavigate
// } from "react-router-dom";

// import About from "./About.jsx";
// import Product from "./Product.jsx";
// import Service from "./Service.jsx";

// import SolarWaterHeater from "./assets/solarwaterheater.png";

// import "./index6.css";

// // =============================================
// // PRODUCT SEARCH DATA
// // =============================================

// const products = [
//   { name: "Solar Water Heater 100 LPD", size: "100 LPD", id: "solar-water-heater-100-lpd" },
//   { name: "Solar Water Heater 150 LPD", size: "150 LPD", id: "solar-water-heater-150-lpd" },
//   { name: "Solar Water Heater 200 LPD", size: "200 LPD", id: "solar-water-heater-200-lpd" },
//   { name: "Solar Water Heater 250 LPD", size: "250 LPD", id: "solar-water-heater-250-lpd" }
// ];

// // =============================================
// // WEBSITE COMPONENT
// // =============================================

// function Website() {

//   const location = useLocation();
//   const navigate = useNavigate();

//   const [activeSection, setActiveSection] = useState("home");
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [searchText, setSearchText] = useState("");

//   const isHome = location.pathname === "/";
//   const isProducts = location.pathname === "/products";

//   const enquiryProduct = location.state?.enquiryProduct || "";

//   // =============================================
//   // PRODUCT SEARCH FILTER
//   // =============================================

//   const filteredProducts = searchText.trim()
//     ? products.filter((item) =>
//         `${item.name} ${item.size} water heater solar`
//           .toLowerCase()
//           .includes(searchText.trim().toLowerCase())
//       )
//     : [];

//   const openProduct = (item) => {
//     setSearchText("");
//     setMenuOpen(false);
//     navigate(`/products#${item.id}`, {
//       state: { selectedProduct: item.name }
//     });
//   };

//   // =============================================
//   // PAGE SCROLL MANAGEMENT
//   // =============================================

//   useEffect(() => {

//     setMenuOpen(false);

//     if (isProducts) {

//       setActiveSection("product");

//       if (location.hash) {
//         const targetId = location.hash.substring(1);

//         const timer = setTimeout(() => {
//           const target = document.getElementById(targetId);

//           if (target) {
//             target.scrollIntoView({
//               behavior: "smooth",
//               block: "start"
//             });
//           }
//         }, 250);

//         return () => clearTimeout(timer);
//       } else {
//         window.scrollTo({ top: 0, behavior: "auto" });
//       }

//       return;
//     }

//     if (!isHome) {
//       setActiveSection("");
//       window.scrollTo({ top: 0, behavior: "auto" });
//       return;
//     }

//     if (location.hash) {
//       const targetId = location.hash.substring(1);

//       const timer = setTimeout(() => {
//         const target = document.getElementById(targetId);

//         if (target) {
//           target.scrollIntoView({
//             behavior: "smooth",
//             block: "start"
//           });

//           setActiveSection(targetId);
//         }
//       }, 250);

//       return () => clearTimeout(timer);
//     } else {
//       setActiveSection("home");
//       window.scrollTo({ top: 0, behavior: "auto" });
//     }

//   }, [location.pathname, location.hash, location.state, isHome, isProducts]);

//   // =============================================
//   // ACTIVE NAVBAR SECTION
//   // =============================================

//   useEffect(() => {

//     if (!isHome) return;

//     const sections = document.querySelectorAll(
//       "#home, #home-about, #product, #service, #contact"
//     );

//     if (!sections.length) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setActiveSection(entry.target.id);
//           }
//         });
//       },
//       {
//         rootMargin: "-20% 0px -65% 0px",
//         threshold: 0
//       }
//     );

//     sections.forEach((section) => observer.observe(section));

//     return () => observer.disconnect();

//   }, [isHome]);

//   const navClass = (section) =>
//     isHome && activeSection === section ? "active" : "";

//   // =============================================
//   // CLOSE MENU
//   // =============================================

//   const closeMenu = () => setMenuOpen(false);

//   return (

//     <div className="website">

//       {/* =====================================
//           MAIN NAVBAR
//       ===================================== */}

//       <header className="navbar">

//         <div className="navbar-container">

//           {/* LEFT SIDE: MENU + COMPANY */}

//           <div className="navbar-left">

//             <button
//               className={`menu-toggle ${menuOpen ? "menu-active" : ""}`}
//               onClick={() => setMenuOpen(!menuOpen)}
//               aria-label={menuOpen ? "Close menu" : "Open menu"}
//               aria-expanded={menuOpen}
//             >
//               {menuOpen ? "✕" : "☰"}
//             </button>

//             <Link to="/" className="logo-section" onClick={closeMenu}>
//               <div className="brand">
//                 <h2>TURKEYBERRY</h2>
//                 <span>PRIVATE LIMITED</span>
//               </div>
//             </Link>

//           </div>

//           {/* RIGHT SIDE: NAVIGATION */}

//           <nav className="nav-links">

//             <Link to="/" className={navClass("home")}>
//               Home
//             </Link>

//             <Link to="/#home-about" className={navClass("home-about")}>
//               About
//             </Link>

//             <Link
//               to="/products"
//               className={isProducts ? "active" : navClass("product")}
//             >
//               Products
//             </Link>

//             <Link to="/#service" className={navClass("service")}>
//               Services
//             </Link>

//             <Link to="/#contact" className={navClass("contact")}>
//               Contact
//             </Link>

//           </nav>

//         </div>

//       </header>

//       {/* =====================================
//           LEFT SIDE MENU
//       ===================================== */}

//       <div
//         className={`menu-backdrop ${menuOpen ? "show" : ""}`}
//         onClick={closeMenu}
//       />

//       <aside className={`side-menu ${menuOpen ? "open" : ""}`}>

//         <div className="side-menu-header">
//           <div>
//             <h3>TURKEYBERRY</h3>
//             <span>PRIVATE LIMITED</span>
//           </div>

//           <button type="button" onClick={closeMenu} aria-label="Close menu">✕</button>
//         </div>

//         <div className="side-menu-links">

//           <Link to="/" onClick={closeMenu}>
//             <span>⌂</span> Home
//           </Link>

//           <Link to="/#home-about" onClick={closeMenu}>
//             <span>▣</span> Introduction
//           </Link>

//         </div>

//         {/* SOLAR WATER HEATER SEARCH - ONLY INSIDE DROPDOWN */}

//         <div className="side-menu-product-search">
//           <label className="side-menu-search-label">
//             <span>☀</span> Solar Water Heater
//           </label>

//           <div className="search-box-wrapper side-menu-search-box">
//             <span className="search-icon">⌕</span>

//             <input
//               type="search"
//               placeholder="Search 100, 150, 200, 250 LPD..."
//               value={searchText}
//               onChange={(e) => setSearchText(e.target.value)}
//               aria-label="Search Solar Water Heater capacity"
//             />

//             {searchText && (
//               <button
//                 type="button"
//                 className="clear-search"
//                 onClick={() => setSearchText("")}
//                 aria-label="Clear search"
//               >
//                 ✕
//               </button>
//             )}
//           </div>

//           {searchText.trim() && (
//             <div className="search-results side-menu-search-results">
//               {filteredProducts.length > 0 ? (
//                 filteredProducts.map((item) => (
//                   <button
//                     type="button"
//                     key={item.id}
//                     className="search-result-item"
//                     onClick={() => openProduct(item)}
//                   >
//                     <span className="result-product-icon">☀</span>

//                     <span className="result-product-name">
//                       <strong>{item.name}</strong>
//                       <small>Solar Water Heater</small>
//                     </span>

//                     <span className="result-arrow">→</span>
//                   </button>
//                 ))
//               ) : (
//                 <div className="no-search-result">
//                   No matching Solar Water Heater found.
//                 </div>
//               )}
//             </div>
//           )}
//         </div>

//         <div className="side-menu-links side-menu-contact-link">
//           <Link to="/#contact" onClick={closeMenu}>
//             <span>✉</span> Contact
//           </Link>
//         </div>

//         <div className="side-menu-footer">
//           TURKEYBERRY PRIVATE LIMITED
//         </div>

//       </aside>

//       {/* Solar Water Heater search is intentionally placed inside the dropdown menu. */}

//       {/* =====================================
//           ROUTING
//       ===================================== */}

//       <Routes>

//         {/* HOME PAGE */}

//         <Route
//           path="/"
//           element={

//             <>

//               {/* HERO SECTION */}

//               <main className="hero" id="home">

//                 <div className="hero-overlay" />
//                 <div className="hero-light" />

//                 <div className="hero-layout">

//                   <div className="hero-content">


//                     <h1>
//                       Smart Energy
//                       <span> Solutions.</span>
//                       <br />
//                       Powering a
//                       <span> Brighter Future.</span>
//                     </h1>

//                     <p>
//                       Harness the Power of Solar Energy.
//                       Innovative Solar Water Heating
//                       and Power Backup Solutions
//                       for Modern Living.
//                     </p>

//                     <div className="hero-buttons">

//                       <Link to="/#home-about" className="primary-btn">
//                         Explore Us →
//                       </Link>

//                       <Link to="/#contact" className="secondary-btn">
//                         Contact Us ↗
//                       </Link>

//                     </div>

//                     <div className="hero-bottom-text">
//                       <span>Solar Water Heater</span>
//                       <span>Battery</span>
//                       <span>Inverter</span>
//                     </div>

//                   </div>

//                   <div className="hero-visual">
                   
//                   </div>

//                 </div>

//               </main>

//               {/* ABOUT SECTION */}

//               <section id="home-about" className="about-section">

//                 <div className="about-container">

//                   <div className="about-image">
//                     <img
//                       src={SolarWaterHeater}
//                       alt="Turkeyberry Solar Water Heater"
//                     />
//                   </div>

//                   <div className="about-content">

//                     <span className="about-subtitle">ABOUT US</span>

//                     <h2>
//                       Welcome to
//                       <span> Turkey Berry</span>
//                     </h2>

//                     <h3>Who We Are</h3>

//                     <p>
//                       Welcome to Turkey Berry Pvt Ltd.
//                       We are committed to providing quality
//                       products and reliable solutions to our
//                       customers.
//                     </p>

//                     <p>
//                       Our focus is on product quality,
//                       customer satisfaction and excellent
//                       service. We continuously work to provide
//                       dependable solutions for our customers.
//                     </p>

//                     <Link to="/aboutus" className="primary-btn about-read-btn">
//                       Read More →
//                     </Link>

//                   </div>

//                 </div>

//               </section>

//               {/* PRODUCT SECTION */}

//               <section id="product" className="page-section product-wrapper">
//                 <Product preview={true} />
//               </section>

//               {/* SERVICE SECTION */}

//               <section id="service" className="page-section service-wrapper">
//                 <Service />
//               </section>

//               {/* CONTACT SECTION */}

//               <section id="contact" className="contact-section page-section">

//                 <div className="contact-content">

//                   <span className="section-tag">GET IN TOUCH</span>

//                   <h2>
//                     Let's Build a
//                     <span> Brighter Future.</span>
//                   </h2>

//                   {enquiryProduct && (
//                     <div className="selected-enquiry">
//                       <p>PRODUCT ENQUIRY</p>
//                       <h3>{enquiryProduct}</h3>
//                     </div>
//                   )}

//                   <p>
//                     Looking for reliable solar energy,
//                     solar water heating or power backup
//                     solutions? Connect with
//                     Turkeyberry Private Limited.
//                   </p>

//                   <a
//                     href={`mailto:?subject=${encodeURIComponent(
//                       enquiryProduct
//                         ? `Enquiry about ${enquiryProduct}`
//                         : "Product Enquiry - Turkeyberry"
//                     )}`}
//                     className="contact-btn"
//                   >
//                     Contact Our Team ↗
//                   </a>

//                 </div>

//               </section>

//             </>

//           }
//         />

//         {/* FULL PRODUCTS PAGE */}

//         <Route
//           path="/products"
//           element={<Product searchTerm={location.state?.selectedProduct || ""} />}
//         />

//         {/* ABOUT PAGE */}

//         <Route path="/aboutus" element={<About />} />

//         {/* 404 PAGE */}

//         <Route
//           path="*"
//           element={
//             <div className="not-found">
//               <h2>Page Not Found</h2>
//               <p>
//                 Sorry, the page you are looking for
//                 does not exist.
//               </p>
//               <Link to="/" className="primary-btn">
//                 Back to Home
//               </Link>
//             </div>
//           }
//         />

//       </Routes>

//       {/* FOOTER */}

//       <footer className="footer">
//         <p>
//           TURKEYBERRY PRIVATE LIMITED – All Rights Reserved
//         </p>
//       </footer>

//     </div>

//   );

// }

// // =============================================
// // MAIN APP
// // =============================================

// function App() {
//   return (
//     <BrowserRouter>
//       <Website />
//     </BrowserRouter>
//   );
// }

// export default App;


// import React, { useEffect, useState } from "react";

// import {
//   BrowserRouter,
//   Routes,
//    Route,
//   Link,
//   useLocation
// } from "react-router-dom";

// import About from "./About.jsx";
// import Product from "./Product.jsx";
// import Service from "./Service.jsx";

// import SolarWaterHeater from "./assets/solarwaterheater.png";

// import "./index6.css";
// import "./solar-product-view.css";

// // =============================================
// // TURKEYBERRY SOLAR PRODUCT DATABASE
// // =============================================

// const solarProducts = [
//   {
//     capacity: 100,
//     name: "100 LPD Solar Water Heater",
//     model: "Compact Domestic Solar Water Heater",
//     finish: "Silver / Stainless Steel appearance",
//     technology: "Solar Thermal Water Heating",
//     application: "Small households and domestic applications",
//     description:
//       "The 100 LPD Solar Water Heater is a compact solar water heating solution designed for everyday domestic hot water requirements. It captures energy from sunlight and uses solar thermal technology to heat water. Its compact capacity makes it a practical option for smaller households looking to reduce conventional electricity consumption.",
//     advantages: [
//       "Compact solar water heating solution",
//       "Designed for daily domestic hot water needs",
//       "Uses renewable solar energy",
//       "Helps reduce electricity consumption",
//       "Suitable for residential installation",
//       "Simple and practical system design"
//     ],
//     suitableFor:
//       "Small homes, apartments and individual households.",
//     image: SolarWaterHeater
//   },

//   {
//     capacity: 150,
//     name: "150 LPD Solar Water Heater",
//     model: "Domestic Solar Water Heating System",
//     finish: "Silver / Stainless Steel appearance",
//     technology: "Solar Thermal Water Heating",
//     application: "Regular family water heating requirements",
//     description:
//       "The 150 LPD Solar Water Heater is designed to provide a dependable hot water solution for households with regular daily requirements. The system utilizes sunlight as its primary energy source and supports energy-efficient water heating for bathing, cleaning and other domestic activities.",
//     advantages: [
//       "Designed for regular family usage",
//       "Efficient utilization of solar energy",
//       "Suitable for daily hot water requirements",
//       "Helps minimize conventional energy usage",
//       "Practical rooftop installation",
//       "Suitable for residential applications"
//     ],
//     suitableFor:
//       "Family residences, apartments and domestic properties.",
//     image: SolarWaterHeater
//   },

//   {
//     capacity: 200,
//     name: "200 LPD Solar Water Heater",
//     model: "Standard Capacity Solar Water Heater",
//     finish: "Silver / Stainless Steel appearance",
//     technology: "Solar Thermal Water Heating",
//     application: "Medium-sized household requirements",
//     description:
//       "The 200 LPD Solar Water Heater is designed for medium-sized households that require a regular supply of hot water. It utilizes solar energy to heat water and provides an energy-conscious alternative to conventional electric water heating. Its capacity makes it suitable for residential properties and selected small commercial applications.",
//     advantages: [
//       "200 litres per day nominal capacity",
//       "Solar-powered water heating",
//       "Suitable for medium-sized households",
//       "Supports reduced electricity consumption",
//       "Designed for regular hot water usage",
//       "Suitable for domestic and selected commercial applications"
//     ],
//     suitableFor:
//       "Family houses, small offices, guest houses and residential properties.",
//     image: SolarWaterHeater
//   },

//   {
//     capacity: 250,
//     name: "250 LPD Solar Water Heater",
//     model: "High Capacity Domestic Solar Water Heater",
//     finish: "Silver / Stainless Steel appearance",
//     technology: "Solar Thermal Water Heating",
//     application: "Higher daily hot water requirements",
//     description:
//       "The 250 LPD Solar Water Heater is developed for properties with higher daily hot water requirements. The system uses solar thermal energy to heat water and helps reduce the need for conventional electricity. It is a suitable choice for larger families and properties that require additional hot water capacity.",
//     advantages: [
//       "250 litres per day nominal capacity",
//       "Designed for increased hot water requirements",
//       "Utilizes renewable solar energy",
//       "Helps reduce electricity dependency",
//       "Suitable for larger domestic properties",
//       "Useful for selected commercial applications"
//     ],
//     suitableFor:
//       "Larger homes, guest houses and small commercial properties.",
//     image: SolarWaterHeater
//   },

//   {
//     capacity: 300,
//     name: "300 LPD Solar Water Heater",
//     model: "Large Capacity Solar Water Heater",
//     finish: "Silver / Stainless Steel appearance",
//     technology: "Solar Thermal Water Heating",
//     application: "Large household and commercial requirements",
//     description:
//       "The 300 LPD Solar Water Heater is designed for larger properties requiring a higher volume of hot water. It makes use of available sunlight for water heating and supports energy-efficient operation. The system can be considered for residential and commercial properties according to their daily water consumption and installation requirements.",
//     advantages: [
//       "300 litres per day nominal capacity",
//       "Suitable for higher water consumption",
//       "Uses solar thermal energy",
//       "Helps reduce conventional energy usage",
//       "Suitable for larger residential properties",
//       "Can support selected commercial applications"
//     ],
//     suitableFor:
//       "Large residences, guest houses, offices and commercial buildings.",
//     image: SolarWaterHeater
//   },

//   {
//     capacity: 500,
//     name: "500 LPD Solar Water Heater",
//     model: "Commercial Solar Water Heating System",
//     finish: "Silver / Stainless Steel appearance",
//     technology: "Solar Thermal Water Heating",
//     application: "Large-scale hot water requirements",
//     description:
//       "The 500 LPD Solar Water Heater is intended for properties with substantial daily hot water requirements. It utilizes solar thermal energy to support larger-scale water heating needs. This capacity can be considered for commercial establishments and institutions after evaluating their water consumption, installation space and operating requirements.",
//     advantages: [
//       "500 litres per day nominal capacity",
//       "Designed for large-scale hot water requirements",
//       "Solar energy-based water heating",
//       "Supports energy-saving objectives",
//       "Suitable for commercial planning",
//       "Can be considered for institutional applications"
//     ],
//     suitableFor:
//       "Hotels, hostels, institutions and commercial establishments.",
//     image: SolarWaterHeater
//   }
// ];

// // =============================================
// // PRODUCT DISPLAY INSIDE THE EXISTING HERO
// // =============================================

// function SolarProductView({ product, onClose }) {

//   return (
//     <div className="solar-product-view">

//       <div className="solar-product-view-heading">

//         <span className="solar-product-eyebrow">
//           TURKEYBERRY PRIVATE LIMITED
//         </span>

//         <h1>{product.name}</h1>

//         <p>
//           Solar Water Heating Solutions for Modern Living
//         </p>

//       </div>

//       <div className="solar-product-view-layout">

//         {/* LEFT PRODUCT IMAGE */}

//         <div className="solar-product-photo">

//           <img
//             src={product.image}
//             alt={product.name}
//           />

//           <span className="solar-photo-tag">
//             SOLAR WATER HEATER
//           </span>

//           <p>
//             Product image for reference. Actual model
//             appearance may vary.
//           </p>

//         </div>

//         {/* RIGHT PRODUCT INFORMATION */}

//         <div className="solar-product-info">

//           <span className="solar-product-category">
//             PRODUCT INFORMATION
//           </span>

//           <h2>{product.name}</h2>

//           <p className="solar-product-description">
//             {product.description}
//           </p>

//           <div className="solar-product-specs">

//             <div className="solar-spec-item">
//               <span>Capacity</span>
//               <strong>{product.capacity} LPD</strong>
//             </div>

//             <div className="solar-spec-item">
//               <span>Brand</span>
//               <strong>TURKEYBERRY</strong>
//             </div>

//             <div className="solar-spec-item">
//               <span>Model</span>
//               <strong>{product.model}</strong>
//             </div>

//             <div className="solar-spec-item">
//               <span>Colour / Finish</span>
//               <strong>{product.finish}</strong>
//             </div>

//             <div className="solar-spec-item">
//               <span>Technology</span>
//               <strong>{product.technology}</strong>
//             </div>

//             <div className="solar-spec-item">
//               <span>Application</span>
//               <strong>{product.application}</strong>
//             </div>

//           </div>

//           <div className="solar-product-benefits">

//             <h3>Product Features & Benefits</h3>

//             <ul>
//               {product.advantages.map((item, index) => (
//                 <li key={index}>
//                   <span>✓</span>
//                   {item}
//                 </li>
//               ))}
//             </ul>

//           </div>

//           <div className="solar-product-usage">

//             <strong>Recommended Applications</strong>

//             <p>{product.suitableFor}</p>

//           </div>

//           <div className="solar-product-actions">

//             <a
//               href={`mailto:?subject=${encodeURIComponent(
//                 product.name + " - Product Enquiry"
//               )}`}
//               className="solar-product-quote"
//             >
//               ✉ Request Best Quote
//             </a>

//             <button
//               type="button"
//               onClick={onClose}
//               className="solar-product-back"
//             >
//               ← Back to Solar Home
//             </button>

//           </div>

//         </div>

//       </div>

//       <div className="solar-product-bottom-note">
//         <span>☀</span>
//         Smart Energy Solutions by Turkeyberry Private Limited
//       </div>

//     </div>
//   );
// }

// // =============================================
// // MAIN WEBSITE
// // =============================================

// function Website() {

//   const location = useLocation();

//   const [activeSection, setActiveSection] = useState("home");

//   const [menuOpen, setMenuOpen] = useState(false);

//   const [searchText, setSearchText] = useState("");

//   // THIS STATE CONTROLS ONLY HERO CONTENT

//   const [selectedProduct, setSelectedProduct] = useState(null);

//   const isHome = location.pathname === "/";
//   const isProducts = location.pathname === "/products";

//   const enquiryProduct =
//     location.state?.enquiryProduct || "";

//   // =============================================
//   // SEARCH FILTER
//   // =============================================

//   const filteredProducts = solarProducts.filter((item) => {

//     const query = searchText.trim().toLowerCase();

//     if (!query) return false;

//     const capacityMatch = query.match(/\d{2,3}/);

//     if (capacityMatch) {
//       return item.capacity === Number(capacityMatch[0]);
//     }

//     return (
//       item.name.toLowerCase().includes(query) ||
//       "solar water heater".includes(query) && query.length > 0
//     );

//   });

//   // =============================================
//   // SELECT PRODUCT - NO PAGE NAVIGATION
//   // =============================================

//   const openProduct = (item) => {

//     setSelectedProduct(item);

//     setSearchText("");

//     setMenuOpen(false);

//     // Stay on the same Home Page

//     window.history.replaceState(
//       window.history.state,
//       "",
//       "/"
//     );

//     // Bring the selected product into view

//     setTimeout(() => {

//       document.getElementById("home")?.scrollIntoView({
//         behavior: "smooth",
//         block: "start"
//       });

//     }, 100);

//   };

//   // =============================================
//   // RESET HOME HERO ANIMATION
//   // =============================================

//   const resetHome = () => {

//     setSelectedProduct(null);

//     setSearchText("");

//     setMenuOpen(false);

//   };

//   // =============================================
//   // PAGE SCROLL MANAGEMENT
//   // =============================================

//   useEffect(() => {

//     setMenuOpen(false);

//     if (isProducts) {

//       setActiveSection("product");

//       if (location.hash) {

//         const targetId = location.hash.substring(1);

//         const timer = setTimeout(() => {

//           document.getElementById(targetId)?.scrollIntoView({
//             behavior: "smooth",
//             block: "start"
//           });

//         }, 250);

//         return () => clearTimeout(timer);

//       } else {

//         window.scrollTo({ top: 0, behavior: "auto" });

//       }

//       return;

//     }

//     if (!isHome) {

//       setActiveSection("");

//       window.scrollTo({ top: 0, behavior: "auto" });

//       return;

//     }

//     if (location.hash) {

//       const targetId = location.hash.substring(1);

//       const timer = setTimeout(() => {

//         const target = document.getElementById(targetId);

//         if (target) {

//           target.scrollIntoView({
//             behavior: "smooth",
//             block: "start"
//           });

//           setActiveSection(targetId);

//         }

//       }, 250);

//       return () => clearTimeout(timer);

//     } else {

//       setActiveSection("home");

//       window.scrollTo({ top: 0, behavior: "auto" });

//     }

//   }, [
//     location.pathname,
//     location.hash,
//     location.state,
//     isHome,
//     isProducts
//   ]);

//   // =============================================
//   // ACTIVE NAVBAR OBSERVER
//   // =============================================

//   useEffect(() => {

//     if (!isHome) return;

//     const sections = document.querySelectorAll(
//       "#home, #home-about, #product, #service, #contact"
//     );

//     if (!sections.length) return;

//     const observer = new IntersectionObserver(
//       (entries) => {

//         entries.forEach((entry) => {

//           if (entry.isIntersecting) {

//             setActiveSection(entry.target.id);

//           }

//         });

//       },
//       {
//         rootMargin: "-20% 0px -65% 0px",
//         threshold: 0
//       }
//     );

//     sections.forEach((section) => {
//       observer.observe(section);
//     });

//     return () => observer.disconnect();

//   }, [isHome]);

//   const navClass = (section) =>
//     isHome && activeSection === section ? "active" : "";

//   const closeMenu = () => setMenuOpen(false);

//   return (

//     <div className="website">

//       {/* =====================================
//           NAVBAR
//       ===================================== */}

//       <header className="navbar">

//         <div className="navbar-container">

//           <div className="navbar-left">

//             <button
//               className={`menu-toggle ${
//                 menuOpen ? "menu-active" : ""
//               }`}
//               onClick={() => setMenuOpen(!menuOpen)}
//               aria-label="Toggle menu"
//               aria-expanded={menuOpen}
//             >
//               {menuOpen ? "✕" : "☰"}
//             </button>

//             <Link
//               to="/"
//               className="logo-section"
//               onClick={resetHome}
//             >

//               <div className="brand">

//                 <h2>TURKEYBERRY</h2>

//                 <span>PRIVATE LIMITED</span>

//               </div>

//             </Link>

//           </div>

//           {/* DESKTOP NAVIGATION */}

//           <nav className="nav-links">

//             <Link
//               to="/"
//               className={navClass("home")}
//               onClick={resetHome}
//             >
//               Home
//             </Link>

//             <Link
//               to="/#home-about"
//               className={navClass("home-about")}
//               onClick={closeMenu}
//             >
//               About
//             </Link>

//             <Link
//               to="/products"
//               className={
//                 isProducts ? "active" : navClass("product")
//               }
//             >
//               Products
//             </Link>

//             <Link
//               to="/#service"
//               className={navClass("service")}
//               onClick={closeMenu}
//             >
//               Services
//             </Link>

//             <Link
//               to="/#contact"
//               className={navClass("contact")}
//               onClick={closeMenu}
//             >
//               Contact
//             </Link>

//           </nav>

//         </div>

//       </header>

//       {/* =====================================
//           MENU BACKDROP
//       ===================================== */}

//       <div
//         className={`menu-backdrop ${
//           menuOpen ? "show" : ""
//         }`}
//         onClick={closeMenu}
//       />

//       {/* =====================================
//           DROPDOWN MENU
//       ===================================== */}

//       <aside
//         className={`side-menu ${
//           menuOpen ? "open" : ""
//         }`}
//       >

//         <div className="side-menu-header">

//           <div>

//             <h3>TURKEYBERRY</h3>

//             <span>PRIVATE LIMITED</span>

//           </div>

//           <button
//             type="button"
//             onClick={closeMenu}
//           >
//             ✕
//           </button>

//         </div>

//         <div className="side-menu-links">

//           <Link to="/" onClick={resetHome}>
//             <span>⌂</span> Home
//           </Link>

//           <Link
//             to="/#home-about"
//             onClick={closeMenu}
//           >
//             <span>▣</span> Introduction
//           </Link>

//         </div>

//         {/* PRODUCT SEARCH */}

//         <div className="side-menu-product-search">

//           <label className="side-menu-search-label">
//             ☀ Our Product Range
//           </label>

//           <div className="search-box-wrapper side-menu-search-box">

//             <input
//               type="search"
//               placeholder="Search Solar Water Heater..."
//               value={searchText}
//               onChange={(e) => setSearchText(e.target.value)}
//               aria-label="Search solar water heater"
//             />

//             {searchText && (

//               <button
//                 type="button"
//                 className="clear-search"
//                 onClick={() => setSearchText("")}
//               >
//                 ✕
//               </button>

//             )}

//             <span className="search-icon">
//               ⌕
//             </span>

//           </div>

//           <div className="solar-search-heading">
//             Solar Water Heaters ({solarProducts.length})
//           </div>

//           {/* RESULTS */}

//           {searchText.trim() ? (

//             <div className="search-results side-menu-search-results">

//               {filteredProducts.length > 0 ? (

//                 filteredProducts.map((item) => (

//                   <button
//                     key={item.capacity}
//                     type="button"
//                     className="search-result-item"
//                     onClick={() => openProduct(item)}
//                   >

//                     <img
//                       src={item.image}
//                       alt=""
//                       className="search-product-image"
//                     />

//                     <span className="result-product-name">

//                       <strong>{item.name}</strong>

//                       <small>
//                         View Product Details
//                       </small>

//                     </span>

//                     <span className="result-arrow">
//                       →
//                     </span>

//                   </button>

//                 ))

//               ) : (

//                 <div className="no-search-result">
//                   No matching Solar Water Heater found.
//                 </div>

//               )}

//             </div>

//           ) : (

//             <div className="solar-capacity-menu">

//               {solarProducts.map((item) => (

//                 <button
//                   key={item.capacity}
//                   type="button"
//                   onClick={() => openProduct(item)}
//                 >

//                   {item.name}

//                   <span>→</span>

//                 </button>

//               ))}

//             </div>

//           )}

//         </div>

//         <div className="side-menu-links side-menu-contact-link">

//           <Link
//             to="/#contact"
//             onClick={closeMenu}
//           >
//             <span>✉</span> Contact Us
//           </Link>

//         </div>

//         <div className="side-menu-footer">
//           TURKEYBERRY PRIVATE LIMITED
//         </div>

//       </aside>

//       {/* =====================================
//           WEBSITE ROUTES
//       ===================================== */}

//       <Routes>

//         {/* =================================
//             HOME PAGE
//         ================================= */}

//         <Route
//           path="/"
//           element={

//             <>

//               {/* =================================
//                   HERO - DEFAULT / PRODUCT MODE
//               ================================= */}

//               <main
//                 className={`hero ${
//                   selectedProduct
//                     ? "hero-product-mode"
//                     : ""
//                 }`}
//                 id="home"
//               >

//                 {selectedProduct ? (

//                   /* PRODUCT SEARCH SELECTED */

//                   <SolarProductView
//                     product={selectedProduct}
//                     onClose={resetHome}
//                   />

//                 ) : (

//                   /* ORIGINAL SOLAR ANIMATION HERO */

//                   <>

//                     <div className="hero-overlay" />

//                     <div className="hero-light" />

//                     <div className="hero-layout">

//                       <div className="hero-content">

//                         <h1>
//                           Smart Energy
//                           <span> Solutions.</span>
//                           <br />
//                           Powering a
//                           <span> Brighter Future.</span>
//                         </h1>

//                         <p>
//                           Harness the Power of Solar Energy.
//                           Innovative Solar Water Heating
//                           and Power Backup Solutions
//                           for Modern Living.
//                         </p>

//                         <div className="hero-buttons">

//                           <Link
//                             to="/#home-about"
//                             className="primary-btn"
//                           >
//                             Explore Us →
//                           </Link>

//                           <Link
//                             to="/#contact"
//                             className="secondary-btn"
//                           >
//                             Contact Us ↗
//                           </Link>

//                         </div>

//                         <div className="hero-bottom-text">

//                           <span>Solar Water Heater</span>

//                           <span>Battery</span>

//                           <span>Inverter</span>

//                         </div>

//                       </div>

//                       {/* EXISTING SOLAR PANEL ANIMATION */}

//                       <div className="hero-visual" />

//                     </div>

//                   </>

//                 )}

//               </main>

//               {/* =================================
//                   ABOUT SECTION
//               ================================= */}

//               <section
//                 id="home-about"
//                 className="about-section"
//               >

//                 <div className="about-container">

//                   <div className="about-image">

//                     <img
//                       src={SolarWaterHeater}
//                       alt="Turkeyberry Solar Water Heater"
//                     />

//                   </div>

//                   <div className="about-content">

//                     <span className="about-subtitle">
//                       ABOUT US
//                     </span>

//                     <h2>
//                       Welcome to
//                       <span> Turkey Berry</span>
//                     </h2>

//                     <h3>Who We Are</h3>

//                     <p>
//                       Welcome to Turkey Berry Pvt Ltd.
//                       We are committed to providing quality
//                       products and reliable solutions to our
//                       customers.
//                     </p>

//                     <p>
//                       Our focus is on product quality,
//                       customer satisfaction and excellent
//                       service. We continuously work to provide
//                       dependable solutions for our customers.
//                     </p>

//                     <Link
//                       to="/aboutus"
//                       className="primary-btn about-read-btn"
//                     >
//                       Read More →
//                     </Link>

//                   </div>

//                 </div>

//               </section>

//               {/* =================================
//                   PRODUCT SECTION
//               ================================= */}

//               <section
//                 id="product"
//                 className="page-section product-wrapper"
//               >
//                 <Product preview={true} />
//               </section>

//               {/* =================================
//                   SERVICE SECTION
//               ================================= */}

//               <section
//                 id="service"
//                 className="page-section service-wrapper"
//               >
//                 <Service />
//               </section>

//               {/* =================================
//                   CONTACT SECTION
//               ================================= */}

//               <section
//                 id="contact"
//                 className="contact-section page-section"
//               >

//                 <div className="contact-content">

//                   <span className="section-tag">
//                     GET IN TOUCH
//                   </span>

//                   <h2>
//                     Let's Build a
//                     <span> Brighter Future.</span>
//                   </h2>

//                   {enquiryProduct && (

//                     <div className="selected-enquiry">

//                       <p>PRODUCT ENQUIRY</p>

//                       <h3>{enquiryProduct}</h3>

//                     </div>

//                   )}

//                   <p>
//                     Looking for reliable solar energy,
//                     solar water heating or power backup
//                     solutions? Connect with
//                     Turkeyberry Private Limited.
//                   </p>

//                   <a
//                     href="mailto:?subject=Product%20Enquiry%20-%20Turkeyberry"
//                     className="contact-btn"
//                   >
//                     Contact Our Team ↗
//                   </a>

//                 </div>

//               </section>

//             </>

//           }
//         />

//         {/* EXISTING PRODUCT PAGE */}

//         <Route
//           path="/products"
//           element={
//             <Product
//               searchTerm={
//                 location.state?.selectedProduct || ""
//               }
//             />
//           }
//         />

//         {/* ABOUT PAGE */}

//         <Route
//           path="/aboutus"
//           element={<About />}
//         />

//         {/* 404 */}

//         <Route
//           path="*"
//           element={

//             <div className="not-found">

//               <h2>Page Not Found</h2>

//               <Link
//                 to="/"
//                 className="primary-btn"
//                 onClick={resetHome}
//               >
//                 Back to Home
//               </Link>

//             </div>

//           }
//         />

//       </Routes>

//       {/* FOOTER */}

//       <footer className="footer">

//         <p>
//           TURKEYBERRY PRIVATE LIMITED – All Rights Reserved
//         </p>

//       </footer>

//     </div>

//   );
// }

// // =============================================
// // MAIN APP
// // =============================================

// function App() {

//   return (

//     <BrowserRouter>

//       <Website />

//     </BrowserRouter>

//   );

// }

// export default App;




// import React, { useEffect, useState } from "react";

// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link,
//   useLocation
// } from "react-router-dom";

// import About from "./About.jsx";
// import Product from "./Product.jsx";
// import Service from "./Service.jsx";

// import SolarWaterHeater from "./assets/solarwaterheater.png";

// import "./index6.css";
// import "./solar-product-view.css";

// // =============================================
// // SOLAR WATER HEATER PRODUCT DATABASE
// // =============================================

// const solarProducts = [
//   {
//     capacity: 100,
//     name: "100 LPD Solar Water Heater",
//     model: "Compact Domestic Solar Water Heater",
//     colour: "Silver / Stainless Steel Finish",
//     technology: "Solar Thermal Technology",
//     application: "Small Household",
//     description:
//       "The 100 LPD Solar Water Heater is a compact solar water heating solution designed for everyday domestic hot water requirements. It uses sunlight to heat water and helps reduce conventional electricity consumption. It is suitable for smaller households looking for an energy-conscious water heating solution.",
//     features: [
//       "100 Litres Per Day Capacity",
//       "Solar Energy Water Heating",
//       "Stainless Steel Finish",
//       "Compact System Design",
//       "Suitable for Domestic Applications",
//       "Energy Saving Solution"
//     ],
//     suitableFor:
//       "Small homes, apartments and individual households.",
//     image: SolarWaterHeater
//   },

//   {
//     capacity: 150,
//     name: "150 LPD Solar Water Heater",
//     model: "Domestic Solar Water Heating System",
//     colour: "Silver / Stainless Steel Finish",
//     technology: "Solar Thermal Technology",
//     application: "Family Household",
//     description:
//       "The 150 LPD Solar Water Heater is designed for households with regular daily hot water requirements. The system utilizes sunlight as its primary energy source and provides a practical water heating solution for bathing, cleaning and other domestic activities.",
//     features: [
//       "150 Litres Per Day Capacity",
//       "Renewable Solar Energy",
//       "Stainless Steel Finish",
//       "Designed for Regular Usage",
//       "Domestic Water Heating",
//       "Energy Efficient Operation"
//     ],
//     suitableFor:
//       "Family residences, apartments and domestic properties.",
//     image: SolarWaterHeater
//   },

//   {
//     capacity: 200,
//     name: "200 LPD Solar Water Heater",
//     model: "Standard Capacity Solar Water Heater",
//     colour: "Silver / Stainless Steel Finish",
//     technology: "Solar Thermal Technology",
//     application: "Medium Household",
//     description:
//       "The 200 LPD Solar Water Heater is designed for medium-sized households requiring a regular supply of hot water. It utilizes solar energy for water heating and offers an alternative to conventional electric water heating systems. It can be considered for residential and selected small commercial applications.",
//     features: [
//       "200 Litres Per Day Capacity",
//       "Solar Powered Water Heating",
//       "Stainless Steel Finish",
//       "Medium Capacity System",
//       "Suitable for Residential Usage",
//       "Helps Reduce Electricity Consumption"
//     ],
//     suitableFor:
//       "Family houses, small offices and guest houses.",
//     image: SolarWaterHeater
//   },

//   {
//     capacity: 250,
//     name: "250 LPD Solar Water Heater",
//     model: "High Capacity Domestic Solar Water Heater",
//     colour: "Silver / Stainless Steel Finish",
//     technology: "Solar Thermal Technology",
//     application: "Large Household",
//     description:
//       "The 250 LPD Solar Water Heater is designed for properties with higher daily hot water requirements. It uses solar thermal energy to heat water and supports energy-efficient operation for larger families and residential properties.",
//     features: [
//       "250 Litres Per Day Capacity",
//       "Solar Thermal Water Heating",
//       "Stainless Steel Finish",
//       "Higher Capacity System",
//       "Suitable for Larger Families",
//       "Domestic and Selected Commercial Usage"
//     ],
//     suitableFor:
//       "Larger homes, guest houses and small commercial properties.",
//     image: SolarWaterHeater
//   },

//   {
//     capacity: 300,
//     name: "300 LPD Solar Water Heater",
//     model: "Large Capacity Solar Water Heater",
//     colour: "Silver / Stainless Steel Finish",
//     technology: "Solar Thermal Technology",
//     application: "Large Residential and Commercial",
//     description:
//       "The 300 LPD Solar Water Heater is designed for larger properties requiring a higher volume of hot water. It utilizes available sunlight for water heating and supports energy-conscious operation for residential and selected commercial establishments.",
//     features: [
//       "300 Litres Per Day Capacity",
//       "Solar Energy Technology",
//       "Stainless Steel Finish",
//       "Large Capacity System",
//       "Suitable for Large Residences",
//       "Selected Commercial Applications"
//     ],
//     suitableFor:
//       "Large residences, guest houses, offices and commercial buildings.",
//     image: SolarWaterHeater
//   },

//   {
//     capacity: 500,
//     name: "500 LPD Solar Water Heater",
//     model: "Commercial Solar Water Heating System",
//     colour: "Silver / Stainless Steel Finish",
//     technology: "Solar Thermal Technology",
//     application: "Commercial and Institutional",
//     description:
//       "The 500 LPD Solar Water Heater is designed for properties with substantial daily hot water requirements. It uses solar thermal energy to support larger-scale water heating needs and can be considered for commercial establishments and institutions.",
//     features: [
//       "500 Litres Per Day Capacity",
//       "Commercial Solar Water Heating",
//       "Stainless Steel Finish",
//       "Large Scale Water Heating",
//       "Suitable for Commercial Properties",
//       "Solar Energy Based Operation"
//     ],
//     suitableFor:
//       "Hotels, hostels, institutions and commercial establishments.",
//     image: SolarWaterHeater
//   }
// ];

// // =============================================
// // PRODUCT DISPLAY
// // =============================================

// function SolarProductView({ product, onClose }) {

//   return (

//     <div className="solar-product-view">

//       <div className="solar-product-view-heading">

//         <span className="solar-product-eyebrow">
//           TURKEYBERRY PRIVATE LIMITED
//         </span>

//         <h1>{product.name}</h1>

//         <p>
//           Solar Water Heating Solutions for Modern Living
//         </p>

//       </div>

//       <div className="solar-product-view-layout">

//         {/* PRODUCT IMAGE */}

//         <div className="solar-product-photo">

//           <img
//             src={product.image}
//             alt={product.name}
//           />

//           <span className="solar-photo-tag">
//             SOLAR WATER HEATER
//           </span>

//           <p>
//             Product image for reference.
//           </p>

//         </div>

//         {/* PRODUCT DETAILS */}

//         <div className="solar-product-info">

//           <span className="solar-product-category">
//             PRODUCT INFORMATION
//           </span>

//           <h2>{product.name}</h2>

//           <p className="solar-product-description">
//             {product.description}
//           </p>

//           <div className="solar-product-specs">

//             <div className="solar-spec-item">
//               <span>Capacity</span>
//               <strong>{product.capacity} LPD</strong>
//             </div>

//             <div className="solar-spec-item">
//               <span>Brand</span>
//               <strong>TURKEYBERRY</strong>
//             </div>

//             <div className="solar-spec-item">
//               <span>Model</span>
//               <strong>{product.model}</strong>
//             </div>

//             <div className="solar-spec-item">
//               <span>Colour / Finish</span>
//               <strong>{product.colour}</strong>
//             </div>

//             <div className="solar-spec-item">
//               <span>Technology</span>
//               <strong>{product.technology}</strong>
//             </div>

//             <div className="solar-spec-item">
//               <span>Application</span>
//               <strong>{product.application}</strong>
//             </div>

//           </div>

//           <div className="solar-product-benefits">

//             <h3>Product Features & Benefits</h3>

//             <ul>
//               {product.features.map((feature, index) => (
//                 <li key={index}>
//                   <span>✓</span>
//                   {feature}
//                 </li>
//               ))}
//             </ul>

//           </div>

//           <div className="solar-product-usage">

//             <strong>Recommended Applications</strong>

//             <p>{product.suitableFor}</p>

//           </div>

//           <div className="solar-product-actions">

//             <a
//               href={`mailto:?subject=${encodeURIComponent(
//                 product.name + " - Product Enquiry"
//               )}`}
//               className="solar-product-quote"
//             >
//               ✉ Request Best Quote
//             </a>

//             <button
//               type="button"
//               onClick={onClose}
//               className="solar-product-back"
//             >
//               ← Back to Home
//             </button>

//           </div>

//         </div>

//       </div>

//       <div className="solar-product-bottom-note">
//         ☀ Smart Energy Solutions by Turkeyberry Private Limited
//       </div>

//     </div>

//   );
// }

// // =============================================
// // WEBSITE COMPONENT
// // =============================================

// function Website() {

//   const location = useLocation();

//   const [activeSection, setActiveSection] = useState("home");

//   const [menuOpen, setMenuOpen] = useState(false);

//   const [searchText, setSearchText] = useState("");

//   // SELECTED PRODUCT CONTROLS WEBSITE MODE

//   const [selectedProduct, setSelectedProduct] = useState(null);

//   const isHome = location.pathname === "/";

//   const isProducts = location.pathname === "/products";

//   const enquiryProduct =
//     location.state?.enquiryProduct || "";

//   // =============================================
//   // SEARCH FILTER
//   // =============================================

//   const filteredProducts = solarProducts.filter((item) => {

//     const query = searchText.trim().toLowerCase();

//     if (!query) return false;

//     const capacityMatch = query.match(/\d{2,3}/);

//     if (capacityMatch) {
//       return item.capacity === Number(capacityMatch[0]);
//     }

//     return item.name.toLowerCase().includes(query);

//   });

//   // =============================================
//   // OPEN PRODUCT WITHOUT NAVIGATION
//   // =============================================

//   const openProduct = (item) => {

//     setSelectedProduct(item);

//     setSearchText("");

//     setMenuOpen(false);

//     // Keep current Home URL

//     window.history.replaceState(
//       window.history.state,
//       "",
//       "/"
//     );

//     window.scrollTo({
//       top: 0,
//       behavior: "smooth"
//     });

//   };

//   // =============================================
//   // BACK TO HOME MODE
//   // =============================================

//   const resetHome = () => {

//     setSelectedProduct(null);

//     setSearchText("");

//     setMenuOpen(false);

//   };

//   // =============================================
//   // PAGE SCROLL MANAGEMENT
//   // =============================================

//   useEffect(() => {

//     setMenuOpen(false);

//     if (isProducts) {

//       setActiveSection("product");

//       if (location.hash) {

//         const targetId = location.hash.substring(1);

//         const timer = setTimeout(() => {

//           document.getElementById(targetId)?.scrollIntoView({
//             behavior: "smooth",
//             block: "start"
//           });

//         }, 250);

//         return () => clearTimeout(timer);

//       } else {

//         window.scrollTo({
//           top: 0,
//           behavior: "auto"
//         });

//       }

//       return;

//     }

//     if (!isHome) {

//       setActiveSection("");

//       window.scrollTo({
//         top: 0,
//         behavior: "auto"
//       });

//       return;

//     }

//     if (location.hash) {

//       const targetId = location.hash.substring(1);

//       const timer = setTimeout(() => {

//         const target = document.getElementById(targetId);

//         if (target) {

//           target.scrollIntoView({
//             behavior: "smooth",
//             block: "start"
//           });

//           setActiveSection(targetId);

//         }

//       }, 250);

//       return () => clearTimeout(timer);

//     } else {

//       if (!selectedProduct) {
//         setActiveSection("home");
//       }

//       window.scrollTo({
//         top: 0,
//         behavior: "auto"
//       });

//     }

//   }, [
//     location.pathname,
//     location.hash,
//     location.state,
//     isHome,
//     isProducts
//   ]);

//   // =============================================
//   // ACTIVE NAVBAR SECTION
//   // =============================================

//   useEffect(() => {

//     if (!isHome || selectedProduct) return;

//     const sections = document.querySelectorAll(
//       "#home, #home-about, #product, #service, #contact"
//     );

//     if (!sections.length) return;

//     const observer = new IntersectionObserver(
//       (entries) => {

//         entries.forEach((entry) => {

//           if (entry.isIntersecting) {
//             setActiveSection(entry.target.id);
//           }

//         });

//       },
//       {
//         rootMargin: "-20% 0px -65% 0px",
//         threshold: 0
//       }
//     );

//     sections.forEach((section) => observer.observe(section));

//     return () => observer.disconnect();

//   }, [isHome, selectedProduct]);

//   const navClass = (section) =>
//     isHome && activeSection === section ? "active" : "";

//   const closeMenu = () => setMenuOpen(false);

//   // =============================================
//   // WEBSITE RENDER
//   // =============================================

//   return (

//     <div className="website">

//       {/* =====================================
//           NAVBAR
//       ===================================== */}

//       <header className="navbar">

//         <div className="navbar-container">

//           <div className="navbar-left">

//             <button
//               className={`menu-toggle ${
//                 menuOpen ? "menu-active" : ""
//               }`}
//               onClick={() => setMenuOpen(!menuOpen)}
//               aria-label="Toggle menu"
//               aria-expanded={menuOpen}
//             >
//               {menuOpen ? "✕" : "☰"}
//             </button>

//             <Link
//               to="/"
//               className="logo-section"
//               onClick={resetHome}
//             >

//               <div className="brand">

//                 <h2>TURKEYBERRY</h2>

//                 <span>PRIVATE LIMITED</span>

//               </div>

//             </Link>

//           </div>

//           {/* NAVIGATION ONLY IN HOME MODE */}

//           {!selectedProduct && (

//             <nav className="nav-links">

//               <Link
//                 to="/"
//                 className={navClass("home")}
//                 onClick={resetHome}
//               >
//                 Home
//               </Link>

//               <Link
//                 to="/#home-about"
//                 className={navClass("home-about")}
//                 onClick={closeMenu}
//               >
//                 About
//               </Link>

//               <Link
//                 to="/products"
//                 className={
//                   isProducts ? "active" : navClass("product")
//                 }
//               >
//                 Products
//               </Link>

//               <Link
//                 to="/#service"
//                 className={navClass("service")}
//                 onClick={closeMenu}
//               >
//                 Services
//               </Link>

//               <Link
//                 to="/#contact"
//                 className={navClass("contact")}
//                 onClick={closeMenu}
//               >
//                 Contact
//               </Link>

//             </nav>

//           )}

//         </div>

//       </header>

//       {/* =====================================
//           DROPDOWN BACKDROP
//       ===================================== */}

//       {!selectedProduct && (

//         <>

//           <div
//             className={`menu-backdrop ${
//               menuOpen ? "show" : ""
//             }`}
//             onClick={closeMenu}
//           />

//           {/* =====================================
//               SIDE MENU
//           ===================================== */}

//           <aside
//             className={`side-menu ${
//               menuOpen ? "open" : ""
//             }`}
//           >

//             <div className="side-menu-header">

//               <div>
//                 <h3>TURKEYBERRY</h3>
//                 <span>PRIVATE LIMITED</span>
//               </div>

//               <button
//                 type="button"
//                 onClick={closeMenu}
//               >
//                 ✕
//               </button>

//             </div>

//             <div className="side-menu-links">

//               <Link to="/" onClick={resetHome}>
//                 <span>⌂</span> Home
//               </Link>

//               <Link
//                 to="/#home-about"
//                 onClick={closeMenu}
//               >
//                 <span>▣</span> Introduction
//               </Link>

//             </div>

//             {/* SOLAR WATER HEATER SEARCH */}

//             <div className="side-menu-product-search">

//               <label className="side-menu-search-label">
//                 ☀ Our Product Range
//               </label>

//               <div className="search-box-wrapper side-menu-search-box">

//                 <input
//                   type="search"
//                   placeholder="Search Solar Water Heater..."
//                   value={searchText}
//                   onChange={(e) => setSearchText(e.target.value)}
//                   aria-label="Search Solar Water Heater"
//                 />

//                 {searchText && (

//                   <button
//                     type="button"
//                     className="clear-search"
//                     onClick={() => setSearchText("")}
//                   >
//                     ✕
//                   </button>

//                 )}

//                 <span className="search-icon">
//                   ⌕
//                 </span>

//               </div>

//               {/* SEARCH RESULTS */}

//               {searchText.trim() ? (

//                 <div className="search-results side-menu-search-results">

//                   {filteredProducts.length > 0 ? (

//                     filteredProducts.map((item) => (

//                       <button
//                         type="button"
//                         key={item.capacity}
//                         className="search-result-item"
//                         onClick={() => openProduct(item)}
//                       >

//                         <img
//                           src={item.image}
//                           alt=""
//                           className="search-product-image"
//                         />

//                         <span className="result-product-name">

//                           <strong>{item.name}</strong>

//                           <small>
//                             View Product Details
//                           </small>

//                         </span>

//                         <span className="result-arrow">
//                           →
//                         </span>

//                       </button>

//                     ))

//                   ) : (

//                     <div className="no-search-result">
//                       No matching Solar Water Heater found.
//                     </div>

//                   )}

//                 </div>

//               ) : (

//                 <div className="solar-capacity-menu">

//                   {solarProducts.map((item) => (

//                     <button
//                       key={item.capacity}
//                       type="button"
//                       onClick={() => openProduct(item)}
//                     >
//                       {item.name}
//                       <span>→</span>
//                     </button>

//                   ))}

//                 </div>

//               )}

//             </div>

//             <div className="side-menu-links side-menu-contact-link">

//               <Link
//                 to="/#contact"
//                 onClick={closeMenu}
//               >
//                 <span>✉</span> Contact Us
//               </Link>

//             </div>

//             <div className="side-menu-footer">
//               TURKEYBERRY PRIVATE LIMITED
//             </div>

//           </aside>

//         </>

//       )}

//       {/* =====================================
//           ROUTES
//       ===================================== */}

//       <Routes>

//         {/* =====================================
//             HOME PAGE
//         ===================================== */}

//         <Route
//           path="/"
//           element={

//             <>

//               {/* =================================
//                   HERO SECTION
//               ================================= */}

//               <main
//                 className={`hero ${
//                   selectedProduct ? "hero-product-mode" : ""
//                 }`}
//                 id="home"
//               >

//                 {selectedProduct ? (

//                   <SolarProductView
//                     product={selectedProduct}
//                     onClose={resetHome}
//                   />

//                 ) : (

//                   <>

//                     <div className="hero-overlay" />

//                     <div className="hero-light" />

//                     <div className="hero-layout">

//                       <div className="hero-content">

//                         <h1>
//                           Smart Energy
//                           <span> Solutions.</span>
//                           <br />
//                           Powering a
//                           <span> Brighter Future.</span>
//                         </h1>

//                         <p>
//                           Harness the Power of Solar Energy.
//                           Innovative Solar Water Heating
//                           and Power Backup Solutions
//                           for Modern Living.
//                         </p>

//                         <div className="hero-buttons">

//                           <Link
//                             to="/#home-about"
//                             className="primary-btn"
//                           >
//                             Explore Us →
//                           </Link>

//                           <Link
//                             to="/#contact"
//                             className="secondary-btn"
//                           >
//                             Contact Us ↗
//                           </Link>

//                         </div>

//                         <div className="hero-bottom-text">

//                           <span>Solar Water Heater</span>
//                           <span>Battery</span>
//                           <span>Inverter</span>

//                         </div>

//                       </div>

//                       {/* ORIGINAL SOLAR PANEL ANIMATION */}

//                       <div className="hero-visual" />

//                     </div>

//                   </>

//                 )}

//               </main>

//               {/* =================================
//                   ALL HOME SECTIONS
//                   ONLY IN HOME MODE
//               ================================= */}

//               {!selectedProduct && (

//                 <>

//                   {/* ABOUT */}

//                   <section
//                     id="home-about"
//                     className="about-section"
//                   >

//                     <div className="about-container">

//                       <div className="about-image">

//                         <img
//                           src={SolarWaterHeater}
//                           alt="Turkeyberry Solar Water Heater"
//                         />

//                       </div>

//                       <div className="about-content">

//                         <span className="about-subtitle">
//                           ABOUT US
//                         </span>

//                         <h2>
//                           Welcome to
//                           <span> Turkey Berry</span>
//                         </h2>

//                         <h3>Who We Are</h3>

//                         <p>
//                           Welcome to Turkey Berry Pvt Ltd.
//                           We are committed to providing quality
//                           products and reliable solutions to our
//                           customers.
//                         </p>

//                         <p>
//                           Our focus is on product quality,
//                           customer satisfaction and excellent
//                           service. We continuously work to provide
//                           dependable solutions for our customers.
//                         </p>

//                         <Link
//                           to="/aboutus"
//                           className="primary-btn about-read-btn"
//                         >
//                           Read More →
//                         </Link>

//                       </div>

//                     </div>

//                   </section>

//                   {/* PRODUCTS */}

//                   <section
//                     id="product"
//                     className="page-section product-wrapper"
//                   >
//                     <Product preview={true} />
//                   </section>

//                   {/* SERVICES */}

//                   <section
//                     id="service"
//                     className="page-section service-wrapper"
//                   >
//                     <Service />
//                   </section>

//                   {/* CONTACT */}

//                   <section
//                     id="contact"
//                     className="contact-section page-section"
//                   >

//                     <div className="contact-content">

//                       <span className="section-tag">
//                         GET IN TOUCH
//                       </span>

//                       <h2>
//                         Let's Build a
//                         <span> Brighter Future.</span>
//                       </h2>

//                       {enquiryProduct && (

//                         <div className="selected-enquiry">

//                           <p>PRODUCT ENQUIRY</p>

//                           <h3>{enquiryProduct}</h3>

//                         </div>

//                       )}

//                       <p>
//                         Looking for reliable solar energy,
//                         solar water heating or power backup
//                         solutions? Connect with
//                         Turkeyberry Private Limited.
//                       </p>

//                       <a
//                         href="mailto:?subject=Product%20Enquiry%20-%20Turkeyberry"
//                         className="contact-btn"
//                       >
//                         Contact Our Team ↗
//                       </a>

//                     </div>

//                   </section>

//                 </>

//               )}

//             </>

//           }
//         />

//         {/* =====================================
//             EXISTING PRODUCTS PAGE
//         ===================================== */}

//         <Route
//           path="/products"
//           element={
//             <Product
//               searchTerm={
//                 location.state?.selectedProduct || ""
//               }
//             />
//           }
//         />

//         {/* =====================================
//             ABOUT PAGE
//         ===================================== */}

//         <Route
//           path="/aboutus"
//           element={<About />}
//         />

//         {/* =====================================
//             404 PAGE
//         ===================================== */}

//         <Route
//           path="*"
//           element={

//             <div className="not-found">

//               <h2>Page Not Found</h2>

//               <p>
//                 Sorry, the page you are looking for
//                 does not exist.
//               </p>

//               <Link
//                 to="/"
//                 className="primary-btn"
//                 onClick={resetHome}
//               >
//                 Back to Home
//               </Link>

//             </div>

//           }
//         />

//       </Routes>

//       {/* =====================================
//           FOOTER
//       ===================================== */}

//       {!selectedProduct && (

//         <footer className="footer">

//           <p>
//             TURKEYBERRY PRIVATE LIMITED – All Rights Reserved
//           </p>

//         </footer>

//       )}

//     </div>

//   );

// }

// // =============================================
// // MAIN APP
// // =============================================

// function App() {

//   return (

//     <BrowserRouter>
//       <Website />
//     </BrowserRouter>

//   );

// }

// export default App;




//  import React, { useEffect, useState } from "react";

// import React, { useEffect, useMemo, useState } from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link,
//   useLocation,
//   useNavigate,
// } from "react-router-dom";

// import About from "./About.jsx";
// import Product from "./Product.jsx";
// import Service from "./Service.jsx";

// import SolarWaterHeater from "./assets/solarwaterheater.png";

// import "./index6.css";
// import "./solar-product-view.css";

// // =============================================
// // SOLAR WATER HEATER CAPACITY DATA
// // =============================================

// const solarProducts = [
//   {
//     capacity: 100,
//     name: "100 LPD Solar Water Heater",
//     model: "Compact Domestic Solar Water Heater",
//     colour: "Silver / Stainless Steel Finish",
//     technology: "Solar Thermal Technology",
//     application: "Small Household",
//     description:
//       "A compact solar water heating solution designed for everyday domestic hot water requirements.",
//     features: [
//       "100 Litres Per Day Capacity",
//       "Solar Energy Water Heating",
//       "Stainless Steel Finish",
//       "Compact System Design",
//       "Suitable for Domestic Applications",
//       "Energy Saving Solution",
//     ],
//     suitableFor: "Small homes, apartments and individual households.",
//     image: SolarWaterHeater,
//   },
//   {
//     capacity: 150,
//     name: "150 LPD Solar Water Heater",
//     model: "Domestic Solar Water Heating System",
//     colour: "Silver / Stainless Steel Finish",
//     technology: "Solar Thermal Technology",
//     application: "Family Household",
//     description:
//       "Designed for households with regular daily hot water requirements.",
//     features: [
//       "150 Litres Per Day Capacity",
//       "Renewable Solar Energy",
//       "Stainless Steel Finish",
//       "Designed for Regular Usage",
//       "Domestic Water Heating",
//       "Energy Efficient Operation",
//     ],
//     suitableFor: "Family residences, apartments and domestic properties.",
//     image: SolarWaterHeater,
//   },
//   {
//     capacity: 200,
//     name: "200 LPD Solar Water Heater",
//     model: "Standard Capacity Solar Water Heater",
//     colour: "Silver / Stainless Steel Finish",
//     technology: "Solar Thermal Technology",
//     application: "Medium Household",
//     description:
//       "Designed for medium-sized households requiring a regular supply of hot water.",
//     features: [
//       "200 Litres Per Day Capacity",
//       "Solar Powered Water Heating",
//       "Stainless Steel Finish",
//       "Medium Capacity System",
//       "Suitable for Residential Usage",
//       "Helps Reduce Electricity Consumption",
//     ],
//     suitableFor: "Family houses, small offices and guest houses.",
//     image: SolarWaterHeater,
//   },
//   {
//     capacity: 250,
//     name: "250 LPD Solar Water Heater",
//     model: "High Capacity Domestic Solar Water Heater",
//     colour: "Silver / Stainless Steel Finish",
//     technology: "Solar Thermal Technology",
//     application: "Large Household",
//     description:
//       "Designed for properties with higher daily hot water requirements.",
//     features: [
//       "250 Litres Per Day Capacity",
//       "Solar Thermal Water Heating",
//       "Stainless Steel Finish",
//       "Higher Capacity System",
//       "Suitable for Larger Families",
//       "Domestic and Selected Commercial Usage",
//     ],
//     suitableFor: "Larger homes, guest houses and small commercial properties.",
//     image: SolarWaterHeater,
//   },
//   {
//     capacity: 300,
//     name: "300 LPD Solar Water Heater",
//     model: "Large Capacity Solar Water Heater",
//     colour: "Silver / Stainless Steel Finish",
//     technology: "Solar Thermal Technology",
//     application: "Large Residential and Commercial",
//     description:
//       "Designed for larger properties requiring a higher volume of hot water.",
//     features: [
//       "300 Litres Per Day Capacity",
//       "Solar Energy Technology",
//       "Stainless Steel Finish",
//       "Large Capacity System",
//       "Suitable for Large Residences",
//       "Selected Commercial Applications",
//     ],
//     suitableFor:
//       "Large residences, guest houses, offices and commercial buildings.",
//     image: SolarWaterHeater,
//   },
//   {
//     capacity: 500,
//     name: "500 LPD Solar Water Heater",
//     model: "Commercial Solar Water Heating System",
//     colour: "Silver / Stainless Steel Finish",
//     technology: "Solar Thermal Technology",
//     application: "Commercial and Institutional",
//     description:
//       "Designed for properties with substantial daily hot water requirements.",
//     features: [
//       "500 Litres Per Day Capacity",
//       "Commercial Solar Water Heating",
//       "Stainless Steel Finish",
//       "Large Scale Water Heating",
//       "Suitable for Commercial Properties",
//       "Solar Energy Based Operation",
//     ],
//     suitableFor:
//       "Hotels, hostels, institutions and commercial establishments.",
//     image: SolarWaterHeater,
//   },
// ];

// // =============================================
// // SEARCH RESULT PRODUCT DETAIL
// // =============================================

// function SolarProductView({ product, onClose }) {
//   return (
//     <div className="solar-product-view">
//       <div className="solar-product-view-heading">
//         <span className="solar-product-eyebrow">
//           TURKEYBERRY PRIVATE LIMITED
//         </span>
//         <h1>{product.name}</h1>
//         <p>Solar Water Heating Solutions for Modern Living</p>
//       </div>

//       <div className="solar-product-view-layout">
//         <div className="solar-product-photo">
//           <img src={product.image} alt={product.name} />
//           <span className="solar-photo-tag">SOLAR WATER HEATER</span>
//           <p>Product image for reference.</p>
//         </div>

//         <div className="solar-product-info">
//           <span className="solar-product-category">PRODUCT INFORMATION</span>
//           <h2>{product.name}</h2>
//           <p className="solar-product-description">{product.description}</p>

//           <div className="solar-product-specs">
//             <div className="solar-spec-item">
//               <span>Capacity</span>
//               <strong>{product.capacity} LPD</strong>
//             </div>
//             <div className="solar-spec-item">
//               <span>Brand</span>
//               <strong>TURKEYBERRY</strong>
//             </div>
//             <div className="solar-spec-item">
//               <span>Model</span>
//               <strong>{product.model}</strong>
//             </div>
//             <div className="solar-spec-item">
//               <span>Colour / Finish</span>
//               <strong>{product.colour}</strong>
//             </div>
//             <div className="solar-spec-item">
//               <span>Technology</span>
//               <strong>{product.technology}</strong>
//             </div>
//             <div className="solar-spec-item">
//               <span>Application</span>
//               <strong>{product.application}</strong>
//             </div>
//           </div>

//           <div className="solar-product-benefits">
//             <h3>Product Features &amp; Benefits</h3>
//             <ul>
//               {product.features.map((feature) => (
//                 <li key={feature}>
//                   <span>✓</span>
//                   {feature}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div className="solar-product-usage">
//             <strong>Recommended Applications</strong>
//             <p>{product.suitableFor}</p>
//           </div>

//           <div className="solar-product-actions">
//             <a
//               href={`mailto:?subject=${encodeURIComponent(
//                 `${product.name} - Product Enquiry`
//               )}`}
//               className="solar-product-quote"
//             >
//               ✉ Request Best Quote
//             </a>
//             <button
//               type="button"
//               onClick={onClose}
//               className="solar-product-back"
//             >
//               ← Back to Home
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="solar-product-bottom-note">
//         ☀ Smart Energy Solutions by Turkeyberry Private Limited
//       </div>
//     </div>
//   );
// }

// // =============================================
// // WEBSITE
// // =============================================

// function Website() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const [activeSection, setActiveSection] = useState("home");
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [searchText, setSearchText] = useState("");
//   const [selectedProduct, setSelectedProduct] = useState(null);

//   const isHome = location.pathname === "/";
//   const isProducts = location.pathname.startsWith("/products");
//   const enquiryProduct = location.state?.enquiryProduct || "";

//   const filteredProducts = useMemo(() => {
//     const query = searchText.trim().toLowerCase();
//     if (!query) return [];

//     const capacityMatch = query.match(/\d{2,3}/);
//     if (capacityMatch) {
//       return solarProducts.filter(
//         (item) => item.capacity === Number(capacityMatch[0])
//       );
//     }

//     return solarProducts.filter((item) =>
//       item.name.toLowerCase().includes(query)
//     );
//   }, [searchText]);

//   const openProduct = (item) => {
//     setSelectedProduct(item);
//     setSearchText("");
//     setMenuOpen(false);

//     if (location.pathname !== "/") {
//       navigate("/", { replace: true });
//     }

//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const resetHome = () => {
//     setSelectedProduct(null);
//     setSearchText("");
//     setMenuOpen(false);
//     setActiveSection("home");

//     if (location.pathname !== "/") {
//       navigate("/");
//     } else if (location.hash) {
//       navigate("/", { replace: true });
//     }

//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const navigateSection = (section) => {
//     setSelectedProduct(null);
//     setMenuOpen(false);

//     if (location.pathname !== "/") {
//       navigate(`/#${section}`);
//       return;
//     }

//     window.history.replaceState(null, "", `/#${section}`);
//     document.getElementById(section)?.scrollIntoView({
//       behavior: "smooth",
//       block: "start",
//     });
//     setActiveSection(section);
//   };

//   // Handle route changes and direct links containing a section hash.
//   useEffect(() => {
//     setMenuOpen(false);

//     if (isProducts || !isHome) {
//       setSelectedProduct(null);
//       setActiveSection(isProducts ? "product" : "");
//       window.scrollTo({ top: 0, behavior: "auto" });
//       return undefined;
//     }

//     if (location.hash) {
//       const targetId = location.hash.slice(1);
//       const timer = window.setTimeout(() => {
//         document.getElementById(targetId)?.scrollIntoView({
//           behavior: "smooth",
//           block: "start",
//         });
//         setActiveSection(targetId);
//       }, 250);

//       return () => window.clearTimeout(timer);
//     }

//     if (!selectedProduct) {
//       setActiveSection("home");
//       window.scrollTo({ top: 0, behavior: "auto" });
//     }

//     return undefined;
//   }, [
//     location.pathname,
//     location.hash,
//     location.key,
//     isHome,
//     isProducts,
//     selectedProduct,
//   ]);

//   // Highlight the navbar item for the section currently in view.
//   useEffect(() => {
//     if (!isHome || selectedProduct) return undefined;

//     const sections = document.querySelectorAll(
//       "#home, #home-about, #product, #service, #contact"
//     );

//     if (!sections.length) return undefined;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setActiveSection(entry.target.id);
//           }
//         });
//       },
//       {
//         rootMargin: "-20% 0px -65% 0px",
//         threshold: 0,
//       }
//     );

//     sections.forEach((section) => observer.observe(section));
//     return () => observer.disconnect();
//   }, [isHome, selectedProduct]);

//   const navClass = (section) =>
//     isHome && activeSection === section ? "active" : "";

//   const closeMenu = () => setMenuOpen(false);

//   return (
//     <div className="website">
//       {/* NAVBAR */}
//       <header className="navbar">
//         <div className="navbar-container">
//           <div className="navbar-left">
//             <button
//               type="button"
//               className={`menu-toggle ${menuOpen ? "menu-active" : ""}`}
//               onClick={() => setMenuOpen((open) => !open)}
//               aria-label="Toggle menu"
//               aria-expanded={menuOpen}
//             >
//               {menuOpen ? "✕" : "☰"}
//             </button>

//             <Link to="/" className="logo-section" onClick={resetHome}>
//               <div className="brand flex flex-col items-start leading-none select-none">
//                 <h2 className="text-2xl md:text-3xl font-extrabold tracking-[0.12em] text-white">
//                   TURKEYBERRY
//                 </h2>
//                 <span className="mt-1 text-[10px] md:text-xs font-semibold tracking-[0.35em] text-emerald-400">
//                   PRIVATE LIMITED
//                 </span>
//               </div>
//             </Link>
//           </div>

//           <nav className="nav-links">
//             <Link to="/" className={navClass("home")} onClick={resetHome}>
//               Home
//             </Link>
//             <Link
//               to="/#home-about"
//               className={navClass("home-about")}
//               onClick={() => navigateSection("home-about")}
//             >
//               About
//             </Link>
//             <Link
//               to="/products"
//               className={isProducts ? "active" : navClass("product")}
//               onClick={() => {
//                 setSelectedProduct(null);
//                 setMenuOpen(false);
//               }}
//             >
//               Products
//             </Link>
//             <Link
//               to="/#service"
//               className={navClass("service")}
//               onClick={() => navigateSection("service")}
//             >
//               Services
//             </Link>
//             <Link
//               to="/#contact"
//               className={navClass("contact")}
//               onClick={() => navigateSection("contact")}
//             >
//               Contact Us
//             </Link>
//           </nav>
//         </div>
//       </header>

//       {/* SIDE MENU */}
//       <div
//         className={`menu-backdrop ${menuOpen ? "show" : ""}`}
//         onClick={closeMenu}
//         aria-hidden="true"
//       />

//       <aside className={`side-menu ${menuOpen ? "open" : ""}`}>
//         <div className="side-menu-header">
//           <div>
//             <h3>TURKEYBERRY</h3>
//             <span>PRIVATE LIMITED</span>
//           </div>
//           <button type="button" onClick={closeMenu} aria-label="Close menu">
//             ✕
//           </button>
//         </div>

//         <div className="side-menu-links">
//           <Link to="/" onClick={resetHome}>
//             <span>⌂</span> Home
//           </Link>
//           <Link
//             to="/#home-about"
//             onClick={() => navigateSection("home-about")}
//           >
//             <span>▣</span> About
//           </Link>
//           <Link
//             to="/products"
//             onClick={() => {
//               setSelectedProduct(null);
//               closeMenu();
//             }}
//           >
//             <span>▤</span> Products
//           </Link>
//         </div>

//         {/* SOLAR WATER HEATER CAPACITY SEARCH */}
//         <div className="side-menu-product-search">
//           <label className="side-menu-search-label">
//             ☀ Solar Water Heater
//           </label>

//           <div className="search-box-wrapper side-menu-search-box">
//             <input
//               type="search"
//               placeholder="Search capacity (100, 150, 200...)"
//               value={searchText}
//               onChange={(event) => setSearchText(event.target.value)}
//               aria-label="Search Solar Water Heater capacity"
//             />

//             {searchText && (
//               <button
//                 type="button"
//                 className="clear-search"
//                 onClick={() => setSearchText("")}
//                 aria-label="Clear search"
//               >
//                 ✕
//               </button>
//             )}
//             <span className="search-icon">⌕</span>
//           </div>

//           {searchText.trim() ? (
//             <div className="search-results side-menu-search-results">
//               {filteredProducts.length > 0 ? (
//                 filteredProducts.map((item) => (
//                   <button
//                     type="button"
//                     key={item.capacity}
//                     className="search-result-item"
//                     onClick={() => openProduct(item)}
//                   >
//                     <img
//                       src={item.image}
//                       alt=""
//                       className="search-product-image"
//                     />
//                     <span className="result-product-name">
//                       <strong>{item.name}</strong>
//                       <small>View Product Details</small>
//                     </span>
//                     <span className="result-arrow">→</span>
//                   </button>
//                 ))
//               ) : (
//                 <div className="no-search-result">
//                   No matching Solar Water Heater found.
//                 </div>
//               )}
//             </div>
//           ) : (
//             <div className="solar-capacity-menu">
//               {solarProducts.map((item) => (
//                 <button
//                   key={item.capacity}
//                   type="button"
//                   onClick={() => openProduct(item)}
//                 >
//                   {item.name}
//                   <span>→</span>
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>

//         <div className="side-menu-links side-menu-contact-link">
//           <Link
//             to="/#contact"
//             onClick={() => navigateSection("contact")}
//           >
//             <span>✉</span> Contact Us
//           </Link>
//         </div>

//         <div className="side-menu-footer">
//           TURKEYBERRY PRIVATE LIMITED
//         </div>
//       </aside>

//       {/* PAGE ROUTES */}
//       <Routes>
//         <Route
//           path="/"
//           element={
//             <>
//               <main
//                 className={`hero ${
//                   selectedProduct ? "hero-product-mode" : ""
//                 }`}
//                 id="home"
//               >
//                 {selectedProduct ? (
//                   <SolarProductView
//                     product={selectedProduct}
//                     onClose={resetHome}
//                   />
//                 ) : (
//                   <>
//                     <div className="hero-overlay" />
//                     <div className="hero-light" />

//                     <div className="hero-layout">
//                       <div className="hero-content">
//                         <h1>
//                           Smart Energy
//                           <span> Solutions.</span>
//                           <br />
//                           Powering a
//                           <span> Brighter Future.</span>
//                         </h1>

//                         <p>
//                           Harness the Power of Solar Energy. Innovative
//                           Solar Water Heating and Power Backup Solutions
//                           for Modern Living.
//                         </p>

//                         <div className="hero-buttons">
//                           <Link
//                             to="/#home-about"
//                             className="primary-btn"
//                             onClick={() => navigateSection("home-about")}
//                           >
//                             Explore Us →
//                           </Link>
//                           <Link
//                             to="/#contact"
//                             className="secondary-btn"
//                             onClick={() => navigateSection("contact")}
//                           >
//                             Contact Us ↗
//                           </Link>
//                         </div>

//                         <div className="hero-bottom-text">
//                           <span>Solar Water Heater</span>
//                           <span>Battery</span>
//                           <span>Inverter</span>
//                         </div>
//                       </div>

//                       <div className="hero-visual" />
//                     </div>
//                   </>
//                 )}
//               </main>

//               {!selectedProduct && (
//                 <>
//                   {/* ABOUT SECTION */}
//                   <section id="home-about" className="about-section">
//                     <div className="about-container">
//                       <div className="about-image">
//                         <img
//                           src={SolarWaterHeater}
//                           alt="Turkeyberry Solar Water Heater"
//                         />
//                       </div>

//                       <div className="about-content">
//                         <span className="about-subtitle">ABOUT US</span>
//                         <h2>
//                           Welcome to <span>Turkey Berry</span>
//                         </h2>
//                         <h3>Who We Are</h3>
//                         <p>
//                           Welcome to Turkey Berry Pvt Ltd. We are committed
//                           to providing quality products and reliable
//                           solutions to our customers.
//                         </p>
//                         <p>
//                           Our focus is on product quality, customer
//                           satisfaction and excellent service. We
//                           continuously work to provide dependable
//                           solutions for our customers.
//                         </p>
//                         <Link
//                           to="/aboutus"
//                           className="primary-btn about-read-btn"
//                         >
//                           Read More →
//                         </Link>
//                       </div>
//                     </div>
//                   </section>

//                   {/* THREE PRODUCT CARDS ARE RENDERED BY Product.jsx */}
//                   <section
//                     id="product"
//                     className="page-section product-wrapper"
//                   >
//                     <Product preview={true} />
//                   </section>

//                   {/* SERVICES */}
//                   <section
//                     id="service"
//                     className="page-section service-wrapper"
//                   >
//                     <Service />
//                   </section>

//                   {/* CONTACT */}
//                   <section
//                     id="contact"
//                     className="contact-section page-section"
//                   >
//                     <div className="contact-content">
//                       <span className="section-tag">GET IN TOUCH</span>
//                       <h2>
//                         Let's Build a <span>Brighter Future.</span>
//                       </h2>

//                       {enquiryProduct && (
//                         <div className="selected-enquiry">
//                           <p>PRODUCT ENQUIRY</p>
//                           <h3>{enquiryProduct}</h3>
//                         </div>
//                       )}

//                       <p>
//                         Looking for reliable solar energy, solar water
//                         heating or power backup solutions? Connect with
//                         Turkeyberry Private Limited.
//                       </p>

//                       <a
//                         href="mailto:?subject=Product%20Enquiry%20-%20Turkeyberry"
//                         className="contact-btn"
//                       >
//                         Contact Our Team ↗
//                       </a>
//                     </div>
//                   </section>
//                 </>
//               )}
//             </>
//           }
//         />

//         <Route path="/products" element={<Product preview={false} />} />
//         <Route path="/products/:slug" element={<Product preview={false} />} />
//         <Route path="/aboutus" element={<About />} />

//         <Route
//           path="*"
//           element={
//             <div className="not-found">
//               <h2>Page Not Found</h2>
//               <p>Sorry, the page you are looking for does not exist.</p>
//               <Link to="/" className="primary-btn" onClick={resetHome}>
//                 Back to Home
//               </Link>
//             </div>
//           }
//         />
//       </Routes>

//       {!selectedProduct && (
//         <footer className="footer">
//           <p>TURKEYBERRY PRIVATE LIMITED – All Rights Reserved</p>
//         </footer>
//       )}
//     </div>
//   );
// }

// // =============================================
// // MAIN APP
// // =============================================

// function App() {
//   return (
//     <BrowserRouter>
//       <Website />
//     </BrowserRouter>
//   );
// }

// export default App;


// import React, { useEffect, useMemo, useState } from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link,
//   useLocation,
//   useNavigate,
// } from "react-router-dom";

// import About from "./About.jsx";
// import Product from "./Product.jsx";
// import Service from "./Service.jsx";


// import SolarWaterHeater from "./assets/solarwaterheater.png";

// import SolarWaterHeater100 from "./assets/solar water heater-100L.png";
// import SolarWaterHeater150 from "./assets/solar water heater-150L.png";
// import SolarWaterHeater200 from "./assets/solar water heater-200L.png";
// import SolarWaterHeater250 from "./assets/solar water heater-250L.png";
// import SolarWaterHeater300 from "./assets/solar water heater-300L.png";
// import SolarWaterHeater500 from "./assets/solar water heater-500L.png";







// import "./index.css";
// import "./solar-product-view.css";

// // =============================================
// // SOLAR WATER HEATER CAPACITY DATA
// // =============================================

// const solarProducts = [
//   {
//     capacity: 100,
//     name: "100 LPD Solar Water Heater",
//     model: "Compact Domestic Solar Water Heater",
//     colour: "Blue",
//     technology: "Solar Thermal Technology",
//     application: "Small Household",
//     description:
//       "A compact solar water heating solution designed for everyday domestic hot water requirements.",
//     features: [
//       "100 Litres Per Day Capacity",
//       "Solar Energy Water Heating",
//       "Stainless Steel Finish",
//       "Compact System Design",
//       "Suitable for Domestic Applications",
//       "Energy Saving Solution",
//     ],
//     suitableFor: "Small homes, apartments and individual households.",
//     image:  SolarWaterHeater100,

//   },
//   {
//     capacity: 150,
//     name: "150 LPD Solar Water Heater",
//     model: "Domestic Solar Water Heating System",
//     colour: "Red",
//     technology: "Solar Thermal Technology",
//     application: "Family Household",
//     description:
//       "Designed for households with regular daily hot water requirements.",
//     features: [
//       "150 Litres Per Day Capacity",
//       "Renewable Solar Energy",
//       "Stainless Steel Finish",
//       "Designed for Regular Usage",
//       "Domestic Water Heating",
//       "Energy Efficient Operation",
//     ],
//     suitableFor: "Family residences, apartments and domestic properties.",
//     image:  SolarWaterHeater150,
//   },
//   {
//     capacity: 200,
//     name: "200 LPD Solar Water Heater",
//     model: "Standard Capacity Solar Water Heater",
//     colour: "Grey",
//     technology: "Solar Thermal Technology",
//     application: "Medium Household",
//     description:
//       "Designed for medium-sized households requiring a regular supply of hot water.",
//     features: [
//       "200 Litres Per Day Capacity",
//       "Solar Powered Water Heating",
//       "Stainless Steel Finish",
//       "Medium Capacity System",
//       "Suitable for Residential Usage",
//       "Helps Reduce Electricity Consumption",
//     ],
//     suitableFor: "Family houses, small offices and guest houses.",
//     image: SolarWaterHeater200,
//   },
//   {
//     capacity: 250,
//     name: "250 LPD Solar Water Heater",
//     model: "High Capacity Domestic Solar Water Heater",
//     colour: "Orange",
//     technology: "Solar Thermal Technology",
//     application: "Large Household",
//     description:
//       "Designed for properties with higher daily hot water requirements.",
//     features: [
//       "250 Litres Per Day Capacity",
//       "Solar Thermal Water Heating",
//       "Stainless Steel Finish",
//       "Higher Capacity System",
//       "Suitable for Larger Families",
//       "Domestic and Selected Commercial Usage",
//     ],
//     suitableFor: "Larger homes, guest houses and small commercial properties.",
//     image: SolarWaterHeater250,
//   },
//   {
//     capacity: 300,
//     name: "300 LPD Solar Water Heater",
//     model: "Large Capacity Solar Water Heater",
//     colour: "Purple",
//     technology: "Solar Thermal Technology",
//     application: "Large Residential and Commercial",
//     description:
//       "Designed for larger properties requiring a higher volume of hot water.",
//     features: [
//       "300 Litres Per Day Capacity",
//       "Solar Energy Technology",
//       "Stainless Steel Finish",
//       "Large Capacity System",
//       "Suitable for Large Residences",
//       "Selected Commercial Applications",
//     ],
//     suitableFor:
//       "Large residences, guest houses, offices and commercial buildings.",
//     image: SolarWaterHeater300,
//   },
//   {
//     capacity: 500,
//     name: "500 LPD Solar Water Heater",
//     model: "Commercial Solar Water Heating System",
//     colour: "Green",
//     technology: "Solar Thermal Technology",
//     application: "Commercial and Institutional",
//     description:
//       "Designed for properties with substantial daily hot water requirements.",
//     features: [
//       "500 Litres Per Day Capacity",
//       "Commercial Solar Water Heating",
//       "Stainless Steel Finish",
//       "Large Scale Water Heating",
//       "Suitable for Commercial Properties",
//       "Solar Energy Based Operation",
//     ],
//     suitableFor:
//       "Hotels, hostels, institutions and commercial establishments.",
//     image: SolarWaterHeater500,
//   },
// ];

// // =============================================
// // SEARCH RESULT PRODUCT DETAIL
// // =============================================

// function SolarProductView({ product, onClose }) {
//   return (
//     <div className="solar-product-view">
//       <div className="solar-product-view-heading">
//         {/* <span className="solar-product-eyebrow">
//           TURKEYBERRY PRIVATE LIMITED
//         </span> */}
//         <h1>{product.name}</h1>
//         <p>Solar Water Heating Solutions for Modern Living</p>
//       </div>

//       <div className="solar-product-view-layout">
//         <div className="solar-product-photo">
//           <img src={product.image} alt={product.name} />
//           <span className="solar-photo-tag">SOLAR WATER HEATER</span>
//           <p>Product image for reference.</p>
//         </div>

//         <div className="solar-product-info">
//           <span className="solar-product-category">PRODUCT INFORMATION</span>
//           <h2>{product.name}</h2>
//           <p className="solar-product-description">{product.description}</p>

//           <div className="solar-product-specs">
//             <div className="solar-spec-item">
//               <span>Capacity</span>
//               <strong>{product.capacity} LPD</strong>
//             </div>
//             <div className="solar-spec-item">
//               <span>Brand</span>
//               <strong>TURKEYBERRY</strong>
//             </div>
//             <div className="solar-spec-item">
//               <span>Model</span>
//               <strong>{product.model}</strong>
//             </div>
//             <div className="solar-spec-item">
//               <span>Colour / Finish</span>
//               <strong>{product.colour}</strong>
//             </div>
//             <div className="solar-spec-item">
//               <span>Technology</span>
//               <strong>{product.technology}</strong>
//             </div>
//             <div className="solar-spec-item">
//               <span>Application</span>
//               <strong>{product.application}</strong>
//             </div>
//           </div>

//           <div className="solar-product-benefits">
//             <h3>Product Features &amp; Benefits</h3>
//             <ul>
//               {product.features.map((feature) => (
//                 <li key={feature}>
//                   <span>✓</span>
//                   {feature}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div className="solar-product-usage">
//             <strong>Recommended Applications</strong>
//             <p>{product.suitableFor}</p>
//           </div>

//           <div className="solar-product-actions">
//             <a
//               href={`mailto:?subject=${encodeURIComponent(
//                 `${product.name} - Product Enquiry`
//               )}`}
//               className="solar-product-quote"
//             >
//               ✉ Request Best Quote
//             </a>
//             <button
//               type="button"
//               onClick={onClose}
//               className="solar-product-back"
//             >
//               ← Back to Home
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="solar-product-bottom-note">
//         ☀ Smart Energy Solutions by Turkeyberry Private Limited
//       </div>
//     </div>
//   );
// }

// // =============================================
// // WEBSITE
// // =============================================

// function Website() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const [activeSection, setActiveSection] = useState("home");
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [searchText, setSearchText] = useState("");
//   const [selectedProduct, setSelectedProduct] = useState(null);

//   const isHome = location.pathname === "/";
//   const isAbout = location.pathname === "/aboutus";
//   const isProducts = location.pathname.startsWith("/products");
//   const enquiryProduct = location.state?.enquiryProduct || "";

//   const filteredProducts = useMemo(() => {
//     const query = searchText.trim().toLowerCase();
//     if (!query) return [];

//     const capacityMatch = query.match(/\d{2,3}/);
//     if (capacityMatch) {
//       return solarProducts.filter(
//         (item) => item.capacity === Number(capacityMatch[0])
//       );
//     }

//     return solarProducts.filter((item) =>
//       item.name.toLowerCase().includes(query)
//     );
//   }, [searchText]);

//   const openProduct = (item) => {
//     setSelectedProduct(item);
//     setSearchText("");
//     setMenuOpen(false);

//     if (location.pathname !== "/") {
//       navigate("/", { replace: true });
//     }

//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const resetHome = () => {
//     setSelectedProduct(null);
//     setSearchText("");
//     setMenuOpen(false);
//     setActiveSection("home");

//     if (location.pathname !== "/") {
//       navigate("/");
//     } else if (location.hash) {
//       navigate("/", { replace: true });
//     }

//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const navigateSection = (section) => {
//     setSelectedProduct(null);
//     setMenuOpen(false);

//     if (location.pathname !== "/") {
//       navigate(`/#${section}`);
//       return;
//     }

//     window.history.replaceState(null, "", `/#${section}`);
//     document.getElementById(section)?.scrollIntoView({
//       behavior: "smooth",
//       block: "start",
//     });
//     setActiveSection(section);
//   };

//   // Handle route changes and direct links containing a section hash.
//   useEffect(() => {
//     setMenuOpen(false);

//     if (isProducts || !isHome) {
//       setSelectedProduct(null);
//       setActiveSection(isProducts ? "product" : "");
//       window.scrollTo({ top: 0, behavior: "auto" });
//       return undefined;
//     }

//     if (location.hash) {
//       const targetId = location.hash.slice(1);
//       const timer = window.setTimeout(() => {
//         document.getElementById(targetId)?.scrollIntoView({
//           behavior: "smooth",
//           block: "start",
//         });
//         setActiveSection(targetId);
//       }, 250);

//       return () => window.clearTimeout(timer);
//     }

//     if (!selectedProduct) {
//       setActiveSection("home");
//       window.scrollTo({ top: 0, behavior: "auto" });
//     }

//     return undefined;
//   }, [
//     location.pathname,
//     location.hash,
//     location.key,
//     isHome,
//     isProducts,
//     selectedProduct,
//   ]);

//   // Highlight the navbar item for the section currently in view.
//   useEffect(() => {
//     if (!isHome || selectedProduct) return undefined;

//     const sections = document.querySelectorAll(
//       "#home, #home-about, #product, #service, #contact"
//     );

//     if (!sections.length) return undefined;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setActiveSection(entry.target.id);
//           }
//         });
//       },
//       {
//         rootMargin: "-20% 0px -65% 0px",
//         threshold: 0,
//       }
//     );

//     sections.forEach((section) => observer.observe(section));
//     return () => observer.disconnect();
//   }, [isHome, selectedProduct]);

//   const navClass = (section) =>
//     isHome && activeSection === section ? "active" : "";

//   const closeMenu = () => setMenuOpen(false);

//   return (
//     <div className="website">
//       {/* NAVBAR */}
//       <header className="navbar">
//         <div className="navbar-container">
//           <div className="navbar-left">
//             <button
//               type="button"
//               className={`menu-toggle ${menuOpen ? "menu-active" : ""}`}
//               onClick={() => setMenuOpen((open) => !open)}
//               aria-label="Toggle menu"
//               aria-expanded={menuOpen}
//             >
//               {menuOpen ? "✕" : "☰"}
//             </button>

//             <Link to="/" className="logo-section" onClick={resetHome}>
//               <div className="brand flex flex-col items-start leading-none select-none">
//                 <h2 className="text-2xl md:text-3xl font-extrabold tracking-[0.12em] text-white">
//                   TURKEYBERRY
//                 </h2>
//                 <span className="mt-1 text-[10px] md:text-xs font-semibold tracking-[0.35em] text-emerald-400">
//                   PRIVATE LIMITED
//                 </span>
//               </div>
//             </Link>
//           </div>

//           <nav className="nav-links">
//             <Link to="/" className={navClass("home")} onClick={resetHome}>
//               Home
//             </Link>
//             <Link
//               to="/aboutus"
//               className={isAbout ? "active" : ""}
//               onClick={() => {
//                 setSelectedProduct(null);
//                 setMenuOpen(false);
//               }}
//             >
//               About
//             </Link>
//             <Link
//               to="/products"
//               className={isProducts ? "active" : navClass("product")}
//               onClick={() => {
//                 setSelectedProduct(null);
//                 setMenuOpen(false);
//               }}
//             >
//               Products
//             </Link>
//             <Link
//               to="/#service"
//               className={navClass("service")}
//               onClick={() => navigateSection("service")}
//             >
//               Services
//             </Link>
//             <Link
//               to="/#contact"
//               className={navClass("contact")}
//               onClick={() => navigateSection("contact")}
//             >
//               Contact Us
//             </Link>
//           </nav>
//         </div>
//       </header>

//       {/* SIDE MENU */}
//       <div
//         className={`menu-backdrop ${menuOpen ? "show" : ""}`}
//         onClick={closeMenu}
//         aria-hidden="true"
//       />

//       <aside className={`side-menu ${menuOpen ? "open" : ""}`}>
//         <div className="side-menu-header">
//           <div>
//             <h3>TURKEYBERRY</h3>
//             <span>PRIVATE LIMITED</span>
//           </div>
//           <button type="button" onClick={closeMenu} aria-label="Close menu">
//             ✕
//           </button>
//         </div>

//         <div className="side-menu-links">
//           <Link to="/" onClick={resetHome}>
//             <span>⌂</span> Home
//           </Link>
//           <Link
//             to="/aboutus"
//             onClick={() => {
//               setSelectedProduct(null);
//               closeMenu();
//             }}
//           >
//             <span>▣</span> About
//           </Link>
//           <Link
//             to="/products"
//             onClick={() => {
//               setSelectedProduct(null);
//               closeMenu();
//             }}
//           >
//             <span>▤</span> Products
//           </Link>
//         </div>

//         {/* SOLAR WATER HEATER CAPACITY SEARCH */}
//         <div className="side-menu-product-search">
//           <label className="side-menu-search-label">
//             ☀ Solar Water Heater
//           </label>

//           <div className="search-box-wrapper side-menu-search-box">
//             <input
//               type="search"
//               placeholder="Search capacity (100, 150, 200...)"
//               value={searchText}
//               onChange={(event) => setSearchText(event.target.value)}
//               aria-label="Search Solar Water Heater capacity"
//             />

//             {searchText && (
//               <button
//                 type="button"
//                 className="clear-search"
//                 onClick={() => setSearchText("")}
//                 aria-label="Clear search"
//               >
//                 ✕
//               </button>
//             )}
//             <span className="search-icon">⌕</span>
//           </div>

//           {searchText.trim() ? (
//             <div className="search-results side-menu-search-results">
//               {filteredProducts.length > 0 ? (
//                 filteredProducts.map((item) => (
//                   <button
//                     type="button"
//                     key={item.capacity}
//                     className="search-result-item"
//                     onClick={() => openProduct(item)}
//                   >
//                     <img
//                       src={item.image}
//                       alt=""
//                       className="search-product-image"
//                     />
//                     <span className="result-product-name">
//                       <strong>{item.name}</strong>
//                       <small>View Product Details</small>
//                     </span>
//                     <span className="result-arrow">→</span>
//                   </button>
//                 ))
//               ) : (
//                 <div className="no-search-result">
//                   No matching Solar Water Heater found.
//                 </div>
//               )}
//             </div>
//           ) : (
//             <div className="solar-capacity-menu">
//               {solarProducts.map((item) => (
//                 <button
//                   key={item.capacity}
//                   type="button"
//                   onClick={() => openProduct(item)}
//                 >
//                   {item.name}
//                   <span>→</span>
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>

//         <div className="side-menu-links side-menu-contact-link">
//           <Link
//             to="/#contact"
//             onClick={() => navigateSection("contact")}
//           >
//             <span>✉</span> Contact Us
//           </Link>
//         </div>

//         <div className="side-menu-footer">
//           TURKEYBERRY PRIVATE LIMITED
//         </div>
//       </aside>

//       {/* PAGE ROUTES */}
//       <Routes>
//         <Route
//           path="/"
//           element={
//             <>
//               <main
//                 className={`hero ${
//                   selectedProduct ? "hero-product-mode" : ""
//                 }`}
//                 id="home"
//               >
//                 {selectedProduct ? (
//                   <SolarProductView
//                     product={selectedProduct}
//                     onClose={resetHome}
//                   />
//                 ) : (
//                   <>
//                     <div className="hero-overlay" />
//                     <div className="hero-light" />

//                     <div className="hero-layout">
//                       <div className="hero-content">
//                         <h1>
//                           Smart Energy
//                           <span> Solutions.</span>
//                           <br />
//                           Powering a
//                           <span> Brighter Future.</span>
//                         </h1>

//                         <p>
//                           Harness the Power of Solar Energy. Innovative
//                           Solar Water Heating and Power Backup Solutions
//                           for Modern Living.
//                         </p>

//                         <div className="hero-buttons">
//                           <Link
//                             to="/#home-about"
//                             className="primary-btn"
//                             onClick={() => navigateSection("home-about")}
//                           >
//                             Explore Us →
//                           </Link>
//                           <Link
//                             to="/#contact"
//                             className="secondary-btn"
//                             onClick={() => navigateSection("contact")}
//                           >
//                             Contact Us ↗
//                           </Link>
//                         </div>

//                         <div className="hero-bottom-text">
//                           <span>Solar Water Heater</span>
//                           <span>Battery</span>
//                           <span>Inverter</span>
//                         </div>
//                       </div>

//                       <div className="hero-visual" />
//                     </div>
//                   </>
//                 )}
//               </main>

//               {!selectedProduct && (
//                 <>
//                   {/* ABOUT SECTION */}
//                   <section id="home-about" className="about-section">
//                     <div className="about-container">
//                       <div className="about-image">
//                         <img
//                           src={SolarWaterHeater}
//                           alt="Turkeyberry Solar Water Heater"
//                         />
//                       </div>

//                       <div className="about-content">
//                         <span className="about-subtitle">ABOUT US</span>
//                         <h2>
//                           Welcome to <span>Turkey Berry</span>
//                         </h2>
//                         <h3>Who We Are</h3>
//                         <p>
//                           Welcome to Turkey Berry Pvt Ltd. We are committed
//                           to providing quality products and reliable
//                           solutions to our customers.
//                         </p>
//                         <p>
//                           Our focus is on product quality, customer
//                           satisfaction and excellent service. We
//                           continuously work to provide dependable
//                           solutions for our customers.
//                         </p>
//                         <Link
//                           to="/aboutus"
//                           className="primary-btn about-read-btn"
//                         >
//                           Read More →
//                         </Link>
//                       </div>
//                     </div>
//                   </section>

//                   {/* THREE PRODUCT CARDS ARE RENDERED BY Product.jsx */}
//                   <section
//                     id="product"
//                     className="page-section product-wrapper"
//                   >
//                     <Product preview={true} />
//                   </section>

//                   {/* SERVICES */}
//                   <section
//                     id="service"
//                     className="page-section service-wrapper"
//                   >
//                     <Service />
//                   </section>

//                   {/* CONTACT */}
//                   <section
//                     id="contact"
//                     className="contact-section page-section"
//                   >
//                     <div className="contact-content">
//                       <span className="section-tag">GET IN TOUCH</span>
//                       <h2>
//                         Let's Build a <span>Brighter Future.</span>
//                       </h2>

//                       {enquiryProduct && (
//                         <div className="selected-enquiry">
//                           <p>PRODUCT ENQUIRY</p>
//                           <h3>{enquiryProduct}</h3>
//                         </div>
//                       )}

//                       <p>
//                         Looking for reliable solar energy, solar water
//                         heating or power backup solutions? Connect with
//                         Turkeyberry Private Limited.
//                       </p>

//                       <a
//                         href="mailto:?subject=Product%20Enquiry%20-%20Turkeyberry"
//                         className="contact-btn"
//                       >
//                         Contact Our Team ↗
//                       </a>
//                     </div>
//                   </section>
//                 </>
//               )}
//             </>
//           }
//         />

//         <Route path="/products" element={<Product preview={false} />} />
//         <Route path="/products/:slug" element={<Product preview={false} />} />
//         <Route path="/aboutus" element={<About />} />

//         <Route
//           path="*"
//           element={
//             <div className="not-found">
//               <h2>Page Not Found</h2>
//               <p>Sorry, the page you are looking for does not exist.</p>
//               <Link to="/" className="primary-btn" onClick={resetHome}>
//                 Back to Home
//               </Link>
//             </div>
//           }
//         />
//       </Routes>

//       {!selectedProduct && (
//         <footer className="footer">
//           <p>TURKEYBERRY PRIVATE LIMITED – All Rights Reserved</p>
//         </footer>
//       )}
//     </div>
//   );
// }

// // =============================================
// // MAIN APP
// // =============================================

// function App() {
//   return (
//     <BrowserRouter>
//       <Website />
//     </BrowserRouter>
//   );
// }

//  export default App;









//               import React, { useEffect, useMemo, useState } from "react";

// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link,
//   useLocation,
//   useNavigate,
// } from "react-router-dom";

// import About from "./About.jsx";
// import Product from "./Product.jsx";
// import Service from "./Service.jsx";



// import SolarWaterHeater from "./assets/solarwaterheater.png";

// import SolarWaterHeater100 from "./assets/solar water heater-100L.png";
// import SolarWaterHeater150 from "./assets/solar water heater-150L.png";
// import SolarWaterHeater200 from "./assets/solar water heater-200L.png";
// import SolarWaterHeater250 from "./assets/solar water heater-250L.png";
// import SolarWaterHeater300 from "./assets/solar water heater-300L.png";
// import SolarWaterHeater500 from "./assets/solar water heater-500L.png";

// import "./index.css";
// import "./solar-product-view.css";

// // =============================================
// // SOLAR WATER HEATER CAPACITY DATA
// // =============================================

// const solarProducts = [
//   {
//     capacity: 100,
//     name: "100 LPD Solar Water Heater",
//     model: "Compact Domestic Solar Water Heater",
//     colour: "Blue",
//     technology: "Solar Thermal Technology",
//     application: "Small Household",
//     description:
//       "A compact solar water heating solution designed for everyday domestic hot water requirements.",
//     features: [
//       "100 Litres Per Day Capacity",
//       "Solar Energy Water Heating",
//       "Stainless Steel Finish",
//       "Compact System Design",
//       "Suitable for Domestic Applications",
//       "Energy Saving Solution",
//     ],
//     suitableFor: "Small homes, apartments and individual households.",
//     image: SolarWaterHeater100,
//   },
//   {
//     capacity: 150,
//     name: "150 LPD Solar Water Heater",
//     model: "Domestic Solar Water Heating System",
//     colour: "Red",
//     technology: "Solar Thermal Technology",
//     application: "Family Household",
//     description:
//       "Designed for households with regular daily hot water requirements.",
//     features: [
//       "150 Litres Per Day Capacity",
//       "Renewable Solar Energy",
//       "Stainless Steel Finish",
//       "Designed for Regular Usage",
//       "Domestic Water Heating",
//       "Energy Efficient Operation",
//     ],
//     suitableFor: "Family residences, apartments and domestic properties.",
//     image: SolarWaterHeater150,
//   },
//   {
//     capacity: 200,
//     name: "200 LPD Solar Water Heater",
//     model: "Standard Capacity Solar Water Heater",
//     colour: "Grey",
//     technology: "Solar Thermal Technology",
//     application: "Medium Household",
//     description:
//       "Designed for medium-sized households requiring a regular supply of hot water.",
//     features: [
//       "200 Litres Per Day Capacity",
//       "Solar Powered Water Heating",
//       "Stainless Steel Finish",
//       "Medium Capacity System",
//       "Suitable for Residential Usage",
//       "Helps Reduce Electricity Consumption",
//     ],
//     suitableFor: "Family houses, small offices and guest houses.",
//     image: SolarWaterHeater200,
//   },
//   {
//     capacity: 250,
//     name: "250 LPD Solar Water Heater",
//     model: "High Capacity Domestic Solar Water Heater",
//     colour: "Orange",
//     technology: "Solar Thermal Technology",
//     application: "Large Household",
//     description:
//       "Designed for properties with higher daily hot water requirements.",
//     features: [
//       "250 Litres Per Day Capacity",
//       "Solar Thermal Water Heating",
//       "Stainless Steel Finish",
//       "Higher Capacity System",
//       "Suitable for Larger Families",
//       "Domestic and Selected Commercial Usage",
//     ],
//     suitableFor: "Larger homes, guest houses and small commercial properties.",
//     image: SolarWaterHeater250,
//   },
//   {
//     capacity: 300,
//     name: "300 LPD Solar Water Heater",
//     model: "Large Capacity Solar Water Heater",
//     colour: "Purple",
//     technology: "Solar Thermal Technology",
//     application: "Large Residential and Commercial",
//     description:
//       "Designed for larger properties requiring a higher volume of hot water.",
//     features: [
//       "300 Litres Per Day Capacity",
//       "Solar Energy Technology",
//       "Stainless Steel Finish",
//       "Large Capacity System",
//       "Suitable for Large Residences",
//       "Selected Commercial Applications",
//     ],
//     suitableFor:
//       "Large residences, guest houses, offices and commercial buildings.",
//     image: SolarWaterHeater300,
//   },
//   {
//     capacity: 500,
//     name: "500 LPD Solar Water Heater",
//     model: "Commercial Solar Water Heating System",
//     colour: "Green",
//     technology: "Solar Thermal Technology",
//     application: "Commercial and Institutional",
//     description:
//       "Designed for properties with substantial daily hot water requirements.",
//     features: [
//       "500 Litres Per Day Capacity",
//       "Commercial Solar Water Heating",
//       "Stainless Steel Finish",
//       "Large Scale Water Heating",
//       "Suitable for Commercial Properties",
//       "Solar Energy Based Operation",
//     ],
//     suitableFor:
//       "Hotels, hostels, institutions and commercial establishments.",
//     image: SolarWaterHeater500,
//   },
// ];

// // =============================================
// // SOLAR PRODUCT DETAIL VIEW
// // =============================================

// function SolarProductView({ product, onClose }) {
//   return (
//     <div className="solar-product-view">
//       <div className="solar-product-view-heading">
//         <h1>{product.name}</h1>
//         <p>Solar Water Heating Solutions for Modern Living</p>
//       </div>

//       <div className="solar-product-view-layout">
//         <div className="solar-product-photo">
//           <img src={product.image} alt={product.name} />
//           <span className="solar-photo-tag">SOLAR WATER HEATER</span>
//           <p>Product image for reference.</p>
//         </div>

//         <div className="solar-product-info">
//           <span className="solar-product-category">
//             PRODUCT INFORMATION
//           </span>

//           <h2>{product.name}</h2>

//           <p className="solar-product-description">
//             {product.description}
//           </p>

//           <div className="solar-product-specs">
//             <div className="solar-spec-item">
//               <span>Capacity</span>
//               <strong>{product.capacity} LPD</strong>
//             </div>

//             <div className="solar-spec-item">
//               <span>Brand</span>
//               <strong>TURKEYBERRY</strong>
//             </div>

//             <div className="solar-spec-item">
//               <span>Model</span>
//               <strong>{product.model}</strong>
//             </div>

//             <div className="solar-spec-item">
//               <span>Colour / Finish</span>
//               <strong>{product.colour}</strong>
//             </div>

//             <div className="solar-spec-item">
//               <span>Technology</span>
//               <strong>{product.technology}</strong>
//             </div>

//             <div className="solar-spec-item">
//               <span>Application</span>
//               <strong>{product.application}</strong>
//             </div>
//           </div>

//           <div className="solar-product-benefits">
//             <h3>Product Features &amp; Benefits</h3>

//             <ul>
//               {product.features.map((feature) => (
//                 <li key={feature}>
//                   <span>✓</span>
//                   {feature}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div className="solar-product-usage">
//             <strong>Recommended Applications</strong>
//             <p>{product.suitableFor}</p>
//           </div>

//           <div className="solar-product-actions">
//             <a
//               href={`mailto:?subject=${encodeURIComponent(
//                 `${product.name} - Product Enquiry`
//               )}`}
//               className="solar-product-quote"
//             >
//               ✉ Request Best Quote
//             </a>

//             <button
//               type="button"
//               onClick={onClose}
//               className="solar-product-back"
//             >
//               ← Back to Home
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="solar-product-bottom-note">
//         ☀ Smart Energy Solutions by Turkeyberry Private Limited
//       </div>
//     </div>
//   );
// }

// // =============================================
// // WEBSITE
// // =============================================

// function Website() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const [activeSection, setActiveSection] = useState("home");
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [searchText, setSearchText] = useState("");
//   const [selectedProduct, setSelectedProduct] = useState(null);

//   // PAGE ROUTE CHECKING
//   const isHome = location.pathname === "/";
//   const isAbout = location.pathname === "/aboutus";
//   const isProducts = location.pathname.startsWith("/products");
//   const isService = location.pathname === "/services";

//   const enquiryProduct = location.state?.enquiryProduct || "";

//   // =============================================
//   // PRODUCT SEARCH
//   // =============================================

//   const filteredProducts = useMemo(() => {
//     const query = searchText.trim().toLowerCase();

//     if (!query) return [];

//     const capacityMatch = query.match(/\d{2,3}/);

//     if (capacityMatch) {
//       return solarProducts.filter(
//         (item) => item.capacity === Number(capacityMatch[0])
//       );
//     }

//     return solarProducts.filter((item) =>
//       item.name.toLowerCase().includes(query)
//     );
//   }, [searchText]);

//   // =============================================
//   // OPEN PRODUCT
//   // =============================================

//   const openProduct = (item) => {
//     setSelectedProduct(item);
//     setSearchText("");
//     setMenuOpen(false);

//     if (location.pathname !== "/") {
//       navigate("/", { replace: true });
//     }

//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   };

//   // =============================================
//   // HOME NAVIGATION
//   // =============================================

//   const resetHome = () => {
//     setSelectedProduct(null);
//     setSearchText("");
//     setMenuOpen(false);
//     setActiveSection("home");

//     if (location.pathname !== "/") {
//       navigate("/");
//     } else if (location.hash) {
//       navigate("/", { replace: true });
//     }

//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   };

//   // =============================================
//   // HOME SECTION NAVIGATION
//   // =============================================

//   const navigateSection = (section) => {
//     setSelectedProduct(null);
//     setMenuOpen(false);

//     if (location.pathname !== "/") {
//       navigate(`/#${section}`);
//       return;
//     }

//     window.history.replaceState(
//       null,
//       "",
//       `/#${section}`
//     );

//     document.getElementById(section)?.scrollIntoView({
//       behavior: "smooth",
//       block: "start",
//     });

//     setActiveSection(section);
//   };

//   // =============================================
//   // PAGE ROUTE EFFECT
//   // =============================================

//   useEffect(() => {
//     setMenuOpen(false);

//     if (isProducts || !isHome) {
//       setSelectedProduct(null);

//       setActiveSection(
//         isProducts
//           ? "product"
//           : isService
//           ? "service"
//           : isAbout
//           ? "about"
//           : ""
//       );

//       window.scrollTo({
//         top: 0,
//         behavior: "auto",
//       });

//       return undefined;
//     }

//     if (location.hash) {
//       const targetId = location.hash.slice(1);

//       const timer = window.setTimeout(() => {
//         document.getElementById(targetId)?.scrollIntoView({
//           behavior: "smooth",
//           block: "start",
//         });

//         setActiveSection(targetId);
//       }, 250);

//       return () => window.clearTimeout(timer);
//     }

//     if (!selectedProduct) {
//       setActiveSection("home");

//       window.scrollTo({
//         top: 0,
//         behavior: "auto",
//       });
//     }

//     return undefined;
//   }, [
//     location.pathname,
//     location.hash,
//     location.key,
//     isHome,
//     isProducts,
//     isService,
//     isAbout,
//     selectedProduct,
//   ]);

//   // =============================================
//   // HOME SCROLL ACTIVE NAVIGATION
//   // =============================================

//   useEffect(() => {
//     if (!isHome || selectedProduct) return undefined;

//     const sections = document.querySelectorAll(
//       "#home, #home-about, #product, #service, #contact"
//     );

//     if (!sections.length) return undefined;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setActiveSection(entry.target.id);
//           }
//         });
//       },
//       {
//         rootMargin: "-20% 0px -65% 0px",
//         threshold: 0,
//       }
//     );

//     sections.forEach((section) => observer.observe(section));

//     return () => observer.disconnect();
//   }, [isHome, selectedProduct]);

//   // =============================================
//   // NAVBAR ACTIVE CLASS
//   // =============================================

//   const navClass = (section) =>
//     isHome && activeSection === section ? "active" : "";

//   const closeMenu = () => setMenuOpen(false);

//   // =============================================
//   // WEBSITE UI
//   // =============================================

//   return (
//     <div className="website">

//       {/* ========================================
//           MAIN NAVBAR
//       ======================================== */}

//       <header className="navbar">
//         <div className="navbar-container">

//           <div className="navbar-left">

//             <button
//               type="button"
//               className={`menu-toggle ${
//                 menuOpen ? "menu-active" : ""
//               }`}
//               onClick={() => setMenuOpen((open) => !open)}
//               aria-label="Toggle menu"
//               aria-expanded={menuOpen}
//             >
//               {menuOpen ? "✕" : "☰"}
//             </button>

//             <Link
//               to="/"
//               className="logo-section"
//               onClick={resetHome}
//             >
//               <div className="brand flex flex-col items-start leading-none select-none">
//                 <h2 className="text-2xl md:text-3xl font-extrabold tracking-[0.12em] text-white">
//                   TURKEYBERRY
//                 </h2>

//                 <span className="mt-1 text-[10px] md:text-xs font-semibold tracking-[0.35em] text-emerald-400">
//                   PRIVATE LIMITED
//                 </span>
//               </div>
//             </Link>

//           </div>

//           <nav className="nav-links">

//             <Link
//               to="/"
//               className={navClass("home")}
//               onClick={resetHome}
//             >
//               Home
//             </Link>

//             <Link
//               to="/aboutus"
//               className={isAbout ? "active" : ""}
//               onClick={() => {
//                 setSelectedProduct(null);
//                 setMenuOpen(false);
//               }}
//             >
//               About
//             </Link>

//             <Link
//               to="/products"
//               className={
//                 isProducts
//                   ? "active"
//                   : navClass("product")
//               }
//               onClick={() => {
//                 setSelectedProduct(null);
//                 setMenuOpen(false);
//               }}
//             >
//               Products
//             </Link>

//             {/* SERVICES - SEPARATE PAGE */}

//             <Link
//               to="/services"
//               className={isService ? "active" : ""}
//               onClick={() => {
//                 setSelectedProduct(null);
//                 setMenuOpen(false);
//               }}
//             >
//               Services
//             </Link>

//             <Link
//               to="/#contact"
//               className={navClass("contact")}
//               onClick={() => navigateSection("contact")}
//             >
//               Contact Us
//             </Link>

//           </nav>

//         </div>
//       </header>

//       {/* ========================================
//           SIDE MENU BACKDROP
//       ======================================== */}

//       <div
//         className={`menu-backdrop ${
//           menuOpen ? "show" : ""
//         }`}
//         onClick={closeMenu}
//         aria-hidden="true"
//       />

//       {/* ========================================
//           SIDE MENU
//       ======================================== */}

//       <aside
//         className={`side-menu ${
//           menuOpen ? "open" : ""
//         }`}
//       >

//         <div className="side-menu-header">

//           <div>
//             <h3>TURKEYBERRY</h3>
//             <span>PRIVATE LIMITED</span>
//           </div>

//           <button
//             type="button"
//             onClick={closeMenu}
//             aria-label="Close menu"
//           >
//             ✕
//           </button>

//         </div>

//         <div className="side-menu-links">

//           <Link to="/" onClick={resetHome}>
//             <span>⌂</span> Home
//           </Link>

//           <Link
//             to="/aboutus"
//             onClick={() => {
//               setSelectedProduct(null);
//               closeMenu();
//             }}
//           >
//             <span>▣</span> About
//           </Link>

//           <Link
//             to="/products"
//             onClick={() => {
//               setSelectedProduct(null);
//               closeMenu();
//             }}
//           >
//             <span>▤</span> Products
//           </Link>

//           {/* SERVICES SIDE MENU */}

//           <Link
//             to="/services"
//             onClick={() => {
//               setSelectedProduct(null);
//               closeMenu();
//             }}
//           >
//             <span>⚙</span> Services
//           </Link>

//         </div>

//         {/* ======================================
//             SOLAR WATER HEATER SEARCH
//         ====================================== */}

//         <div className="side-menu-product-search">

//           <label className="side-menu-search-label">
//             ☀ Solar Water Heater
//           </label>

//           <div className="search-box-wrapper side-menu-search-box">

//             <input
//               type="search"
//               placeholder="Search capacity (100, 150, 200...)"
//               value={searchText}
//               onChange={(event) =>
//                 setSearchText(event.target.value)
//               }
//               aria-label="Search Solar Water Heater capacity"
//             />

//             {searchText && (
//               <button
//                 type="button"
//                 className="clear-search"
//                 onClick={() => setSearchText("")}
//                 aria-label="Clear search"
//               >
//                 ✕
//               </button>
//             )}

//             <span className="search-icon">⌕</span>

//           </div>

//           {searchText.trim() ? (

//             <div className="search-results side-menu-search-results">

//               {filteredProducts.length > 0 ? (

//                 filteredProducts.map((item) => (

//                   <button
//                     type="button"
//                     key={item.capacity}
//                     className="search-result-item"
//                     onClick={() => openProduct(item)}
//                   >

//                     <img
//                       src={item.image}
//                       alt=""
//                       className="search-product-image"
//                     />

//                     <span className="result-product-name">
//                       <strong>{item.name}</strong>
//                       <small>View Product Details</small>
//                     </span>

//                     <span className="result-arrow">→</span>

//                   </button>

//                 ))

//               ) : (

//                 <div className="no-search-result">
//                   No matching Solar Water Heater found.
//                 </div>

//               )}

//             </div>

//           ) : (

//             <div className="solar-capacity-menu">

//               {solarProducts.map((item) => (

//                 <button
//                   key={item.capacity}
//                   type="button"
//                   onClick={() => openProduct(item)}
//                 >
//                   {item.name}
//                   <span>→</span>
//                 </button>

//               ))}

//             </div>

//           )}

//         </div>

//         {/* SIDE MENU CONTACT */}

//         <div className="side-menu-links side-menu-contact-link">

//           <Link
//             to="/#contact"
//             onClick={() => navigateSection("contact")}
//           >
//             <span>✉</span> Contact Us
//           </Link>

//         </div>

//         <div className="side-menu-footer">
//           TURKEYBERRY PRIVATE LIMITED
//         </div>

//       </aside>

//       {/* ========================================
//           WEBSITE PAGE ROUTES
//       ======================================== */}

//       <Routes>

//         {/* ======================================
//             HOME PAGE
//         ====================================== */}

//         <Route
//           path="/"
//           element={

//             <>

//               <main
//                 className={`hero ${
//                   selectedProduct
//                     ? "hero-product-mode"
//                     : ""
//                 }`}
//                 id="home"
//               >

//                 {selectedProduct ? (

//                   <SolarProductView
//                     product={selectedProduct}
//                     onClose={resetHome}
//                   />

//                 ) : (

//                   <>

//                     <div className="hero-overlay" />
//                     <div className="hero-light" />

//                     <div className="hero-layout">

//                       <div className="hero-content">

//                         <h1>
//                           Smart Energy
//                           <span> Solutions.</span>
//                           <br />
//                           Powering a
//                           <span> Brighter Future.</span>
//                         </h1>

//                         <p>
//                           Harness the Power of Solar Energy.
//                           Innovative Solar Water Heating and
//                           Power Backup Solutions for Modern Living.
//                         </p>

//                         <div className="hero-buttons">

//                           <Link
//                             to="/#home-about"
//                             className="primary-btn"
//                             onClick={() =>
//                               navigateSection("home-about")
//                             }
//                           >
//                             Explore Us →
//                           </Link>

//                           <Link
//                             to="/#contact"
//                             className="secondary-btn"
//                             onClick={() =>
//                               navigateSection("contact")
//                             }
//                           >
//                             Contact Us ↗
//                           </Link>

//                         </div>

//                         <div className="hero-bottom-text">
//                           <span>Solar Water Heater</span>
//                           <span>Battery</span>
//                           <span>Inverter</span>
//                         </div>

//                       </div>

//                       <div className="hero-visual" />

//                     </div>

//                   </>

//                 )}

//               </main>

//               {!selectedProduct && (

//                 <>

//                   {/* =================================
//                       HOME ABOUT SECTION
//                   ================================= */}

//                   <section
//                     id="home-about"
//                     className="about-section"
//                   >

//                     <div className="about-container">

//                       <div className="about-image">

//                         <img
//                           src={SolarWaterHeater}
//                           alt="Turkeyberry Solar Water Heater"
//                         />

//                       </div>

//                       <div className="about-content">

//                         <span className="about-subtitle">
//                           ABOUT US
//                         </span>

//                         <h2>
//                           Welcome to <span>Turkey Berry</span>
//                         </h2>

//                         <h3>Who We Are</h3>

//                         <p>
//                           Welcome to Turkey Berry Pvt Ltd.
//                           We are committed to providing quality
//                           products and reliable solutions to
//                           our customers.
//                         </p>

//                         <p>
//                           Our focus is on product quality,
//                           customer satisfaction and excellent
//                           service. We continuously work to
//                           provide dependable solutions for
//                           our customers.
//                         </p>

//                         <Link
//                           to="/aboutus"
//                           className="primary-btn about-read-btn"
//                         >
//                           Read More →
//                         </Link>

//                       </div>

//                     </div>

//                   </section>

//                   {/* =================================
//                       HOME PRODUCT SECTION
//                   ================================= */}

//                   <section
//                     id="product"
//                     className="page-section product-wrapper"
//                   >
//                     <Product preview={true} />
//                   </section>

//                   {/* =================================
//                       HOME SERVICES PREVIEW
//                       EXISTING SIX SERVICE ITEMS
//                   ================================= */}

//                   <section
//                     id="service"
//                     className="page-section service-wrapper"
//                   >

//                     <Service preview={true} />

//                     <div className="service-page-link">
//                       <Link
//                         to="/services"
//                         className="primary-btn"
//                       >
//                         Explore All Services →
//                       </Link>
//                     </div>

//                   </section>

//                   {/* =================================
//                       CONTACT SECTION
//                   ================================= */}

//                   <section
//                     id="contact"
//                     className="contact-section page-section"
//                   >

//                     <div className="contact-content">

//                       <span className="section-tag">
//                         GET IN TOUCH
//                       </span>

//                       <h2>
//                         Let's Build a
//                         <span> Brighter Future.</span>
//                       </h2>

//                       {enquiryProduct && (

//                         <div className="selected-enquiry">
//                           <p>PRODUCT ENQUIRY</p>
//                           <h3>{enquiryProduct}</h3>
//                         </div>

//                       )}

//                       <p>
//                         Looking for reliable solar energy,
//                         solar water heating or power backup
//                         solutions? Connect with Turkeyberry
//                         Private Limited.
//                       </p>

//                       <a
//                         href="mailto:?subject=Product%20Enquiry%20-%20Turkeyberry"
//                         className="contact-btn"
//                       >
//                         Contact Our Team ↗
//                       </a>

//                     </div>

//                   </section>

//                 </>

//               )}

//             </>

//           }
//         />

//         {/* ======================================
//             PRODUCTS PAGE
//         ====================================== */}

//         <Route
//           path="/products"
//           element={<Product preview={false} />}
//         />

//         <Route
//           path="/products/:slug"
//           element={<Product preview={false} />}
//         />

//         {/* ======================================
//             ABOUT PAGE
//         ====================================== */}

//         <Route
//           path="/aboutus"
//           element={<About />}
//         />

//         {/* ======================================
//             SERVICES PAGE
//             FULL SERVICES CONTENT
//         ====================================== */}

//         <Route
//           path="/services"
//           element={<Service preview={false} />}
//         />

//         {/* ======================================
//             NOT FOUND PAGE
//         ====================================== */}

//         <Route
//           path="*"
//           element={

//             <div className="not-found">

//               <h2>Page Not Found</h2>

//               <p>
//                 Sorry, the page you are looking for
//                 does not exist.
//               </p>

//               <Link
//                 to="/"
//                 className="primary-btn"
//                 onClick={resetHome}
//               >
//                 Back to Home
//               </Link>

//             </div>

//           }
//         />

//       </Routes>

//       {/* ========================================
//           FOOTER
//       ======================================== */}

//       {!selectedProduct && (

//         <footer className="footer">

//           <p>
//             TURKEYBERRY PRIVATE LIMITED – All Rights Reserved
//           </p>

//         </footer>

//       )}

//     </div>
//   );
// }

// // =============================================
// // MAIN APP
// // =============================================

// function App() {
//   return (
//     <BrowserRouter>
//       <Website />
//     </BrowserRouter>
//   );
// }

// export default App;             