import { useState, useEffect } from "react";
import { fetchProperties } from "../../../../utils/apis/properties";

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
    const loadProperties = async () => {
      try {
        setLoading(true);
        setError(null);

        const fetchedData = await fetchProperties(1, 100);
        const fetchedProperties = fetchedData.items;

        const transformedProperties: Property[] = [];

        for (const property of fetchedProperties) {
          let latitude = 18.0525; // Default St. Maarten coordinates
          let longitude = -63.1119;

          // First, try to get coordinates from the location object
          if (
            property.location &&
            typeof property.location === "object" &&
            "lat" in property.location &&
            "lng" in property.location
          ) {
            const location = property.location;
            if (
              typeof location.lat === "number" &&
              typeof location.lng === "number"
            ) {
              latitude = location.lat;
              longitude = location.lng;
            }
          }

          // Fallback to city-based coordinates if API coordinates are not available
          if (latitude === 18.0525 && longitude === -63.1119 && property.city) {
            const cityCoordinates: {
              [key: string]: { lat: number; lng: number };
            } = {
              Philipsburg: { lat: 18.0256, lng: -63.0492 },
              "Simpson Bay": { lat: 18.0264, lng: -63.1114 },
              Marigot: { lat: 18.0708, lng: -63.0851 },
              "Grand Case": { lat: 18.1081, lng: -63.0489 },
            };

            const coords = cityCoordinates[property.city];
            if (coords) {
              latitude = coords.lat;
              longitude = coords.lng;
            }
          }
          console.log(property.location?.country, "property");
          transformedProperties.push({
            id: property.id,
            slug: property.slug,
            title: property.title,
            imageUrl: property.imageUrl || "",
            city: property.city,
            areaName: property.areaName,
            image: property.imageUrl || "",
            location: {
              country: property.location?.country || "Unknown",
              city: property.city || "Unknown",
              latitude,
              longitude,
              address: property.location?.address || "Unknown",
            },
          });
        }

        const filteredProperties = transformedProperties.filter(
          (property: Property) => {
            return (
              property.title &&
              property.slug &&
              property.location.latitude &&
              property.location.longitude
            );
          }
        );

        setProperties(filteredProperties);
      } catch (err) {
        console.error("Error loading properties:", err);
        setError("Failed to load properties");
      } finally {
        setLoading(false);
      }
    };

    loadProperties();
  }, []);

  return { properties, loading, error };
}
