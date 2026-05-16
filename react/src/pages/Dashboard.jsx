import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <nav className="dash-nav">
        <div className="nav-brand">⬡ YourApp</div>
        <div className="nav-right">
          <span className="nav-email">{user?.email}</span>
          <button className="btn-logout" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <main className="dash-main">
        <div className="dash-hero">
          <span className="dash-badge">✦ Dashboard</span>
          <h1>Welcome back, <span>{user?.name || "User"}</span></h1>
          <p>You're successfully authenticated. Your session is active.</p>
        </div>

        <div className="dash-cards">
          <div className="dash-card">
            <div className="card-icon">🔑</div>
            <h3>Authenticated</h3>
            <p>JWT token is valid and stored securely.</p>
          </div>
          <div className="dash-card">
            <div className="card-icon">🛡️</div>
            <h3>Protected Route</h3>
            <p>This page is only accessible after login.</p>
          </div>
          <div className="dash-card">
            <div className="card-icon">⚡</div>
            <h3>Session Active</h3>
            <p>Your session persists across page refreshes.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;