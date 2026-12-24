import { useState } from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { MdLocationOn, MdEmail, MdPhone } from "react-icons/md";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const subscribe = () => {
    if (!email.trim()) return;
    setDone(true);
    setEmail("");
  };

  return (
    <footer className="footer" id="footer">
      {/* Newsletter banner */}
      <div className="news">
        <div className="news-text">
          <h3>Get a free drink on your birthday 🎂</h3>
          <p>Join our newsletter for new flavors, offers and coffee tips.</p>
        </div>
        <div className="news-form">
          {done ? (
            <span className="news-done">Thanks for subscribing! ☕</span>
          ) : (
            <>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button className="btn btn-gold" onClick={subscribe}>
                Subscribe
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main columns */}
      <div className="footer-main">
        <div className="f-brand">
          <div className="f-logo">
            <span className="logo-circle">☕</span>
            <span>Brew & Bean</span>
          </div>
          <p>
            Handcrafted coffee, made fresh every day. Come for the coffee,
            stay for the people.
          </p>
          <div className="socials">
            <a href="#" aria-label="Instagram">📸</a>
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="YouTube">▶️</a>
          </div>
        </div>

        <div className="f-col">
          <h4>Explore</h4>
          <Link to="/menu">Menu</Link>
          <Link to="/rewards">Rewards</Link>
          <Link to="/orders">My Orders</Link>
          <Link to="/stores">Find a Store</Link>
          <Link to="/about">Our Story</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="f-col">
          <h4>Opening Hours</h4>
          <p>Mon – Fri: 7:00 AM – 10:00 PM</p>
          <p>Sat – Sun: 8:00 AM – 11:00 PM</p>
        </div>

        <div className="f-col">
          <h4>Contact</h4>
          <p>📍 Mumbai, India</p>
          <p>✉️ hello@brewandbean.com</p>
          <p>📞 +91 98765 43210</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <p>© 2026 Brew & Bean. All rights reserved.</p>
        <div className="legal">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <Link to="/admin">Admin</Link>
        </div>
        <a
          href="#top"
          className="to-top"
          aria-label="Back to top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          ↑
        </a>
      </div>
    </footer>
  );
}
