"use client";

import Image from "next/image";
import React from "react";

interface ConciergeHeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  alt?: string;
}

export default function ConciergeHero({
  title,
  subtitle,
  backgroundImage = "/all/concerge-bg.svg",
  alt = "Hero background",
}: ConciergeHeroProps) {
  return (
    <section className="relative min-h-[50vh] sm:min-h-[60vh] md:min-h-[70vh] flex items-center">
      <Image
        src={backgroundImage}
        alt={alt}
        fill
        priority
        className="object-cover object-center brightness-75"
      />

      {/* Black overlay */}
      <div className="absolute inset-0 bg-black opacity-50 z-0 pointer-events-none" />

      <div className="relative z-10 container max-w-8xl mx-auto px-4 sm:px-5 2xl:px-0 pt-24 sm:pt-36 md:pt-52 pb-12 sm:pb-16 md:pb-24">
        <div className="text-white text-center max-w-5xl mx-auto">
          <h1
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight"
            style={{ color: "white" }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className="mt-3 sm:mt-4 text-white/85 text-sm sm:text-base md:text-lg px-4 sm:px-0"
              style={{ color: "white" }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
