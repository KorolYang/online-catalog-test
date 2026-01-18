import { useState } from "react";

export const useAddProductInCart = (price: number) => {
  const [inCart, setInCart] = useState(false);

  const bonuses = Math.floor(price / 10);

  const addToCart = () => {
    setInCart(true);
  };

  return {
    inCart,
    bonuses,
    addToCart,
  };
};
