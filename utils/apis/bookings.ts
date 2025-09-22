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
export type BlockedDateRange = {
  startDate: string; // yyyy-MM-dd or ISO
  endDate: string; // yyyy-MM-dd or ISO
  reason?: string;
  bookingId?: string;
};

export type BlockedDatesResponse = {
  success: boolean;
  message: string;
  responseObject: {
    propertyId: string;
    // API may return either an array of strings (individual dates)
    // or an array of objects with start/end ranges
    blockedDates: string[] | BlockedDateRange[];
  } | null;
  statusCode: number;
};

function expandDateRange(start: Date, end: Date): string[] {
  const list: string[] = [];
  // normalize to start of day
  const cursor = new Date(
    start.getFullYear(),
    start.getMonth(),
    start.getDate()
  );
  const last = new Date(end.getFullYear(), end.getMonth(), end.getDate());
  while (cursor.getTime() <= last.getTime()) {
    const yyyy = cursor.getFullYear();
    const mm = String(cursor.getMonth() + 1).padStart(2, "0");
    const dd = String(cursor.getDate()).padStart(2, "0");
    list.push(`${yyyy}-${mm}-${dd}`);
    cursor.setDate(cursor.getDate() + 1);
  }
  return list;
}

export async function fetchBlockedDates(propertyId: string): Promise<string[]> {
  if (!propertyId) return [];
  const url = `/bookings/property/${propertyId}/blocked-dates`;
  const res = await instance.get<BlockedDatesResponse>(url);
  const payload = res.data;
  const raw = payload?.responseObject?.blockedDates || [];

  // Case 1: Already a list of date strings
  if (Array.isArray(raw) && raw.every((d) => typeof d === "string")) {
    return Array.from(new Set((raw as string[]).filter(Boolean)));
  }

  // Case 2: Ranges array -> expand to individual date strings
  const ranges = (raw as BlockedDateRange[]).filter(
    (r) => r && typeof r.startDate === "string" && typeof r.endDate === "string"
  );

  const expanded = ranges.flatMap((r) => {
    const start = new Date(r.startDate);
    const end = new Date(r.endDate);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()))
      return [] as string[];
    return expandDateRange(start, end);
  });

  return Array.from(new Set(expanded));
}
