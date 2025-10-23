"use client";

import React, { useRef, useState } from "react";
import { DateRange, RangeKeyDict } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { format } from "date-fns";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const FilterBar: React.FC = () => {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const initialStart =
    params.get("checkInDate") || params.get("checkIn")
      ? new Date((params.get("checkInDate") || params.get("checkIn")) as string)
      : new Date();
  const initialEnd =
    params.get("checkOutDate") || params.get("checkOut")
      ? new Date(
          (params.get("checkOutDate") || params.get("checkOut")) as string
        )
      : new Date();
  const initialGuests = Number(
    params.get("maxGuests") || params.get("guests") || 1
  );

  const [startDate, setStartDate] = useState<Date>(initialStart);
  const [endDate, setEndDate] = useState<Date>(initialEnd);
  const [guests, setGuests] = useState<number>(
    Number.isFinite(initialGuests) && initialGuests > 0 ? initialGuests : 1
  );
  const [showCalendar, setShowCalendar] = useState<boolean>(false);

  const calendarRef = useRef<HTMLDivElement | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

  // Responsive calendar: show 1 month on small screens and 2 on larger screens
  const [months, setMonths] = useState<number>(2);
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);

  React.useEffect(() => {
    const checkScreen = () => {
      const small = window.innerWidth < 640; // Tailwind sm breakpoint
      setIsSmallScreen(small);
      setMonths(small ? 1 : 2);
    };
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  React.useEffect(() => {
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

  const handleSubmit = () => {
    // Ensure endDate is not before startDate
    const normalizedEnd = endDate < startDate ? startDate : endDate;

    const q = new URLSearchParams();
    q.set("checkInDate", format(startDate, "yyyy-MM-dd"));
    q.set("checkOutDate", format(normalizedEnd, "yyyy-MM-dd"));
    q.set("maxGuests", String(guests));

    router.push(`${pathname}?${q.toString()}`);
    setShowCalendar(false);
  };

  return (
    <div className="w-full max-w-6xl mx-auto -mt-6 mb-8 relative z-50">
      <div className="w-full bg-white/90 dark:bg-dark/90 backdrop-blur border border-dark/10 dark:border-white/15 shadow-3xl lg:rounded-full relative">
        <div className="flex flex-col  sm:flex-row items-stretch gap-3 p-3">
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setShowCalendar((s) => !s)}
            className="w-full sm:w-auto sm:min-w-[180px] lg:flex-1 h-12 rounded-full border border-primary/40 text-sm text-dark dark:text-white bg-transparent px-4 relative flex items-center justify-start gap-2"
          >
            <span className="text-primary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4"
              >
                <path d="M7.5 2.25a.75.75 0 0 1 .75.75V4.5h7.5V3a.75.75 0 0 1 1.5 0V4.5h.75A2.25 2.25 0 0 1 21 6.75v11.25A2.25 2.25 0 0 1 18.75 20.25H5.25A2.25 2.25 0 0 1 3 18V6.75A2.25 2.25 0 0 1 5.25 4.5H6V3a.75.75 0 0 1 .75-.75Z" />
              </svg>
            </span>
            <span>{format(startDate, "dd/MM/yyyy")}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowCalendar((s) => !s)}
            className="w-full sm:w-auto sm:min-w-[180px] lg:flex-1 h-12 rounded-full border border-primary/40 text-sm text-dark dark:text-white bg-transparent px-4 relative flex items-center justify-start gap-2"
          >
            <span className="text-primary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4"
              >
                <path d="M7.5 2.25a.75.75 0 0 1 .75.75V4.5h7.5V3a.75.75 0 0 1 1.5 0V4.5h.75A2.25 2.25 0 0 1 21 6.75v11.25A2.25 2.25 0 0 1 18.75 20.25H5.25A2.25 2.25 0 0 1 3 18V6.75A2.25 2.25 0 0 1 5.25 4.5H6V3a.75.75 0 0 1 .75-.75Z" />
              </svg>
            </span>
            <span>{format(endDate, "dd/MM/yyyy")}</span>
          </button>

          <div className="w-full sm:w-auto lg:flex-1 flex items-center justify-between gap-3 h-12 rounded-full border border-primary/40 text-sm text-dark dark:text-white bg-transparent px-4 sm:min-w-[180px]">
            <span className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4 text-primary"
              >
                <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm-7.5 9a7.5 7.5 0 1 1 15 0 .75.75 0 0 1-.75.75h-13.5A.75.75 0 0 1 4.5 21Z" />
              </svg>
              <span>Guests</span>
            </span>
            <div className="flex items-center gap-4">
              <button
                aria-label="decrement"
                onClick={() => setGuests((g) => Math.max(1, g - 1))}
                className="w-6 h-6 rounded-full border border-primary/40 text-primary flex items-center justify-center"
              >
                –
              </button>
              <span className="min-w-3 text-center">{guests}</span>
              <button
                aria-label="increment"
                onClick={() => setGuests((g) => g + 1)}
                className="w-6 h-6 rounded-full border border-primary/40 text-primary flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full sm:w-auto h-12 px-6 rounded-full bg-primary text-white font-semibold hover:bg-dark duration-200"
          >
            Book Now
          </button>
        </div>
        {showCalendar && (
          <div
            ref={calendarRef}
            className={
              isSmallScreen
                ? "fixed top-2 left-1/2 -translate-x-1/2 z-[1000] border border-primary dark:border-primary overflow-hidden bg-white dark:bg-dark w-[95vw] max-w-sm rounded-2xl shadow-3xl"
                : "absolute left-1/2 -translate-x-1/2 mt-2 z-[9999] border border-primary dark:border-primary overflow-hidden bg-white dark:bg-dark shadow-3xl"
            }
            style={isSmallScreen ? undefined : { top: "100%" }}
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
                  if (isRange && isSmallScreen) {
                    // Auto close on mobile after selecting a valid range
                    setShowCalendar(false);
                  }
                }
              }}
              moveRangeOnFirstSelection={false}
              rangeColors={["#8B5CF6"]}
              months={months}
              direction="horizontal"
              showDateDisplay={false}
              minDate={new Date()}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterBar;
