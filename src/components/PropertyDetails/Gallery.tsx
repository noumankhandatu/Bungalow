"use client";
import React from "react";
import Image from "next/image";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";

const Gallery: React.FC<{ images: string[]; title: string }> = ({ images, title }) => {
  if (!images || images.length === 0) return null;
  return (
    <div className="w-full relative">
      <Carousel>
        <CarouselContent>
          {images.map((img, i) => (
            <CarouselItem key={i}>
              <div className='relative w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2/1]'>
                <Image src={img} alt={title} fill sizes='100vw' className='rounded-2xl object-cover' unoptimized={true} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-3 bg-white text-dark shadow" />
        <CarouselNext className="right-3 bg-white text-dark shadow" />
      </Carousel>
    </div>
  );
}

export default Gallery;


