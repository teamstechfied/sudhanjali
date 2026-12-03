
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  FileText,
  ShoppingBag,
  CreditCard,
  Truck,
  RotateCcw,
  ShieldCheck,
  UserRound,
  Scale,
  CircleHelp,
} from "lucide-react";


const terms = [
  {
    number: "01",
    title: "Acceptance of Terms",
    icon: <FileText />,
    content: [
      "By accessing or using the Sudhanjali website, creating an account, or placing an order, you agree to comply with these Terms & Conditions.",
      "If you do not agree with any part of these terms, please discontinue using our website and services.",
    ],
  },
  {
    number: "02",
    title: "Account Registration",
    icon: <UserRound />,
    content: [
      "You may be required to provide your name, mobile number, email address and delivery details to use certain features of our platform.",
      "You are responsible for maintaining the confidentiality of your account credentials and for activities carried out through your account.",
      "Please ensure that the information provided during registration and checkout is accurate and up to date.",
    ],
  },
  {
    number: "03",
    title: "Products & Pricing",
    icon: <ShoppingBag />,
    content: [
      "We make reasonable efforts to display product descriptions, images and prices accurately. However, slight variations in colour, appearance, packaging or dimensions may occur.",
      "All prices are displayed in Indian Rupees (INR), unless otherwise stated. Prices, offers and product availability may change without prior notice.",
      "We reserve the right to correct pricing errors, update product information or cancel an order where necessary.",
    ],
  },
  {
    number: "04",
    title: "Orders & Payments",
    icon: <CreditCard />,
    content: [
      "An order placed on our website is a request to purchase the selected products. Order confirmation and acceptance will be communicated through the available channels.",
      "Payments may be offered through the payment methods displayed at checkout, subject to availability.",
      "For online payments, transactions are processed through the applicable third-party payment service provider. Sudhanjali does not store complete card or banking credentials.",
      "Cash on Delivery, where available, may be subject to additional verification or service restrictions.",
    ],
  },
  {
    number: "05",
    title: "Shipping & Delivery",
    icon: <Truck />,
    content: [
      "Orders are shipped to the address provided by the customer during checkout.",
      "Delivery timelines are estimates and may vary depending on the destination, courier availability, weather conditions and other circumstances.",
      "Customers are responsible for providing a complete and correct delivery address and reachable contact details.",
      "For more details, please refer to our Shipping Policy.",
    ],
  },
  {
    number: "06",
    title: "Returns, Refunds & Cancellations",
    icon: <RotateCcw />,
    content: [
      "Return, replacement, cancellation and refund requests are governed by our Return & Refund Policy.",
      "Products must meet the eligibility conditions mentioned in that policy for a return or replacement to be considered.",
      "Refund processing time may depend on the payment method and the relevant banking or payment provider.",
    ],
  },
  {
    number: "07",
    title: "Wholesale Orders",
    icon: <Scale />,
    content: [
      "Wholesale access may require registration, business information and approval by the Sudhanjali team.",
      "Wholesale pricing, minimum order quantities, payment terms and other conditions may differ from retail orders.",
      "Approved wholesale customers must follow the applicable pricing, payment and order requirements communicated to them.",
    ],
  },
  {
    number: "08",
    title: "Intellectual Property",
    icon: <ShieldCheck />,
    content: [
      "All website content, including text, images, graphics, logos, designs and visual elements, belongs to Sudhanjali or its respective content owners, unless stated otherwise.",
      "You may not copy, reproduce, distribute, modify or commercially use website content without prior written permission.",
    ],
  },
  {
    number: "09",
    title: "User Responsibilities",
    icon: <UserRound />,
    content: [
      "You agree not to misuse our website, attempt unauthorized access, interfere with platform operations or submit false information.",
      "You must not use the website for unlawful activities or in a way that may harm other users or our business.",
    ],
  },
  {
    number: "10",
    title: "Limitation of Liability",
    icon: <Scale />,
    content: [
      "We aim to provide a reliable shopping experience, but we do not guarantee uninterrupted or error-free website access.",
      "To the extent permitted by applicable law, Sudhanjali shall not be liable for indirect or consequential losses arising from the use of the website or services.",
      "Nothing in these terms is intended to exclude any liability that cannot legally be excluded under applicable law.",
    ],
  },
  {
    number: "11",
    title: "Changes to These Terms",
    icon: <FileText />,
    content: [
      "We may update these Terms & Conditions from time to time to reflect changes in our services, business practices or applicable laws.",
      "Updated terms will be published on this page. Continued use of our website after such updates indicates acceptance of the revised terms.",
    ],
  },
  {
    number: "12",
    title: "Governing Law",
    icon: <Scale />,
    content: [
      "These Terms & Conditions shall be governed by the laws of India.",
      "Any disputes arising in connection with these terms shall be subject to the jurisdiction of the competent courts, as applicable under Indian law.",
    ],
  },
];

const faqs = [
  {
    question: "When do these Terms & Conditions apply?",
    answer:
      "These terms apply whenever you browse, register, place an order or otherwise use the Sudhanjali website and services.",
  },
  {
    question: "Can product prices or availability change?",
    answer:
      "Yes. Product prices, offers and stock availability may change. The applicable price and availability will be shown during the order process.",
  },
  {
    question: "Where can I check the return and refund rules?",
    answer:
      "Please read our Return & Refund Policy for information about eligibility, return requests, replacements and refunds.",
  },
  {
    question: "Are wholesale and retail terms the same?",
    answer:
      "No. Wholesale customers may have separate approval requirements, minimum order quantities, pricing and payment conditions.",
  },
  {
    question: "How can I contact Sudhanjali?",
    answer:
      "You can reach our team through the Contact Us page or the customer support details published on our website.",
  },
];

const TermsConditions = () => {
  return (
    <main className="terms-page">
      <section className="terms-hero">
        <div className="terms-hero-pattern" />
        <div className="terms-hero-inner">
          <motion.div
            className="terms-hero-content"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="terms-eyebrow">
              <span /> OUR POLICIES
            </span>

            <h1>
              Terms & <em>Conditions</em>
            </h1>

            <p>
              A clear understanding creates a better experience. Please take a
              moment to read the terms that guide your journey with Sudhanjali.
            </p>

            <div className="terms-breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Terms & Conditions</span>
            </div>
          </motion.div>

          <motion.div
            className="terms-hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1700000000000?auto=format&fit=crop&w=1000&q=85"
              alt="Traditional Indian pooja arrangement"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="terms-visual-overlay" />
            <div className="terms-floating-card">
              <div className="terms-floating-icon">
                <ShieldCheck size={25} />
              </div>
              <div>
                <strong>Clear & Transparent</strong>
                <span>Our commitment to you</span>
              </div>
            </div>
            <div className="terms-visual-caption">
              <span>THE SUDHANJALI PROMISE</span>
              <strong>Trust in every interaction.</strong>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="terms-intro">
        <div className="terms-intro-icon">
          <FileText size={29} />
        </div>
        <div>
          <span className="terms-section-kicker">PLEASE READ CAREFULLY</span>
          <h2>Our Terms, Your <em>Peace of Mind.</em></h2>
          <p>
            These Terms & Conditions explain the rules and responsibilities
            that apply when you use Sudhanjali's website, shop our products or
            access our services. By using our platform, you agree to these
            terms.
          </p>
        </div>
      </section>

      <section className="terms-highlights">
        <div className="terms-highlight">
          <ShoppingBag />
          <div>
            <strong>Fair Shopping</strong>
            <span>Transparent product information</span>
          </div>
        </div>
        <div className="terms-highlight">
          <CreditCard />
          <div>
            <strong>Secure Payments</strong>
            <span>Payment terms made clear</span>
          </div>
        </div>
        <div className="terms-highlight">
          <Truck />
          <div>
            <strong>Order Clarity</strong>
            <span>Shipping and delivery guidelines</span>
          </div>
        </div>
        <div className="terms-highlight">
          <ShieldCheck />
          <div>
            <strong>Customer Respect</strong>
            <span>Responsible platform usage</span>
          </div>
        </div>
      </section>

      <section className="terms-content-section">
        <div className="terms-content-heading">
          <span className="terms-section-kicker">THE DETAILS</span>
          <h2>Terms of <em>Service</em></h2>
          <p>
            Everything you need to know about shopping and using our platform.
          </p>
        </div>

        <div className="terms-content-layout">
          <aside className="terms-sidebar">
            <div className="terms-sidebar-inner">
              <span className="terms-sidebar-label">IN THIS DOCUMENT</span>
              {terms.map((item) => (
                <a key={item.number} href={`#terms-${item.number}`}>
                  <span>{item.number}</span>
                  {item.title}
                </a>
              ))}
              <div className="terms-sidebar-note">
                <ShieldCheck size={23} />
                <p>Thank you for choosing Sudhanjali.</p>
              </div>
            </div>
          </aside>

          <div className="terms-sections">
            {terms.map((item, index) => (
              <motion.article
                className="terms-article"
                id={`terms-${item.number}`}
                key={item.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
              >
                <div className="terms-article-number">{item.number}</div>
                <div className="terms-article-body">
                  <div className="terms-article-title">
                    <span>{item.icon}</span>
                    <h3>{item.title}</h3>
                  </div>
                  {item.content.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="terms-faq-section">
        <div className="terms-faq-heading">
          <span className="terms-section-kicker">NEED CLARITY?</span>
          <h2>Frequently Asked <em>Questions</em></h2>
          <p>Quick answers to some common questions about our terms.</p>
        </div>

        <div className="terms-faq-list">
          {faqs.map((faq, index) => (
            <details className="terms-faq-item" key={index}>
              <summary>
                <span>{faq.question}</span>
                <ChevronDown size={21} />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="terms-contact">
        <div className="terms-contact-icon">
          <CircleHelp size={32} />
        </div>
        <div className="terms-contact-copy">
          <span>WE ARE HERE TO HELP</span>
          <h2>Have Questions About Our Terms?</h2>
          <p>
            If anything is unclear, our team will be happy to help you
            understand our policies.
          </p>
        </div>
        <Link to="/contact" className="terms-contact-btn">
          Contact Us <ArrowRight size={19} />
        </Link>
      </section>
    </main>
  );
};

export default TermsConditions;
