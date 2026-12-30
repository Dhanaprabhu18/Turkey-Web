// import "./product.css";

// import steel from "./assets/stainless steel.jpeg";
// import glasstube from "./assets/Glasstube.png";
// import drum from "./assets/Drum.jpeg";

// const products = [
//   {
//     id: "stainless-steel",
//     name: "Stainless Steel",
//     image: steel,
//   },
//   {
//     id: "glass-tubes",
//     name: "Glass Tubes",
//     image: glasstube,
//   },
//   {
//     id: "solar-water-storage-drum",
//     name: "Solar Water Storage Drum",
//     image: drum,
//   },
// ];

// function Product() {
//   return (
//     <section
//       className="product-section"
//       aria-labelledby="product-heading"
//     >
//       <div className="product-heading">
//         <h2 id="product-heading">OUR PRODUCTS</h2>
//         <div className="heading-line" aria-hidden="true"></div>
//       </div>

//       <div className="product-container">
//         {products.map((product) => (
//           <article className="product-card" key={product.id}>
//             <div className="product-image">
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 loading="lazy"
//                 decoding="async"
//               />
//             </div>

//             <div className="product-info">
//               <h3>{product.name}</h3>

//               <a
//                 href="#contact"
//                 aria-label={`Enquire about ${product.name}`}
//               >
//                 Enquire Now <span aria-hidden="true">→</span>
//               </a>
//             </div>
//           </article>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default Product;



// import React from "react";
// import { Link } from "react-router-dom";
// import "./product.css";

// import steel from "./assets/stainless steel.jpeg";
// import glasstube from "./assets/Glasstube.png";
// import drum from "./assets/Drum.jpeg";

// const products = [
//   {
//     id: "stainless-steel",
//     name: "Stainless Steel",
//     image: steel,
//   },
//   {
//     id: "glass-tubes",
//     name: "Glass Tubes",
//     image: glasstube,
//   },
//   {
//     id: "solar-water-storage-drum",
//     name: "Solar Water Storage Drum",
//     image: drum,
//   },
// ];

// function Product() {
//   return (
//     <section className="product-section">
//       <div className="product-heading">
//         <h2>OUR PRODUCTS</h2>
//         <div className="heading-line"></div>
//       </div>

//       <div className="product-container">
//         {products.map((product) => (
//           <article className="product-card" key={product.id}>
//             <Link
//               to={`/product/${product.id}`}
//               className="product-card-link"
//             >
//               <div className="product-image">
//                 <img
//                   src={product.image}
//                   alt={product.name}
//                   loading="lazy"
//                 />
//               </div>

//               <div className="product-info">
//                 <h3>{product.name}</h3>
//                 <span className="product-view-btn">
//                   View Details →
//                 </span>
//               </div>
//             </Link>
//           </article>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default Product;

/* =========================================
   GLOBAL WEBSITE
========================================= */

// import React, { useEffect } from "react";
// import { Link, useLocation } from "react-router-dom";

// import "./product.css";


// // =============================================
// // PRODUCT PAGE COMPONENT
// // =============================================

// function Product({ preview = false }) {

//   const location = useLocation();


//   // =============================================
//   // PRODUCT SECTION SCROLL
//   // =============================================

//   useEffect(() => {

//     if (preview) return;

//     if (location.hash) {

//       const targetId = location.hash.substring(1);

//       const timer = setTimeout(() => {

//         const target = document.getElementById(targetId);

//         if (target) {

//           target.scrollIntoView({
//             behavior: "smooth",
//             block: "start"
//           });

//         }

//       }, 150);

//       return () => clearTimeout(timer);

//     } else {

//       window.scrollTo({
//         top: 0,
//         behavior: "auto"
//       });

//     }

//   }, [preview, location.pathname, location.hash]);


//   // =============================================
//   // HOME PAGE PRODUCT PREVIEW
//   // =============================================

//   if (preview) {

//     return (

//       <section className="home-products">

//         <div className="home-products-heading">

//           <span className="product-kicker">
//             OUR PRODUCTS
//           </span>

//           <h2>
//             Explore Our <span>Products</span>
//           </h2>

//           <p>
//             Discover our stainless steel products,
//             solar water storage drums and solar glass tubes.
//           </p>

//         </div>


//         <div className="home-product-grid">


//           {/* PRODUCT CARD 01 */}

//           <article className="home-product-card">

//             <div className="home-product-image">

//               <img
//                 src="/assets/stainless steel.jpg"
//                 alt="Stainless Steel Products"
//               />

//               <span className="home-product-number">
//                 01
//               </span>

//             </div>


//             <div className="home-product-info">

//               <span className="product-card-label">
//                 PRODUCT 01
//               </span>

//               <h3>Stainless Steel</h3>

//               <p>
//                 Explore stainless steel products with
//                 different surface finishes and colour styles.
//               </p>

//               <Link
//                 to="/products#stainless-steel"
//                 className="home-product-button"
//               >
//                 Explore Product →
//               </Link>

//             </div>

//           </article>



//           {/* PRODUCT CARD 02 */}

//           <article className="home-product-card">

//             <div className="home-product-image">

//               <img
//                 src="/assets/drum.jpg"
//                 alt="Solar Water Storage Drum"
//               />

//               <span className="home-product-number">
//                 02
//               </span>

//             </div>


//             <div className="home-product-info">

//               <span className="product-card-label">
//                 PRODUCT 02
//               </span>

//               <h3>Solar Water Storage Drum</h3>

//               <p>
//                 Learn about our solar water storage drum
//                 and its role in solar water heating systems.
//               </p>

//               <Link
//                 to="/products#storage-drum"
//                 className="home-product-button"
//               >
//                 Explore Product →
//               </Link>

//             </div>

//           </article>



//           {/* PRODUCT CARD 03 */}

//           <article className="home-product-card">

//             <div className="home-product-image">

//               <img
//                 src="/assets/Glasstube.png"
//                 alt="Solar Glass Tubes"
//               />

//               <span className="home-product-number">
//                 03
//               </span>

//             </div>


//             <div className="home-product-info">

//               <span className="product-card-label">
//                 PRODUCT 03
//               </span>

//               <h3>Solar Glass Tubes</h3>

//               <p>
//                 Discover solar glass tubes used in
//                 compatible solar collector systems.
//               </p>

//               <Link
//                 to="/products#glass-tubes"
//                 className="home-product-button"
//               >
//                 Explore Product →
//               </Link>

//             </div>

//           </article>


//         </div>


//         <div className="all-products-link">

//           <Link to="/products">
//             View All Products →
//           </Link>

//         </div>

//       </section>

//     );

//   }



//   // =============================================
//   // FULL PRODUCTS PAGE
//   // =============================================

//   return (

//     <main className="products-page">


//       {/* =====================================
//           PRODUCTS HERO
//       ===================================== */}

//       <section className="products-hero">

//         <div className="products-hero-content">

//           <span className="products-eyebrow">
//             TURKEYBERRY PRIVATE LIMITED
//           </span>

//           <h1>
//             Our <span>Products</span>
//           </h1>

//           <p>
//             Explore our stainless steel products,
//             solar water storage drums and solar glass tubes.
//           </p>

//         </div>

//       </section>



//       {/* =====================================
//           INTRODUCTION
//       ===================================== */}

//       <section className="products-intro">

//         <span className="products-kicker">
//           OUR PRODUCT RANGE
//         </span>

//         <h2>Materials &amp; Components</h2>

//         <p>
//           Three product categories, each with its own
//           description and dedicated product image.
//         </p>

//       </section>



//       {/* =====================================
//           PRODUCT CATEGORY NAVIGATION
//       ===================================== */}

//       <section className="product-category-navigation">

//         <a href="#stainless-steel">
//           Stainless Steel
//         </a>

//         <a href="#storage-drum">
//           Solar Water Storage Drum
//         </a>

//         <a href="#glass-tubes">
//           Solar Glass Tubes
//         </a>

//       </section>



//       {/* =====================================
//           PRODUCT 01 - STAINLESS STEEL
//       ===================================== */}

//       <section
//         className="product-detail-section"
//         id="stainless-steel"
//       >

//         <div className="product-detail-row">

//           <div className="product-detail-image">

//             <img
//               src="/assets/stainless steel.jpeg"
//               alt="Stainless steel products in different finishes"
//             />

//           </div>


//           <div className="product-detail-content">

//             <span className="products-kicker">
//               PRODUCT 01
//             </span>

//             <h2>
//               Stainless <span>Steel</span>
//             </h2>

//             <p>
//               Stainless steel is valued for its smart appearance,
//               strength and versatility. It can be shaped and finished
//               for different product designs and fabrication requirements.
//             </p>

//             <p>
//               Our stainless steel collection can be presented in a
//               range of surface finishes and colour appearances.
//               Each finish offers a distinct look for customers
//               choosing materials for their projects.
//             </p>


//             <ul className="product-features">

//               <li>
//                 Clean and modern metallic appearance
//               </li>

//               <li>
//                 Different surface finishes and colour styles
//               </li>

//               <li>
//                 Suitable for a variety of fabrication requirements
//               </li>

//               <li>
//                 Product selection based on application needs
//               </li>

//             </ul>



//             {/* DIFFERENT COLOURS */}

//             <div className="product-finishes">

//               <h3>Different Colours &amp; Finishes</h3>

//               <div className="product-swatches">

//                 <span className="product-swatch">
//                   <i className="finish-dot silver"></i>
//                   Silver
//                 </span>

//                 <span className="product-swatch">
//                   <i className="finish-dot gold"></i>
//                   Gold
//                 </span>

//                 <span className="product-swatch">
//                   <i className="finish-dot rose"></i>
//                   Rose Gold
//                 </span>

//                 <span className="product-swatch">
//                   <i className="finish-dot black"></i>
//                   Black
//                 </span>

//                 <span className="product-swatch">
//                   <i className="finish-dot blue"></i>
//                   Blue
//                 </span>

//               </div>

//             </div>


//             <div className="product-note">

//               Displayed colours are finish examples.
//               Confirm actual available colours, grades and
//               thicknesses with the company.

//             </div>

//           </div>

//         </div>

//       </section>



//       {/* =====================================
//           PRODUCT 02 - STORAGE DRUM
//       ===================================== */}

//       <section
//         className="product-detail-section alternate"
//         id="storage-drum"
//       >

//         <div className="product-detail-row reverse">

//           <div className="product-detail-image">

//             <img
//               src="/assets/Drum.jpeg"
//               alt="Solar water heater storage drum tank"
//             />

//           </div>


//           <div className="product-detail-content">

//             <span className="products-kicker">
//               PRODUCT 02
//             </span>

//             <h2>
//               Solar Water Storage <span>Drum</span>
//             </h2>

//             <p>
//               The solar water storage drum is a key component
//               used to store water in a solar water heating system.
//               It holds the water heated by the connected solar
//               collector and keeps it available for use when required.
//             </p>

//             <p>
//               The drum's construction, inner tank material,
//               insulation and outer finish are important considerations
//               when selecting a storage component. The design should
//               match the intended system and installation conditions.
//             </p>


//             <ul className="product-features">

//               <li>
//                 Storage component for solar water heating systems
//               </li>

//               <li>
//                 Construction selected for the intended installation
//               </li>

//               <li>
//                 Insulation and outer finish depend on the model
//               </li>

//               <li>
//                 Specifications can be matched to project requirements
//               </li>

//             </ul>


//             <div className="product-note">

//               Exact drum material, dimensions, insulation and
//               technical specifications can be added after
//               confirming the Turkeyberry product details.

//             </div>

//           </div>

//         </div>

//       </section>



//       {/* =====================================
//           PRODUCT 03 - SOLAR GLASS TUBES
//       ===================================== */}

//       <section
//         className="product-detail-section"
//         id="glass-tubes"
//       >

//         <div className="product-detail-row">

//           <div className="product-detail-image">

//             <img
//               src="/assets/Glasstube.png"
//               alt="Solar glass tubes product"
//             />

//           </div>


//           <div className="product-detail-content">

//             <span className="products-kicker">
//               PRODUCT 03
//             </span>

//             <h2>
//               Solar Glass <span>Tubes</span>
//             </h2>

//             <p>
//               Solar glass tubes are used in compatible solar
//               water heating collector systems. They receive
//               sunlight and support the solar heat collection process.
//             </p>

//             <p>
//               Choosing the correct tube type and size is important
//               for compatibility with the collector. Careful handling,
//               suitable installation and regular inspection help
//               protect glass tube components.
//             </p>


//             <ul className="product-features">

//               <li>
//                 Solar collector component for compatible systems
//               </li>

//               <li>
//                 Designed to receive solar radiation
//               </li>

//               <li>
//                 Tube size and type selected to match the collector
//               </li>

//               <li>
//                 Careful handling and suitable installation recommended
//               </li>

//             </ul>


//             <div className="product-note">

//               Tube diameter, length, type and model compatibility
//               can be listed once the exact product specifications
//               are confirmed.

//             </div>

//           </div>

//         </div>

//       </section>



//     </main>

//   );

// }

// export default Product;




// import React, { useEffect } from "react";
// import { Link, useLocation } from "react-router-dom";

// import "./product.css";

// // =============================================
// // ASSETS IMPORT
// // =============================================

// import steel from "./assets/stainless steel.jpeg";
// import drum from "./assets/Drum.jpeg";
// import glasstube from "./assets/Glasstube.png";


// // =============================================
// // PRODUCT PAGE COMPONENT
// // =============================================

// function Product({ preview = false }) {

//   const location = useLocation();

//   // =============================================
//   // PRODUCT SECTION SCROLL
//   // =============================================

//   useEffect(() => {

//     if (preview) return;

//     if (location.hash) {

//       const targetId = location.hash.substring(1);

//       const timer = setTimeout(() => {

//         const target = document.getElementById(targetId);

//         if (target) {
//           target.scrollIntoView({
//             behavior: "smooth",
//             block: "start"
//           });
//         }

//       }, 150);

//       return () => clearTimeout(timer);

//     } else {

//       window.scrollTo({
//         top: 0,
//         behavior: "auto"
//       });

//     }

//   }, [preview, location.pathname, location.hash]);


//   // =============================================
//   // HOME PAGE PRODUCT PREVIEW
//   // =============================================

//   if (preview) {

//     return (

//       <section className="home-products">

//         <div className="home-products-heading">

//           <span className="product-kicker">
//             OUR PRODUCTS
//           </span>

//           <h2>
//             Explore Our <span>Products</span>
//           </h2>

//           <p>
//             Discover our stainless steel products,
//             solar water storage drums and solar glass tubes.
//           </p>

//         </div>

//         <div className="home-product-grid">

//           {/* PRODUCT 01 */}

//           <article className="home-product-card">

//             <div className="home-product-image">

//               <img
//                 src={steel}
//                 alt="Stainless Steel Products"
//               />

//               <span className="home-product-number">
//                 01
//               </span>

//             </div>

//             <div className="home-product-info">

//               <span className="product-card-label">
//                 PRODUCT 01
//               </span>

//               <h3>Stainless Steel</h3>

//               <p>
//                 Explore stainless steel products with
//                 different surface finishes and colour styles.
//               </p>

//               <Link
//                 to="/products#stainless-steel"
//                 className="home-product-button"
//               >
//                 Explore Product →
//               </Link>

//             </div>

//           </article>


//           {/* PRODUCT 02 */}

//           <article className="home-product-card">

//             <div className="home-product-image">

//               <img
//                 src={drum}
//                 alt="Solar Water Storage Drum"
//               />

//               <span className="home-product-number">
//                 02
//               </span>

//             </div>

//             <div className="home-product-info">

//               <span className="product-card-label">
//                 PRODUCT 02
//               </span>

//               <h3>Solar Water Storage Drum</h3>

//               <p>
//                 Learn about our solar water storage drum
//                 and its role in solar water heating systems.
//               </p>

//               <Link
//                 to="/products#storage-drum"
//                 className="home-product-button"
//               >
//                 Explore Product →
//               </Link>

//             </div>

//           </article>


//           {/* PRODUCT 03 */}

//           <article className="home-product-card">

//             <div className="home-product-image">

//               <img
//                 src={glasstube}
//                 alt="Solar Glass Tubes"
//               />

//               <span className="home-product-number">
//                 03
//               </span>

//             </div>

//             <div className="home-product-info">

//               <span className="product-card-label">
//                 PRODUCT 03
//               </span>

//               <h3>Solar Glass Tubes</h3>

//               <p>
//                 Discover solar glass tubes used in
//                 compatible solar collector systems.
//               </p>

//               <Link
//                 to="/products#glass-tubes"
//                 className="home-product-button"
//               >
//                 Explore Product →
//               </Link>

//             </div>

//           </article>

//         </div>

//         <div className="all-products-link">

//           <Link to="/products">
//             View All Products →
//           </Link>

//         </div>

//       </section>

//     );

//   }


//   // =============================================
//   // FULL PRODUCTS PAGE
//   // =============================================

//   return (

//     <main className="products-page">

//       {/* PRODUCTS HERO */}

//       <section className="products-hero">

//         <div className="products-hero-content">

//           <span className="products-eyebrow">
//             TURKEYBERRY PRIVATE LIMITED
//           </span>

//           <h1>
//             Our <span>Products</span>
//           </h1>

//           <p>
//             Explore our stainless steel products,
//             solar water storage drums and solar glass tubes.
//           </p>

//         </div>

//       </section>


//       {/* INTRODUCTION */}

//       <section className="products-intro">

//         <span className="products-kicker">
//           OUR PRODUCT RANGE
//         </span>

//         <h2>Materials &amp; Components</h2>

//         <p>
//           Three product categories, each with its own
//           description and dedicated product image.
//         </p>

//       </section>


//       {/* CATEGORY NAVIGATION */}

//       <section className="product-category-navigation">

//         <a href="#stainless-steel">
//           Stainless Steel
//         </a>

//         <a href="#storage-drum">
//           Solar Water Storage Drum
//         </a>

//         <a href="#glass-tubes">
//           Solar Glass Tubes
//         </a>

//       </section>


//       {/* =====================================
//           PRODUCT 01 - STAINLESS STEEL
//       ===================================== */}

//       <section
//         className="product-detail-section"
//         id="stainless-steel"
//       >

//         <div className="product-detail-row">

//           <div className="product-detail-image">

//             <img
//               src={steel}
//               alt="Stainless steel products in different finishes"
//             />

//           </div>

//           <div className="product-detail-content">

//             <span className="products-kicker">
//               PRODUCT 01
//             </span>

//             <h2>
//               Stainless <span>Steel</span>
//             </h2>

            
//             <p>
//               Stainless steel is valued for its smart appearance,
//               strength and versatility. It can be shaped and finished
//               for different product designs and fabrication requirements.
//             </p>

//             <p>
//               Our stainless steel collection can be presented in a
//               range of surface finishes and colour appearances.
//               Each finish offers a distinct look for customers
//               choosing materials for their projects.
//             </p>

//             <ul className="product-features">

//               <li>Clean and modern metallic appearance</li>

//               <li>Different surface finishes and colour styles</li>

//               <li>Suitable for a variety of fabrication requirements</li>

//               <li>Product selection based on application needs</li>

//             </ul>

//             {/* DIFFERENT COLOURS */}

//             <div className="product-finishes">

//               <h3>Different Colours &amp; Finishes</h3>

//               <div className="product-swatches">

//                 <span className="product-swatch">
//                   <i className="finish-dot silver"></i>
//                   Silver
//                 </span>

//                 <span className="product-swatch">
//                   <i className="finish-dot gold"></i>
//                   Gold
//                 </span>

//                 <span className="product-swatch">
//                   <i className="finish-dot rose"></i>
//                   Rose Gold
//                 </span>

//                 <span className="product-swatch">
//                   <i className="finish-dot black"></i>
//                   Black
//                 </span>

//                 <span className="product-swatch">
//                   <i className="finish-dot blue"></i>
//                   Blue
//                 </span>

//               </div>

//             </div>

//             <div className="product-note">

//               Displayed colours are finish examples.
//               Confirm actual available colours, grades and
//               thicknesses with the company.

//             </div>

//           </div>

//         </div>

//       </section>


//       {/* =====================================
//           PRODUCT 02 - STORAGE DRUM
//       ===================================== */}

//       <section
//         className="product-detail-section alternate"
//         id="storage-drum"
//       >

//         <div className="product-detail-row reverse">

//           <div className="product-detail-image">

//             <img
//               src={drum}
//               alt="Solar water heater storage drum tank"
//             />

//           </div>

//           <div className="product-detail-content">

//             <span className="products-kicker">
//               PRODUCT 02
//             </span>

//             <h2>
//               Solar Water Storage <span>Drum</span>
//             </h2>

//             <p>
//               The solar water storage drum is a key component
//               used to store water in a solar water heating system.
//               It holds the water heated by the connected solar
//               collector and keeps it available for use when required.
//             </p>

//             <p>
//               The drum's construction, inner tank material,
//               insulation and outer finish are important considerations
//               when selecting a storage component. The design should
//               match the intended system and installation conditions.
//             </p>

//             <ul className="product-features">

//               <li>Storage component for solar water heating systems</li>

//               <li>Construction selected for the intended installation</li>

//               <li>Insulation and outer finish depend on the model</li>

//               <li>Specifications can be matched to project requirements</li>

//             </ul>

//             <div className="product-note">

//               Exact drum material, dimensions, insulation and
//               technical specifications can be added after
//               confirming the Turkeyberry product details.

//             </div>

//           </div>

//         </div>

//       </section>


//       {/* =====================================
//           PRODUCT 03 - SOLAR GLASS TUBES
//       ===================================== */}

//       <section
//         className="product-detail-section"
//         id="glass-tubes"
//       >

//         <div className="product-detail-row">

//           <div className="product-detail-image">

//             <img
//               src={glasstube}
//               alt="Solar glass tubes product"
//             />

//           </div>

//           <div className="product-detail-content">

//             <span className="products-kicker">
//               PRODUCT 03
//             </span>

//             <h2>
//               Solar Glass <span>Tubes</span>
//             </h2>

//             <p>
//               Solar glass tubes are used in compatible solar
//               water heating collector systems. They receive
//               sunlight and support the solar heat collection process.
//             </p>

//             <p>
//               Choosing the correct tube type and size is important
//               for compatibility with the collector. Careful handling,
//               suitable installation and regular inspection help
//               protect glass tube components.
//             </p>

//             <ul className="product-features">

//               <li>Solar collector component for compatible systems</li>

//               <li>Designed to receive solar radiation</li>

//               <li>Tube size and type selected to match the collector</li>

//               <li>Careful handling and suitable installation recommended</li>

//             </ul>

//             <div className="product-note">

//               Tube diameter, length, type and model compatibility
//               can be listed once the exact product specifications
//               are confirmed.

//             </div>

//           </div>

//         </div>

//       </section>

//     </main>

//   );

// }

// export default Product;



// import React, { useEffect } from "react";
// import { Link, useLocation } from "react-router-dom";

// import "./Product1.css";

// // =============================================
// // ASSETS IMPORT
// // =============================================

// import steel from "./assets/stainless steel.jpeg";
// import drum from "./assets/Drum.jpeg";
// import glasstube from "./assets/Glasstube.png";


// // =============================================
// // PRODUCT PAGE COMPONENT
// // =============================================

// function Product({ preview = false }) {

//   const location = useLocation();

//   // =============================================
//   // PRODUCT SECTION SCROLL
//   // =============================================

//   useEffect(() => {

//     if (preview) return;

//     if (location.hash) {

//       const targetId = location.hash.substring(1);

//       const timer = setTimeout(() => {

//         const target = document.getElementById(targetId);

//         if (target) {
//           target.scrollIntoView({
//             behavior: "smooth",
//             block: "start"
//           });
//         }

//       }, 150);

//       return () => clearTimeout(timer);

//     } else {

//       window.scrollTo({
//         top: 0,
//         behavior: "auto"
//       });

//     }

//   }, [preview, location.pathname, location.hash]);


//   // =============================================
//   // HOME PAGE PRODUCT PREVIEW
//   // =============================================

//   if (preview) {

//     return (

//       <section className="home-products">

//         <div className="home-products-heading">

//           <span className="product-kicker">
//             OUR PRODUCTS
//           </span>

//           <h2>
//             Explore Our <span>Products</span>
//           </h2>

//           <p>
//             Discover our stainless steel products,
//             solar water storage drums and solar glass tubes.
//           </p>

//         </div>

//         <div className="home-product-grid">

//           {/* PRODUCT 01 */}

//           <article className="home-product-card">

//             <div className="home-product-image">

//               <img
//                 src={steel}
//                 alt="Stainless Steel Products"
//               />

//               <span className="home-product-number">
//                 01
//               </span>

//             </div>

//             <div className="home-product-info">

//               <span className="product-card-label">
//                 PRODUCT 01
//               </span>

//               <h3>Stainless Steel</h3>

//               <p>
//                 Explore stainless steel products with
//                 different surface finishes and colour styles.
//               </p>

//               <Link
//                 to="/products#stainless-steel"
//                 className="home-product-button"
//               >
//                 Explore Product →
//               </Link>

//             </div>

//           </article>


//           {/* PRODUCT 02 */}

//           <article className="home-product-card">

//             <div className="home-product-image">

//               <img
//                 src={drum}
//                 alt="Solar Water Storage Drum"
//               />

//               <span className="home-product-number">
//                 02
//               </span>

//             </div>

//             <div className="home-product-info">

//               <span className="product-card-label">
//                 PRODUCT 02
//               </span>

//               <h3>Solar Water Storage Drum</h3>

//               <p>
//                 Learn about our solar water storage drum
//                 and its role in solar water heating systems.
//               </p>

//               <Link
//                 to="/products#storage-drum"
//                 className="home-product-button"
//               >
//                 Explore Product →
//               </Link>

//             </div>

//           </article>


//           {/* PRODUCT 03 */}

//           <article className="home-product-card">

//             <div className="home-product-image">

//               <img
//                 src={glasstube}
//                 alt="Solar Glass Tubes"
//               />

//               <span className="home-product-number">
//                 03
//               </span>

//             </div>

//             <div className="home-product-info">

//               <span className="product-card-label">
//                 PRODUCT 03
//               </span>

//               <h3>Solar Glass Tubes</h3>

//               <p>
//                 Discover solar glass tubes used in
//                 compatible solar collector systems.
//               </p>

//               <Link
//                 to="/products#glass-tubes"
//                 className="home-product-button"
//               >
//                 Explore Product →
//               </Link>

//             </div>

//           </article>

//         </div>

//         <div className="all-products-link">

//           <Link to="/products">
//             View All Products →
//           </Link>

//         </div>

//       </section>

//     );

//   }


//   // =============================================
//   // FULL PRODUCTS PAGE
//   // =============================================

//   return (

//     <main className="products-page">

//       {/* PRODUCTS HERO */}

//       <section className="products-hero">

//         <div className="products-hero-content">

//           <span className="products-eyebrow">
//             TURKEYBERRY PRIVATE LIMITED
//           </span>

//           <h1>
//             Our <span>Products</span>
//           </h1>

//           <p>
//             Explore our stainless steel products,
//             solar water storage drums and solar glass tubes.
//           </p>

//         </div>

//       </section>


//       {/* INTRODUCTION */}

//       <section className="products-intro">

//         <span className="products-kicker">
//           OUR PRODUCT RANGE
//         </span>

//         <h2>Materials &amp; Components</h2>

//         <p>
//           Three product categories, each with its own
//           description and dedicated product image.
//         </p>

//       </section>


//       {/* CATEGORY NAVIGATION */}

//       <section className="product-category-navigation">

//         <a href="#stainless-steel">
//           Stainless Steel
//         </a>

//         <a href="#storage-drum">
//           Solar Water Storage Drum
//         </a>

//         <a href="#glass-tubes">
//           Solar Glass Tubes
//         </a>

//       </section>


//       {/* =====================================
//           PRODUCT 01 - STAINLESS STEEL
//       ===================================== */}

//       <section
//         className="product-detail-section"
//         id="stainless-steel"
//       >

//         <div className="product-detail-row">

//           <div className="product-detail-image">

//             <img
//               src={steel}
//               alt="Stainless steel products in different finishes"
//             />

//           </div>

//           <div className="product-detail-content">

//             <span className="products-kicker">
//               PRODUCT 01
//             </span>

//             <h2>
//               Stainless <span>Steel</span>
//             </h2>

            
//             <p>
//               Stainless steel is valued for its smart appearance,
//               strength and versatility. It can be shaped and finished
//               for different product designs and fabrication requirements.
//             </p>

//             <p>
//               Our stainless steel collection can be presented in a
//               range of surface finishes and colour appearances.
//               Each finish offers a distinct look for customers
//               choosing materials for their projects.
//             </p>

//             <ul className="product-features">

//               <li>Clean and modern metallic appearance</li>

//               <li>Different surface finishes and colour styles</li>

//               <li>Suitable for a variety of fabrication requirements</li>

//               <li>Product selection based on application needs</li>

//             </ul>

//             {/* DIFFERENT COLOURS */}

//             <div className="product-finishes">

//               <h3>Different Colours &amp; Finishes</h3>

//               <div className="product-swatches">

//                 <span className="product-swatch">
//                   <i className="finish-dot silver"></i>
//                   Silver
//                 </span>

//                 <span className="product-swatch">
//                   <i className="finish-dot gold"></i>
//                   Gold
//                 </span>

//                 <span className="product-swatch">
//                   <i className="finish-dot rose"></i>
//                   Rose Gold
//                 </span>

//                 <span className="product-swatch">
//                   <i className="finish-dot black"></i>
//                   Black
//                 </span>

//                 <span className="product-swatch">
//                   <i className="finish-dot blue"></i>
//                   Blue
//                 </span>

//               </div>

//             </div>

//             <div className="product-note">

//               Displayed colours are finish examples.
//               Confirm actual available colours, grades and
//               thicknesses with the company.

//             </div>

//           </div>

//         </div>

//       </section>


//       {/* =====================================
//           PRODUCT 02 - STORAGE DRUM
//       ===================================== */}

//       <section
//         className="product-detail-section alternate"
//         id="storage-drum"
//       >

//         <div className="product-detail-row reverse">

//           <div className="product-detail-image">

//             <img
//               src={drum}
//               alt="Solar water heater storage drum tank"
//             />

//           </div>

//           <div className="product-detail-content">

//             <span className="products-kicker">
//               PRODUCT 02
//             </span>

//             <h2>
//               Solar Water Storage <span>Drum</span>
//             </h2>

//             <p>
//               The solar water storage drum is a key component
//               used to store water in a solar water heating system.
//               It holds the water heated by the connected solar
//               collector and keeps it available for use when required.
//             </p>

//             <p>
//               The drum's construction, inner tank material,
//               insulation and outer finish are important considerations
//               when selecting a storage component. The design should
//               match the intended system and installation conditions.
//             </p>

//             <ul className="product-features">

//               <li>Storage component for solar water heating systems</li>

//               <li>Construction selected for the intended installation</li>

//               <li>Insulation and outer finish depend on the model</li>

//               <li>Specifications can be matched to project requirements</li>

//             </ul>

//             <div className="product-note">

//               Exact drum material, dimensions, insulation and
//               technical specifications can be added after
//               confirming the Turkeyberry product details.

//             </div>

//           </div>

//         </div>

//       </section>


//       {/* =====================================
//           PRODUCT 03 - SOLAR GLASS TUBES
//       ===================================== */}

//       <section
//         className="product-detail-section"
//         id="glass-tubes"
//       >

//         <div className="product-detail-row">

//           <div className="product-detail-image">

//             <img
//               src={glasstube}
//               alt="Solar glass tubes product"
//             />

//           </div>

//           <div className="product-detail-content">

//             <span className="products-kicker">
//               PRODUCT 03
//             </span>

//             <h2>
//               Solar Glass <span>Tubes</span>
//             </h2>

//             <p>
//               Solar glass tubes are used in compatible solar
//               water heating collector systems. They receive
//               sunlight and support the solar heat collection process.
//             </p>

//             <p>
//               Choosing the correct tube type and size is important
//               for compatibility with the collector. Careful handling,
//               suitable installation and regular inspection help
//               protect glass tube components.
//             </p>

//             <ul className="product-features">

//               <li>Solar collector component for compatible systems</li>

//               <li>Designed to receive solar radiation</li>

//               <li>Tube size and type selected to match the collector</li>

//               <li>Careful handling and suitable installation recommended</li>

//             </ul>

//             <div className="product-note">

//               Tube diameter, length, type and model compatibility
//               can be listed once the exact product specifications
//               are confirmed.

//             </div>

//           </div>

//         </div>

//       </section>

//     </main>

//   );

// }

// export default Product;

import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./products.css";

// ==========================================
// EXACT ASSETS FOLDER IMAGE IMPORTS
// ==========================================

// Stainless Steel
import StainlessSilver from "./assets/stainless-silver.jpeg";
import StainlessSteel from "./assets/stainless steel.jpeg";
import StainlessGold from "./assets/stainless-gold.jpeg";


// Storage Drum
import StorageOrange from "./assets/storage-orange.png";
import StorageBlue from "./assets/storage-blue.png";

// Glass Tubes
import GlassClear from "./assets/glass-clear.jpeg";
import GlassDark from "./assets/glass-dark.jpeg";

// ==========================================
// PRODUCT DATA
// HOME IMAGE AND DETAIL IMAGE DIFFERENT
// ==========================================

const products = [
  {
    id: "stainless-steel",
    number: "01",
    title: "Stainless Steel",
    subtitle: "Premium Quality. Reliable Performance.",

    description:
      "Discover our stainless steel product range with premium metallic finishes and modern designs. Our product presentations highlight different finishes for solar water heating components and fabrication applications.",

    homeImage: StainlessSilver,
    detailImage: StainlessGold,

    variants: [
      {
        image: StainlessSteel,
        name: "Stainless Steel",
        detail: "Premium stainless steel appearance",
      },
      {
        image: StainlessGold,
        name: "Gold Finish",
        detail: "Premium golden metallic appearance",
      },
    ],

    features: [
      "Premium metallic appearance",
      "Silver and gold finish options",
      "Versatile fabrication applications",
      "Modern product presentation",
    ],
  },

  {
    id: "storage-drum",
    number: "02",
    title: "Solar Water Storage Drum",
    subtitle: "Designed for Dependable Water Storage.",

    description:
      "Explore our solar water storage drum range. These product presentations feature different colour options for solar hot water storage applications. Capacity and technical specifications depend on the selected model.",

    homeImage: StorageOrange,
    detailImage: StorageBlue,

    variants: [
      {
        image: StorageOrange,
        name: "Orange Drum",
        detail: "Bright orange colour option",
      },
      {
        image: StorageBlue,
        name: "Blue Drum",
        detail: "Modern blue colour option",
      },
    ],

    features: [
      "Designed for solar water storage",
      "Orange and blue colour options",
      "Different model presentations",
      "Suitable for project applications",
    ],
  },

  {
    id: "glass-tubes",
    number: "03",
    title: "Solar Glass Tubes",
    subtitle: "Advanced Solar Collector Components.",

    description:
      "Solar glass tubes are used in compatible solar thermal collector systems. Explore our different glass appearances and choose the suitable product according to your collector specifications.",

    homeImage: GlassClear,
    detailImage: GlassDark,

    variants: [
      {
        image: GlassClear,
        name: "Clear Glass",
        detail: "Clear glass tube appearance",
      },
      {
        image: GlassDark,
        name: "Dark Glass",
        detail: "Dark reflective appearance",
      },
    ],

    features: [
      "Solar thermal collector component",
      "Different glass appearances",
      "Smooth reflective surface",
      "Model compatibility confirmation",
    ],
  },
];

// ==========================================
// HOME PAGE PRODUCT CARD
// ==========================================

function ProductCard({ product, index }) {
  return (
    <Link
      to={`/products#${product.id}`}
      className={`home-product-card home-product-${index + 1}`}
      style={{ animationDelay: `${index * 180}ms` }}
    >
      <div className="home-product-image">

        <img
          src={product.homeImage}
          alt={product.title}
          loading="lazy"
        />

        <span className="home-product-number">
          {product.number}
        </span>

        <span className="home-product-arrow">↗</span>

      </div>

      <div className="home-product-content">

        <span className="home-product-label">
          TURKEYBERRY PRODUCTS
        </span>

        <h3>{product.title}</h3>

        <p>{product.subtitle}</p>

        <span className="home-product-link">
          Explore Product <b>→</b>
        </span>

      </div>
    </Link>
  );
}

// ==========================================
// HOME PAGE PRODUCT PREVIEW
// ==========================================

function ProductPreview() {
  return (
    <section className="home-products-section">

      <div className="home-products-container">

        <div className="home-products-heading">

          <span>OUR PRODUCT RANGE</span>

          <h2>
            Explore Our <em>Products</em>
          </h2>

          <p>
            Discover our premium solar components
            and product collections.
          </p>

        </div>

        <div className="home-products-grid">

          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
            />
          ))}

        </div>

        <div className="home-products-button">

          <Link to="/products">
            View All Products <span>→</span>
          </Link>

        </div>

      </div>

    </section>
  );
}

// ==========================================
// PRODUCT VARIANT CARD
// ==========================================

function ProductVariant({ variant, product }) {
  return (
    <div className="product-variant-card">

      <div className="product-variant-image">

        <img
          src={variant.image}
          alt={`${product.title} ${variant.name}`}
          loading="lazy"
        />

      </div>

      <div className="product-variant-info">

        <h4>{variant.name}</h4>

        <p>{variant.detail}</p>

      </div>

    </div>
  );
}

// ==========================================
// PRODUCT DETAIL SECTION
// ==========================================

function ProductDetail({ product, reverse }) {
  return (
    <section
      id={product.id}
      className={`product-detail-section ${
        reverse ? "product-detail-reverse" : ""
      }`}
    >

      <div className="product-detail-container">

        {/* MAIN DETAIL IMAGE */}

        <div className="product-detail-image-box">

          <span className="product-detail-number">
            PRODUCT {product.number}
          </span>

          <div className="product-detail-image">

            <img
              src={product.detailImage}
              alt={`${product.title} detailed product`}
              loading="lazy"
            />

          </div>

          <div className="product-image-caption">

            <h3>{product.title}</h3>

            <span>Turkeyberry Private Limited</span>

          </div>

        </div>

        {/* PRODUCT CONTENT */}

        <div className="product-detail-content">

          <span className="product-detail-kicker">
            OUR COLLECTION / {product.number}
          </span>

          <h2>{product.title}</h2>

          <h3>{product.subtitle}</h3>

          <p className="product-description">
            {product.description}
          </p>

          {/* FEATURES */}

          <div className="product-features">

            {product.features.map((feature) => (
              <div
                key={feature}
                className="product-feature"
              >

                <span>✓</span>

                <p>{feature}</p>

              </div>
            ))}

          </div>

          {/* VARIANT IMAGES */}

          <div className="product-variants-section">

            <h4>Available Styles & Finishes</h4>

            <div className="product-variants-grid">

              {product.variants.map((variant) => (
                <ProductVariant
                  key={variant.name}
                  variant={variant}
                  product={product}
                />
              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

// ==========================================
// PRODUCT GALLERY
// ==========================================

function ProductGallery() {
  return (
    <section
      id="product-range"
      className="product-gallery-section"
    >

      <div className="product-gallery-heading">

        <span>THE TURKEYBERRY RANGE</span>

        <h2>
          Quality. Design. <em>Performance.</em>
        </h2>

        <p>
          Explore our products, colours and
          different finishes.
        </p>

      </div>

      <div className="product-gallery-grid">

        {products.map((product, index) => (
          <a
            href={`#${product.id}`}
            key={product.id}
            className="product-gallery-card"
            style={{
              animationDelay: `${index * 150}ms`,
            }}
          >

            <div className="product-gallery-image">

              <img
                src={product.detailImage}
                alt={product.title}
                loading="lazy"
              />

              <span className="gallery-number">
                {product.number}
              </span>

              <span className="gallery-arrow">
                ↗
              </span>

            </div>

            <div className="product-gallery-info">

              <span>PRODUCT {product.number}</span>

              <h3>{product.title}</h3>

              <p>{product.subtitle}</p>

              <b>View Details ↗</b>

            </div>

          </a>
        ))}

      </div>

    </section>
  );
}

// ==========================================
// MAIN PRODUCT PAGE
// ==========================================

export default function Product({ preview = false }) {

  const location = useLocation();

  useEffect(() => {

    if (preview || !location.hash) return;

    const id = decodeURIComponent(
      location.hash.slice(1)
    );

    const timer = window.setTimeout(() => {

      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

    }, 300);

    return () => window.clearTimeout(timer);

  }, [location.hash, preview]);

  if (preview) {
    return <ProductPreview />;
  }

  return (
    <main className="products-page">

      {/* HERO */}

      <section className="products-hero">

        <div className="products-hero-overlay" />

        <div className="products-hero-content">

          <span>TURKEYBERRY PRIVATE LIMITED</span>

          <h1>
            Our <em>Products</em>
          </h1>

          <p>
            Innovative Solar Components for a
            Brighter Tomorrow.
          </p>

          <a
            href="#product-range"
            className="products-hero-button"
          >
            Explore Our Products ↓
          </a>

        </div>

        <div className="products-hero-bottom">

          <span>QUALITY</span>
          <span>INNOVATION</span>
          <span>PERFORMANCE</span>

        </div>

      </section>

      {/* GALLERY */}

      <ProductGallery />

      {/* PRODUCT DETAILS */}

      <div className="product-details-wrapper">

        {products.map((product, index) => (
          <ProductDetail
            key={product.id}
            product={product}
            reverse={index % 2 === 1}
          />
        ))}

      </div>

      {/* CONTACT BANNER */}

      <section className="product-contact-banner">

        <div className="product-contact-content">

          <span>TURKEYBERRY PRIVATE LIMITED</span>

          <h2>
            Build a Brighter
            Solar-Powered Future.
          </h2>

          <p>
            Contact our team for product details,
            availability and installation enquiries.
          </p>

        </div>

        <Link to="/#contact">
          Contact Us →
        </Link>

      </section>

    </main>
  );
}