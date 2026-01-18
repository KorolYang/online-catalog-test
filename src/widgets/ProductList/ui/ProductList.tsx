"use client";

import { useEffect } from "react";

import { useProductsStore } from "@/shared/store/products";
import { useProductsLimit } from "@/shared/lib/hooks/useProductsLimit";

import { ProductCard } from "@/entities/product/ui/ProductCard";
import { ProductsSkeleton } from "./ProductSkeleton";
import { Button } from "@/shared/ui/Button/Button";

import s from "./ProductList.module.css";

export const ProductsList = () => {
  const limit = useProductsLimit();

  const { products, loading, error, fetchProducts, loadMore, total } = useProductsStore();

  useEffect(() => {
    fetchProducts(limit);
  }, [fetchProducts, limit]);

  if (error) {
    return <div className={s.error}>{error}</div>;
  }

  return (
    <>
      <div className={s.grid}>
        {products.map((product) => (
          <div key={product.id} className={s.productCardWrapper}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {loading && <ProductsSkeleton />}

      {products.length < total && (
        <div className={s.loadMore}>
          <Button variant="outline-grey" onClick={loadMore}>
            Загрузить еще
          </Button>
        </div>
      )}
    </>
  );
};
