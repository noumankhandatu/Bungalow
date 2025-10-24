"use client";
import React from "react";
import DynamicPropertyCard from "@/components/Home/Properties/Card/DynamicPropertyCard";
import { SimplifiedProperty } from "@/../utils/apis/properties";

type PropertyGridProps = {
  items: SimplifiedProperty[];
  gridRef?: React.RefObject<HTMLDivElement | null>;
};

const PropertyGrid: React.FC<PropertyGridProps> = ({ items, gridRef }) => {
  return (
    <div
      ref={gridRef}
      className="grid grid-cols-1 gap-3 items-stretch max-w-4xl mx-auto"
    >
      {items.map((item) => (
        <div key={item.id} className="h-full">
          <DynamicPropertyCard item={item} />
        </div>
      ))}
    </div>
  );
};

export default PropertyGrid;
