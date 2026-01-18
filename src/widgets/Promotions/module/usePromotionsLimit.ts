"use client";

import { useEffect, useState } from "react";

export const usePromotionsLimit = () => {
  const [limit, setLimit] = useState(4);

  useEffect(() => {
    const updateLimit = () => {
      const width = window.innerWidth;

      if (width < 360) {
        setLimit(6);
      } else if (width < 650) {
        setLimit(6);
      } else if (width < 768) {
        setLimit(3);
      } else if (width < 1024) {
        setLimit(3);
      } else {
        setLimit(4);
      }
    };

    updateLimit();
    window.addEventListener("resize", updateLimit);

    return () => window.removeEventListener("resize", updateLimit);
  }, []);

  return limit;
};
