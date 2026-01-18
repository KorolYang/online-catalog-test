import { create } from "zustand";
import { ProductsState } from "./store";
import { ProductsActions, createProductsActions } from "./actions";

export const useProductsStore = create<ProductsState & ProductsActions>()((...args) => ({
  products: [],
  loading: false,
  error: null,
  query: "",
  skip: 0,
  limit: 16,
  total: 0,
  ...createProductsActions(...args),
}));
