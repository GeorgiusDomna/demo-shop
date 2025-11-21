"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

interface ProductGalleryProps {
  images: string[];
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVertical, setIsVertical] = useState<boolean>(false);

  const thumbRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const update = () => setIsVertical(window.innerWidth >= 768);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const node = thumbRefs.current[currentIndex];
    if (node) {
      node.scrollIntoView({
        behavior: "smooth",
        block: isVertical ? "center" : "nearest",
        inline: isVertical ? "nearest" : "center",
      });
    }
  }, [currentIndex, isVertical]);

  if (!images || images.length === 0) {
    return (
      <Card>
        <CardContent className="p-20 text-center">Нет изображений</CardContent>
      </Card>
    );
  }

  return (
    <div className="flex max-w-[700px] gap-4 flex-col md:flex-row items-start">
      <div
        className={`
          order-2 md:order-1
          w-full md:w-[160px] 
          ${isVertical ? "max-h-[450px]" : "h-[110px]"}
        `}
      >
        <Carousel
          orientation={isVertical ? "vertical" : "horizontal"}
          className={`${isVertical ? "h-[450px]" : "w-full h-[110px]"}`}
          opts={{ align: "start" }}
        >
          <CarouselContent className={`${isVertical ? "-mt-1" : ""} ${isVertical ? "h-[450px]" : "h-[110px]" }`}>
            {images.map((image, index) => (
              <CarouselItem key={index} className={`${isVertical ? "pt-1" : "px-1"} md:basis-auto`}>
                <div
                  ref={(el) => { thumbRefs.current[index] = el }}
                  onClick={() => setCurrentIndex(index)}
                  className={`
                    cursor-pointer
                    rounded
                    overflow-hidden
                    ${isVertical ? "mb-2" : ""}
                    flex items-center justify-center
                    p-1 bg-white
                  `}
                >
                  <Card className={`p-0 shadow-none ${currentIndex === index ? "ring-2 ring-offset-1 ring-gray-400" : "ring-0"}`}>
                    <CardContent className="flex items-center justify-center p-0">
                      <Image
                        src={image}
                        alt={`thumb-${index}`}
                        className="object-cover"
                        width={isVertical ? 120 : 100}
                        height={isVertical ? 120 : 100}
                      />
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="hidden md:block">
            <CarouselNext />
            <CarouselPrevious />
          </div>
        </Carousel>
      </div>

      <div className="order-1 md:order-2 flex-1 w-full md:w-auto">
        <Card className="w-full">
          <CardContent className="flex aspect-[4/3] items-center justify-center p-2 md:p-6">
            <Image
              alt={`image-${currentIndex}`}
              src={images[currentIndex]}
              className="w-full h-auto max-h-[80vh] object-contain"
              width={500}
              height={500}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};