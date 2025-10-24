"use client";

import { Icon } from "@iconify/react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useState } from "react";
import { SimplifiedProperty } from "@/../utils/apis/properties";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselApi,
} from "@/components/ui/carousel";
import { useLocale } from "next-intl";

type Props = { item: SimplifiedProperty };

const ListPropertyRow: React.FC<Props> = ({ item }) => {
  const {
    title,
    slug,
    imageUrl,
    imageUrls,
    bedrooms,
    bathrooms,
    maxGuests,
    city,
    areaName,
    description,
    amenities,
  } = item;

  const locale = useLocale();
  const [, setApi] = useState<CarouselApi | null>(null);

  const hasBedrooms = typeof bedrooms === "number" ? bedrooms > 0 : false;
  const hasBathrooms =
    typeof bathrooms === "number"
      ? bathrooms > 0
      : typeof bathrooms === "string"
      ? bathrooms.trim() !== "" && bathrooms.trim() !== "0"
      : false;
  const hasGuests = typeof maxGuests === "number" ? maxGuests > 0 : false;

  const isValidIconName = (name?: string) => {
    if (!name) return false;
    const trimmed = name.trim();
    if (!trimmed || trimmed === "null" || trimmed === "undefined") return false;
    // Basic Iconify name validation: must contain a colon, only [a-z0-9-]
    return /^[a-z0-9-]+:[a-z0-9-]+$/i.test(trimmed);
  };

  // Remove useEffect for dots

  return (
    <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800">
      <div className="flex flex-col lg:flex-row lg:items-stretch">
        <div className="lg:w-[46%] w-full relative h-[300px] sm:h-[350px] lg:h-auto lg:min-h-full">
          {imageUrls && imageUrls.length > 0 ? (
            <div className="relative w-full h-full">
              {/* Mobile: Show first image only */}
              <div className="lg:hidden relative w-full h-full">
                <Link
                  href={`/properties/${item.id}`}
                  className="relative block w-full h-full"
                >
                  <Image
                    src={imageUrls[0]}
                    alt={title}
                    fill
                    sizes="100vw"
                    className="object-cover"
                    unoptimized={true}
                    priority={true}
                  />
                </Link>
              </div>

              {/* Desktop: Show carousel */}
              <div className="hidden lg:block relative w-full h-full">
                <Carousel className="w-full h-full" setApi={setApi}>
                  <CarouselContent className="h-full">
                    {imageUrls.map((src, idx) => (
                      <CarouselItem key={idx} className="h-full">
                        <Link
                          href={`/properties/${item.id}`}
                          className="relative block w-full h-full"
                        >
                          <Image
                            src={src}
                            alt={`${title}-${idx}`}
                            fill
                            sizes="50vw"
                            className="object-cover"
                            unoptimized={true}
                          />
                        </Link>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="!left-3 !size-10 !rounded-full !bg-[#6C1B1B] !text-white hover:!bg-[#551212] !border-none shadow-lg" />
                  <CarouselNext className="!right-3 !size-10 !rounded-full !bg-[#6C1B1B] !text-white hover:!bg-[#551212] !border-none shadow-lg" />
                </Carousel>
              </div>

              <button className="absolute top-2 sm:top-3 right-2 sm:right-3 p-1.5 sm:p-2 rounded-full bg-white/90 hover:bg-white shadow-md z-10">
                <Icon
                  icon={"mdi:bookmark-outline"}
                  width={16}
                  height={16}
                  className="text-black sm:w-[18px] sm:h-[18px]"
                />
              </button>
            </div>
          ) : (
            <Link
              href={`/properties/${item.id}`}
              className="relative block w-full h-full"
            >
              {imageUrl && (
                <div className="relative w-full h-full">
                  <Image
                    src={imageUrl}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover hover:brightness-95 transition"
                    unoptimized={true}
                    priority={true}
                  />
                </div>
              )}
            </Link>
          )}
        </div>
        <div className="p-4 sm:p-6 lg:w-[54%] w-full flex flex-col gap-3 sm:gap-4">
          <div className="flex items-start justify-between gap-3 sm:gap-4">
            <div className="flex-1 min-w-0">
              <Link href={`/properties/${item.id}`}>
                <h3
                  className="text-lg sm:text-xl lg:text-2xl font-medium text-black dark:text-white leading-tight"
                  title={title}
                >
                  {title}
                </h3>
              </Link>
              <div className="flex items-center gap-2 text-black/60 dark:text-white/60 mt-1">
                <Icon
                  icon={"solar:map-point-linear"}
                  width={14}
                  height={14}
                  className="flex-shrink-0 sm:w-4 sm:h-4"
                />
                <p className="text-xs sm:text-sm truncate">
                  {[city, areaName].filter(Boolean).join(", ")}
                </p>
              </div>
            </div>
            {/* <div>
              {formattedPrice ? (
                <span className='text-base font-medium text-primary px-4 py-2 rounded-full bg-primary/10 whitespace-nowrap'>
                  ${formattedPrice}
                </span>
              ) : (
                <span className='text-sm font-normal text-primary px-4 py-1.5 rounded-full bg-primary/10 whitespace-nowrap'>
                  Contact for pricing
                </span>
              )}
            </div> */}
          </div>

          {description && (
            <p className="text-xs sm:text-sm text-black/70 dark:text-white/70 line-clamp-3 leading-relaxed">
              {description}{" "}
              <span className="underline text-black/80 dark:text-white/80">
                {locale === "en" ? "Read More" : "En savoir plus"}
              </span>
            </p>
          )}

          <h4 className="text-base sm:text-lg font-medium text-black dark:text-white mt-1 sm:mt-2">
            {locale === "en" ? "Features" : "Caractéristiques"}
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 sm:gap-x-6 lg:gap-x-10 gap-y-3 sm:gap-y-4 pt-1 sm:pt-2">
            {hasBedrooms && (
              <div className="flex items-center gap-2">
                <Icon
                  icon={"solar:bed-linear"}
                  width={18}
                  height={18}
                  className="flex-shrink-0 sm:w-5 sm:h-5"
                />
                <span className="text-xs sm:text-sm text-black dark:text-white">
                  {bedrooms} {locale === "en" ? "Beds" : "Lits"}
                </span>
              </div>
            )}
            {hasBathrooms && (
              <div className="flex items-center gap-2">
                <Icon
                  icon={"solar:bath-linear"}
                  width={18}
                  height={18}
                  className="flex-shrink-0 sm:w-5 sm:h-5"
                />
                <span className="text-xs sm:text-sm text-black dark:text-white">
                  {bathrooms} {locale === "en" ? "Baths" : "Thermes"}
                </span>
              </div>
            )}
            {hasGuests && (
              <div className="flex items-center gap-2">
                <Icon
                  icon={"ph:users"}
                  width={18}
                  height={18}
                  className="flex-shrink-0 sm:w-5 sm:h-5"
                />
                <span className="text-xs sm:text-sm text-black dark:text-white">
                  {maxGuests} {locale === "en" ? "Guests" : "Invitées"}
                </span>
              </div>
            )}
            {Array.isArray(amenities) && amenities.length > 0 && (
              <>
                <div className="col-span-full mt-1 sm:mt-2">
                  <h5 className="text-sm sm:text-base font-medium text-black dark:text-white mb-1 sm:mb-2">
                    {locale === "en" ? "Amenities" : "Équipements"}
                  </h5>
                </div>
                {amenities.slice(0, 6).map((a, idx) => {
                  const iconName = a?.icon?.trim();
                  const showFallback = !isValidIconName(iconName);
                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-2 sm:gap-3 py-0.5 sm:py-1"
                    >
                      {showFallback ? (
                        <Icon
                          icon={"solar:check-circle-linear"}
                          width={16}
                          height={16}
                          className="flex-shrink-0 sm:w-5 sm:h-5"
                        />
                      ) : (
                        <Icon
                          icon={iconName as string}
                          width={16}
                          height={16}
                          className="flex-shrink-0 sm:w-5 sm:h-5"
                        />
                      )}
                      <span className="text-xs sm:text-sm text-black dark:text-white truncate">
                        {locale === "en"
                          ? a?.name
                          : // eslint-disable-next-line @typescript-eslint/no-explicit-any
                            (a as any)?.name_fr ?? a?.name}
                      </span>
                    </div>
                  );
                })}
              </>
            )}
          </div>

          <div className="pt-2 sm:pt-4 mt-auto">
            <Link
              href={`/properties/${item.id}`}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 text-sm sm:text-base font-medium border border-dark/10 dark:border-white/20 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors bg-primary text-white rounded-lg"
            >
              {locale === "en" ? "View Property" : "Voir la propriété"}
              <Icon
                icon={"solar:arrow-right-linear"}
                width={16}
                height={16}
                className="flex-shrink-0 sm:w-[18px] sm:h-[18px]"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListPropertyRow;
