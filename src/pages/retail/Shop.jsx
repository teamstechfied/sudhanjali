
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  Heart,
  ShoppingBag,
  ArrowUpRight,
  Sparkles,
  Star,
  X,
  Check,
  SlidersHorizontal as FilterIcon,
} from "lucide-react";


const products = [
  {
    id: 1,
    name: "Brass Pooja Thali Set",
    category: "Pooja Essentials",
    price: 899,
    oldPrice: 1199,
    rating: 4.9,
    reviews: 128,
    badge: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=900&q=85",
  },
  {
    id: 2,
    name: "Handcrafted Brass Diya",
    category: "Diyas & Lamps",
    price: 499,
    oldPrice: 699,
    rating: 4.8,
    reviews: 96,
    badge: "Popular",
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=900&q=85",
  },
  {
    id: 3,
    name: "Traditional Incense Sticks",
    category: "Incense & Fragrance",
    price: 249,
    oldPrice: 299,
    rating: 4.7,
    reviews: 84,
    badge: "New",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=900&q=85",
  },
  {
    id: 4,
    name: "Decorative Pooja Kalash",
    category: "Pooja Essentials",
    price: 749,
    oldPrice: 999,
    rating: 4.9,
    reviews: 112,
    badge: "",
    image:
      "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=900&q=85",
  },
  {
    id: 5,
    name: "Premium Rose Pooja Mala",
    category: "Mala & Beads",
    price: 399,
    oldPrice: 549,
    rating: 4.8,
    reviews: 73,
    badge: "Trending",
    image:
      "https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?w=900&q=85",
  },
  {
    id: 6,
    name: "Temple Brass Bell",
    category: "Pooja Essentials",
    price: 599,
    oldPrice: 799,
    rating: 4.9,
    reviews: 65,
    badge: "",
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=900&q=85",
  },
  {
    id: 7,
    name: "Aromatic Sandalwood Dhoop",
    category: "Incense & Fragrance",
    price: 299,
    oldPrice: 399,
    rating: 4.6,
    reviews: 51,
    badge: "",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=900&q=85",
  },
  {
    id: 8,
    name: "Festive Brass Diya Pair",
    category: "Diyas & Lamps",
    price: 649,
    oldPrice: 849,
    rating: 4.9,
    reviews: 91,
    badge: "Limited",
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=900&q=85",
  },
];

const categories = [
  "All Products",
  "Pooja Essentials",
  "Diyas & Lamps",
  "Incense & Fragrance",
  "Mala & Beads",
];

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

function Shop() {
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(2000);
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [addedProduct, setAddedProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory !== "All Products") {
      result = result.filter(
        (product) => product.category === activeCategory
      );
    }

    if (searchTerm.trim()) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    result = result.filter((product) => product.price <= maxPrice);

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [activeCategory, searchTerm, sortBy, maxPrice]);

  const toggleWishlist = (id) => {
    setWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const addToCart = (product) => {
    setCart((previous) => [...previous, product]);
    setAddedProduct(product.id);
    window.setTimeout(() => setAddedProduct(null), 1500);
  };

  const clearFilters = () => {
    setActiveCategory("All Products");
    setSearchTerm("");
    setMaxPrice(2000);
    setSortBy("featured");
  };

  return (
    <main className="shop-page">
      {/* SHOP HERO */}
      <section className="shop-hero">
        <div className="shop-hero-pattern" />

        <motion.div
          className="shop-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="shop-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Shop All</span>
          </div>

          <motion.div
            className="shop-hero-tag"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Sparkles size={15} />
            <span>THE SACRED COLLECTION</span>
          </motion.div>

          <h1>
            Bring Home
            <br />
            <span>Divine Blessings.</span>
          </h1>

          <p>
            Thoughtfully selected pooja essentials to make every prayer,
            every ritual and every celebration special.
          </p>

          <div className="shop-hero-stats">
            <div>
              <strong>100+</strong>
              <span>Sacred essentials</span>
            </div>
            <i />
            <div>
              <strong>Quality</strong>
              <span>Chosen with care</span>
            </div>
            <i />
            <div>
              <strong>Pure</strong>
              <span>Devotion in every detail</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="shop-hero-visual"
          initial={{ opacity: 0, x: 55, scale: 0.92 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.15 }}
        >
          <div className="shop-hero-orbit orbit-one" />
          <div className="shop-hero-orbit orbit-two" />
          <div className="shop-hero-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=1000&q=90"
              alt="Traditional Indian pooja essentials"
            />
          </div>
          <motion.div
            className="shop-floating-note"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles size={17} />
            <span>Made for your moments of devotion</span>
          </motion.div>
        </motion.div>
      </section>

      {/* COLLECTION INTRO */}
      <section className="shop-intro">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <span className="shop-eyebrow">EXPLORE OUR COLLECTION</span>
          <h2>
            Everything Your
            <span> Pooja Needs</span>
          </h2>
          <p>
            From everyday worship to special occasions, discover products
            that bring warmth and devotion into your home.
          </p>
        </motion.div>
      </section>

      {/* CATEGORY FILTERS */}
      <section className="shop-catalog">
        <div className="shop-category-row">
          <div className="shop-category-list">
            {categories.map((category) => (
              <button
                key={category}
                className={`shop-category-chip ${
                  activeCategory === category ? "active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* TOOLBAR */}
        <div className="shop-toolbar">
          <div className="shop-result-count">
            <span className="result-number">
              {filteredProducts.length.toString().padStart(2, "0")}
            </span>
            <span>Products to explore</span>
          </div>

          <div className="shop-toolbar-actions">
            <label className="shop-search">
              <Search size={18} />
              <input
                type="search"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
              {searchTerm && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchTerm("")}
                >
                  <X size={16} />
                </button>
              )}
            </label>

            <button
              className={`shop-filter-toggle ${showFilters ? "selected" : ""}`}
              onClick={() => setShowFilters(!showFilters)}
            >
              <FilterIcon size={17} />
              Filters
              <ChevronDown size={15} />
            </button>

            <label className="shop-sort">
              <span>Sort by</span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </label>
          </div>
        </div>

        {/* FILTER PANEL */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              className="shop-filter-panel"
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="filter-price">
                <div className="filter-price-heading">
                  <strong>Maximum price</strong>
                  <span>{formatPrice(maxPrice)}</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="2000"
                  step="100"
                  value={maxPrice}
                  onChange={(event) =>
                    setMaxPrice(Number(event.target.value))
                  }
                />
                <div className="filter-price-range">
                  <span>₹200</span>
                  <span>₹2,000+</span>
                </div>
              </div>

              <button className="clear-filter-btn" onClick={clearFilters}>
                <X size={15} />
                Clear all filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* PRODUCT GRID */}
        <motion.div
          className="shop-product-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.article
                className="shop-product-card"
                key={product.id}
                variants={cardVariants}
                layout
                exit={{ opacity: 0, scale: 0.92 }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="shop-product-image">
                  <img src={product.image} alt={product.name} />

                  {product.badge && (
                    <span className="shop-product-badge">
                      {product.badge}
                    </span>
                  )}

                  <button
                    className={`shop-wishlist ${
                      wishlist.includes(product.id) ? "wishlisted" : ""
                    }`}
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                  >
                    <Heart
                      size={18}
                      fill={
                        wishlist.includes(product.id)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>

                  <button
                    className="shop-quick-view"
                    onClick={() => addToCart(product)}
                  >
                    <ShoppingBag size={16} />
                    Quick add
                  </button>
                </div>

                <div className="shop-product-details">
                  <span className="shop-product-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <div className="shop-product-rating">
                    <Star size={14} fill="currentColor" />
                    <strong>{product.rating}</strong>
                    <span>({product.reviews} reviews)</span>
                  </div>

                  <div className="shop-product-bottom">
                    <div className="shop-product-pricing">
                      <strong>{formatPrice(product.price)}</strong>
                      <del>{formatPrice(product.oldPrice)}</del>
                    </div>

                    <button
                      className={`shop-add-button ${
                        addedProduct === product.id ? "added" : ""
                      }`}
                      onClick={() => addToCart(product)}
                      aria-label={`Add ${product.name} to cart`}
                    >
                      {addedProduct === product.id ? (
                        <Check size={19} />
                      ) : (
                        <ShoppingBag size={19} />
                      )}
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <motion.div
            className="shop-empty-state"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Search size={35} />
            <h3>No products found</h3>
            <p>Try another search or clear your filters.</p>
            <button onClick={clearFilters}>Clear filters</button>
          </motion.div>
        )}

        <div className="shop-bottom-note">
          <span />
          <p>You have explored our featured collection</p>
          <span />
        </div>
      </section>

      {/* PROMOTIONAL BANNER */}
      <motion.section
        className="shop-promo"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <div className="shop-promo-decoration">ॐ</div>
        <div className="shop-promo-content">
          <span>MAKE EVERY MOMENT SACRED</span>
          <h2>A little devotion. A lot of blessings.</h2>
          <p>
            Find thoughtful essentials for your daily rituals and festive
            celebrations.
          </p>
          <Link to="/" className="shop-promo-link">
            Explore Sudhanjali <ArrowUpRight size={17} />
          </Link>
        </div>
        <Sparkles className="promo-sparkle sparkle-a" size={25} />
        <Sparkles className="promo-sparkle sparkle-b" size={17} />
      </motion.section>

      {/* CART STATUS */}
      <AnimatePresence>
        {cart.length > 0 && (
          <motion.div
            className="shop-cart-toast"
            initial={{ opacity: 0, y: 30, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
          >
            <Check size={17} />
            <span>{cart.length} item(s) added in this session</span>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default Shop;
