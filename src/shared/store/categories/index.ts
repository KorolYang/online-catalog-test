import { create } from "zustand";
import { CategoriesActions, createCategoriesActions } from "./actions";
import { CategoriesState } from "./store";

export const useCategoriesStore = create<
  CategoriesState & CategoriesActions
>()((...args) => ({
  categories: [],
  loading: false,
  error: null,
  ...createCategoriesActions(...args),
}));