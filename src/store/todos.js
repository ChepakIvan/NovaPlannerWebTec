import { create } from 'zustand'

export const useTodoStore = create((set) => ({
  todos: [{ id: 1, text: 'Спробувати Cypress', done: false }],
  addTodo: (text) => set((state) => ({ todos: [...state.todos, { id: Date.now(), text, done: false }] })),
  toggle: (id) => set((state) => ({ todos: state.todos.map(t => t.id===id ? { ...t, done: !t.done } : t) })),
  remove: (id) => set((state) => ({ todos: state.todos.filter(t => t.id !== id) })),
}))
