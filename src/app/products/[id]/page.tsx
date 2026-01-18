import ProductPage from "@/pages/product/[id]/page";
import API from "@/shared/api";

type PageProps = {
  params: {
    id: string;
  };
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const { data: product } = await API.products.getById(Number(id));

  return <ProductPage product={product} />;
}
