
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2>Sudhanjali</h2>
          <p>
            Bringing devotion closer to your home with
            quality pooja essentials for every occasion.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop All</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-links">
          <h3>Customer Support</h3>
          <Link to="/shipping-policy">Shipping Policy</Link>
          <Link to="/return-policy">Return Policy</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
         <Link to="/terms-conditions">Terms & Conditions</Link>
        </div>

        <div className="footer-links">
          <h3>Contact</h3>
          <p>Email: support@sudhanjali.com</p>
          <p>India</p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Sudhanjali Enterprise.
        All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
