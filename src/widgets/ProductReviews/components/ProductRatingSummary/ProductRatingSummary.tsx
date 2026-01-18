"use client";

import { getRatingStats } from "../../model/getRatingStats";
import { Rating } from "@/shared/ui/Rating/Rating";
import { Review } from "@/shared/api/products/product.types";

import s from "./ProductRatingSummary.module.css";

type RatingSummaryProps = {
  reviews: Review[];
  rating: number;
};

export const ProductRatingSummary = ({ reviews, rating }: RatingSummaryProps) => {
  const { counts } = getRatingStats(reviews);

  return (
    <section className={s.summary}>
      <div className={s.overall}>
        <Rating value={rating} />
        <span className={s.text}>{rating} из 5</span>
      </div>

      <ul className={s.list}>
        {[5, 4, 3, 2, 1].map((rating) => (
          <li key={rating} className={s.row}>
            <span>{rating}</span>
            <Rating value={rating} />
            <span className={s.count}>{counts[rating as 1 | 2 | 3 | 4 | 5]}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};
