import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from '../styles/ProjectsSection.module.css';

const ProjectsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  const projects = [
      {
      id: 1,
      title: "Pest Control Management System",
      description: "Full-stack solution with Next.js frontend and Laravel backend. Features real-time tracking, scheduling, and reporting dashboard.",
      technologies: ["Next.js", "Laravel", "MySQL"],
      image: "/images/cv (4).jpg" // Replace with actual image path
    },
    {
      id: 2,
      title: "Upperpremiers Academic Platform",
      description: "Academic writing service platform. Built with Laravel Blade templates. With simple visually appealing UI.",
      technologies: ["Laravel", "Blade", "JavaScript"],
      image: "/images/cv (2).jpg"
    },
    {
      id: 3,
      title: "Heart Disease Predictive Model",
      description: "Artificial Neural Network model that predicts heart disease risk with 89% accuracy using patient health metrics.",
      technologies: ["Python", "TensorFlow", "Keras", "Pandas"],
      image: "/images/cv (1).jpg"
    },
    {
      id: 4,
      title: "Point of Sale Terminal",
      description: "Retail management system with inventory tracking, sales reporting, and receipt generation. Desktop application with CLI and GUI versions.",
      technologies: ["C++", "Python", "Qt Framework", "MySql"],
      image: "/images/cv (3).jpg"
    },
    {
      id: 5,
      title: "Diabetes Predictive Model",
      description: "ANN-based diagnostic tool that analyzes patient data to predict diabetes onset with 87% accuracy.",
      technologies: ["Python", "Scikit-learn", "NumPy", "Matplotlib"],
      image: "/images/cv (5).jpg"
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className={`${styles.projectsGrid} ${isVisible ? styles.visible : ''}`}>
      {projects.map((project) => (
        <div key={project.id} className={styles.projectCard}>
          <div className={styles.imageContainer}>
            <Image 
              src={project.image}
              alt={project.title}
              width={500}
              height={350}
              className={styles.projectImage}
            />
          </div>
          
          <div className={styles.content}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            
            <div className={styles.techStack}>
              {project.technologies.map((tech, index) => (
                <span key={index} className={styles.techPill}>{tech}</span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default ProjectsSection;