
import { Link, NavLink } from "react-router-dom";
import { Search, ShoppingCart, User, Menu } from "lucide-react";
import "./Header.css";

function Header() {
  return (
    <>
      <div className="top-bar">
        Free delivery on orders above ₹499
      </div>

      <header className="site-header">
        <div className="header-container">

          <Link to="/" className="brand-logo">
            <span className="brand-icon">ॐ</span>
            <span>
              <strong>Sudhanjali</strong>
              <small>Divine Essentials</small>
            </span>
          </Link>

          <div className="header-search">
            <input
              type="text"
              placeholder="Search pooja essentials..."
            />
            <button aria-label="Search">
              <Search size={22} />
            </button>
          </div>

          <div className="header-actions">
            <Link to="/login" aria-label="Account">
              <User size={23} />
              <span>Account</span>
            </Link>

            <Link to="/cart" aria-label="Shopping cart">
              <ShoppingCart size={23} />
              <span>Cart</span>
            </Link>
          </div>
        </div>

        <nav className="main-navigation">
          <div className="nav-container">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/shop">Shop All</NavLink>
            <NavLink to="/categories">Categories</NavLink>
            <NavLink to="/about">About Us</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/wholesale">Wholesale</NavLink>
          </div>
        </nav>
      </header>
    </>
  );
}

export default Header;
