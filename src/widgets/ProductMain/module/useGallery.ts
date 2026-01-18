"use client";

import { useState } from "react";
import type { Swiper as SwiperType } from "swiper";

export const useGallery = (images: string[]) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  return {
    activeIndex,
    setActiveIndex,
    thumbsSwiper,
    setThumbsSwiper,
  };
};
