import styles from './Planner.module.css'

export default function Planner() {
  return (
    <section>
      <h2>Планер</h2>
      <div className={styles.grid}>
        <div className={styles.card}>
          <h3>Нове завдання</h3>
          <div className={styles.formRow}>
            <input className={styles.input} placeholder="Назва" />
            <input className={styles.input} type="date" />
            <select className={styles.input}>
              <option>Без категорії</option>
              <option>Навчання</option>
              <option>Робота</option>
            </select>
            <button className={styles.btnPrimary}>Додати</button>
          </div>
        </div>

        <div className={styles.card}>
          <h3>Список</h3>
          <ul className={styles.list}>
            <li className={styles.item}>
              <label><input type="checkbox" /> Приклад завдання</label>
              <button className={styles.btnGhost}>Видалити</button>
            </li>
            <li className={styles.item}>
              <label><input type="checkbox" /> Другий приклад</label>
              <button className={styles.btnGhost}>Видалити</button>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
