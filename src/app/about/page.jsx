import styles from '../styles/about.module.css';

export default function AboutPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>My Educational Journey</h1>
        <p className={styles.subtitle}>From primary school to university achievements</p>
      </header>

      <div className={styles.timeline}>
        {/* Primary School */}
        <div className={styles.timelineItem}>
          <div className={styles.timelineDot}></div>
          <div className={styles.timelineYear}>2005 - 2016</div>
          <h2 className={styles.timelineTitle}>St. Paul's Primary School</h2>
          <div className={styles.timelineContent}>
            <p className={styles.timelineDescription}>
              I completed my primary education at St. Paul's Primary School where I built 
              a strong academic foundation. My dedication culminated in an outstanding 
              performance in the KCPE examinations, where I scored 406 marks. This achievement 
              taught me the value of consistent effort and discipline in academics.
            </p>
          </div>
        </div>

        <div className={styles.divider}></div>

        {/* High School */}
        <div className={styles.timelineItem}>
          <div className={styles.timelineDot}></div>
          <div className={styles.timelineYear}>2017 - 2021</div>
          <h2 className={styles.timelineTitle}>Nakuru Boys High School</h2>
          <div className={styles.timelineContent}>
            <p className={styles.timelineDescription}>
              At Nakuru Boys High School, I honed my academic skills while actively 
              participating in co-curricular activities. I achieved a Grade B in the 
              KCSE examinations, demonstrating balanced excellence across all subjects. 
              The structured environment here instilled in me strong time management skills 
              and teamwork values.
            </p>
          </div>
        </div>

        <div className={styles.divider}></div>

        {/* University */}
        <div className={styles.timelineItem}>
          <div className={styles.timelineDot}></div>
          <div className={styles.timelineYear}>2021 - 2025</div>
          <h2 className={styles.timelineTitle}>Zetech University</h2>
          <div className={styles.timelineContent}>
            <p className={styles.timelineDescription}>
              My university journey at Zetech University was marked by academic excellence 
              and personal growth. Through focused study and practical application of knowledge, 
              I graduated with a Second Class Honors (Upper Division). This achievement reflects 
              my commitment to specialized learning and professional development in my chosen field.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}