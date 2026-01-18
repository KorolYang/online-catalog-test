
import { Product } from "@/shared/api/products/product.types";
import { mapProductAttributes } from "../../module/mapAttributes";

import s from "./ProductAttributes.module.css";

type Props = {
  product: Product;
};

export const ProductAttributes = ({ product }: Props) => {
  const attributes = mapProductAttributes(product);

  return (
    <div className={s.attributes}>
      {attributes.map((attr) => (
        <div key={attr.label} className={s.row}>
          <span className={s.label}>{attr.label}</span>
          <span className={s.value}>{attr.value}</span>
        </div>
      ))}
    </div>
  );
};
