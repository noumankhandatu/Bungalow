import Image from "next/image";
import React from "react";

const ConciergeTeaser: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-sm font-semibold text-dark/70 dark:text-white/70">Pre-Arrival concierge Services</p>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-dark dark:text-white tracking-tight">
            Pre-Arrival Concierge
          </h2>
          <p className="mt-4 max-w-md text-[13px] md:text-sm leading-6 text-dark/70 dark:text-white/70">
            From the moment you book the villa of your dreams, your personal concierge will contact you right away and be already hard at work to ensure everything is exactly as you prefer, and exactly as you deserve.
          </p>
        </div>

        <div className="relative w-full max-w-xl lg:ml-auto">
          <Image src="/all/r2.PNG" alt="" width={600} height={600} className="w-auto h-auto object-cover" />

          <div className="pointer-events-none absolute -bottom-4 right-0 z-0 h-40 w-40 rounded-full border-2 border-dark/30 dark:border-white/30" />
        </div>
      </div>
    </section>
  );
};

export default ConciergeTeaser;


