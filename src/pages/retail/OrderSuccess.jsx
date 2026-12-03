
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  Home,
  MapPin,
  Package,
  ShoppingBag,
  Truck,
  CalendarDays,
} from "lucide-react";


function OrderSuccess() {
  let order = null;

  try {
    order = JSON.parse(localStorage.getItem("sudhanjali_last_order") || "null");
  } catch {
    order = null;
  }

  const orderNumber = order?.orderNumber || "SUD-DEMO-2026";
  const orderDate =
    order?.orderDate || new Date().toLocaleDateString("en-IN");

  const customer = order?.customer || {
    fullName: "Demo Customer",
    phone: "Not provided",
    address: "Demo address",
    city: "Demo City",
    state: "India",
    pincode: "000000",
  };

  const items = order?.items || [];
  const total = Number(order?.total ?? 0);

  return (
    <main className="order-success-page">
      <div className="order-success-container">
        {/* Success Hero */}
        <motion.section
          className="order-confirmation-hero"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="confirmation-decoration decoration-one" />
          <div className="confirmation-decoration decoration-two" />

          <div className="confirmation-check">
            <Check size={36} strokeWidth={2.5} />
          </div>

          <span className="confirmation-eyebrow">
            SUDHANJALI · ORDER CONFIRMATION
          </span>

          <h1>
            Thank You for <span>Shopping!</span>
          </h1>

          <p>
            Your checkout details have been submitted successfully.
            Thank you for choosing Sudhanjali for your spiritual essentials.
          </p>

          <div className="confirmation-status">
            <CheckCircle2 size={17} />
            <span>Checkout Completed</span>
          </div>
        </motion.section>

        {/* Order Summary */}
        <motion.section
          className="order-summary-card"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="order-summary-top">
            <div>
              <span className="section-kicker">YOUR ORDER</span>
              <h2>Order Summary</h2>
            </div>
            <div className="summary-icon">
              <ClipboardList size={23} />
            </div>
          </div>

          <div className="order-summary-grid">
            <div className="summary-detail">
              <span>Order Number</span>
              <strong>{orderNumber}</strong>
            </div>

            <div className="summary-detail">
              <span>
                <CalendarDays size={14} /> Order Date
              </span>
              <strong>{orderDate}</strong>
            </div>

            <div className="summary-detail">
              <span>
                <CreditCard size={14} /> Payment Method
              </span>
              <strong>{order?.paymentMethod || "Demo checkout"}</strong>
            </div>

            <div className="summary-detail summary-total">
              <span>Order Total</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>
          </div>
        </motion.section>

        <div className="order-success-content">
          {/* Order Timeline */}
          <motion.section
            className="order-tracking-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
          >
            <div className="order-section-heading">
              <div>
                <span className="section-kicker">DELIVERY JOURNEY</span>
                <h2>What's Next?</h2>
              </div>
              <span className="demo-label">Preview</span>
            </div>

            <div className="order-timeline">
              <div className="timeline-item completed">
                <div className="timeline-icon">
                  <Check size={17} />
                </div>
                <div className="timeline-content">
                  <strong>Checkout Completed</strong>
                  <p>Your checkout details have been submitted.</p>
                  <span className="timeline-status">Completed</span>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-icon">
                  <Package size={17} />
                </div>
                <div className="timeline-content">
                  <strong>Order Processing</strong>
                  <p>Your order will be processed after backend confirmation.</p>
                  <span className="timeline-status">Upcoming</span>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-icon">
                  <Truck size={17} />
                </div>
                <div className="timeline-content">
                  <strong>Shipped & Delivered</strong>
                  <p>Delivery updates will appear after shipping integration.</p>
                  <span className="timeline-status">Upcoming</span>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Delivery Address */}
          <motion.section
            className="order-address-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
          >
            <div className="order-section-heading">
              <div>
                <span className="section-kicker">SHIPPING DETAILS</span>
                <h2>Delivery Address</h2>
              </div>
              <div className="address-icon">
                <MapPin size={21} />
              </div>
            </div>

            <div className="address-content">
              <strong>{customer.fullName}</strong>
              <p>{customer.address}</p>
              <p>
                {customer.city}, {customer.state} - {customer.pincode}
              </p>
              <span>Mobile: {customer.phone}</span>
            </div>

            <div className="address-note">
              <Home size={17} />
              <span>Delivery address provided at checkout</span>
            </div>
          </motion.section>
        </div>

        {/* Ordered Products */}
        <motion.section
          className="ordered-products-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
        >
          <div className="order-section-heading">
            <div>
              <span className="section-kicker">YOUR PURCHASE</span>
              <h2>Items in Your Order</h2>
            </div>
            <span className="product-count">
              {items.length} {items.length === 1 ? "Item" : "Items"}
            </span>
          </div>

          {items.length > 0 ? (
            <div className="ordered-products-list">
              {items.map((item, index) => (
                <div className="ordered-product" key={item.productId || index}>
                  <div className="ordered-product-image">
                    {item.image ? (
                      <img src={item.image} alt={item.name || "Product"} />
                    ) : (
                      <ShoppingBag size={25} />
                    )}
                  </div>

                  <div className="ordered-product-info">
                    <strong>{item.name}</strong>
                    <span>Quantity: {item.quantity}</span>
                    {item.size && <span>Size: {item.size}</span>}
                  </div>

                  <strong className="ordered-product-price">
                    ₹
                    {(
                      Number(item.price || 0) * Number(item.quantity || 0)
                    ).toLocaleString("en-IN")}
                  </strong>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-order-items">
              <Package size={28} />
              <p>No product details are available for this demo order.</p>
            </div>
          )}
        </motion.section>

        {/* Bottom CTA */}
        <section className="order-thankyou-note">
          <span className="thankyou-flower">✦</span>
          <h2>May Your Days Be Filled With Peace & Positivity</h2>
          <p>
            Thank you for being a part of the Sudhanjali family.
            We look forward to serving you again.
          </p>
        </section>

        <div className="order-success-actions">
          <Link to="/my-orders" className="success-orders-btn">
            <Package size={18} />
            My Orders
          </Link>

          <Link to="/shop" className="success-shop-btn">
            <ShoppingBag size={18} />
            Continue Shopping
            <ArrowRight size={17} />
          </Link>
        </div>

        <p className="success-demo-disclaimer">
          This is a frontend demo confirmation. No actual order, shipment or
          payment has been processed.
        </p>
      </div>
    </main>
  );
}

export default OrderSuccess;
