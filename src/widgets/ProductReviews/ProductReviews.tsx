"use client";

import { ReviewItem } from "@/entities/review/ui/ReviewItem";
import { Review } from "@/shared/api/products/product.types";

import ProductRatingSummary from "./components/ProductRatingSummary";
import AddReview from "./components/AddReview";

import s from "./ProductReviews.module.css";

type Props = {
  reviews?: Review[];
  rating: number;
};

export const ProductReviews = ({ reviews, rating }: Props) => {
  if (!reviews || reviews.length === 0) {
    return <div className={s.empty}>Пока нет отзывов</div>;
  }

  return (
    <section className={s.reviews}>
      <h3 className={s.title}>Отзывы</h3>

      <div className={s.reviewsBlock}>
        <ProductRatingSummary reviews={reviews} rating={rating} />

        <div className={s.right}>
          <ul className={s.list}>
            {reviews.map((review, index) => (
              <ReviewItem key={index} review={review} />
            ))}
          </ul>
          <AddReview />
        </div>
      </div>
    </section>
  );
};
