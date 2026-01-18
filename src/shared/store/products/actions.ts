import { StateCreator } from "zustand";
import API from "@/shared/api";
import { ProductsState } from "./store";

export interface ProductsActions {
  fetchProducts: (limit?: number) => Promise<void>;
  loadMore: () => Promise<void>;
  searchProducts: (query: string) => Promise<void>;
  fetchByCategory: (category: string) => Promise<void>;
  setQuery: (query: string) => void;
  clearProducts: () => void;
}

export const createProductsActions: StateCreator<
  ProductsState & ProductsActions,
  [],
  [],
  ProductsActions
> = (set, get) => ({
  fetchProducts: async () => {
    const { limit } = get();
    try {
      set({ loading: true, error: null });

      const { data } = await API.products.getAll({
        limit,
        skip: 0,
      });

      set({
        products: data.products,
        total: data.total,
        limit,
        skip: data.products.length,
      });
    } catch {
      set({ error: "Ошибка загрузки товаров" });
    } finally {
      set({ loading: false });
    }
  },

  loadMore: async () => {
    const { skip, limit, products } = get();

    try {
      set({ loading: true });

      const { data } = await API.products.getAll({
        limit,
        skip,
      });

      set({
        products: [...products, ...data.products],
        skip: skip + data.products.length,
      });
    } catch {
      set({ error: "Ошибка загрузки товаров" });
    } finally {
      set({ loading: false });
    }
  },

  setQuery: (query: string) => {
    set({ query });
  },

  searchProducts: async (query: string) => {
    if (!query) {
      get().fetchProducts();
      return;
    }

    try {
      set({ loading: true, error: null });

      const { data } = await API.products.search(query);

      set({
        products: data.products,
      });
    } catch {
      set({ error: "Ошибка поиска товаров" });
    } finally {
      set({ loading: false });
    }
  },

  fetchByCategory: async (category: string) => {
    if (!category) {
      get().fetchProducts();
      return;
    }

    try {
      set({ loading: true, error: null });

      const { data } = await API.products.getByCategory(category);

      set({
        products: data.products,
        total: data.total,
        skip: data.products.length,
      });
    } catch {
      set({ error: "Ошибка загрузки категории" });
    } finally {
      set({ loading: false });
    }
  },

  clearProducts: () => {
    set({ products: [] });
  },
});
