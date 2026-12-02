import { SignUp } from '@clerk/react'
import './signup.css'

export default function SignUpPage() {
  return (
    <div className="signup-container">
      <div className="signup-wrapper">
        <h1>Criar Conta</h1>
        <div className="signup-form">
          <SignUp />
        </div>
      </div>
    </div>
  )
}
