
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Package,
  BadgePercent,
  Truck,
  Headphones,
  Store,
  ShoppingBag,
  CheckCircle2,
  Sparkles,
  Send,
  Boxes,
  Handshake,
} from "lucide-react";
// import "./Wholesale.css";

const benefits = [
  {
    icon: BadgePercent,
    title: "Exclusive Wholesale Pricing",
    description:
      "Access special business pricing and attractive margins on bulk purchases.",
  },
  {
    icon: Package,
    title: "Bulk Product Selection",
    description:
      "Explore a wide range of pooja essentials for your retail business.",
  },
  {
    icon: Truck,
    title: "Reliable Order Fulfilment",
    description:
      "Get organised order processing and shipping support for your business.",
  },
  {
    icon: Headphones,
    title: "Dedicated Assistance",
    description:
      "Get support from our team for product enquiries and wholesale orders.",
  },
];

const steps = [
  {
    number: "01",
    title: "Apply for Partnership",
    description: "Share your business details through our wholesale form.",
  },
  {
    number: "02",
    title: "Get Verified",
    description: "Our team reviews your application and business information.",
  },
  {
    number: "03",
    title: "Access Wholesale",
    description: "After approval, access your applicable wholesale pricing.",
  },
  {
    number: "04",
    title: "Start Ordering",
    description: "Choose products, place bulk orders and grow your business.",
  },
];

const categories = [
  {
    name: "Pooja Essentials",
    description: "Everyday worship and ritual essentials",
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Diyas & Lighting",
    description: "Traditional lamps and festive lighting",
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Incense & Fragrance",
    description: "Aromatic products for sacred spaces",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=85",
  },
];

const initialForm = {
  businessName: "",
  ownerName: "",
  email: "",
  phone: "",
  businessType: "",
  city: "",
  gst: "",
  monthlyRequirement: "",
  message: "",
};

export default function Wholesale() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <main className="wholesale-page">
      {/* HERO */}
      <section className="wholesale-hero">
        <div className="wholesale-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="wholesale-eyebrow">
              <span /> SUDHANJALI WHOLESALE
            </span>

            <h1>
              Tradition is better
              <br />
              when we <em>grow together.</em>
            </h1>

            <p>
              Bring the essence of devotion to more homes. Partner with
              Sudhanjali and explore quality pooja essentials with wholesale
              opportunities designed for your business.
            </p>

            <div className="wholesale-hero-actions">
              <a href="#wholesale-form" className="wholesale-primary-btn">
                Become a Partner <ArrowUpRight size={18} />
              </a>
              <a href="#wholesale-benefits" className="wholesale-secondary-btn">
                Explore Benefits <ArrowRight size={17} />
              </a>
            </div>

            <div className="wholesale-hero-trust">
              <span><CheckCircle2 size={16} /> Business-focused pricing</span>
              <span><CheckCircle2 size={16} /> Dedicated support</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="wholesale-hero-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          <div className="wholesale-hero-image">
            <img
              src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=90"
              alt="Traditional warm devotional atmosphere"
            />
          </div>

          <div className="wholesale-hero-frame" />

          <div className="wholesale-floating-card">
            <div><Handshake size={23} /></div>
            <span>BUILDING</span>
            <strong>Stronger Partnerships</strong>
          </div>

          <span className="wholesale-hero-symbol">ॐ</span>
        </motion.div>
      </section>

      {/* BENEFITS */}
      <section className="wholesale-benefits" id="wholesale-benefits">
        <div className="wholesale-heading">
          <span className="wholesale-eyebrow">
            <span /> WHY PARTNER WITH US <span />
          </span>
          <h2>
            More than products, <em>a partnership.</em>
          </h2>
          <p>
            We want to make wholesale purchasing simple, transparent and
            convenient for your business.
          </p>
        </div>

        <div className="wholesale-benefit-grid">
          {benefits.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                className="wholesale-benefit-card"
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="wholesale-benefit-icon">
                  <Icon size={26} strokeWidth={1.5} />
                </div>
                <span className="wholesale-card-number">
                  0{index + 1}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="wholesale-categories">
        <div className="wholesale-heading">
          <span className="wholesale-eyebrow">
            <span /> OUR PRODUCT RANGE <span />
          </span>
          <h2>
            A collection for <em>every tradition.</em>
          </h2>
          <p>
            Discover devotional product categories suitable for your store
            and customer needs.
          </p>
        </div>

        <div className="wholesale-category-grid">
          {categories.map((item, index) => (
            <motion.article
              className="wholesale-category-card"
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
            >
              <div className="wholesale-category-image">
                <img src={item.image} alt={item.name} loading="lazy" />
                <span>0{index + 1}</span>
              </div>
              <div className="wholesale-category-info">
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
                <ArrowUpRight size={22} />
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="wholesale-process">
        <div className="wholesale-heading">
          <span className="wholesale-eyebrow">
            <span /> SIMPLE & TRANSPARENT <span />
          </span>
          <h2>
            Your journey to <em>partnership.</em>
          </h2>
          <p>
            Getting started is simple. Follow these four steps to apply for a
            wholesale account.
          </p>
        </div>

        <div className="wholesale-process-grid">
          {steps.map((step, index) => (
            <motion.div
              className="wholesale-process-card"
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
            >
              <span className="wholesale-process-number">{step.number}</span>
              <div className="wholesale-process-line" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHOLESALE INFORMATION */}
      <section className="wholesale-info">
        <div className="wholesale-info-icon">
          <Boxes size={35} />
        </div>
        <div className="wholesale-info-content">
          <span>BUILT FOR BUSINESS BUYERS</span>
          <h2>Wholesale that works around your business.</h2>
          <p>
            Eligible wholesale partners can receive approved business pricing,
            applicable minimum order quantities and payment terms based on
            their account and order requirements.
          </p>
        </div>
        <a href="#wholesale-form">
          Apply Now <ArrowUpRight size={18} />
        </a>
      </section>

      {/* APPLICATION FORM */}
      <section className="wholesale-form-section" id="wholesale-form">
        <div className="wholesale-form-intro">
          <span className="wholesale-eyebrow">
            <span /> LET'S BUILD SOMETHING TOGETHER
          </span>
          <h2>
            Let's grow your
            <br />
            business <em>with devotion.</em>
          </h2>
          <p>
            Tell us a little about your business. Our wholesale team can
            review your details and get in touch regarding partnership
            opportunities.
          </p>

          <div className="wholesale-form-points">
            <span><CheckCircle2 size={17} /> Simple application process</span>
            <span><CheckCircle2 size={17} /> Application review by our team</span>
            <span><CheckCircle2 size={17} /> Wholesale access after approval</span>
          </div>

          <div className="wholesale-form-decoration">
            <Store size={80} strokeWidth={0.8} />
            <Sparkles size={25} />
          </div>
        </div>

        <div className="wholesale-form-card">
          <div className="wholesale-form-card-heading">
            <span>WHOLESALE REGISTRATION</span>
            <h3>Tell us about your business</h3>
            <p>Fields marked * are required.</p>
          </div>

          {submitted ? (
            <div className="wholesale-success">
              <div><CheckCircle2 size={32} /></div>
              <h3>Thank you for your interest!</h3>
              <p>
                Your application has been submitted in this demo. Connect the
                form to your backend to save applications and notify your team.
              </p>
              <button onClick={() => setSubmitted(false)}>
                Submit another application <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <form className="wholesale-form" onSubmit={handleSubmit}>
              <div className="wholesale-form-row">
                <label>
                  Business Name *
                  <input
                    name="businessName"
                    value={form.businessName}
                    onChange={handleChange}
                    placeholder="Your business name"
                    required
                  />
                </label>
                <label>
                  Owner / Contact Person *
                  <input
                    name="ownerName"
                    value={form.ownerName}
                    onChange={handleChange}
                    placeholder="Full name"
                    required
                  />
                </label>
              </div>

              <div className="wholesale-form-row">
                <label>
                  Email Address *
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="business@example.com"
                    required
                  />
                </label>
                <label>
                  Phone Number *
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    pattern="[0-9]{10}"
                    title="Enter a 10-digit phone number"
                    required
                  />
                </label>
              </div>

              <div className="wholesale-form-row">
                <label>
                  Business Type *
                  <select
                    name="businessType"
                    value={form.businessType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select business type</option>
                    <option value="Retail Store">Retail Store</option>
                    <option value="Distributor">Distributor</option>
                    <option value="Reseller">Reseller</option>
                    <option value="Online Seller">Online Seller</option>
                    <option value="Other">Other</option>
                  </select>
                </label>
                <label>
                  City *
                  <input
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Your city"
                    required
                  />
                </label>
              </div>

              <div className="wholesale-form-row">
                <label>
                  GST Number (if available)
                  <input
                    name="gst"
                    value={form.gst}
                    onChange={handleChange}
                    placeholder="Enter GSTIN"
                    maxLength={15}
                  />
                </label>
                <label>
                  Estimated Monthly Requirement
                  <select
                    name="monthlyRequirement"
                    value={form.monthlyRequirement}
                    onChange={handleChange}
                  >
                    <option value="">Select requirement</option>
                    <option value="Below ₹25,000">Below ₹25,000</option>
                    <option value="₹25,000 – ₹50,000">₹25,000 – ₹50,000</option>
                    <option value="₹50,000 – ₹1,00,000">₹50,000 – ₹1,00,000</option>
                    <option value="Above ₹1,00,000">Above ₹1,00,000</option>
                  </select>
                </label>
              </div>

              <label>
                Tell us about your requirements
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Products you are interested in, expected quantities, etc."
                />
              </label>

              <button type="submit" className="wholesale-submit-btn">
                Submit Application <Send size={17} />
              </button>

              <p className="wholesale-form-footnote">
                Submitting this form does not automatically approve a
                wholesale account. Applications are subject to review.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="wholesale-final-cta">
        <ShoppingBag size={30} />
        <div>
          <span>YOUR BUSINESS, OUR PARTNERSHIP</span>
          <h2>Let's bring more devotion into every home.</h2>
        </div>
        <a href="#wholesale-form">
          Get Started <ArrowUpRight size={18} />
        </a>
      </section>
    </main>
  );
}
