"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { DateRange, RangeKeyDict } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { format } from "date-fns";
import LocationModal from "@/components/shared/LocationModal";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

const HERO_BG_IMAGE = "/img/homebg.svg";

const Hero: React.FC = () => {
  const t = useTranslations("HeroSection");
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
  // Home filter UI state
  const [guests, setGuests] = useState<number>(1);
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

  return (
    <section className="relative h-screen">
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
        <div className="absolute" />
      </div>
      <div className="relative min-h-screen flex flex-col justify-center">
        <div className="container max-w-8xl mx-auto px-5 2xl:px-0 pt-32 md:pt-60 md:pb-68">
          <div className="relative z-10 text-white dark:text-dark text-center flex flex-col items-center">
            <h1
              style={{ color: "white" }}
              className="text-white text-6xl sm:text-9xl font-semibold -tracking-wider mt-4 mb-6"
            >
              {t("VillaCarmen")}
            </h1>
            <p
              style={{ color: "white" }}
              className="text-inherit text-xm font-medium w"
            >
              {t("Exquisite")}
            </p>
            {/* Filter bar */}
          </div>
        </div>
      </div>
      <div className=" relative bottom-40 flex justify-center w-full">
        <div className="w-full max-w-5xl bg-white/90 dark:bg-dark/90 backdrop-blur border border-dark/10 dark:border-white/15 shadow-3xl rounded-full">
          <div className="flex flex-col sm:flex-row items-stretch gap-3 p-3">
            {/* Arrival */}
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setShowCalendar((s) => !s)}
              className="flex-1 h-12 rounded-full border border-primary/40 text-sm text-dark dark:text-white bg-transparent px-4 relative flex items-center justify-start gap-2"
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
              <span>{format(startDate, "dd/MM/yyyy") || "Arrival"}</span>
            </button>

            {/* Departure */}
            <button
              type="button"
              onClick={() => setShowCalendar((s) => !s)}
              className="flex-1 h-12 rounded-full border border-primary/40 text-sm text-dark dark:text-white bg-transparent px-4 relative flex items-center justify-start gap-2"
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
              <span>{format(endDate, "dd/MM/yyyy") || "Departure"}</span>
            </button>

            {/* Invite (guests) */}
            <div className="flex items-center justify-between gap-3 h-12 rounded-full border border-primary/40 text-sm text-dark dark:text-white bg-transparent px-4 sm:min-w-[180px]">
              <span className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4 text-primary"
                >
                  <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm-7.5 9a7.5 7.5 0 1 1 15 0 .75.75 0 0 1-.75.75h-13.5A.75.75 0 0 1 4.5 21Z" />
                </svg>
                <span>{t("Guests")}</span>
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

            {/* Book Now */}
            <Link
              href={{
                pathname: "/properties",
                query: {
                  checkInDate: format(startDate, "yyyy-MM-dd"),
                  checkOutDate: format(endDate, "yyyy-MM-dd"),
                  maxGuests: String(guests),
                },
              }}
              className="w-full sm:w-auto"
            >
              <button className="w-full h-12 px-6 rounded-full bg-primary text-white font-semibold hover:bg-dark duration-200">
                {t("BookNow")}
              </button>
            </Link>
          </div>

          {showCalendar && (
            <div
              ref={calendarRef}
              className="absolute left-1/2 -translate-x-1/2 mt-2 z-20 border border-primary dark:border-primary overflow-hidden bg-white dark:bg-dark"
            >
              <DateRange
                ranges={[{ startDate, endDate, key: "selection" }]}
                onChange={(r: RangeKeyDict) => {
                  const sel = r.selection;
                  if (sel?.startDate) setStartDate(sel.startDate);
                  if (sel?.endDate)
                    setEndDate(sel.endDate || sel.startDate || new Date());
                }}
                moveRangeOnFirstSelection={false}
                rangeColors={["#ff3b59"]}
                months={2}
                direction="horizontal"
                showDateDisplay={false}
                minDate={new Date()}
              />
            </div>
          )}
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
