import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Personal Skills',
      skills: [
        { name: 'Ability to Multitask', level: 90 },
        { name: 'Time Management', level: 85 },
        { name: 'Adaptability', level: 88 },
        { name: 'Critical Thinking', level: 85 },
        { name: 'Communication Skills', level: 90 },
        { name: 'Fast Learner', level: 92 },
      ],
    },
    {
      title: 'Technical Skills',
      skills: [
        { name: 'DSA', level: 85 },
        { name: 'HTML', level: 90 },
        { name: 'CSS', level: 85 },
        { name: 'Python', level: 88 },
        { name: 'MySQL', level: 85 },
        { name: 'Java', level: 82 },
        { name: 'C++', level: 80 },
        { name: 'Canva', level: 85 },
        { name: 'Flask', level: 83 },
      ],
    },
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        
        <div className="skills-container">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress"
                        style={{ width: `${skill.level}%` }}
                      >
                        <div className="skill-progress-bar"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills; 