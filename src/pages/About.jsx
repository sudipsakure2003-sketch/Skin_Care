import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <h2 className="about-title">About V Gorgeous Skin Care</h2>
        <p className="about-text">
          V Gorgeous Skin Care is a premium beauty and skincare brand dedicated 
          to enhancing natural beauty with safe, effective, and high-quality products. 
          We believe that healthy skin is the foundation of confidence and self-love.
        </p>

        <div className="about-details">
          <div className="about-card">
            <h3>🌿 Our Mission</h3>
            <p>
              To provide natural, dermatologist-tested skincare solutions that 
              nourish, protect, and rejuvenate your skin.
            </p>
          </div>

          <div className="about-card">
            <h3>✨ Our Products</h3>
            <p>
              We offer face serums, moisturizers, cleansers, face masks, and 
              beauty essentials made with skin-friendly ingredients.
            </p>
          </div>

          <div className="about-card">
            <h3>💖 Why Choose Us?</h3>
            <p>
              Cruelty-free products, high-quality ingredients, affordable pricing, 
              and visible results that make your skin glow naturally.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;