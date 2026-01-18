import axios from "axios";
import products from "./products/product.api";
import categories from "./catigories/categories.api";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const API = {
  products: products(api),
  categories: categories(api),
};

export default API;
