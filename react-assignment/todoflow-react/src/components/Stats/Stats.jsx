import styles from "./Stats.module.css";

const items = [
  { label: "Total tasks", value: "05", note: "Across your list", icon: "▤" },
  { label: "In progress", value: "03", note: "Keep it moving", icon: "◷" },
  { label: "Completed", value: "02", note: "Great work!", icon: "✓" }
];

export default function Stats() {
  return (
    <section className={styles.stats} aria-label="Task statistics">
      {items.map((item) => (
        <article className={styles.stat} key={item.label}>
          <span className={styles.icon}>{item.icon}</span>
          <div><p>{item.label}</p><strong>{item.value}</strong><small>{item.note}</small></div>
        </article>
      ))}
    </section>
  );
}
