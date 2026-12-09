import { Link, useLocation } from 'react-router-dom'
import { AuthControls, isAdminUser, useAuthentication } from '../../auth/auth'
import './layout.css'

export default function Layout({ children }) {
  const location = useLocation()
  const { user, enabled } = useAuthentication()
  const isInitialPage = location.pathname === '/'
  const isAdmin = enabled && isAdminUser(user)

  return (
    <div className="app">
      {!isInitialPage && (
        <header className="header">
          <h1> TV DE TUBO</h1>
          <div className="header-actions">
            {isAdmin && (
              <Link className="header-admin-link" to="/admin">
                Administração
              </Link>
            )}
            {isAdmin && <AuthControls />}
          </div>
        </header>
      )}

      <main className="main-content">
        {children}
      </main>
    </div>
  )
}