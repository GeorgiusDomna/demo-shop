import ProductsClient from "@/components/ProductsClient";
import { ProductsResponse } from "@/types";

export async function getServerProducts(pageToLoad = 1) {
  const limit = 20;
  const skip = (pageToLoad - 1) * limit;
  const params = new URLSearchParams({ limit: limit.toString(), skip: skip.toString() });

  try {
    const res = await fetch(`https://dummyjson.com/products?${params.toString()}`, { next: { revalidate: 60 } });
    if (!res.ok) return { products: [], total: 0 };
    const data = await res.json() as ProductsResponse;
    return data;
  } catch (error) {
    console.error("Ошибка загрузки товаров:", error);
    return { products: [], total: 0 };
  }
}

const ProductsPage = async () => {
  const { products, total } = await getServerProducts(1);

  return <ProductsClient serverProducts={products} total={total} />;
};

export default ProductsPage;
