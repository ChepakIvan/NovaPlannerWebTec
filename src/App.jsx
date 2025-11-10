import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import { Outlet } from 'react-router-dom'

export default function App() {
  return (
    <div>
      <Header />
      <main style={{ maxWidth: 1024, margin: '0 auto', padding: 24 }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
