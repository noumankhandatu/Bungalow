/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";

import { Marker, OverlayView } from "@react-google-maps/api";
import React from "react";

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

type PropertyMapMarkerProps = {
  property: Property;
  isSelected: boolean;
  onMarkerClick: (property: Property) => void;
  onCardClick: (slug: string, isSale: boolean) => void;
  isSale: boolean;
};

const renderCard = (
  property: Property,
  coords: { lat: number; lng: number },
  onCardClick: (slug: string, isSale: boolean) => void,
  isSale: boolean
) => (
  <OverlayView
    key={`overlay-${property.id}`}
    position={coords}
    mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
    getPixelPositionOffset={(width, height) => {
      const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
      const extra = isMobile ? 36 : 18; // lift higher on mobile to clear Google UI
      return { x: -(width / 2), y: -(height + extra) };
    }}
  >
    <div
      className="map-popup-card"
      onClick={(e) => {
        e.stopPropagation();
        onCardClick(property.slug, isSale);
      }}
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchEnd={(e) => {
        e.stopPropagation();
        onCardClick(property.slug, isSale);
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onCardClick(property.slug, isSale);
        }
      }}
      style={{ pointerEvents: "auto" }}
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
            {property.location?.address} , {property.location?.country}
          </span>
        </p>
      </div>
    </div>
  </OverlayView>
);

export default function PropertyMapMarker({
  property,
  isSelected,
  onMarkerClick,
  onCardClick,
  isSale,
}: PropertyMapMarkerProps) {
  const latitude = property.location?.latitude || (property as any).latitude;
  const longitude = property.location?.longitude || (property as any).longitude;

  if (latitude == null || longitude == null) {
    return null;
  }

  const coords = { lat: latitude, lng: longitude };

  return (
    <React.Fragment key={property.id.toString()}>
      <Marker position={coords} onClick={() => onMarkerClick(property)} />
      {isSelected && renderCard(property, coords, onCardClick, isSale)}
    </React.Fragment>
  );
}
