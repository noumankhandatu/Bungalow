"use client";
import React, { useMemo, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

type Props = { images?: string[] };

const MiniGallery: React.FC<Props> = ({ images = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [startIndex, setStartIndex] = useState<number>(0);

  const hasAtLeastOne = images && images.length > 0;
  const previewImages = useMemo(() => images.slice(0, 4), [images]);

  if (!hasAtLeastOne) return null;

  const openAt = (idx: number) => {
    setStartIndex(idx);
    setIsOpen(true);
  };

  const GridAuto: React.FC = () => {
    const count = previewImages.length;
    if (count >= 4) {
      return (
        <div className="grid grid-cols-3 grid-rows-2 gap-4 h-[520px] md:h-[480px]">
          <button onClick={() => openAt(0)} className="relative w-full h-full overflow-hidden rounded-2xl">
            <Image src={previewImages[0]} alt="Preview 1" fill className="object-cover" unoptimized />
          </button>
          <button onClick={() => openAt(1)} className="relative w-full h-full overflow-hidden rounded-2xl">
            <Image src={previewImages[1]} alt="Preview 2" fill className="object-cover" unoptimized />
          </button>
          <button onClick={() => openAt(3)} className="relative w-full h-full row-span-2 overflow-hidden rounded-2xl">
            <Image src={previewImages[3]} alt="Preview 4" fill className="object-cover" unoptimized />
          </button>
          <button onClick={() => openAt(2)} className="relative w-full h-full col-span-2 overflow-hidden rounded-2xl">
            <Image src={previewImages[2]} alt="Preview 3" fill className="object-cover" unoptimized />
          </button>
        </div>
      );
    }
    if (count === 3) {
      return (
        <div className="grid grid-cols-3 gap-4">
          {previewImages.map((src, idx) => (
            <button key={idx} onClick={() => openAt(idx)} className="relative w-full aspect-square overflow-hidden rounded-2xl">
              <Image src={src} alt={`Preview ${idx + 1}`} fill className="object-cover" unoptimized />
            </button>
          ))}
        </div>
      );
    }
    if (count === 2) {
      return (
        <div className="grid grid-cols-2 gap-4">
          {previewImages.map((src, idx) => (
            <button key={idx} onClick={() => openAt(idx)} className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl">
              <Image src={src} alt={`Preview ${idx + 1}`} fill className="object-cover" unoptimized />
            </button>
          ))}
        </div>
      );
    }
    return (
      <div>
        <button onClick={() => openAt(0)} className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl">
          <Image src={previewImages[0]} alt="Preview" fill className="object-cover" unoptimized />
        </button>
      </div>
    );
  };

  return (
    <section className="mt-10">
      <h3 className="text-lg font-semibold text-dark dark:text-white mb-4">Gallery</h3>
      <GridAuto />

      {isOpen && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <button
            aria-label="Close"
            className="absolute top-4 right-4 text-white/90 hover:text-white"
            onClick={() => setIsOpen(false)}
          >
            <X size={28} />
          </button>
          <div className="w-[92vw] max-w-7xl">
            <Carousel className="w-full" opts={{ align: "start", loop: true, startIndex }}>
              <CarouselContent>
                {images.map((src, idx) => (
                  <CarouselItem key={idx} className="basis-full">
                    <div className="relative w-full h-[80vh] bg-black rounded-2xl overflow-hidden">
                      <Image src={src} alt={`Image ${idx + 1}`} fill className="object-contain" priority unoptimized />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </div>
      )}
    </section>
  );
};

export default MiniGallery;


