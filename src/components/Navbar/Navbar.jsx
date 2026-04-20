import { useState } from "react";
import { Menu, X } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Cakes" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ];

  const whatsappLink =
    "https://wa.me/919038562994?text=Hi%20Just%20Cakes%20I%20want%20to%20order%20a%20cake";

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <a href="/" className="logo">
          <span className="logo-icon">🎂</span>
          <span className="logo-text">Just Cakes</span>
        </a>

        {/* Desktop Menu */}
        <div className="nav-links">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}

          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <button className="btn-primary">🎂 Order Cake</button>
          </a>
        </div>

        {/* Mobile Button */}
        <button
          className="menu-btn"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-menu">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-link"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}

          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <button
              className="btn-primary full"
              onClick={() => setIsOpen(false)}
            >
              🎂 Order Cake
            </button>
          </a>
        </div>
      )}
    </nav>
  );
}