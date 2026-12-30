import { useContext } from 'react'
import Layout from '../layout/layout/Layout'
import './App.css'
import Login from '../auth/login/Login'
import AuthContext from '../auth/auth/AuthContext'
import Signup from '../auth/signup/Signup'

function App() {

  const { jwt } = useContext(AuthContext)

  return (
    <>
      {/* instead of <Login /> I'd expect to draw a component that contains both <Login /> and <Signup /> */}
      {!jwt && <>
        <Login />
        <Signup />
      </>
      } 
      {jwt && <Layout />}
    </>
  )
}

export default App
