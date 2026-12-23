
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "../styles/Navbar.css";

function Navbar({ onLoginClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleAuthClick = (e) => {
    e.preventDefault();
    closeMenu();
    onLoginClick?.();
  };

  return (
    <header className="navbar">
      <a href="#home" className="brand" onClick={closeMenu}>
        <span className="brand-mark">N</span>
        <span className="brand-name">
          NRI <strong>SETTLE EASY</strong>
          <small>YOUR JOURNEY HOME</small>
        </span>
      </a>

      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#services" onClick={closeMenu}>Our Services</a>
        <a href="#about" onClick={closeMenu}>About Us</a>
        <a href="#process" onClick={closeMenu}>How It Works</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>

        <div className="nav-actions">
          <a
            href="#login"
            className="login-link"
            onClick={handleAuthClick}
          >
            Login & Registration
          </a>

          <a
            href="#signup"
            className="signup-link"
            onClick={handleAuthClick}
          >
            Get Started <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
