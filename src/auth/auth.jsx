import { cloneElement, createContext, useContext } from 'react'
import {
  ClerkProvider,
  Show,
  SignIn,
  SignInButton,
  SignUp,
  SignUpButton,
  UserButton,
  useUser,
} from '@clerk/react'
import { ptBR } from '@clerk/localizations'
import { Navigate, useNavigate } from 'react-router-dom'

export const AUTH_ENABLED = import.meta.env.VITE_AUTH_ENABLED === 'true'

const AuthContext = createContext({
  enabled: false,
  user: null,
  isLoaded: true,
})

function ClerkAuthProvider({ children }) {
  const { user, isLoaded } = useUser()

  return (
    <AuthContext.Provider value={{ enabled: true, user, isLoaded }}>
      {children}
    </AuthContext.Provider>
  )
}

export function AuthProvider({ children }) {
  if (!AUTH_ENABLED) {
    return (
      <AuthContext.Provider value={{ enabled: false, user: null, isLoaded: true }}>
        {children}
      </AuthContext.Provider>
    )
  }

  return (
    <ClerkProvider
      publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY}
      localization={ptBR}
      afterSignInUrl="/home"
      afterSignUpUrl="/home"
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
    >
      <ClerkAuthProvider>{children}</ClerkAuthProvider>
    </ClerkProvider>
  )
}

export function useAuthentication() {
  return useContext(AuthContext)
}

export function isAdminUser(user) {
  return user?.publicMetadata?.role === 'admin'
}

export function AuthAction({ type, children }) {
  const { enabled } = useAuthentication()
  const navigate = useNavigate()

  if (!enabled) {
    return cloneElement(children, {
      onClick: (event) => {
        children.props.onClick?.(event)
        if (!event.defaultPrevented) navigate('/canais')
      },
    })
  }

  const Button = type === 'sign-in' ? SignInButton : SignUpButton
  return <Button mode="modal">{children}</Button>
}

export function AuthControls() {
  const { enabled } = useAuthentication()

  if (!enabled) return null

  return (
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
  )
}

export function AuthenticationPage({ type, redirectUrl }) {
  const { enabled } = useAuthentication()

  if (!enabled) return <Navigate to="/canais" replace />

  const isSignIn = type === 'sign-in'
  const title = isSignIn ? 'Faça Login' : 'Criar Conta'
  const className = isSignIn ? 'signin' : 'signup'
  const Component = isSignIn ? SignIn : SignUp

  return (
    <div className={`${className}-container`}>
      <div className={`${className}-wrapper`}>
        <h1>{title}</h1>
        <div className={`${className}-form`}>
          <Component
            forceRedirectUrl={isSignIn ? redirectUrl : undefined}
            fallbackRedirectUrl={isSignIn ? redirectUrl : undefined}
          />
        </div>
      </div>
    </div>
  )
}
