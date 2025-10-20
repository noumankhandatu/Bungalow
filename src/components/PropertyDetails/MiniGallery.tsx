"use client";
import React, { useMemo, useState, useEffect, useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { type CarouselApi } from "@/components/ui/carousel";
import SectionTitle from "./SectionTitle";

type Props = { images?: string[] };

const MiniGallery: React.FC<Props> = ({ images = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [startIndex, setStartIndex] = useState<number>(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);

  // Focus the modal when it opens for keyboard navigation
  useEffect(() => {
    if (isOpen && modalRef.current) {
      modalRef.current.focus();
    }
  }, [isOpen]);

  const hasAtLeastOne = images && images.length > 0;
  const previewImages = useMemo(() => {
    if (images.length <= 8) return images;

    // Create a shuffled copy of all images
    const shuffled = [...images].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 8);
  }, [images]);

  if (!hasAtLeastOne) return null;

  const openAt = (idx: number) => {
    setStartIndex(idx);
    setIsOpen(true);
  };

  const GridAuto: React.FC = () => {
    return (
      <div className="grid grid-cols-4 gap-4">
        {previewImages.map((src, idx) => (
          <button
            key={idx}
            onClick={() => openAt(idx)}
            className="relative w-full aspect-[4/3] overflow-hidden rounded-lg"
          >
            <Image
              src={src}
              alt={`Gallery ${idx + 1}`}
              fill
              className="object-cover"
              unoptimized
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <section className="mt-10">
      <SectionTitle className="text-center mt-10 mb-10">Gallery</SectionTitle>
      <GridAuto />

      {isOpen && (
        <div
          ref={modalRef}
          tabIndex={-1}
          className="fixed inset-0 z-[99999999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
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
          <button
            aria-label="Close"
            className="absolute top-4 right-4 text-white/90 hover:text-white z-10"
            onClick={() => setIsOpen(false)}
          >
            <X size={28} />
          </button>
          <div className="w-[92vw] max-w-7xl">
            <Carousel
              className="w-full"
              opts={{ align: "start", loop: true, startIndex }}
              setApi={setCarouselApi}
            >
              <CarouselContent>
                {images.map((src, idx) => (
                  <CarouselItem key={idx} className="basis-full">
                    <div className="relative w-full h-[80vh] bg-black rounded-2xl overflow-hidden">
                      <Image
                        src={src}
                        alt={`Image ${idx + 1}`}
                        fill
                        className="object-contain"
                        priority
                        unoptimized
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious
                className="size-12 bg-white hover:bg-gray-100 text-black border-2 border-gray-200 shadow-lg"
                size="icon"
              />
              <CarouselNext
                className="size-12 bg-white hover:bg-gray-100 text-black border-2 border-gray-200 shadow-lg"
                size="icon"
              />
            </Carousel>
          </div>
        </div>
      )}
    </section>
  );
};

export default MiniGallery;
