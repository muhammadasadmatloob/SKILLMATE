import React, { useState, useEffect } from "react";
import "./nav.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [light, setLight] = useState(false); // <-- NEW
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 10);

      // Adjust this condition: when background turns white
      if (scrollY > 600) {
        setLight(true);
      } else {
        setLight(false);
      }
    };

    const handleResize = () => {
      const mobile = window.innerWidth <= 900;
      setIsMobile(mobile);
      if (!mobile) setIsOpen(false);
    };

    handleResize();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (isOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen, isMobile]);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => { if (isMobile) setIsOpen(false); };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""} ${light ? "light" : ""}`}>
      <div className="navbar-container">
        {/* Logo */}
        <h1 className="logo">
          <span className="logo-text">SkillMate</span>
          <span className="logo-dot"></span>
        </h1>

        {/* Nav Links */}
        <ul className={`nav-links ${isOpen ? "open" : ""}`}>
          <li><a href="#home" onClick={closeMenu}><span className="link-text" data-text="Home">Home</span><div className="link-hover-effect"></div></a></li>
          <li><a href="#features" onClick={closeMenu}><span className="link-text" data-text="Features">Features</span><div className="link-hover-effect"></div></a></li>
          <li><a href="#about" onClick={closeMenu}><span className="link-text" data-text="About">About</span><div className="link-hover-effect"></div></a></li>
          <li><a href="#contact" onClick={closeMenu}><span className="link-text" data-text="Contact">Contact</span><div className="link-hover-effect"></div></a></li>

          <div className="mobile-auth">
            <button className="btn login" onClick={closeMenu}><span>Login</span><div className="btn-hover-effect"></div></button>
            <button className="btn signup" onClick={closeMenu}><span>Signup</span><div className="btn-hover-effect"></div></button>
          </div>
        </ul>

        {/* Desktop Auth */}
        <div className="nav-auth">
          <button className="btn login"><span>Login</span><div className="btn-hover-effect"></div></button>
          <button className="btn signup"><span>Signup</span><div className="btn-hover-effect"></div></button>
        </div>

        {/* Hamburger */}
        <div className={`hamburger ${isOpen ? "toggle" : ""}`} onClick={toggleMenu}>
          <span className="hamburger-line top"></span>
          <span className="hamburger-line middle"></span>
          <span className="hamburger-line bottom"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
