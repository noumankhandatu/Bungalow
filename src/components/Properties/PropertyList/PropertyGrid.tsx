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
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-3 items-stretch"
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
