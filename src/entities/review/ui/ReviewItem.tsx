import { Rating } from "@/shared/ui/Rating/Rating";
import { Review } from "@/shared/api/products/product.types";

import Icon from "@/shared/ui/Icon";

import s from "./ReviewItem.module.css";

type Props = {
  review: Review;
};

export const ReviewItem = ({ review }: Props) => {
  return (
    <li className={s.item}>
      <div className={s.header}>
        <div className={s.avatar}>
          <Icon name="user" />
        </div>
        <div className={s.name}>{review.reviewerName}</div>
      </div>
      <div className={s.rating}>
        <Rating value={review.rating} />
        <time className={s.date}>{new Date(review.date).toLocaleDateString()}</time>
      </div>
      <p className={s.comment}>{review.comment}</p>
    </li>
  );
};
