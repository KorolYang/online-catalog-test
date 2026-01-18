"use client";

import Link from "next/link";
import Icon from "@/shared/ui/Icon";

import { ProductCardSkeleton } from "@/entities/product/components/ProductCardSkeleton/ProductCardSkeleton";
import { ProductCard } from "@/entities/product/ui/ProductCard";
import { usePromotions } from "./module/usePromotion";
import { usePromotionsLimit } from "./module/usePromotionsLimit";

import s from "./Promotions.module.css";

export const Promotions = () => {
  const { products, loading, error } = usePromotions();
  const limit = usePromotionsLimit();

  if (loading) {
    return (
      <div className={s.grid}>
        {Array.from({ length: limit }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return <div>{error}</div>;
  }
  return (
    <section className={s.root}>
      <div className={s.header}>
        <h2 className={s.title}>Акции</h2>
        <Link href="#" className={s.link}>
          <span>Все акции</span>
          <Icon name="arrowRight" />
        </Link>
      </div>

      <div className={s.grid}>
        {products.slice(0, limit).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};
