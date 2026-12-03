
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Flower2,
  Flame,
  Gift,
  ShoppingBag,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { SlidersHorizontal, X, Check } from "lucide-react";


const categories = [
  {
    id: "pooja-essentials",
    number: "01",
    name: "Pooja Essentials",
    subtitle: "Everything for your daily rituals",
    description:
      "Discover thoughtfully selected essentials that bring peace, purity and devotion to your everyday worship.",
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=85",
    count: "Explore the collection",
    featured: true,
  },
  {
    id: "diyas",
    number: "02",
    name: "Diyas & Lamps",
    subtitle: "Let every corner glow",
    description:
      "Traditional lamps and beautiful diyas to illuminate your home and sacred moments.",
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=900&q=85",
    count: "Explore the collection",
  },
  {
    id: "incense",
    number: "03",
    name: "Incense & Fragrance",
    subtitle: "A fragrance of devotion",
    description:
      "Create a calming atmosphere with fragrances that make every prayer feel special.",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85",
    count: "Explore the collection",
  },
  {
    id: "flowers",
    number: "04",
    name: "Flowers & Offerings",
    subtitle: "Little offerings, heartfelt prayers",
    description:
      "Beautiful devotional offerings to make your rituals more meaningful.",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85",
    count: "Explore the collection",
  },
  {
    id: "idols",
    number: "05",
    name: "Idols & Decor",
    subtitle: "Divinity in every detail",
    description:
      "Add a sacred touch to your home with devotional decor and spiritual accents.",
    image:
      "https://images.unsplash.com/photo-1604608672516-6b4f2c4b6a7b?auto=format&fit=crop&w=900&q=85",
    count: "Explore the collection",
  },
  {
    id: "festive",
    number: "06",
    name: "Festive Collections",
    subtitle: "Celebrate every special moment",
    description:
      "Explore curated essentials for festivals, celebrations and auspicious occasions.",
    image:
      "https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?auto=format&fit=crop&w=900&q=85",
    count: "Explore the collection",
  },
];

const highlights = [
  {
    icon: Flower2,
    title: "Thoughtful Selection",
    description: "Products chosen with care for meaningful rituals.",
  },
  {
    icon: Flame,
    title: "Everyday Devotion",
    description: "Essentials for your daily pooja and celebrations.",
  },
  {
    icon: Gift,
    title: "Special Occasions",
    description: "Find something special for every festive moment.",
  },
];

export default function Categories() {
  const [activeCategory, setActiveCategory] = useState("all");
const [filterOpen, setFilterOpen] = useState(false);

const filteredCategories =
  activeCategory === "all"
    ? categories
    : categories.filter((item) => item.id === activeCategory);

  return (
    <main className="categories-page">
      {/* HERO */}
      <section className="categories-hero">
        <div className="categories-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="categories-eyebrow">
              <span /> DISCOVER SUDHANJALI
            </span>

            <h1>
              A collection for
              <br />
              every <em>sacred moment.</em>
            </h1>

            <p>
              From everyday pooja essentials to festive treasures, discover
              beautiful collections that bring tradition closer to home.
            </p>

            <a href="#all-categories" className="categories-hero-btn">
              Explore Categories <ArrowUpRight size={18} />
            </a>

            <div className="categories-hero-note">
              <Sparkles size={16} />
              <span>Rooted in tradition. Chosen with love.</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="categories-hero-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <div className="categories-hero-image">
            <img
              src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=90"
              alt="Warm devotional collection"
            />
          </div>

          <div className="categories-hero-frame" />

          <div className="categories-hero-badge">
            <span>✳</span>
            <strong>MADE WITH</strong>
            <b>DEVOTION</b>
          </div>
        </motion.div>
      </section>

      {/* INTRO STRIP */}
      <section className="categories-intro-strip">
        <div>
          <span>OUR COLLECTIONS</span>
          <h2>Find what makes your rituals special.</h2>
        </div>
        <p>
          Explore our thoughtfully organised categories and find the
          essentials for your home, prayers and celebrations.
        </p>
      </section>

      {/* ALL CATEGORIES */}
     
<section className="categories-main" id="all-categories">
  <div className="categories-section-heading">
    <span className="categories-eyebrow">
      <span /> SHOP BY CATEGORY <span />
    </span>
    <h2>
      Explore our <em>collections.</em>
    </h2>
    <p>
      A little something for every prayer, every tradition and every
      beautiful occasion.
    </p>
  </div>

  <div className="categories-filter-mobile">
    <button onClick={() => setFilterOpen(!filterOpen)}>
      <SlidersHorizontal size={18} />
      Filters
      <span>{activeCategory === "all" ? "All" : "1 selected"}</span>
    </button>
  </div>

  <div className="categories-content-layout">
    <aside
      className={`categories-sidebar ${
        filterOpen ? "categories-sidebar-open" : ""
      }`}
    >
      <div className="categories-sidebar-heading">
        <div>
          <span>REFINE YOUR SEARCH</span>
          <h3>Categories</h3>
        </div>

        <button
          className="categories-sidebar-close"
          onClick={() => setFilterOpen(false)}
          aria-label="Close filters"
        >
          <X size={20} />
        </button>
      </div>

      <div className="categories-filter-group">
        <h4>Shop by category</h4>

        <button
          className={`categories-filter-option ${
            activeCategory === "all" ? "active" : ""
          }`}
          onClick={() => {
            setActiveCategory("all");
            setFilterOpen(false);
          }}
        >
          <span className="categories-checkbox">
            {activeCategory === "all" && <Check size={13} />}
          </span>
          <span>All Categories</span>
          <small>{categories.length}</small>
        </button>

        {categories.map((item) => (
          <button
            key={item.id}
            className={`categories-filter-option ${
              activeCategory === item.id ? "active" : ""
            }`}
            onClick={() => {
              setActiveCategory(item.id);
              setFilterOpen(false);
            }}
          >
            <span className="categories-checkbox">
              {activeCategory === item.id && <Check size={13} />}
            </span>
            <span>{item.name}</span>
          </button>
        ))}
      </div>

      <div className="categories-sidebar-note">
        <Sparkles size={19} />
        <p>
          Thoughtfully selected essentials for your everyday
          rituals and special celebrations.
        </p>
      </div>

      <button
        className="categories-reset-btn"
        onClick={() => {
          setActiveCategory("all");
          setFilterOpen(false);
        }}
      >
        Clear All Filters
      </button>
    </aside>

    <div className="categories-results">
      <div className="categories-results-top">
        <p>
          Showing <strong>{filteredCategories.length}</strong> of{" "}
          <strong>{categories.length}</strong> collections
        </p>

        {activeCategory !== "all" && (
          <button onClick={() => setActiveCategory("all")}>
            Clear filter <X size={14} />
          </button>
        )}
      </div>

      <div className="categories-grid">
        {filteredCategories.map((category, index) => (
          <motion.article
            className={`category-card ${
              category.featured ? "category-card-featured" : ""
            }`}
            key={category.id}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
          >
            <Link
              to={`/shop?category=${category.id}`}
              className="category-card-link"
            >
              <div className="category-card-image">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                />
                <span className="category-number">{category.number}</span>
                <span className="category-card-arrow">
                  <ArrowUpRight size={22} />
                </span>
              </div>

              <div className="category-card-content">
                <span className="category-card-subtitle">
                  {category.subtitle}
                </span>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <span className="category-explore">
                  {category.count} <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>
    </div>
  </div>
</section>


      {/* HIGHLIGHTS */}
      <section className="categories-highlights">
        <div className="categories-section-heading">
          <span className="categories-eyebrow">
            <span /> THE SUDHANJALI TOUCH <span />
          </span>
          <h2>
            Made for moments <em>that matter.</em>
          </h2>
        </div>

        <div className="categories-highlight-grid">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="categories-highlight-card"
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
              >
                <div className="categories-highlight-icon">
                  <Icon size={27} strokeWidth={1.5} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="categories-cta">
        <div className="categories-cta-decoration">ॐ</div>
        <div className="categories-cta-icon">
          <ShoppingBag size={28} />
        </div>
        <span>YOUR SACRED JOURNEY STARTS HERE</span>
        <h2>
          Bring a little more <em>divinity</em> home.
        </h2>
        <p>
          Explore our collections and find something meaningful for your
          everyday rituals.
        </p>
        <Link to="/shop" className="categories-cta-btn">
          Shop All Products <ArrowUpRight size={18} />
        </Link>
      </section>
    </main>
  );
}
