"use client";
import React from "react";
import ListPropertyRow from "@/components/Home/Properties/Card/ListPropertyRow";
import { SimplifiedProperty } from "@/../utils/apis/properties";

type PropertyListViewProps = {
  items: SimplifiedProperty[];
  listRef?: React.RefObject<HTMLDivElement | null>;
};

const PropertyListView: React.FC<PropertyListViewProps> = ({ items, listRef }) => {
  return (
    <div ref={listRef} className="grid grid-cols-1 gap-8">
      {items.map((item) => (
        <ListPropertyRow key={item.id} item={item} />
      ))}
    </div>
  );
};

export default PropertyListView;


