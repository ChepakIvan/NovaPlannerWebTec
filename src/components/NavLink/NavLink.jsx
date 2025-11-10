import { NavLink as RRLink } from 'react-router-dom'
import styles from './NavLink.module.css'
export default function NavLink({ to, children }) {
  return (
    <RRLink
      to={to}
      className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
    >
      {children}
    </RRLink>
  )
}
