import React from "react";
import Image from "next/image";

const HERO_BG_IMAGE =
  "https://villa-carmen.nyc3.cdn.digitaloceanspaces.com/villa-carmen/images/2025/09/21/8809caaf-ad56-44f1-b573-1e36a799f04c.jpg";

interface HeroBackgroundProps {
  alt?: string;
}

const HeroBackground: React.FC<HeroBackgroundProps> = ({
  alt = "Villa Avanti",
}) => {
  return (
    <div className="absolute inset-0 w-full h-full z-0">
      <Image
        src={HERO_BG_IMAGE}
        alt={alt}
        fill
        priority
        className="object-cover object-center w-full h-full"
        sizes="100vw"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40 pointer-events-none" />
    </div>
  );
};

export default HeroBackground;
