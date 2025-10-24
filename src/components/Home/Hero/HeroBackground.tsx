import React from "react";
import Image from "next/image";

const HERO_BG_IMAGE =
  "https://le-bungalow.nyc3.cdn.digitaloceanspaces.com/bungalow/images/2025/10/22/6372cbec-0e74-4949-934d-80b7abf96361.jpg";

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
