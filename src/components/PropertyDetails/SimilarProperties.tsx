"use client";
import React, { useEffect, useState } from "react";
import {
  fetchProperties,
  SimplifiedProperty,
} from "@/../utils/apis/properties";
import DynamicPropertyCard from "@/components/Home/Properties/Card/DynamicPropertyCard";
import { useLocale } from "next-intl";

type Props = { propertyId: string };

const SimilarProperties: React.FC<Props> = ({ propertyId }) => {
  const locale = useLocale();
  const [items, setItems] = useState<SimplifiedProperty[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    // Commented out API call - using static data instead
    // fetchProperties(1, 50) // Fetch more properties to ensure we have enough after filtering
    //   .then((result) => {
    //     if (!mounted) return;
    //     // Filter out the current property and limit to 12 items
    //     const filteredProperties = result.items
    //       .filter((property) => property.id !== propertyId)
    //       .slice(0, 12);
    //     setItems(filteredProperties);
    //   })
    //   .catch((e) => setError(e?.message || "Failed to load properties"))
    //   .finally(() => setLoading(false));
    
    // Set empty array to hide similar properties section
    setItems([]);
    setLoading(false);
    
    return () => {
      mounted = false;
    };
  }, [propertyId]);

  if (loading) {
    return (
      <section className="mt-16">
        <div className="container mx-auto max-w-8xl px-5 2xl:px-0">
          <h3 className="text-2xl font-semibold text-dark dark:text-white mb-6">
            {locale === "fr" ? "Propriétés similaires" : "Similar Properties"}
          </h3>
          <div className="h-40 bg-black/5 dark:bg-white/5 rounded-2xl animate-pulse" />
        </div>
      </section>
    );
  }

  if (error) {
    return null;
  }

  if (!items || items.length === 0) return null;
  return (
    <section className="mt-16 py-8 my-8">
      <div className="container mx-auto max-w-8xl px-5 2xl:px-0">
        <div className="mb-6 flex justify-center">
          <h3 className="text-2xl font-semibold text-dark dark:text-white text-center">
            {locale === "fr" ? "Vous aimerez aussi" : "You May Also Like"}
          </h3>
        </div>
        <div className="flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            {items.map((item) => (
              <DynamicPropertyCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SimilarProperties;
