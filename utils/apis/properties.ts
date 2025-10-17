import { instance } from "../api";

export interface PropertyApiItem {
  id: string;
  title?: string;
  title_fr?: string;
  description?: string;
  description_fr?: string;
  slug: string;
  price?: string | number;
  bedrooms?: number;
  bathrooms?: number | string;
  totalRooms?: number;
  garages?: number;
  maxGuests?: number;
  imageFeatured?: string;
  imageUrls?: string[];
  minNights?: number;
  minRooms?: number;
  propertyStatus?: string;
  status?: string;
  location?: {
    address?: string;
    state?: string;
    country?: string;
    city?: string;
    lat?: number;
    lng?: number;
    mapUrl?: string;
  };
  area?: {
    name?: string;
    slug?: string;
    parentArea?: { name?: string; slug?: string };
  };
  propertyType?: { name?: string; description?: string };
  amenities?: { name?: string; icon?: string }[];
}

export interface PropertiesResponse {
  success: boolean;
  message: string;
  responseObject: PropertyApiItem[];
  pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

export type SimplifiedProperty = {
  id: string;
  title: string;
  slug: string;
  imageUrl?: string;
  imageUrls?: string[];
  price?: string;
  bedrooms?: number;
  bathrooms?: number | string;
  maxGuests?: number;
  city?: string;
  areaName?: string;
  description?: string;
  description_fr?: string;
  amenities?: { name?: string; icon?: string }[];
  location?: {
    address?: string;
    state?: string;
    country?: string;
    city?: string;
    lat?: number;
    lng?: number;
    mapUrl?: string;
  };
};

export type PropertiesResult = {
  items: SimplifiedProperty[];
  pagination?: PropertiesResponse["pagination"];
};

export type PropertiesSearchParams = {
  checkInDate?: string; // yyyy-MM-dd
  checkOutDate?: string; // yyyy-MM-dd
  maxGuests?: number;
};

export async function fetchProperties(
  page = 1,
  limit = 6,
  searchParams?: PropertiesSearchParams
): Promise<PropertiesResult> {
  const url = "/properties/search";
  const response = await instance.get<PropertiesResponse>(url, {
    params: {
      page,
      limit,
      ...(searchParams?.checkInDate
        ? { checkInDate: searchParams.checkInDate }
        : {}),
      ...(searchParams?.checkOutDate
        ? { checkOutDate: searchParams.checkOutDate }
        : {}),
      ...(typeof searchParams?.maxGuests === "number"
        ? { maxGuests: searchParams.maxGuests }
        : {}),
    },
  });

  const payload = response.data;
  const list = payload?.responseObject || [];
  const items = list.map((p) => {
    const title = p.title || (p as any).title_fr || "Untitled";
    const imageUrl =
      p.imageFeatured ||
      (p.imageUrls && p.imageUrls.length > 0 ? p.imageUrls[0] : undefined);

    // Compose the location object if available (lat/lng from either lat/lng or latitude/longitude field)
    let location:
      | {
          address?: string;
          state?: string;
          country?: string;
          city?: string;
          lat?: number;
          lng?: number;
          mapUrl?: string;
        }
      | undefined = undefined;

    if (p.location) {
      const loc: any = p.location;
      location = {
        address: loc.address,
        state: loc.state,
        country: loc.country,
        city: loc.city,
        // support for possible latitude/longitude or lat/lng fields
        lat:
          typeof loc.lat === "number"
            ? loc.lat
            : typeof loc.latitude === "number"
            ? loc.latitude
            : undefined,
        lng:
          typeof loc.lng === "number"
            ? loc.lng
            : typeof loc.longitude === "number"
            ? loc.longitude
            : undefined,
        mapUrl: loc.mapUrl,
      };
    }

    return {
      id: p.id,
      title,
      slug: p.slug,
      imageUrl,
      imageUrls: p.imageUrls,
      price: typeof p.price === "number" ? String(p.price) : p.price,
      bedrooms: p.bedrooms,
      bathrooms: p.bathrooms,
      maxGuests: p.maxGuests,
      city: p.location?.city,
      areaName: p.area?.name,
      description: p.description || (p as any).description_fr,
      description_fr: (p as any).description_fr,
      amenities: p.amenities,
      location,
    } as SimplifiedProperty & { location?: typeof location };
  });
  return { items, pagination: payload.pagination };
}

// ---- Property details by slug ----
export interface PropertyDetailsResponse {
  success: boolean;
  message: string;
  responseObject: {
    villa: {
      id: string;
      title?: string;
      description?: string;
      bedrooms?: number;
      bathrooms?: number | string;
      startingPrice?: string | number;
      maxGuests?: number;
      imageUrls?: string[];
      categories?: string;
      propertyType?: string;
      featuresAmenities?: string[] | string;
      location?: {
        address?: string;
        state?: string;
        country?: string;
        city?: string;
        mapUrl?: string;
      };
    };
    amenities?: { id: string; name?: string; icon?: string }[];
  };
}

export type SimplifiedPropertyDetails = {
  id: string;
  title: string;
  description?: string;
  bedrooms?: number;
  bathrooms?: number | string;
  startingPrice?: string;
  maxGuests?: number;
  imageUrls: string[];
  categories?: string;
  propertyType?: string;
  amenities: { id: string; name?: string; icon?: string }[];
  location?: {
    address?: string;
    state?: string;
    country?: string;
    city?: string;
    lat?: number;
    lng?: number;
    mapUrl?: string;
  };
};

export async function fetchPropertyDetailsBySlug(
  slug: string
): Promise<SimplifiedPropertyDetails & { description_fr?: string }> {
  const url = `/properties/villa/${slug}`;
  const response = await instance.get<PropertyDetailsResponse>(url);
  const payload = response.data;
  const v = payload.responseObject
    ?.villa as PropertyDetailsResponse["responseObject"]["villa"] & {
    description_fr?: string;
  };
  const outer = payload.responseObject as {
    amenities?: { id: string; name?: string; icon?: string }[];
    categories?: { id: string; name?: string }[];
    propertyType?: { id: string; name?: string };
    location?: {
      address?: string;
      state?: string;
      country?: string;
      city?: string;
      mapUrl?: string;
    };
  };

  // Cast v to possibly have description_fr, fallback to undefined if not present
  const description_fr = (v as any).description_fr;

  const details: SimplifiedPropertyDetails & { description_fr?: string } = {
    id: v.id,
    title:
      v.title || (v as unknown as { title_fr?: string }).title_fr || "Untitled",
    description: v.description,
    description_fr: description_fr,
    bedrooms: v.bedrooms,
    bathrooms: v.bathrooms,
    startingPrice:
      typeof v.startingPrice === "number"
        ? String(v.startingPrice)
        : v.startingPrice,
    maxGuests: v.maxGuests,
    imageUrls: v.imageUrls || [],
    categories: v.categories || outer?.categories?.[0]?.name,
    propertyType: v.propertyType || outer?.propertyType?.name,
    amenities: outer?.amenities || [],
    location: {
      address: outer?.location?.address || v.location?.address,
      state: outer?.location?.state || v.location?.state,
      country: outer?.location?.country || v.location?.country,
      city: outer?.location?.city || v.location?.city,
      lat:
        (outer?.location as any)?.lat ??
        (v.location as any)?.lat ??
        (outer?.location as any)?.latitude ??
        (v.location as any)?.latitude,
      lng:
        (outer?.location as any)?.lng ??
        (v.location as any)?.lng ??
        (outer?.location as any)?.longitude ??
        (v.location as any)?.longitude,
      mapUrl: outer?.location?.mapUrl || v.location?.mapUrl,
    },
  };
  return details;
}

// ---- Similar properties by propertyId ----
export async function fetchSimilarProperties(
  propertyId: string,
  limit = 12
): Promise<SimplifiedProperty[]> {
  const url = `/properties/${propertyId}/similar`;
  const response = await instance.get<PropertiesResponse>(url, {
    params: { limit },
  });
  const payload = response.data;
  const list = payload?.responseObject || [];
  const items = list.map((p) => {
    const title = p.title || (p as any).title_fr || "Untitled";
    const imageUrl =
      p.imageFeatured ||
      (p.imageUrls && p.imageUrls.length > 0 ? p.imageUrls[0] : undefined);
    return {
      id: p.id,
      title,
      slug: p.slug,
      imageUrl,
      price: typeof p.price === "number" ? String(p.price) : p.price,
      bedrooms: p.bedrooms,
      bathrooms: p.bathrooms,
      maxGuests: p.maxGuests,
      city: p.location?.city,
      areaName: p.area?.name,
      amenities: p.amenities,
    } as SimplifiedProperty;
  });
  return items;
}

// ---- Fetch a single featured property ----
export async function fetchFeaturedProperty(): Promise<SimplifiedProperty | null> {
  try {
    const url = "/properties/search";
    const response = await instance.get<PropertiesResponse>(url, {
      params: { page: 1, limit: 1 },
    });
    const payload = response.data;
    const list = payload?.responseObject || [];

    if (list.length === 0) {
      return null;
    }

    const p = list[0];
    const title = p.title || p.title_fr || "Untitled";
    const imageUrl =
      p.imageFeatured ||
      (p.imageUrls && p.imageUrls.length > 0 ? p.imageUrls[0] : undefined);

    return {
      id: p.id,
      title,
      slug: p.slug,
      imageUrl,
      imageUrls: p.imageUrls,
      price: typeof p.price === "number" ? String(p.price) : p.price,
      bedrooms: p.bedrooms,
      bathrooms: p.bathrooms,
      maxGuests: p.maxGuests,
      city: p.location?.city,
      areaName: p.area?.name,
      description: p.description || (p as any).description_fr,
      description_fr: (p as any).description_fr,
      amenities: p.amenities,
    } as SimplifiedProperty;
  } catch (error) {
    console.error("Error fetching featured property:", error);
    return null;
  }
}
