"use client";

import React from "react";
import GoogleMapWithMarkers from "@/components/shared/GoogleMapWithMarkers";
import { useTranslations } from "next-intl";

const LocationMap: React.FC = () => {
  const t = useTranslations("ContactUS");

  // Coordinates for 51 Route de Vitet, 97133 Grand Cul-de-Sac, Saint-Barthélemy
  const locationMarker = {
    lat: 17.903093,
    lng: -62.8005668,
    title: "Le Bungalow - 51 Route de Vitet, Grand Cul-de-Sac",
  };

  return (
    <div className="w-full">
      <div className="mb-6">
        <h3 className="text-5xl font-semibold text-gray-900 dark:text-white mb-2 text-center">
          {t("ourLocation")}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 text-center">
          {t("locationDescription")}
        </p>
      </div>

      <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
        <GoogleMapWithMarkers
          markers={[locationMarker]}
          center={locationMarker}
          zoom={16}
          className="w-full h-full"
        />
      </div>

      <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">
            <svg
              className="w-6 h-6 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 dark:text-white mb-1">
              {t("exactAddress")}
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              51 Route de Vitet, 97133 Grand Cul-de-Sac, Saint-Barthélemy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationMap;
