
import { motion } from "framer-motion";
import {
  ShieldCheck,
  LockKeyhole,
  UserRound,
  Database,
  Cookie,
  Share2,
  CreditCard,
  Eye,
  Mail,
  ArrowRight,
  ChevronRight,
  FileText,
  Globe,
} from "lucide-react";
import { Link } from "react-router-dom";
// import "./PrivacyPolicy.css";

const sections = [
  { id: "introduction", number: "01", title: "Introduction", icon: FileText },
  { id: "information", number: "02", title: "Information We Collect", icon: Database },
  { id: "usage", number: "03", title: "How We Use Your Information", icon: UserRound },
  { id: "payments", number: "04", title: "Payments & Transactions", icon: CreditCard },
  { id: "cookies", number: "05", title: "Cookies & Technologies", icon: Cookie },
  { id: "sharing", number: "06", title: "Information Sharing", icon: Share2 },
  { id: "security", number: "07", title: "Data Security", icon: LockKeyhole },
  { id: "rights", number: "08", title: "Your Privacy Rights", icon: Eye },
  { id: "contact", number: "09", title: "Contact Us", icon: Mail },
];

const faqs = [
  {
    question: "What personal information does Sudhanjali collect?",
    answer:
      "Depending on how you use our platform, we may collect details such as your name, phone number, email address, delivery address, order information and payment-related transaction details.",
  },
  {
    question: "Is my payment information safe?",
    answer:
      "Payments may be processed through third-party payment providers. Your payment information is handled according to the security and privacy practices of the selected provider. Please review their policies for more information.",
  },
  {
    question: "Does Sudhanjali share my information?",
    answer:
      "We may share necessary information with service providers such as delivery partners, payment processors and technology providers to operate our services, fulfil orders and meet legal obligations.",
  },
  {
    question: "Can I request access to or deletion of my data?",
    answer:
      "You can contact us to request access, correction or deletion of eligible personal information, subject to applicable laws, legal requirements and records we may need to retain.",
  },
  {
    question: "Does the website use cookies?",
    answer:
      "The platform may use cookies or similar technologies to support website functionality, remember preferences, understand usage and improve the shopping experience.",
  },
];

const PrivacyPolicy = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className="privacy-page">

      {/* HERO */}
      <section className="privacy-hero">
        <div className="privacy-hero-pattern" />

        <div className="privacy-container privacy-hero-inner">
          <motion.div
            className="privacy-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="privacy-eyebrow">
              <span /> YOUR PRIVACY, OUR PRIORITY
            </span>

            <h1>
              Your Trust.
              <br />
              <em>Our Responsibility.</em>
            </h1>

            <p>
              Your personal information deserves care and respect.
              Discover how Sudhanjali approaches your privacy and
              handles information when you visit or use our platform.
            </p>

            <div className="privacy-hero-actions">
              <button
                className="privacy-primary-btn"
                onClick={() => scrollToSection("introduction")}
              >
                Explore Our Policy <ArrowRight size={17} />
              </button>

              <span className="privacy-updated">
                <ShieldCheck size={17} />
                Privacy & Data Protection
              </span>
            </div>
          </motion.div>

          <motion.div
            className="privacy-hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="privacy-image-frame">
              <img
                src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=85"
                alt="Elegant warm interior with peaceful natural details"
              />
            </div>

            <div className="privacy-floating-card">
              <div className="privacy-floating-icon">
                <LockKeyhole size={22} />
              </div>
              <div>
                <strong>Privacy Matters</strong>
                <span>Transparency starts here</span>
              </div>
            </div>

            <div className="privacy-hero-seal">
              TRUST
              <br />
              & CARE
            </div>
          </motion.div>
        </div>

        <div className="privacy-hero-footer">
          <span>TRANSPARENCY</span>
          <span className="privacy-footer-line" />
          <span>RESPECT</span>
          <span className="privacy-footer-line" />
          <span>RESPONSIBILITY</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="privacy-intro privacy-container">
        <div className="privacy-section-label">
          <span>01</span>
          <i />
          A NOTE FROM SUDHANJALI
        </div>

        <div className="privacy-intro-content">
          <h2>
            Your information is
            <br />
            <em>personal. So is our care.</em>
          </h2>
          <p>
            At Sudhanjali, we value the trust you place in us when
            browsing our collections, creating an account or placing
            an order. This Privacy Policy explains what information
            may be collected, why it may be used and the choices
            available to you.
          </p>
          <span className="privacy-policy-meta">
            Please read this policy carefully before using our platform.
          </span>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="privacy-trust-strip">
        <div className="privacy-container privacy-trust-grid">
          <div>
            <ShieldCheck />
            <span>Responsible Data Handling</span>
          </div>
          <div>
            <LockKeyhole />
            <span>Privacy-Conscious Practices</span>
          </div>
          <div>
            <UserRound />
            <span>Respect for Your Choices</span>
          </div>
        </div>
      </section>

      {/* POLICY CONTENT */}
      <section className="privacy-content-section privacy-container">
        <div className="privacy-content-heading">
          <span className="privacy-kicker">THE DETAILS THAT MATTER</span>
          <h2>
            Understanding our
            <br />
            <em>privacy practices.</em>
          </h2>
          <p>
            Everything you need to know about how information is
            handled across your Sudhanjali experience.
          </p>
        </div>

        <div className="privacy-document-layout">

          {/* TABLE OF CONTENTS */}
          <aside className="privacy-sidebar">
            <div className="privacy-sidebar-card">
              <span className="privacy-sidebar-label">IN THIS POLICY</span>
              <h3>Quick Navigation</h3>

              <nav>
                {sections.map((section) => {
                  const Icon = section.icon;

                  return (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className="privacy-nav-item"
                    >
                      <span className="privacy-nav-number">
                        {section.number}
                      </span>
                      <span className="privacy-nav-title">
                        {section.title}
                      </span>
                      <ChevronRight size={15} />
                    </button>
                  );
                })}
              </nav>

              <div className="privacy-sidebar-help">
                <Mail size={19} />
                <p>Have a privacy question?</p>
                <Link to="/contact">
                  Talk to our team <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </aside>

          {/* POLICY DOCUMENT */}
          <div className="privacy-document">

            <article className="privacy-document-section" id="introduction">
              <span className="privacy-doc-number">01 / INTRODUCTION</span>
              <h3>Introduction</h3>
              <p>
                Welcome to Sudhanjali. This Privacy Policy describes
                how we may collect, use, store and share information
                when you access our website, create an account or use
                our retail and other platform services.
              </p>
              <p>
                By using our platform, you acknowledge that you have
                read this policy. Where consent is required under
                applicable law, we will seek it in the appropriate
                manner.
              </p>
            </article>

            <article className="privacy-document-section" id="information">
              <span className="privacy-doc-number">02 / INFORMATION</span>
              <h3>Information We Collect</h3>
              <p>
                The information we collect depends on the features
                you use and how you interact with our platform.
                It may include:
              </p>
              <ul>
                <li>
                  <strong>Personal details:</strong> Name, phone number,
                  email address and account details.
                </li>
                <li>
                  <strong>Delivery information:</strong> Billing address,
                  shipping address and pin code.
                </li>
                <li>
                  <strong>Order information:</strong> Products purchased,
                  order history, returns and customer support requests.
                </li>
                <li>
                  <strong>Transaction information:</strong> Payment status,
                  transaction references and related records.
                </li>
                <li>
                  <strong>Technical information:</strong> Device details,
                  browser information, IP address and website usage data,
                  where collected.
                </li>
              </ul>
            </article>

            <article className="privacy-document-section" id="usage">
              <span className="privacy-doc-number">03 / USAGE</span>
              <h3>How We Use Your Information</h3>
              <p>
                Information may be used for purposes connected with
                operating and improving our services, including:
              </p>
              <ul>
                <li>Creating and managing customer accounts.</li>
                <li>Processing orders and coordinating deliveries.</li>
                <li>Providing order updates and customer support.</li>
                <li>Managing returns, refunds and payment records.</li>
                <li>Improving website performance and user experience.</li>
                <li>Preventing fraud and addressing security concerns.</li>
                <li>Meeting applicable legal and regulatory obligations.</li>
              </ul>
            </article>

            <article className="privacy-document-section" id="payments">
              <span className="privacy-doc-number">04 / PAYMENTS</span>
              <h3>Payments & Transactions</h3>
              <p>
                Our platform may offer payment options through
                third-party payment service providers. When you make
                a payment, relevant transaction information may be
                shared with the selected provider to process the
                transaction.
              </p>
              <p>
                Payment providers operate under their own terms,
                privacy policies and security practices. Please
                review those policies when using their services.
              </p>
              <div className="privacy-info-note">
                <CreditCard size={20} />
                <p>
                  We do not claim to store complete card details
                  ourselves. The actual handling of payment data
                  depends on the payment integration used.
                </p>
              </div>
            </article>

            <article className="privacy-document-section" id="cookies">
              <span className="privacy-doc-number">05 / COOKIES</span>
              <h3>Cookies & Similar Technologies</h3>
              <p>
                Our website may use cookies and similar technologies
                to remember preferences, support essential website
                functions, understand visitor activity and improve
                the browsing experience.
              </p>
              <p>
                You may be able to manage certain cookies through
                your browser settings. Disabling essential cookies
                may affect some website features.
              </p>
            </article>

            <article className="privacy-document-section" id="sharing">
              <span className="privacy-doc-number">06 / SHARING</span>
              <h3>Information Sharing</h3>
              <p>
                We may share information when reasonably necessary
                to provide our services or meet legal obligations.
                This may include sharing relevant details with:
              </p>
              <ul>
                <li>Delivery and logistics partners for order fulfilment.</li>
                <li>Payment processors for transaction handling.</li>
                <li>Technology and hosting service providers.</li>
                <li>Customer support and operational service providers.</li>
                <li>Government authorities where legally required.</li>
              </ul>
              <p>
                We do not describe this as permission for unrelated
                third-party marketing. Any such use must follow
                applicable law and the relevant consent requirements.
              </p>
            </article>

            <article className="privacy-document-section" id="security">
              <span className="privacy-doc-number">07 / SECURITY</span>
              <h3>Data Security & Retention</h3>
              <p>
                We aim to use appropriate technical and organisational
                measures to protect information against unauthorised
                access, misuse, loss or alteration.
              </p>
              <p>
                Information may be retained for as long as necessary
                for the purposes described in this policy, including
                order fulfilment, customer support, legal compliance
                and dispute resolution.
              </p>
              <div className="privacy-info-note">
                <LockKeyhole size={20} />
                <p>
                  No method of online storage or transmission can
                  guarantee absolute security. We work to protect
                  information using appropriate safeguards.
                </p>
              </div>
            </article>

            <article className="privacy-document-section" id="rights">
              <span className="privacy-doc-number">08 / YOUR RIGHTS</span>
              <h3>Your Privacy Rights & Choices</h3>
              <p>
                Subject to applicable laws, you may have rights
                regarding your personal information, including:
              </p>
              <ul>
                <li>Requesting access to personal information.</li>
                <li>Requesting correction of inaccurate information.</li>
                <li>Requesting deletion where legally applicable.</li>
                <li>Withdrawing consent where processing is based on consent.</li>
                <li>Raising a privacy-related grievance or concern.</li>
              </ul>
              <p>
                To exercise an applicable right, please contact us
                using the details provided below. We may need to
                verify your identity before processing a request.
              </p>
            </article>

            <article className="privacy-document-section" id="contact">
              <span className="privacy-doc-number">09 / CONTACT</span>
              <h3>Contact Us</h3>
              <p>
                If you have questions about this Privacy Policy,
                need clarification about information handling or
                wish to raise a privacy concern, please reach out
                to the Sudhanjali team.
              </p>
              <Link to="/contact" className="privacy-document-contact">
                Contact Sudhanjali <ArrowRight size={16} />
              </Link>
            </article>

          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="privacy-faq">
        <div className="privacy-container privacy-faq-inner">
          <div className="privacy-faq-intro">
            <span className="privacy-kicker">A LITTLE MORE CLARITY</span>
            <h2>
              Your questions,
              <br />
              <em>answered.</em>
            </h2>
            <p>
              A few quick answers to help you understand our
              privacy practices.
            </p>

            <Link to="/contact" className="privacy-faq-link">
              Ask us anything <ArrowRight size={16} />
            </Link>
          </div>

          <div className="privacy-faq-list">
            {faqs.map((faq, index) => (
              <details className="privacy-faq-item" key={index}>
                <summary>
                  <span>{faq.question}</span>
                  <span className="privacy-faq-plus">+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="privacy-cta">
        <div className="privacy-container privacy-cta-inner">
          <div className="privacy-cta-icon">
            <ShieldCheck size={27} />
          </div>

          <div className="privacy-cta-copy">
            <span>WE VALUE YOUR TRUST</span>
            <h2>Your privacy deserves attention.</h2>
            <p>
              Our team is here to help with your privacy-related questions.
            </p>
          </div>

          <Link to="/contact" className="privacy-cta-button">
            Get in Touch <ArrowRight size={17} />
          </Link>
        </div>
      </section>

    </main>
  );
};

export default PrivacyPolicy;
