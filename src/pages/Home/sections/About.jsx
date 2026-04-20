import "./About.css";

export default function AboutSection() {
  return (
    <section className="about">
      <div className="about-container">

        {/* Header */}
        <div className="about-header">
          <h2 className="about-title">About JUST CAKES</h2>
          <p className="about-subtitle">
            Fresh cakes and desserts crafted daily in Liluah, Howrah
          </p>
        </div>

        {/* Content */}
        <div className="about-grid">

          {/* Text */}
          <div>
            <h3 className="about-heading">Our Story</h3>

            <p className="about-text">
              JUST CAKES is a local bakery in Liluah, Howrah, known for its 
              delicious cakes, pastries, and freshly baked treats.
            </p>

            <p className="about-text">
              We specialize in custom cakes for birthdays, celebrations, 
              and special occasions, prepared with quality ingredients 
              and attention to detail.
            </p>

            <p className="about-text">
              With growing customer love and strong local reviews, 
              we continue to bring fresh and tasty creations every day.
            </p>
          </div>

          {/* Image */}
          <div className="about-image">
            <img
              src="/about-image.png"
              alt="JUST CAKES bakery preparing fresh cakes"
              className="about-img"
            />
          </div>

        </div>
      </div>
    </section>
  );
}