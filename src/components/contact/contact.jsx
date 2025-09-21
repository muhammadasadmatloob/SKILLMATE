import React from "react";
import "./contact.css";

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="contact-container">
        {/* Left Info */}
        <div className="contact-info">
          <h2 className="contact-title">Get in Touch</h2>
          <p className="contact-desc">
            Have questions or ideas? We'd love to hear from you. Reach out via
            email, phone, or simply use the form below — we’ll get back to you
            as soon as possible.
          </p>

          <div className="contact-cards">
            <div className="contact-card">
              <span className="contact-icon">📧</span>
              <div>
                <h4>Email</h4>
                <p>support@skillmate.com</p>
              </div>
            </div>

            <div className="contact-card">
              <span className="contact-icon">📞</span>
              <div>
                <h4>Phone</h4>
                <p>+1 (234) 567-890</p>
              </div>
            </div>

            <div className="contact-card">
              <span className="contact-icon">📍</span>
              <div>
                <h4>Location</h4>
                <p>San Francisco, CA</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="contact-form">
          <form>
            <div className="input-field">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" placeholder="Enter your name" required />
            </div>

            <div className="input-field">
              <label htmlFor="email">Your Email</label>
              <input type="email" id="email" placeholder="Enter your email" required />
            </div>

            <div className="input-field">
              <label htmlFor="message">Message</label>
              <textarea id="message" placeholder="Write your message..." required></textarea>
            </div>

            <button type="submit" className="contact-btn">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
