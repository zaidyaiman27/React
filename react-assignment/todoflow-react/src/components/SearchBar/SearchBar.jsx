import styles from "./SearchBar.module.css";

export default function SearchBar() {
  return (
    <label className={styles.searchWrap}>
      <span aria-hidden="true">⌕</span>
      <input type="search" placeholder="Search your tasks..." aria-label="Search your tasks" />
      <kbd>⌘ K</kbd>
    </label>
  );
}
