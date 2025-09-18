"use client";
import React from "react";

type RatePeriod = {
  name: string;
  startDate: string;
  endDate: string;
  isActive?: boolean;
};

type RoomRates = {
  "1 room": number;
  "2 rooms": number;
  "3 rooms": number;
};

type RatesData = RatePeriod & RoomRates;

const Rates: React.FC<{ rates?: RatesData[] }> = ({ rates }) => {
  const defaultRates: RatesData[] = [
    {
      name: "ETE 2025",
      startDate: "Apr 15, 2025",
      endDate: "Dec 15, 2025",
      "1 room": 125000,
      "2 rooms": 125000,
      "3 rooms": 125000,
      isActive: true,
    },
    {
      name: "ThanksGiving 2025",
      startDate: "Nov 20, 2025",
      endDate: "Nov 30, 2025",
      "1 room": 125000,
      "2 rooms": 125000,
      "3 rooms": 125000,
    },
    {
      name: "Hiver 2026",
      startDate: "Jan 10, 2026",
      endDate: "Mar 15, 2026",
      "1 room": 125000,
      "2 rooms": 125000,
      "3 rooms": 125000,
    },
    {
      name: "Festive 2025",
      startDate: "Dec 20, 2025",
      endDate: "Jan 5, 2026",
      "1 room": 125000,
      "2 rooms": 125000,
      "3 rooms": 125000,
    },
  ];

  const ratesData = rates || defaultRates;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US').format(price) + "$";
  };

  return (
    <div className="w-full mb-10">
      <h2 className="text-2xl md:text-3xl font-serif text-dark dark:text-white mb-6">Rates</h2>
      
      <div className="overflow-hidden border border-dark/10 dark:border-white/15 rounded-lg">
        {/* Header */}
        <div className="bg-primary text-white">
          <div className="grid grid-cols-4 gap-0">
            <div className="p-4 text-left font-medium">Time</div>
            <div className="p-4 text-center font-medium">1 room</div>
            <div className="p-4 text-center font-medium">2 rooms</div>
            <div className="p-4 text-center font-medium">3 rooms</div>
          </div>
        </div>

        {/* Data Rows */}
        <div className="bg-white dark:bg-gray-900">
          {ratesData.map((rate) => (
            <div
              key={rate.name}
              className="border-b border-dark/10 dark:border-white/15 last:border-b-0"
            >
              <div className="grid grid-cols-4 gap-0">
                {/* Time Column */}
                <div className="p-4 border-r border-dark/10 dark:border-white/15">
                  <div className="font-medium text-dark dark:text-white mb-1">
                    {rate.name}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    <div>From {rate.startDate}</div>
                    <div>To {rate.endDate}</div>
                  </div>
                </div>

                {/* Room Columns */}
                <div className="p-4 text-center border-r border-dark/10 dark:border-white/15">
                  <div className="font-medium text-dark dark:text-white">
                    {formatPrice(rate["1 room"])}
                  </div>
                </div>
                <div className="p-4 text-center border-r border-dark/10 dark:border-white/15">
                  <div className="font-medium text-dark dark:text-white">
                    {formatPrice(rate["2 rooms"])}
                  </div>
                </div>
                <div className="p-4 text-center">
                  <div className="font-medium text-dark dark:text-white">
                    {formatPrice(rate["3 rooms"])}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Rates;
