
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Headphones,
  Star,
  Sparkles,
} from "lucide-react";
// import "./Home.css";

const categories = [
  {
    name: "Pooja Samagri",
    image:
      "https://images.unsplash.com/photo-1604608672516-8c9c7c4e8c0c?w=600",
  },
  {
    name: "Diyas & Lamps",
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600",
  },
  {
    name: "Incense & Dhoop",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600",
  },
  {
    name: "Festival Essentials",
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=600",
  },
];

const products = [
  {
    id: 1,
    name: "Brass Pooja Thali",
    price: 499,
    oldPrice: 699,
    category: "Pooja Essentials",
    image:
      "https://images.unsplash.com/photo-1604608672516-8c9c7c4e8c0c?w=600",
  },
  {
    id: 2,
    name: "Decorative Diya Set",
    price: 299,
    oldPrice: 399,
    category: "Diyas & Lamps",
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600",
  },
  {
    id: 3,
    name: "Premium Incense Sticks",
    price: 149,
    oldPrice: 199,
    category: "Incense",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600",
  },
  {
    id: 4,
    name: "Festival Pooja Kit",
    price: 599,
    oldPrice: 799,
    category: "Festival Essentials",
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=600",
  },
];

function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">
            <Sparkles size={17} /> Bring Home Divine Blessings
          </span>

          <h1>
            Everything You Need
            <br />
            For Your <span>Daily Pooja</span>
          </h1>

          <p>
            Discover carefully selected pooja essentials,
            spiritual products and festival collections
            for your home and family.
          </p>

          <div className="hero-buttons">
            <Link to="/shop" className="primary-btn">
              Shop Now <ArrowRight size={19} />
            </Link>

            <Link to="/categories" className="secondary-btn">
              Explore Categories
            </Link>
          </div>

          <div className="hero-rating">
            <div className="rating-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={17} fill="currentColor" />
              ))}
            </div>
            <span>Making every prayer special</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1604608672516-8c9c7c4e8c0c?w=1000"
            alt="Traditional pooja essentials"
          />
          <div className="hero-image-label">
            <span>Divine Collection</span>
            <strong>Made for Your Devotion</strong>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="home-section categories-section">
        <div className="section-heading">
          <div>
            <span className="section-subtitle">Explore Our Collection</span>
            <h2>Shop By Categories</h2>
            <p>Find everything for your spiritual needs.</p>
          </div>

          <Link to="/categories" className="view-all-link">
            View All <ArrowRight size={18} />
          </Link>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => (
            <Link
              to="/categories"
              className="category-card"
              key={index}
            >
              <div className="category-image">
                <img src={category.image} alt={category.name} />
              </div>
              <h3>{category.name}</h3>
              <span>Explore Collection <ArrowRight size={15} /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="home-section products-section">
        <div className="section-heading">
          <div>
            <span className="section-subtitle">Handpicked For You</span>
            <h2>Featured Products</h2>
            <p>Bring home quality essentials for your daily rituals.</p>
          </div>

          <Link to="/shop" className="view-all-link">
            View All <ArrowRight size={18} />
          </Link>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span className="product-badge">Popular</span>
                <button
                  className="quick-cart"
                  aria-label={`Add ${product.name} to cart`}
                >
                  <ShoppingBag size={19} />
                </button>
              </div>

              <div className="product-info">
                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <div className="product-price">
                  <strong>₹{product.price}</strong>
                  <del>₹{product.oldPrice}</del>
                </div>

                <Link to="/shop" className="product-button">
                  View Product
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="promotion-banner">
        <div>
          <span>Special Collection</span>
          <h2>Make Every Festival More Special</h2>
          <p>
            Explore our collection of pooja essentials
            for every celebration and occasion.
          </p>
          <Link to="/shop" className="promotion-button">
            Explore Collection <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="home-section benefits-section">
        <div className="section-heading centered-heading">
          <div>
            <span className="section-subtitle">The Sudhanjali Promise</span>
            <h2>Why Choose Sudhanjali?</h2>
            <p>We make your shopping experience simple and reliable.</p>
          </div>
        </div>

        <div className="benefits-grid">
          <div className="benefit-card">
            <div><ShieldCheck size={30} /></div>
            <h3>Quality Products</h3>
            <p>Carefully selected products for your everyday pooja.</p>
          </div>

          <div className="benefit-card">
            <div><Truck size={30} /></div>
            <h3>Reliable Delivery</h3>
            <p>Convenient delivery across serviceable locations in India.</p>
          </div>

          <div className="benefit-card">
            <div><ShoppingBag size={30} /></div>
            <h3>Easy Shopping</h3>
            <p>A simple and convenient shopping experience.</p>
          </div>

          <div className="benefit-card">
            <div><Headphones size={30} /></div>
            <h3>Customer Support</h3>
            <p>We're here to help with your shopping queries.</p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div>
          <span>Stay Connected</span>
          <h2>Get Updates From Sudhanjali</h2>
          <p>Subscribe for new collections, offers and updates.</p>
        </div>

        <form
          className="newsletter-form"
          onSubmit={(e) => e.preventDefault()}
        >
          <input type="email" placeholder="Enter your email address" />
          <button type="submit">Subscribe</button>
        </form>
      </section>

    </div>
  );
}

export default Home;
