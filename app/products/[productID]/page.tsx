import { ProductGallery } from "@/components/ProductGallery";
import { StarRating } from "@/components/StarRating/StarRating";
import { ProductInfo } from "@/components/ProductInfo";
import { TypographyH1 } from "@/components/ui/typography/TypographyH1";
import { TypographyH2 } from "@/components/ui/typography/TypographyH2";
import { TypographyLead } from "@/components/ui/typography/TypographyLead";
import { TypographyMuted } from "@/components/ui/typography/TypographyMuted";
import { notFound } from "next/navigation";
import { Product } from "@/types";

import type { Metadata } from 'next'
 
type Props = {
  params: Promise<{ productID: string }>
}
 
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { productID } = await params
  try {
    const res = await fetch(`https://dummyjson.com/products/${productID}`);
    if (!res.ok) return { title: "Товар не найден" };
  
    const product = await res.json();
    return {
      title: product.title,
      description: product.description,
      openGraph: { images: product.images || [] },
    };
  } catch (error) {
    return { title: "Ошибка загрузки товара" };
  }
}
 
const Page = async ({ params }: Props) => {
  const { productID } = await params;

  let productData: Product;
  try {
    const res = await fetch(`https://dummyjson.com/products/${productID}`, { next: { revalidate: 60 } });
    if (!res.ok) {
      return notFound();
    }
    productData = await res.json() as Product;
  } catch (err) {
    return notFound();
  }

  return (
    <div className="flex flex-col">
      <div className="flex gap-8 flex-wrap lg:flex-nowrap">
        {productData?.images && (
          <ProductGallery images={productData?.images} />
        )}

        <div className="lg:mt-0 sm:mt-18">
          <TypographyH1 className="mb-3 text-[30px] text-wrap text-left">
            {productData?.title}
          </TypographyH1>

          <div className="flex gap-3 items-center">
            {productData?.rating && (
              <StarRating rating={productData.rating} size={30} />
            )}
            <TypographyMuted className="text-[16px] text-nowrap font-semibold">Отзывы: {productData?.reviews?.length}</TypographyMuted>
          </div>

          <div className="flex flex-col gap-2 mt-10">
            {productData?.sku && <ProductInfo label='Артикул' text={productData?.sku} />}
            {productData?.category && <ProductInfo label='Категория' text={productData?.category} />}
            {productData?.brand && <ProductInfo label='Бренд' text={productData?.brand} />}
            {productData?.dimensions && <ProductInfo label='Размер' text={`${productData?.dimensions?.depth}x${productData?.dimensions?.height}x${productData?.dimensions?.depth}`} />}
          </div>

          <div className="flex flex-col gap-2 mt-7">
            {productData?.shippingInformation && <ProductInfo label='Доставка' text={productData?.shippingInformation} />}
            {productData?.returnPolicy && <ProductInfo label='Возврат' text={productData?.returnPolicy} />}
            {productData?.warrantyInformation && <ProductInfo label='Гарантия' text={productData?.warrantyInformation} />}
          </div>
        </div>
      </div>

      <TypographyH2 className="text-[20px] mt-10 lg:mt-18 items-start">Описание</TypographyH2>
      <TypographyLead className="mt-6">
        {productData?.description}
      </TypographyLead>
    </div>
  )
}

export default Page;