import React, { useState } from 'react';
import './Projects.css';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Face Recognition Attendance System',
      category: 'python',
      description: 'Automated attendance tracking system using Python and facial recognition libraries. Accurately identifies and logs individuals through facial recognition. Reduces manual efforts involved in traditional attendance processes.',
      technologies: ['Python', 'OpenCV', 'Face Recognition', 'Database'],
    },
    {
      id: 2,
      title: 'Blog Web App Using Flask',
      category: 'web',
      description: 'Developed a blog web application using Flask and SQLite, supporting CRUD operations for posts. Integrated user authentication, secure password hashing, and responsive design for enhanced functionality.',
      technologies: ['Flask', 'SQLite', 'HTML', 'CSS', 'Python'],
    },
    {
      id: 3,
      title: 'School Management System',
      category: 'management systems',
      description: 'Developed a School Management System using SQL to efficiently handle student, teacher, and course data, including features like attendance tracking and grade management.',
      technologies: ['SQL', 'Python', 'Database Design'],
    },
    {
      id: 4,
      title: 'Library Management System',
      category: 'management systems',
      description: 'Built a Library Management System with SQL to manage books, members, and transactions, integrating functionalities for book borrowing, returns, and fine calculation.',
      technologies: ['SQL', 'Python', 'Database Management'],
    },
    {
      id: 5,
      title: 'Event Management Experience',
      category: 'event',
      description: 'Successfully managed college-level technical and cultural fests, ensuring seamless coordination between departments. Led a team of 15 members to organize a hackathon with over 100 participants, securing sponsorships from local businesses.',
      technologies: ['Event Planning', 'Team Leadership', 'Project Management'],
    }
  ];

  const filters = ['all', 'python', 'web', 'management systems', 'event'];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        
        <div className="projects-filters">
          {filters.map(filter => (
            <button
              key={filter}
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map(project => (
            <div key={project.id} className="project-item">
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects; 