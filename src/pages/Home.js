import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import productService from "../services/productService";
import ProductCard from "../components/ProductCard";
import "../App.css";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const searchParams = new URLSearchParams(location.search);
      const category = searchParams.get("category");
      const search = searchParams.get("search");

      try {
        let response;
        if (search) {
          response = await productService.searchProducts(search);
        } else if (category && category !== "Home") {
          // Map Indian Trendz categories to our backend categories if needed
          // For now, try fetching directly
          response = await productService.getProductsByCategory(category);
        } else {
          response = await productService.getAllProducts();
        }
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
        // Fallback or error state
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [location.search]);

  return (
    <div className="home-container">
      <div className="filter-bar">
        <span>Filter Catalogs by:</span>
        <select className="filter-select">
          <option>Any</option>
          <option>Newest</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>

      <div className="product-section">
        {loading ? (
          <div style={{textAlign: 'center', padding: '2rem'}}>
            <p>Loading products...</p>
          </div>
        ) : (
          <div className="product-grid">
            {products.length > 0 ? (
              products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div style={{textAlign: 'center', padding: '2rem', width: '100%', gridColumn: '1 / -1'}}>
                <p>No products found.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
