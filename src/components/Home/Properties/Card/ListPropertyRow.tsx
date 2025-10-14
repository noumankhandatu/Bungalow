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
    <div className="rounded-2xl overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-stretch">
        <div className="md:w-[46%] w-full relative md:min-h-[360px]">
          {imageUrls && imageUrls.length > 0 ? (
            <Carousel className="w-full h-full" setApi={setApi}>
              <CarouselContent>
                {imageUrls.map((src, idx) => (
                  <CarouselItem key={idx}>
                    <Link
                      href={`/properties/${slug}`}
                      className="relative block w-full h-full"
                    >
                      <Image
                        src={src}
                        alt={`${title}-${idx}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                        unoptimized={true}
                      />
                    </Link>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="!left-3 !size-10 !rounded-full !bg-[#6C1B1B] !text-white hover:!bg-[#551212] !border-none shadow-lg" />
              <CarouselNext className="!right-3 !size-10 !rounded-full !bg-[#6C1B1B] !text-white hover:!bg-[#551212] !border-none shadow-lg" />
              {/* Removed dots/pagination */}
              <button className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white shadow-md">
                <Icon
                  icon={"mdi:bookmark-outline"}
                  width={18}
                  height={18}
                  className="text-black"
                />
              </button>
            </Carousel>
          ) : (
            <Link
              href={`/properties/${slug}`}
              className="relative block h-full"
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
                  />
                </div>
              )}
            </Link>
          )}
        </div>
        <div className="p-6 md:w-[54%] w-full flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Link href={`/properties/${slug}`}>
                <h3
                  className="text-2xl font-medium text-black dark:text-white"
                  title={title}
                >
                  {title}
                </h3>
              </Link>
              <div className="flex items-center gap-2 text-black/60 dark:text-white/60 mt-1">
                <Icon icon={"solar:map-point-linear"} width={16} height={16} />
                <p className="text-sm">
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
            <p className="text-sm text-black/70 dark:text-white/70 line-clamp-3">
              {description}{" "}
              <span className="underline">
                {locale === "en" ? "Read More" : "En savoir plus"}
              </span>
            </p>
          )}

          <h4 className="text-lg font-medium text-black dark:text-white mt-2">
            {locale === "en" ? "Features" : "Caractéristiques"}
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-4 pt-2">
            {hasBedrooms && (
              <div className="flex items-center gap-2">
                <Icon icon={"solar:bed-linear"} width={20} height={20} />
                <span className="text-sm text-black dark:text-white">
                  {bedrooms} {locale === "en" ? "Beds" : "Lits"}
                </span>
              </div>
            )}
            {hasBathrooms && (
              <div className="flex items-center gap-2">
                <Icon icon={"solar:bath-linear"} width={20} height={20} />
                <span className="text-sm text-black dark:text-white">
                  {bathrooms} {locale === "en" ? "Baths" : "Thermes"}
                </span>
              </div>
            )}
            {hasGuests && (
              <div className="flex items-center gap-2">
                <Icon icon={"ph:users"} width={20} height={20} />
                <span className="text-sm text-black dark:text-white">
                  {maxGuests} {locale === "en" ? "Guests" : "Invitées"}
                </span>
              </div>
            )}
            {Array.isArray(amenities) && amenities.length > 0 && (
              <>
                <div className="col-span-full mt-2">
                  <h5 className="text-base font-medium text-black dark:text-white mb-2">
                    {locale === "en" ? "Amenities" : "Équipements"}
                  </h5>
                </div>
                {amenities.slice(0, 9).map((a, idx) => {
                  const iconName = a?.icon?.trim();
                  const showFallback = !isValidIconName(iconName);
                  return (
                    <div key={idx} className="flex items-center gap-3 py-1">
                      {showFallback ? (
                        <Icon
                          icon={"solar:check-circle-linear"}
                          width={20}
                          height={20}
                        />
                      ) : (
                        <Icon
                          icon={iconName as string}
                          width={20}
                          height={20}
                        />
                      )}
                      <span className="text-sm text-black dark:text-white">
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

          <div className="pt-4">
            <Link
              href={`/properties/${slug}`}
              className="inline-flex items-center gap-2 px-5 py-2  border border-dark/10 dark:border-white/20 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition bg-primary text-white"
            >
              {locale === "en" ? "View Property" : "Voir la propriété"}
              <Icon icon={"solar:arrow-right-linear"} width={18} height={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListPropertyRow;
