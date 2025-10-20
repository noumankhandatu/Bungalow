"use client";
import { Icon } from "@iconify/react";
import React from "react";
import { SimplifiedPropertyDetails } from "@/../utils/apis/properties";
import { useLocale } from "next-intl";

type Props = {
  data: SimplifiedPropertyDetails;
};

const Hero: React.FC<Props> = ({ data }) => {
  const locale = useLocale();
  const hasBedrooms =
    typeof data.bedrooms === "number" ? data.bedrooms > 0 : false;
  const hasBathrooms =
    typeof data.bathrooms === "number"
      ? data.bathrooms > 0
      : typeof data.bathrooms === "string"
      ? data.bathrooms.trim() !== "" && data.bathrooms.trim() !== "0"
      : false;
  const hasGuests =
    typeof data.maxGuests === "number" ? data.maxGuests > 0 : false;
  const formattedPrice = ((): string | undefined => {
    const p = data?.startingPrice;
    if (p === undefined || p === null || p === "") return undefined;
    const n = Math.floor(Number(p));
    if (Number.isNaN(n)) return undefined;
    return n.toLocaleString();
  })();

  // Text translations
  const translations = {
    bedrooms: locale === "fr" ? "Chambres" : "Bedrooms",
    bathrooms: locale === "fr" ? "Salles de bain" : "Bathrooms",
    guests: locale === "fr" ? "Invités" : "Guests",
    propertyDetails:
      locale === "fr" ? "Détails de la propriété" : "Property details",
    perNight: locale === "fr" ? "par nuit" : "per night",
    contactForPricing:
      locale === "fr" ? "Contactez pour le prix" : "Contact for pricing",
  };

  return (
    <>
      <div className="grid grid-cols-12 items-end gap-6 ">
        <div className="lg:col-span-12 col-span-12 flex justify-between">
          <div>
            <h3 className="lg:text-52 text-2xl font-semibold text-dark dark:text-white">
              {data.title}
            </h3>
            <div className="flex gap-2.5 mt-1">
              <Icon
                icon="ph:map-pin"
                width={24}
                height={24}
                className="text-dark/50 dark:text-white/50"
              />
              <p className="text-dark/50 dark:text-white/50 text-xm">
                {[data.location?.address, data.location?.city]
                  .filter(Boolean)
                  .join(", ")}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="flex mt-5">
          {hasBedrooms && (
            <div className="flex flex-col gap-2 border-e border-black/10 dark:border-white/20 pr-2 xs:pr-4 mobile:pr-8">
              <Icon icon={"solar:bed-linear"} width={20} height={20} />
              <p className="text-sm mobile:text-base font-normal text-black dark:text-white">
                {data.bedrooms} {translations.bedrooms}
              </p>
            </div>
          )}
          {hasBathrooms && (
            <div className="flex flex-col gap-2 border-e border-black/10 dark:border-white/20 px-2 xs:px-4 mobile:px-8">
              <Icon icon={"solar:bath-linear"} width={20} height={20} />
              <p className="text-sm mobile:text-base font-normal text-black dark:text-white">
                {data.bathrooms} {translations.bathrooms}
              </p>
            </div>
          )}
          {hasGuests && (
            <div className="flex flex-col gap-2 pl-2 xs:pl-4 mobile:pl-8">
              <Icon icon={"ph:users"} width={20} height={20} />
              <p className="text-sm mobile:text-base font-normal text-black dark:text-white">
                {translations.guests} {data.maxGuests}
              </p>
            </div>
          )}
        </div>
      </div>
      <div className="flex justify-between items-center mt-6">
        <h4 className="text-2xl md:text-3xl font-serif text-dark dark:text-white">
          {translations.propertyDetails}
        </h4>
        {formattedPrice ? (
          <span className="text-lg font-semibold text-primary">
            {locale === "en" ? "Starts from" : "Commence à partir de "} $
            {formattedPrice} {translations.perNight}
          </span>
        ) : (
          <span className="text-sm font-normal text-primary bg-primary/10 px-3 py-1.5 rounded-full">
            {translations.contactForPricing}
          </span>
        )}
      </div>
    </>
  );
};

export default Hero;
