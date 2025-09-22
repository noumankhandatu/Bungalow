import { Icon } from "@iconify/react";
import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ: React.FC = () => {
  return (
    <section id="faqs" className="py-24">
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Image Grid */}
          <div className="lg:mx-0 mx-auto flex items-center h-full">
            <div className="grid grid-cols-2 grid-rows-2 gap-4 mx-auto">
              <div className="row-span-1 col-span-1 rounded-[12px] overflow-hidden shadow-lg">
                <Image
                  src="https://villa-carmen.nyc3.cdn.digitaloceanspaces.com/loumag-vitet-apartment/images/2025/09/21/df081ba6-6a99-4e69-990a-f7700163a057.jpg"
                  alt="Modern villa exterior"
                  width={260}
                  height={180}
                  className="object-cover w-full h-full"
                  unoptimized={true}
                  priority
                />
              </div>
              <div className="row-span-2 col-span-1 rounded-[12px] overflow-hidden shadow-lg">
                <Image
                  src="https://villa-carmen.nyc3.cdn.digitaloceanspaces.com/loumag-vitet-apartment/images/2025/09/21/ca274b32-1f57-4ca2-968e-97b22b598143.jpg"
                  alt="Dining room with city view"
                  width={260}
                  height={480}
                  className="object-cover w-full h-full"
                  unoptimized={true}
                  priority
                />
              </div>
              <div className="row-span-1 col-span-1 rounded-[12px] overflow-hidden shadow-lg">
                <Image
                  src="https://villa-carmen.nyc3.cdn.digitaloceanspaces.com/loumag-vitet-apartment/images/2025/09/21/289ea8e3-ca41-47e6-a08c-9831e9f6d77d.jpg"
                  alt="Bright living room"
                  width={260}
                  height={180}
                  className="object-cover w-full h-full"
                  unoptimized={true}
                  priority
                />
              </div>
            </div>
          </div>
          {/* FAQ Content */}
          <div className="lg:px-12 flex flex-col justify-center">
            <h2 className="lg:text-52 text-40 leading-[1.2] font-medium text-dark dark:text-white mb-4">
              Everything about Carmen homes
            </h2>
            <p className="text-dark/50 dark:text-white/50 pr-0 lg:pr-20 mb-6">
              We know that buying, selling, or investing in real estate can be
              overwhelming. Here are some frequently asked questions to help
              guide you through the process
            </p>
            <div className="my-8">
              <Accordion
                type="single"
                defaultValue="item-1"
                collapsible
                className="w-full flex flex-col gap-4"
              >
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    1. Can I personalize my Carmen home?
                  </AccordionTrigger>
                  <AccordionContent>
                    Discover a diverse range of premium properties, from
                    luxurious apartments to spacious villas, tailored to your
                    needs.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>
                    2. Where can I find Carmen homes?
                  </AccordionTrigger>
                  <AccordionContent>
                    Discover a diverse range of premium properties, from
                    luxurious apartments to spacious villas, tailored to your
                    needs.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>
                    3. What steps to buy a Carmen?
                  </AccordionTrigger>
                  <AccordionContent>
                    Discover a diverse range of premium properties, from
                    luxurious apartments to spacious villas, tailored to your
                    needs.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
