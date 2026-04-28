import React from 'react';
import '../App.css';

const Footer = () => {
  return (
    <footer className="footer" style={{ background: "white", padding: "4rem 2rem", marginTop: "4rem", borderTop: "1px solid #eee" }}>
      <div className="footer-container" style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem" }}>
        <div className="footer-section">
          <h3 style={{ color: "var(--primary-color)", marginBottom: "1.5rem" }}>Global Handloom</h3>
          <p style={{ color: "#666", fontSize: "0.9rem", lineHeight: "1.6" }}>Connecting traditional artisans with global buyers. Empowering heritage through technology.</p>
        </div>
        <div className="footer-section">
          <h4 style={{ marginBottom: "1.5rem" }}>Quick Links</h4>
          <ul style={{ listStyle: "none", padding: 0, fontSize: "0.9rem" }}>
            <li style={{ marginBottom: "0.5rem" }}><a href="/" style={{ textDecoration: "none", color: "#666" }}>Home</a></li>
            <li style={{ marginBottom: "0.5rem" }}><a href="/products" style={{ textDecoration: "none", color: "#666" }}>Products</a></li>
            <li style={{ marginBottom: "0.5rem" }}><a href="/register" style={{ textDecoration: "none", color: "#666" }}>Become a Seller</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4 style={{ marginBottom: "1.5rem" }}>Support</h4>
          <ul style={{ listStyle: "none", padding: 0, fontSize: "0.9rem" }}>
            <li style={{ marginBottom: "0.5rem" }}><a href="#" style={{ textDecoration: "none", color: "#666" }}>Help Center</a></li>
            <li style={{ marginBottom: "0.5rem" }}><a href="#" style={{ textDecoration: "none", color: "#666" }}>Shipping Policy</a></li>
            <li style={{ marginBottom: "0.5rem" }}><a href="#" style={{ textDecoration: "none", color: "#666" }}>Return Policy</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4 style={{ marginBottom: "1.5rem" }}>Contact Us</h4>
          <p style={{ color: "#666", fontSize: "0.9rem" }}>Email: support@globalhandloom.com</p>
          <p style={{ color: "#666", fontSize: "0.9rem" }}>Phone: +91 1234567890</p>
        </div>
      </div>
      <div className="footer-bottom" style={{ textAlign: "center", marginTop: "3rem", color: "#999", fontSize: "0.8rem" }}>
        &copy; 2026 Global Handloom Marketplace. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
