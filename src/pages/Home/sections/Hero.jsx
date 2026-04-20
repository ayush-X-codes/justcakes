import { Star } from "lucide-react";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-grid">

          {/* LEFT → TEXT */}
          <div className="hero-content">
            <h1 className="hero-title">
              Freshly Baked <span className="text-primary">Cakes & Delights</span>
            </h1>

            <p className="hero-description">
              Welcome to JUST CAKES — your neighborhood bakery in Liluah, Howrah.
              Discover fresh cakes, pastries, and desserts made daily with love,
              perfect for birthdays and special occasions.
            </p>

            <div className="hero-buttons">
              <a
                href="https://wa.me/919038562994?text=Hi%20JUST%20CAKES%20I%20would%20like%20to%20place%20an%20order"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="btn-primary">
                  Order on WhatsApp
                </button>
              </a>

              <a href="/menu">
                <button className="btn-outline">
                  Browse Menu
                </button>
              </a>
            </div>

            {/* Stats */}
            <div className="stats">
              <div className="stat-item">
                <div className="stat-rating">
                  <Star className="star-icon" size={20} />
                  <span className="stat-value">4.7</span>
                </div>
                <p className="stat-label">60+ Reviews</p>
              </div>

              <div className="stat-item">
                <p className="stat-value">Custom Cakes</p>
                <p className="stat-label">For Every Occasion</p>
              </div>

              <div className="stat-item">
                <p className="stat-value">7 PM</p>
                <p className="stat-label">Open Till</p>
              </div>
            </div>
          </div>

          {/* RIGHT → IMAGE */}
          <div className="hero-image">
            <img
              src="/hero-image.png"
              alt="Fresh cakes and pastries from JUST CAKES"
              className="hero-img"
            />
          </div>

        </div>
      </div>
    </section>
  );
}