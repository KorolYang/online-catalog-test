import Icon from "@/shared/ui/Icon";

import s from "./ProductPrices.module.css";
import { formatPrice } from "@/shared/lib/helpers/utils";

type Props = {
  price: number;
  discountPercentage: number;
};

export const ProductPrices = ({ price, discountPercentage }: Props) => {
  const discount = Math.round(discountPercentage);
  const discountedPrice = price * (1 - discountPercentage / 100);

  return (
    <div className={s.prices}>
      <div className={s.orderPrice}>
        <div className={s.price}>{formatPrice(price)} ₽</div>
        <p className={s.label}>Обычная цена</p>
      </div>
      <div className={s.discountPrice}>
        <div className={s.price}>{formatPrice(discountedPrice)} ₽</div>
        <p className={s.label}>
          С картой Северяночки
          <Icon name="info" />
        </p>
      </div>
    </div>
  );
};
