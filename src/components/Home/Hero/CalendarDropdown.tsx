import React, { useRef, useState, useEffect } from "react";
import { DateRange, RangeKeyDict } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

interface CalendarDropdownProps {
  isOpen: boolean;
  startDate: Date;
  endDate: Date;
  onDateChange: (startDate: Date, endDate: Date) => void;
  onClose: () => void;
}

const useResponsiveMonths = () => {
  const [months, setMonths] = useState(2);

  useEffect(() => {
    const checkScreen = () => {
      if (window.innerWidth < 640) {
        setMonths(1);
      } else {
        setMonths(2);
      }
    };
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return months;
};

const useIsSmallScreen = () => {
  const [isSmall, setIsSmall] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsSmall(window.innerWidth < 640);
    };
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return isSmall;
};

const isSameDay = (d1: Date, d2: Date) => {
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
};

const CalendarDropdown: React.FC<CalendarDropdownProps> = ({
  isOpen,
  startDate,
  endDate,
  onDateChange,
  onClose,
}) => {
  const calendarRef = useRef<HTMLDivElement | null>(null);
  const months = useResponsiveMonths();
  const isSmallScreen = useIsSmallScreen();

  useEffect(() => {
    if (!isOpen) return;

    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (calendarRef.current && !calendarRef.current.contains(target)) {
        onClose();
      }
    };

    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);

    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // On mobile, position the calendar above ("move up more")
  // We'll use top-0 left-1/2 and translate-x-1/2, and negative translate-y for mobile
  // On desktop, keep the original position

  return (
    <div
      ref={calendarRef}
      className={
        isSmallScreen
          ? "fixed top-2 left-1/2 -translate-x-1/2 z-[1000] border border-primary dark:border-primary overflow-hidden bg-white dark:bg-dark w-[95vw] max-w-sm rounded-2xl shadow-2xl"
          : "absolute left-1/2 -translate-x-1/2 border border-primary dark:border-primary overflow-hidden bg-white dark:bg-dark"
      }
      style={
        isSmallScreen
          ? {
              boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
            }
          : {
              marginTop: "0.5rem",
              zIndex: 1000,
              boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
            }
      }
    >
      <DateRange
        ranges={[{ startDate, endDate, key: "selection" }]}
        onChange={(r: RangeKeyDict) => {
          const sel = r.selection;
          if (
            sel?.startDate &&
            sel?.endDate &&
            !isSameDay(sel.startDate, sel.endDate)
          ) {
            onDateChange(sel.startDate, sel.endDate);
            // Close the calendar when both dates are selected and are not the same day
            onClose();
          } else {
            // Only update the dates, don't close the calendar
            if (sel?.startDate && sel?.endDate) {
              onDateChange(sel.startDate, sel.endDate);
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
  );
};

export default CalendarDropdown;
