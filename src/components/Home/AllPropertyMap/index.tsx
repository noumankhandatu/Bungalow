/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { GoogleMap } from "@react-google-maps/api";
import { useGoogleMaps } from "../../shared/GoogleMapsProvider";
import { useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";
import "./PropertyMap.css";
import { snazzyMapStyle } from "../../../../utils/raw";
import PropertyMapMarker from "./PropertyMapMarker";
import PropertyMapLoading from "./PropertyMapLoading";
import PropertyMapError from "./PropertyMapError";
import PropertyMapEmpty from "./PropertyMapEmpty";
import { usePropertyData } from "./usePropertyData";

type Location = {
  country: string;
  city: string;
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
  // Map the API response to our expected structure
  image: string;
  location: Location;
  isForSale?: boolean;
  isForRent?: boolean;
};

type PropertyMapProps = {
  type: "sale" | "rent";
};

export default function PropertyMap({ type }: PropertyMapProps) {
  const navigate = useRouter();
  const [selectedProperty, setSelectedProperty] = useState<
    string | number | null
  >(null);

  const { isLoaded } = useGoogleMaps();
  const { properties, loading, error } = usePropertyData();

  const center = useMemo(() => {
    if (!properties || properties.length === 0)
      return { lat: 18.0525, lng: -63.1119 }; // fallback

    const validLocations = properties.filter((p) => {
      const latitude = p.location?.latitude || (p as any).latitude;
      const longitude = p.location?.longitude || (p as any).longitude;
      return latitude != null && longitude != null;
    });

    if (validLocations.length === 0) return { lat: 18.0525, lng: -63.1119 };

    const latSum = validLocations.reduce((sum, p) => {
      const latitude = p.location?.latitude || (p as any).latitude;
      return sum + latitude;
    }, 0);
    const lngSum = validLocations.reduce((sum, p) => {
      const longitude = p.location?.longitude || (p as any).longitude;
      return sum + longitude;
    }, 0);

    return {
      lat: latSum / validLocations.length,
      lng: lngSum / validLocations.length,
    };
  }, [properties]);

  const handleMarkerClick = (property: Property) => {
    setSelectedProperty((prev) => (prev === property.id ? null : property.id));
  };

  const handleCardClick = (slug: string, isSale: boolean) => {
    const route = isSale ? "property-details-sale" : "property-details-rent";
    navigate.push(`/${route}/${slug}`);
  };

  const isSale = type === "sale";

  // Show loading state
  if (loading) {
    return <PropertyMapLoading message="Loading properties..." />;
  }

  // Show error state
  if (error) {
    return <PropertyMapError error={error} />;
  }

  return (
    <>
      {!isLoaded ? (
        <PropertyMapLoading message="Loading map..." />
      ) : (
        <GoogleMap
          mapContainerStyle={{ width: "100%", height: "100%" }}
          center={center}
          zoom={
            typeof window !== "undefined" && window.innerWidth < 768 ? 12 : 14
          }
          options={{
            zoomControl: false,
            disableDefaultUI: true,
            scrollwheel: false,
            draggable: true,
            keyboardShortcuts: true,
            disableDoubleClickZoom: true,
            styles: snazzyMapStyle, // <-- use the imported theme here
          }}
          onClick={() => setSelectedProperty(null)}
        >
          {properties?.length === 0 && <PropertyMapEmpty />}

          {properties?.map((property) => (
            <PropertyMapMarker
              key={property.id.toString()}
              property={property}
              isSelected={selectedProperty === property.id}
              onMarkerClick={handleMarkerClick}
              onCardClick={handleCardClick}
              isSale={isSale}
            />
          ))}
        </GoogleMap>
      )}
    </>
  );
}
