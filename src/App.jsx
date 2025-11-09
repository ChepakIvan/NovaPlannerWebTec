import { Link, Outlet, useLocation } from 'react-router-dom'
import Logo from './shared/Logo.jsx'

export default function App() {
  const location = useLocation()
  return (
    <div className="container">
      <header className="navbar">
        <Logo />
        <nav>
          <Link className={location.pathname==='/' ? 'active' : ''} to="/">Головна</Link>
          <Link className={location.pathname.startsWith('/todos') ? 'active' : ''} to="/todos">Завдання</Link>
          <Link className={location.pathname.startsWith('/about') ? 'active' : ''} to="/about">Про проєкт</Link>
        </nav>
      </header>
      <main>
        <section className="hero">
          <h1>React + Cypress Starter</h1>
          <p>Мінімальний шаблон з git-hooks, ESLint, Prettier, компонентними та e2e-тестами.</p>
        </section>
        <Outlet />
      </main>
      <footer className="footer">© 2025</footer>
    </div>
  )
}
