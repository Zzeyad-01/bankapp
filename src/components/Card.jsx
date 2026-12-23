import styles from './Card.module.css';

export default function Card({ titre, children }) {
  return (
    <div className={styles.card}>
      {titre && <h3 className={styles.titre}>{titre}</h3>}
      {children}
    </div>
  );
}








