/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";

import {
  GoogleMap,
  useLoadScript,
  Marker,
  OverlayView,
} from "@react-google-maps/api";
import { useRouter } from "next/navigation";
import React, { useMemo, useState, useEffect } from "react";
import { fetchProperties } from "../../../../utils/apis/properties";
import "./PropertyMap.css";
import { snazzyMapStyle } from "../../../../utils/raw";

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
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAP_KEY as string,
  });

  useEffect(() => {
    const loadProperties = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch all properties without type filtering
        const fetchedData = await fetchProperties(1, 100); // Get more properties for the map
        const fetchedProperties = fetchedData.items;
        console.log(fetchedProperties, "fetchedProperties");

        // Transform SimplifiedProperty to Property format
        // Note: Since SimplifiedProperty doesn't include coordinates, we'll use default locations
        // In a real implementation, you might want to fetch property details for coordinates
        const transformedProperties: Property[] = [];

        for (const property of fetchedProperties) {
          // For now, assign default coordinates based on city or use fallback
          // You can enhance this by fetching property details for actual coordinates
          let latitude = 18.0525; // Default St. Maarten coordinates
          let longitude = -63.1119;

          // You could add city-based coordinate mapping here if needed
          if (property.city) {
            // Example: Map specific cities to coordinates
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

          transformedProperties.push({
            id: property.id,
            slug: property.slug,
            title: property.title,
            imageUrl: property.imageUrl || "",
            city: property.city,
            areaName: property.areaName,
            // Map to expected structure
            image: property.imageUrl || "",
            location: {
              country: "Sint Maarten", // Default country
              city: property.city || "Unknown",
              latitude,
              longitude,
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
  }, []); // Remove type dependency since we're not filtering by type anymore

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

  const isSale =
    type === "sale" ? "property-details-sale" : "property-details-rent";

  const renderCard = (
    property: Property,
    coords: { lat: number; lng: number }
  ) => (
    <OverlayView
      key={`overlay-${property.id}`}
      position={coords}
      mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
      getPixelPositionOffset={(width, height) => {
        const isMobile =
          typeof window !== "undefined" && window.innerWidth < 768;
        const extra = isMobile ? 36 : 18; // lift higher on mobile to clear Google UI
        return { x: -(width / 2), y: -(height + extra) };
      }}
    >
      <div
        className="map-popup-card"
        onClick={() => navigate.push(`/${isSale}/${property.slug}`)}
      >
        <div className="map-popup-image-wrap">
          <img
            src={property.image}
            alt={property.title}
            className="map-popup-image"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="map-popup-content">
          <h4 className="map-popup-title">{property.title}</h4>
          <p className="map-popup-location">
            <span className="map-popup-location-dot" />
            <span className="map-popup-location-text">
              {property.location?.city || "Location"}
              {property.location?.country
                ? `, ${property.location.country}`
                : ""}
            </span>
          </p>
        </div>
      </div>
    </OverlayView>
  );

  // Show loading state
  if (loading) {
    return (
      <div className="map-loading">
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              width: "20px",
              height: "20px",
              border: "2px solid #e5e7eb",
              borderTop: "2px solid #3b82f6",
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
            }}
          />
          Loading properties...
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="map-error">
        <div className="map-error-icon">⚠️</div>
        <div>{error}</div>
        <button
          onClick={() => window.location.reload()}
          style={{
            marginTop: "8px",
            padding: "8px 16px",
            backgroundColor: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <>
      {!isLoaded ? (
        <div className="map-loading">
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div
              style={{
                width: "20px",
                height: "20px",
                border: "2px solid #e5e7eb",
                borderTop: "2px solid #3b82f6",
                borderRadius: "50%",
                animation: "spin 1s linear infinite",
              }}
            />
            Loading map...
          </div>
        </div>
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
          {properties?.length === 0 && (
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                background: "rgba(255, 255, 255, 0.9)",
                padding: "16px 24px",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                fontSize: "14px",
                color: "#6b7280",
                textAlign: "center",
              }}
            >
              📍 No properties available on the map
            </div>
          )}

          {properties?.map((property) => {
            // Check for coordinates in different possible locations
            const latitude =
              property.location?.latitude || (property as any).latitude;
            const longitude =
              property.location?.longitude || (property as any).longitude;

            if (latitude == null || longitude == null) {
              return null;
            }

            const coords = { lat: latitude, lng: longitude };

            // Smaller marker icon on mobile
            const isMobile =
              typeof window !== "undefined" && window.innerWidth < 768;
            const mobileIcon =
              isMobile && (window as any).google
                ? {
                    url: "http://maps.google.com/mapfiles/ms/icons/red-dot.png",
                    scaledSize: new (window as any).google.maps.Size(24, 24),
                  }
                : undefined;

            return (
              <React.Fragment key={property.id.toString()}>
                <Marker
                  position={coords}
                  onClick={() => handleMarkerClick(property)}
                  icon={mobileIcon}
                />
                {selectedProperty === property.id &&
                  renderCard(property, coords)}
              </React.Fragment>
            );
          })}
        </GoogleMap>
      )}
    </>
  );
}
