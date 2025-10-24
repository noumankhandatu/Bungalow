/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
// import PropertyCard from './Card/Card'
import DynamicPropertyCard from "./Card/DynamicPropertyCard";
import { useEffect, useState } from "react";
import {
  fetchProperties,
  SimplifiedProperty,
} from "@/../utils/apis/properties";
import { fetchVillas, VillaApiItem } from "@/../utils/newapis";
import { leBungalowData } from "@/data/le-bungalow-data";
import { useRef } from "react";
import ListPropertyRow from "./Card/ListPropertyRow";
import { List } from "lucide-react";
import { useLocale } from "next-intl";
import { Icon } from "@iconify/react/dist/iconify.js";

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

  return {
    id: villa.villa_id,
    title: translation?.villa_name || villa.villa_name,
    slug: villa.villa_code.toLowerCase(),
    imageUrl: villa.featured_image,
    imageUrls: villa.images,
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

const Properties: React.FC = () => {
  const locale = useLocale();
  const [items, setItems] = useState<SimplifiedProperty[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [gridHeight, setGridHeight] = useState<number>(0);
  const [view, setView] = useState<"grid" | "list">("list");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    // Fetch villas from the new API
    fetchVillas()
      .then((response) => {
        if (!mounted) return;

        if (response.success && response.responseObject) {
          // Transform villa data to property format
          const transformedItems = response.responseObject.map((villa) =>
            transformVillaToProperty(villa, locale)
          );
          setItems(transformedItems);
          setTotalPages(response.pagination?.totalPages || 1);
        } else {
          setError("Failed to load villas data");
        }
      })
      .catch((e) => {
        if (!mounted) return;
        console.error("Error fetching villas:", e);
        setError(e?.message || "Failed to load properties");
        // Fallback to static data on error
        setItems([leBungalowData]);
        setTotalPages(1);
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, [page, locale]);

  useEffect(() => {
    if (!loading && gridRef.current) {
      setGridHeight(gridRef.current.offsetHeight);
    }
  }, [loading, items]);

  return (
    <section className="py-24">
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0 pb-24">
        <div className="mb-16 flex flex-col gap-3 ">
          <h2 className="text-40 lg:text-52 font-medium text-black dark:text-white text-center tracking-tight leading-11 mb-2">
            {locale === "en" ? (
              <>Your Stay in Saint barth</>
            ) : (
              <>Votre séjour à Saint-Barth</>
            )}
          </h2>
          <p className="text-sm font-normal text-black/50 dark:text-white/50 text-center">
            {locale === "en" ? (
              <>
                Discover a curated selection of villas and apartments across
                Saint Barthélemy — from secluded hillside homes to chic
                beachfront escapes.
                <br />
                Each property is chosen for its character, location, and the
                unique way it lets you live the island.
              </>
            ) : (
              <>
                Découvrez une sélection soignée de villas et d’appartements à
                travers Saint-Barthélemy — des maisons discrètes sur les
                hauteurs aux retraites chics en bord de mer.
                <br />
                Chaque propriété est choisie pour son caractère, son emplacement
                et la manière unique dont elle vous fait vivre l’île.
              </>
            )}
          </p>
          <div className="flex items-center justify-end gap-2 mt-2">
            <button
              aria-label="Grid view"
              className={`p-2 rounded-full border border-dark/10 dark:border-white/20 ${
                view === "grid" ? "bg-primary text-white border-primary" : ""
              }`}
              onClick={() => setView("grid")}
            >
              <Icon
                icon={"solar:widget-5-linear"}
                width={18}
                height={18}
                className={view === "grid" ? "text-white" : "text-primary"}
              />
            </button>
            <button
              aria-label="List view"
              className={`p-2 rounded-full border border-dark/10 dark:border-white/20 ${
                view === "list" ? "bg-primary text-white border-primary" : ""
              }`}
              onClick={() => setView("list")}
            >
              <List
                width={18}
                height={18}
                className={view === "list" ? "text-white" : "text-primary"}
              />
            </button>
          </div>
        </div>
        {loading && (
          <div style={{ minHeight: gridHeight || undefined }}>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
              {Array.from({ length: 6 }).map((_, idx) => (
                <SkeletonCard key={idx} />
              ))}
            </div>
          </div>
        )}
        {error && !loading && (
          <p className="text-center text-red-500">{error}</p>
        )}
        {!loading && !error && items.length === 0 && (
          <p className="text-center text-dark/50 dark:text-white/50">
            No properties found.
          </p>
        )}
        {!loading &&
          !error &&
          items.length > 0 &&
          (view === "grid" ? (
            <div
              ref={gridRef}
              className={`grid gap-10 ${
                items.length === 1
                  ? "grid-cols-1 justify-center max-w-md mx-auto"
                  : items.length === 2
                  ? "grid-cols-1 md:grid-cols-2 justify-center max-w-4xl mx-auto"
                  : "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
              }`}
            >
              {items.map((item) => (
                <div key={item.id} className="">
                  <DynamicPropertyCard item={item} />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-8">
              {items.map((item) => (
                <ListPropertyRow key={item.id} item={item} />
              ))}
            </div>
          ))}
        {/* <div className="flex items-center justify-end mt-10">
          <nav
            className="inline-flex items-center gap-2 text-sm"
            aria-label="Pagination"
          >
            <button
              className="px-3 py-1.5 rounded-md border border-dark/10 dark:border-white/20 disabled:opacity-40"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1 || loading}
            >
              Previous
            </button>
            {(() => {
              const items: React.ReactNode[] = [];
              const makeBtn = (p: number, key?: string): React.ReactNode => (
                <button
                  key={key || p}
                  aria-current={p === page ? "page" : undefined}
                  onClick={() => setPage(p)}
                  disabled={loading}
                  className={`min-w-8 h-8 px-2 rounded-md border border-dark/10 dark:border-white/20 ${
                    p === page ? "bg-primary text-white border-primary" : ""
                  }`}
                >
                  {p}
                </button>
              );
              const makeEllipsis = (key: string): React.ReactNode => (
                <span
                  key={key}
                  className="px-1 text-dark/50 dark:text-white/50"
                >
                  …
                </span>
              );
              const showRange = 1;
              const left = Math.max(2, page - showRange);
              const right = Math.min(totalPages - 1, page + showRange);
              items.push(makeBtn(1, "first"));
              if (left > 2) items.push(makeEllipsis("l"));
              for (let i = left; i <= right; i++) items.push(makeBtn(i));
              if (right < totalPages - 1) items.push(makeEllipsis("r"));
              if (totalPages > 1) items.push(makeBtn(totalPages, "last"));
              return items;
            })()}
            <button
              className="px-3 py-1.5 rounded-md border border-dark/10 dark:border-white/20 disabled:opacity-40"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages || loading}
            >
              Next
            </button>
          </nav>
        </div> */}
      </div>
    </section>
  );
};

export default Properties;

const SkeletonCard: React.FC = () => {
  return (
    <div className="relative rounded-2xl border border-dark/10 dark:border-white/10">
      <div className="overflow-hidden rounded-t-2xl">
        <div className="relative w-full aspect-[16/10] bg-black/5 dark:bg-white/5 animate-pulse" />
      </div>
      <div className="p-6">
        <div className="flex flex-col mobile:flex-row gap-5 mobile:gap-0 justify-between mb-6">
          <div className="w-full">
            <div className="h-6 w-2/3 bg-black/10 dark:bg-white/10 rounded animate-pulse" />
            <div className="mt-2 h-4 w-1/2 bg-black/10 dark:bg-white/10 rounded animate-pulse" />
          </div>
          <div>
            <div className="h-8 w-24 bg-primary/10 rounded-full animate-pulse" />
          </div>
        </div>
        <div className="flex items-start gap-8">
          <div className="h-5 w-16 bg-black/10 dark:bg-white/10 rounded animate-pulse" />
          <div className="h-5 w-16 bg-black/10 dark:bg-white/10 rounded animate-pulse" />
          <div className="h-5 w-16 bg-black/10 dark:bg-white/10 rounded animate-pulse" />
        </div>
      </div>
    </div>
  );
};
