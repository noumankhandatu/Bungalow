"use client";
import React from "react";

type Props = {
  lat?: number;
  lng?: number;
  height?: number;
  zoom?: number;
  fallbackUrl?: string;
};

const GoogleMapLink: React.FC<Props> = ({ lat, lng, height = 420, zoom = 14, fallbackUrl }) => {
  const hasCoords = typeof lat === "number" && typeof lng === "number";
  if (!hasCoords && !fallbackUrl) return null;
  const src = hasCoords
    ? `https://maps.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed`
    : undefined;
  return (
    <div className='mt-6'>
      {hasCoords ? (
        <div className='w-full rounded-2xl overflow-hidden border border-dark/10 dark:border-white/15'>
          <iframe
            title="Location map"
            src={src}
            width="100%"
            height={height}
            loading="lazy"
            style={{ border: 0 }}
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      ) : (
        <a href={fallbackUrl} target="_blank" rel="noreferrer" className='text-primary underline'>
          View on Google Maps
        </a>
      )}
    </div>
  );
};

export default GoogleMapLink;


