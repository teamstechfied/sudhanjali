
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Flower2,
  Heart,
  Leaf,
  Sparkles,
  Star,
  Sun,
  HandHeart,
  ShieldCheck,
  PackageCheck,
} from "lucide-react";


const values = [
  {
    icon: <Flower2 size={25} />,
    title: "Rooted in Tradition",
    description:
      "We celebrate the beauty of Indian rituals and make everyday spiritual practices feel special.",
  },
  {
    icon: <Heart size={25} />,
    title: "Made with Care",
    description:
      "Every product is presented with thought and care, keeping your pooja experience in mind.",
  },
  {
    icon: <Leaf size={25} />,
    title: "Mindful Choices",
    description:
      "We aim to bring you thoughtful essentials that add warmth and meaning to your sacred moments.",
  },
  {
    icon: <ShieldCheck size={25} />,
    title: "A Trustful Experience",
    description:
      "Clear product information, a smooth shopping journey and customer-first support matter to us.",
  },
];

const promises = [
  {
    number: "01",
    title: "For everyday rituals",
    description: "Pooja essentials for your daily prayers and home mandir.",
  },
  {
    number: "02",
    title: "For festive moments",
    description: "Thoughtful picks for festivals, celebrations and special occasions.",
  },
  {
    number: "03",
    title: "For every home",
    description: "A convenient place to explore essentials for your spiritual needs.",
  },
];

function About() {
  return (
    <main className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1100&q=90"
            alt="Warm devotional diya and flowers"
          />
        </div>
        <div className="about-hero-overlay" />

        <motion.div
          className="about-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="about-eyebrow">
            <span /> OUR STORY <span />
          </span>
          <h1>
            Where faith meets
            <em> everyday living.</em>
          </h1>
          <p>
            Bringing the beauty of tradition closer to your home, one sacred
            moment at a time.
          </p>
          <div className="about-hero-actions">
            <Link to="/shop" className="about-btn about-btn-gold">
              Explore Our Collection <ArrowUpRight size={18} />
            </Link>
            <a href="#our-story" className="about-text-link">
              Discover our story <ArrowRight size={17} />
            </a>
          </div>
        </motion.div>

        <div className="about-hero-bottom">
          <span>TRADITION</span>
          <i />
          <span>DEVOTION</span>
          <i />
          <span>TOGETHERNESS</span>
        </div>
        <div className="about-hero-side-note">A LITTLE MORE DIVINE, EVERY DAY</div>
      </section>

      {/* INTRO */}
      <section className="about-intro section-padding" id="our-story">
        <motion.div
          className="about-intro-image-wrap"
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="about-intro-image">
            <img
              src="https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1000&q=85"
              alt="Traditional Indian festive decoration"
              loading="lazy"
            />
          </div>
          <div className="about-image-stamp">
            <Flower2 size={25} />
            <span>Rooted in</span>
            <strong>Devotion</strong>
          </div>
          <div className="about-image-caption">THE BEAUTY OF OUR TRADITIONS</div>
        </motion.div>

        <motion.div
          className="about-intro-content"
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="about-section-label">A NOTE FROM OUR HEART</span>
          <h2>
            A little devotion can make
            <em> every day beautiful.</em>
          </h2>
          <div className="about-gold-line" />
          <p>
            At Sudhanjali, we believe that spirituality lives in the little
            things — the diya lit at sunrise, the flowers offered with love,
            and the quiet moments spent in prayer.
          </p>
          <p>
            Our purpose is to make exploring pooja essentials convenient and
            meaningful. From everyday worship to festive celebrations, we want
            to help you find products that bring warmth to your rituals and
            your home.
          </p>
          <p>
            Sudhanjali is a space inspired by faith, culture and the joy of
            keeping traditions alive.
          </p>
          <Link to="/shop" className="about-underlined-link">
            Explore Sudhanjali <ArrowUpRight size={18} />
          </Link>
        </motion.div>
      </section>

      {/* QUOTE BANNER */}
      <section className="about-quote">
        <div className="about-quote-pattern" />
        <div className="about-quote-content">
          <Sparkles size={24} />
          <h2>
            "Tradition is not just what we inherit,
            <em> it is what we keep alive."</em>
          </h2>
          <span>THE THOUGHT BEHIND SUDHANJALI</span>
        </div>
        <Flower2 className="about-quote-flower" size={120} />
      </section>

      {/* MISSION & VISION */}
      <section className="about-purpose section-padding">
        <div className="about-centered-heading">
          <span className="about-section-label">OUR PURPOSE</span>
          <h2>More than products. <em>A feeling.</em></h2>
          <p>
            Everything we do begins with a simple thought: making your
            connection with tradition easier to celebrate.
          </p>
        </div>

        <div className="about-purpose-grid">
          <motion.article
            className="about-purpose-card about-mission-card"
            whileHover={{ y: -7 }}
            transition={{ duration: 0.3 }}
          >
            <div className="about-purpose-icon"><Sun size={29} /></div>
            <span>01 / OUR MISSION</span>
            <h3>Bringing devotion closer to home.</h3>
            <p>
              To create a convenient and welcoming shopping destination for
              pooja essentials, helping people celebrate their rituals with
              ease, care and joy.
            </p>
            <div className="about-purpose-decoration"><Flower2 size={90} /></div>
          </motion.article>

          <motion.article
            className="about-purpose-card about-vision-card"
            whileHover={{ y: -7 }}
            transition={{ duration: 0.3 }}
          >
            <div className="about-purpose-icon"><Sparkles size={29} /></div>
            <span>02 / OUR VISION</span>
            <h3>Traditions that shine for generations.</h3>
            <p>
              To become a trusted destination where tradition, thoughtful
              choices and a delightful shopping experience come together for
              every home.
            </p>
            <div className="about-purpose-decoration"><Flower2 size={90} /></div>
          </motion.article>
        </div>
      </section>

      {/* VALUES */}
      <section className="about-values section-padding">
        <div className="about-values-heading">
          <div>
            <span className="about-section-label">WHAT WE BELIEVE IN</span>
            <h2>Our values, <em>our promise.</em></h2>
          </div>
          <p>
            The principles that guide the way we think, choose and serve.
          </p>
        </div>

        <div className="about-values-grid">
          {values.map((value, index) => (
            <motion.article
              className="about-value-card"
              key={value.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="about-value-icon">{value.icon}</div>
              <span className="about-value-number">0{index + 1}</span>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
              <div className="about-value-line" />
            </motion.article>
          ))}
        </div>
      </section>

      {/* PROMISE */}
      <section className="about-promise section-padding">
        <div className="about-promise-image">
          <img
            src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1100&q=85"
            alt="A glowing diya in a peaceful setting"
            loading="lazy"
          />
          <div className="about-promise-image-text">
            <span>THE SUDHANJALI WAY</span>
            <strong>Small moments.<br />Sacred meaning.</strong>
          </div>
        </div>

        <div className="about-promise-content">
          <span className="about-section-label">OUR COMMITMENT</span>
          <h2>Thoughtful essentials for <em>meaningful moments.</em></h2>
          <p>
            We want every visit to Sudhanjali to feel simple, warm and
            reassuring. Whether you are preparing for a daily pooja or a
            special celebration, our aim is to make your product discovery
            easier.
          </p>

          <div className="about-promise-list">
            {promises.map((promise) => (
              <div className="about-promise-item" key={promise.number}>
                <span>{promise.number}</span>
                <div>
                  <h3>{promise.title}</h3>
                  <p>{promise.description}</p>
                </div>
                <ArrowUpRight size={19} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="about-cta">
        <div className="about-cta-decoration about-cta-left"><Flower2 size={150} /></div>
        <div className="about-cta-content">
          <span><Star size={14} fill="currentColor" /> YOUR JOURNEY BEGINS HERE</span>
          <h2>Bring a little more <em>divinity</em> into your day.</h2>
          <p>
            Discover thoughtful pooja essentials for everyday rituals and
            special celebrations.
          </p>
          <Link to="/shop" className="about-btn about-btn-light">
            Shop the Collection <ArrowRight size={18} />
          </Link>
        </div>
        <div className="about-cta-decoration about-cta-right"><Flower2 size={180} /></div>
      </section>
    </main>
  );
}

export default About;
