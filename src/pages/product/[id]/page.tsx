import { Product } from "@/shared/api/products/product.types";

import Breadcrumbs from "@/widgets/Breadcrumbs";
import ProductMain from "@/widgets/ProductMain";
import ProductMeta from "@/widgets/ProductMeta";
import ProductReviews from "@/widgets/ProductReviews";
import Promotions from "@/widgets/Promotions";
import { RelatedProducts } from "@/widgets/RelatedProducts/ui/RelatedProducts";

type ProductPageProps = {
  product: Product;
};

export default async function ProductPage({ product }: ProductPageProps) {
  const breadcrumbs = [
    { label: "Главная", href: "/" },
    { label: "Каталог", href: "/" },
    {
      label: product.category,
      href: `/category/${product.category}`,
    },
    { label: product.title },
  ];

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <ProductMeta
        rating={product.rating}
        reviewsCount={product.reviews.length}
        sku={product.sku}
        title={product.title}
        description={product.description}
        id={product.id}
        name={product.title}
      />
      <ProductMain product={product} />
      <RelatedProducts
        category={product.category}
        currentId={product.id}
        title="С этим товаров покупают"
      />
      <ProductReviews reviews={product.reviews} rating={product.rating} />
      <Promotions  />
    </>
  );
}
