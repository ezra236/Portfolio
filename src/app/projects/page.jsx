"use client";

import ProjectsSection from '../components/ProjectsSection.jsx';
import styles from '../styles/Projects.module.css';

export default function ProjectsPage() {
  return (
    <main className={styles.projectsPage}>
      <div className={styles.pageHeader}>
        <h1>My Projects</h1>
        <p>Explore my latest technical creations</p>
      </div>
      <ProjectsSection />
    </main>
  );
}