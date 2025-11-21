"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

interface CarouselPrevewProps {
  images: string[];
}

export const CarouselPrevew: React.FC<CarouselPrevewProps> = ({ images }) => {
  const autoplayPlugin = useRef(
    Autoplay({
      delay: 1000,
      stopOnMouseEnter: false,
      stopOnInteraction: false,
      playOnInit: false
    })
  );

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (images.length <= 1) return;
    
    const node = containerRef.current;
    const autoplay = autoplayPlugin.current;

    if (!node) return;

    const handleMouseEnter = () => autoplay.play();
    const handleMouseLeave = () => autoplay.stop();

    node.addEventListener("mouseenter", handleMouseEnter);
    node.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      node.removeEventListener("mouseenter", handleMouseEnter);
      node.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="w-full max-w-xs" 
      style={{ cursor: images.length > 1 ? 'pointer' : 'default' }}
    >
      <Carousel plugins={[autoplayPlugin.current]} className="w-full">
        <CarouselContent>
          {images.map((image, index) => (
            <CarouselItem key={index}>
              <Image
                src={image} 
                alt={`preview ${index}`}
                width={316} 
                height={316}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}