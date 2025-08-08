"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import styles from '../styles/Components.module.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoAccent}>Ezra</span>Portofolio
        </Link>
        
        <button 
          className={`${styles.menuButton} ${menuOpen ? styles.active : ''}`} 
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
        </button>
        
        <div className={`${styles.navLinks} ${menuOpen ? styles.active : ''}`}>
          <Link href="/" className={styles.navLink} onClick={() => setMenuOpen(false)}>
            <span className={styles.linkText}>Home</span>
          </Link>
          <Link href="/projects" className={styles.navLink} onClick={() => setMenuOpen(false)}>
            <span className={styles.linkText}>Projects</span>
          </Link>
          <Link href="/about" className={styles.navLink} onClick={() => setMenuOpen(false)}>
            <span className={styles.linkText}>About</span>
          </Link>
          <Link href="/contact" className={styles.navLink} onClick={() => setMenuOpen(false)}>
            <span className={styles.linkText}>Contact</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}