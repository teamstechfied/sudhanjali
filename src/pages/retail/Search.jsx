
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search as SearchIcon,
  X,
  SlidersHorizontal,
  ArrowUpRight,
  ShoppingBag,
  Sparkles,
  ChevronDown,
  PackageSearch,
} from "lucide-react";
// import "./Search.css";

const products = [
  {
    id: 1,
    name: "Brass Pooja Thali Set",
    category: "Pooja Essentials",
    price: 899,
    oldPrice: 1199,
    image:
      "https://images.unsplash.com/photo-1604608672516-9f6f2e3c1c0f?w=700",
    tag: "Bestseller",
  },
  {
    id: 2,
    name: "Traditional Brass Diya",
    category: "Diyas & Lamps",
    price: 349,
    oldPrice: 499,
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=700",
    tag: "Popular",
  },
  {
    id: 3,
    name: "Premium Incense Sticks",
    category: "Incense & Fragrance",
    price: 199,
    oldPrice: 249,
    image:
      "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=700",
    tag: "New",
  },
  {
    id: 4,
    name: "Decorative Pooja Kalash",
    category: "Pooja Essentials",
    price: 599,
    oldPrice: 799,
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=700",
    tag: "",
  },
  {
    id: 5,
    name: "Spiritual Home Decor",
    category: "Idols & Decor",
    price: 749,
    oldPrice: 999,
    image:
      "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=700",
    tag: "Featured",
  },
  {
    id: 6,
    name: "Festive Pooja Collection",
    category: "Festive Collections",
    price: 1299,
    oldPrice: 1599,
    image:
      "https://images.unsplash.com/photo-1606293926249-edc2c8c9a3e9?w=700",
    tag: "Special",
  },
];

const categories = [
  "All Categories",
  "Pooja Essentials",
  "Diyas & Lamps",
  "Incense & Fragrance",
  "Idols & Decor",
  "Festive Collections",
];

function Search() {
  const [searchParams] = useSearchParams();

  const [query, setQuery] = useState(
    searchParams.get("q") || ""
  );
  const [category, setCategory] = useState("All Categories");
  const [sort, setSort] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesQuery =
        !query.trim() ||
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase());

      const matchesCategory =
        category === "All Categories" ||
        product.category === category;

      return matchesQuery && matchesCategory;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [query, category, sort]);

  const suggestions = [
    "Brass Diya",
    "Pooja Thali",
    "Incense Sticks",
    "Pooja Essentials",
  ];

  const clearSearch = () => setQuery("");

  return (
    <main className="search-page">
      <section className="search-hero">
        <div className="search-hero-pattern" />

        <div className="search-hero-content">
          <span className="search-eyebrow">
            <Sparkles size={15} />
            FIND SOMETHING DIVINE
          </span>

          <h1>
            Search Your <em>Spiritual</em> Essentials
          </h1>

          <p>
            Discover thoughtfully selected pooja essentials
            for your everyday rituals and special celebrations.
          </p>

          <div className="search-main-box">
            <SearchIcon size={22} />
            <input
              type="text"
              placeholder="Search diyas, pooja thali, incense..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") clearSearch();
              }}
            />

            {query && (
              <button
                className="search-clear"
                onClick={clearSearch}
                aria-label="Clear search"
              >
                <X size={19} />
              </button>
            )}

            <button
              className="search-submit"
              onClick={() => {
                document
                  .getElementById("search-results")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Search
            </button>
          </div>

          <div className="search-suggestions">
            <span>Popular:</span>
            {suggestions.map((item) => (
              <button
                key={item}
                onClick={() => setQuery(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="search-results-section" id="search-results">
        <div className="search-results-heading">
          <div>
            <span className="search-section-label">
              EXPLORE OUR COLLECTION
            </span>
            <h2>
              {query.trim() ? "Search Results" : "Discover Products"}
            </h2>
            <p>
              {filteredProducts.length} products found
              {query.trim() ? ` for "${query}"` : " in our collection"}
            </p>
          </div>

          <div className="search-toolbar">
            <button
              className="filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal size={17} />
              Filters
            </button>

            <div className="search-sort">
              <span>Sort by</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
              <ChevronDown size={15} />
            </div>
          </div>
        </div>

        <div className="search-layout">
          <aside
            className={`search-sidebar ${
              showFilters ? "search-sidebar-open" : ""
            }`}
          >
            <div className="search-sidebar-title">
              <h3>Categories</h3>
              <button onClick={() => setCategory("All Categories")}>
                Reset
              </button>
            </div>

            {categories.map((item) => (
              <button
                key={item}
                className={`search-category ${
                  category === item ? "active" : ""
                }`}
                onClick={() => {
                  setCategory(item);
                  setShowFilters(false);
                }}
              >
                <span>{item}</span>
                <ArrowUpRight size={15} />
              </button>
            ))}
          </aside>

          <div className="search-product-area">
            {filteredProducts.length > 0 ? (
              <div className="search-product-grid">
                {filteredProducts.map((product, index) => (
                  <motion.article
                    className="search-product-card"
                    key={product.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06 }}
                  >
                    <Link
                      to={`/product/${product.id}`}
                      className="search-product-image"
                    >
                      <img src={product.image} alt={product.name} />
                      {product.tag && (
                        <span className="search-product-tag">
                          {product.tag}
                        </span>
                      )}
                      <span className="search-product-arrow">
                        <ArrowUpRight size={19} />
                      </span>
                    </Link>

                    <div className="search-product-info">
                      <span>{product.category}</span>
                      <Link to={`/product/${product.id}`}>
                        <h3>{product.name}</h3>
                      </Link>

                      <div className="search-product-bottom">
                        <div className="search-product-price">
                          <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                          <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
                        </div>
                        <Link
                          to={`/product/${product.id}`}
                          className="search-view-btn"
                          aria-label={`View ${product.name}`}
                        >
                          <ShoppingBag size={17} />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            ) : (
              <div className="search-empty">
                <div className="search-empty-icon">
                  <PackageSearch size={35} />
                </div>
                <h3>No products found</h3>
                <p>
                  We couldn't find anything matching "{query}".
                  Try another keyword or explore all categories.
                </p>
                <button
                  onClick={() => {
                    setQuery("");
                    setCategory("All Categories");
                  }}
                >
                  Explore All Products
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="search-bottom-banner">
        <div>
          <span>MADE FOR YOUR SACRED MOMENTS</span>
          <h2>Bring Home the Beauty of Tradition</h2>
          <p>
            Explore our collection and make every prayer feel special.
          </p>
        </div>
        <Link to="/shop">
          Explore Collection <ArrowUpRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Search;
