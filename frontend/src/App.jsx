import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Login from './Pages/Login.jsx' // Corrected import path
import SignUp from './Pages/SignUp.jsx' // Corrected import path

// Simple Home Component
const Home = () => (
    <div className="text-center p-8">
        <h1 className="text-3xl font-bold mb-4">Welcome to E-Commerce!</h1>
        <p className="text-lg text-gray-600">Please sign up or log in to continue.</p>
    </div>
);

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
        {/* Navigation Header */}
        <nav className="bg-white shadow p-4 flex justify-end space-x-4">
            <Link to='/' className="text-blue-600 hover:text-blue-800">Home</Link>
            <Link to='/signup' className="text-blue-600 hover:text-blue-800">Sign Up</Link>
            <Link to='/login' className="text-blue-600 hover:text-blue-800">Login</Link>
        </nav>

        {/* Router View */}
        <main className="container mx-auto p-4">
            <Routes>
                <Route path='/' element={<Home/>}/>
                <Route path='/signup' element={<SignUp/>}/>
                <Route path='/login' element={<Login/>}/>
                {/* Future Protected Routes would go here, e.g.: */}
                {/* <Route path='/add-product' element={<AddProductPage/>}/> */}
            </Routes>
        </main>
    </div>
  )
}

export default App
