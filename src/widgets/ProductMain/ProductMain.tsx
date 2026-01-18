import { Product } from "@/shared/api/products/product.types";

import ProductPrices from "./components/ProductPrices";
import ProductActions from "./components/ProductActions";
import ProductAttributes from "./components/ProductAttributes";
import ProductGallery from "./components/ProductGallery";

import s from "./ProductMain.module.css";

type ProductMainProps = {
  product: Product;
};

export const ProductMain = ({ product }: ProductMainProps) => {
  return (
    <div className={s.productMain}>
      <div className={s.left}>
        <ProductGallery product={product} />
      </div>
      <div className={s.right}>
        <ProductPrices price={product.price} discountPercentage={product.discountPercentage} />
        <ProductActions price={product.price} />
        <ProductAttributes product={product} />
      </div>
    </div>
  );
};
