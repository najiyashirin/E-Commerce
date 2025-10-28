import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Login from './Pages/Login'
import SignUp from './Pages/SignUp'

function App() {
  return (
    <div>
      <Link to='/signup'>Sign Up</Link><br />
      <Link to='/login'>Login</Link>

      <Routes>
        <Route path='/signup' element={<SignUp/>}/>
        <Route path='/login' element={<Login/>}/>
      </Routes>
    </div>
  )
}

export default App