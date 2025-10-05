import FAQ from "@/components/Home/FAQs";
import GetInTouch from "@/components/Home/GetInTouch";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import ConciergeHero from "@/components/Concierge/Hero";
import { useTranslations } from 'next-intl';


export default function FAQsPage() {
  const t = useTranslations('FAQ');
  const faqs = [
    {
      question: t("HowDoI"),
      answer:
        t("Answer1"),
    },
    {
      question: t("WhatPayment"),
      answer:
      t("Answer2"),
    },
    {
      question:  t("WhatIs"),
      answer:
      t("Answer3"),
    },
    {
      question:  t("DoYouOffer"),
      answer:
      t("Answer4"),
    },
    {
      question: t("IsMyPersonal"),
      answer:
      t("Answer5"),
    },
  ];
  
  return (
    <main>
      <ConciergeHero
        title={t("FAq")}
        subtitle={t("FindQuick")}
        backgroundImage="https://villa-carmen.nyc3.cdn.digitaloceanspaces.com/villa-carmen/images/2025/09/21/63c08583-856e-4990-8fd7-ebed9100d71f.jpg"
        alt="Ocean cliffs in St. Barts"
      />
      <section className="py-6 md:py-12">
        <div className="container mx-auto max-w-8xl px-5">
          <Accordion
            type="single"
            collapsible
            className="w-full flex flex-col gap-4"
          >
            {faqs.map((faq, idx) => (
              <AccordionItem
                value={`q${idx + 1}`}
                key={faq.question}
                className="rounded-xl border border-dark/10 dark:border-white/10 bg-white dark:bg-dark/40 shadow-sm overflow-hidden"
              >
                <AccordionTrigger className="px-6 py-5 hover:bg-dark/5 dark:hover:bg-white/10 rounded-none">
                  <span className="flex items-start gap-3">
                    <HelpCircle className="size-5 text-dark/60 dark:text-white/70 mt-0.5" />
                    <span className="text-left">{faq.question}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      <FAQ />

      <GetInTouch />
    </main>
  );
}
