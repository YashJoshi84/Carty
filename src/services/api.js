import axios from "axios";

const API = axios.create({
  baseURL: "https://fakestoreapi.com"
});

// Get all products
export const getProducts = () => API.get("/products");

// Get single product
export const getProductById = (id) => API.get(`/products/${id}`);