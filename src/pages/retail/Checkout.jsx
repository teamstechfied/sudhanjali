
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";


import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Wallet,
} from "lucide-react";


const CART_KEY = "sudhanjali_cart";

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  address: "",
  landmark: "",
  pincode: "",
  city: "",
  state: "",
};

function Checkout() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [payment, setPayment] = useState("cod");
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  useEffect(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
      setCart(Array.isArray(savedCart) ? savedCart : []);
    } catch {
      setCart([]);
    }
  }, []);

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (total, item) => total + Number(item.price || 0) * Number(item.quantity || 1),
        0
      ),
    [cart]
  );

  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 60;
  const discount =
    appliedCoupon && subtotal >= 499 ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal + shipping - discount);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "PUJA10" && subtotal >= 499) {
      setAppliedCoupon(true);
      setMessage("Coupon applied! You saved 10% on your order.");
    } else if (subtotal < 499) {
      setAppliedCoupon(false);
      setMessage("Your order subtotal must be at least ₹499 to use this coupon.");
    } else {
      setAppliedCoupon(false);
      setMessage("Invalid coupon code. Please try PUJA10.");
    }
  };


  const validateForm = () => {
    const newErrors = {};

    if (!form.fullName.trim()) newErrors.fullName = "Please enter your full name.";

    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!form.address.trim()) newErrors.address = "Please enter your address.";
    if (!/^\d{6}$/.test(form.pincode.trim())) {
      newErrors.pincode = "Enter a valid 6-digit pincode.";
    }
    if (!form.city.trim()) newErrors.city = "Please enter your city.";
    if (!form.state.trim()) newErrors.state = "Please enter your state.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // const handlePlaceOrder = (e) => {
  //   e.preventDefault();

  //   if (cart.length === 0) return;

  //   if (!validateForm()) {
  //     window.scrollTo({ top: 0, behavior: "smooth" });
  //     return;
  //   }

  
  //   setOrderSubmitted(true);
  //   window.scrollTo({ top: 0, behavior: "smooth" });
  // };

const handlePlaceOrder = (e) => {
  e.preventDefault();

  if (cart.length === 0 || !validateForm()) return;

  const orderData = {
    orderNumber: `SUD${Date.now()}`,
    orderDate: new Date().toLocaleDateString("en-IN"),
    createdAt: new Date().toISOString(),
    status: "Placed",
    customer: { ...form },
    items: [...cart],
    paymentMethod:
      payment === "cod"
        ? "Cash on Delivery"
        : payment === "razorpay"
        ? "Razorpay"
        : "Cashfree",
    subtotal,
    shipping,
    discount,
    total,
  };

  try {
    const existingOrders = JSON.parse(
      localStorage.getItem("sudhanjali_orders") || "[]"
    );

    const orders = Array.isArray(existingOrders) ? existingOrders : [];

    const updatedOrders = [
      orderData,
      ...orders.filter(
        (item) => item.orderNumber !== orderData.orderNumber
      ),
    ];

    localStorage.setItem(
      "sudhanjali_orders",
      JSON.stringify(updatedOrders)
    );

    localStorage.setItem(
      "sudhanjali_last_order",
      JSON.stringify(orderData)
    );

    localStorage.removeItem(CART_KEY);

    setCart([]);
    navigate("/order-success");
  } catch (error) {
    console.error("Order saving failed:", error);
    setMessage("Unable to save your order. Please try again.");
  }
};


  if (orderSubmitted) {
    return (
      <div className="checkout-page">
        <motion.section
          className="checkout-success"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="success-icon">
            <CheckCircle2 size={54} />
          </div>
          <span className="checkout-eyebrow">SUDHANJALI</span>
          <h1>Thank you for your order!</h1>
          <p>
            Your checkout details have been submitted successfully in this demo.
            No real order or payment has been created yet.
          </p>
          <div className="success-summary">
            <span>Payment method</span>
            <strong>
              {payment === "cod"
                ? "Cash on Delivery"
                : payment === "razorpay"
                ? "Razorpay"
                : "Cashfree"}
            </strong>
            <span>Demo order total</span>
            <strong>₹{total.toLocaleString("en-IN")}</strong>
          </div>
          <Link to="/shop" className="checkout-primary-btn">
            Continue Shopping <ArrowRight size={18} />
          </Link>
        </motion.section>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-page">
        <section className="checkout-empty">
          <div className="checkout-empty-icon"><ShoppingBag size={38} /></div>
          <h1>Your cart is empty</h1>
          <p>Add your favourite pooja essentials before proceeding to checkout.</p>
          <Link to="/shop" className="checkout-primary-btn">
            Explore Products <ArrowRight size={18} />
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-top">
        <Link to="/cart" className="checkout-back-link">
          <ArrowLeft size={17} /> Back to Cart
        </Link>
        <div className="checkout-breadcrumb">
          <span>Cart</span><i /> <strong>Checkout</strong><i /> <span>Confirmation</span>
        </div>
      </div>

      <section className="checkout-heading">
        <span className="checkout-eyebrow">ALMOST THERE</span>
        <h1>Complete Your <span>Order</span></h1>
        <p>A few details and your sacred essentials will be on their way.</p>
      </section>

      <form className="checkout-layout" onSubmit={handlePlaceOrder} noValidate>
        <div className="checkout-main">
          <motion.section
            className="checkout-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="checkout-card-heading">
              <div className="checkout-step-icon"><MapPin size={21} /></div>
              <div>
                <span className="checkout-step-label">STEP 01</span>
                <h2>Delivery Address</h2>
                <p>Where should we deliver your order?</p>
              </div>
            </div>

            <div className="checkout-form-grid">
              <div className="checkout-field">
                <label>Full Name <b>*</b></label>
                <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Enter your full name" />
                {errors.fullName && <small>{errors.fullName}</small>}
              </div>

              <div className="checkout-field">
                <label>Mobile Number <b>*</b></label>
                <input name="phone" value={form.phone} onChange={handleChange} maxLength={10} inputMode="numeric" placeholder="10-digit mobile number" />
                {errors.phone && <small>{errors.phone}</small>}
              </div>

              <div className="checkout-field checkout-field-full">
                <label>Email Address <span>(Optional)</span></label>
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
                {errors.email && <small>{errors.email}</small>}
              </div>

              <div className="checkout-field checkout-field-full">
                <label>House No. / Street Address <b>*</b></label>
                <textarea name="address" value={form.address} onChange={handleChange} rows="3" placeholder="Flat, house number, street, area..." />
                {errors.address && <small>{errors.address}</small>}
              </div>

              <div className="checkout-field checkout-field-full">
                <label>Landmark <span>(Optional)</span></label>
                <input name="landmark" value={form.landmark} onChange={handleChange} placeholder="Nearby landmark" />
              </div>

              <div className="checkout-field">
                <label>PIN Code <b>*</b></label>
                <input name="pincode" value={form.pincode} onChange={handleChange} maxLength={6} inputMode="numeric" placeholder="6-digit PIN code" />
                {errors.pincode && <small>{errors.pincode}</small>}
              </div>

              <div className="checkout-field">
                <label>City <b>*</b></label>
                <input name="city" value={form.city} onChange={handleChange} placeholder="Your city" />
                {errors.city && <small>{errors.city}</small>}
              </div>

              <div className="checkout-field checkout-field-full">
                <label>State <b>*</b></label>
                <input name="state" value={form.state} onChange={handleChange} placeholder="Your state" />
                {errors.state && <small>{errors.state}</small>}
              </div>
            </div>
          </motion.section>

          <motion.section
            className="checkout-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="checkout-card-heading">
              <div className="checkout-step-icon"><Wallet size={21} /></div>
              <div>
                <span className="checkout-step-label">STEP 02</span>
                <h2>Payment Method</h2>
                <p>Choose how you would like to pay.</p>
              </div>
            </div>

            <div className="payment-options">
              <label className={`payment-option ${payment === "cod" ? "selected" : ""}`}>
                <input type="radio" name="payment" value="cod" checked={payment === "cod"} onChange={(e) => setPayment(e.target.value)} />
                <span className="payment-option-icon"><Truck size={22} /></span>
                <span className="payment-option-copy">
                  <strong>Cash on Delivery</strong>
                  <small>Pay when your order arrives</small>
                </span>
                <span className="payment-radio" />
              </label>

              <label className={`payment-option ${payment === "razorpay" ? "selected" : ""}`}>
                <input type="radio" name="payment" value="razorpay" checked={payment === "razorpay"} onChange={(e) => setPayment(e.target.value)} />
                <span className="payment-option-icon payment-online">R</span>
                <span className="payment-option-copy">
                  <strong>Pay Online with Razorpay</strong>
                  <small>UPI, cards, net banking and more</small>
                </span>
                <span className="payment-radio" />
              </label>

              <label className={`payment-option ${payment === "cashfree" ? "selected" : ""}`}>
                <input type="radio" name="payment" value="cashfree" checked={payment === "cashfree"} onChange={(e) => setPayment(e.target.value)} />
                <span className="payment-option-icon payment-online">C</span>
                <span className="payment-option-copy">
                  <strong>Pay Online with Cashfree</strong>
                  <small>Secure online payment options</small>
                </span>
                <span className="payment-radio" />
              </label>
            </div>
            <p className="payment-demo-note">
              <ShieldCheck size={16} /> Payment gateway options are UI previews. Online payment is not connected yet.
            </p>
          </motion.section>
        </div>

        <aside className="checkout-sidebar">
          <div className="checkout-card order-summary-card">
            <div className="summary-heading">
              <div>
                <span className="checkout-step-label">YOUR PURCHASE</span>
                <h2>Order Summary</h2>
              </div>
              <span className="summary-item-count">{cart.length} items</span>
            </div>

            <div className="checkout-items">
              {cart.map((item, index) => (
                <div className="checkout-item" key={`${item.productId}-${item.size || "default"}-${index}`}>
                  <div className="checkout-item-image">
                    <img src={item.image} alt={item.name} />
                    <span>{item.quantity}</span>
                  </div>
                  <div className="checkout-item-info">
                    <strong>{item.name}</strong>
                    {item.size && <small>Size: {item.size}</small>}
                    <small>Qty: {item.quantity}</small>
                  </div>
                  <strong className="checkout-item-price">
                    ₹{(Number(item.price || 0) * Number(item.quantity || 1)).toLocaleString("en-IN")}
                  </strong>
                </div>
              ))}
            </div>

            <div className="checkout-coupon">
              <label htmlFor="checkoutCoupon">Have a coupon?</label>
              <div className="coupon-input-row">
                <input id="checkoutCoupon" value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Enter coupon code" />
                <button type="button" onClick={applyCoupon}>Apply</button>
              </div>
              {message && <p className={appliedCoupon ? "coupon-success" : "coupon-message"}>{message}</p>}
              {appliedCoupon && <span className="coupon-applied"><CheckCircle2 size={14} /> PUJA10 applied</span>}
            </div>

            <div className="checkout-price-lines">
              <div><span>Subtotal</span><strong>₹{subtotal.toLocaleString("en-IN")}</strong></div>
              <div><span>Delivery</span><strong>{shipping === 0 ? "FREE" : `₹${shipping}`}</strong></div>
              {discount > 0 && <div className="checkout-discount"><span>Coupon discount</span><strong>-₹{discount.toLocaleString("en-IN")}</strong></div>}
            </div>

            <div className="checkout-grand-total">
              <div><span>Total Amount</span><strong>₹{total.toLocaleString("en-IN")}</strong></div>
              <small>Inclusive of applicable taxes</small>
            </div>

            <button type="submit" className="checkout-primary-btn checkout-submit-btn">
              Place Demo Order <ArrowRight size={18} />
            </button>

            <div className="checkout-trust">
              <span><ShieldCheck size={16} /> Secure checkout</span>
              <span><PackageCheck size={16} /> Quality essentials</span>
            </div>
          </div>

          <div className="checkout-delivery-note">
            <div className="delivery-note-icon"><Truck size={21} /></div>
            <div>
              <strong>Free delivery above ₹999</strong>
              <p>Carefully packed and delivered to your doorstep.</p>
            </div>
          </div>
        </aside>
      </form>

      <div className="checkout-bottom-link">
        <Link to="/shop"><ArrowLeft size={16} /> Continue shopping</Link>
        <span><ShieldCheck size={15} /> Your information is kept private</span>
      </div>
    </div>
  );
}

export default Checkout;
