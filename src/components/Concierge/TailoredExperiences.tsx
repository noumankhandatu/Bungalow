"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useTranslations } from "next-intl";

type Card = {
  src: string;
  alt: string;
  title: string;
  description: string;
};

const cards: Card[] = [
  {
    src: "https://villa-carmen.nyc3.cdn.digitaloceanspaces.com/villa-carmen/images/2025/09/21/10de50c2-49b5-4816-8ddc-9b2e96e6c9d2.jpg",
    alt: "Airport transfer to villa",
    title: "Arrival & Transfers",
    description:
      "Seamless airport greetings and private transfers arranged to your door—relax from the first moment.",
  },
  {
    src: "https://villa-carmen.nyc3.cdn.digitaloceanspaces.com/villa-carmen/images/2025/09/21/63c08583-856e-4990-8fd7-ebed9100d71f.jpg",
    alt: "Villa prepared for guests",
    title: "Villa Readiness",
    description:
      "Groceries pre-stocked, amenities curated, and every detail set to your preferences before you arrive.",
  },
  {
    src: "https://villa-carmen.nyc3.cdn.digitaloceanspaces.com/villa-carmen/images/2025/09/21/8809caaf-ad56-44f1-b573-1e36a799f04c.jpg",
    alt: "Dining by the beach",
    title: "Dining & Reservations",
    description:
      "From hard-to-get tables to sunset spots, we handle the bookings so you can simply enjoy.",
  },
];

export default function TailoredExperiences() {
  const t = useTranslations("PrivacyPolicy");
  return (
    <section className="container max-w-8xl mx-auto px-5 2xl:px-0 py-20">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-dark dark:text-white">
          {t("Warm")}
        </h2>
        <p className="mt-3 text-dark/70 dark:text-white/70">
          {t("FromyourFirst")} <br />
          {t("ToFeel")}
        </p>
      </div>

      <div className="relative overflow-hidden">
        <Carousel opts={{ align: "start", loop: false }} className="w-full">
          <CarouselContent className="gap-6">
            {cards.map((card, idx) => (
              <CarouselItem
                key={idx}
                className="basis-full md:basis-1/2 lg:basis-1/3"
              >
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
          <CarouselPrevious className="bg-[#ff3b59] text-white border-0 hover:bg-[#ff3b59]" />
          <CarouselNext className="bg-[#ff3b59] text-white border-0 hover:bg-[#ff3b59]" />
        </Carousel>
      </div>
    </section>
  );
}
