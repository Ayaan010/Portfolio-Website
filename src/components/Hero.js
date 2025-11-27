import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="greeting">Hello, I'm</span>
            <span className="name">Ayaan Ur Rehman</span>
            <span className="title">Creative Developer & Designer</span>
          </h1>
          <p className="hero-description">
            I craft beautiful digital experiences that leave a lasting impression.
            Specializing in modern web development and creative design solutions.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-secondary">Get in Touch</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-container">
            {/* Replace with actual image path */}
            <div className="placeholder-image">AR</div>
          </div>
          <div className="background-shape"></div>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <div className="arrow"></div>
      </div>
    </section>
  );
};

export default Hero; 