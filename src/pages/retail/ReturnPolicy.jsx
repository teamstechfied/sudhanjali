
import { motion } from "framer-motion";
import {
  RefreshCcw,
  PackageCheck,
  Camera,
  ClipboardCheck,
  Headphones,
  ArrowRight,
  ShieldCheck,
  Clock3,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
// import "./ReturnPolicy.css";

const returnSteps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Raise a Request",
    description:
      "Contact our support team with your order number and the reason for your return or refund request.",
  },
  {
    number: "02",
    icon: Camera,
    title: "Share the Details",
    description:
      "If your item is damaged or incorrect, share clear photographs to help us understand the issue.",
  },
  {
    number: "03",
    icon: PackageCheck,
    title: "Review & Approval",
    description:
      "Our team will review your request and share the next steps based on the applicable policy.",
  },
  {
    number: "04",
    icon: RefreshCcw,
    title: "Resolution",
    description:
      "Once approved, the applicable refund or replacement process will be initiated.",
  },
];

const faqs = [
  {
    question: "Can I return a product after receiving it?",
    answer:
      "Return eligibility depends on the product category, its condition and the reason for the request. Please contact our support team to check whether your order qualifies.",
  },
  {
    question: "What if I receive a damaged or wrong product?",
    answer:
      "Please contact us as soon as possible with your order number and clear photographs of the product and packaging. Our team will review the issue and guide you.",
  },
  {
    question: "How do I request a refund?",
    answer:
      "Contact our support team with your order details and reason for the refund request. Once reviewed and approved, we will share the applicable refund process.",
  },
  {
    question: "How long does a refund take?",
    answer:
      "Refund timelines depend on the payment method and payment provider. The expected timeline will be communicated once your refund is approved.",
  },
  {
    question: "Can I cancel my order?",
    answer:
      "Order cancellation depends on the current processing and shipping status. Contact our team as early as possible to check whether cancellation is possible.",
  },
  {
    question: "Are all products eligible for return?",
    answer:
      "Not necessarily. Certain product categories may have specific return restrictions due to hygiene, safety or product-use considerations. Please check the product details or contact support before placing an order.",
  },
];

const ReturnPolicy = () => {
  return (
    <main className="return-page">
      {/* HERO */}
      <section className="return-hero">
        <div className="return-hero-decoration" />

        <div className="return-container return-hero-inner">
          <motion.div
            className="return-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="return-eyebrow">
              <span /> CARE THAT CONTINUES
            </span>

            <h1>
              Your Trust
              <br />
              <em>Matters to Us.</em>
            </h1>

            <p>
              We want every Sudhanjali experience to feel right. Explore our
              return and refund guidelines, and find the support you need
              whenever something does not go as expected.
            </p>

            <div className="return-hero-actions">
              <a href="#return-process" className="return-primary-btn">
                How Returns Work <ArrowRight size={17} />
              </a>
              <Link to="/contact" className="return-text-btn">
                Contact Support
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="return-hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="return-image-frame">
              <img
                src="https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1000&q=85"
                alt="Carefully packed parcel ready for delivery"
              />
            </div>

            <div className="return-floating-card">
              <div className="return-floating-icon">
                <RefreshCcw size={22} />
              </div>
              <div>
                <strong>Here to Make It Right</strong>
                <span>Your experience matters</span>
              </div>
            </div>

            <div className="return-hero-seal">
              CUSTOMER
              <br />
              CARE
            </div>
          </motion.div>
        </div>

        <div className="return-hero-footer">
          <span>TRANSPARENT POLICIES</span>
          <span className="return-footer-line" />
          <span>THOUGHTFUL SUPPORT</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="return-intro return-container">
        <div className="return-section-label">
          <span>01</span>
          <i />
          OUR PROMISE
        </div>

        <div className="return-intro-content">
          <h2>
            A better experience,
            <br />
            <em>even when plans change.</em>
          </h2>
          <p>
            We understand that sometimes a product may not meet your
            expectations. Our return and refund process is designed to help
            you reach out, share your concern and understand the available
            resolution.
          </p>
        </div>
      </section>

      {/* POLICY OVERVIEW */}
      <section className="return-overview">
        <div className="return-container">
          <div className="return-overview-heading">
            <span className="return-kicker">PLEASE READ BEFORE REQUESTING</span>
            <h2>What you should <em>know.</em></h2>
          </div>

          <div className="return-policy-list">
            <article className="return-policy-row">
              <span className="return-policy-index">01</span>
              <div className="return-policy-icon"><Clock3 /></div>
              <div className="return-policy-copy">
                <h3>Request Within the Applicable Period</h3>
                <p>
                  Please raise your return or refund request as soon as
                  possible after receiving your order. The applicable
                  request period will depend on the product and the
                  confirmed business policy.
                </p>
              </div>
              <span className="return-policy-arrow">↗</span>
            </article>

            <article className="return-policy-row">
              <span className="return-policy-index">02</span>
              <div className="return-policy-icon"><PackageCheck /></div>
              <div className="return-policy-copy">
                <h3>Product Condition</h3>
                <p>
                  Eligible products should generally be unused and returned
                  with their original packaging, tags and accessories, unless
                  the issue relates to damage or an incorrect item.
                </p>
              </div>
              <span className="return-policy-arrow">↗</span>
            </article>

            <article className="return-policy-row">
              <span className="return-policy-index">03</span>
              <div className="return-policy-icon"><ShieldCheck /></div>
              <div className="return-policy-copy">
                <h3>Eligibility Review</h3>
                <p>
                  Every request is reviewed based on the product category,
                  order details and reason shared. Our team will confirm
                  whether a return, replacement or refund is applicable.
                </p>
              </div>
              <span className="return-policy-arrow">↗</span>
            </article>

            <article className="return-policy-row">
              <span className="return-policy-index">04</span>
              <div className="return-policy-icon"><RefreshCcw /></div>
              <div className="return-policy-copy">
                <h3>Refund Processing</h3>
                <p>
                  Approved refunds are processed through the applicable
                  payment or refund method. Processing time may vary
                  depending on your bank or payment provider.
                </p>
              </div>
              <span className="return-policy-arrow">↗</span>
            </article>
          </div>
        </div>
      </section>

      {/* RETURN PROCESS */}
      <section className="return-process return-container" id="return-process">
        <div className="return-process-heading">
          <div className="return-section-label">
            <span>02</span>
            <i />
            SIMPLE STEPS
          </div>
          <h2>
            How the process
            <br />
            <em>works.</em>
          </h2>
          <p>
            A clear process to help us understand your concern and find
            the right resolution.
          </p>
        </div>

        <div className="return-steps">
          {returnSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                className="return-step"
                key={step.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
              >
                <div className="return-step-top">
                  <span>{step.number}</span>
                  <div><Icon size={24} /></div>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* IMPORTANT NOTES */}
      <section className="return-notes">
        <div className="return-container return-notes-inner">
          <div className="return-notes-heading">
            <span className="return-kicker">A FEW IMPORTANT DETAILS</span>
            <h2>
              Before you
              <br />
              <em>place a request.</em>
            </h2>
          </div>

          <div className="return-note-content">
            <div className="return-note">
              <CheckCircle2 />
              <div>
                <h3>Keep Your Order Details Ready</h3>
                <p>
                  Keep your order number and registered contact details
                  available when reaching out to our support team.
                </p>
              </div>
            </div>

            <div className="return-note">
              <Camera />
              <div>
                <h3>Share Clear Photographs</h3>
                <p>
                  For damaged, defective or incorrect products, photographs
                  of the item and packaging can help us review your request.
                </p>
              </div>
            </div>

            <div className="return-note">
              <AlertCircle />
              <div>
                <h3>Some Products May Have Restrictions</h3>
                <p>
                  Products with hygiene, safety or usage restrictions may
                  not qualify for return. Check the applicable product
                  information before ordering.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="return-faq return-container">
        <div className="return-faq-intro">
          <div className="return-section-label">
            <span>03</span>
            <i />
            WE ARE HERE TO HELP
          </div>

          <h2>
            Questions?
            <br />
            <em>We've got answers.</em>
          </h2>

          <p>
            Find answers to common questions about returns, replacements
            and refunds.
          </p>

          <Link to="/contact" className="return-faq-contact">
            Still need help? Contact us <ArrowRight size={17} />
          </Link>
        </div>

        <div className="return-faq-list">
          {faqs.map((faq, index) => (
            <details className="return-faq-item" key={index}>
              <summary>
                <span>{faq.question}</span>
                <span className="return-faq-toggle">+</span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="return-cta">
        <div className="return-container return-cta-inner">
          <div className="return-cta-icon"><Headphones size={26} /></div>
          <div className="return-cta-copy">
            <span>PERSONAL SUPPORT, WHEN YOU NEED IT</span>
            <h2>Let's make things right.</h2>
            <p>Reach out to our team for help with your order.</p>
          </div>
          <Link to="/contact" className="return-cta-button">
            Contact Our Team <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default ReturnPolicy;
