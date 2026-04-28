import React from "react";
import authService from "../services/authService";
import { Navigate, Link } from "react-router-dom";

const Dashboard = () => {
  const user = authService.getCurrentUser();

  if (!user) {
    return <Navigate to="/login" />;
  }

  const role = user.roles[0];

  switch (role) {
    case "ROLE_ADMIN":
      return <AdminDashboard user={user} />;
    case "ROLE_ARTISAN":
      return <ArtisanDashboard user={user} />;
    case "ROLE_MARKETING":
      return <MarketingDashboard user={user} />;
    default:
      return <BuyerDashboard user={user} />;
  }
};

const AdminDashboard = ({ user }) => (
  <div style={{ padding: "2rem" }}>
    <h1>Admin Dashboard</h1>
    <p>Welcome, {user.username} (Admin)</p>
    <div className="dashboard-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginTop: "2rem" }}>
      <div className="card" style={{ background: "white", padding: "1.5rem", borderRadius: "8px" }}>
        <h3>Manage Users</h3>
        <p>Total Users: 150</p>
      </div>
      <div className="card" style={{ background: "white", padding: "1.5rem", borderRadius: "8px" }}>
        <h3>Product Verification</h3>
        <p>Pending: 5 products</p>
      </div>
    </div>
  </div>
);

const ArtisanDashboard = ({ user }) => (
  <div style={{ padding: "2rem" }}>
    <h1>Artisan Dashboard</h1>
    <p>Welcome, {user.username} (Artisan)</p>
    <div className="dashboard-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginTop: "2rem" }}>
      <div className="card" style={{ background: "white", padding: "1.5rem", borderRadius: "8px" }}>
        <h3>My Products</h3>
        <button className="auth-btn" style={{ width: "auto", marginTop: "1rem" }}>Add New Product</button>
      </div>
      <div className="card" style={{ background: "white", padding: "1.5rem", borderRadius: "8px" }}>
        <h3>Orders Received</h3>
        <p>Active Orders: 3</p>
      </div>
    </div>
  </div>
);

const MarketingDashboard = ({ user }) => (
  <div style={{ padding: "2rem" }}>
    <h1>Marketing Dashboard</h1>
    <p>Welcome, {user.username} (Marketing Specialist)</p>
    <div className="dashboard-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginTop: "2rem" }}>
      <div className="card" style={{ background: "white", padding: "1.5rem", borderRadius: "8px" }}>
        <h3>Active Campaigns</h3>
        <p>Current: 2 campaigns</p>
      </div>
      <div className="card" style={{ background: "white", padding: "1.5rem", borderRadius: "8px" }}>
        <h3>Analytics</h3>
        <p>Campaign Reach: 1.2k</p>
      </div>
    </div>
  </div>
);

const BuyerDashboard = ({ user }) => (
  <div style={{ padding: "2rem" }}>
    <h1>My Account</h1>
    <p>Welcome, {user.username}</p>
    <div className="dashboard-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginTop: "2rem" }}>
      <div className="card" style={{ background: "white", padding: "1.5rem", borderRadius: "8px" }}>
        <h3>Order History</h3>
        <Link to="/orders">View all orders</Link>
      </div>
      <div className="card" style={{ background: "white", padding: "1.5rem", borderRadius: "8px" }}>
        <h3>Profile Settings</h3>
        <p>Email: {user.email}</p>
      </div>
    </div>
  </div>
);

export default Dashboard;
