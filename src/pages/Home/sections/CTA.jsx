import "./CTA.css";

export default function CTA() {
  return (
    <section className="cta">
      <div className="cta-box">
        
        <h2 className="cta-title">
          Craving Something Sweet & Fresh?
        </h2>

        <p className="cta-text">
          Order directly from JUST CAKES on WhatsApp for quick takeaway and delivery in Liluah, Howrah
        </p>

        <a
          href="https://wa.me/919038562994?text=Hi%20JUST%20CAKES%20I%20would%20like%20to%20place%20an%20order"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="btn-primary">
            💬 Order on WhatsApp
          </button>
        </a>

      </div>
    </section>
  );
}