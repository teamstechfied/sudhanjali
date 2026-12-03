
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Truck,
  Tag,
  Gift,
  ShoppingBasket,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
// import "./Cart.css";

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const Cart = () => {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    const savedCart = JSON.parse(
      localStorage.getItem("sudhanjali_cart") || "[]"
    );
    setCartItems(savedCart);
  }, []);

  const saveCart = (updatedItems) => {
    setCartItems(updatedItems);
    localStorage.setItem("sudhanjali_cart", JSON.stringify(updatedItems));
  };

  const increaseQuantity = (productId, size) => {
    const updated = cartItems.map((item) =>
      item.productId === productId && item.size === size
        ? { ...item, quantity: Math.min(10, item.quantity + 1) }
        : item
    );
    saveCart(updated);
  };

  const decreaseQuantity = (productId, size) => {
    const updated = cartItems.map((item) =>
      item.productId === productId && item.size === size
        ? { ...item, quantity: Math.max(1, item.quantity - 1) }
        : item
    );
    saveCart(updated);
  };

  const removeItem = (productId, size) => {
    const updated = cartItems.filter(
      (item) => !(item.productId === productId && item.size === size)
    );
    saveCart(updated);
    setDiscount(0);
    setAppliedCoupon("");
    setCouponMessage("");
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 60;
  const total = Math.max(0, subtotal + shipping - discount);
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();

    if (!code) {
      setCouponMessage("Please enter a coupon code.");
      return;
    }

    if (appliedCoupon) {
      setCouponMessage("A coupon is already applied.");
      return;
    }

    if (code === "PUJA10") {
      if (subtotal < 499) {
        setCouponMessage("Minimum order value for this coupon is ₹499.");
        return;
      }

      const couponDiscount = Math.round(subtotal * 0.1);
      setDiscount(couponDiscount);
      setAppliedCoupon(code);
      setCouponMessage(`Congratulations! ${money(couponDiscount)} saved.`);
    } else {
      setCouponMessage("Invalid coupon code. Please try again.");
    }
  };

  const removeCoupon = () => {
    setDiscount(0);
    setAppliedCoupon("");
    setCoupon("");
    setCouponMessage("Coupon removed.");
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    navigate("/checkout");
  };

  return (
    <main className="cart-page">
      {/* HERO HEADER */}
      <section className="cart-hero">
        <div className="cart-hero-pattern" />
        <motion.div
          className="cart-hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <span>
            <Sparkles size={14} /> YOUR SHOPPING BAG
          </span>
          <h1>
            Your Sacred <em>Collection</em>
          </h1>
          <p>
            A little more devotion, a little more happiness. Review your
            selected essentials below.
          </p>
          <div className="cart-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <strong>Shopping Cart</strong>
          </div>
        </motion.div>
      </section>

      <section className="cart-container">
        {cartItems.length > 0 ? (
          <div className="cart-layout">
            {/* CART ITEMS */}
            <div className="cart-left">
              <div className="cart-section-heading">
                <div>
                  <span>YOUR SELECTION</span>
                  <h2>Shopping Cart</h2>
                </div>
                <span className="cart-count">{totalItems} Items</span>
              </div>

              <div className="cart-items-list">
                <AnimatePresence initial={false}>
                  {cartItems.map((item, index) => (
                    <motion.article
                      className="cart-item"
                      key={`${item.productId}-${item.size}`}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -40, height: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.04 }}
                    >
                      <Link
                        to={`/product/${item.productId}`}
                        className="cart-item-image"
                      >
                        <img src={item.image} alt={item.name} />
                      </Link>

                      <div className="cart-item-info">
                        <span className="cart-item-category">
                          POОJA ESSENTIALS
                        </span>
                        <Link
                          to={`/product/${item.productId}`}
                          className="cart-item-name"
                        >
                          {item.name}
                        </Link>
                        <p className="cart-item-size">
                          Option: <strong>{item.size}</strong>
                        </p>

                        <div className="cart-item-mobile-price">
                          {money(item.price)}
                        </div>

                        <div className="cart-item-bottom">
                          <div className="cart-quantity">
                            <button
                              onClick={() =>
                                decreaseQuantity(item.productId, item.size)
                              }
                              aria-label="Decrease quantity"
                            >
                              <Minus size={14} />
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              onClick={() =>
                                increaseQuantity(item.productId, item.size)
                              }
                              aria-label="Increase quantity"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          <button
                            className="cart-remove"
                            onClick={() =>
                              removeItem(item.productId, item.size)
                            }
                          >
                            <Trash2 size={14} />
                            Remove
                          </button>
                        </div>
                      </div>

                      <div className="cart-item-price">
                        <strong>{money(item.price * item.quantity)}</strong>
                        <span>{money(item.price)} / item</span>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </div>

              <div className="cart-continue">
                <Link to="/shop">
                  <ArrowLeft size={16} />
                  Continue Shopping
                </Link>
              </div>

              {/* COUPON */}
              <div className="cart-coupon">
                <div className="cart-coupon-heading">
                  <div className="cart-coupon-icon">
                    <Gift size={21} />
                  </div>
                  <div>
                    <h3>Have a special coupon?</h3>
                    <p>Apply a code and enjoy savings on your order.</p>
                  </div>
                </div>

                <div className="cart-coupon-input">
                  <input
                    type="text"
                    placeholder="Enter coupon code"
                    value={coupon}
                    onChange={(event) => setCoupon(event.target.value)}
                    disabled={!!appliedCoupon}
                  />
                  {appliedCoupon ? (
                    <button onClick={removeCoupon}>Remove</button>
                  ) : (
                    <button onClick={applyCoupon}>Apply Code</button>
                  )}
                </div>

                {couponMessage && (
                  <p className="cart-coupon-message">
                    {couponMessage}
                  </p>
                )}

                <span className="cart-coupon-hint">
                  Try code: <strong>PUJA10</strong> for 10% off on orders above
                  ₹499.
                </span>
              </div>
            </div>

            {/* ORDER SUMMARY */}
            <aside className="cart-summary">
              <div className="cart-summary-heading">
                <span>YOUR ORDER</span>
                <h2>Order Summary</h2>
              </div>

              <div className="cart-summary-lines">
                <div>
                  <span>Subtotal ({totalItems} items)</span>
                  <strong>{money(subtotal)}</strong>
                </div>
                <div>
                  <span>Shipping Charges</span>
                  <strong className={shipping === 0 ? "free-shipping" : ""}>
                    {shipping === 0 ? "FREE" : money(shipping)}
                  </strong>
                </div>

                {discount > 0 && (
                  <div className="cart-discount-line">
                    <span>Coupon Discount</span>
                    <strong>- {money(discount)}</strong>
                  </div>
                )}
              </div>

              <div className="cart-free-shipping">
                <Truck size={18} />
                {subtotal >= 999 ? (
                  <span>You have unlocked free shipping!</span>
                ) : (
                  <span>
                    Add {money(999 - subtotal)} more for free shipping.
                  </span>
                )}
              </div>

              <div className="cart-total">
                <span>Total Amount</span>
                <strong>{money(total)}</strong>
              </div>

              <p className="cart-tax-note">
                Inclusive of applicable taxes. Final charges are confirmed at
                checkout.
              </p>

              <button className="cart-checkout-btn" onClick={handleCheckout}>
                Proceed to Checkout
                <ArrowRight size={18} />
              </button>

              <div className="cart-secure-note">
                <ShieldCheck size={17} />
                <span>Safe & Secure Shopping</span>
              </div>

              <div className="cart-summary-benefits">
                <div>
                  <PackageCheck size={18} />
                  <span>Quality checked products</span>
                </div>
                <div>
                  <Truck size={18} />
                  <span>Reliable delivery support</span>
                </div>
                <div>
                  <ShieldCheck size={18} />
                  <span>Secure checkout experience</span>
                </div>
              </div>
            </aside>
          </div>
        ) : (
          /* EMPTY CART */
          <motion.div
            className="cart-empty"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="cart-empty-icon">
              <ShoppingBasket size={48} strokeWidth={1.3} />
              <span>
                <Sparkles size={17} />
              </span>
            </div>
            <span className="cart-empty-label">YOUR BAG IS WAITING</span>
            <h2>Your cart is feeling a little empty</h2>
            <p>
              Discover beautiful pooja essentials and bring more warmth to
              your sacred moments.
            </p>
            <Link to="/shop" className="cart-empty-btn">
              Explore Collection <ArrowRight size={17} />
            </Link>
            <Link to="/" className="cart-empty-home">
              Back to Home
            </Link>
          </motion.div>
        )}
      </section>

      {/* BOTTOM TRUST STRIP */}
      <section className="cart-trust-strip">
        <div>
          <ShieldCheck size={23} />
          <span>Secure Shopping</span>
        </div>
        <div>
          <Truck size={23} />
          <span>Reliable Delivery</span>
        </div>
        <div>
          <CheckCircle2 size={23} />
          <span>Quality Assured</span>
        </div>
      </section>
    </main>
  );
};

export default Cart;
