import styles from "./FilterButtons.module.css";

export default function FilterButtons() {
  return (
    <div className={styles.filters} aria-label="Todo filters">
      <button type="button" className={styles.active}>All <span>5</span></button>
      <button type="button">Active <span>3</span></button>
      <button type="button">Completed <span>2</span></button>
    </div>
  );
}
