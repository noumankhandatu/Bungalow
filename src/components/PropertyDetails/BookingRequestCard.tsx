"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { format } from "date-fns";
import { ChevronRight } from "lucide-react";
import { DateRange, RangeKeyDict } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { toast } from "sonner";
import { validateEmail } from "@/components/utils/validateEmail";
import { useLocale } from "next-intl";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

type Props = {
  maxRooms?: number;
  maxGuests?: number;
  propertyId?: string;
  totalPrice?: string | number;
  isSticky?: boolean;
};

const BookingRequestCard: React.FC<Props> = ({
  maxRooms = 10,
  maxGuests = 10,
  propertyId,
  totalPrice,
  isSticky = true,
}) => {
  const locale = useLocale();
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
  const [rooms, setRooms] = useState<number>(1);
  const [guests, setGuests] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [canBook, setCanBook] = useState<boolean>(false);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [showCalendar, setShowCalendar] = useState<boolean>(false);
  const calendarRef = useRef<HTMLDivElement | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

  const dateDisplay = useMemo(() => {
    try {
      return `${format(startDate, "dd/MM/yyyy")} - ${format(
        endDate,
        "dd/MM/yyyy"
      )}`;
    } catch {
      return "Select dates";
    }
  }, [startDate, endDate]);
  const yyyyMmDd = (d: Date) => format(d, "yyyy-MM-dd");

  const onCheckAvailability = async () => {
    if (!propertyId) return;
    setLoading(true);
    setError(null);
    setSummary(null);
    try {
      // Commented out API call - using static data instead
      // const { fetchSeasonRates } = await import("@/../utils/apis/rates");
      // const payload = {
      //   checkInDate: yyyyMmDd(startDate),
      //   checkOutDate: yyyyMmDd(endDate),
      //   propertyId,
      //   rooms,
      // };
      // const result = await fetchSeasonRates(payload);
      // setSummary(result?.summary || null);
      // setCanBook(true);
      
      // Set static booking availability
      setSummary(null);
      setCanBook(false);
    } catch (e) {
      const err = e as Error;
      setError(err?.message || "Failed to check availability");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!showCalendar) return;
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        calendarRef.current &&
        !calendarRef.current.contains(target) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(target)
      ) {
        setShowCalendar(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowCalendar(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, [showCalendar]);

  return (
    <div className={`${isSticky ? "sticky top-36 mb-8 z-1" : "mb-8"}`}>
      <div className=" border border-dark/10 dark:border-white/15 p-6 bg-white dark:bg-dark rounded-lg">
        <h3 className="text-lg font-semibold text-dark dark:text-white text-center">
          {locale === "fr" ? "Demande de réservation" : "Request Booking"}
        </h3>

        <div className="mt-5 flex flex-col gap-4">
          <button
            type="button"
            ref={toggleBtnRef}
            onClick={() => setShowCalendar((s) => !s)}
            className="border border-dark/10 dark:border-white/15 px-6 py-3 text-center text-sm text-dark dark:text-white hover:bg-black/5 dark:hover:bg-white/5 duration-200"
          >
            {dateDisplay}
          </button>
          {showCalendar && (
            <div
              ref={calendarRef}
              className="border border-dark/10 dark:border-white/15 overflow-hidden bg-white dark:bg-dark rounded-lg"
            >
              <DateRange
                ranges={[{ startDate, endDate, key: "selection" }]}
                onChange={(r: RangeKeyDict) => {
                  const sel = r.selection;
                  if (sel?.startDate) setStartDate(sel.startDate);
                  if (sel?.endDate) {
                    const nextEnd = sel.endDate || sel.startDate || new Date();
                    setEndDate(nextEnd);
                    const isRange =
                      sel.startDate &&
                      nextEnd &&
                      sel.startDate.getTime() !== nextEnd.getTime();
                    if (isRange) {
                      // Close only after a real range (start != end)
                      setShowCalendar(false);
                    }
                  }
                }}
                moveRangeOnFirstSelection={false}
                rangeColors={["#8B5CF6"]}
                months={1}
                direction="horizontal"
                showDateDisplay={false}
                minDate={new Date()}
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="border border-dark/10 dark:border-white/15 px-4 py-2 rounded-lg">
              <select
                value={rooms}
                onChange={(e) =>
                  setRooms(clamp(parseInt(e.target.value, 10), 1, maxRooms))
                }
                className="w-full bg-transparent text-sm text-dark dark:text-white focus:outline-none"
              >
                {Array.from(
                  { length: Math.max(1, maxRooms) },
                  (_, i) => i + 1
                ).map((n) => (
                  <option key={n} value={n} className="text-dark">
                    {n} Room{n > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>
            <div className=" border border-dark/10 dark:border-white/15 px-4 py-2 rounded-lg">
              <select
                value={guests}
                onChange={(e) =>
                  setGuests(clamp(parseInt(e.target.value, 10), 1, maxGuests))
                }
                className="w-full bg-transparent text-sm text-dark dark:text-white focus:outline-none"
              >
                {Array.from(
                  { length: Math.max(1, maxGuests) },
                  (_, i) => i + 1
                ).map((n) => (
                  <option key={n} value={n} className="text-dark">
                    {n} {locale === "fr" ? "Invité" : "Guest"}
                    {n > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={onCheckAvailability}
            disabled={loading || !propertyId}
            className="mt-2 w-full  bg-primary hover:bg-dark disabled:opacity-60 duration-300 text-white py-4 text-sm font-semibold flex items-center justify-center gap-2 rounded-full"
          >
            {loading
              ? locale === "fr"
                ? "Vérification..."
                : "Checking..."
              : canBook
              ? locale === "fr"
                ? "Vérifier à nouveau"
                : "Check Again"
              : locale === "fr"
              ? "Vérifier la disponibilité"
              : "Check Availability"}{" "}
            <ChevronRight size={18} />
          </button>
        </div>

        {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
        {canBook && (
          <>
            {summary && summary.trim().length > 0 && (
              <p className="mt-3 text-sm text-dark dark:text-white">
                {summary}
              </p>
            )}
            <div className="mt-4 flex flex-col gap-3">
              <input
                type="text"
                placeholder="Guest Name"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="border border-dark/10 dark:border-white/15 px-6 py-3 text-sm bg-transparent text-dark dark:text-white focus:outline-none rounded-lg"
              />
              <input
                type="email"
                placeholder="Email"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                className="border border-dark/10 dark:border-white/15 px-6 py-3 text-sm bg-transparent text-dark dark:text-white focus:outline-none rounded-lg"
              />
              <input
                type="tel"
                placeholder="Phone"
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                className=" border border-dark/10 dark:border-white/15 px-6 py-3 text-sm bg-transparent text-dark dark:text-white focus:outline-none rounded-lg"
              />
              <textarea
                placeholder="Notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="border border-dark/10 dark:border-white/15 px-6 py-3 text-sm bg-transparent text-dark dark:text-white focus:outline-none min-h-28 rounded-lg"
              />
              <button
                type="button"
                onClick={async () => {
                  if (!propertyId) {
                    toast.error("Missing property.");
                    return;
                  }
                  if (!startDate || !endDate || endDate < startDate) {
                    toast.error("Please select a valid date range.");
                    return;
                  }
                  if (rooms < 1 || rooms > maxRooms) {
                    toast.error(`Rooms must be between 1 and ${maxRooms}.`);
                    return;
                  }
                  if (guests < 1 || guests > maxGuests) {
                    toast.error(`Guests must be between 1 and ${maxGuests}.`);
                    return;
                  }
                  if (!guestName.trim()) {
                    toast.error("Guest name is required.");
                    return;
                  }
                  if (!guestEmail.trim() || !validateEmail(guestEmail)) {
                    toast.error("Enter a valid email.");
                    return;
                  }
                  if (!guestPhone.trim()) {
                    toast.error("Phone is required.");
                    return;
                  }
                  try {
                    // Commented out API call - using static response instead
                    // const { createBooking } = await import(
                    //   "@/../utils/apis/bookings"
                    // );
                    // const payload = {
                    //   checkInDate: yyyyMmDd(startDate),
                    //   checkOutDate: yyyyMmDd(endDate),
                    //   guestName,
                    //   guestEmail,
                    //   guestPhone,
                    //   notes,
                    //   adminNotes: "",
                    //   numberOfGuests: guests,
                    //   numberOfRooms: rooms,
                    //   propertyId: propertyId as string,
                    //   status: "pending" as const,
                    //   totalPrice:
                    //     typeof totalPrice === "number"
                    //       ? String(totalPrice)
                    //       : totalPrice,
                    // };
                    // await createBooking(payload);
                    
                    // Simulate booking submission
                    toast.success("Booking request received! We'll contact you soon.");
                    setCanBook(false);
                    setSummary(null);
                    setGuestName("");
                    setGuestEmail("");
                    setGuestPhone("");
                    setNotes("");
                  } catch (e) {
                    const err = e as Error;
                    setError(err?.message || "Failed to submit booking");
                    toast.error("Failed to submit booking.");
                  }
                }}
                disabled={!guestName || !guestEmail || !guestPhone}
                className="w-full  bg-primary hover:bg-dark disabled:opacity-60 duration-300 text-white py-4 text-sm font-semibold"
              >
                {locale === "fr" ? "Envoyer la demande" : "Submit Booking"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default BookingRequestCard;
