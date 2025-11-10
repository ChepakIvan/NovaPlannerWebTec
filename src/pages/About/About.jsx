import styles from './About.module.css'
export default function About() {
  return (
    <section className={styles.page}>
      <h2>Про проєкт</h2>
      <p>NovaPlanner — це навчальний React-застосунок, створений для демонстрації архітектури, маршрутизації та компонентного підходу.</p>
    </section>
  )
}
