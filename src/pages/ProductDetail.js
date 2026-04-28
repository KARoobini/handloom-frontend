import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import productService from "../services/productService";
import api from "../services/api";
import authService from "../services/authService";
import "../App.css";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const user = authService.getCurrentUser();

  useEffect(() => {
    productService.getProductById(id).then((res) => {
      setProduct(res.data);
      setLoading(false);
    });
  }, [id]);

  const addToCart = () => {
    if (!user) {
      setMessage("Please login to add to cart");
      return;
    }
    api.post("cart", {
      user: { id: user.id },
      product: { id: product.id },
      quantity: 1
    }).then(() => {
      setMessage("Added to cart successfully!");
    });
  };

  if (loading) return <p>Loading...</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="product-detail-container" style={{ display: "flex", gap: "3rem", padding: "3rem", maxWidth: "1200px", margin: "0 auto" }}>
      <div className="product-image-large" style={{ flex: 1 }}>
        <img src={product.imageUrl || 'https://via.placeholder.com/500'} alt={product.name} style={{ width: "100%", borderRadius: "8px" }} />
      </div>
      <div className="product-info-large" style={{ flex: 1 }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>{product.name}</h1>
        <p style={{ fontSize: "1.5rem", fontWeight: "bold", color: "var(--primary-color)", marginBottom: "1.5rem" }}>₹{product.price}</p>
        <div className="rating-badge" style={{ display: "inline-block", marginBottom: "1rem" }}>4.2 ★</div>
        <p style={{ color: "#666", lineHeight: "1.6", marginBottom: "2rem" }}>{product.description}</p>
        
        <div className="actions" style={{ display: "flex", gap: "1rem" }}>
          <button onClick={addToCart} className="auth-btn" style={{ flex: 1 }}>Add to Cart</button>
          <button className="auth-btn" style={{ flex: 1, backgroundColor: "var(--secondary-color)" }}>Buy Now</button>
        </div>
        {message && <p style={{ marginTop: "1rem", color: "green" }}>{message}</p>}
      </div>
    </div>
  );
};

export default ProductDetail;
