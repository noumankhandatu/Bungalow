/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { Icon } from "@iconify/react";

type Props = {
  viewMode: "grid" | "list";
  onChangeView: (mode: "grid" | "list") => void;
  pageSize: number;
  onChangePageSize: (size: number) => void;
  showMap: boolean;
  onToggleMap: () => void;
};

const Controls: React.FC<Props> = ({
  viewMode,
  onChangeView,
  pageSize,
  onChangePageSize,
  showMap,
  onToggleMap,
}) => {
  return (
    <div className="flex items-center justify-end gap-3 mb-6">
      {/* <div>
        <select
          value={pageSize}
          onChange={(e) => onChangePageSize(Number(e.target.value))}
          className='h-9 rounded-full border border-dark/10 dark:border-white/20 bg-transparent px-3 text-sm text-dark dark:text-white focus:outline-none'
        >
          {[6,9,12].map((n) => (
            <option key={n} value={n} className='text-dark'>
              Show {n}
            </option>
          ))}
        </select>
      </div> */}
      <div className="flex items-center gap-2">
        {/* <button
          aria-label={showMap ? "Hide map" : "Show map"}
          className={`size-9 rounded-full border border-dark/10 dark:border-white/20 flex items-center justify-center ${
            showMap
              ? "bg-primary/10 text-primary"
              : "hover:bg-black/5 dark:hover:bg-white/5"
          }`}
          onClick={onToggleMap}
          title={showMap ? "Hide map" : "Show map"}
        >
          <Icon
            icon={showMap ? "ph:map-trifold" : "ph:map-trifold"}
            width={18}
            height={18}
          />
        </button> */}
        <button
          aria-label="Grid view"
          className={`size-9 rounded-full border border-dark/10 dark:border-white/20 flex items-center justify-center ${
            viewMode === "grid"
              ? "bg-primary/10 text-primary"
              : "hover:bg-black/5 dark:hover:bg-white/5"
          }`}
          onClick={() => onChangeView("grid")}
        >
          <Icon icon="ph:squares-four" width={18} height={18} />
        </button>
        <button
          aria-label="List view"
          className={`size-9 rounded-full border border-dark/10 dark:border-white/20 flex items-center justify-center ${
            viewMode === "list"
              ? "bg-primary/10 text-primary"
              : "hover:bg-black/5 dark:hover:bg-white/5"
          }`}
          onClick={() => onChangeView("list")}
        >
          <Icon icon="ph:list-bullets" width={18} height={18} />
        </button>
      </div>
    </div>
  );
};

export default Controls;
