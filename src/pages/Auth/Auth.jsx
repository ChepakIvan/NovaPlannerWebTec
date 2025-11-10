import styles from './Auth.module.css'
export default function Auth() {
  return (
    <section className={styles.auth}>
      <h2>Авторизація</h2>
      <form className={styles.form}>
        <input className={styles.input} placeholder="Email" />
        <input className={styles.input} type="password" placeholder="Пароль" />
        <button className={styles.button}>Увійти</button>
      </form>
    </section>
  )
}
