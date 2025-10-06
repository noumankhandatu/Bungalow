import React from "react";
import Image from "next/image";

const HERO_BG_IMAGE = "/img/homebg.svg";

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
      {/* Single dark overlay for both light and dark mode */}
      <div className="absolute" />
    </div>
  );
};

export default HeroBackground;
