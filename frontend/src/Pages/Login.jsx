import { useState } from 'react'
import axios from "axios";
import { Link } from 'react-router-dom';
import {login} from '../api/userAuth';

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
      // const response = await axios.post("https://sample-e.onrender.com/login", formData);
      // const response=await api.post("/login",formData)
      const response=await login(formData)

      setMessage(response.data);
    } catch (error) {
      setMessage(error.response?.data || "Something went wrong");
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
      {message && <p>{message}</p>}
      <br />
      <Link to={'/signup'}>Sign Up</Link>
    </>

  );
}

export default Login