import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";

import { Product } from "../model/product.types";
import { useAddProductInCart } from "@/shared/lib/hooks/useAddProductInCart";
import { useToggleFavorite } from "@/shared/lib/hooks/useToggleFavorite";

import Icon from "@/shared/ui/Icon";
import { Rating } from "@/shared/ui/Rating/Rating";
import { Button } from "@/shared/ui/Button/Button";

import s from "./ProductCard.module.css";

type Props = {
  product: Product;
};

export const ProductCard = ({ product }: Props) => {
  const { inCart, addToCart } = useAddProductInCart(product.price);
  const { isFavorite, toggleFavorite } = useToggleFavorite();

  const handleToggleFavorite = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite();
  };

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart();
  };

  return (
    <Link href={`/products/${product.id}`} className={s.card}>
      <div className={s.imageWrapper}>
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, 300px"
        />
        <span className={s.sale}>-{Math.round(product.discountPercentage)}%</span>
        <button onClick={handleToggleFavorite} className={clsx(s.like, isFavorite && s.active)}>
          <Icon name="heart" className={clsx(s.icon, isFavorite && s.active)} />
        </button>
      </div>

      <div className={s.content}>
        <div className={s.priceWrapper}>
          <p className={s.newPrice}>
            <span className={s.price}>{product.price} ₽</span>
            <span className={s.label}>С картой</span>
          </p>
          <p className={s.oldPrice}>
            <span className={s.price}>{product.price} ₽</span>
            <span className={s.label}>Обычная</span>
          </p>
        </div>
        <h3 className={s.title}>{product.title}</h3>
        <Rating value={product.rating} />
        <Button onClick={handleAddToCart} disabled={inCart} variant="outline" className={s.btnCart}>
          {inCart ? "В корзине" : "В корзину"}
        </Button>
      </div>
    </Link>
  );
};
