import Header from "../../components/Header/Header";
import TodoForm from "../../components/TodoForm/TodoForm";
import SearchBar from "../../components/SearchBar/SearchBar";
import FilterButtons from "../../components/FilterButtons/FilterButtons";
import TodoCard from "../../components/TodoCard/TodoCard";
import Stats from "../../components/Stats/Stats";
import styles from "./Home.module.css";

const todos = [
  { id: 1, title: "Complete React assignment", description: "Finish the TodoFlow interface and review the component structure.", priority: "High", date: "Dec 06, 2026", completed: false },
  { id: 2, title: "Prepare project presentation", description: "Organize the key points and prepare a few slides for the demo.", priority: "Medium", date: "Dec 07, 2026", completed: false },
  { id: 3, title: "Review CSS Modules", description: "Practice scoped styles and responsive layouts.", priority: "Low", date: "Dec 08, 2026", completed: true }
];

export default function Home() {
  return (
    <div className={styles.appShell}>
      <div className={styles.container}>
        <Header />
        <main>
          <section className={styles.welcome}>
            <div><p className={styles.eyebrow}>YOUR WORKSPACE</p><h1>Good day. <span>Let's get things done.</span></h1><p className={styles.description}>A clear mind starts with an organized list.</p></div>
            <div className={styles.dateBadge}>◷ &nbsp; Saturday, December 5</div>
          </section>

          <Stats />

          <div className={styles.mainGrid}>
            <aside><TodoForm /></aside>
            <section className={styles.todos}>
              <div className={styles.sectionHeading}><div><h2>Your tasks</h2><p>You have a few things on your plate.</p></div><span className={styles.taskCount}>03 TASKS</span></div>
              <SearchBar />
              <FilterButtons />
              <div className={styles.list}>
                {todos.map((todo) => <TodoCard key={todo.id} {...todo} />)}
              </div>
              <p className={styles.footerNote}>You're doing great — keep the momentum going ✦</p>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
