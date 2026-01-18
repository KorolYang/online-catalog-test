"use client";

import { SwiperSlide } from "swiper/react";

import { ProductCard } from "@/entities/product/ui/ProductCard";
import { useRelatedProducts } from "../model/useRelatedProducts";

import Slider from "@/shared/ui/Slider";

import s from "./RelatedProducts.module.css";

type Props = {
  category: string;
  title?: string;
  currentId?: number;
};

export const RelatedProducts = ({ category, currentId, title }: Props) => {
  const { products, loading, error } = useRelatedProducts(category, currentId);

  if (loading) return <div className={s.loader}>Загрузка...</div>;
  if (error) return <div className={s.error}>{error}</div>;
  if (!products.length) return null;

  return (
    <div className={s.related}>
      <h3 className={s.title}>{title}</h3>
      <Slider>
        {products.map((p) => (
          <SwiperSlide key={p.id} className={s.slide}>
            <ProductCard product={p} />
          </SwiperSlide>
        ))}
      </Slider>
    </div>
  );
};
