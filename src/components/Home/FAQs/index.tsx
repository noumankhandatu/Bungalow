"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLocale } from "next-intl";

const FAQ: React.FC = () => {
  const locale = useLocale();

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
      ? "Questions Fréquemment Posées"
      : "Frequently Asked Questions";
  const intro =
    locale === "fr"
      ? "Trouvez des réponses aux questions les plus courantes concernant votre séjour à la Villa Carmen."
      : "Find answers to the most common questions about your stay at Villa Carmen.";

  return (
    <section id="faqs" className="py-16 sm:py-20 lg:py-24">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* FAQ Content - Centered */}
        <div className="text-center">
          <h2 className="lg:text-5xl text-4xl leading-[1.2] font-bold text-dark dark:text-white mb-6">
            {heading}
          </h2>
          <p className="text-lg text-dark/70 dark:text-white/70 mb-12 max-w-2xl mx-auto">
            {intro}
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion
            type="single"
            defaultValue="item-1"
            collapsible
            className="w-full flex flex-col gap-4"
          >
            {faqs.map((faq, idx) => (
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
        </div>
      </div>
    </section>
  );
};

export default FAQ;
