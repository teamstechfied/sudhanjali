
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Clock3,
  Send,
  MessageCircle,
  Sparkles,
} from "lucide-react";
// import "./Contact.css";

const contactDetails = [
  {
    icon: Mail,
    title: "Email Us",
    value: "hello@sudhanjali.com",
    description: "For orders and general enquiries",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 00000 00000",
    description: "Monday – Saturday, 10 AM – 6 PM",
  },
  {
    icon: MapPin,
    title: "Our Location",
    value: "India",
    description: "Serving devotion across India",
  },
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "Order Enquiry",
  message: "",
};

export default function Contact() {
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
    <main className="contact-page">
      {/* HERO */}
      <section className="contact-hero">
        <div className="contact-hero-text">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="contact-eyebrow">
              <span /> WE WOULD LOVE TO HEAR FROM YOU
            </span>

            <h1>
              Every good
              <br />
              conversation begins
              <br />
              with a <em>hello.</em>
            </h1>

            <p>
              Have a question, need help with an order, or simply want to
              connect? We are here to make your experience with Sudhanjali
              special.
            </p>

            <a href="#contact-form" className="contact-hero-btn">
              Let's Talk <ArrowUpRight size={19} />
            </a>
          </motion.div>

          <div className="contact-hero-note">
            <Sparkles size={17} />
            <span>Here for every little detail that matters.</span>
          </div>
        </div>

        <motion.div
          className="contact-hero-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        >
          <div className="contact-hero-image">
            <img
              src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=90"
              alt="Warm candlelight and peaceful ambience"
            />
          </div>

          <div className="contact-image-frame" />

          <div className="contact-image-card">
            <span className="contact-card-icon">✳</span>
            <p>A little kindness</p>
            <strong>goes a long way.</strong>
          </div>

          <span className="contact-hero-om">ॐ</span>
        </motion.div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="contact-details-section">
        <div className="contact-section-heading">
          <span className="contact-eyebrow">
            <span /> LET'S CONNECT <span />
          </span>
          <h2>
            We're just a <em>message away.</em>
          </h2>
          <p>Choose the easiest way to get in touch with our team.</p>
        </div>

        <div className="contact-details-grid">
          {contactDetails.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="contact-detail-card"
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <div className="contact-detail-icon">
                  <Icon size={23} strokeWidth={1.5} />
                </div>
                <h3>{item.title}</h3>
                <strong>{item.value}</strong>
                <p>{item.description}</p>
                <span className="contact-detail-line" />
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FORM SECTION */}
      <section className="contact-form-section" id="contact-form">
        <div className="contact-form-visual">
          <div className="contact-form-image">
            {/* <img
              src="https://images.unsplash.com/photo-1604608672516-6b4f2c4b6a7b?auto=format&fit=crop&w=1000&q=85"
              alt="Traditional devotional arrangement"
            /> */}
            <img
            src="https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1000&q=85"
            alt="Traditional Indian diya and festive decor"
            />
          </div>

          <div className="contact-quote">
            <span>“</span>
            <h3>
              We believe every connection should feel as warm as the traditions
              we cherish.
            </h3>
            <div />
            <p>WITH LOVE, TEAM SUDHANJALI</p>
          </div>
        </div>

        <motion.div
          className="contact-form-wrap"
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="contact-eyebrow">
            <span /> SEND US A MESSAGE
          </span>

          <h2>
            Tell us what's
            <br />
            <em>on your mind.</em>
          </h2>

          <p className="contact-form-intro">
            Fill in the details below and our team will be happy to assist you.
          </p>

          {submitted ? (
            <div className="contact-success">
              <div><Send size={25} /></div>
              <h3>Thank you for reaching out!</h3>
              <p>
                Your message has been received in this demo. Connect the form
                to your backend to receive real enquiries.
              </p>
              <button onClick={() => setSubmitted(false)}>
                Send another message <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-input-row">
                <label>
                  Your Name *
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Email Address *
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>

              <div className="contact-input-row">
                <label>
                  Phone Number
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Subject
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                  >
                    <option>Order Enquiry</option>
                    <option>Product Information</option>
                    <option>Shipping & Delivery</option>
                    <option>Returns & Refunds</option>
                    <option>Wholesale Enquiry</option>
                    <option>Other</option>
                  </select>
                </label>
              </div>

              <label>
                Your Message *
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </label>

              <button type="submit" className="contact-submit-btn">
                Send Message <Send size={17} />
              </button>

              <p className="contact-form-privacy">
                <Sparkles size={14} />
                Your details are only used to respond to your enquiry.
              </p>
            </form>
          )}
        </motion.div>
      </section>

      {/* BOTTOM BANNER */}
      <section className="contact-bottom-banner">
        <div className="contact-banner-icon">
          <MessageCircle size={27} />
        </div>
        <div>
          <span>WE'RE ALWAYS HAPPY TO HELP</span>
          <h2>Let's make something meaningful together.</h2>
        </div>
        <a href="#contact-form">
          Get in Touch <ArrowUpRight size={19} />
        </a>
      </section>
    </main>
  );
}
