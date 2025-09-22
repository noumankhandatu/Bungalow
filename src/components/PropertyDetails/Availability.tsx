/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { useEffect, useMemo, useState } from "react";
import { addDays, isSameDay, parseISO, format } from "date-fns";
import { DateRange, Range, RangeKeyDict } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { fetchBlockedDates } from "@/../utils/apis/bookings";

type Props = {
  propertyId: string;
};

const Availability: React.FC<Props> = ({ propertyId }) => {
  const [blocked, setBlocked] = useState<Date[]>([]);
  const [range, setRange] = useState<Range>({
    startDate: new Date(),
    endDate: addDays(new Date(), 3),
    key: "selection",
  });

  useEffect(() => {
    let mounted = true;
    fetchBlockedDates(propertyId)
      .then((dates) => {
        if (!mounted) return;
        const parsed = dates
          .map((d) => {
            try {
              // Support yyyy-MM-dd or ISO
              return d.length === 10 ? parseISO(d) : new Date(d);
            } catch {
              return null as unknown as Date;
            }
          })
          .filter((d) => d && !Number.isNaN(d.getTime()));
        setBlocked(parsed as Date[]);
      })
      .catch(() => setBlocked([]));
    return () => {
      mounted = false;
    };
  }, [propertyId]);

  const disabledDay = useMemo(() => {
    return (date: Date) => blocked.some((b) => isSameDay(b, date));
  }, [blocked]);

  const blockedSet = useMemo(() => {
    return new Set(blocked.map((d) => format(d, "yyyy-MM-dd")));
  }, [blocked]);

  // View-only calendar: keep internal state but ignore external interactions
  const onChange = (_r: RangeKeyDict) => {
    // no-op to keep it read-only
  };

  return (
    <div className="w-full mb-10">
      <h2 className="text-2xl md:text-3xl font-serif text-dark dark:text-white mb-2">
        Availability
      </h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Unavailable dates are shown with strikethrough
      </p>
      <div className="rounded-lg border border-dark/10 dark:border-white/15 p-2 overflow-hidden">
        <DateRange
          ranges={[range]}
          onChange={onChange}
          months={3}
          direction="horizontal"
          showDateDisplay={false}
          showMonthArrow
          showMonthAndYearPickers
          minDate={new Date()}
          disabledDay={disabledDay}
          dragSelectionEnabled={false}
          editableDateInputs={false}
          rangeColors={["#00000000"]}
          dayContentRenderer={(date) => {
            const key = format(date, "yyyy-MM-dd");
            const isBlocked = blockedSet.has(key);
            return (
              <div
                className={
                  isBlocked
                    ? "blocked-day line-through text-red-500/80"
                    : "text-black dark:text-white"
                }
              >
                {date.getDate()}
              </div>
            );
          }}
        />
      </div>
    </div>
  );
};

export default Availability;
