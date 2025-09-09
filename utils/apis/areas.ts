import { instance } from "../api";

export interface AreaApiItem {
  id: string;
  name: string;
  slug: string;
  description?: string;
  description_fr?: string;
  metaTitle?: string;
  metaDescription?: string;
  featuredImage?: { url?: string; width?: number; height?: number };
  propertyCount?: number;
  latitude?: string | number;
  longitude?: string | number;
}

export interface AreasResponse {
  success: boolean;
  message: string;
  responseObject: AreaApiItem[];
  statusCode: number;
  pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

export type SimplifiedArea = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  propertyCount?: number;
  lat?: number;
  lng?: number;
};

export async function fetchAreas(params?: {
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  limit?: number;
  hasParent?: boolean;
  page?: number;
}): Promise<{ items: SimplifiedArea[]; pagination?: AreasResponse["pagination"] }> {
  const url = "https://api.madamerealty.com/areas"; // External endpoint bypasses baseURL
  const response = await instance.get<AreasResponse>(url, {
    params: {
      sortBy: params?.sortBy ?? "order",
      sortOrder: params?.sortOrder ?? "desc",
      limit: params?.limit ?? 12,
      hasParent: params?.hasParent ?? true,
      page: params?.page ?? 1,
    },
  });
  const payload = response.data;
  const list = payload?.responseObject || [];
  const items: SimplifiedArea[] = list.map((a) => ({
    id: a.id,
    name: a.name,
    slug: a.slug,
    description: a.description,
    imageUrl: a.featuredImage?.url,
    propertyCount: a.propertyCount,
    lat: a.latitude !== undefined ? Number(a.latitude) : undefined,
    lng: a.longitude !== undefined ? Number(a.longitude) : undefined,
  }));
  return { items, pagination: payload.pagination };
}


