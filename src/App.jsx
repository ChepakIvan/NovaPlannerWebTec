import { Outlet } from 'react-router-dom'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main style={{ maxWidth: 1024, margin: '0 auto', padding: 24 }}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
