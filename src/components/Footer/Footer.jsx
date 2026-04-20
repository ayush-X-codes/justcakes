import { MapPin, Phone, Clock } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">

          {/* Company Info */}
          <div>
            <h3 className="footer-title">
              <span className="logo-icon">🎂</span> JUST CAKES
            </h3>
            <p className="footer-text">
              Fresh cakes, pastries & desserts made daily in Liluah, Howrah
            </p>
            <p className="footer-subtext">Bakery & Cake Shop</p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="footer-heading">Contact Info</h4>

            <div className="footer-contact">
              <div className="contact-item">
                <MapPin size={18} className="icon-top" />
                <span>
                  Tower Block A, 14/1 Rabindra Sarani, Liluah,
                  Howrah, West Bengal 711204
                </span>
              </div>

              <div className="contact-item">
                <Phone size={18} />
                <a href="tel:+919038562994" className="link">
                  +91 90385 62994
                </a>
              </div>

              <div className="contact-item">
                <Clock size={18} />
                <span>Open till 7 PM</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="footer-heading">Connect With Us</h4>

            <div className="footer-social">
              <a
                href="https://wa.me/919038562994"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                💬 WhatsApp
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                {/* FIXED: React SVG attributes */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                Facebook
              </a>
            </div>

            <div className="footer-note">
              <p>🎯 Takeaway & Delivery Available</p>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>© 2026 JUST CAKES. All rights reserved. 🍰</p>
        </div>
      </div>
    </footer>
  );
}