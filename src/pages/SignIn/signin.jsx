import { Navigate, useSearchParams } from 'react-router-dom'
import { AuthenticationPage } from '../../auth/auth'
import './signin.css'

export default function SignInPage() {
  const [searchParams] = useSearchParams()
  const isAdminLogin = searchParams.get('redirect_url') === '/admin'

  if (!isAdminLogin) return <Navigate to="/admin" replace />

  return <AuthenticationPage type="sign-in" redirectUrl="/admin" />
}
