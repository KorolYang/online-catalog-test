import { Review } from "@/shared/api/products/product.types";

export const getRatingStats = (reviews: Review[]) => {
  const total = reviews.length;

  const stats = {
    average: 0,
    counts: {
      5: 0,
      4: 0,
      3: 0,
      2: 0,
      1: 0,
    },
  };

  if (!total) return stats;

  let sum = 0;

  reviews.forEach((r) => {
    sum += r.rating;
    stats.counts[r.rating as 1 | 2 | 3 | 4 | 5]++;
  });

  stats.average = Number((sum / total).toFixed(1));

  return stats;
};
