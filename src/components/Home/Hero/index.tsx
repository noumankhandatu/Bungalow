"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { DateRange, RangeKeyDict } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { format } from "date-fns";
import LocationModal from "@/components/shared/LocationModal";
import Link from "next/link";

const HERO_BG_IMAGE = "/all/bgimage.jpg";

const Hero: React.FC = () => {
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
  const [bedrooms, setBedrooms] = useState<number>(1);
  const [showCalendar, setShowCalendar] = useState<boolean>(false);
  const [showLocationModal, setShowLocationModal] = useState<boolean>(false);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const locationOptions = [
    "ANSE DES CAYES",
    "COLOMBIER",
    "FLAMANDS",
    "GUSTAVIA",
    "LORIENT",
    "ST. JEAN",
  ];
  const calendarRef = useRef<HTMLDivElement | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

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

  const dateLabel = useMemo(() => {
    try {
      return `${format(startDate, "dd/MM/yyyy")}  →  ${format(
        endDate,
        "dd/MM/yyyy"
      )}`;
    } catch {
      return "Check In  →  Check Out";
    }
  }, [startDate, endDate]);

  return (
    <section className="relative">
      {/* Background image with overlay */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Image
          src={HERO_BG_IMAGE}
          alt="Villa Avanti"
          fill
          priority
          className="object-cover object-center w-full h-full"
          sizes="100vw"
        />
        {/* Single dark overlay for both light and dark mode */}
        <div className="absolute inset-0 bg-black/60" />
      </div>
      <div className="relative min-h-screen flex flex-col justify-center">
        <div className="container max-w-8xl mx-auto px-5 2xl:px-0 pt-32 md:pt-60 md:pb-68">
          <div className="relative z-10 text-white dark:text-dark text-center flex flex-col items-center">
            <p
              style={{ color: "white" }}
              className="text-inherit text-xm font-medium w"
            >
              Palm springs, CA
            </p>
            <h1
              style={{ color: "white" }}
              className="text-white text-6xl sm:text-9xl font-semibold -tracking-wider mt-4 mb-6"
            >
              Futuristic <br /> Haven
            </h1>

            {/* Search bar */}
            <div className="mt-8 flex justify-center w-full">
              <div className="w-full max-w-5xl bg-white/90 dark:bg-dark/90 backdrop-blur border border-dark/10 dark:border-white/15 shadow-3xl">
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 p-2">
                  {/* Location */}
                  <div className="sm:col-span-1 relative">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-primary">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-5 h-5"
                      >
                        <path d="M12 2.25a7.5 7.5 0 0 0-7.5 7.5c0 5.25 7.5 12 7.5 12s7.5-6.75 7.5-12a7.5 7.5 0 0 0-7.5-7.5Zm0 10.125a2.625 2.625 0 1 1 0-5.25 2.625 2.625 0 0 1 0 5.25Z" />
                      </svg>
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowLocationModal(true)}
                      className="w-full h-12  bg-transparent pl-10 pr-10 text-sm text-dark dark:text-white border border-primary focus:border-primary dark:border-primary dark:focus:border-primary focus:outline-none appearance-none text-left"
                    >
                      {selectedLocations.length > 0
                        ? `${selectedLocations.length} selected`
                        : "All Villa Location"}
                    </button>
                    <span className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 text-primary">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-4 h-4"
                      >
                        <path
                          fillRule="evenodd"
                          d="M12 15.75a.75.75 0 0 1-.53-.22l-5.25-5.25a.75.75 0 1 1 1.06-1.06L12 13.94l4.72-4.72a.75.75 0 1 1 1.06 1.06l-5.25 5.25a.75.75 0 0 1-.53.22Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  </div>

                  {/* Date range */}
                  <div className="sm:col-span-2 relative">
                    <button
                      ref={toggleBtnRef}
                      type="button"
                      onClick={() => setShowCalendar((s) => !s)}
                      className="w-full h-12  border border-primary dark:border-primary bg-transparent pl-10 pr-4 text-left text-sm text-dark dark:text-white hover:bg-black/5 dark:hover:bg-white/5 duration-200 relative"
                    >
                      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-primary">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-5 h-5"
                        >
                          <path d="M7.5 2.25a.75.75 0 0 1 .75.75V4.5h7.5V3a.75.75 0 0 1 1.5 0V4.5h.75A2.25 2.25 0 0 1 21 6.75v11.25A2.25 2.25 0 0 1 18.75 20.25H5.25A2.25 2.25 0 0 1 3 18V6.75A2.25 2.25 0 0 1 5.25 4.5H6V3a.75.75 0 0 1 .75-.75Zm12 9H4.5V18a.75.75 0 0 0 .75.75h13.5A.75.75 0 0 0 19.5 18v-6.75Z" />
                        </svg>
                      </span>
                      {dateLabel}
                    </button>
                    {showCalendar && (
                      <div
                        ref={calendarRef}
                        className="absolute left-0 top-14 z-20 border border-primary dark:border-primary overflow-hidden bg-white dark:bg-dark"
                      >
                        <DateRange
                          ranges={[{ startDate, endDate, key: "selection" }]}
                          onChange={(r: RangeKeyDict) => {
                            const sel = r.selection;
                            if (sel?.startDate) setStartDate(sel.startDate);
                            if (sel?.endDate)
                              setEndDate(
                                sel.endDate || sel.startDate || new Date()
                              );
                          }}
                          moveRangeOnFirstSelection={false}
                          rangeColors={["#7a2f34"]}
                          months={2}
                          direction="horizontal"
                          showDateDisplay={false}
                          minDate={new Date()}
                        />
                      </div>
                    )}
                  </div>

                  {/* Bedrooms */}
                  <div className="sm:col-span-1 relative">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-primary">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-5 h-5"
                      >
                        <path d="M4.5 9.75A3.75 3.75 0 0 1 8.25 6h7.5A3.75 3.75 0 0 1 19.5 9.75V18a.75.75 0 0 1-1.28.53l-2.22-2.22a.75.75 0 0 0-.53-.22H8.53a.75.75 0 0 0-.53.22l-2.22 2.22A.75.75 0 0 1 4.5 18V9.75Z" />
                      </svg>
                    </span>
                    <select
                      value={bedrooms}
                      onChange={(e) =>
                        setBedrooms(parseInt(e.target.value, 10))
                      }
                      className="w-full h-12  bg-transparent pl-10 pr-10 text-sm text-dark dark:text-white border border-primary dark:border-primary focus:border-primary focus:outline-none appearance-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <option key={n} value={n} className="text-dark">
                          {n} Bedroom{n > 1 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 text-primary">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-4 h-4"
                      >
                        <path
                          fillRule="evenodd"
                          d="M12 15.75a.75.75 0 0 1-.53-.22l-5.25-5.25a.75.75 0 1 1 1.06-1.06L12 13.94l4.72-4.72a.75.75 0 1 1 1.06 1.06l-5.25 5.25a.75.75 0 0 1-.53.22Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  </div>

                  {/* CTA */}
                  <Link href="/properties" className="sm:col-span-1">
                    <button className="w-full h-12  bg-primary text-white font-semibold hover:bg-dark duration-200 flex items-center justify-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-5 h-5"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10.5 3.75a6.75 6.75 0 1 0 4.19 12.06l4.25 4.25a.75.75 0 1 0 1.06-1.06l-4.25-4.25A6.75 6.75 0 0 0 10.5 3.75Zm-5.25 6.75a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0Z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Find Villa
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <LocationModal
        isOpen={showLocationModal}
        locations={locationOptions}
        selected={selectedLocations}
        onToggle={(name) =>
          setSelectedLocations((prev) =>
            prev.includes(name)
              ? prev.filter((n) => n !== name)
              : [...prev, name]
          )
        }
        onClear={() => setSelectedLocations([])}
        onClose={() => setShowLocationModal(false)}
        onConfirm={() => setShowLocationModal(false)}
      />
    </section>
  );
};

export default Hero;
