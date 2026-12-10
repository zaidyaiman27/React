
import logo from "../../assets/hisably.png";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="/">
        <img
          className={styles.logo}
          src={logo}
          alt="Hisably Logo"
          style={{ width: "45px", height: "45px", objectFit: "contain" }}
        />

        <span>
          Hisably<span className={styles.dot}>.</span>
        </span>
      </a>

      <span className={styles.tagline}>
        A clearer view of your money
      </span>
    </header>
  );
}
