import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/layout'
import InitialPage from './pages/Initial/initial'
import SignInPage from './pages/SignIn/signin'
import SignUpPage from './pages/SignUp/signup'
import CanalsPage from './pages/Canals/canals'
import Home from './pages/Home/home'
import StreamingPage from './pages/Streaming/streaming'
import AdminPage from './pages/Admin/admin'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<InitialPage />} />
          <Route path="/canais" element={<CanalsPage />} />
          <Route path="/home" element={<Home />} />
          <Route path="/streaming" element={<StreamingPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/sign-up" element={<SignUpPage />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
