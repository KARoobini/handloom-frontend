import api from "./api";

const getAllProducts = () => api.get("products");
const getProductById = (id) => api.get(`products/${id}`);
const searchProducts = (name) => api.get(`products/search?name=${name}`);
const getCategories = () => api.get("products/categories");
const getProductsByCategory = (category) => api.get(`products/category/${category}`);

const productService = {
  getAllProducts,
  getProductById,
  searchProducts,
  getCategories,
  getProductsByCategory,
};

export default productService;
