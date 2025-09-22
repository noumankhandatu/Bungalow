"use client";
import React from "react";

// Only define each component once and export them
export const SkeletonCard: React.FC = () => {
  return (
    <div className="animate-pulse rounded-2xl overflow-hidden border border-dark/10 dark:border-white/10">
      <div className="aspect-[4/3] bg-black/5 dark:bg-white/5" />
      <div className="p-4 space-y-3">
        <div className="h-5 w-3/4 bg-black/5 dark:bg-white/5 rounded" />
        <div className="h-4 w-1/2 bg-black/5 dark:bg-white/5 rounded" />
        <div className="h-10 w-full bg-black/5 dark:bg-white/5 rounded" />
      </div>
    </div>
  );
};

export const SkeletonRow: React.FC = () => {
  return (
    <div className="animate-pulse grid grid-cols-1 md:grid-cols-[200px,1fr] gap-4 items-center border border-dark/10 dark:border-white/10 rounded-2xl overflow-hidden">
      <div className="aspect-[4/3] md:aspect-[4/3] bg-black/5 dark:bg-white/5 w-full" />
      <div className="p-4 space-y-3 w-full">
        <div className="h-5 w-2/3 bg-black/5 dark:bg-white/5 rounded" />
        <div className="h-4 w-1/3 bg-black/5 dark:bg-white/5 rounded" />
        <div className="h-10 w-full bg-black/5 dark:bg-white/5 rounded" />
      </div>
    </div>
  );
};

// Remove duplicate and conflicting component declarations and exports
// Remove default export to avoid confusion
