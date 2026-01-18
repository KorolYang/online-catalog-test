import s from "./ProductCardSkeleton.module.css";

export const ProductCardSkeleton = () => {
  return (
    <div className={s.card}>
      <div className={s.image} />

      <div className={s.content}>
        <div className={s.title} />
        <div className={s.price} />
      </div>

      <div className={s.actions} />
    </div>
  );
};
