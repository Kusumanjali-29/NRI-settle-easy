
import { ArrowUpRight, MapPin, Mail } from "lucide-react";
import "../styles/Footer.css";


function Footer({ onSignupClick }) {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            NRI <strong>SETTLE EASY</strong>
          </a>

          <p>
            Bringing your journey home closer.
            Discover the resources you need to
            make your return to India easier.
          </p>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Our Services</a>
          <a href="#process">How It Works</a>
        </div>

        <div className="footer-column">
          <h4>Our Services</h4>
          <a href="/housing">Housing</a>
          <a href="/education">Education</a>
          <a href="/transportation">Transportation</a>
          <a href="/banking">Banking & Documents</a>
        </div>

        <div className="footer-column">
          <h4>Get in Touch</h4>
          <p><MapPin size={15} /> India</p>
          <p><Mail size={15} /> Contact Us</p>
          <button
            className="footer-cta"
            onClick={onSignupClick}
          >
          Get Started <ArrowUpRight size={15} />
          </button>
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
