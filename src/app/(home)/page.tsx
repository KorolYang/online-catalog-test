"use client";

import Breadcrumbs from "@/widgets/Breadcrumbs";
import { ProductsList } from "@/widgets/ProductList/ui/ProductList";
import { SearchInput } from "@/widgets/SearchInput/ui/SearchInput";

export default function HomePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Главная", href: "/" }, { label: "Поиск" }]} />
      <SearchInput />
      <ProductsList />
    </>
  );
}
