"use client";
import React, { useEffect, useState } from "react";
import { fetchSimilarProperties, SimplifiedProperty } from "@/../utils/apis/properties";
import DynamicPropertyCard from "@/components/Home/Properties/Card/DynamicPropertyCard";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

type Props = { propertyId: string };

const SimilarProperties: React.FC<Props> = ({ propertyId }) => {
  const [items, setItems] = useState<SimplifiedProperty[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchSimilarProperties(propertyId, 12)
      .then((list) => {
        if (!mounted) return;
        setItems(list);
      })
      .catch((e) => setError(e?.message || "Failed to load similar properties"))
      .finally(() => setLoading(false));
    return () => {
      mounted = false;
    };
  }, [propertyId]);

  if (loading) {
    return (
      <section className='mt-16'>
        <div className='container mx-auto max-w-8xl px-5 2xl:px-0'>
          <h3 className='text-2xl font-semibold text-dark dark:text-white mb-6'>Similar Properties</h3>
          <div className='h-40 bg-black/5 dark:bg-white/5 rounded-2xl animate-pulse' />
        </div>
      </section>
    );
  }

  if (error) {
    return null;
  }

  if (!items || items.length === 0) return null;
  console.log(items,'items');
  return (
    <section className='mt-16'>
      <div className='container mx-auto max-w-8xl px-5 2xl:px-0'>
        <div className='mb-6 flex items-center justify-between'>
          <h3 className='text-2xl font-semibold text-dark dark:text-white'>Similar Properties</h3>
        </div>
        <div className='relative'>
          <Carousel className='w-full' opts={{ align: "start", loop: true }}>
            <CarouselContent className='-ml-4'>
              {items.map((item) => (
                <CarouselItem key={item.id} className='pl-4 basis-full sm:basis-1/2 lg:basis-1/2'>
                  <DynamicPropertyCard item={item} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className='-left-4 sm:-left-8' />
            <CarouselNext className='-right-4 sm:-right-8' />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default SimilarProperties;


