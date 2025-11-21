'use client'

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { Spinner } from "@/components/ui/spinner";
import { TypographyMuted } from "@/components/ui/typography/TypographyMuted";
import { Product, ProductsResponse } from "@/types";

type ProductsClientProps = {
    serverProducts: Product[];
    total: number;
}

const ProductsClient: React.FC<ProductsClientProps> = ({ serverProducts, total }) => {
    const loadingRef = useRef(false);
    const [productList, setProductList] = useState<Product[]>(serverProducts);
    const [isLoading, setIsLoading] = useState(false);
    const [page, setPage] = useState(1);
    const limit = 20;
  
    const fetchData = async (pageToLoad: number) => {
        if (loadingRef.current) return;
        if (productList.length >= total) return;

        setIsLoading(true);
        loadingRef.current = true;
        try {
            const skip = (pageToLoad - 1) * limit;
            const params = new URLSearchParams({ limit: limit.toString(), skip: skip.toString() });
            const url = `https://dummyjson.com/products?${params.toString()}`;
            const res = await fetch(url);
            if (!res.ok) {
                toast.warning("При загрузке данных произошла ошибка", { description: res.status });
            }
            const data = await res.json() as ProductsResponse;
            setProductList(prev => [...prev, ...data.products]);
        } catch (error) {
            toast.warning("При загрузке данных произошла ошибка", { description: `${error}` });
        } finally {
            loadingRef.current = false;
            setIsLoading(false);
        }
    };
  
    const sentinelRef = useRef<HTMLDivElement | null>(null);
  
    useEffect(() => {
        const sentinel = sentinelRef.current;
        if (!sentinel) return;
    
        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !isLoading && productList.length < total) {
                        setPage(prev => prev + 1);
                    }
                });
            },
            { root: null, rootMargin: "100px", threshold: 0.1 }
        );
  
        observer.observe(sentinel);
        return () => observer.disconnect();
    }, [isLoading, productList.length, total]);
  
    useEffect(() => {
        if (page > 1) fetchData(page);
    }, [page]);
  
    const hasMore = productList.length < total;
  
    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {productList.map(product => (
                    <ProductCard key={product.id} {...product} />
                ))}
            </div>
    
            <div ref={sentinelRef} className="h-1 w-full" />
    
            <div className="flex justify-center mt-10">
                {isLoading && <Spinner className="size-8" />}
                {!hasMore && <TypographyMuted>Больше товаров нет</TypographyMuted>}
            </div>
        </div>
    );
};

export default ProductsClient;