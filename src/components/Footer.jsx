
import { ArrowUpRight, MapPin, Mail } from "lucide-react";
import "../styles/Footer.css";

<<<<<<< HEAD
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

=======

function Footer({ onSignupClick }) {
>>>>>>> 0c53251daddfa0f033542a782487a24dc43e1d5a
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
<<<<<<< HEAD
          <a
            href="#home"
            className="footer-logo"
            onClick={(e) => handleNavClick(e, "home", "#home")}
          >
=======
          <a href="#home" className="footer-logo">
>>>>>>> 0c53251daddfa0f033542a782487a24dc43e1d5a
            NRI <strong>SETTLE EASY</strong>
          </a>

          <p>
            Bringing your journey home closer.
<<<<<<< HEAD
            Explore curated data across 25 Indian cities
            to make your return easier.
=======
            Discover the resources you need to
            make your return to India easier.
>>>>>>> 0c53251daddfa0f033542a782487a24dc43e1d5a
          </p>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>
<<<<<<< HEAD
          <a href="#home" onClick={(e) => handleNavClick(e, "home", "#home")}>Home</a>
          <a href="#dashboard" onClick={(e) => handleNavClick(e, "dashboard", "overview")}>Dashboard</a>
          <a href="#about" onClick={(e) => handleNavClick(e, "home", "#about")}>About Us</a>
          <a href="#services" onClick={(e) => handleNavClick(e, "home", "#services")}>Our Services</a>
          <a href="#process" onClick={(e) => handleNavClick(e, "home", "#process")}>How It Works</a>
=======
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Our Services</a>
          <a href="#process">How It Works</a>
>>>>>>> 0c53251daddfa0f033542a782487a24dc43e1d5a
        </div>

        <div className="footer-column">
          <h4>Our Services</h4>
<<<<<<< HEAD
          <a href="#dashboard/housing" onClick={(e) => handleNavClick(e, "dashboard", "housing")}>Housing</a>
          <a href="#dashboard/education" onClick={(e) => handleNavClick(e, "dashboard", "education")}>Education</a>
          <a href="#dashboard/transportation" onClick={(e) => handleNavClick(e, "dashboard", "transportation")}>Transportation</a>
          <a href="#dashboard/banking" onClick={(e) => handleNavClick(e, "dashboard", "banking")}>Banking &amp; Documents</a>
          <a href="#dashboard/planner" onClick={(e) => handleNavClick(e, "dashboard", "planner")}>Relocation Planner</a>
          <a href="#dashboard/checklist" onClick={(e) => handleNavClick(e, "dashboard", "checklist")}>Moving Checklist</a>
=======
          <a href="/housing">Housing</a>
          <a href="/education">Education</a>
          <a href="/transportation">Transportation</a>
          <a href="/banking">Banking & Documents</a>
>>>>>>> 0c53251daddfa0f033542a782487a24dc43e1d5a
        </div>

        <div className="footer-column">
          <h4>Get in Touch</h4>
          <p><MapPin size={15} /> India</p>
          <p><Mail size={15} /> Contact Us</p>
<<<<<<< HEAD
          <a href="#signup" className="footer-cta" onClick={handleAuthClick}>
            Get Started <ArrowUpRight size={15} />
          </a>
=======
          <button
            className="footer-cta"
            onClick={onSignupClick}
          >
          Get Started <ArrowUpRight size={15} />
          </button>
>>>>>>> 0c53251daddfa0f033542a782487a24dc43e1d5a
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
