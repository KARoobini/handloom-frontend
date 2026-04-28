import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, Search, Bell, Menu, X, ChevronDown } from "lucide-react";
import authService from "../services/authService";
import "../App.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const user = authService.getCurrentUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    authService.logout();
    navigate("/login");
  };

  const categories = [
    "Home",
    "Women's Wear",
    "Men's Wear",
    "Kids' Wear",
    "Jewelry",
    "Bollywood Style",
    "New Arrivals",
    "Wedding Wears",
    "Bollywood Replica",
    "Ready To Ship"
  ];

  const handleCategoryClick = (category) => {
    if (category === "Home") {
      navigate("/");
    } else {
      navigate(`/?category=${category}`);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const query = e.target.elements.search.value;
    if (query) {
      navigate(`/?search=${query}`);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-top">
        <Link to="/" className="navbar-logo">
          <span className="logo-main">INDIAN</span>
          <span className="logo-sub">TRENDZ</span>
        </Link>

        <form className="search-container" onSubmit={handleSearch}>
          <select className="search-category-select">
            <option>All</option>
            <option>Sarees</option>
            <option>Salwar Kameez</option>
            <option>Lehengas</option>
          </select>
          <div className="search-bar">
            <input name="search" type="text" placeholder="Search for a jewelry, apparel, Celebrity, SKU, Color, Fabric..." />
          </div>
          <button type="submit" className="search-btn">Go</button>
        </form>

        <div className="nav-actions">
          {user ? (
            <Link to="/dashboard" className="nav-action-item">
              <User size={20} />
              <span>Account</span>
            </Link>
          ) : (
            <Link to="/login" className="nav-action-item">
              <User size={20} />
              <span>Login</span>
            </Link>
          )}
          <Link to="/cart" className="nav-action-item">
            <div className="cart-icon-wrapper">
              <ShoppingCart size={20} />
              <span className="cart-count">0</span>
            </div>
            <span>Cart</span>
          </Link>
          <div className="nav-action-item">
            <Bell size={20} />
            <span>Alerts</span>
          </div>
          {user && (
            <button onClick={handleLogout} className="nav-action-item" style={{background: 'none', border: 'none', cursor: 'pointer'}}>
              <User size={20} />
              <span>Logout</span>
            </button>
          )}
        </div>
      </div>

      <div className="navbar-categories">
        <ul className="categories-container">
          {categories.map((cat, index) => (
            <li 
              key={index} 
              className={`category-item ${cat === "Home" ? "active" : ""}`}
              onClick={() => handleCategoryClick(cat)}
            >
              {cat} {index > 0 && index < 5 && <ChevronDown size={12} style={{display: 'inline'}} />}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
