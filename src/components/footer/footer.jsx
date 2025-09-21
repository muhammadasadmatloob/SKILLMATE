import React from "react";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Logo */}
        <div className="footer-logo">
          <h2>
            <span className="gradient-text">SkillMate</span> <span>2025</span>
          </h2>
          <p>Made by Muhammad Asad Matloob</p>
        </div>

        {/* Navigation */}
        <div className="footer-nav">
          <h3 className="footer-heading">Navigation</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-services">
          <h3 className="footer-heading">Our Services</h3>
          <ul>
            <li><a href="/services#prompt-to-code">⚡ Prompt to Code</a></li>
            <li><a href="/services#figma-to-code">🎨 Figma UI to Code</a></li>
            <li><a href="/services#simple-chat">💬 Simple Chat</a></li>
          </ul>
        </div>

        {/* Subscribe */}
        <div className="footer-subscribe">
          <h3 className="footer-heading">Subscribe</h3>
          <p>Get updates on new features & services</p>
          <div className="subscribe-box">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© 2025 SkillMate. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
