"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { fetchAreas, type SimplifiedArea } from "@/../utils/apis/areas";

export default function PopularAreas() {
  const [areas, setAreas] = useState<SimplifiedArea[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;
    // Commented out API call - using static data instead
    // fetchAreas({ limit: 12, sortBy: "order", sortOrder: "desc" })
    //   .then(({ items }) => {
    //     if (mounted) setAreas(items);
    //   })
    //   .finally(() => setLoading(false));
    
    // Set empty areas array to hide the section
    setAreas([]);
    setLoading(false);
    
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <section className="py-16 sm:py-20 lg:py-24 bg-primary">
        <div className="container max-w-8xl mx-auto px-5 2xl:px-0">
          <h2 className="heading-3 sm:heading-2 text-white mb-8">
            Popular Areas
          </h2>
          <p className="text-white/80">Loading areas...</p>
        </div>
      </section>
    );
  }

  if (!areas || areas.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-primary">
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0">
        <h2
          style={{ color: "white" }}
          className="heading-3 sm:heading-2 text-white mb-8 w"
        >
          Popular Areas
        </h2>

        <div className="relative">
          <Carousel className="px-12">
            <CarouselContent className="gap-6">
              {areas.map((area) => (
                <CarouselItem
                  key={area.id}
                  className="basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
                >
                  <div className="group relative h-[260px] rounded-[10px] overflow-hidden shadow-[var(--shadow-3xl)]">
                    <Image
                      src={
                        area.imageUrl ?? "/images/featuredproperty/image-1.jpg"
                      }
                      alt={area.name}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1280px) 320px, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h5
                        className="text-[18px] sm:text-[20px] font-semibold mb-1 w"
                        style={{ color: "white" }}
                      >
                        {area.name}
                      </h5>
                      {area.propertyCount !== undefined && (
                        <p
                          className="text-[12px] opacity-90 w"
                          style={{ color: "white" }}
                        >
                          {area.propertyCount} Properties
                        </p>
                      )}
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-6 h-10 w-10 rounded-full bg-white text-primary border-white hover:bg-white/90 focus:outline-none" />
            <CarouselNext className="-right-6 h-10 w-10 rounded-full border-white text-white hover:bg-white/10 focus:outline-none" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
