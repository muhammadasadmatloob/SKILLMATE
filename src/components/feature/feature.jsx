import React, { useState, useEffect } from "react";
import "./feature.css";

const Feature = () => {
  const [imageOnTop, setImageOnTop] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animations when component mounts
    setIsVisible(true);

    // Add scroll listener for animation triggers
    const handleScroll = () => {
      const element = document.querySelector(".feature-section");
      if (element) {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight * 0.85) {
          setIsVisible(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleButtonClick = () => {
    setImageOnTop(!imageOnTop);
  };

  // Handlers for service cards
  const handlePromptToCode = () => {
    alert("🚀 Prompt to Code service clicked!");
  };

  const handleFigmaToCode = () => {
    alert("🎨 Figma UI to Code service clicked!");
  };

  const handleSimpleChat = () => {
    alert("💬 Simple Chat service clicked!");
  };

  return (
    <section
      className={`feature-section ${imageOnTop ? "image-top" : ""} ${
        isVisible ? "visible" : ""
      }`}
    >
      <div className="feature-container">
        {/* Rotating Image */}
        <div className="feature-image">
          <img
            src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80"
            alt="Feature"
            className="rotating-img"
          />
          {/* Floating elements around image */}
          <div className="floating-element el-1"></div>
          <div className="floating-element el-2"></div>
          <div className="floating-element el-3"></div>
        </div>

        {/* Content */}
        <div className="feature-content">
          <h2 className="feature-title">Our Services</h2>
          <p className="feature-desc">
            Choose from our powerful AI-powered services that make development
            faster, smarter, and easier.
          </p>

          {/* Service Cards */}
          <div className="feature-cards">
            <div className="card" onClick={handlePromptToCode}>
              <div className="card-icon">💻</div>
              <h3>Prompt to Code</h3>
              <p>
                Convert your natural language prompts directly into clean,
                optimized code.
              </p>
              <div className="card-hover-effect"></div>
            </div>

            <div className="card" onClick={handleFigmaToCode}>
              <div className="card-icon">🎨</div>
              <h3>Figma UI to Code</h3>
              <p>
                Transform beautiful UI designs from Figma into production-ready
                code.
              </p>
              <div className="card-hover-effect"></div>
            </div>

            <div className="card" onClick={handleSimpleChat}>
              <div className="card-icon">💬</div>
              <h3>Simple Chat</h3>
              <p>
                Engage in seamless real-time conversations with our AI-powered
                chat.
              </p>
              <div className="card-hover-effect"></div>
            </div>
          </div>

          {/* Button */}
          <button className="feature-btn" onClick={handleButtonClick}>
            <span className="btn-text">
              {imageOnTop ? "Reset Layout" : "Bring Image on Top"}
            </span>
            <span className="btn-icon">{imageOnTop ? "↺" : "↑"}</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Feature;
