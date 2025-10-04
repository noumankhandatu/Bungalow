"use client";
import React from "react";
import { GoogleMap, Marker } from "@react-google-maps/api";
import { useGoogleMaps } from "../shared/GoogleMapsProvider";
import { snazzyMapStyle } from "../../../utils/raw";

type Props = {
  lat?: number;
  lng?: number;
  height?: number;
  zoom?: number;
  fallbackUrl?: string;
};

const GoogleMapLink: React.FC<Props> = ({
  lat,
  lng,
  height = 520,
  zoom = 14,
  fallbackUrl,
}) => {
  const hasCoords = typeof lat === "number" && typeof lng === "number";
  if (!hasCoords && !fallbackUrl) return null;

  if (!hasCoords) {
    return (
      <div className="">
        <a
          href={fallbackUrl}
          target="_blank"
          rel="noreferrer"
          className="text-primary underline"
        >
          View on Google Maps
        </a>
      </div>
    );
  }

  return (
    <InlineGoogleMap
      lat={lat as number}
      lng={lng as number}
      height={height}
      zoom={zoom}
    />
  );
};

type InlineMapProps = {
  lat: number;
  lng: number;
  height: number;
  zoom: number;
};

const InlineGoogleMap: React.FC<InlineMapProps> = ({
  lat,
  lng,
  height,
  zoom,
}) => {
  const { isLoaded } = useGoogleMaps();

  const center = React.useMemo(() => ({ lat, lng }), [lat, lng]);

  return (
    <div className="w-full rounded-2xl overflow-hidden border border-dark/10 dark:border-white/15">
      {!isLoaded ? (
        <div
          style={{ height }}
          className="w-full flex items-center justify-center"
        >
          <div
            className="h-10 w-10 rounded-full border-4 border-primary border-t-transparent animate-spin"
            aria-label="Loading map"
          />
        </div>
      ) : (
        <GoogleMap
          mapContainerStyle={{ width: "100%", height }}
          center={center}
          zoom={zoom}
          options={{
            zoomControl: false,
            disableDefaultUI: true,
            scrollwheel: false,
            draggable: true,
            keyboardShortcuts: true,
            disableDoubleClickZoom: true,
            styles: snazzyMapStyle, // <-- use the imported theme here
          }}
        >
          <Marker position={center} />
        </GoogleMap>
      )}
    </div>
  );
};

export default GoogleMapLink;
