import axios from "axios";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [goals, setGoals] = useState([]);
  const role = user?.role || "Employee";

  useEffect(() => {
  fetchGoals();
}, []);

const fetchGoals = async () => {

  try {

    const response = await axios.get(
      "http://localhost:5000/api/ideas"
    );

    setGoals(response.data.data);

  } catch (err) {

    console.log(err);
  }
};

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="dashboard">
        <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
  <Link to="/idea-generator">
    <button className="btn-logout">
      Generate AI Idea
    </button>
  </Link>

  <Link to="/saved-ideas">
    <button className="btn-logout">
      Saved Ideas
    </button>
  </Link>
</div>
      <nav className="dash-nav">
        <div className="nav-brand">⬡ YourApp</div>
        <div className="nav-right">
          <span className="nav-email">{user?.email}</span>
          <button className="btn-logout" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <main className="dash-main">
        <div className="dash-hero">
          <span className="dash-badge">
              {role} Dashboard
          </span>
          <h1>Welcome back, <span>{user?.name || "User"}</span></h1>
          <p>Role-based goal tracking and performance management portal.</p>
        </div>

        <div className="dash-cards">
          <p>
  Role-based goal tracking and performance management portal.
</p>

<div className="dash-cards">

  <div className="dash-card">
    <div className="card-icon">🎯</div>
    <h3>Total Goals</h3>
    <p>Track and manage employee goals efficiently.</p>
  </div>

  <div className="dash-card">
    <div className="card-icon">📈</div>
    <h3>Quarterly Reviews</h3>
    <p>Monitor Q1, Q2, Q3 and annual performance.</p>
  </div>

  <div className="dash-card">
    <div className="card-icon">✅</div>
    <h3>Approval Workflow</h3>
    <p>Managers can approve or reject submitted goals.</p>
  </div>

   <div className="dash-card">
  <div className="card-icon">📌</div>

  <h3>Total Goals</h3>

  <p>{goals.length}</p>
</div>

<div className="dash-card">
  <div className="card-icon">✅</div>

  <h3>Approved Goals</h3>

  <p>
    {
      goals.filter(
        (goal) => goal.status === "Approved"
      ).length
    }
  </p>
</div>

<div className="dash-card">
  <div className="card-icon">⏳</div>

  <h3>Pending Goals</h3>

  <p>
    {
      goals.filter(
        (goal) => goal.status === "Pending"
      ).length
    }
  </p>
</div>

  {role === "Manager" && (
    <div className="dash-card">
      <div className="card-icon">👨‍💼</div>
      <h3>Team Management</h3>
      <p>Review and manage employee performance.</p>
    </div>
  )}

  {role === "Admin" && (
    <div className="dash-card">
      <div className="card-icon">⚙️</div>
      <h3>Admin Controls</h3>
      <p>Manage users, approvals and audit logs.</p>
    </div>
  )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;