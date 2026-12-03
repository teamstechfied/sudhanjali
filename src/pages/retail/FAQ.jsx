
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ChevronDown,
  ShoppingBag,
  Truck,
  CreditCard,
  RotateCcw,
  UserRound,
  PackageCheck,
  Headphones,
  ArrowRight,
  MessageCircle,
  HelpCircle,
  X,
} from "lucide-react";
// import "./FAQ.css";

const faqCategories = [
  { id: "all", label: "All Questions", icon: HelpCircle },
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "shipping", label: "Shipping", icon: Truck },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "returns", label: "Returns & Refunds", icon: RotateCcw },
  { id: "account", label: "Account", icon: UserRound },
];

const faqData = [
  {
    category: "orders",
    question: "How can I place an order on Sudhanjali?",
    answer:
      "Browse our collections, select your favourite products, add them to your cart and proceed to checkout. Enter your delivery details, select a payment option and place your order.",
  },
  {
    category: "orders",
    question: "How can I check my order status?",
    answer:
      "Visit the Track Order page and enter your Order ID along with your registered mobile number. You can also visit My Orders from your account to view your saved order details.",
  },
  {
    category: "orders",
    question: "Can I modify my order after placing it?",
    answer:
      "Order modification depends on the processing stage. Please contact our support team as soon as possible with your Order ID. Changes may not be possible after dispatch.",
  },
  {
    category: "orders",
    question: "Can I cancel my order?",
    answer:
      "Cancellation requests depend on the current order status. Contact our support team with your Order ID to request cancellation. An order that has already been dispatched may not be cancellable.",
  },
  {
    category: "shipping",
    question: "Where does Sudhanjali deliver?",
    answer:
      "Delivery availability depends on the serviceability of your PIN code. Enter your delivery details during checkout to check whether your location can be served.",
  },
  {
    category: "shipping",
    question: "How much are the delivery charges?",
    answer:
      "Our current demo checkout calculates a delivery charge of ₹60 for orders below ₹999 and free delivery for orders of ₹999 or more. Final charges should be confirmed in the checkout summary.",
  },
  {
    category: "shipping",
    question: "How long does delivery take?",
    answer:
      "Delivery time depends on your location, product availability and courier service. The estimated delivery timeline should be confirmed when your order is dispatched.",
  },
  {
    category: "shipping",
    question: "How can I track my shipment?",
    answer:
      "Use the Track Order page with your Order ID and registered mobile number. Courier-level live tracking will be available once the shipping integration is connected.",
  },
  {
    category: "payments",
    question: "What payment methods are available?",
    answer:
      "The checkout currently displays Cash on Delivery, Razorpay and Cashfree options. Online gateway payments are demonstration options until the payment integrations are activated.",
  },
  {
    category: "payments",
    question: "Is Cash on Delivery available?",
    answer:
      "Cash on Delivery is displayed as an option in the current checkout. Actual availability will depend on your delivery PIN code and the final order policy.",
  },
  {
    category: "payments",
    question: "Is it safe to make online payments?",
    answer:
      "Online payment security depends on the configured payment gateway and its security controls. Razorpay and Cashfree are currently shown as checkout options, but live payment processing has not yet been connected.",
  },
  {
    category: "returns",
    question: "What is the return policy?",
    answer:
      "Return eligibility depends on the product category and the condition of the item. Please review our Return Policy page for the applicable conditions before requesting a return.",
  },
  {
    category: "returns",
    question: "How can I request a return?",
    answer:
      "Contact our support team with your Order ID, product details and reason for return. Our team can guide you through the applicable return process.",
  },
  {
    category: "returns",
    question: "When will I receive my refund?",
    answer:
      "Refund timelines depend on the return approval process and payment method. The exact refund timeline should be confirmed by our support team when your request is approved.",
  },
  {
    category: "account",
    question: "Do I need an account to shop?",
    answer:
      "You can explore products without signing in. Account-related features such as saved addresses, profile information and order history are available through the My Account section.",
  },
  {
    category: "account",
    question: "How can I update my account details?",
    answer:
      "Visit My Account to view and edit your profile information. Your current account page uses local demo data; permanent updates will require backend integration.",
  },
  {
    category: "account",
    question: "I forgot my password. What should I do?",
    answer:
      "Use the password recovery option on the login page if it is enabled. If you need assistance, please contact our support team.",
  },
  {
    category: "account",
    question: "How can I contact Sudhanjali?",
    answer:
      "Visit our Contact Us page to find the available support channels and send your query to our team.",
  },
];

function FAQ() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [openQuestion, setOpenQuestion] = useState(0);

  const filteredFAQs = useMemo(() => {
    const query = search.trim().toLowerCase();

    return faqData.filter((item) => {
      const categoryMatch =
        activeCategory === "all" || item.category === activeCategory;

      const searchMatch =
        !query ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query);

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search]);

  const handleCategory = (id) => {
    setActiveCategory(id);
    setOpenQuestion(0);
  };

  const handleSearch = (value) => {
    setSearch(value);
    setOpenQuestion(0);
  };

  return (
    <div className="faq-page">
      <section className="faq-hero">
        <div className="faq-hero-decoration faq-decoration-one" />
        <div className="faq-hero-decoration faq-decoration-two" />

        <div className="faq-hero-inner">
          <motion.div
            className="faq-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="faq-eyebrow">
              <span /> WE ARE HERE TO HELP
            </span>

            <h1>
              How Can We <span>Help You?</span>
            </h1>

            <p>
              Find answers to your questions about shopping, orders,
              payments and everything you need to know about Sudhanjali.
            </p>

            <a href="#faq-content" className="faq-hero-btn">
              Explore FAQs <ArrowRight size={18} />
            </a>
          </motion.div>

          <motion.div
            className="faq-hero-art"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <div className="faq-art-circle">
              <div className="faq-art-inner">
                <HelpCircle size={90} strokeWidth={1.1} />
              </div>
              <span className="faq-art-star faq-star-one">✦</span>
              <span className="faq-art-star faq-star-two">✧</span>
              <span className="faq-art-star faq-star-three">✦</span>
            </div>
            <span className="faq-art-caption">
              Your questions matter to us
            </span>
          </motion.div>
        </div>
      </section>

      <main className="faq-main" id="faq-content">
        <div className="faq-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <strong>Frequently Asked Questions</strong>
        </div>

        <section className="faq-intro">
          <span className="faq-section-label">HELP CENTRE</span>
          <h2>Everything You Need to Know</h2>
          <p>
            We've gathered answers to some of the most common questions
            to make your shopping experience simple and comfortable.
          </p>
        </section>

        <section className="faq-search-section">
          <div className="faq-search-box">
            <Search size={22} />
            <input
              type="text"
              placeholder="Search your question here..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />
            {search && (
              <button
                type="button"
                onClick={() => handleSearch("")}
                aria-label="Clear search"
              >
                <X size={19} />
              </button>
            )}
          </div>
        </section>

        <section className="faq-content-layout">
          <aside className="faq-categories">
            <h3>Browse by Topic</h3>

            {faqCategories.map((category) => {
              const CategoryIcon = category.icon;

              return (
                <button
                  type="button"
                  key={category.id}
                  className={`faq-category-btn ${
                    activeCategory === category.id ? "active" : ""
                  }`}
                  onClick={() => handleCategory(category.id)}
                >
                  <span>
                    <CategoryIcon size={19} />
                    {category.label}
                  </span>
                  <ArrowRight size={16} />
                </button>
              );
            })}

            <div className="faq-sidebar-note">
              <MessageCircle size={23} />
              <strong>Still have questions?</strong>
              <p>Our team is ready to help you.</p>
              <Link to="/contact">
                Contact Support <ArrowRight size={15} />
              </Link>
            </div>
          </aside>

          <div className="faq-questions">
            <div className="faq-questions-heading">
              <div>
                <span className="faq-section-label">ANSWERS & SUPPORT</span>
                <h2>
                  {faqCategories.find((c) => c.id === activeCategory)?.label}
                </h2>
              </div>
              <span className="faq-count">
                {filteredFAQs.length} Questions
              </span>
            </div>

            {filteredFAQs.length > 0 ? (
              <div className="faq-accordion">
                {filteredFAQs.map((item, index) => {
                  const isOpen = openQuestion === index;

                  return (
                    <div
                      className={`faq-item ${isOpen ? "open" : ""}`}
                      key={item.question}
                    >
                      <button
                        type="button"
                        className="faq-question"
                        onClick={() =>
                          setOpenQuestion(isOpen ? -1 : index)
                        }
                        aria-expanded={isOpen}
                      >
                        <span className="faq-question-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="faq-question-text">
                          {item.question}
                        </span>
                        <span className="faq-chevron">
                          <ChevronDown size={20} />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            className="faq-answer-wrap"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            <div className="faq-answer">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="faq-no-results">
                <Search size={35} />
                <h3>No matching questions found</h3>
                <p>
                  Try another search term or choose a different topic.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    handleSearch("");
                    handleCategory("all");
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="faq-bottom-cta">
          <div className="faq-cta-icon">
            <Headphones size={35} />
          </div>
          <div className="faq-cta-copy">
            <span>NEED A LITTLE MORE HELP?</span>
            <h2>We're Just a Message Away.</h2>
            <p>
              Couldn't find the answer you were looking for?
              Get in touch with our support team.
            </p>
          </div>
          <Link to="/contact" className="faq-cta-btn">
            Contact Us <ArrowRight size={18} />
          </Link>
        </section>

        <section className="faq-quick-links">
          <Link to="/track-order">
            <PackageCheck size={21} />
            <span>Track Your Order</span>
            <ArrowRight size={16} />
          </Link>

          <Link to="/shipping-policy">
            <Truck size={21} />
            <span>Shipping Policy</span>
            <ArrowRight size={16} />
          </Link>

          <Link to="/return-policy">
            <RotateCcw size={21} />
            <span>Return Policy</span>
            <ArrowRight size={16} />
          </Link>
        </section>
      </main>
    </div>
  );
}

export default FAQ;
