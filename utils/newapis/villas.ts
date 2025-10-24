import axios from "axios";

/**
 * Villas API Integration
 *
 * This module provides functions to interact with the St. Barts Management villas API.
 * API Endpoint: https://api.stbartsmanagement.com/v1/villas
 */

// Types based on the API response structure
export interface VillaTranslation {
  translation_id: string;
  language_code: string;
  villa_name: string;
  description: string;
  short_description?: string;
  amenities_text?: string;
  location_description?: string;
  house_rules?: string;
  cancellation_policy?: string;
  additional_info?: string;
  created_at: string;
  updated_at: string;
}

export interface ExternalCalendar {
  is_active: boolean;
  calendar_url: string;
  calendar_name: string;
  calendar_type: string;
}

export interface VillaApiItem {
  villa_id: string;
  villa_name: string;
  villa_code: string;
  description: string;
  address?: string;
  bedrooms: number;
  bathrooms: number;
  max_capacity: number;
  base_price_per_night: string;
  base_price_per_week: string;
  villa_status: string;
  amenities: unknown[];
  villa_images: unknown[];
  featured_image: string;
  images: string[];
  display_order: number;
  has_promotion: boolean;
  promotion_text: string;
  show_banner: boolean;
  banner_content?: string;
  property_size_sqm?: number;
  lot_size_sqm?: number;
  year_built: number;
  last_renovated?: string;
  is_external: boolean;
  external_id?: string;
  external_source?: string;
  external_url?: string;
  external_calendars: ExternalCalendar[];
  last_synced_at?: string;
  sync_status: string;
  translations: VillaTranslation[];
  created_by: string;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
  is_deleted: boolean;
}

export interface VillasApiResponse {
  success: boolean;
  statusCode: number;
  message: string;
  responseObject: VillaApiItem[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

export interface VillaApiResponse {
  success: boolean;
  statusCode: number;
  message: string;
  responseObject: VillaApiItem;
}

// API configuration
const VILLAS_API_BASE_URL = "https://api.stbartsmanagement.com/v1";
const VILLAS_API_TOKEN =
  "sbcrm_c1d6e18ebf7321cb702689abd33a4ea8fbdcd7129944c61c6bc5f6007b513ca0";

// Create axios instance for villas API
const villasApiInstance = axios.create({
  baseURL: VILLAS_API_BASE_URL,
  timeout: 30000,
  headers: {
    Authorization: `Bearer ${VILLAS_API_TOKEN}`,
    "Content-Type": "application/json",
  },
});

// Fetch villas from the API
export async function fetchVillas(): Promise<VillasApiResponse> {
  try {
    const response = await villasApiInstance.get<VillasApiResponse>("/villas");
    return response.data;
  } catch (error) {
    console.error("Error fetching villas:", error);
    throw new Error("Failed to fetch villas");
  }
}

// Fetch a specific villa by ID from the API
export async function fetchVillaById(
  villaId: string
): Promise<VillaApiResponse> {
  try {
    const response = await villasApiInstance.get<VillaApiResponse>(
      `/villas/${villaId}`
    );
    return response.data;
  } catch (error) {
    console.error(`Error fetching villa with ID ${villaId}:`, error);
    throw new Error(`Failed to fetch villa with ID ${villaId}`);
  }
}

// Mapper function to convert VillaApiItem to SimplifiedPropertyDetails format
export function mapVillaToPropertyDetails(villa: VillaApiItem): {
  id: string;
  title: string;
  description?: string;
  description_fr?: string;
  bedrooms?: number;
  bathrooms?: number | string;
  startingPrice?: string;
  maxGuests?: number;
  imageUrls: string[];
  categories?: string;
  propertyType?: string;
  featuresAmenities?: string[];
  location?: {
    address?: string;
    state?: string;
    country?: string;
    city?: string;
    lat?: number;
    lng?: number;
    mapUrl?: string;
  };
  amenities?: { id: string; name?: string; icon?: string }[];
} {
  // Get the English translation (fallback to first available)
  const englishTranslation =
    villa.translations.find((t) => t.language_code === "en") ||
    villa.translations[0];

  return {
    id: villa.villa_id,
    title: englishTranslation?.villa_name || villa.villa_name,
    description: englishTranslation?.description || villa.description,
    description_fr: villa.translations.find((t) => t.language_code === "fr")
      ?.description,
    bedrooms: villa.bedrooms,
    bathrooms: villa.bathrooms,
    startingPrice: villa.base_price_per_night,
    maxGuests: villa.max_capacity,
    imageUrls: villa.images || [villa.featured_image].filter(Boolean),
    categories: "Luxury Villa",
    propertyType: "Villa",
    featuresAmenities:
      villa.amenities?.map((amenity: unknown) =>
        typeof amenity === "object" && amenity !== null && "name" in amenity
          ? (amenity as { name: string }).name
          : String(amenity)
      ) || [],
    location: {
      address: villa.address || "Saint Barthélemy",
      state: "Saint-Barthélemy",
      country: "France",
      city: "Saint Barthélemy",
      lat: 17.8969, // Default St. Barth coordinates
      lng: -62.8497,
      mapUrl: villa.address
        ? `https://maps.google.com/?q=${encodeURIComponent(villa.address)}`
        : "https://maps.google.com/?q=Saint+Barthélemy",
    },
    amenities:
      villa.amenities?.map((amenity: unknown, index: number) => {
        if (
          typeof amenity === "object" &&
          amenity !== null &&
          "name" in amenity
        ) {
          const amenityObj = amenity as { name: string; icon?: string };
          return {
            id: `amenity-${index}`,
            name: amenityObj.name,
            icon: amenityObj.icon || "🏠",
          };
        }
        return {
          id: `amenity-${index}`,
          name: String(amenity),
          icon: "🏠",
        };
      }) || [],
  };
}
