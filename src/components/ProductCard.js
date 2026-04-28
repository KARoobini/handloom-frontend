import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-container">
        <img src={product.imageUrl || 'https://via.placeholder.com/200'} alt={product.name} className="product-image" />
      </Link>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">INR {product.price}</p>
        <div className="product-meta">
          <span className="rating-badge">4.2 ★</span>
          <span>(120)</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
