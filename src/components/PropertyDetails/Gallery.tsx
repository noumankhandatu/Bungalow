"use client";
import React from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { type CarouselApi } from "@/components/ui/carousel";

const Gallery: React.FC<{ images: string[]; title: string }> = ({
  images,
  title,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [startIndex, setStartIndex] = React.useState(0);
  const modalRef = React.useRef<HTMLDivElement>(null);
  const [carouselApi, setCarouselApi] = React.useState<CarouselApi | null>(
    null
  );

  const openAt = (index: number) => {
    setStartIndex(index);
    setIsOpen(true);
  };

  React.useEffect(() => {
    if (isOpen && modalRef.current) {
      // Focus the modal container which contains the carousel
      modalRef.current.focus();
    }
  }, [isOpen]);

  if (!images || images.length === 0) return null;

  const primary = images[0];
  const secondaryA = images[1] ?? images[0];
  const secondaryB = images[2] ?? images[0];

  return (
    <div className="w-full relative top-[-100px]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => openAt(0)}
          className="col-span-1 md:col-span-2 group relative overflow-hidden"
        >
          <div className="relative w-full h-[200px] sm:h-[280px] lg:h-full">
            <Image
              src={primary}
              alt={title}
              fill
              sizes="(min-width:1024px) 66vw, 100vw"
              className="object-cover"
              unoptimized={true}
            />
          </div>
          <div className="absolute inset-0 ring-1 ring-inset ring-dark/10 dark:ring-white/15 pointer-events-none" />
        </button>

        <div className="col-span-1 grid grid-rows-2 gap-4">
          <button
            type="button"
            onClick={() => openAt(1)}
            className="group relative overflow-hidden"
          >
            <div className="relative w-full aspect-[16/9]">
              <Image
                src={secondaryA}
                alt={title}
                fill
                sizes="33vw"
                className="object-cover"
                unoptimized={true}
              />
            </div>
            <div className="absolute inset-0 ring-1 ring-inset ring-dark/10 dark:ring-white/15  pointer-events-none" />
          </button>

          <button
            type="button"
            onClick={() => openAt(2)}
            className="group relative overflow-hidden"
          >
            <div className="relative w-full aspect-[16/9]">
              <Image
                src={secondaryB}
                alt={title}
                fill
                sizes="33vw"
                className="object-cover"
                unoptimized={true}
              />
            </div>
            <div className="absolute inset-0 ring-1 ring-inset ring-dark/10 dark:ring-white/15 " />
            <div className="absolute inset-0 bg-dark/20 dark:bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="px-6 py-3  bg-primary text-white text-base md:text-lg shadow-lg font-medium rounded-full">
                View all
              </span>
            </div>
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          ref={modalRef}
          className="fixed inset-0 z-[9999999]"
          tabIndex={-1}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setIsOpen(false);
              return;
            }
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              carouselApi?.scrollPrev();
              return;
            }
            if (e.key === "ArrowRight") {
              e.preventDefault();
              carouselApi?.scrollNext();
              return;
            }
          }}
        >
          <div
            className="absolute inset-0 bg-black"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="relative w-[92vw] max-w-6xl">
              <button
                aria-label="Close"
                onClick={() => setIsOpen(false)}
                className="absolute -top-10 right-0 text-white/90 hover:text-white"
              >
                ✕
              </button>
              <Carousel
                opts={{ startIndex }}
                setApi={setCarouselApi}
                className="focus:outline-none"
              >
                <CarouselContent>
                  {images.map((img, i) => (
                    <CarouselItem key={i}>
                      <div className="relative w-full h-[70vh] sm:h-[75vh] lg:h-[80vh] bg-black">
                        <Image
                          src={img}
                          alt={`${title} ${i + 1}`}
                          fill
                          sizes="100vw"
                          className="object-contain"
                          unoptimized={true}
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-3 bg-white text-dark shadow" />
                <CarouselNext className="right-3 bg-white text-dark shadow" />
              </Carousel>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
