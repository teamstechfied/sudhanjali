
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  CalendarDays,
  Clock3,
  BookOpen,
  Sparkles,
  X,
} from "lucide-react";
// import "./Blog.css";

const blogPosts = [
  {
    id: 1,
    slug: "daily-pooja-essentials",
    category: "Pooja Rituals",
    title: "Creating a Peaceful Space for Your Daily Pooja",
    excerpt:
      "A simple guide to preparing your home mandir and choosing the essentials that make everyday worship feel special.",
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=85",
    date: "December 01, 2026",
    readTime: "5 min read",
    featured: true,
  },
  {
    id: 2,
    slug: "meaning-of-lighting-diya",
    category: "Traditions",
    title: "The Meaning Behind Lighting a Diya",
    excerpt:
      "Discover the symbolism of light in Indian traditions and why lighting a diya is part of daily prayers.",
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=800&q=85",
    date: "November 25, 2026",
    readTime: "4 min read",
  },
  {
    id: 3,
    slug: "choosing-incense-for-home",
    category: "Devotional Living",
    title: "How to Choose the Right Incense for Your Home",
    excerpt:
      "Explore different fragrance options and learn how to create a calm atmosphere for prayer and meditation.",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=85",
    date: "November 20, 2026",
    readTime: "6 min read",
  },
  {
    id: 4,
    slug: "festival-pooja-preparation",
    category: "Festival Guides",
    title: "A Thoughtful Checklist for Festival Pooja Preparation",
    excerpt:
      "Prepare for your celebrations with a practical checklist of pooja essentials, offerings and decorations.",
    image:
      "https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?auto=format&fit=crop&w=800&q=85",
    date: "November 15, 2026",
    readTime: "5 min read",
  },
  {
    id: 5,
    slug: "keeping-your-mandir-organised",
    category: "Devotional Living",
    title: "Simple Ways to Keep Your Home Mandir Organised",
    excerpt:
      "Small, thoughtful ideas to keep your prayer space clean, organised and welcoming every day.",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=85",
    date: "November 08, 2026",
    readTime: "3 min read",
  },
  {
    id: 6,
    slug: "understanding-pooja-offerings",
    category: "Pooja Rituals",
    title: "Understanding Common Offerings Used in Pooja",
    excerpt:
      "A beginner-friendly introduction to common offerings and their place in traditional worship.",
    image:
      "https://images.unsplash.com/photo-1604608672516-9f6f2e3c1c0f?auto=format&fit=crop&w=800&q=85",
    date: "November 02, 2026",
    readTime: "4 min read",
  },
];

const blogCategories = [
  "All Articles",
  "Pooja Rituals",
  "Festival Guides",
  "Traditions",
  "Devotional Living",
];

function Blog() {
  const [activeCategory, setActiveCategory] = useState("All Articles");
  const [search, setSearch] = useState("");

  const featuredPost = blogPosts.find((post) => post.featured);

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory =
        activeCategory === "All Articles" ||
        post.category === activeCategory;

      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        !searchText ||
        post.title.toLowerCase().includes(searchText) ||
        post.excerpt.toLowerCase().includes(searchText) ||
        post.category.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch && !post.featured;
    });
  }, [activeCategory, search]);

  return (
    <main className="sud-blog">
      {/* HERO */}
      <section className="blog-hero">
        <div className="blog-hero-decoration blog-hero-decoration-one">ॐ</div>
        <div className="blog-hero-decoration blog-hero-decoration-two">✳</div>

        <div className="blog-hero-inner">
          <motion.div
            className="blog-hero-copy"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="blog-eyebrow">
              <Sparkles size={15} />
              THE SUDHANJALI JOURNAL
            </span>

            <h1>
              Stories of faith,
              <br />
              <em>tradition & devotion.</em>
            </h1>

            <p>
              Explore thoughtful reads, festival inspiration and timeless
              traditions that bring meaning to your everyday rituals.
            </p>

            <a href="#latest-articles" className="blog-hero-button">
              Explore Articles <ArrowUpRight size={18} />
            </a>
          </motion.div>

          <motion.div
            className="blog-hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <img
              src={featuredPost.image}
              alt={featuredPost.title}
            />
            <div className="blog-hero-image-caption">
              <span>THE ART OF EVERYDAY WORSHIP</span>
              <strong>Tradition lives in little moments.</strong>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRO */}
      <section className="blog-intro">
        <div>
          <span>INSPIRE YOUR EVERYDAY</span>
          <h2>A little knowledge. A little inspiration.</h2>
        </div>
        <p>
          From understanding rituals to preparing for festive occasions,
          discover ideas that make your spiritual journey more meaningful.
        </p>
      </section>

      {/* FEATURED ARTICLE */}
      <section className="blog-featured-section">
        <div className="blog-section-heading">
          <span className="blog-section-label">EDITOR'S PICK</span>
          <h2>Worth a <em>read.</em></h2>
        </div>

        <article className="blog-featured-card">
          <Link
            to={`/blog/${featuredPost.slug}`}
            className="blog-featured-image"
          >
            <img src={featuredPost.image} alt={featuredPost.title} />
            <span>FEATURED STORY</span>
          </Link>

          <div className="blog-featured-content">
            <span className="blog-post-category">
              {featuredPost.category}
            </span>
            <h3>{featuredPost.title}</h3>
            <p>{featuredPost.excerpt}</p>

            <div className="blog-post-meta">
              <span><CalendarDays size={15} /> {featuredPost.date}</span>
              <span><Clock3 size={15} /> {featuredPost.readTime}</span>
            </div>

            <Link
              to={`/blog/${featuredPost.slug}`}
              className="blog-read-link"
            >
              Read Full Story <ArrowRight size={17} />
            </Link>
          </div>
        </article>
      </section>

      {/* LATEST ARTICLES */}
      <section className="blog-latest-section" id="latest-articles">
        <div className="blog-latest-heading">
          <div className="blog-section-heading">
            <span className="blog-section-label">FROM OUR JOURNAL</span>
            <h2>Latest <em>articles.</em></h2>
            <p>Ideas, guides and stories for a more meaningful everyday.</p>
          </div>

          <div className="blog-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}
          </div>
        </div>

        <div className="blog-category-list">
          {blogCategories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredPosts.length > 0 ? (
          <div className="blog-card-grid">
            {filteredPosts.map((post, index) => (
              <motion.article
                className="blog-card"
                key={post.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
              >
                <Link
                  to={`/blog/${post.slug}`}
                  className="blog-card-image"
                >
                  <img src={post.image} alt={post.title} loading="lazy" />
                  <span className="blog-card-image-arrow">
                    <ArrowUpRight size={20} />
                  </span>
                </Link>

                <div className="blog-card-content">
                  <span className="blog-post-category">{post.category}</span>

                  <Link to={`/blog/${post.slug}`}>
                    <h3>{post.title}</h3>
                  </Link>

                  <p>{post.excerpt}</p>

                  <div className="blog-post-meta">
                    <span><CalendarDays size={14} /> {post.date}</span>
                    <span><Clock3 size={14} /> {post.readTime}</span>
                  </div>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="blog-card-read"
                  >
                    Read Article <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="blog-empty">
            <BookOpen size={35} />
            <h3>No articles found</h3>
            <p>Try another search term or choose a different category.</p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All Articles");
              }}
            >
              View All Articles
            </button>
          </div>
        )}
      </section>

      {/* BOTTOM CTA */}
      <section className="blog-cta">
        <div className="blog-cta-symbol">ॐ</div>
        <span>KEEP DISCOVERING</span>
        <h2>
          Let tradition be a part of <em>every day.</em>
        </h2>
        <p>
          Explore pooja essentials thoughtfully selected for your sacred
          moments and celebrations.
        </p>
        <Link to="/shop">
          Explore Our Collection <ArrowUpRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Blog;

