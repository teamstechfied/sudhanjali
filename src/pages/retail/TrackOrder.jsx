
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Package,
  CheckCircle2,
  Truck,
  MapPin,
  ShoppingBag,
  Clock3,
  ArrowRight,
  PackageCheck,
  Headphones,
  AlertCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
// import "./TrackOrder.css";

const ORDER_KEY = "sudhanjali_orders";

const trackingSteps = [
  {
    title: "Order Placed",
    description: "Your order has been successfully received.",
    icon: ShoppingBag,
  },
  {
    title: "Processing",
    description: "Your items are being prepared for dispatch.",
    icon: Package,
  },
  {
    title: "Shipped",
    description: "Your order has been handed over for delivery.",
    icon: Truck,
  },
  {
    title: "Out for Delivery",
    description: "Your package is on its way to your address.",
    icon: MapPin,
  },
  {
    title: "Delivered",
    description: "Your order has been delivered successfully.",
    icon: PackageCheck,
  },
];

const normalizeStatus = (status = "Placed") => {
  const value = status.toLowerCase().replaceAll("_", " ").trim();

  if (value.includes("cancel")) return "Cancelled";
  if (value.includes("deliver") && !value.includes("out for")) return "Delivered";
  if (value.includes("out for")) return "Out for Delivery";
  if (value.includes("ship")) return "Shipped";
  if (value.includes("process")) return "Processing";

  return "Order Placed";
};

function TrackOrder() {
  const [orderNumber, setOrderNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const handleTrackOrder = (e) => {
    e.preventDefault();
    setError("");
    setOrder(null);
    setSearched(true);

    if (!orderNumber.trim() || !phone.trim()) {
      setError("Please enter both your Order ID and mobile number.");
      return;
    }

    try {
      const savedOrders = JSON.parse(
        localStorage.getItem(ORDER_KEY) || "[]"
      );

      const orders = Array.isArray(savedOrders) ? savedOrders : [];

      const matchedOrder = orders.find((item) => {
        const savedNumber = String(item.orderNumber || "").toLowerCase();
        const enteredNumber = orderNumber.trim().toLowerCase();
        const savedPhone = String(item.customer?.phone || "").replace(/\D/g, "");
        const enteredPhone = phone.replace(/\D/g, "");

        return (
          savedNumber === enteredNumber &&
          savedPhone === enteredPhone
        );
      });

      if (!matchedOrder) {
        setError(
          "We couldn't find an order with these details. Please check your Order ID and mobile number."
        );
        return;
      }

      setOrder(matchedOrder);
    } catch (err) {
      console.error("Order lookup failed:", err);
      setError("Unable to retrieve your order. Please try again.");
    }
  };

  const status = order ? normalizeStatus(order.status) : "";
  const isCancelled = status === "Cancelled";
  const currentStep = trackingSteps.findIndex(
    (step) => step.title === status
  );

  const orderDate = order?.orderDate || (
    order?.createdAt
      ? new Date(order.createdAt).toLocaleDateString("en-IN")
      : "Not available"
  );

  return (
    <div className="track-page">
      <section className="track-hero">
        <div className="track-hero-pattern" />

        <div className="track-hero-inner">
          <motion.div
            className="track-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="track-eyebrow">
              <span /> SUDHANJALI ORDER CARE
            </span>

            <h1>
              Your Order, <span>Our Care.</span>
            </h1>

            <p>
              Every sacred essential is packed with care.
              Track your order and stay updated on its journey to you.
            </p>

            <div className="track-hero-points">
              <span><CheckCircle2 size={17} /> Easy order lookup</span>
              <span><PackageCheck size={17} /> Order status updates</span>
            </div>
          </motion.div>

          <motion.div
            className="track-hero-art"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <div className="track-art-circle">
              <div className="track-art-ring" />
              <div className="track-art-box">
                <PackageCheck size={76} strokeWidth={1.1} />
              </div>
              <span className="track-art-star star-one">✦</span>
              <span className="track-art-star star-two">✧</span>
              <span className="track-art-star star-three">✦</span>
            </div>
            <span className="track-art-caption">A little care in every package</span>
          </motion.div>
        </div>
      </section>

      <main className="track-main">
        <div className="track-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <strong>Track Order</strong>
        </div>

        <motion.section
          className="track-search-card"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="track-search-heading">
            <span className="track-search-icon">
              <Search size={25} />
            </span>
            <div>
              <span className="track-section-label">ORDER TRACKING</span>
              <h2>Where is my order?</h2>
              <p>Enter your order details to see the latest status.</p>
            </div>
          </div>

          <form className="track-form" onSubmit={handleTrackOrder}>
            <div className="track-field">
              <label htmlFor="trackOrderId">Order ID</label>
              <input
                id="trackOrderId"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                placeholder="Example: SUD123456789"
              />
            </div>

            <div className="track-field">
              <label htmlFor="trackPhone">Registered Mobile Number</label>
              <input
                id="trackPhone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                placeholder="Enter 10-digit mobile number"
              />
            </div>

            <button type="submit" className="track-submit-btn">
              Track My Order <ArrowRight size={19} />
            </button>
          </form>

          <AnimatePresence>
            {error && (
              <motion.div
                className="track-error"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <AlertCircle size={19} />
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="track-search-note">
            <Clock3 size={16} />
            Your Order ID is available in your order confirmation.
          </div>
        </motion.section>

        <AnimatePresence mode="wait">
          {order && (
            <motion.section
              className="track-result"
              key={order.orderNumber}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
            >
              <div className="track-result-header">
                <div>
                  <span className="track-section-label">ORDER DETAILS</span>
                  <h2>Your Order Journey</h2>
                  <p>Order #{order.orderNumber}</p>
                </div>
                <span
                  className={`track-status-badge ${
                    isCancelled ? "cancelled" : ""
                  }`}
                >
                  {status}
                </span>
              </div>

              <div className="track-info-grid">
                <div>
                  <span>Order Date</span>
                  <strong>{orderDate}</strong>
                </div>
                <div>
                  <span>Payment Method</span>
                  <strong>{order.paymentMethod || "Not available"}</strong>
                </div>
                <div>
                  <span>Order Total</span>
                  <strong>
                    ₹{Number(order.total || 0).toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>

              {isCancelled ? (
                <div className="track-cancelled">
                  <AlertCircle size={24} />
                  <div>
                    <strong>This order has been cancelled.</strong>
                    <p>Please contact our support team if you need assistance.</p>
                  </div>
                </div>
              ) : (
                <div className="track-timeline-section">
                  <h3>Shipment Progress</h3>

                  <div className="track-timeline">
                    {trackingSteps.map((step, index) => {
                      const StepIcon = step.icon;
                      const completed = index <= currentStep;
                      const active = index === currentStep;

                      return (
                        <div
                          className={`track-timeline-item ${
                            completed ? "completed" : ""
                          } ${active ? "active" : ""}`}
                          key={step.title}
                        >
                          <div className="track-timeline-marker">
                            <StepIcon size={19} />
                          </div>
                          <div className="track-timeline-copy">
                            <strong>{step.title}</strong>
                            <p>{step.description}</p>
                            {active && (
                              <span className="track-current-label">
                                CURRENT STATUS
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="track-order-bottom">
                <div className="track-address">
                  <span className="track-section-label">DELIVERY ADDRESS</span>
                  <h3><MapPin size={18} /> Delivering to</h3>
                  <strong>{order.customer?.fullName || "Customer"}</strong>
                  <p>
                    {order.customer?.address}
                    {order.customer?.landmark
                      ? `, ${order.customer.landmark}`
                      : ""}
                  </p>
                  <p>
                    {order.customer?.city}, {order.customer?.state} -{" "}
                    {order.customer?.pincode}
                  </p>
                  <p>Mobile: {order.customer?.phone}</p>
                </div>

                <div className="track-products">
                  <span className="track-section-label">YOUR ITEMS</span>
                  <h3><ShoppingBag size={18} /> Order Summary</h3>

                  {(order.items || []).map((item, index) => (
                    <div className="track-product" key={index}>
                      <div className="track-product-image">
                        {item.image ? (
                          <img src={item.image} alt={item.name} />
                        ) : (
                          <Package size={24} />
                        )}
                      </div>
                      <div className="track-product-copy">
                        <strong>{item.name}</strong>
                        <span>Qty: {item.quantity || 1}</span>
                      </div>
                      <strong>
                        ₹{(
                          Number(item.price || 0) *
                          Number(item.quantity || 1)
                        ).toLocaleString("en-IN")}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="track-result-footer">
                <span>
                  <ShieldCheckIcon /> Thank you for shopping with Sudhanjali.
                </span>
                <Link to="/my-orders">
                  View All Orders <ArrowRight size={16} />
                </Link>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {!order && !error && (
          <section className="track-help-section">
            <div className="track-help-icon">
              <Headphones size={27} />
            </div>
            <div>
              <span className="track-section-label">NEED ASSISTANCE?</span>
              <h3>We're here to help you.</h3>
              <p>
                Having trouble finding your order? Our support team is happy
                to assist you.
              </p>
            </div>
            <Link to="/contact" className="track-help-link">
              Contact Us <ArrowRight size={17} />
            </Link>
          </section>
        )}
      </main>
    </div>
  );
}

function ShieldCheckIcon() {
  return <CheckCircle2 size={17} />;
}

export default TrackOrder;
