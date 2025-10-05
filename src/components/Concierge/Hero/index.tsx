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
    <section className="relative min-h-[60vh] flex items-center">
      <Image
        src={backgroundImage}
        alt={alt}
        fill
        priority
        className="object-cover object-center brightness-75"
      />

      {/* Black overlay */}
      <div className="absolute inset-0 bg-black opacity-50 z-0 pointer-events-none" />

      <div className="relative z-10 container max-w-8xl mx-auto px-5 2xl:px-0 pt-36 md:pt-52 pb-16 md:pb-24">
        <div className="text-white text-center max-w-5xl mx-auto">
          <h1
            className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight w"
            style={{ color: "white" }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className="mt-4 text-white/85 text-base md:text-lg w"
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
