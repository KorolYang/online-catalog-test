import { ProductsState } from "./store";

export const selectProducts = (state: ProductsState) => state.products;
export const selectProductsLoading = (state: ProductsState) => state.loading;
export const selectProductsError = (state: ProductsState) => state.error;
export const selectQuery = (state: ProductsState) => state.query;
