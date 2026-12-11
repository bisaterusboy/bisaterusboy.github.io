import "../assets/css/navbar.css";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faTiktok, faYoutube, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import eLogo from "../assets/img/eslog1.png";



function Navbar() {
  const location = useLocation();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Initialize dark mode based on system preference or stored preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      setIsDarkMode(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, []);

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    
    if (newMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  };

  // Handle scroll for navbar visibility
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.pageYOffset;
      if (currentScroll > lastScrollTop && currentScroll > 100) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollTop(currentScroll <= 0 ? 0 : currentScroll);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollTop]);

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      if (!localStorage.getItem('theme')) {
        const newMode = e.matches;
        setIsDarkMode(newMode);
        document.documentElement.setAttribute('data-theme', newMode ? 'dark' : 'light');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);
  
  return (
    <>
      <nav
        className={`navbar navbar-expand-lg fixed-top ${showNavbar ? '' : 'navbar-hidden'}`}
        id="menutop-wrapper"
        style={{ 
          backgroundColor: 'var(--bg-card)',
          borderBottom: '1px solid var(--border-color)',
          transition: 'all 0.3s ease'
        }}
      >
        <div className="container">
          <Link className="navbar-brand" to="/">
            <img
              src={eLogo}
              alt="Logo"
              style={{ height: "35px" }}
            />
          </Link>
          
          <button
            className="navbar-toggler"
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-controls="navbarNav"
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation"
            style={{ 
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)'
            }}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`} id="navbarNav">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 nav-menu-list">
              <li className="nav-item">
                <Link
                  className={`nav-link nav-menu-link fw-semibold text-decoration-none ${location.pathname === '/' ? 'active' : ''}`}
                  to="/"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Beranda
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className={`nav-link nav-menu-link fw-semibold text-decoration-none ${location.pathname === '/about' ? 'active' : ''}`}
                  to="/about"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Tentang Kami
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className={`nav-link nav-menu-link fw-semibold text-decoration-none ${location.pathname === '/services' ? 'active' : ''}`}
                  to="/services"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Layanan & Produk
                </Link>
              </li>
              {/* <li className="nav-item">
                <Link className="nav-link fw-bold text-decoration-none" to="/disclaimer" style={{ color: 'var(--text-primary)', transition: 'color 0.3s ease' }}>
                  Disclaimer
                </Link>
              </li> */}
              {/* <li className="nav-item">
                <Link className="nav-link fw-bold text-decoration-none" to="/pricelist" style={{ color: 'var(--text-primary)', transition: 'color 0.3s ease' }}>
                  Pasang Iklan
                </Link>
              </li> */}
              <li className="nav-item">
                <Link
                  className={`nav-link nav-menu-link fw-semibold text-decoration-none ${location.pathname === '/contact' ? 'active' : ''}`}
                  to="/contact"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Kontak
                </Link>
              </li>
              {/* <li className="nav-item">
                <Link className="nav-link fw-bold text-decoration-none" to="/sitemap" style={{ color: 'var(--text-primary)', transition: 'color 0.3s ease' }}>
                  Sitemap
                </Link>
              </li>  */}
            </ul>
            
            <ul className="navbar-nav flex-row align-items-center justify-content-center justify-content-lg-end gap-2 nav-social-list">
              {/* <li className="nav-item me-lg-2">
                <button
                  type="button"
                  onClick={toggleDarkMode}
                  className="btn btn-link nav-link px-2"
                  style={{ color: 'var(--text-primary)', border: 'none', textDecoration: 'none' }}
                  title={isDarkMode ? "Ganti ke Mode Terang" : "Ganti ke Mode Gelap"}
                  aria-label="Toggle dark mode"
                >
                  <FontAwesomeIcon icon={isDarkMode ? faSun : faMoon} />
                </button>
              </li> */}
              <li className="nav-item">
                <a
                  className="nav-link nav-social-link text-decoration-none"
                  href="https://www.facebook.com/mitracomindramayu"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Facebook"
                >
                  <FontAwesomeIcon icon={faFacebook} />
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link nav-social-link text-decoration-none"
                  href="https://www.instagram.com/mitracom.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Instagram"
                >
                  <FontAwesomeIcon icon={faInstagram} />
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link nav-social-link text-decoration-none"
                  href="https://www.tiktok.com/@mitracom.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="TikTok"
                >
                  <FontAwesomeIcon icon={faTiktok} />
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link nav-social-link text-decoration-none"
                  href="https://www.youtube.com/@mitracom_id"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="YouTube"
                >
                  <FontAwesomeIcon icon={faYoutube} />
                </a>
              </li>              
            </ul>
          </div>
        </div>
      </nav>
      
      <div style={{ paddingTop: '65px' }}></div>
    </>
  );
}

export default Navbar;