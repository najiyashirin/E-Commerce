import { useState } from "react";
import { Link } from "react-router-dom";
import { signup } from "../api/userAuth";

function SignUp() {
  const user = "Aldona";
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
      // const response = await axios.post("https://sample-e.onrender.com/signup", formData);
      // const response=await api.post("/signup",formData)
      const response = await signup(formData);
      console.log(response.data);
      
      setMessage(response.data);
    } catch (error) {
      setMessage(error.response?.data || "Something went wrong");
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
