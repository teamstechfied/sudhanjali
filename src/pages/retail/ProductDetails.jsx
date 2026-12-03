
import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  ShoppingBag,
  Truck,
  ShieldCheck,
  RotateCcw,
  Minus,
  Plus,
  Star,
  CheckCircle2,
  ChevronRight,
  PackageCheck,
  Sparkles,
  ArrowLeft,
} from "lucide-react";


const productData = [
  {
    id: 1,
    name: "Brass Pooja Thali Set",
    category: "Pooja Essentials",
    price: 899,
    oldPrice: 1199,
    rating: 4.9,
    reviews: 128,
    stock: true,
    badge: "Bestseller",
    description:
      "Bring elegance and devotion to your daily rituals with our beautifully crafted traditional brass pooja thali set. Designed to make every prayer special.",
    images: [
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=1000&q=90",
      "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=1000&q=90",
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=1000&q=90",
    ],
    sizes: ["Standard", "Premium", "Large"],
    features: [
      "Traditional handcrafted design",
      "Suitable for daily pooja and festivals",
      "Elegant finish",
      "Easy to clean and maintain",
    ],
    details: [
      ["Material", "Brass"],
      ["Package contents", "1 Pooja Thali Set"],
      ["Category", "Pooja Essentials"],
      ["Country of origin", "India"],
      ["Care", "Clean with a soft dry cloth"],
    ],
  },
  {
    id: 2,
    name: "Handcrafted Brass Diya",
    category: "Diyas & Lamps",
    price: 499,
    oldPrice: 699,
    rating: 4.8,
    reviews: 96,
    stock: true,
    badge: "Popular",
    description:
      "A beautiful traditional brass diya for your daily prayers, festive decorations and special devotional moments.",
    images: [
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=1000&q=90",
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=1000&q=90",
      "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=1000&q=90",
    ],
    sizes: ["Single", "Set of 2", "Set of 4"],
    features: [
      "Traditional brass finish",
      "Ideal for daily worship",
      "Suitable for festive decoration",
      "Easy to maintain",
    ],
    details: [
      ["Material", "Brass"],
      ["Package contents", "Selected diya quantity"],
      ["Category", "Diyas & Lamps"],
      ["Country of origin", "India"],
      ["Care", "Clean with a soft dry cloth"],
    ],
  },
  {
    id: 3,
    name: "Traditional Incense Sticks",
    category: "Incense & Fragrance",
    price: 249,
    oldPrice: 299,
    rating: 4.7,
    reviews: 84,
    stock: true,
    badge: "New",
    description:
      "Add a pleasant fragrance to your prayer space with traditional incense sticks, thoughtfully selected for everyday rituals.",
    images: [
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=1000&q=90",
      "https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?w=1000&q=90",
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=1000&q=90",
    ],
    sizes: ["Small Pack", "Family Pack", "Value Pack"],
    features: [
      "Pleasant fragrance",
      "Suitable for daily pooja",
      "Easy to use",
      "Store in a cool, dry place",
    ],
    details: [
      ["Material", "Incense"],
      ["Package contents", "Selected pack size"],
      ["Category", "Incense & Fragrance"],
      ["Country of origin", "India"],
      ["Storage", "Cool and dry place"],
    ],
  },
  {
    id: 4,
    name: "Decorative Pooja Kalash",
    category: "Pooja Essentials",
    price: 749,
    oldPrice: 999,
    rating: 4.9,
    reviews: 112,
    stock: true,
    badge: "",
    description:
      "A decorative traditional kalash that adds a graceful touch to your pooja room, festive rituals and auspicious occasions.",
    images: [
      "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=1000&q=90",
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=1000&q=90",
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=1000&q=90",
    ],
    sizes: ["Standard", "Premium"],
    features: [
      "Traditional decorative design",
      "Suitable for festive rituals",
      "Elegant appearance",
      "Easy to maintain",
    ],
    details: [
      ["Material", "Decorative metal"],
      ["Package contents", "1 Kalash"],
      ["Category", "Pooja Essentials"],
      ["Country of origin", "India"],
      ["Care", "Clean with a soft cloth"],
    ],
  },
  {
    id: 5,
    name: "Premium Rose Pooja Mala",
    category: "Mala & Beads",
    price: 399,
    oldPrice: 549,
    rating: 4.8,
    reviews: 73,
    stock: true,
    badge: "Trending",
    description:
      "A thoughtfully selected mala for prayer, meditation and devotional use. A graceful addition to your spiritual essentials.",
    images: [
      "https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?w=1000&q=90",
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=1000&q=90",
      "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=1000&q=90",
    ],
    sizes: ["Standard", "Premium"],
    features: [
      "Traditional devotional accessory",
      "Suitable for prayer and meditation",
      "Carefully selected finish",
      "Store safely after use",
    ],
    details: [
      ["Material", "As per selected product"],
      ["Package contents", "1 Mala"],
      ["Category", "Mala & Beads"],
      ["Country of origin", "India"],
      ["Care", "Keep away from moisture"],
    ],
  },
  {
    id: 6,
    name: "Temple Brass Bell",
    category: "Pooja Essentials",
    price: 599,
    oldPrice: 799,
    rating: 4.9,
    reviews: 65,
    stock: true,
    badge: "",
    description:
      "A traditional brass bell for your home temple and daily worship. Its classic design complements any pooja space.",
    images: [
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=1000&q=90",
      "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=1000&q=90",
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=1000&q=90",
    ],
    sizes: ["Small", "Medium", "Large"],
    features: [
      "Traditional design",
      "Suitable for home temples",
      "Decorative finish",
      "Easy to maintain",
    ],
    details: [
      ["Material", "Brass"],
      ["Package contents", "1 Bell"],
      ["Category", "Pooja Essentials"],
      ["Country of origin", "India"],
      ["Care", "Clean with a soft dry cloth"],
    ],
  },
  {
    id: 7,
    name: "Aromatic Sandalwood Dhoop",
    category: "Incense & Fragrance",
    price: 299,
    oldPrice: 399,
    rating: 4.6,
    reviews: 51,
    stock: true,
    badge: "",
    description:
      "Sandalwood fragrance for your prayer space and everyday devotional rituals. A convenient addition to your pooja essentials.",
    images: [
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=1000&q=90",
      "https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?w=1000&q=90",
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=1000&q=90",
    ],
    sizes: ["Small Pack", "Family Pack"],
    features: [
      "Sandalwood fragrance",
      "Suitable for prayer spaces",
      "Easy to use",
      "Store in a cool, dry place",
    ],
    details: [
      ["Material", "Dhoop"],
      ["Package contents", "Selected pack size"],
      ["Category", "Incense & Fragrance"],
      ["Country of origin", "India"],
      ["Storage", "Cool and dry place"],
    ],
  },
  {
    id: 8,
    name: "Festive Brass Diya Pair",
    category: "Diyas & Lamps",
    price: 649,
    oldPrice: 849,
    rating: 4.9,
    reviews: 91,
    stock: true,
    badge: "Limited",
    description:
      "A beautiful pair of traditional brass diyas to brighten your festive celebrations and daily devotional rituals.",
    images: [
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=1000&q=90",
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=1000&q=90",
      "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=1000&q=90",
    ],
    sizes: ["Pair", "Set of 4"],
    features: [
      "Traditional brass finish",
      "Festive decorative design",
      "Suitable for home pooja",
      "Easy to maintain",
    ],
    details: [
      ["Material", "Brass"],
      ["Package contents", "Selected diya quantity"],
      ["Category", "Diyas & Lamps"],
      ["Country of origin", "India"],
      ["Care", "Clean with a soft dry cloth"],
    ],
  },
];

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product =
    productData.find((item) => item.id === Number(id)) || productData[0];

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState("");
  const [deliveryMessage, setDeliveryMessage] = useState("");
  const [activeTab, setActiveTab] = useState("description");
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [cartMessage, setCartMessage] = useState("");

  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  );

  const relatedProducts = productData
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  const addToCart = (buyNow = false) => {
    const cartItem = {
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      size: selectedSize,
      image: product.images[0],
    };

    const existingCart = JSON.parse(
      localStorage.getItem("sudhanjali_cart") || "[]"
    );

    const existingIndex = existingCart.findIndex(
      (item) =>
        item.productId === cartItem.productId &&
        item.size === cartItem.size
    );

    if (existingIndex >= 0) {
      existingCart[existingIndex].quantity += quantity;
    } else {
      existingCart.push(cartItem);
    }

    localStorage.setItem("sudhanjali_cart", JSON.stringify(existingCart));

    if (buyNow) {
      navigate("/cart");
    } else {
      setCartMessage("Product added to your cart successfully!");
      window.setTimeout(() => setCartMessage(""), 2500);
    }
  };

  const checkDelivery = () => {
    if (!/^[1-9][0-9]{5}$/.test(pincode)) {
      setDeliveryMessage("Please enter a valid 6-digit pincode.");
      return;
    }

    setDeliveryMessage(
      "Pincode accepted! Delivery availability will be confirmed at checkout."
    );
  };

  return (
    <main className="product-details-page">
      {/* BREADCRUMB */}
      <div className="pd-breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={14} />
        <Link to="/shop">Shop</Link>
        <ChevronRight size={14} />
        <span>{product.category}</span>
        <ChevronRight size={14} />
        <strong>{product.name}</strong>
      </div>

      {/* PRODUCT MAIN */}
      <section className="pd-main">
        <motion.div
          className="pd-gallery"
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65 }}
        >
          <div className="pd-main-image">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              key={selectedImage}
            />
            {product.badge && (
              <span className="pd-image-badge">{product.badge}</span>
            )}
            <button
              className={`pd-image-wishlist ${
                isWishlisted ? "active" : ""
              }`}
              onClick={() => setIsWishlisted(!isWishlisted)}
              aria-label="Add to wishlist"
            >
              <Heart
                size={21}
                fill={isWishlisted ? "currentColor" : "none"}
              />
            </button>
          </div>

          <div className="pd-thumbnails">
            {product.images.map((image, index) => (
              <button
                key={image}
                className={selectedImage === index ? "active" : ""}
                onClick={() => setSelectedImage(index)}
                aria-label={`View product image ${index + 1}`}
              >
                <img src={image} alt={`${product.name} view ${index + 1}`} />
              </button>
            ))}
          </div>

          <div className="pd-gallery-caption">
            <Sparkles size={15} />
            <span>Thoughtfully selected for your sacred moments</span>
          </div>
        </motion.div>

        <motion.div
          className="pd-information"
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
        >
          <span className="pd-category">{product.category}</span>

          <h1>{product.name}</h1>

          <div className="pd-rating-row">
            <div className="pd-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={15} fill="currentColor" />
              ))}
            </div>
            <strong>{product.rating}</strong>
            <span>{product.reviews} customer reviews</span>
          </div>

          <div className="pd-price-row">
            <strong>{money(product.price)}</strong>
            <del>{money(product.oldPrice)}</del>
            <span>{discount}% OFF</span>
          </div>

          <p className="pd-tax-note">Inclusive of all applicable taxes</p>

          <div className="pd-stock">
            <CheckCircle2 size={16} />
            <span>{product.stock ? "In Stock" : "Currently unavailable"}</span>
          </div>

          <div className="pd-short-description">{product.description}</div>

          <div className="pd-option-block">
            <div className="pd-option-heading">
              <strong>Choose your option</strong>
              <span>{selectedSize}</span>
            </div>
            <div className="pd-size-options">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className={selectedSize === size ? "active" : ""}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="pd-purchase-row">
            <div className="pd-quantity">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={15} />
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>

            <button
              className="pd-add-cart"
              onClick={() => addToCart(false)}
              disabled={!product.stock}
            >
              <ShoppingBag size={18} />
              Add to Cart
            </button>
          </div>

          <button
            className="pd-buy-now"
            onClick={() => addToCart(true)}
            disabled={!product.stock}
          >
            Buy Now
          </button>

          <div className="pd-delivery-box">
            <div className="pd-delivery-title">
              <Truck size={20} />
              <strong>Check delivery availability</strong>
            </div>
            <div className="pd-pincode-input">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="Enter 6-digit pincode"
                value={pincode}
                onChange={(event) => {
                  setPincode(event.target.value.replace(/\D/g, ""));
                  setDeliveryMessage("");
                }}
              />
              <button onClick={checkDelivery}>Check</button>
            </div>
            {deliveryMessage && (
              <p className="pd-delivery-message">{deliveryMessage}</p>
            )}
          </div>

          <div className="pd-assurances">
            <div>
              <Truck size={20} />
              <span>Secure delivery</span>
            </div>
            <div>
              <ShieldCheck size={20} />
              <span>Quality checked</span>
            </div>
            <div>
              <RotateCcw size={20} />
              <span>Easy support</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* PRODUCT INFORMATION TABS */}
      <section className="pd-extra">
        <div className="pd-tab-list">
          <button
            className={activeTab === "description" ? "active" : ""}
            onClick={() => setActiveTab("description")}
          >
            Description
          </button>
          <button
            className={activeTab === "details" ? "active" : ""}
            onClick={() => setActiveTab("details")}
          >
            Product Details
          </button>
          <button
            className={activeTab === "reviews" ? "active" : ""}
            onClick={() => setActiveTab("reviews")}
          >
            Reviews ({product.reviews})
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="pd-tab-content"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === "description" && (
              <div className="pd-description-content">
                <h2>Made for your moments of devotion</h2>
                <p>{product.description}</p>
                <h3>Product highlights</h3>
                <ul>
                  {product.features.map((feature) => (
                    <li key={feature}>
                      <CheckCircle2 size={16} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === "details" && (
              <div className="pd-details-table">
                {product.details.map(([label, value]) => (
                  <div key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="pd-review-content">
                <div className="pd-review-score">
                  <strong>{product.rating}</strong>
                  <div className="pd-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <span>Based on {product.reviews} reviews</span>
                </div>
                <p>
                  Customer reviews will appear here once the review system is
                  connected to the backend.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* RELATED PRODUCTS */}
      <section className="pd-related">
        <div className="pd-related-heading">
          <div>
            <span>YOU MAY ALSO LIKE</span>
            <h2>Complete Your Pooja Collection</h2>
          </div>
          <Link to="/shop">
            View all products <ChevronRight size={17} />
          </Link>
        </div>

        <div className="pd-related-grid">
          {relatedProducts.map((item, index) => (
            <motion.div
              className="pd-related-card"
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <Link to={`/product/${item.id}`}>
                <div className="pd-related-image">
                  <img src={item.images[0]} alt={item.name} />
                </div>
                <div className="pd-related-info">
                  <span>{item.category}</span>
                  <h3>{item.name}</h3>
                  <strong>{money(item.price)}</strong>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEEDBACK TOAST */}
      <AnimatePresence>
        {cartMessage && (
          <motion.div
            className="pd-toast"
            initial={{ opacity: 0, y: 25, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
          >
            <CheckCircle2 size={18} />
            {cartMessage}
            <Link to="/cart">View Cart</Link>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pd-back-link">
        <Link to="/shop">
          <ArrowLeft size={16} /> Continue shopping
        </Link>
      </div>
    </main>
  );
}

export default ProductDetails;
