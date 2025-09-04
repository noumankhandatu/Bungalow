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
    dailyRates: Array<any>;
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


