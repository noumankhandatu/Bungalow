"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import {
  fetchCategories,
  SimplifiedCategory,
} from "@/../utils/apis/categories";
import { Link } from "@/i18n/navigation";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const CategoriesCarousel: React.FC = () => {
  const [items, setItems] = useState<SimplifiedCategory[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;
    // Commented out API call - using static data instead
    // fetchCategories()
    //   .then((list) => {
    //     if (mounted) setItems(list);
    //   })
    //   .finally(() => setLoading(false));
    
    // Set empty array to hide categories section
    setItems([]);
    setLoading(false);
    
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <section className="py-14">
        <div className="container max-w-8xl mx-auto px-5 2xl:px-0">
          <p className="text-dark/50 dark:text-white/50">
            Loading categories...
          </p>
        </div>
      </section>
    );
  }

  if (!items || items.length === 0) return null;

  return (
    <section className="pb-24">
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0">
        {/* <div className='mb-10 flex flex-col gap-3 '>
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
        </div> */}

        <div className="relative">
          <Carousel className="px-12">
            <CarouselContent className="gap-6">
              {items.map((cat) => (
                <CarouselItem
                  key={cat.id}
                  className="basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-[16.66%] 2xl:basis-[16.66%]"
                >
                  <Link
                    href={`/categories/${cat.slug}`}
                    className="group flex flex-col items-center justify-center gap-2 py-2 duration-200"
                  >
                    <div className="h-12 w-full flex items-center justify-center">
                      {cat.imageUrl ? (
                        <Image
                          src={cat.imageUrl}
                          alt={cat.title}
                          height={28}
                          width={28}
                          unoptimized={true}
                          className="object-contain opacity-80 group-hover:opacity-100"
                        />
                      ) : (
                        <Icon
                          icon="ph:image-duotone"
                          width={22}
                          height={22}
                          className="text-dark/40 dark:text-white/40"
                        />
                      )}
                    </div>
                    <p className="text-xs text-dark/70 dark:text-white/70 group-hover:text-primary text-center leading-tight max-w-[9rem] truncate">
                      {cat.title}
                    </p>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-6 h-10 w-10 rounded-full bg-primary text-white border border-primary hover:bg-primary focus:outline-none" />
            <CarouselNext className="-right-6 h-10 w-10 rounded-full border border-primary text-primary hover:bg-primary/10 focus:outline-none" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default CategoriesCarousel;
