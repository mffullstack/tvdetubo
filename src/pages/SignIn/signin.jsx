import { SignIn } from '@clerk/react'
import './signin.css'

export default function SignInPage() {
  return (
    <div className="signin-container">
      <div className="signin-wrapper">
        <h1>Faça Login</h1>
        <div className="signin-form">
          <SignIn />
        </div>
      </div>
    </div>
  )
}
