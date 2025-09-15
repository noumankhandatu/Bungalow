"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

type Card = {
  src: string;
  alt: string;
  title: string;
  description: string;
};

const cards: Card[] = [
  {
    src: "/all/r3.PNG",
    alt: "Sea experience",
    title: "Sea",
    description:
      "Your concierge will arrange seamless port or airport welcomes and private transfers to your villa.",
  },
  {
    src: "/all/r4.png",
    alt: "Villa driveway",
    title: "Villa Arrival",
    description:
      "From pre-stocking to curated amenities, arrive to everything perfectly prepared for you.",
  },
  {
    src: "/all/r5.png",
    alt: "Beach restaurant",
    title: "Dining",
    description:
      "We’ll secure the best tables, beach clubs and sunset spots—no hassle, just enjoy.",
  },
];

export default function TailoredExperiences() {
  return (
    <section className="container max-w-8xl mx-auto px-5 2xl:px-0 py-20">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-dark dark:text-white">
          Tailored Experiences
        </h2>
        <p className="mt-3 text-dark/70 dark:text-white/70">
          Indulge in a collection of bespoke experiences curated exclusively for
          you. Every detail is designed to align with your desires and elevate
          your stay.
        </p>
      </div>

      <div className="relative">
        <Carousel
          opts={{ align: "start", loop: false }}
          className="w-full"
        >
          <CarouselContent className="gap-6">
            {cards.map((card, idx) => (
              <CarouselItem key={idx} className="basis-full md:basis-1/2 lg:basis-1/3">
                <div className="group relative overflow-hidden">
                  <Image
                    src={card.src}
                    alt={card.alt}
                    width={720}
                    height={900}
                    className="w-full h-[440px] object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/70 to-transparent text-white">
                    <h3 className="text-lg font-semibold w">{card.title}</h3>
                    <p className="text-sm text-white/80 w">
                      {card.description}
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="bg-[#7A2D31] text-white border-0 hover:bg-[#5d2124]" />
          <CarouselNext className="bg-[#7A2D31] text-white border-0 hover:bg-[#5d2124]" />
        </Carousel>
      </div>
    </section>
  );
}


