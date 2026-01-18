"use client";

import { useRef, useState, useEffect } from "react";
import { Swiper } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { Button } from "../Button/Button";
import s from "./Slider.module.css";

type Props = {
  children: React.ReactNode;
  slidesPerView?: number;
};

export const Slider = ({ children, slidesPerView = 4 }: Props) => {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (prevRef.current && nextRef.current) {
      setReady(true);
    }
  }, []);

  return (
    <>
      {ready && (
        <Swiper
          modules={[Navigation]}
          slidesPerView={slidesPerView}
          spaceBetween={16}
          grabCursor
          navigation={{
            prevEl: prevRef.current!,
            nextEl: nextRef.current!,
          }}
          className={s.slider}
          breakpoints={{
            0: { slidesPerView: 1.5 },
            360: { slidesPerView: 2 },
            600: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
        >
          {children}
        </Swiper>
      )}
      <div className={s.navigation}>
        <Button ref={prevRef} variant="outline" icon="arrowLeft" className={s.prev} />
        <Button ref={nextRef} variant="outline" icon="arrowRight" className={s.next} />
      </div>
    </>
  );
};
