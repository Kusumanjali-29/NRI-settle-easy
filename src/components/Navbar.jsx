
import { useState } from "react";
import { Menu, X, ArrowUpRight, LogOut } from "lucide-react";
import "../styles/Navbar.css";

function Navbar({ activeView = "home", user, onNavigate, onLoginClick, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleAuthClick = (e) => {
    e.preventDefault();
    closeMenu();
    if (onLoginClick) {
      onLoginClick();
    }
  };

  const handleViewClick = (e, view, sectionId) => {
    if (!onNavigate) {
      closeMenu();
      return;
    }
    e.preventDefault();
    closeMenu();
    onNavigate(view, sectionId);
  };

  const handleLogoutClick = () => {
    closeMenu();
    if (onLogout) {
      onLogout();
    }
  };

  return (
    <header className="navbar">
      <a
        href="#home"
        className="brand"
        onClick={(e) => handleViewClick(e, "home", "#home")}
      >
        <span className="brand-mark">N</span>
        <span className="brand-name">
          NRI <strong>SETTLE EASY</strong>
          <small>YOUR JOURNEY HOME</small>
        </span>
      </a>

      <button
        type="button"
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Primary">
        <a
          href="#home"
          aria-current={activeView === "home" ? "page" : undefined}
          onClick={(e) => handleViewClick(e, "home", "#home")}
        >
          Home
        </a>
        <a
          href="#services"
          onClick={(e) => handleViewClick(e, "home", "#services")}
        >
          Our Services
        </a>
        <a
          href="#dashboard"
          aria-current={activeView === "dashboard" ? "page" : undefined}
          onClick={(e) => handleViewClick(e, "dashboard")}
        >
          Dashboard
        </a>
        <a
          href="#about"
          onClick={(e) => handleViewClick(e, "home", "#about")}
        >
          About Us
        </a>
        <a
          href="#process"
          onClick={(e) => handleViewClick(e, "home", "#process")}
        >
          How It Works
        </a>
        <a
          href="#contact"
          onClick={(e) => handleViewClick(e, "home", "#contact")}
        >
          Contact
        </a>

        <div className="nav-actions">
          {user ? (
            <button
              type="button"
              className="logout-link"
              onClick={handleLogoutClick}
            >
              <LogOut size={15} aria-hidden="true" /> Sign Out
            </button>
          ) : (
            <>
              <a href="#login" className="login-link" onClick={handleAuthClick}>
                Login & Registration
              </a>
              <a href="#signup" className="signup-link" onClick={handleAuthClick}>
                Get Started <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
