import s from "./ProductPageSkeleton.module.css";

export const ProductPageSkeleton = () => {
  return (
    <div className={s.page}>
      <div className={s.breadcrumbs} />

      <div className={s.main}>
        <div className={s.gallery} />

        <div className={s.info}>
          <div className={s.title} />
          <div className={s.rating} />
          <div className={s.price} />
          <div className={s.buttons} />

          <div className={s.attributes}>
            <div className={s.attr} />
            <div className={s.attr} />
            <div className={s.attr} />
          </div>
        </div>
      </div>
    </div>
  );
};
