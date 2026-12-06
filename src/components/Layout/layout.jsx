import { useLocation } from 'react-router-dom'
import { AuthControls } from '../../auth/auth'
import './layout.css'

export default function Layout({ children }) {
  const location = useLocation()
  const isInitialPage = location.pathname === '/'

  return (
    <div className="app">
      {!isInitialPage && (
        <header className="header">
          <h1>TV DE TUBO </h1>
          <AuthControls />
        </header>
      )}

      <main className="main-content">
        {children}
      </main>
    </div>
  )
}
