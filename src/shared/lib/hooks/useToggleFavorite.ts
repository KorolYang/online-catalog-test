import { useState } from "react";

export const useToggleFavorite = () => {
  const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = () => {
    setIsFavorite((prev) => !prev);
  };

  return {
    isFavorite,
    toggleFavorite,
  };
};
