"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLocale } from "next-intl";

const FAQ: React.FC = () => {
  const locale = useLocale();
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAllFaqs, setShowAllFaqs] = useState(false);

  // English and French FAQ entries
  const faqs = [
    {
      question: {
        en: "🏠 Can I rent both accommodations at the same time?",
        fr: "🏠 Puis-je louer les deux hébergements en même temps ?",
      },
      answer: {
        en: "Yes, it is possible to rent both the apartment and the villa simultaneously to accommodate up to 10 guests. This is the perfect option for families or groups of friends who wish to stay together while maintaining their privacy.",
        fr: "Oui, il est possible de louer à la fois l'appartement et la villa simultanément pour accueillir jusqu'à 10 personnes. C'est l'option idéale pour les familles ou les groupes d'amis qui souhaitent séjourner ensemble tout en préservant leur intimité.",
      },
    },
    {
      question: {
        en: "📍 Where is the villa located?",
        fr: "📍 Où se trouve la villa ?",
      },
      answer: {
        en: "The villa is located in the Vitet neighborhood, a quiet and green residential area just 10 minutes from the airport. You'll enjoy a peaceful environment while remaining close to the island's best beaches and shops.",
        fr: "La villa est située dans le quartier de Vitet, un quartier résidentiel calme et verdoyant à seulement 10 minutes de l'aéroport. Vous profiterez d'un environnement paisible tout en restant proche des plus belles plages et commerces de l'île.",
      },
    },
    {
      question: {
        en: "🚗 Is there parking available?",
        fr: "🚗 Y a-t-il un parking disponible ?",
      },
      answer: {
        en: "Yes, the property offers a large private parking area that can accommodate up to 3 cars, ensuring easy and secure access to the villa.",
        fr: "Oui, la propriété dispose d'un grand parking privé pouvant accueillir jusqu'à 3 voitures, assurant un accès facile et sécurisé à la villa.",
      },
    },
    {
      question: {
        en: "🌴 Is the pool heated?",
        fr: "🌴 La piscine est-elle chauffée ?",
      },
      answer: {
        en: "Yes, the pool is heated all year round for your comfort, allowing you to swim and relax at any time of the day and in any season.",
        fr: "Oui, la piscine est chauffée toute l'année pour votre confort, ce qui vous permet de nager et de vous détendre à tout moment de la journée et en toute saison.",
      },
    },
    {
      question: {
        en: "👧 Are children allowed?",
        fr: "👧 Les enfants sont-ils acceptés ?",
      },
      answer: {
        en: "Yes, children over 10 years old are welcome. This policy helps ensure the tranquility of the property and safety around the pool and outdoor areas.",
        fr: "Oui, les enfants de plus de 10 ans sont les bienvenus. Cette politique permet d'assurer la tranquillité de la propriété et la sécurité autour de la piscine et des espaces extérieurs.",
      },
    },
    {
      question: {
        en: "💼 Do you offer concierge services?",
        fr: "💼 Offrez-vous des services de conciergerie ?",
      },
      answer: {
        en: "Yes, I can take care of booking certain services to make your stay even more comfortable — such as babysitting, grocery shopping, massages, or other personalized requests. Feel free to share your needs before your arrival so everything is ready when you check in.",
        fr: "Oui, je peux m'occuper de la réservation de certains services pour rendre votre séjour encore plus confortable — tels que le babysitting, les courses, les massages, ou d'autres demandes personnalisées. N'hésitez pas à partager vos besoins avant votre arrivée afin que tout soit prêt lors de votre enregistrement.",
      },
    },
  ];

  const heading =
    locale === "fr"
      ? "Bienvenue à la Villa Carmen – Votre maison à Vitet, Saint-Barth"
      : "Welcome to Villa Carmen – Your Home in Vitet, St Barts";
  const intro =
    locale === "fr"
      ? "Bienvenue à la Villa Carmen, une villa moderne de 3 chambres nichée dans les paisibles collines de Vitet. Conçue pour les familles et les amis, la villa allie style contemporain et esprit détendu de Saint-Barthélemy.\nProfitez de vastes espaces de vie baignés de lumière naturelle, d'une cuisine entièrement équipée et d'une transition fluide entre l'intérieur et l'extérieur vers une piscine privée chauffée. Chaque chambre offre confort et intimité, rendant chaque séjour à la fois reposant et inspirant.\nLe grand parking privé de la villa peut accueillir jusqu'à trois voitures — idéal pour explorer l'île à votre rythme."
      : "Welcome to Villa Carmen, a modern 3-bedroom villa nestled in the peaceful hills of Vitet. Designed for families and friends, the villa blends contemporary style with the relaxed spirit of Saint Barthélemy.\nEnjoy spacious living areas bathed in natural light, a fully equipped kitchen, and seamless indoor-outdoor flow to a private heated pool. Each bedroom offers comfort and privacy, making every stay both restful and inspiring.\nThe villa's large private parking area accommodates up to three cars — ideal for exploring the island at your own pace.";

  // Create truncated version for read more functionality
  const introTruncated = intro.split("\n")[0]; // Take only the first paragraph
  const buttonText = {
    readMore: locale === "fr" ? "Lire la suite" : "Read More",
    readLess: locale === "fr" ? "Voir moins" : "Read Less",
    showMore:
      locale === "fr" ? "Voir plus de questions" : "Show More Questions",
    showLess:
      locale === "fr" ? "Voir moins de questions" : "Show Less Questions",
  };

  // Show only first 2 FAQs initially, or all if showAllFaqs is true
  const displayedFaqs = showAllFaqs ? faqs : faqs.slice(0, 2);

  return (
    <section id="faqs" className="py-16 sm:py-20 lg:py-24">
      <div className="container max-w-8xl mx-auto px-4 sm:px-6 lg:px-5 2xl:px-0">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {/* Image Grid */}
          <div className="lg:mx-0 mx-auto h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[600px] w-full">
            <div className="grid grid-cols-2 grid-rows-2 gap-3 sm:gap-4 h-full">
              <div className="row-span-1 col-span-1 rounded-[12px] overflow-hidden shadow-lg">
                <Image
                  src="https://villa-carmen.nyc3.cdn.digitaloceanspaces.com/loumag-vitet-apartment/images/2025/09/21/df081ba6-6a99-4e69-990a-f7700163a057.jpg"
                  alt={
                    locale === "fr"
                      ? "Extérieur moderne de villa"
                      : "Modern villa exterior"
                  }
                  width={260}
                  height={180}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 260px"
                  className="object-cover w-full h-full"
                  unoptimized={true}
                  priority
                />
              </div>
              <div className="row-span-2 col-span-1 rounded-[12px] overflow-hidden shadow-lg">
                <Image
                  src="https://villa-carmen.nyc3.cdn.digitaloceanspaces.com/loumag-vitet-apartment/images/2025/09/21/ca274b32-1f57-4ca2-968e-97b22b598143.jpg"
                  alt={
                    locale === "fr"
                      ? "Salle à manger avec vue sur la ville"
                      : "Dining room with city view"
                  }
                  width={260}
                  height={480}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 260px"
                  className="object-cover w-full h-full"
                  unoptimized={true}
                  priority
                />
              </div>
              <div className="row-span-1 col-span-1 rounded-[12px] overflow-hidden shadow-lg">
                <Image
                  src="https://villa-carmen.nyc3.cdn.digitaloceanspaces.com/loumag-vitet-apartment/images/2025/09/21/289ea8e3-ca41-47e6-a08c-9831e9f6d77d.jpg"
                  alt={
                    locale === "fr" ? "Salon lumineux" : "Bright living room"
                  }
                  width={260}
                  height={180}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 260px"
                  className="object-cover w-full h-full"
                  unoptimized={true}
                  priority
                />
              </div>
            </div>
          </div>
          {/* FAQ Content */}
          <div className="lg:px-12 flex flex-col justify-center lg:min-h-[600px]">
            <h2 className="lg:text-52 text-40 leading-[1.2] font-medium text-dark dark:text-white mb-4">
              {" "}
              {heading}
            </h2>
            <div className="pr-0 lg:pr-20 mb-6">
              <p className="text-dark/50 dark:text-white/50 whitespace-pre-line">
                {isExpanded ? intro : introTruncated}
              </p>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-primary hover:text-primary/80 font-medium text-sm mt-2 transition-colors duration-200"
              >
                {isExpanded ? buttonText.readLess : buttonText.readMore}
              </button>
            </div>
            <div className="my-6 sm:my-8">
              <Accordion
                type="single"
                defaultValue="item-1"
                collapsible
                className="w-full flex flex-col gap-3 sm:gap-4"
              >
                {displayedFaqs.map((faq, idx) => (
                  <AccordionItem key={idx} value={`item-${idx + 1}`}>
                    <AccordionTrigger>
                      {faq.question[locale] || faq.question.en}
                    </AccordionTrigger>
                    <AccordionContent>
                      {faq.answer[locale] || faq.answer.en}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
              {faqs.length > 2 && (
                <button
                  onClick={() => setShowAllFaqs(!showAllFaqs)}
                  className="text-primary hover:text-primary/80 font-medium text-sm mt-4 transition-colors duration-200"
                >
                  {showAllFaqs ? buttonText.showLess : buttonText.showMore}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
