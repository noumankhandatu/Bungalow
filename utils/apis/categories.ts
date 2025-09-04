import { instance } from "../api";

export interface CategoryMedia {
  id?: string;
  url?: string;
  type?: string;
  width?: number;
  height?: number;
}

export interface CategoryApiItem {
  id: string | number;
  name?: string;
  slug?: string;
  title?: string;
  title_fr?: string;
  description?: string;
  description_fr?: string;
  featuredImage?: CategoryMedia;
  media?: CategoryMedia[];
}

export interface CategoriesResponse {
  success?: boolean;
  message?: string;
  responseObject?: CategoryApiItem[];
}

export type SimplifiedCategory = {
  id: string | number;
  title: string;
  slug: string;
  imageUrl?: string;
};

export async function fetchCategories(): Promise<SimplifiedCategory[]> {
  const url =
    "/categories?page=1&limit=10&sortBy=createdAt&sortOrder=desc&includeMedia=true";
  const response = await instance.get<CategoriesResponse>(url);
  const payload = response.data;
  const list = (payload.responseObject || []) as CategoryApiItem[];
  return list.map((c, idx) => {
    const title = c.title || c.title_fr || c.name || "Untitled";
    const imageUrl = c.featuredImage?.url || (c.media && c.media.length > 0 ? c.media[0]?.url : undefined);
    return {
      id: c.id ?? idx,
      title,
      slug: c.slug || String(c.id ?? idx),
      imageUrl,
    } as SimplifiedCategory;
  });
}


