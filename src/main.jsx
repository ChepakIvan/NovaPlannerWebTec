import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import Home from './pages/Home/Home.jsx'
import Planner from './pages/Planner/Planner.jsx'
import About from './pages/About/About.jsx'
import Auth from './pages/Auth/Auth.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'planner', element: <Planner /> },
      { path: 'about', element: <About /> },
      { path: 'auth', element: <Auth /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
