import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'
import { useLocation } from 'react-router-dom'
import './layout.css'

export default function Layout({ children }) {
  const location = useLocation()
  const isInitialPage = location.pathname === '/'

  return (
    <div className="app">
      {!isInitialPage && (
        <header className="header">
          <h1>TV de Tubo </h1>
          <div className="auth-buttons">
            <Show when="signed-out">
              <SignInButton mode="modal">
                <button className="btn-auth">Login</button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="btn-auth btn-signup">Registrar</button>
              </SignUpButton>
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
          </div>
        </header>
      )}

      <main className="main-content">
        {children}
      </main>
    </div>
  )
}
