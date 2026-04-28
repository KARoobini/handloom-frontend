import React, { useState, useEffect } from "react";
import api from "../services/api";
import authService from "../services/authService";
import "../App.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = authService.getCurrentUser();

  useEffect(() => {
    if (user) {
      api.get(`orders/user/${user.id}`).then((res) => {
        setOrders(res.data);
        setLoading(false);
      }).catch(err => {
        console.error(err);
        setLoading(false);
      });
    }
  }, [user]);

  const getStatusColor = (status) => {
    switch (status) {
      case "PENDING": return "#ffa500";
      case "SHIPPED": return "#007bff";
      case "DELIVERED": return "#28a745";
      case "CANCELLED": return "#dc3545";
      default: return "#666";
    }
  };

  if (loading) return <p style={{ textAlign: "center", padding: "2rem" }}>Loading orders...</p>;

  return (
    <div className="orders-container" style={{ padding: "2rem", maxWidth: "900px", margin: "0 auto" }}>
      <h2 style={{ marginBottom: "2rem" }}>My Orders</h2>
      {orders.length === 0 ? (
        <p>You haven't placed any orders yet.</p>
      ) : (
        <div className="order-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card" style={{ background: "white", padding: "1.5rem", borderRadius: "8px", marginBottom: "1.5rem", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
                <div>
                  <span style={{ color: "#888", fontSize: "0.85rem" }}>Order ID: #{order.id}</span>
                  <p style={{ margin: "0.2rem 0", fontWeight: "bold" }}>Total: ₹{order.totalAmount}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span style={{ 
                    backgroundColor: getStatusColor(order.status), 
                    color: "white", 
                    padding: "4px 12px", 
                    borderRadius: "12px", 
                    fontSize: "0.8rem",
                    fontWeight: "bold"
                  }}>
                    {order.status}
                  </span>
                </div>
              </div>
              <div className="order-items-preview">
                {order.orderItems && order.orderItems.map((item, idx) => (
                  <div key={idx} style={{ fontSize: "0.9rem", color: "#555", marginBottom: "0.3rem" }}>
                    • {item.product.name} (x{item.quantity}) - ₹{item.price}
                  </div>
                ))}
              </div>
              <div style={{ marginTop: "1rem", fontSize: "0.85rem", color: "#666" }}>
                <strong>Shipping to:</strong> {order.shippingAddress}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
