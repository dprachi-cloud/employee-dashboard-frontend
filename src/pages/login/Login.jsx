import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const Login = () => {

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://172.104.206.193:8080/api/login",
        form
      );

      localStorage.setItem("user", JSON.stringify(res.data));
      alert("Login Successful");
      navigate("/dashboard");

    } catch (err) {
      alert(err.response.data);
    }
  };

  return (
    <div className="full-center">
      <div className="theme-card">
        <h2>Employee Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            required
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Enter Password"
            required
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button type="submit" className="theme-btn">Login</button>
        </form>

        <p   className="theme-link" onClick={() => navigate("/register")}>
          Don't have an account? Register
        </p>
      </div>
    </div>
  );
};

export default Login;
