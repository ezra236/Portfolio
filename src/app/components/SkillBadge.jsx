import styles from '../styles/Home.module.css';

export default function SkillBadge({ skill, delay = 0 }) {
  return (
    <span 
      className={styles.skillBadge} 
      style={{
        animationDelay: `${delay}s`,
        transitionDelay: `${delay}s`
      }}
    >
      {skill}
    </span>
  );
}