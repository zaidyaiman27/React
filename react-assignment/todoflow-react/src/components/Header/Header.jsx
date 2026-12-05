import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.logo} href="#" aria-label="TodoFlow home">
        <span className={styles.logoMark}>✓</span>
        <span>TodoFlow</span>
      </a>
      <span className={styles.subtitle}>Make room for what matters</span>
    </header>
  );
}
