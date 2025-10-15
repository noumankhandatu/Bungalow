import { instance } from "../api";

export type SeasonRatesPayload = {
  checkInDate: string; // yyyy-MM-dd
  checkOutDate: string; // yyyy-MM-dd
  propertyId: string;
  rooms: number;
};

export type SeasonRatesResponse = {
  success: boolean;
  message: string;
  responseObject: {
    dailyRates: unknown[];
    summary: string;
    totalNights: number;
    baseTotal: number;
    taxAndFees: number;
    grandTotal: number;
  };
  statusCode: number;
};

export async function fetchSeasonRates(payload: SeasonRatesPayload) {
  const url = "/rates/season-rates";
  const res = await instance.post<SeasonRatesResponse>(url, payload);
  return res.data?.responseObject;
}

// ---- Seasonal rates by property (public) ----
export type PropertySeasonalRatesResponse = {
  success: boolean;
  message: string;
  responseObject: Array<{
    seasonName: string;
    startDate: string; // yyyy-MM-dd
    endDate: string; // yyyy-MM-dd
    minNights: number;
    rates: Array<{
      bedrooms: number; // number of rooms
      dailyRate: string; // decimal as string
      weeklyRate: string; // decimal as string
    }>;
  }>;
  statusCode: number;
};

export async function fetchPropertySeasonalRates(propertyId: string) {
  if (!propertyId) return [] as PropertySeasonalRatesResponse["responseObject"];
  const url = `/rates/season-rates/${propertyId}`;
  const res = await instance.get<PropertySeasonalRatesResponse>(url);
  console.log(res.data?.responseObject, "res.data?.responseObject");
  return res.data?.responseObject || [];
}
