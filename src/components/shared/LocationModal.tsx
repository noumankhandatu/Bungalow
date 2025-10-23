"use client";

import React, { JSX } from "react";
import { fetchAreas, SimplifiedArea } from "@/../utils/apis/areas";
import GoogleMapWithMarkers from "@/components/shared/GoogleMapWithMarkers";

export type LocationModalProps = {
  isOpen: boolean;
  locations: string[];
  selected: string[];
  onToggle: (name: string) => void;
  onClear: () => void;
  onClose: () => void;
  onConfirm: () => void;
};

export default function LocationModal(props: LocationModalProps): JSX.Element | null {
  const { isOpen,  selected, onToggle, onClear, onClose, onConfirm } = props;
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);
  const [areas, setAreas] = React.useState<SimplifiedArea[]>([]);

  React.useEffect(() => {
    if (!isOpen) return; // don't fetch when closed
    let active = true;
    async function load() {
      setLoading(true); setError(null);
      try {
        // Commented out API call - using static data instead
        // const { items } = await fetchAreas({ sortBy: "order", sortOrder: "desc", limit: 24, hasParent: true });
        // if (active) {
        //   // Debug: show raw and mapped coordinates
        //   setAreas(items);
        // }
        
        // Set empty areas array
        if (active) {
          setAreas([]);
        }
      } catch (e) {
        if (active) setError((e as Error)?.message || "Failed to load areas");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [isOpen]);


  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60]" aria-modal="true" role="dialog">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[92vw] max-w-5xl h-[70vh] bg-white dark:bg-dark  overflow-hidden shadow-3xl grid grid-cols-1 lg:grid-cols-2">
        {/* Left: locations + actions */}
        <div className="p-5 flex flex-col">
          <div className="mb-4">
            <h3 className="text-xl font-semibold text-dark dark:text-white">Locations</h3>
            <p className="mt-1 text-sm text-dark/70 dark:text-white/70">Choose one or more areas you’re considering. We’ll filter villas based on your selection.</p>
          </div>
          <div className="flex-1 overflow-auto">
            {loading && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pr-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-5 rounded bg-black/5 dark:bg-white/10 animate-pulse" />
                ))}
              </div>
            )}
            {!loading && error && (
              <p className="text-sm text-red-500">{error}</p>
            )}
            {!loading && !error && areas.length === 0 && (
              <p className="text-sm text-dark dark:text-white">No locations available.</p>
            )}
            {!loading && !error && areas.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6 pr-4">
                {areas.map((a) => (
                  <label key={a.id} className="inline-flex items-center gap-2 text-sm text-dark dark:text-white">
                    <input
                      type="checkbox"
                      checked={selected.includes(a.name)}
                      onChange={() => onToggle(a.name)}
                      className="accent-primary"
                    />
                    <span>{a.name}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <button onClick={onClose} className="px-3 py-2 rounded-md border border-dark/10 dark:border-white/15 text-sm text-dark dark:text-white hover:bg-black/5 dark:hover:bg-white/5">Close</button>
            <div className="flex items-center gap-3">
              <button onClick={onClear} className="px-4 py-2 rounded-md border border-dark/10 dark:border-white/15 text-sm text-dark dark:text-white hover:bg-black/5 dark:hover:bg-white/5">Clear Selection</button>
              <button onClick={onConfirm} className="px-5 py-2 rounded-md bg-primary text-white font-semibold hover:bg-dark">Confirm</button>
            </div>
          </div>
        </div>

        {/* Right: map with markers */}
        <div className="relative h-full">
          <GoogleMapWithMarkers
            className="absolute inset-0"
            markers={areas.filter(a => a.lat && a.lng).map(a => ({ lat: a.lat as number, lng: a.lng as number, title: a.name }))}
            center={(() => {
              const areaWithCoords = areas.find(a => a.lat && a.lng);
              return areaWithCoords ? { lat: areaWithCoords.lat as number, lng: areaWithCoords.lng as number } : undefined;
            })()}
            zoom={11}
          />
        </div>
      </div>
    </div>
  );
}


