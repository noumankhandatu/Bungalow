import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import SectionIntro from "@/components/shared/SectionIntro";

export default function FAQsPage() {
  return (
    <main>
      <SectionIntro
        eyebrow="Support"
        headingLines={["Frequently", "Asked Questions"]}
        description="Find quick answers about booking, payments, cancellations, and our concierge services."
        showBirds
      />

      <section className="py-6 md:py-10">
        <div className="container mx-auto max-w-4xl px-5">
          <Accordion
            type="single"
            collapsible
            className="w-full divide-y divide-dark/10 dark:divide-white/10 rounded-xl overflow-hidden"
          >
            <AccordionItem value="q1">
              <AccordionTrigger>
                How do I make a booking request?
              </AccordionTrigger>
              <AccordionContent>
                You can submit a booking request directly on a property page
                using the booking card. We’ll confirm availability and follow up
                with next steps.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q2">
              <AccordionTrigger>
                What payment methods do you accept?
              </AccordionTrigger>
              <AccordionContent>
                We accept major credit/debit cards and bank transfers. For
                high‑value stays, split payments can be arranged upon request.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q3">
              <AccordionTrigger>
                What is your cancellation policy?
              </AccordionTrigger>
              <AccordionContent>
                Cancellation terms vary by property. Before you book, review the
                policy on the property page. Your confirmation email will also
                include the specific terms.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q4">
              <AccordionTrigger>
                Do you offer concierge services?
              </AccordionTrigger>
              <AccordionContent>
                Yes. From airport transfers and private chefs to curated local
                experiences, our concierge team can tailor your stay. Visit the
                concierge page to learn more.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q5">
              <AccordionTrigger>
                Is my personal information secure?
              </AccordionTrigger>
              <AccordionContent>
                We take privacy seriously and follow industry best practices to
                protect your data. See our Privacy Policy for full details.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </main>
  );
}
