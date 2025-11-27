import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text">
            <p className="lead">
              I'm a passionate developer and designer who loves creating beautiful and functional digital experiences.
            </p>
            <p>
              I specialize in building modern, responsive websites and applications that not only look great 
              but also deliver exceptional user experiences. My approach combines clean code with creative 
              design solutions to bring ideas to life.
            </p>
            <p>
              I'm constantly learning and staying up-to-date with the latest technologies and design trends
              to ensure I deliver the best possible solutions.
            </p>
          </div>

          <div className="about-cta">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a 
              href="/assets/Ayaan_Ur_Rehman_Resume.pdf" 
              className="btn btn-secondary" 
              target="_blank" 
              rel="noopener noreferrer"
              download="Ayaan_Ur_Rehman_Resume.pdf"
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 