import { instance } from "../api";

export type CreateBookingPayload = {
  checkInDate: string; // yyyy-MM-dd
  checkOutDate: string; // yyyy-MM-dd
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  notes?: string;
  adminNotes?: string;
  numberOfGuests: number;
  numberOfRooms: number;
  propertyId: string;
  status: "pending" | "confirmed" | "cancelled";
  totalPrice?: string | number;
};

type CreateBookingResponse = {
  success: boolean;
  message: string;
  responseObject: {
    id?: string;
  } | null;
  statusCode: number;
};

export async function createBooking(payload: CreateBookingPayload) {
  const url = "/bookings";
  const res = await instance.post<CreateBookingResponse>(url, payload);
  return res.data?.responseObject;
}

// ---- Blocked dates ----
export type BlockedDatesResponse = {
  success: boolean;
  message: string;
  responseObject: {
    propertyId: string;
    blockedDates: string[]; // expecting ISO or yyyy-MM-dd strings
  } | null;
  statusCode: number;
};

export async function fetchBlockedDates(propertyId: string): Promise<string[]> {
  if (!propertyId) return [];
  const url = `https://api.madamerealty.com/bookings/property/${propertyId}/blocked-dates`;
  const res = await instance.get<BlockedDatesResponse>(url);
  const payload = res.data;
  const list = payload?.responseObject?.blockedDates || [];
  // Ensure they are strings and unique
  return Array.from(
    new Set(list.filter((d): d is string => typeof d === "string"))
  );
}
