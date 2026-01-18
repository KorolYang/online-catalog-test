"use client";

import Link from "next/link";

import { Button } from "@/shared/ui/Button/Button";
import Icon from "@/shared/ui/Icon";

import { useAddProductInCart } from "@/shared/lib/hooks/useAddProductInCart";

import s from "./ProductActions.module.css";

type Props = {
  price: number;
};

export const ProductActions = ({ price }: Props) => {
  const { inCart, bonuses, addToCart } = useAddProductInCart(price);

  return (
    <div className={s.actions}>
      <Button
        onClick={addToCart}
        disabled={inCart}
        className={s.addBtn}
        variant="primary"
        iconPosition="left"
        icon="cart"
      >
        {inCart ? "В корзине" : "В корзину"}
      </Button>

      <div className={s.bonuses}>
        <Icon name="smile" />
        Вы получите {bonuses} бонусов
      </div>

      <Link href="#" className={s.link}>
        <Icon name="bellOff" />
        Уведомить о снижении цены
      </Link>
    </div>
  );
};
