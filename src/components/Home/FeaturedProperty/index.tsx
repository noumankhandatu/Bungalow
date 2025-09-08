"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { fetchProperties, SimplifiedProperty } from "@/../utils/apis/properties";

const FeaturedProperty: React.FC = () => {
  const [api, setApi] = React.useState<CarouselApi | undefined>(undefined);
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);
  const [items, setItems] = React.useState<SimplifiedProperty[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);

  React.useEffect(() => {
    fetchProperties(1, 6)
      .then((res) => setItems(res.items))
      .finally(() => setLoading(false));
  }, []);

  React.useEffect(() => {
    if (!api) {
      return;
    }
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  const handleDotClick = (index: number) => {
    if (api) {
      api.scrollTo(index);
    }
  };


  return (
    <section className="py-24">
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0 relative">
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="relative">
            <Carousel
              setApi={setApi}
              opts={{
                loop: true,
              }}
            >
              <CarouselContent>
                {(items.length ? items : new Array(3).fill(null)).map((item, index) => (
                  <CarouselItem key={index}>
                    {/* Inner carousel for villa images with dots only (no arrows) */}
                    {item ? (
                      <div
                        className="relative w-full"
                        onMouseDownCapture={(e) => e.stopPropagation()}
                        onTouchStartCapture={(e) => e.stopPropagation()}
                      >
                        <InnerImageCarousel
                          title={item.title}
                          images={([item.imageUrl, ...(((item as any).imageUrls as string[] | undefined) || [])]
                            .filter(Boolean) as string[])}
                        />
                      </div>
                    ) : (
                      <div className="relative w-full aspect-[16/12]">
                        <div className="w-full h-full rounded-2xl bg-black/10 dark:bg-white/10 animate-pulse" />
                      </div>
                    )}
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
            {/* Removed outer carousel dots */}
          </div>
          <div className="flex flex-col gap-10">
            <div>
              <p className="text-dark/75 dark:text-white/75 text-base font-semibold flex gap-2">
                <Icon icon="ph:house-simple-fill" className="text-2xl text-primary " />
                Featured property
              </p>
              <h2 className="lg:text-52 text-40 font-medium text-dark dark:text-white">
                {items[ (current-1) % (items.length || 1) ]?.title || 'Loading...'}
              </h2>
              <div className="flex items-center gap-2.5">
                <Icon icon="ph:map-pin" width={28} height={26} className="text-dark/50 dark:text-white/50" />
                <p className="text-dark/50 dark:text-white/50 text-base">
                  {[items[(current-1) % (items.length || 1)]?.city, items[(current-1) % (items.length || 1)]?.areaName].filter(Boolean).join(', ') || ' '}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-10">
              <div className="flex items-center gap-4">
                <div className="bg-dark/5 dark:bg-white/5 p-2.5 rounded-[6px]">
                  <Image
                    src={'/images/hero/sofa.svg'}
                    alt='sofa'
                    width={24}
                    height={24}
                    className='block dark:hidden'
                    unoptimized={true}
                  />
                  <Image
                    src={'/images/hero/dark-sofa.svg'}
                    alt='sofa'
                    width={24}
                    height={24}
                    className='hidden dark:block'
                    unoptimized={true}
                  />
                </div>
                <h6 className="">4 Bedrooms</h6>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-dark/5 dark:bg-white/5 p-2.5 rounded-[6px]">
                  <Image
                    src={'/images/hero/tube.svg'}
                    alt='tube'
                    width={24}
                    height={24}
                    className='block dark:hidden'
                    unoptimized={true}
                  />
                  <Image
                    src={'/images/hero/dark-tube.svg'}
                    alt='tube'
                    width={24}
                    height={24}
                    className='hidden dark:block'
                    unoptimized={true}
                  />
                </div>
                <h6 className="">{items[(current-1) % (items.length || 1)]?.bathrooms ?? '-'} Bathrooms</h6>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-dark/5 dark:bg-white/5 p-2.5 rounded-[6px]">
                  <Image
                    src={'/images/hero/parking.svg'}
                    alt='parking'
                    width={24}
                    height={24}
                    className='block dark:hidden'
                    unoptimized={true}
                  />
                  <Image
                    src={'/images/hero/dark-parking.svg'}
                    alt='parking'
                    width={24}
                    height={24}
                    className='hidden dark:block'
                    unoptimized={true}
                  />
                </div>
                <h6 className="">Parking Space</h6>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-dark/5 dark:bg-white/5 p-2.5 rounded-[6px]">
                  <Image
                    src={'/images/hero/bar.svg'}
                    alt='bar'
                    width={24}
                    height={24}
                    className='block dark:hidden'
                    unoptimized={true}
                  />
                  <Image
                    src={'/images/hero/dark-bar.svg'}
                    alt='bar'
                    width={24}
                    height={24}
                    className='hidden dark:block'
                    unoptimized={true}
                  />
                </div>
                <h6 className="">Guests {items[(current-1) % (items.length || 1)]?.maxGuests ?? '-'}</h6>
              </div>
            </div>
            <div className="flex gap-10">
              <Link href="/contactus" className="py-4 px-8 bg-primary hover:bg-dark duration-300 rounded-full text-white">
                Get in touch
              </Link>
              <div>
                <h4 className="text-3xl text-dark dark:text-white font-medium">
                  {(() => {
                    const p = items[(current-1) % (items.length || 1)]?.price
                    if (!p) return '--'
                    const floor = Math.floor(Number(p))
                    return `$${floor.toLocaleString()}`
                  })()}
                </h4>
                <p className="text-base text-dark/50">
                  Discounted price
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Outer arrows at section edges (not overlapping image) */}
        <button
          aria-label="Previous villa"
          onClick={() => api?.scrollPrev()}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white text-dark shadow rounded-full w-10 h-10 flex items-center justify-center z-10"
        >
          <Icon icon="ph:arrow-left" width={20} height={20} />
        </button>
        <button
          aria-label="Next villa"
          onClick={() => api?.scrollNext()}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white text-dark shadow rounded-full w-10 h-10 flex items-center justify-center z-10"
        >
          <Icon icon="ph:arrow-right" width={20} height={20} />
        </button>
      </div>
    </section>
  );
};

export default FeaturedProperty;

// Inner images carousel with dots pagination only
const InnerImageCarousel: React.FC<{ images: string[]; title: string }> = ({ images, title }) => {
  const [innerApi, setInnerApi] = React.useState<CarouselApi | undefined>(undefined)
  const [innerCurrent, setInnerCurrent] = React.useState(0)
  const [innerCount, setInnerCount] = React.useState(0)

  React.useEffect(() => {
    if (!innerApi) return
    setInnerCount(innerApi.scrollSnapList().length)
    setInnerCurrent(innerApi.selectedScrollSnap())
    innerApi.on('select', () => setInnerCurrent(innerApi.selectedScrollSnap()))
  }, [innerApi])

  return (
    <div className="relative">
      <Carousel setApi={setInnerApi} opts={{ loop: true }}>
        <CarouselContent>
          {images.map((img, idx) => (
            <CarouselItem key={idx}>
              <div className="relative w-full aspect-[16/12]">
                <Image
                  src={img}
                  alt={title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="rounded-2xl object-cover"
                  unoptimized={true}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      {/* Show only 3 dots (prev, current, next). If less than 3 images, show that many. */}
      <div className="absolute left-1/2 -translate-x-1/2 bg-dark/50 rounded-full py-2 bottom-3 flex justify-center gap-2 px-2">
        {(() => {
          const total = innerCount;
          if (total === 0) return null;
          const indices = total <= 3
            ? Array.from({ length: total }, (_, i) => i)
            : [
                (innerCurrent - 1 + total) % total,
                innerCurrent % total,
                (innerCurrent + 1) % total,
              ];
          return indices.map((idx) => (
            <button
              key={idx}
              onClick={(e) => { e.stopPropagation(); innerApi?.scrollTo(idx) }}
              className={`w-2.5 h-2.5 rounded-full ${innerCurrent === idx ? 'bg-white' : 'bg-white/50'}`}
              aria-label={`Go to image ${idx + 1}`}
            />
          ));
        })()}
      </div>
    </div>
  )
}
