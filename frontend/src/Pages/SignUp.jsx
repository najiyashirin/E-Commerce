import { useState } from "react";
import { Link } from "react-router-dom";
import { signup } from "../api/userAuth";
import "../Pages/Signup.module.css"

function SignUp() {
  const user = "Shirin";
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await signup(formData);
      
      // ✅ SUCCESS: Extract the message from the response data object
      setMessage(response.data.message);
      
      // Optional: Clear the form fields upon successful signup
      setFormData({ name: "", email: "", password: "" }); 

    } catch (error) {
      // ⚠️ ERROR: Extract the message from the error response data object
      // The backend returns { message: "Email already in use." } for errors.
      const errorMessage = error.response?.data?.message || "Something went wrong during signup.";
      setMessage(errorMessage);
    }
  };

  return (
    <>
      <h1>Welcome {user ? user : "guest"}</h1>
      <div className="signup_page">
        <div>SignUp</div>
        <br />
        <form onSubmit={handleSubmit}>
          <label>Name:</label>
          <br />
          <input
            type="text"
            name="name"
            placeholder="username"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <br />
          <br />
          <label>Email</label>
          <br />
          <input
            type="text"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <br />
          <br />
          <label>Password</label>
          <br />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <br />
          <br />
          <button type="submit">Sign Up</button>
        </form>
        {message && <p>{message}</p>}
        <br />
        <Link to={"/login"}>Login</Link>
      </div>
    </>
  );
}

export default SignUp;