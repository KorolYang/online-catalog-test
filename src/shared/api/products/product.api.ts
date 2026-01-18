import { AxiosInstance } from "axios";
import { Product, ProductsResponse } from "./product.types";

const products = (instance: AxiosInstance) => ({
  getAll(params?: { limit?: number; skip?: number }) {
    return instance.get<ProductsResponse>("/products", { params });
  },

  search(query: string) {
    return instance.get<ProductsResponse>("/products/search", {
      params: { q: query },
    });
  },

  getById(id: number) {
    return instance.get<Product>(`/products/${id}`);
  },

  getByCategory(category: string) {
    return instance.get<ProductsResponse>(`/products/category/${category}`);
  },
});

export default products;
