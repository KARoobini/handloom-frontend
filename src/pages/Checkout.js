import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import authService from "../services/authService";
import "../App.css";

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [address, setAddress] = useState({
    street: "",
    city: "",
    state: "",
    zipCode: "",
    phone: ""
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  useEffect(() => {
    if (user) {
      api.get(`cart/user/${user.id}`).then((res) => {
        setCartItems(res.data);
      });
    }
  }, [user]);

  const total = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleInputChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        buyer: { id: user.id },
        shippingAddress: `${address.street}, ${address.city}, ${address.state} - ${address.zipCode}`,
        totalAmount: total,
        status: "PENDING",
        orderItems: cartItems.map(item => ({
          product: { id: item.product.id },
          quantity: item.quantity,
          price: item.product.price
        }))
      };

      await api.post("orders", orderData);
      
      // Clear cart after order
      await api.delete(`cart/user/${user.id}`);
      
      setMessage("Order placed successfully!");
      setTimeout(() => navigate("/orders"), 2000);
    } catch (error) {
      setMessage("Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-container" style={{ padding: "2rem", maxWidth: "1000px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
      <div className="shipping-info">
        <h2>Shipping Address</h2>
        <form onSubmit={handlePlaceOrder}>
          <div className="form-group" style={{ marginBottom: "1rem" }}>
            <label>Street Address</label>
            <input type="text" name="street" value={address.street} onChange={handleInputChange} required className="auth-input" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
            <div className="form-group">
              <label>City</label>
              <input type="text" name="city" value={address.city} onChange={handleInputChange} required className="auth-input" />
            </div>
            <div className="form-group">
              <label>State</label>
              <input type="text" name="state" value={address.state} onChange={handleInputChange} required className="auth-input" />
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
            <div className="form-group">
              <label>Zip Code</label>
              <input type="text" name="zipCode" value={address.zipCode} onChange={handleInputChange} required className="auth-input" />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" name="phone" value={address.phone} onChange={handleInputChange} required className="auth-input" />
            </div>
          </div>
          <button type="submit" disabled={loading || cartItems.length === 0} className="auth-btn">
            {loading ? "Placing Order..." : `Place Order (₹${total})`}
          </button>
        </form>
        {message && <p style={{ marginTop: "1rem", color: message.includes("success") ? "green" : "red" }}>{message}</p>}
      </div>

      <div className="order-summary" style={{ background: "white", padding: "1.5rem", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
        <h2>Order Summary</h2>
        <div className="cart-items-preview">
          {cartItems.map(item => (
            <div key={item.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem", fontSize: "0.9rem" }}>
              <span>{item.product.name} (x{item.quantity})</span>
              <span>₹{item.product.price * item.quantity}</span>
            </div>
          ))}
          <hr style={{ border: "0.5px solid #eee", margin: "1rem 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: "1.1rem" }}>
            <span>Total Amount</span>
            <span>₹{total}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
