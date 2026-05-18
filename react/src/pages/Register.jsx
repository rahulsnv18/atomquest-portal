import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "Employee",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      alert("Registration Successful!");

      navigate("/login");

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="brand">
          <div className="brand-icon">⬡</div>
          <span>YourApp</span>
        </div>

        <div className="tagline">
          <h1>Create<br />account.</h1>
          <p>Start your innovation journey.</p>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <h2>Register</h2>

          {error && (
            <div className="error-banner">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="field">
              <label>Name</label>

              <input
                type="text"
                name="name"
                placeholder="Rahul"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label>Email</label>

              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label>Password</label>

              <input
                type="password"
                name="password"
                placeholder="********"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>
            <div className="field">
  <label>Role</label>

  <select
    name="role"
    value={form.role}
    onChange={handleChange}
    required
  >
    <option value="Employee">Employee</option>
    <option value="Manager">Manager</option>
    <option value="Admin">Admin</option>
  </select>
</div>

            <button type="submit" className="btn-login">
              Register
            </button>

          </form>

          <p className="register-link">
            Already have an account? <Link to="/login">Login</Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Register;