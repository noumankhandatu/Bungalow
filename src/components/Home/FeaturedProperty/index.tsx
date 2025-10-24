"use client";
import * as React from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { SimplifiedProperty } from "@/../utils/apis/properties";
import { leBungalowData } from "@/data/le-bungalow-data";
import { fetchVillas, VillaApiItem } from "@/../utils/newapis";
import { Icon } from "@iconify/react/dist/iconify";
import markdownToHtml from "@/components/utils/markdownToHtml";

// Transform VillaApiItem to SimplifiedProperty
const transformVillaToProperty = (
  villa: VillaApiItem,
  locale: string = "en"
): SimplifiedProperty => {
  // Get translation for current locale or fallback to English
  const translation =
    villa.translations.find((t) => t.language_code === locale) ||
    villa.translations.find((t) => t.language_code === "en") ||
    villa.translations[0];

  // Handle images - use images array if available, otherwise try villa_images
  let imageUrls: string[] = [];
  if (villa.images && villa.images.length > 0) {
    imageUrls = villa.images;
  } else if (villa.villa_images && villa.villa_images.length > 0) {
    // Convert unknown[] to string[] if needed
    imageUrls = villa.villa_images.filter(
      (img): img is string => typeof img === "string"
    );
  }

  console.log("Villa images debug:", {
    villa_id: villa.villa_id,
    images: villa.images,
    villa_images: villa.villa_images,
    imageUrls: imageUrls,
    featured_image: villa.featured_image,
  });

  return {
    id: villa.villa_id,
    title: translation?.villa_name || villa.villa_name,
    slug: villa.villa_code.toLowerCase(),
    imageUrl: villa.featured_image,
    imageUrls: imageUrls,
    price: villa.base_price_per_night,
    bedrooms: villa.bedrooms,
    bathrooms: villa.bathrooms,
    maxGuests: villa.max_capacity,
    city: villa.address || "Saint Barthélemy",
    description: translation?.description || villa.description,
    description_fr: villa.translations.find((t) => t.language_code === "fr")
      ?.description,
    amenities: [], // VillaApiItem has amenities as unknown[], so we'll leave it empty for now
    location: {
      address: villa.address,
      city: "Saint Barthélemy",
      country: "French West Indies",
    },
  };
};

const FeaturedProperty: React.FC = () => {
  const locale = useLocale();
  const [api, setApi] = React.useState<CarouselApi | undefined>(undefined);
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);
  const [property, setProperty] = React.useState<SimplifiedProperty | null>(
    null
  );
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);
  const [formattedDescription, setFormattedDescription] =
    React.useState<string>("");

  // Fetch featured property data from villas API
  React.useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch villas from the new API
        const response = await fetchVillas();

        if (!mounted) return;

        if (
          response.success &&
          response.responseObject &&
          response.responseObject.length > 0
        ) {
          // Transform the first villa to property format and use it as featured property
          const firstVilla = response.responseObject[0];
          const transformedProperty = transformVillaToProperty(
            firstVilla,
            locale
          );
          setProperty(transformedProperty);
        } else {
          // Fallback to static data if no villas are available
          setProperty(leBungalowData);
        }
      } catch (err) {
        if (!mounted) return;
        console.error("Error fetching featured property:", err);
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load featured property"
        );
        // Fallback to static data on error
        setProperty(leBungalowData);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      mounted = false;
    };
  }, [locale]);

  // Format description when property changes
  React.useEffect(() => {
    const formatDescription = async () => {
      if (!property) {
        setFormattedDescription("");
        return;
      }

      const descriptionText =
        locale === "en"
          ? property.description ||
            "No description available for this property."
          : property.description_fr ||
            "Aucune description disponible pour cette propriété.";

      try {
        const formatted = await markdownToHtml(descriptionText);
        setFormattedDescription(formatted);
      } catch (error) {
        console.error("Error formatting description:", error);
        setFormattedDescription(descriptionText);
      }
    };

    formatDescription();
  }, [property, locale]);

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
    <section className="py-20">
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0">
        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          <div className="relative h-full">
            <Carousel
              setApi={setApi}
              opts={{
                loop: true,
              }}
            >
              <CarouselContent>
                {loading ? (
                  <CarouselItem>
                    <div className="rounded-2xl w-full h-full min-h-64 sm:min-h-80 md:min-h-96 lg:min-h-[540px] bg-gray-200 dark:bg-gray-700 animate-pulse flex items-center justify-center">
                      <Icon
                        icon="ph:image"
                        className="text-4xl text-gray-400"
                      />
                    </div>
                  </CarouselItem>
                ) : error || !property ? (
                  <CarouselItem>
                    <div className="rounded-2xl w-full h-full min-h-64 sm:min-h-80 md:min-h-96 lg:min-h-[540px] bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                      <div className="text-center">
                        <Icon
                          icon="ph:warning-circle"
                          className="text-4xl text-gray-400 mx-auto mb-2"
                        />
                        <p className="text-gray-500 dark:text-gray-400">
                          {locale === "en" ? "Error" : "Erreur"}
                        </p>
                      </div>
                    </div>
                  </CarouselItem>
                ) : property.imageUrls && property.imageUrls.length > 0 ? (
                  property.imageUrls.map((imageUrl, index) => (
                    <CarouselItem key={index}>
                      <Image
                        src={imageUrl}
                        alt={`${property.title} - Image ${index + 1}`}
                        width={680}
                        height={530}
                        className="rounded-2xl w-full min-h-64 sm:min-h-80 md:min-h-96  object-cover w-[680px] h-[530px]"
                        unoptimized={true}
                      />
                    </CarouselItem>
                  ))
                ) : property.imageUrl ? (
                  <CarouselItem>
                    <Image
                      src={property.imageUrl}
                      alt={property.title}
                      width={680}
                      height={530}
                      className="rounded-2xl w-full  min-h-64 sm:min-h-80 md:min-h-96  object-cover w-[680px] h-[530px]"
                      unoptimized={true}
                    />
                  </CarouselItem>
                ) : (
                  <CarouselItem>
                    <div className="rounded-2xl w-full h-full min-h-64 sm:min-h-80 md:min-h-96 lg:min-h-[540px] bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                      <div className="text-center">
                        <Icon
                          icon="ph:image"
                          className="text-4xl text-gray-400 mx-auto mb-2"
                        />
                        <p className="text-gray-500 dark:text-gray-400">
                          {locale === "en"
                            ? "No images available"
                            : "Aucune image disponible"}
                        </p>
                      </div>
                    </div>
                  </CarouselItem>
                )}
              </CarouselContent>
            </Carousel>
            <div className="absolute left-1/2 -translate-x-1/2 bg-dark/50 rounded-full py-2 bottom-4 sm:bottom-6 md:bottom-8 flex justify-center mt-4 gap-2 px-2.5">
              {Array.from({ length: count }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`w-2.5 h-2.5 rounded-full ${
                    current === index + 1 ? "bg-white" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-10">
            <div>
              <p className="text-dark/75 dark:text-white/75 text-base font-semibold flex gap-2">
                <Icon
                  icon="ph:house-simple-fill"
                  className="text-2xl text-primary "
                />
                {locale === "en"
                  ? "Featured Properties"
                  : "Propriétés en vedette"}
              </p>
              {loading ? (
                <div className="space-y-4">
                  <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-3/4"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-1/2"></div>
                </div>
              ) : error || !property ? (
                <div className="space-y-4">
                  <h2 className="lg:text-52 text-40 font-medium text-dark dark:text-white">
                    {locale === "en"
                      ? "Property Not Available"
                      : "Propriété non disponible"}
                  </h2>
                  <p className="text-dark/50 dark:text-white/50 text-base">
                    {locale === "en"
                      ? "Unable to load property details at this time."
                      : "Impossible de charger les détails de la propriété à ce moment."}
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="lg:text-52 text-40 font-medium text-dark dark:text-white">
                    {property.title}
                  </h2>
                  <div className="flex items-center gap-2.5">
                    <Icon
                      icon="ph:map-pin"
                      width={28}
                      height={26}
                      className="text-dark/50 dark:text-white/50"
                    />
                    <p className="text-dark/50 dark:text-white/50 text-base">
                      {property.city ||
                        property.areaName ||
                        (locale === "en"
                          ? "Location not specified"
                          : "Emplacement non spécifié")}
                    </p>
                  </div>
                </>
              )}
            </div>
            {loading ? (
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-5/6"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-4/6"></div>
              </div>
            ) : error || !property ? (
              <p className="text-base text-dark/50 dark:text-white/50">
                {locale === "en"
                  ? "Unable to load property description."
                  : "Impossible de charger la description de la propriété."}
              </p>
            ) : (
              <div>
                <div
                  className="text-base text-dark/50 dark:text-white/50 line-clamp-5"
                  style={{
                    lineHeight: "1.6",
                  }}
                  dangerouslySetInnerHTML={{
                    __html: formattedDescription
                      .replace(/<p>/g, '<p style="margin-bottom: 1rem;">')
                      .replace(/<h[1-6]>/g, (match) =>
                        match.replace(
                          ">",
                          ' style="font-weight: bold; margin-bottom: 0.5rem; margin-top: 1rem;">'
                        )
                      )
                      .replace(
                        /<ul>/g,
                        '<ul style="list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1rem;">'
                      )
                      .replace(
                        /<ol>/g,
                        '<ol style="list-style-type: decimal; margin-left: 1.5rem; margin-bottom: 1rem;">'
                      )
                      .replace(/<li>/g, '<li style="margin-bottom: 0.25rem;">'),
                  }}
                />
                {(locale === "en"
                  ? property.description && property.description.length > 0
                  : property.description_fr &&
                    property.description_fr.length > 0) && (
                  <div className="mt-4">
                    <Link
                      href="/properties"
                      className="text-primary underline hover:text-primary/80 transition-colors"
                    >
                      {locale === "en" ? "Read more" : "Lire plus"}
                    </Link>
                  </div>
                )}
              </div>
            )}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="bg-dark/5 dark:bg-white/5 p-2.5 rounded-[6px] w-9 h-9 animate-pulse"></div>
                    <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-20"></div>
                  </div>
                ))}
              </div>
            ) : error || !property ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10">
                <div className="flex items-center gap-4">
                  <div className="bg-dark/5 dark:bg-white/5 p-2.5 rounded-[6px]">
                    <Icon
                      icon="ph:question"
                      className="text-xl text-gray-400"
                    />
                  </div>
                  <h6 className="text-gray-500 dark:text-gray-400">
                    {locale === "en"
                      ? "Details unavailable"
                      : "Détails non disponibles"}
                  </h6>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10">
                {property.bedrooms && (
                  <div className="flex items-center gap-4">
                    <div className="bg-dark/5 dark:bg-white/5 p-2.5 rounded-[6px]">
                      <Image
                        src={"/images/hero/sofa.svg"}
                        alt="bedrooms"
                        width={24}
                        height={24}
                        className="block dark:hidden"
                        unoptimized={true}
                      />
                      <Image
                        src={"/images/hero/dark-sofa.svg"}
                        alt="bedrooms"
                        width={24}
                        height={24}
                        className="hidden dark:block"
                        unoptimized={true}
                      />
                    </div>
                    <h6 className="">
                      {property.bedrooms}{" "}
                      {property.bedrooms === 1
                        ? locale === "en"
                          ? "Bedroom"
                          : "Chambre"
                        : locale === "en"
                        ? "Bedrooms"
                        : "Chambres"}
                    </h6>
                  </div>
                )}
                {property.bathrooms && (
                  <div className="flex items-center gap-4">
                    <div className="bg-dark/5 dark:bg-white/5 p-2.5 rounded-[6px]">
                      <Image
                        src={"/images/hero/tube.svg"}
                        alt="bathrooms"
                        width={24}
                        height={24}
                        className="block dark:hidden"
                        unoptimized={true}
                      />
                      <Image
                        src={"/images/hero/dark-tube.svg"}
                        alt="bathrooms"
                        width={24}
                        height={24}
                        className="hidden dark:block"
                        unoptimized={true}
                      />
                    </div>
                    <h6 className="">
                      {property.bathrooms}{" "}
                      {property.bathrooms === 1
                        ? locale === "en"
                          ? "Bathroom"
                          : "Salle de bain"
                        : locale === "en"
                        ? "Bathrooms"
                        : "Salles de bain"}
                    </h6>
                  </div>
                )}
                {property.maxGuests && (
                  <div className="flex items-center gap-4">
                    <div className="bg-dark/5 dark:bg-white/5 p-2.5 rounded-[6px]">
                      <Icon icon="ph:users" className="text-xl text-primary" />
                    </div>
                    <h6 className="">
                      Up to {property.maxGuests}{" "}
                      {locale === "en" ? "Guests" : "Invités"}
                    </h6>
                  </div>
                )}
                {property.amenities && property.amenities.length > 0 && (
                  <div className="flex items-center gap-4">
                    <div className="bg-dark/5 dark:bg-white/5 p-2.5 rounded-[6px]">
                      <Icon icon="ph:star" className="text-xl text-primary" />
                    </div>
                    <h6 className="">
                      {locale === "en"
                        ? "Premium Amenities"
                        : "Équipements haut de gamme"}
                    </h6>
                  </div>
                )}
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-10">
              <Link
                href="/properties"
                className="py-4 px-8 bg-primary hover:bg-dark duration-300 rounded-full text-white w-full sm:w-auto text-center"
              >
                {locale === "en" ? "Learn More" : "En savoir plus"}
              </Link>
              {loading ? (
                <div>
                  <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-32 mb-2"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-24"></div>
                </div>
              ) : error || !property ? (
                <div>
                  <h4 className="text-3xl text-dark dark:text-white font-medium">
                    {locale === "en"
                      ? "Contact For Pricing"
                      : "Contactez pour le prix"}
                  </h4>
                  <p className="text-base text-dark/50">
                    {" "}
                    {locale === "en"
                      ? "Price Unavailable"
                      : "Prix non disponible"}
                  </p>
                </div>
              ) : (
                <div>
                  <h4 className="text-3xl text-dark dark:text-white font-medium text-center">
                    {(() => {
                      // Check if price exists and is not zero/null/empty
                      if (
                        !property.price ||
                        property.price === "0" ||
                        property.price === "0.00" ||
                        property.price === "" ||
                        property.price === null ||
                        property.price === undefined
                      ) {
                        return locale === "en"
                          ? "Contact for pricing"
                          : "Contactez pour le prix";
                      }
                      return `$${property.price}`;
                    })()}
                  </h4>
                  <p className="text-base text-dark/50 text-center lg:text-left">
                    {(() => {
                      // Check if price exists and is not zero/null/empty
                      if (
                        !property.price ||
                        property.price === "0" ||
                        property.price === "0.00" ||
                        property.price === "" ||
                        property.price === null ||
                        property.price === undefined
                      ) {
                        return locale === "en"
                          ? "Contact us for details"
                          : "Contactez-nous pour plus de détails";
                      }
                      return locale === "en"
                        ? "Starting Price"
                        : "Prix de départ";
                    })()}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperty;
