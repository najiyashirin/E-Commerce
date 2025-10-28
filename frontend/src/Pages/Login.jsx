import { useState } from 'react'
import axios from "axios";
import { Link } from 'react-router-dom';
import { login } from '../api/userAuth'; // Assuming this uses your configured API instance
import "../Pages/Login.module.css"

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("")

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await login(formData)
      
      // Check for the token in the response data
      const { token, message } = response.data;

      if (token) {
        // 🔑 1. STORE THE JWT IN LOCAL STORAGE
        localStorage.setItem('authToken', token);

        // 2. Update the message and potentially redirect
        setMessage(message + ' Token stored successfully!');
        
        // 3. Optional: Redirect the user to a protected page (e.g., dashboard)
        // navigate('/dashboard'); 

      } else {
        // This case should ideally not happen if the backend is working correctly
        setMessage(message || 'Login successful, but no token received.');
      }
      
    } catch (error) {
      // ⚠️ Use error.response.data.message as the backend sends JSON error objects
      const errorMessage = error.response?.data?.message || "An unknown error occurred.";
      setMessage(errorMessage);
    }
  };

  return (
    <>
      <div>Login</div>
      <form onSubmit={handleSubmit}>
        <br />
        <label htmlFor="">Email: </label>
        <input type="text"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required />
        <br />
        <label htmlFor="">Password: </label>
        <input type="password"
          name='password'
          value={formData.password}
          onChange={handleChange}
          required
        />
        <br />
        <button type='submit'>Login</button>
      </form>
      {/* 💡 Display the message content, not the whole response object */}
      {message && <p>{message}</p>} 
      <br />
      <Link to={'/signup'}>Sign Up</Link>
    </>

  );
}

export default Login