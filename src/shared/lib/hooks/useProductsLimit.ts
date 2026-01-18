import { useEffect, useState } from "react";

export const useProductsLimit = () => {
  const [limit, setLimit] = useState(16);

  useEffect(() => {
    const updateLimit = () => {
      const width = window.innerWidth;

      if (width <= 360) {
        setLimit(8);
      } else if (width <= 768) {
        setLimit(12);
      } else {
        setLimit(16);
      }
    };

    updateLimit();
    window.addEventListener("resize", updateLimit);

    return () => window.removeEventListener("resize", updateLimit);
  }, []);

  return limit;
};
