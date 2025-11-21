import { FormEvent, useState } from "react";
import Link from "next/link";

import { CarouselPrevew } from "../CarouselPrevew";
import { StarRating } from "../StarRating/StarRating";
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Input } from "../ui/input";
import { Button } from "@/components/ui/button";
import { TypographySmall } from "../ui/typography/TypographySmall";
import { Spinner } from "../ui/spinner";
import { ShoppingCartIcon } from "lucide-react";

interface ProductCardProps {
  id: number;
  title: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  images?: string[];
}

export const ProductCard: React.FC<ProductCardProps> = ({ id, title, price, discountPercentage, rating, stock, images }) => {
  const [quantity, setQuantity] = useState('0');
  const [isLoading, setLoading] = useState(false);

  const discountedPrice = (price * (1 - discountPercentage / 100)).toFixed(2);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!(+quantity > 0)) {
      toast.info("Необходимо указать количество товаров");
      return
    }
    setLoading(true);
    try {
      const res = await fetch('https://dummyjson.com/carts/1', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          merge: true,
          products: [{ id, quantity }]
        })
      })
      if (!res.ok) throw new Error();

      toast.success("Товар был добавлен в корзину");
      
    } catch (err) {
      toast.warning("Произошла ошибка", {
        description: "Не удалось добавить товар в корзину"
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="w-full flex-col justify-between">
      <CardContent className="flex flex-col gap-1.5">
        {images && (
          <CarouselPrevew images={images} />
        )}
        <CardTitle>{title}</CardTitle>
        <StarRating rating={rating} size={18} />
        <TypographySmall className="mt-1 flex flex-row gap-1 ">
          $
          {discountPercentage ? (
            <>
              <span className="line-through text-gray-400 font-semibold">{price}</span>
              <span className="text-green-600 font-semibold">{discountedPrice}</span>
            </>
          ) : (
            <span className="font-semibold">{price}</span>
          )}
        </TypographySmall>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        <form className="flex gap-2" onSubmit={handleSubmit}>
          <Button 
            type="button"
            variant="outline"
            onClick={() => setQuantity(prev => (+prev - 1).toString())}
            disabled={+quantity <= 0}
          >
            -
          </Button>
          <Input
            name="count"
            value={quantity} 
            onChange={e => setQuantity(e.target.value)}
            className="text-center min-w-[50px]"
          />
          <Button 
            type="button"
            variant="outline"
            onClick={() => setQuantity(prev => (+prev + 1).toString())}
          >
            +
          </Button>

          <Button 
            type="submit" 
            title="Добавить в корзину"
            className="min-w-[50px]"
            disabled={!stock || isLoading}
          >
            {isLoading ? <Spinner /> : <ShoppingCartIcon />}
          </Button>
        </form>

        <Button variant="outline" className="w-full whitespace-normal break-words" asChild>
          <Link href={`products/${id}`} className="text-wrap">
            Посмотреть информацию
          </Link>
        </Button>
      </CardFooter>
      
    </Card>
  )
}