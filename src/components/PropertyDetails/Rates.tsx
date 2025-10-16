"use client";
import React, { useEffect, useMemo, useState } from "react";
import SectionTitle from "./SectionTitle";
import { fetchPropertySeasonalRates } from "@/../utils/apis/rates";

type SeasonRate = {
  seasonName: string;
  startDate: string; // yyyy-MM-dd
  endDate: string; // yyyy-MM-dd
  minNights: number;
  rates: Array<{
    bedrooms: number;
    dailyRate: string; // decimal string
    weeklyRate: string; // decimal string
  }>;
};

type Props = { propertyId: string };

const Rates: React.FC<Props> = ({ propertyId }) => {
  const [items, setItems] = useState<SeasonRate[]>([]);

  useEffect(() => {
    let mounted = true;
    fetchPropertySeasonalRates(propertyId)
      .then((res) => {
        if (!mounted) return;
        setItems(res as SeasonRate[]);
      })
      .catch(() => setItems([]));
    return () => {
      mounted = false;
    };
  }, [propertyId]);

  // Collect all unique bedroom counts to build dynamic columns
  const bedroomCounts = useMemo(() => {
    const set = new Set<number>();
    items.forEach((s) => s.rates.forEach((r) => set.add(r.bedrooms)));
    return Array.from(set).sort((a, b) => a - b);
  }, [items]);

  const formatMoney = (value: string | number) => {
    const num = typeof value === "string" ? Number(value) : value;
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="w-full mb-10">
      <SectionTitle>Rates</SectionTitle>

      <div className="overflow-hidden border border-dark/10 dark:border-white/15 rounded-lg">
        {/* Header */}
        <div className="bg-primary text-white">
          <div
            className={`grid gap-0`}
            style={{
              gridTemplateColumns: `repeat(${
                2 + bedroomCounts.length
              }, minmax(0, 1fr))`,
            }}
          >
            <div className="p-4 text-left font-medium">Season</div>
            <div className="p-4 text-center font-medium">Min Nights</div>
            {bedroomCounts.map((b) => (
              <div key={b} className="p-4 text-center font-medium">
                {b} {b === 1 ? "bedroom" : "bedrooms"}
              </div>
            ))}
          </div>
        </div>

        {/* Data Rows */}
        <div className="bg-white dark:bg-gray-900">
          {items.map((season) => (
            <div
              key={season.seasonName}
              className="border-b border-dark/10 dark:border-white/15 last:border-b-0"
            >
              <div
                className={`grid gap-0`}
                style={{
                  gridTemplateColumns: `repeat(${
                    2 + bedroomCounts.length
                  }, minmax(0, 1fr))`,
                }}
              >
                {/* Season Column */}
                <div className="p-4 border-r border-dark/10 dark:border-white/15">
                  <div className="font-medium text-dark dark:text-white mb-1">
                    {season.seasonName}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    <div>From {season.startDate}</div>
                    <div>To {season.endDate}</div>
                  </div>
                </div>

                {/* Minimum Nights Column */}
                <div className="p-4 border-r border-dark/10 dark:border-white/15 text-center">
                  <div className="font-medium text-dark dark:text-white">
                    {season.minNights}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    night{season.minNights !== 1 ? "s" : ""}
                  </div>
                </div>

                {/* Dynamic bedroom columns */}
                {bedroomCounts.map((b, idx) => {
                  const rate = season.rates.find((r) => r.bedrooms === b);
                  return (
                    <div
                      key={`${season.seasonName}-${b}`}
                      className={`p-4 text-center ${
                        idx < bedroomCounts.length - 1
                          ? "border-r border-dark/10 dark:border-white/15"
                          : ""
                      }`}
                    >
                      {rate ? (
                        <div className="font-medium text-dark dark:text-white">
                          {formatMoney(rate.dailyRate)}
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {" "}
                            /night
                          </span>
                        </div>
                      ) : (
                        <div className="text-gray-400">—</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Rates;
