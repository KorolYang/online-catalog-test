"use client";

import { useShare } from "@/shared/lib/hooks/useShare";
import { Rating } from "@/shared/ui/Rating/Rating";
import Icon from "@/shared/ui/Icon";

import s from "./ProductMeta.module.css";

type Props = {
  sku: string;
  rating: number;
  reviewsCount: number;
  title: string;
  description: string;
  id: number;
  name: string;
};

export const ProductMeta = ({ sku, rating, reviewsCount, title, description, id, name }: Props) => {
  const { share } = useShare();

  const handleShare = () => {
    share({
      title: title,
      text: description,
      url: `/product/${id}`,
    });
  };

  return (
    <>
    <h2 className={s.title}>{name}</h2>
    <div className={s.meta}>
      <span className={s.sku}>арт. {sku}</span>

      <div className={s.rating}>
        <Rating value={rating} />
        <a href="#" className={s.reviews}>
          {reviewsCount} отзыва
        </a>
      </div>

      <button onClick={handleShare} className={s.action}>
        <Icon name="share" />
        Поделиться
      </button>

      <button className={s.action}>
        <Icon name="heart" />В избранное
      </button>
    </div>
    </>
  );
};
