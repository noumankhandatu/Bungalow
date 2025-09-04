"use client"

import { useEffect, useState } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { fetchCategories, SimplifiedCategory } from "@/../utils/apis/categories";
import Link from "next/link";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const CategoriesCarousel: React.FC = () => {
  const [items, setItems] = useState<SimplifiedCategory[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;
    fetchCategories()
      .then((list) => {
        // eslint-disable-next-line no-console
        console.log("[Categories Carousel] Normalized categories:", list);
        if (mounted) setItems(list);
      })
      .finally(() => setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <section className="py-14">
        <div className="container max-w-8xl mx-auto px-5 2xl:px-0">
          <p className="text-dark/50 dark:text-white/50">Loading categories...</p>
        </div>
      </section>
    );
  }

  if (!items || items.length === 0) return null;

  return (
    <section className="py-24">
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0">
        <div className='mb-10 flex flex-col gap-3 '>
          <div className='flex gap-2.5 items-center justify-center'>
            <span>
              <Icon icon={'ph:tag-simple-fill'} width={20} height={20} className='text-primary' />
            </span>
            <p className='text-base font-semibold text-dark/75 dark:text-white/75'>
              Categories
            </p>
          </div>
          <h2 className='text-40 lg:text-52 font-medium text-black dark:text-white text-center tracking-tight leading-11 mb-2'>
            Browse by category
          </h2>
        </div>

        <div className="relative">
          <Carousel className="px-12">
            <CarouselContent className="gap-6">
              {items.map((cat) => (
                <CarouselItem key={cat.id} className="basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  <Link href={`/categories/${cat.slug}`} className="group block rounded-2xl overflow-hidden border dark:border-white/10 border-black/10 hover:border-primary duration-300">
                    <div className="relative h-44 w-full bg-white">
                      {cat.imageUrl ? (
                        <div className="h-full w-full flex items-center justify-center">
                          <Image src={cat.imageUrl} alt={cat.title} height={100} width={100} unoptimized={true} className="object-contain" />
                        </div>
                      ) : (
                        <div className="h-full w-full flex items-center justify-center">
                          <Icon icon="ph:image-duotone" width={32} height={32} className="text-dark/40 dark:text-white/40" />
                        </div>
                      )}
                    </div>
                    <div className="p-4 flex items-center justify-between">
                      <p className="text-dark dark:text-white font-medium truncate">{cat.title}</p>
                      <Icon icon="ph:arrow-up-right" width={20} height={20} className="text-primary" />
                    </div>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-6" />
            <CarouselNext className="-right-6" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default CategoriesCarousel;


