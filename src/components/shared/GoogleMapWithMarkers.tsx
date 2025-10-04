"use client";

import React, { JSX } from "react";
import { GoogleMap, Marker } from "@react-google-maps/api";
import { useGoogleMaps } from "./GoogleMapsProvider";

export type LatLng = { lat: number; lng: number; title?: string };

export type GoogleMapWithMarkersProps = {
  markers: LatLng[];
  center?: LatLng;
  zoom?: number;
  className?: string;
  style?: React.CSSProperties;
};

const containerStyle: React.CSSProperties = { width: "100%", height: "100%" };

export default function GoogleMapWithMarkers(
  props: GoogleMapWithMarkersProps
): JSX.Element {
  const { markers, center, zoom = 11, className, style } = props;

  const defaultCenter = React.useMemo<LatLng>(() => {
    if (center) return center;
    const first = markers?.find(
      (m) => Number.isFinite(m.lat) && Number.isFinite(m.lng)
    );
    return first ?? { lat: 17.9, lng: -62.8 };
  }, [center, markers]);

  const { isLoaded } = useGoogleMaps();

  const mapRef = React.useRef<google.maps.Map | null>(null);

  const fitToMarkers = React.useCallback(() => {
    const map = mapRef.current;
    if (!map) return;
    const valid =
      markers?.filter(
        (m) => Number.isFinite(m.lat) && Number.isFinite(m.lng)
      ) || [];
    if (markers && markers.length > 0 && valid.length === 0) {
      console.warn(
        "[Map] All markers filtered out due to invalid coords.",
        markers
      );
    }
    if (valid.length === 0) {
      map.setCenter(defaultCenter);
      map.setZoom(zoom);
      return;
    }
    const bounds = new google.maps.LatLngBounds();
    valid.forEach((m) => bounds.extend({ lat: m.lat, lng: m.lng }));
    map.fitBounds(bounds, 60);
  }, [markers, defaultCenter, zoom]);

  React.useEffect(() => {
    fitToMarkers();
  }, [fitToMarkers]);

  return (
    <div className={className} style={{ ...containerStyle, ...style }}>
      {!isLoaded ? (
        <div className="w-full h-full flex items-center justify-center">
          <div
            className="h-10 w-10 rounded-full border-4 border-primary border-t-transparent animate-spin"
            aria-label="Loading map"
          />
        </div>
      ) : (
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={defaultCenter}
          zoom={zoom}
          onLoad={(m) => {
            mapRef.current = m;
            fitToMarkers();
          }}
          onUnmount={() => {
            mapRef.current = null;
          }}
          options={{
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: false,
          }}
        >
          {markers
            ?.filter((m) => Number.isFinite(m.lat) && Number.isFinite(m.lng))
            .map((m, idx) => (
              <Marker
                key={`${m.lat}-${m.lng}-${idx}`}
                position={{ lat: m.lat, lng: m.lng }}
                title={m.title}
              />
            ))}
        </GoogleMap>
      )}
    </div>
  );
}
