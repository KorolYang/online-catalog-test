"use client";

import Icon from "@/shared/ui/Icon";

import { useAddReview } from "../../model/useAddReview";

import s from "./AddReview.module.css";
import { Button } from "@/shared/ui/Button/Button";

export const AddReview = () => {
  const {
    rating,
    hoverRating,
    comment,
    submitting,
    canSubmit,
    setRating,
    setHoverRating,
    setComment,
    submit,
  } = useAddReview();

  return (
    <section className={s.addReview}>
      <div className={s.addRating}>
        <h3 className={s.title}>Оставить отзыв</h3>
        <div className={s.stars}>
          {[1, 2, 3, 4, 5].map((star) => {
            const filled = hoverRating ? star <= hoverRating : star <= rating;

            return (
              <button
                key={star}
                type="button"
                className={`${s.star} ${filled ? s.filled : ""}`}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
              >
                <Icon name="star" />
              </button>
            );
          })}
        </div>
      </div>

      <textarea
        className={s.textarea}
        placeholder="Отзыв"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <Button variant="secondary" className={s.addBtn} disabled={!canSubmit || submitting} onClick={submit}>{submitting ? "Отправка..." : "Отправить отзыв"}</Button>
    </section>
  );
};
