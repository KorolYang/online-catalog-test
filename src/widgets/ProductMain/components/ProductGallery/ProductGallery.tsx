"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Thumbs, Mousewheel } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/thumbs";

import { useGallery } from "../../module/useGallery";

import { ZoomImage } from "@/shared/ui/ZoomImage";
import { Product } from "@/shared/api/products/product.types";

import s from "./ProductGallery.module.css";

type Props = {
  product: Product;
};

export const ProductGallery = ({ product }: Props) => {
  const images = product.images?.length ? product.images : [product.thumbnail];

  const { activeIndex, setActiveIndex, thumbsSwiper, setThumbsSwiper } = useGallery(images);

  return (
    <div className={s.gallery}>
      {/* LEFT: thumbs */}
      <Swiper
        direction="vertical"
        spaceBetween={8}
        slidesPerView={4}
        mousewheel
        freeMode
        modules={[FreeMode, Thumbs, Mousewheel]}
        onSwiper={setThumbsSwiper}
        className={s.thumbs}
      >
        {images.map((img, index) => (
          <SwiperSlide key={img}>
            <button className={`${s.thumb} ${index === activeIndex ? s.active : ""}`}>
              <Image src={img} alt="" fill unoptimized />
            </button>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* RIGHT: main image */}
      <Swiper
        modules={[Thumbs]}
        thumbs={{ swiper: thumbsSwiper }}
        onSlideChange={(s) => setActiveIndex(s.activeIndex)}
        className={s.main}
      >
        {images.map((img) => (
          <SwiperSlide key={img}>
            <ZoomImage src={img} alt={product.title} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
