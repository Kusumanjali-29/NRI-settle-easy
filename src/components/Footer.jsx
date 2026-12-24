
import { ArrowUpRight, MapPin, Mail } from "lucide-react";
import "../styles/Footer.css";


function Footer({ onNavigate, onLoginClick }) {
  const handleNavClick = (e, view, sectionId) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(view, sectionId);
  };

  const handleAuthClick = (e) => {
    if (!onLoginClick) return;
    e.preventDefault();
    onLoginClick();
  };
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">

          <a
            href="#home"
            className="footer-logo"
            onClick={(e) => handleNavClick(e, "home", "#home")}
          >
            NRI <strong>SETTLE EASY</strong>
          </a>

          <p>
            Bringing your journey home closer.

            Explore curated data across 25 Indian cities
            to make your return easier.
          </p>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>
          <a href="#home" onClick={(e) => handleNavClick(e, "home", "#home")}>Home</a>
          <a href="#dashboard" onClick={(e) => handleNavClick(e, "dashboard", "overview")}>Dashboard</a>
          <a href="#about" onClick={(e) => handleNavClick(e, "home", "#about")}>About Us</a>
          <a href="#services" onClick={(e) => handleNavClick(e, "home", "#services")}>Our Services</a>
          <a href="#process" onClick={(e) => handleNavClick(e, "home", "#process")}>How It Works</a>

        </div>

        <div className="footer-column">
          <h4>Our Services</h4>
          <a href="#dashboard/housing" onClick={(e) => handleNavClick(e, "dashboard", "housing")}>Housing</a>
          <a href="#dashboard/education" onClick={(e) => handleNavClick(e, "dashboard", "education")}>Education</a>
          <a href="#dashboard/transportation" onClick={(e) => handleNavClick(e, "dashboard", "transportation")}>Transportation</a>
          <a href="#dashboard/banking" onClick={(e) => handleNavClick(e, "dashboard", "banking")}>Banking &amp; Documents</a>
          <a href="#dashboard/planner" onClick={(e) => handleNavClick(e, "dashboard", "planner")}>Relocation Planner</a>
          <a href="#dashboard/checklist" onClick={(e) => handleNavClick(e, "dashboard", "checklist")}>Moving Checklist</a>
        </div>

        <div className="footer-column">
          <h4>Get in Touch</h4>
          <p><MapPin size={15} /> India</p>
          <p><Mail size={15} /> Contact Us</p>
          <a href="#signup" className="footer-cta" onClick={handleAuthClick}>
            Get Started <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} NRI Settle Easy. All rights reserved.</p>
        <p>MADE FOR YOUR JOURNEY HOME.</p>
      </div>
    </footer>
  );
}

export default Footer;
