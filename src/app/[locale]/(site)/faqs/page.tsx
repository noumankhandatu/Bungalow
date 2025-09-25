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

const faqs = [
  {
    question: "How do I make a booking request?",
    answer:
      "You can submit a booking request directly on a property page using the booking card. We’ll confirm availability and follow up with next steps.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept major credit/debit cards and bank transfers. For high‑value stays, split payments can be arranged upon request.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Cancellation terms vary by property. Before you book, review the policy on the property page. Your confirmation email will also include the specific terms.",
  },
  {
    question: "Do you offer concierge services?",
    answer:
      "Yes. From airport transfers and private chefs to curated local experiences, our concierge team can tailor your stay. Visit the concierge page to learn more.",
  },
  {
    question: "Is my personal information secure?",
    answer:
      "We take privacy seriously and follow industry best practices to protect your data. See our Privacy Policy for full details.",
  },
];

export default function FAQsPage() {
  return (
    <main>
      <ConciergeHero
        title="Frequently Asked Questions"
        subtitle="Find quick answers to help you plan your stay with confidence—everything you need to know, all in one place."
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
