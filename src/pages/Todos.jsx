import { useState } from 'react'
import { useTodoStore } from '../store/todos.js'
import Button from '../shared/Button.jsx'

export default function Todos() {
  const { todos, addTodo, toggle, remove } = useTodoStore()
  const [text, setText] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    addTodo(text.trim())
    setText('')
  }

  return (
    <section className="card">
      <h2 className="row" style={{justifyContent:'space-between'}}>
        <span>Список завдань</span>
        <span className="badge">{todos.length} шт.</span>
      </h2>
      <form className="row" onSubmit={submit}>
        <input placeholder="Нове завдання..." value={text} onChange={(e)=>setText(e.target.value)} />
        <Button type="submit">Додати</Button>
      </form>
      <ul className="list">
        {todos.map(t => (
          <li key={t.id}>
            <label style={{display:'flex', gap:8, alignItems:'center'}}>
              <input type="checkbox" checked={t.done} onChange={()=>toggle(t.id)} />
              <span style={{textDecoration: t.done ? 'line-through' : 'none'}}>{t.text}</span>
            </label>
            <Button className="secondary" onClick={()=>remove(t.id)}>Видалити</Button>
          </li>
        ))}
      </ul>
    </section>
  )
}
