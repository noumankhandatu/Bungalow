"use client";
import React, { useEffect, useMemo, useState } from "react";
import SectionTitle from "./SectionTitle";
import { fetchPropertySeasonalRates } from "@/../utils/apis/rates";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
    // Commented out API call - using static data instead
    // fetchPropertySeasonalRates(propertyId)
    //   .then((res) => {
    //     if (!mounted) return;
    //     setItems(res as SeasonRate[]);
    //   })
    //   .catch(() => setItems([]));
    
    // Set empty array to hide rates section
    setItems([]);
    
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

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-hidden border border-dark/10 dark:border-white/15 rounded-lg">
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

      {/* Mobile Accordion View */}
      <div className="md:hidden">
        <Accordion type="multiple" className="w-full">
          {items.map((season) => (
            <AccordionItem
              key={season.seasonName}
              value={season.seasonName}
              className="border border-dark/10 dark:border-white/15 rounded-lg mb-3 bg-white dark:bg-gray-900 overflow-hidden"
            >
              <AccordionTrigger className="bg-primary text-white hover:bg-primary/90 px-4 py-4">
                <div className="text-left">
                  <div className="font-medium text-lg">{season.seasonName}</div>
                  <div className="text-sm opacity-90 mt-1">
                    From {season.startDate} to {season.endDate}
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 py-4">
                <div className="space-y-4">
                  {/* Minimum Nights */}
                  <div className="flex justify-between items-center py-2 border-b border-dark/10 dark:border-white/15">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Minimum Stay
                    </span>
                    <span className="font-medium text-dark dark:text-white">
                      {season.minNights} night
                      {season.minNights !== 1 ? "s" : ""}
                    </span>
                  </div>

                  {/* Bedroom Rates */}
                  <div className="space-y-3">
                    <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                      Rates per night
                    </div>
                    {bedroomCounts.map((b) => {
                      const rate = season.rates.find((r) => r.bedrooms === b);
                      return (
                        <div
                          key={`${season.seasonName}-${b}`}
                          className="flex justify-between items-center py-2"
                        >
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {b} {b === 1 ? "bedroom" : "bedrooms"}
                          </span>
                          {rate ? (
                            <div className="text-right">
                              <div className="font-medium text-dark dark:text-white">
                                {formatMoney(rate.dailyRate)}
                              </div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">
                                /night
                              </div>
                            </div>
                          ) : (
                            <div className="text-gray-400">—</div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};

export default Rates;
