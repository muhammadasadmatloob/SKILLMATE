import React from "react";
import "./hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1 className="hero-title">
          Level Up Your Skills with SkillMate
        </h1>
        <p className="hero-para">
          Your ultimate hub to learn, build, and showcase your talent. From coding to creativity — we make skill-building fun, fast, and futuristic.
        </p>
        <button className="hero-btn">Explore Skills</button>
      </div>

      <div className="hero-right">
        <div className="pattern">
          <img src="./assets/hero_img.png" alt="Hero" className="hero-img" />
        </div>
      </div>
    </section>
  );
};

export default Hero;