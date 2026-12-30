// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import "./Contact.css";

// // Automatically load product images from assets folder
// const imageFiles = import.meta.glob(
//   "./assets/*.{png,jpg,jpeg,webp,avif}",
//   {
//     eager: true,
//     query: "?url",
//     import: "default",
//   }
// );

// // Find images using filename keywords
// const getProductImage = (...keywords) => {
//   const files = Object.entries(imageFiles);

//   for (const keyword of keywords) {
//     const match = files.find(([path]) =>
//       path.split("/").pop().toLowerCase().includes(keyword.toLowerCase())
//     );

//     if (match) return match[1];
//   }

//   return null;
// };

// const products = [
//   {
//     name: "Luminous Battery",
//     category: "BATTERY SOLUTIONS",
//     description: "Reliable power backup solutions for homes and businesses.",
//     image: getProductImage("Luminous Battery", "luminousbattery"),
//   },
//   {
//     name: "Luminous Inverter",
//     category: "INVERTER SOLUTIONS",
//     description: "Smart inverter solutions for uninterrupted power.",
//     image: getProductImage("Luminous Invertor", "luminousinvertor"),
//   },
//   {
//     name: "Exide Battery",
//     category: "BATTERY SOLUTIONS",
//     description: "Dependable battery solutions for everyday power needs.",
//     image: getProductImage("Exide Battery", "Exide Battery"),
//   },
//   {
//     name: "Exide Inverter",
//     category: "INVERTER SOLUTIONS",
//     description: "Efficient inverter solutions for your power requirements.",
//     image: getProductImage("Exide Invertor", "Exide Invertor"),
//   },
//   {
//     name: "Solar Water Heater",
//     category: "SOLAR ENERGY",
//     description: "Energy-saving solar water heating solutions.",
//     image: getProductImage(
//       "solar-water-heater",
//       "solarwaterheater",
//       "solar-heater"
//     ),
//   },
// ];

// function Contact() {
//   const [formData, setFormData] = useState({
//     name: "",
//     company: "",
//     phone: "",
//     email: "",
//     gst: "",
//     address: "",
//     city: "",
//     district: "",
//     state: "",
//     pincode: "",
//     subject: "",
//     message: "",
//   });

//   const [submitted, setSubmitted] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((previous) => ({
//       ...previous,
//       [name]: value,
//     }));

//     setSubmitted(false);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Frontend form validation is handled by HTML.
//     // Connect your backend/email service here to save enquiries.
//     console.log("Customer Enquiry:", formData);

//     setSubmitted(true);
//     setFormData({
//       name: "",
//       company: "",
//       phone: "",
//       email: "",
//       gst: "",
//       address: "",
//       city: "",
//       district: "",
//       state: "",
//       pincode: "",
//       subject: "",
//       message: "",
//     });
//   };

//   return (
//     <main className="contact-page">

//       {/* HERO SECTION */}

//       <section className="contact-hero">
//         <div className="contact-hero-overlay"></div>

//         <div className="contact-container contact-hero-inner">
//           <div className="contact-hero-content">
//             <span className="contact-eyebrow">
//               CONNECT WITH TURKEYBERRY
//             </span>

//             <h1>
//               Let's Build a
//               <span> Better Tomorrow.</span>
//             </h1>

//             <p>
//               Looking for solar water heaters, batteries or
//               inverter solutions? Get in touch with our team
//               and let us help you find the right solution.
//             </p>

//             <div className="contact-hero-actions">
//               <a href="#enquiry-form" className="contact-primary-btn">
//                 Send An Enquiry <span>→</span>
//               </a>

//               <a href="#contact-details" className="contact-outline-btn">
//                 Contact Details
//               </a>
//             </div>

//             <div className="contact-hero-company">
//               TURKEYBERRY PRIVATE LIMITED
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CONTACT INTRODUCTION */}

//       <section className="contact-intro">
//         <div className="contact-container">
//           <div className="contact-section-heading">
//             <span>WE ARE HERE FOR YOU</span>
//             <h2>Let's Talk About Your Requirements</h2>
//             <p>
//               Whether you need product information, pricing,
//               sales assistance or service support, our team
//               is ready to hear from you.
//             </p>
//           </div>

//           <div className="contact-highlight-grid">
//             <div className="contact-highlight">
//               <span className="contact-highlight-icon">☀</span>
//               <h3>Solar Solutions</h3>
//               <p>Explore our solar water heating products.</p>
//             </div>

//             <div className="contact-highlight">
//               <span className="contact-highlight-icon">▣</span>
//               <h3>Battery Solutions</h3>
//               <p>Discover dependable power backup products.</p>
//             </div>

//             <div className="contact-highlight">
//               <span className="contact-highlight-icon">ϟ</span>
//               <h3>Inverter Solutions</h3>
//               <p>Find the right inverter for your needs.</p>
//             </div>

//             <div className="contact-highlight">
//               <span className="contact-highlight-icon">✉</span>
//               <h3>Customer Support</h3>
//               <p>Connect with our team for assistance.</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* PRODUCT SHOWCASE */}

//       <section className="contact-products">
//         <div className="contact-container">

//           <div className="contact-section-heading">
//             <span>OUR PRODUCT RANGE</span>
//             <h2>Explore Our Solutions</h2>
//             <p>
//               Get in touch with us for product details,
//               availability and enquiries.
//             </p>
//           </div>

//           <div className="contact-product-grid">
//             {products.map((product) => (
//               <article className="contact-product-card" key={product.name}>

//                 <div className="contact-product-image">
//                   {product.image ? (
//                     <img
//                       src={product.image}
//                       alt={product.name}
//                       loading="lazy"
//                     />
//                   ) : (
//                     <div className="contact-image-placeholder">
//                       <span>PRODUCT IMAGE</span>
//                       <small>
//                         Add {product.name} image to assets
//                       </small>
//                     </div>
//                   )}
//                 </div>

//                 <div className="contact-product-info">
//                   <span>{product.category}</span>
//                   <h3>{product.name}</h3>
//                   <p>{product.description}</p>
//                   <a href="#enquiry-form">
//                     Enquire Now <span>→</span>
//                   </a>
//                 </div>

//               </article>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* ENQUIRY FORM AND COMPANY DETAILS */}

//       <section className="contact-enquiry-section" id="enquiry-form">
//         <div className="contact-container">

//           <div className="contact-section-heading">
//             <span>CONTACT OUR TEAM</span>
//             <h2>Send Us Your Enquiry</h2>
//             <p>
//               Please provide your contact and business details.
//               Our team can use this information to understand
//               your requirements.
//             </p>
//           </div>

//           <div className="contact-enquiry-layout">

//             {/* LEFT COMPANY DETAILS */}

//             <aside className="contact-company-panel" id="contact-details">

//               <span className="contact-panel-tag">
//                 TURKEYBERRY PRIVATE LIMITED
//               </span>

//               <h3>
//                 We'd Love To
//                 <span> Hear From You.</span>
//               </h3>

//               <p className="contact-panel-description">
//                 Connect with us for product enquiries,
//                 business opportunities and customer assistance.
//               </p>

//               <div className="contact-detail-item">
//                 <div className="contact-detail-icon">⌖</div>
//                 <div>
//                   <span>OUR ADDRESS</span>
//                   <p>
//                     [Add your complete company address here]
//                   </p>
//                 </div>
//               </div>

//               <div className="contact-detail-item">
//                 <div className="contact-detail-icon">☎</div>
//                 <div>
//                   <span>PHONE NUMBER</span>
//                   <p>[Add your contact number]</p>
//                 </div>
//               </div>

//               <div className="contact-detail-item">
//                 <div className="contact-detail-icon">✉</div>
//                 <div>
//                   <span>EMAIL ADDRESS</span>
//                   <p>[Add your company email address]</p>
//                 </div>
//               </div>

//               <div className="contact-detail-item">
//                 <div className="contact-detail-icon">▤</div>
//                 <div>
//                   <span>GST NUMBER</span>
//                   <p>[Add your GST number]</p>
//                 </div>
//               </div>

//               <div className="contact-panel-bottom">
//                 <span>ENERGY. INNOVATION. TRUST.</span>
//                 <h4>TURKEYBERRY</h4>
//               </div>

//             </aside>

//             {/* RIGHT FORM */}

//             <div className="contact-form-panel">

//               <div className="contact-form-heading">
//                 <span>ENQUIRY REGISTRATION</span>
//                 <h3>Customer Information</h3>
//                 <p>
//                   Enter your details in the form below.
//                 </p>
//               </div>

//               {submitted && (
//                 <div className="contact-success">
//                   Thank you! Your enquiry details have been
//                   captured in this form.
//                 </div>
//               )}

//               <form className="contact-form" onSubmit={handleSubmit}>

//                 <div className="contact-form-subheading">
//                   <span>01</span>
//                   Personal & Contact Details
//                 </div>

//                 <div className="contact-fields-grid">

//                   <div className="contact-field">
//                     <label>Full Name <b>*</b></label>
//                     <input
//                       type="text"
//                       name="name"
//                       placeholder="Enter your full name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       required
//                     />
//                   </div>

                 

//                   <div className="contact-field">
//                     <label>Phone Number <b>*</b></label>
//                     <input
//                       type="tel"
//                       name="phone"
//                       placeholder="Enter mobile number"
//                       value={formData.phone}
//                       onChange={handleChange}
//                       pattern="[0-9+() -]{7,20}"
//                       required
//                     />
//                   </div>

//                   <div className="contact-field">
//                     <label>Email Address <b>*</b></label>
//                     <input
//                       type="email"
//                       name="email"
//                       placeholder="Enter email address"
//                       value={formData.email}
//                       onChange={handleChange}
//                       required
//                     />
//                   </div>

//                 </div>

                
//                 <div className="contact-form-divider"></div>

//                 <div className="contact-form-subheading">
//                   <span>03</span>
//                   Your Enquiry
//                 </div>

//                 <div className="contact-fields-grid">

//                   <div className="contact-field contact-full-width">
//                     <label>Enquiry Type <b>*</b></label>
//                     <select
//                       name="subject"
//                       value={formData.subject}
//                       onChange={handleChange}
//                       required
//                     >
//                       <option value="">Select your enquiry</option>
//                       <option value="Luminous Battery">Luminous Battery</option>
//                       <option value="Luminous Inverter">Luminous Inverter</option>
//                       <option value="Exide Battery">Exide Battery</option>
//                       <option value="Exide Inverter">Exide Inverter</option>
//                       <option value="Solar Water Heater">Solar Water Heater</option>
//                       <option value="Product Enquiry">General Product Enquiry</option>
//                       <option value="Service Support">Service Support</option>
//                       <option value="Dealership Enquiry">Dealership Enquiry</option>
//                       <option value="Other">Other</option>
//                     </select>
//                   </div>

//                   <div className="contact-field contact-full-width">
//                     <label>Your Message <b>*</b></label>
//                     <textarea
//                       name="message"
//                       rows="5"
//                       placeholder="Describe your product requirements or enquiry..."
//                       value={formData.message}
//                       onChange={handleChange}
//                       required
//                     />
//                   </div>

//                 </div>

//                 <button type="submit" className="contact-submit-btn">
//                   Submit Your Enquiry
//                   <span>→</span>
//                 </button>

//                 <p className="contact-privacy-note">
//                   * Required fields. Please verify your contact
//                   details before submitting.
//                 </p>

//               </form>

//             </div>

//           </div>
//         </div>
//       </section>

//       {/* FOOTER */}

//       <footer className="contact-footer">

//         <div className="contact-container">

//           <div className="contact-footer-grid">

//             <div className="contact-footer-brand">
//               <h2>TURKEYBERRY<span>.</span></h2>
//               <p>
//                 TURKEYBERRY PRIVATE LIMITED
//               </p>
//               <p>
//                 Your trusted destination for solar water
//                 heaters, batteries and inverter solutions.
//               </p>

//               <div className="contact-social-links">
//                 <a href="#" target="_blank" rel="noreferrer"
//                   aria-label="Instagram">IG</a>
//                 <a href="#" target="_blank" rel="noreferrer"
//                   aria-label="YouTube">YT</a>
//                 <a href="#" target="_blank" rel="noreferrer"
//                   aria-label="Facebook">FB</a>
//               </div>
//             </div>

//             <div className="contact-footer-column">
//               <h3>Quick Links</h3>
//               <Link to="/">Home</Link>
//               <Link to="/about">About Us</Link>
//               <Link to="/product">Products</Link>
//               <Link to="/services">Services</Link>
//               <Link to="/contact">Contact Us</Link>
//             </div>

//             <div className="contact-footer-column">
//               <h3>Our Products</h3>
//               <a href="#enquiry-form">Luminous Battery</a>
//               <a href="#enquiry-form">Luminous Inverter</a>
//               <a href="#enquiry-form">Exide Battery</a>
//               <a href="#enquiry-form">Exide Inverter</a>
//               <a href="#enquiry-form">Solar Water Heater</a>
//             </div>

//             <div className="contact-footer-column contact-footer-address">
//               <h3>Contact Information</h3>
//               <p>[Add complete company address]</p>
//               <p>[Add phone number]</p>
//               <p>[Add company email]</p>
//               <p>GST: [Add GST Number]</p>
//             </div>

//           </div>

//           <div className="contact-footer-bottom">
//             <p>
//               © {new Date().getFullYear()} TURKEYBERRY PRIVATE LIMITED.
//               All Rights Reserved.
//             </p>
//             <a href="#top" onClick={(e) => {
//               e.preventDefault();
//               window.scrollTo({ top: 0, behavior: "smooth" });
//             }}>
//               Back To Top ↑
//             </a>
//           </div>

//         </div>
//       </footer>

//     </main>
//   );
// }

// export default Contact;


import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Contact.css";

// Automatically load product images from assets folder
const imageFiles = import.meta.glob(
  "./assets/*.{png,jpg,jpeg,webp,avif}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

// Find images using filename keywords
const getProductImage = (...keywords) => {
  const files = Object.entries(imageFiles);

  for (const keyword of keywords) {
    const match = files.find(([path]) =>
      path.split("/").pop().toLowerCase().includes(keyword.toLowerCase())
    );

    if (match) return match[1];
  }

  return null;
};

const products = [
  {
    name: "Luminous Battery",
    category: "BATTERY SOLUTIONS",
    description: "Reliable power backup solutions for homes and businesses.",
    image: getProductImage("Luminous Battery", "luminousbattery"),
  },
  {
    name: "Luminous Inverter",
    category: "INVERTER SOLUTIONS",
    description: "Smart inverter solutions for uninterrupted power.",
    image: getProductImage("Luminous Invertor", "luminousinvertor"),
  },
  {
    name: "Exide Battery",
    category: "BATTERY SOLUTIONS",
    description: "Dependable battery solutions for everyday power needs.",
    image: getProductImage("Exide Battery", "exidebattery"),
  },
  {
    name: "Exide Inverter",
    category: "INVERTER SOLUTIONS",
    description: "Efficient inverter solutions for your power requirements.",
    image: getProductImage("Exide Invertor", "exideinvertor"),
  },
  {
    name: "Solar Water Heater",
    category: "SOLAR ENERGY",
    description: "Energy-saving solar water heating solutions.",
    image: getProductImage(
      "solar-water-heater",
      "solarwaterheater",
      "solar-heater"
    ),
  },
];

function Contact() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    gst: "",
    address: "",
    city: "",
    district: "",
    state: "",
    pincode: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Customer Enquiry:", formData);

    setSubmitted(true);

    setFormData({
      name: "",
      company: "",
      phone: "",
      email: "",
      gst: "",
      address: "",
      city: "",
      district: "",
      state: "",
      pincode: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="contact-page" id="top">

      {/* HERO SECTION */}

      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>

        <div className="contact-container contact-hero-inner">
          <div className="contact-hero-content">

            <span className="contact-eyebrow">
              CONNECT WITH TURKEYBERRY
            </span>

            <h1>
              Let's Build a
              <span> Better Tomorrow.</span>
            </h1>

            <p>
              Looking for solar water heaters, batteries or
              inverter solutions? Get in touch with our team
              and let us help you find the right solution.
            </p>

            <div className="contact-hero-actions">

              <a href="#enquiry-form" className="contact-primary-btn">
                Send An Enquiry <span>→</span>
              </a>

              <a href="#contact-details" className="contact-outline-btn">
                Contact Details
              </a>

            </div>

            <div className="contact-hero-company">
              TURKEYBERRY PRIVATE LIMITED
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT INTRODUCTION */}

      <section className="contact-intro">
        <div className="contact-container">

          <div className="contact-section-heading">
            <span>WE ARE HERE FOR YOU</span>
            <h2>Let's Talk About Your Requirements</h2>
            <p>
              Whether you need product information, pricing,
              sales assistance or service support, our team
              is ready to hear from you.
            </p>
          </div>

          <div className="contact-highlight-grid">

            <div className="contact-highlight">
              <span className="contact-highlight-icon">☀</span>
              <h3>Solar Solutions</h3>
              <p>Explore our solar water heating products.</p>
            </div>

            <div className="contact-highlight">
              <span className="contact-highlight-icon">▣</span>
              <h3>Battery Solutions</h3>
              <p>Discover dependable power backup products.</p>
            </div>

            <div className="contact-highlight">
              <span className="contact-highlight-icon">ϟ</span>
              <h3>Inverter Solutions</h3>
              <p>Find the right inverter for your needs.</p>
            </div>

            <div className="contact-highlight">
              <span className="contact-highlight-icon">✉</span>
              <h3>Customer Support</h3>
              <p>Connect with our team for assistance.</p>
            </div>

          </div>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}

      <section className="contact-products">
        <div className="contact-container">

          <div className="contact-section-heading">
            <span>OUR PRODUCT RANGE</span>
            <h2>Explore Our Solutions</h2>
            <p>
              Get in touch with us for product details,
              availability and enquiries.
            </p>
          </div>

          <div className="contact-product-grid">

            {products.map((product) => (
              <article className="contact-product-card" key={product.name}>

                <div className="contact-product-image">

                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                  ) : (
                    <div className="contact-image-placeholder">
                      <span>PRODUCT IMAGE</span>
                      <small>
                        Add {product.name} image to assets
                      </small>
                    </div>
                  )}

                </div>

                <div className="contact-product-info">

                  <span>{product.category}</span>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  <a href="#enquiry-form">
                    Enquire Now <span>→</span>
                  </a>

                </div>

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* ENQUIRY FORM */}

      <section className="contact-enquiry-section" id="enquiry-form">
        <div className="contact-container">

          <div className="contact-section-heading">
            <span>CONTACT OUR TEAM</span>
            <h2>Send Us Your Enquiry</h2>
            <p>
              Please provide your contact and business details.
              Our team can use this information to understand
              your requirements.
            </p>
          </div>

          <div className="contact-enquiry-layout">

            {/* COMPANY DETAILS */}

            <aside className="contact-company-panel" id="contact-details">

              <span className="contact-panel-tag">
                TURKEYBERRY PRIVATE LIMITED
              </span>

              <h3>
                We'd Love To
                <span> Hear From You.</span>
              </h3>

              <p className="contact-panel-description">
                Connect with us for product enquiries,
                business opportunities and customer assistance.
              </p>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">⌖</div>
                <div>
                  <span>OUR ADDRESS</span>
                  <p>2/282-E,Sakthi Nagar,Kalangal,Sulur,Coimbatore-641 402.</p>
                  </div>
              
                <div className="contact-detail-icon">☎</div>
                <div>
                  <span>PHONE NUMBER</span>
                  <p>8883666644</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">✉</div>
                <div>
                  <span>EMAIL ADDRESS</span>
                  <p>theturkerberry@gmail.com</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">▤</div>
                <div>
                  <span>GST NUMBER</span>
                  <p>33AANCT3877E1Z2</p>
                </div>
              </div>

              <div className="contact-panel-bottom">
                <span>ENERGY. INNOVATION. TRUST.</span>
                <h4>TURKEYBERRY</h4>
              </div>

            </aside>

            {/* CUSTOMER FORM */}

            <div className="contact-form-panel">

              <div className="contact-form-heading">
                <span>ENQUIRY REGISTRATION</span>
                <h3>Customer Information</h3>
                <p>Enter your details in the form below.</p>
              </div>

              {submitted && (
                <div className="contact-success">
                  Thank you! Your enquiry details have been
                  captured in this form.
                </div>
              )}

              <form className="contact-form" onSubmit={handleSubmit}>

                <div className="contact-form-subheading">
                  <span>01</span>
                  Personal & Contact Details
                </div>

                <div className="contact-fields-grid">

                  <div className="contact-field">
                    <label>Full Name <b>*</b></label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label>Phone Number <b>*</b></label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Enter mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                      pattern="[0-9+() -]{7,20}"
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label>Email Address <b>*</b></label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter email address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>

                <div className="contact-form-divider"></div>

                <div className="contact-form-subheading">
                  <span>02</span>
                  Your Enquiry
                </div>

                <div className="contact-fields-grid">

                  <div className="contact-field contact-full-width">
                    <label>Enquiry Type <b>*</b></label>

                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select your enquiry</option>
                      <option value="Luminous Battery">Luminous Battery</option>
                      <option value="Luminous Inverter">Luminous Inverter</option>
                      <option value="Exide Battery">Exide Battery</option>
                      <option value="Exide Inverter">Exide Inverter</option>
                      <option value="Solar Water Heater">Solar Water Heater</option>
                      <option value="Product Enquiry">General Product Enquiry</option>
                      <option value="Service Support">Service Support</option>
                      <option value="Dealership Enquiry">Dealership Enquiry</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="contact-field contact-full-width">
                  
                  </div>

                </div>

                <button type="submit" className="contact-submit-btn">
                  Submit Your Enquiry
                  <span>→</span>
                </button>

                <p className="contact-privacy-note">
                  * Required fields. Please verify your contact
                  details before submitting.
                </p>

              </form>

            </div>
          </div>
        </div>
      </section>

      {/* FOOTER - WITHOUT SOCIAL MEDIA ICONS */}

      <footer className="contact-footer">

        <div className="contact-container">

          <div className="contact-footer-grid">

            <div className="contact-footer-brand">
              <h2>TURKEYBERRY<span>.</span></h2>

              <p>TURKEYBERRY PRIVATE LIMITED</p>

              <p>
                Your trusted destination for solar water
                heaters, batteries and inverter solutions.
              </p>
            </div>

            {/* QUICK NAVIGATION */}

            <div className="contact-footer-column">
              <h3>Quick Links</h3>

              <Link to="/">Home</Link>
              <Link to="/aboutus">About</Link>
             <Link to="/products">Product</Link>
              <Link to="/services">Services</Link>
              <Link to="/contact">Contact Us</Link>
            </div>

            {/* PRODUCT LINKS */}

            <div className="contact-footer-column">
              <h3>Our Products</h3>

              <Link to="/product">Luminous Battery</Link>
              <Link to="/product">Luminous Inverter</Link>
              <Link to="/product">Exide Battery</Link>
              <Link to="/product">Exide Inverter</Link>
              <Link to="/product">Solar Water Heater</Link>
            </div>

            {/* CONTACT INFORMATION */}

            <div className="contact-footer-column contact-footer-address">
              <h3>Contact Information</h3>

              <p>2/282-E,Sakthi Nagar, Kalangal,Sulur,Coimbatore-641 402</p>
              <p>8883666644</p>
              <p>the turkeyberry@gmail.com</p>
              <p>33AANCT3877E1Z2 </p>
            </div>

          </div>

          <div className="contact-footer-bottom">

            <p>
              © {new Date().getFullYear()} TURKEYBERRY PRIVATE LIMITED.
              All Rights Reserved.
            </p>

            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
            >
              Back To Top ↑
            </a>

          </div>

        </div>
      </footer>

    </main>
  );
}

export default Contact;
