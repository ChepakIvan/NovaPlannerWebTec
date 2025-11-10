import styles from './Home.module.css'
export default function Home() {
  return (
    <section className={styles.hero}>
      <h1>Ласкаво просимо до NovaPlanner</h1>
      <p>Легка система планування завдань. Це демо-скелет без бізнес-логіки.</p>
    </section>
  )
}
