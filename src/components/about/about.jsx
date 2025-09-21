import React from "react";
import "./about.css";

export default function About() {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-content">
          <h2 className="about-title">About SkillMate</h2>
          <p className="about-text">
            SkillMate is an innovative platform created by{" "}
            <span className="highlight">Muhammad Asad Matloob</span> in 2025.
            It’s designed to help learners grow their skills, connect with
            mentors, and achieve their goals in a smarter and more engaging way.
            Whether you’re a beginner or a professional, SkillMate will be your
            perfect companion for learning and growth.
          </p>
          <p className="about-subtext">
            Stay tuned — the mobile app is <span>coming soon!</span>
          </p>
        </div>

        {/* Mobile Mockup */}
        <div className="about-image">
          <div className="phone-mockup">
            <div className="phone-screen">
              <h3 className="app-name">SkillMate</h3>
              <p className="screen-text">Your AI-powered learning companion</p>
              <div className="coming-soon-overlay">Coming Soon</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
