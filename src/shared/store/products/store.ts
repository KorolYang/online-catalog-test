import { Product } from '@/shared/api/products/product.types';

export interface ProductsState {
  products: Product[];
  loading: boolean;
  error: string | null;
  query: string;
  skip: number;
  limit: number;
  total: number;
}