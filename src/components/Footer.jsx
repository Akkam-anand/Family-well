import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">🌿 FamilyWell</span>
          <p className="footer-tagline">
            Helping families live healthier, happier lives — one step at a time.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4>Company</h4>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <a href="#contact">Contact Us</a>
            <a href="#contact">FAQ</a>
            <a href="#contact">Privacy Policy</a>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <span>📧 hello@familywell.com</span>
            <span>📞 +1 (800) 555-0199</span>
            <span>📍 New York, NY</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} FamilyWell. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
