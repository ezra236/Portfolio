'use client';

import { useState } from 'react';
import styles from '../styles/contact.module.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch('http://127.0.0.1:8000/api/contact/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    if (res.ok) {
      setShowModal(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  };

  return (
    <div className={styles.contactPage}>
      <div className={styles.contactContainer}>
        <div className={styles.contactHeader}>
          <h1>Get in Touch</h1>
          <p>We'd love to hear from you</p>
        </div>
        
        <div className={styles.contactContent}>
          <div className={styles.contactForm}>
            <form onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required 
                  className={styles.formInput}
                />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="email">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required 
                  className={styles.formInput}
                />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="subject">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  value={formData.subject} 
                  onChange={handleChange} 
                  required 
                  className={styles.formInput}
                />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  rows={5} 
                  value={formData.message} 
                  onChange={handleChange} 
                  required 
                  className={styles.formTextarea}
                />
              </div>
              
              <button type="submit" className={styles.submitButton}>Send Message</button>
            </form>
          </div>
          
          <div className={styles.contactInfo}>
            <div className={styles.infoCard}>
              <h2>Contact Information</h2>
              <div className={styles.infoItem}>
                <h3>Email</h3>
                <p>ezramuthomi46@gmail.com</p>
              </div>
              <div className={styles.infoItem}>
                <h3>Phone</h3>
                <p>+254799963300</p>
              </div>
              <div className={styles.infoItem}>
                <h3>Address</h3>
                <p>Loresho<br/>Nairobi, Kenya</p>
              </div>
              <div className={styles.infoItem}>
                <h3>Hours</h3>
                <p>Monday-Friday: 9am - 5pm<br/>Saturday: 10am - 2pm</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <p>✅ Message Sent Successfully!</p>
            <button onClick={() => setShowModal(false)} className={styles.modalButton}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}