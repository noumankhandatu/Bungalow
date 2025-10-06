"use client";

import React from "react";
import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroFilter from "./HeroFilter";

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen">
      <HeroBackground />
      <HeroContent />
      <HeroFilter />
    </section>
  );
};

export default Hero;
