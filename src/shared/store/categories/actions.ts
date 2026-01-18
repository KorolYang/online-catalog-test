import { StateCreator } from "zustand";
import API from "@/shared/api";
import { CategoriesState } from "./store";

export interface CategoriesActions {
  fetchCategories: () => Promise<void>;
}

export const createCategoriesActions: StateCreator<
  CategoriesState & CategoriesActions,
  [],
  [],
  CategoriesActions
> = (set) => ({
  fetchCategories: async () => {
    try {
      set({ loading: true });
      const { data } = await API.categories.getCategories();
      set({ categories: data });
    } catch {
      set({ error: "Ошибка загрузки категорий" });
    } finally {
      set({ loading: false });
    }
  },
});
