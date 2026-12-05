import styles from "./TodoForm.module.css";

export default function TodoForm() {
  return (
    <section className={styles.panel}>
      <div className={styles.heading}>
        <div>
          <h2>Add a task</h2>
          <p>Capture something you want to get done.</p>
        </div>
        <span className={styles.plus}>＋</span>
      </div>

      <form className={styles.form}>
        <label htmlFor="todo-title">Title</label>
        <input id="todo-title" type="text" placeholder="e.g. Prepare project brief" />

        <label htmlFor="todo-description">Description</label>
        <textarea id="todo-description" rows="4" placeholder="Add a few details..." />

        <label htmlFor="todo-priority">Priority</label>
        <select id="todo-priority" defaultValue="Medium">
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button type="button" className={styles.addButton}>＋ Add Todo</button>
      </form>
      <p className={styles.helper}>A little progress each day adds up.</p>
    </section>
  );
}
