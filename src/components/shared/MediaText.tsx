"use client";

import Image from "next/image";
import React from "react";

interface MediaTextProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  accentColorClass?: string; // tailwind class for accent block bg, e.g. bg-primary
  reverse?: boolean; // if true, image on right
}

export default function MediaText({
  imageSrc,
  imageAlt,
  title,
  description,
  reverse = false,
}: MediaTextProps) {
  return (
    <section className="container max-w-8xl mx-auto px-5 2xl:px-0 py-16 md:py-24">
      <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${reverse ? "lg:[&>div:first-child]:order-2" : ""}`}>
        <div className="relative">
          <div className="relative">
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={500}
              height={500}
              className="relative z-10 w-full h-auto object-cover"
            />
          </div>
        </div>
        <div>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-dark dark:text-white mb-6">
            {title}
          </h2>
          <p className="text-dark/70 dark:text-white/70 leading-7">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}


