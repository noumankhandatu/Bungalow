"use client";
import { useEffect, useRef, useState } from "react";
import Controls from "./Controls";
import { SkeletonCard, SkeletonRow } from "./Skeletons";
import PropertyGrid from "./PropertyGrid";
import PropertyListView from "./PropertyListView";
import { ErrorMessage, EmptyMessage } from "./StateMessages";
import { SimplifiedProperty } from "@/../utils/apis/properties";
import {
  fetchVillas,
  VillaApiItem,
  VillasApiResponse,
} from "@/../utils/newapis";
import PropertyMap from "@/components/Home/AllPropertyMap";
import FilterBar from "./FilterBar";
import { useSearchParams } from "next/navigation";

// Function to convert VillaApiItem to SimplifiedProperty
const convertVillaToProperty = (villa: VillaApiItem): SimplifiedProperty => {
  return {
    id: villa.villa_id,
    title: villa.villa_name,
    slug: villa.villa_code.toLowerCase().replace(/\s+/g, "-"),
    imageUrl:
      villa.featured_image ||
      villa.images[0] ||
      "/images/properties/le-bungalow/hero.jpg",
    imageUrls:
      villa.images.length > 0
        ? villa.images
        : [villa.featured_image || "/images/properties/le-bungalow/hero.jpg"],
    price: villa.base_price_per_night
      ? `$${villa.base_price_per_night}/night`
      : "Contact for pricing",
    bedrooms: villa.bedrooms,
    bathrooms: villa.bathrooms,
    maxGuests: villa.max_capacity,
    city: villa.address || "St Barth",
    areaName: villa.address || "St Barth",
    description: villa.description,
    amenities: Array.isArray(villa.amenities)
      ? villa.amenities.map((amenity: any, index: number) => ({
          id: index.toString(),
          name: amenity.name || amenity,
          icon: amenity.icon || "ph:house",
        }))
      : [],
  };
};

const PropertiesListing: React.FC = () => {
  const [items, setItems] = useState<SimplifiedProperty[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(1); // Changed to 1 for single villa
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [gridHeight, setGridHeight] = useState<number>(0);
  const [showMap, setShowMap] = useState<boolean>(true);
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
  const searchParams = useSearchParams();

  const checkInDate = searchParams.get("checkInDate") || undefined;
  const checkOutDate = searchParams.get("checkOutDate") || undefined;
  const maxGuests = searchParams.get("maxGuests")
    ? Number(searchParams.get("maxGuests"))
    : undefined;

  useEffect(() => {
    const fetchVillasData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response: VillasApiResponse = await fetchVillas();

        if (response.success && response.responseObject.length > 0) {
          // Convert villa data to SimplifiedProperty format
          const convertedProperties = response.responseObject.map(
            convertVillaToProperty
          );
          setItems(convertedProperties);
        } else {
          setError("No villas found");
          setItems([]);
        }
      } catch (err) {
        console.error("Error fetching villas:", err);
        setError("Failed to load villas");
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchVillasData();
  }, []);

  // Reset to first page when page size changes
  useEffect(() => {
    setPage(1);
  }, [pageSize]);

  useEffect(() => {
    if (!loading && gridRef.current) {
      setGridHeight(gridRef.current.offsetHeight);
    }
  }, [loading, items]);

  // Track screen size to adjust map height on mobile
  useEffect(() => {
    const checkScreen = () => setIsSmallScreen(window.innerWidth < 1024);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return (
    <section className="py-2">
      {/* colmn 1 */}
      <div className="mx-auto px-5">
        <FilterBar />
        <div
          className={`grid grid-cols-1 ${
            showMap ? "lg:grid-cols-2" : ""
          } gap-4`}
        >
          {/* Left column: Property list */}
          <div>
            <Controls
              viewMode={viewMode}
              onChangeView={setViewMode}
              pageSize={pageSize}
              onChangePageSize={setPageSize}
              showMap={showMap}
              onToggleMap={() => setShowMap((prev) => !prev)}
            />
            {loading && (
              <div style={{ minHeight: gridHeight || undefined }}>
                {viewMode === "grid" ? (
                  <div className="grid grid-cols-1 gap-10 max-w-4xl mx-auto">
                    {Array.from({ length: pageSize }).map((_, idx) => (
                      <SkeletonCard key={idx} />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-8">
                    {Array.from({ length: Math.min(pageSize, 6) }).map(
                      (_, idx) => (
                        <SkeletonRow key={idx} />
                      )
                    )}
                  </div>
                )}
              </div>
            )}
            {error && !loading && <ErrorMessage message={error} />}
            {!loading && !error && items.length === 0 && <EmptyMessage />}
            {!loading &&
              !error &&
              items.length > 0 &&
              (viewMode === "grid" ? (
                <PropertyGrid items={items} gridRef={gridRef} />
              ) : (
                <PropertyListView items={items} listRef={gridRef} />
              ))}
          </div>
          {/* Right column: Property map */}
          {showMap && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Property Locations
                </h2>
              </div>
              <div
                className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg"
                style={{
                  height: isSmallScreen
                    ? `${Math.min(gridHeight || 600, 380)}px`
                    : gridHeight
                    ? `${gridHeight}px`
                    : "600px",
                }}
              >
                <PropertyMap type="sale" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PropertiesListing;
