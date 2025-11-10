import styles from './Auth.module.css'

export default function Auth() {
  return (
    <section className={styles.auth}>
      <div className={styles.card}>
        <h2>Увійти</h2>
        <input className={styles.input} placeholder="Email" />
        <input className={styles.input} type="password" placeholder="Пароль" />
        <button className={styles.btnPrimary}>Увійти</button>
      </div>

      <div className={styles.card}>
        <h2>Реєстрація</h2>
        <input className={styles.input} placeholder="Email" />
        <input className={styles.input} type="password" placeholder="Пароль" />
        <input className={styles.input} type="password" placeholder="Підтвердження" />
        <button className={styles.btnGhost}>Створити акаунт</button>
      </div>
    </section>
  )
}
