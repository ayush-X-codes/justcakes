import "./Features.css";

export default function Features() {
  const features = [
    {
      icon: "🎂",
      title: "Custom Cakes",
      description: "Beautiful custom cakes designed for birthdays, anniversaries, and special occasions.",
    },
    {
      icon: "🥐",
      title: "Fresh Daily",
      description: "All cakes, pastries, and desserts are baked fresh every day with quality ingredients.",
    },
    {
      icon: "📦",
      title: "Quick Orders",
      description: "Easy takeaway and fast order preparation for your convenience.",
    },
    {
      icon: "📍",
      title: "Local Favorite",
      description: "Loved by customers in Liluah, Howrah with strong ratings and happy reviews.",
    },
  ];

  return (
    <section className="features">
      <div className="features-container">
        <h2 className="features-title">Why Choose JUST CAKES</h2>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-heading">{feature.title}</h3>
              <p className="feature-text">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}