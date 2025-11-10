import styles from './Header.module.css'
import NavLink from '../NavLink/NavLink.jsx'

export default function Header() {
  return (
    <header className={styles.wrap}>
      <div className={styles.logo}>NovaPlanner</div>
      <nav className={styles.nav}>
        <NavLink to="/">Головна</NavLink>
        <NavLink to="/planner">Планер</NavLink>
        <NavLink to="/about">Про проєкт</NavLink>
        <NavLink to="/auth">Увійти</NavLink>
      </nav>
    </header>
  )
}
