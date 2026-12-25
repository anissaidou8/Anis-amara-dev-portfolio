import { useState, useEffect } from "react";  
import { Link } from "react-router-dom";
import {
  FaMoon,
  FaSun,
  FaGlobe,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useTheme } from "../../contextTheme/Theme";  
import "./Navbar.css";
import logo from "../../assets/header-section/logoport.png";

function Navbar() {
  const { darkMode, language, toggleTheme, toggleLanguage, t } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={scrolled ? "navbar active" : "navbar"}>
      <div className="container">
        <div className="logo">
          <Link to="/">
            <img src={logo} alt="logo" />
          </Link>
        </div>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <Link to="/" onClick={closeMenu}>{t.home}</Link>
          <Link to="/about" onClick={closeMenu}>{t.about}</Link>
          <Link to="/skills" onClick={closeMenu}>{t.skills}</Link>
          <Link to="/projects" onClick={closeMenu}>{t.projects}</Link>
          <Link to="/contact" onClick={closeMenu}>{t.contact}</Link>
        </nav>

        <div className="controls">
          <button onClick={toggleTheme}>
            {darkMode ? <FaMoon />  : <FaSun /> }
          </button>
          <button onClick={toggleLanguage}>
            <FaGlobe /> {language}
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="menu-toggle">
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;