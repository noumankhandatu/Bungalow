"use client";
import React from "react";
import * as Icons from "lucide-react";

type Amenity = { id: string; name?: string; icon?: string };

const Amenities: React.FC<{ items: Amenity[] }> = ({ items }) => {
  if (!items || items.length === 0) return null;
  const toPascal = (value: string) =>
    value
      .split(/[^a-zA-Z0-9]+/)
      .filter(Boolean)
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join("");

  const getIconComponent = (name?: string): React.ComponentType<{ size?: number; className?: string }> => {
    if (!name) return Icons.Check;
    const overrides: Record<string, keyof typeof Icons> = {
      view: "Eye",
    };
    const key = overrides[name] || (toPascal(name) as keyof typeof Icons);
    const IconComponent = Icons[key as keyof typeof Icons] as React.ComponentType<{ size?: number; className?: string }>;
    return IconComponent || Icons.Check;
  };

  return (
    <div className="py-8 mt-8 border-t border-dark/5 dark:border-white/15">
      <h3 className='text-xl font-medium'>What this property offers</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 mt-5 gap-6">
        {items.map((a) => {
          const LucideIcon = getIconComponent(a.icon);
          return (
            <div key={a.id} className="flex items-center gap-2.5">
              <LucideIcon size={24} className="text-dark dark:text-white" />
              <p className='text-base dark:text-white text-dark'>{a.name}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Amenities;


