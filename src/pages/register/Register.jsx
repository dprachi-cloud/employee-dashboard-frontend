import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const Register = () => {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://172.104.206.193:8080/api/register",
        form
      );

      alert("Registration Successful");
    navigate("/");
    } catch (err) {
      alert(err.response.data);
    }
  };

  return (
    <div className="full-center">
      <div className="theme-card">
        <h2>Create Account</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            required
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email Address"
            required
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Create Password"
            required
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button type="submit" className="theme-btn">Register</button>
        </form>

        <p  className="theme-link"  onClick={() => navigate("/")}>
          Already have an account? Login
        </p>
      </div>
    </div>
  );
};

export default Register;
