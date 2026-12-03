
import { motion } from "framer-motion";
import {
  Truck,
  PackageCheck,
  MapPin,
  Clock3,
  RefreshCw,
  ShieldCheck,
  Headphones,
  ArrowRight,
  Package,
  CircleHelp,
} from "lucide-react";
import { Link } from "react-router-dom";


const deliverySteps = [
  {
    number: "01",
    title: "Order Confirmed",
    description: "Your order is received and confirmation is shared with you.",
    icon: PackageCheck,
  },
  {
    number: "02",
    title: "Packed with Care",
    description: "Our team carefully prepares and packs your devotional products.",
    icon: Package,
  },
  {
    number: "03",
    title: "Shipped",
    description: "Your package is handed over to our trusted delivery partner.",
    icon: Truck,
  },
  {
    number: "04",
    title: "Delivered",
    description: "Your order reaches your doorstep, ready to bring home blessings.",
    icon: ShieldCheck,
  },
];

const faqs = [
  {
    question: "How long does delivery take?",
    answer:
      "Delivery timelines depend on your location and product availability. Estimated delivery dates will be shared during checkout or in your order confirmation.",
  },
  {
    question: "How can I track my order?",
    answer:
      "Once your order is shipped, you will receive tracking details through the contact information provided with your order.",
  },
  {
    question: "What if my package is delayed?",
    answer:
      "Unexpected delays can happen due to weather, courier operations or other circumstances. Please contact our support team for assistance.",
  },
  {
    question: "What should I do if my order arrives damaged?",
    answer:
      "Please contact our support team as soon as possible with your order details and clear photographs of the damaged package or product.",
  },
  {
    question: "Do you deliver across India?",
    answer:
      "Delivery availability depends on the serviceability of your pin code. Enter your pin code during checkout to check delivery availability.",
  },
];

const ShippingPolicy = () => {
  return (
    <main className="shipping-page">
      {/* Hero */}
      <section className="shipping-hero">
        <div className="shipping-hero-pattern" />

        <div className="shipping-container shipping-hero-inner">
          <motion.div
            className="shipping-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="shipping-eyebrow">
              <span /> OUR DELIVERY PROMISE
            </span>

            <h1>
              From Our Hands
              <br />
              <em>To Your Home.</em>
            </h1>

            <p>
              Every order carries a little devotion. We take care to pack
              your essentials thoughtfully and deliver them safely to your
              doorstep.
            </p>

            <div className="shipping-hero-points">
              <span><PackageCheck size={17} /> Careful Packaging</span>
              <span><Truck size={17} /> Reliable Delivery</span>
            </div>
          </motion.div>

          <motion.div
            className="shipping-hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="shipping-image-frame">
              <img
                src="https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1000&q=85"
                alt="Beautifully packed gift and delivery box"
              />
            </div>
            <div className="shipping-floating-note">
              <PackageCheck size={22} />
              <div>
                <strong>Packed with Care</strong>
                <span>Every order, every time</span>
              </div>
            </div>
            <div className="shipping-hero-stamp">MADE WITH<br />DEVOTION</div>
          </motion.div>
        </div>

        <div className="shipping-hero-bottom">
          <span>THOUGHTFUL PACKAGING</span>
          <span className="shipping-bottom-line" />
          <span>DELIVERED WITH LOVE</span>
        </div>
      </section>

      {/* Intro */}
      <section className="shipping-intro shipping-container">
        <div className="shipping-intro-label">
          <span>01</span>
          <span className="shipping-small-line" />
          DELIVERY INFORMATION
        </div>

        <div className="shipping-intro-content">
          <h2>
            A little care goes a
            <br />
            <em>long way.</em>
          </h2>
          <p>
            At Sudhanjali, we want your shopping experience to be as peaceful
            as your moments of devotion. From preparing your order to its
            arrival, we aim to make every step simple and transparent.
          </p>
        </div>
      </section>

      {/* Delivery highlights */}
      <section className="shipping-highlights">
        <div className="shipping-container shipping-highlight-grid">
          <div className="shipping-highlight">
            <div className="shipping-highlight-icon"><Clock3 /></div>
            <div>
              <h3>Estimated Delivery</h3>
              <p>Delivery timelines are shown at checkout based on your location.</p>
            </div>
          </div>

          <div className="shipping-highlight">
            <div className="shipping-highlight-icon"><MapPin /></div>
            <div>
              <h3>Pan-India Service</h3>
              <p>Check whether your pin code is serviceable before placing an order.</p>
            </div>
          </div>

          <div className="shipping-highlight">
            <div className="shipping-highlight-icon"><PackageCheck /></div>
            <div>
              <h3>Secure Packaging</h3>
              <p>Products are packed thoughtfully to help protect them in transit.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="shipping-process shipping-container">
        <div className="shipping-section-heading">
          <div className="shipping-intro-label">
            <span>02</span>
            <span className="shipping-small-line" />
            HOW IT WORKS
          </div>
          <h2>
            Your order's journey,
            <br />
            <em>made simple.</em>
          </h2>
          <p>Four thoughtful steps between your order and your doorstep.</p>
        </div>

        <div className="shipping-steps">
          {deliverySteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                className="shipping-step"
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
              >
                <div className="shipping-step-top">
                  <span>{step.number}</span>
                  <div className="shipping-step-icon"><Icon size={25} /></div>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Policy details */}
      <section className="shipping-details">
        <div className="shipping-container">
          <div className="shipping-section-heading shipping-details-heading">
            <div className="shipping-intro-label">
              <span>03</span>
              <span className="shipping-small-line" />
              GOOD TO KNOW
            </div>
            <h2>
              Shipping <em>guidelines.</em>
            </h2>
          </div>

          <div className="shipping-detail-grid">
            <article className="shipping-detail-card">
              <span className="shipping-detail-number">01</span>
              <Clock3 />
              <h3>Delivery Timelines</h3>
              <p>
                Estimated delivery depends on your delivery address, product
                availability and courier service. Please refer to the estimated
                date shown during checkout.
              </p>
            </article>

            <article className="shipping-detail-card">
              <span className="shipping-detail-number">02</span>
              <Truck />
              <h3>Shipping Charges</h3>
              <p>
                Applicable shipping charges, if any, will be displayed
                transparently at checkout before you complete your purchase.
              </p>
            </article>

            <article className="shipping-detail-card">
              <span className="shipping-detail-number">03</span>
              <MapPin />
              <h3>Address Accuracy</h3>
              <p>
                Please provide a complete address, correct pin code and active
                phone number to help ensure smooth delivery.
              </p>
            </article>

            <article className="shipping-detail-card">
              <span className="shipping-detail-number">04</span>
              <RefreshCw />
              <h3>Delivery Issues</h3>
              <p>
                If an order is delayed, returned or marked delivered but not
                received, please contact our support team for help.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="shipping-faq shipping-container">
        <div className="shipping-faq-left">
          <div className="shipping-intro-label">
            <span>04</span>
            <span className="shipping-small-line" />
            NEED HELP?
          </div>
          <h2>
            Frequently
            <br />
            asked <em>questions.</em>
          </h2>
          <p>
            Have a question about your delivery? We are happy to help make
            things easier.
          </p>
          <Link to="/contact" className="shipping-contact-link">
            Contact Our Team <ArrowRight size={17} />
          </Link>
        </div>

        <div className="shipping-faq-list">
          {faqs.map((faq, index) => (
            <details className="shipping-faq-item" key={index}>
              <summary>
                <span>{faq.question}</span>
                <span className="shipping-faq-plus">+</span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="shipping-cta">
        <div className="shipping-container shipping-cta-inner">
          <div className="shipping-cta-icon"><Headphones size={27} /></div>
          <div>
            <span>WE ARE HERE FOR YOU</span>
            <h2>Need a helping hand?</h2>
            <p>Our team is ready to assist you with your order and delivery queries.</p>
          </div>
          <Link to="/contact" className="shipping-cta-button">
            Get in Touch <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default ShippingPolicy;
