import styles from "./TodoCard.module.css";

export default function TodoCard({ title, description, priority, date, completed }) {
  return (
    <article className={`${styles.card} ${completed ? styles.isCompleted : ""}`}>
      <div className={styles.check} aria-hidden="true">{completed ? "✓" : ""}</div>
      <div className={styles.body}>
        <div className={styles.titleRow}>
          <h3>{title}</h3>
          <span className={`${styles.priority} ${styles[priority.toLowerCase()]}`}>{priority}</span>
        </div>
        <p>{description}</p>
        <span className={styles.date}>▦ &nbsp;{date}</span>
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.edit}>Edit</button>
        <button type="button" className={styles.delete}>Delete</button>
        <button type="button" className={styles.complete}>{completed ? "Completed" : "Complete"}</button>
      </div>
    </article>
  );
}
