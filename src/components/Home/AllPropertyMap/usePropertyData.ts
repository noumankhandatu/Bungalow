import { useState, useEffect } from "react";
// import { fetchProperties } from "../../../../utils/apis/properties";

type Location = {
  country: string;
  city: string;
  address?: string;
  latitude: number;
  longitude: number;
};

type Property = {
  id: string | number;
  slug: string;
  title: string;
  imageUrl: string;
  city?: string;
  areaName?: string;
  image: string;
  location: Location;
  isForSale?: boolean;
  isForRent?: boolean;
};

export function usePropertyData() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Set static data immediately - no API calls
    setProperties([]);
    setLoading(false);
    setError(null);
  }, []);

  return { properties, loading, error };
}
