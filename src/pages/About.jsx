export default function About() {
  return (
    <section className="card">
      <h2>Про проєкт</h2>
      <p>Цей шаблон демонструє базовий стек: React, ESLint, Prettier, Husky git-hooks і Cypress (компонентні та e2e тести).</p>
      <ul>
        <li>Компонентні тести — перевіряють окремі UI-компоненти.</li>
        <li>End-to-end — клікають справжній інтерфейс у браузері.</li>
      </ul>
    </section>
  )
}
