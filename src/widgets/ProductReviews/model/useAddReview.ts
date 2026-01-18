"use client";

import { useState } from "react";

export const useAddReview = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const canSubmit = rating > 0 && comment.trim().length > 5;

  const submit = async () => {
    if (!canSubmit) return;

    try {
      setSubmitting(true);

      // имитация отправки
      await new Promise((r) => setTimeout(r, 800));

      // reset
      setRating(0);
      setComment("");
      alert("Отзыв отправлен (mock)");
    } finally {
      setSubmitting(false);
    }
  };

  return {
    rating,
    hoverRating,
    comment,
    submitting,
    canSubmit,
    setRating,
    setHoverRating,
    setComment,
    submit,
  };
};
