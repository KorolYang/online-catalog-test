import { Product } from "@/shared/api/products/product.types";

export type ProductAttribute = {
  label: string;
  value: string;
};

export const mapProductAttributes = (product: Product): ProductAttribute[] => {
  return [
    {
      label: "Бренд",
      value: product.brand ?? "—",
    },
    {
      label: "Категория",
      value: product.category ?? "—",
    },
    {
      label: "Упаковка",
      value: "180 г", // заглушка
    },
  ];
};
