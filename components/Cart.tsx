'use client'

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { ShoppingCartIcon } from "./ui/icons/lucide-shopping-cart"
import { CartItem } from "@/types"
import { toast } from "sonner"
import { Spinner } from "./ui/spinner"


export const Cart = () => {
  const [isOpen, setOpen] = useState(false);
  const [isLoding, setLoading] = useState(false);
  const [cart, setCart] = useState<CartItem>();

  useEffect(() => {
    if (!isOpen || !!cart) return

    (async() => {
      try {
        const res = await fetch('https://dummyjson.com/carts/1');

        if (!res.ok) throw new Error();
        const data = await res.json() as CartItem;
        data && setCart(data)
      } catch (err) {
        toast.warning("При загрузке данных произошла ошибка")
      }
    })()
  }, [isOpen])

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      toast.success('Заказ оформлен');
      setLoading(false);
    }, 2000);
  }

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button type="submit" title="Добавить в корзину">
          <ShoppingCartIcon />
        </Button>
      </SheetTrigger>

      <SheetContent className="p-4">
        <SheetHeader>
          <SheetTitle>Корзина</SheetTitle>
          <SheetDescription>
            {cart?.totalProducts || 0} позиции
          </SheetDescription>
        </SheetHeader>

        <Table>
            <TableCaption>{cart?.totalQuantity || 0} товаров</TableCaption>

            <TableHeader>
                <TableRow>
                    <TableHead className="w-[100px]">Товар</TableHead>
                    <TableHead>Количество</TableHead>

                    <TableHead className="text-right">цена</TableHead>
                </TableRow>
            </TableHeader>

            <TableBody>
            {cart?.products.map((item) => (
                <TableRow key={item.id}>
                    <TableCell className="min-w-[150px] font-medium whitespace-normal break-words">{item.title}</TableCell>
                    <TableCell>{item.quantity}</TableCell>

                    <TableCell className="text-right">{`$${item.price}`}</TableCell>
                </TableRow>
            ))}
            </TableBody>

            <TableFooter>
                <TableRow>
                    <TableCell colSpan={2}>Итого</TableCell>
                    <TableCell className="text-right">{`$${cart?.total || 0}`}</TableCell>
                </TableRow>
            </TableFooter>
        </Table>



        <SheetFooter>
          <Button 
            type="submit" 
            onClick={handleSubmit}
            disabled={isLoding}
          >
            {isLoding && <Spinner />}
            {isLoding ? 'Загрузка' : 'Оформить заказ'}
          </Button>
          <SheetClose asChild>
            <Button variant="outline">Отмена</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}