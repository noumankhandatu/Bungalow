import React, { useState, useRef } from "react";
import DatePickerButton from "./DatePickerButton";
import GuestsSelector from "./GuestsSelector";
import BookNowButton from "./BookNowButton";
import CalendarDropdown from "./CalendarDropdown";
import LocationModal from "@/components/shared/LocationModal";

interface HeroFilterProps {
  onLocationModalOpen?: () => void;
}

const HeroFilter: React.FC<HeroFilterProps> = ({ onLocationModalOpen }) => {
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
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

  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

  const handleDateChange = (newStartDate: Date, newEndDate: Date) => {
    setStartDate(newStartDate);
    setEndDate(newEndDate);
  };

  const toggleCalendar = () => setShowCalendar((s) => !s);

  return (
    <div className="relative bottom-40 flex justify-center w-full">
      <div className="w-full max-w-5xl bg-white/90 dark:bg-dark/90 backdrop-blur border border-dark/10 dark:border-white/15 shadow-3xl lg:rounded-full">
        <div className="flex flex-col sm:flex-row items-stretch gap-3 p-3">
          {/* Arrival */}
          <DatePickerButton
            date={startDate}
            label="Arrival"
            onClick={toggleCalendar}
            buttonRef={toggleBtnRef as React.RefObject<HTMLButtonElement>}
          />

          {/* Departure */}
          <DatePickerButton
            date={endDate}
            label="Departure"
            onClick={toggleCalendar}
          />

          {/* Guests */}
          <GuestsSelector guests={guests} onGuestsChange={setGuests} />

          {/* Book Now */}
          <BookNowButton
            startDate={startDate}
            endDate={endDate}
            guests={guests}
          />
        </div>

        <CalendarDropdown
          isOpen={showCalendar}
          startDate={startDate}
          endDate={endDate}
          onDateChange={handleDateChange}
          onClose={() => setShowCalendar(false)}
        />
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
    </div>
  );
};

export default HeroFilter;
