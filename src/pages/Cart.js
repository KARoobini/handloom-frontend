import React, { useState, useEffect } from "react";
import api from "../services/api";
import authService from "../services/authService";

import { useNavigate } from "react-router-dom";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const user = authService.getCurrentUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      api.get(`cart/user/${user.id}`).then((res) => {
        setCartItems(res.data);
      });
    }
  }, [user]);

  const removeItem = (id) => {
    api.delete(`cart/${id}`).then(() => {
      setCartItems(cartItems.filter((item) => item.id !== id));
    });
  };

  const total = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <div className="cart-page" style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item" style={{ display: "flex", gap: "1rem", marginBottom: "1rem", background: "white", padding: "1rem", borderRadius: "8px" }}>
                <img src={item.product.imageUrl} alt={item.product.name} style={{ width: "100px", height: "100px", objectFit: "cover" }} />
                <div className="item-details">
                  <h3>{item.product.name}</h3>
                  <p>Price: ₹{item.product.price}</p>
                  <p>Quantity: {item.quantity}</p>
                  <button onClick={() => removeItem(item.id)} style={{ color: "red", border: "none", background: "none", cursor: "pointer" }}>Remove</button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary" style={{ textAlign: "right", marginTop: "2rem" }}>
            <h3>Total: ₹{total}</h3>
            <button onClick={() => navigate("/checkout")} className="auth-btn" style={{ width: "auto", padding: "0.8rem 2rem" }}>Checkout</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
