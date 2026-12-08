import React from 'react'
import LoginPage from '../pages/LoginPage'
import SignUp from '../pages/SignUpPage'
import Navbar from '../components/NavbarPage'

const App = () => {
  return (
    <div>
      <Navbar/>
      <LoginPage/>
      <SignUp/>
    </div>
  )
}

export default App
