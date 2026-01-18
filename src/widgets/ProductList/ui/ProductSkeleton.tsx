import { ProductCardSkeleton } from "@/entities/product/components/ProductCardSkeleton/ProductCardSkeleton";

import s from "./ProductList.module.css";

export const ProductsSkeleton = ({ count = 16 }) => {
  return (
    <div className={s.grid}>
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
};
