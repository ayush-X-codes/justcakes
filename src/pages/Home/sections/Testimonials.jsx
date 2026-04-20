import { Star } from "lucide-react";
import "./Testimonials.css";

const testimonials = [
  {
    name: "Ankit Das",
    text: "Ordered a birthday cake from JUST CAKES and it was perfect. Fresh, soft, and beautifully designed.",
    rating: 5,
  },
  {
    name: "Sohini Roy",
    text: "Really love their pastries. I often pick up takeaway from here — always fresh and tasty.",
    rating: 5,
  },
  {
    name: "Rahul Sharma",
    text: "Good quality bakery in Liluah. Prices are reasonable and cakes taste great.",
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="testimonials-container">

        <h2 className="testimonials-title">
          What Customers Say About JUST CAKES
        </h2>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">

              {/* Stars */}
              <div className="stars">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="star-icon" />
                ))}
              </div>

              {/* Text */}
              <p className="testimonial-text">
                "{testimonial.text}"
              </p>

              {/* Name */}
              <p className="testimonial-name">
                {testimonial.name}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}