import Image from "next/image";
import React from "react";

const Services: React.FC = () => {
  return (
    <section className="relative py-16 md:py-24">
      {/* Image positioned absolutely at the top right */}
      <div className="absolute top-0 right-30 z-10 pointer-events-none">
        <Image
          src="/all/birds.png"
          alt="services"
          width={260}
          height={170}
          className="object-contain"
          priority
        />
      </div>
      <div className="container max-w-6xl mx-auto px-5 text-center relative z-20">
        <h5 className="text-sm md:text-base font-medium text-dark/70 dark:text-white/70">
          Immerse yourself in Le Barth Villas
        </h5>
        <h2 className="mt-6 mb-6 font-semibold text-dark dark:text-white leading-[1.15] heading-2 sm:heading-1">
          <span className='block text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-[-0.02em] font-["Playfair_Display",serif]'>
            Explore our artful private
          </span>
          <span className='block mt-4 text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-[-0.02em] font-["Playfair_Display",serif]'>
            villa Collection
          </span>
        </h2>
        <p className="mx-auto max-w-3xl text-[13px] md:text-sm leading-6 text-dark/70 dark:text-white/70">
          Inspired by the very essence of sunny St. Barts, our private villa collection is a careful selection of privileged
          locations, exquisitely designed spaces, and scenic landscapes all around – a testament to our unwavering
          commitment to exceed expectations at all times, always blending a delightfully curated atmosphere with first-class service.
          With Le Barth Villas handpicked private villa collection, you’ll be welcome to your Home away from Home.
        </p>
      </div>
    </section>
  );
};

export default Services;
