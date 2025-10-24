import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { SimplifiedProperty } from "@/../utils/apis/properties";
import { useLocale } from "next-intl";
import { Icon } from "@iconify/react/dist/iconify.js";

const DynamicPropertyCard: React.FC<{ item: SimplifiedProperty }> = ({
  item,
}) => {
  const locale = useLocale();

  // Function to get short name (everything before the em dash)
  const getShortName = (fullName: string) => {
    const emDashIndex = fullName.indexOf("—");
    if (emDashIndex !== -1) {
      return fullName.substring(0, emDashIndex).trim();
    }
    return fullName; // Return full name if no em dash found
  };

  const {
    title,
    slug,
    imageUrl,
    bedrooms,
    bathrooms,
    maxGuests,
    city,
    areaName,
  } = item;
  const formattedPrice = (() => {
    const raw = (item as { price?: string | number }).price;
    if (raw === undefined || raw === null) return undefined;
    const numeric =
      typeof raw === "number"
        ? raw
        : Number(String(raw).replace(/[^\d.]/g, ""));
    if (Number.isNaN(numeric)) return undefined;
    return numeric.toLocaleString();
  })();
  const hasBedrooms = typeof bedrooms === "number" ? bedrooms > 0 : false;
  const hasBathrooms =
    typeof bathrooms === "number"
      ? bathrooms > 0
      : typeof bathrooms === "string"
      ? bathrooms.trim() !== "" && bathrooms.trim() !== "0"
      : false;
  const hasGuests = typeof maxGuests === "number" ? maxGuests > 0 : false;

  return (
    <div className="h-full">
      <div className="relative rounded-2xl border border-dark/10 dark:border-white/10 group hover:shadow-3xl duration-300 dark:hover:shadow-white/20 h-full flex flex-col">
        <div className="overflow-hidden rounded-t-2xl relative">
          <Link href={`/properties/${item.id}`}>
            {imageUrl && (
              <div className="relative w-full aspect-[16/10]">
                <Image
                  src={imageUrl}
                  alt={title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover rounded-t-2xl group-hover:brightness-50 group-hover:scale-110 transition duration-300 delay-75"
                  unoptimized={true}
                />
              </div>
            )}
          </Link>
          <div className="absolute top-6 right-6 p-4 bg-white rounded-full hidden group-hover:block">
            <Icon
              icon={"solar:arrow-right-linear"}
              width={24}
              height={24}
              className="text-black"
            />
          </div>
          {/* Price positioned at bottom right of image */}
          <div className="absolute bottom-4 right-4">
            {formattedPrice && formattedPrice !== "0" ? (
              <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
                <span className="text-base font-semibold text-primary whitespace-nowrap">
                  {locale === "en"
                    ? `$${formattedPrice} per night`
                    : `$${formattedPrice} par nuit`}
                </span>
              </div>
            ) : (
              <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
                <span className="text-sm font-normal text-primary whitespace-nowrap">
                  {locale === "en"
                    ? "Contact for pricing"
                    : "Contactez pour le prix"}
                </span>
              </div>
            )}
          </div>
        </div>
        <div className="p-6 flex flex-col flex-grow">
          <div className="mb-6">
            <Link href={`/properties/${item.id}`}>
              <h6
                className="text-xl font-medium text-black dark:text-white duration-300 group-hover:text-primary"
                title={title}
              >
                {getShortName(title)}
              </h6>
            </Link>
            <div className="flex gap-2.5 mt-1">
              <Icon
                icon="ph:map-pin"
                width={16}
                height={16}
                className="text-black/50 dark:text-white/50"
              />
              <p className="text-base font-normal text-black/50 dark:text-white/50">
                {[city, areaName].filter(Boolean).join(", ")}
              </p>
            </div>
          </div>
          <div className="flex items-start flex-wrap gap-8 min-h-[48px]">
            {hasBedrooms && (
              <div className="flex items-center gap-2">
                <Icon icon={"solar:bed-linear"} width={20} height={20} />
                <p className="text-sm mobile:text-base font-normal text-black dark:text-white">
                  {bedrooms} {locale === "en" ? "Beds" : "Lits"}
                </p>
              </div>
            )}
            {hasBathrooms && (
              <div className="flex items-center gap-2">
                <Icon icon={"solar:bath-linear"} width={20} height={20} />
                <p className="text-sm mobile:text-base font-normal text-black dark:text-white">
                  {bathrooms} {locale === "en" ? "Baths" : "Thermes"}
                </p>
              </div>
            )}
            {hasGuests && (
              <div className="flex items-center gap-2">
                <Icon icon={"ph:users"} width={20} height={20} />
                <p className="text-sm mobile:text-base font-normal text-black dark:text-white">
                  {maxGuests} {locale === "en" ? "Guests" : "Invités"}
                </p>
              </div>
            )}
          </div>
          <div className="mt-auto pt-6">
            <Link href={`/properties/${item.id}`}>
              <button className="w-full bg-primary text-white px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition duration-300 flex items-center justify-center gap-2">
                {locale === "en"
                  ? "View Villa Details"
                  : "Voir les détails de la villa"}
                <Icon
                  icon={"solar:arrow-right-linear"}
                  width={18}
                  height={18}
                />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DynamicPropertyCard;
