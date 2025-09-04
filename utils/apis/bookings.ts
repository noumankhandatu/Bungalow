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


