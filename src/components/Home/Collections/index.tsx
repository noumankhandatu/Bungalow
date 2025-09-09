"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Collections() {
  return (
    <section className="mx-auto max-w-[var(--spacing-8xl)] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr]  items-center">
        {/* grid 1 */}
        <div className="order-1 lg:order-1">
          <h6 className="text-muted uppercase tracking-[0.14em] text-[12px] mb-3">
            Collections
          </h6>
          <h2 className="heading-3 sm:heading-2 mb-6 text-dark dark:text-white">
            Explore best properties
            <br className="hidden sm:block" /> with expert services.
          </h2>
          <p className="text-slate/90 dark:text-white/80 max-w-[46ch] mb-8">
            Découvrez nos collections de villas avec nos 460 biens à louer à
            St-Barths ! Que vous recherchiez une villa typique au charme
            caribéen, une propriété au luxe raffiné, une villa d&apos;exception, un
            appartement bien placé ou un complexe de villas pour accueillir un
            grand groupe, nos collections de biens à louer vous permettront de
            découvrir le lieu rêvé pour votre séjour à St-Barths.
          </p>
          <Button className="bg-primary hover:bg-primary/90 text-white rounded-none px-5 h-10">
            View properties
          </Button>
        </div>
      {/* grid 2 */}
        <div className="order-1 lg:order-2 ">
          {/* birds */}
          <Image
            src={"/all/collectionbg.png"}
            alt="birds"
            width={2000}
            height={2000}
          />
        </div>
      </div>

      {/* Cards */}
      <div className="mt-12 grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {collectionCards.map((card) => (
          <CollectionCard key={card.title} {...card} />)
        )}
      </div>
    </section>
  );
}

type Card = {
  image: string;
  title: string;
  price: string;
  description: string;
}

const collectionCards: Card[] = [
  {
    image: "/images/featuredproperty/image-4.jpg",
    title: "PREMIUM COLLECTION",
    price: "0-20K$/sem",
    description:
      "Experience luxury living at modern luxe villa, located at 20 s aurora ave, miami. priced at $1,650,500, this 560 ft² smart home offers 4 bedrooms, 3 bathrooms, and spacious living areas. enjoy energy efficiency.",
  },
  {
    image: "/images/featuredproperty/image-2.jpg",
    title: "PRIVILEGE COLLECTION",
    price: "$20K - $50K/wk",
    description:
      "Experience luxury living at modern luxe villa, located at 20 s aurora ave, miami. priced at $1,650,500, this 560 ft² smart home offers 4 bedrooms, 3 bathrooms, and spacious living areas. enjoy energy efficiency.",
  },
  {
    image: "/images/featuredproperty/image-3.jpg",
    title: "PRESTIGE COLLECTION",
    price: "+$50K/sem",
    description:
      "Experience luxury living at modern luxe villa, located at 20 s aurora ave, miami. priced at $1,650,500, this 560 ft² smart home offers 4 bedrooms, 3 bathrooms, and spacious living areas. enjoy energy efficiency.",
  },
]

function CollectionCard({ image, title, price, description }: Card) {
  return (
    <article className="bg-white dark:bg-dark/40 rounded-[10px] shadow-[var(--shadow-3xl)] overflow-hidden border border-black/5 dark:border-white/10">
      <div className="relative w-full h-[180px] sm:h-[200px]">
        <Image src={image} alt={title} fill className="object-cover" sizes="(min-width: 1024px) 380px, 100vw" />
      </div>
      <div className="p-4 sm:p-5">
        <h5 className="text-[18px] sm:text-[20px] font-semibold tracking-[0.02em] text-dark dark:text-white mb-1">{title}</h5>
        <p className="text-muted text-[12px] mb-3">{price}</p>
        <p className="text-dark/80 dark:text-white/80 text-[13px] leading-[1.5]">
          {description}
        </p>
      </div>
    </article>
  )
}
