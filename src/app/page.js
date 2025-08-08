"use client";

import { useEffect } from 'react';
import Image from 'next/image';
import SkillBadge from './components/SkillBadge.jsx';
import Link from 'next/link';
import styles from './styles/Home.module.css';

export default function Home() {
  const skills = ['Frontend Development', 'Backend Development', 'Machine Learning'];
  
  useEffect(() => {
    // Initialize animations after component mounts
    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  }, []);

  return (
    <div className={styles.homeContainer}>
      <div className={`container ${styles.content}`}>
        <div className={styles.imageContainer}>
          <div className={styles.imageWrapper} data-animate>
            <Image 
              src="/images/handsome.jpg"
              alt="Professional Photo"
              width={300}
              height={300}
              priority
              className={styles.profileImage}
            />
          </div>
        </div>
        
        <div className={styles.textContent}>
          <h1 className={styles.title} data-animate>
            Hi, I'm <span className={styles.name}>Ezra</span>
          </h1>
          
          <h2 className={styles.subtitle} data-animate>
            Software Developer
          </h2>
          
          <div className={styles.location} data-animate>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/>
            </svg>
            <span>Nairobi, Kenya</span>
          </div>
          
          <p className={styles.tagline} data-animate>
            "Building digital solutions that solve real-world problems"
          </p>
          
          <div className={styles.skillsSection} data-animate>
            <h3 className={styles.skillsTitle}>My Skills</h3>
            <div className={styles.skillsList}>
              {skills.map((skill, index) => (
                <SkillBadge key={index} skill={skill} delay={index * 0.1} />
              ))}
            </div>
          </div>
          
          <div className={styles.buttons} data-animate>
            <Link href="/projects" className={styles.primaryButton}>
              View My Work
            </Link>
            <Link href="/contact" className={styles.secondaryButton}>
              Hire Me
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}