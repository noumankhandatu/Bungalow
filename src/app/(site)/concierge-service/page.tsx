import ConciergeHero from "@/components/Concierge/Hero";
import CategoriesCarousel from "@/components/Home/CategoriesCarousel";
import ConciergeTeaser from "@/components/Home/ConciergeTeaser";
import SectionIntro from "@/components/shared/SectionIntro";
import MediaText from "@/components/shared/MediaText";
import TailoredExperiences from "@/components/Concierge/TailoredExperiences";
import GetInTouch from "@/components/Home/GetInTouch";
import FAQ from "@/components/Home/FAQs";

export default function ConciergeServicePage() {
  return (
    <main>
      <ConciergeHero
        title="Your Dedicated St. Barts Concierge"
        subtitle="More than a service — a way of life, inspired by the rhythm of the island."
        backgroundImage="/all/concerge-bg.svg"
        alt="Ocean cliffs in St. Barts"
      />
      <SectionIntro
        eyebrow="EXPLORE THE MANY THINGS TO DO IN ST. BARTS"
        headingLines={["DISCOVER OUR", "CONCIERGE Services"]}
        description={
          "From the moment you reserve your villa and throughout your entire stay on our sunny island, our personal concierge will be your Caribbean best friend, always ready with ideas, suggestions, and plans, available 24 hours a day, 7 days a week to ensure an unforgettable experience. From exquisite gastronomic escapades through scenic views of the island from your private villa, all the way over to a shopping spree, and more – trust our local expertise, and we will be sure to deliver the true St. Barts experience. Schedule an itinerary full of adventure and explore all the iconic places our island has to offer, find the perfect vehicle to rent and drive around, book a table in your favorite restaurant… let our dedicated team do their magic!"
        }
        showBirds
        showDonut
      />
      <CategoriesCarousel />
      <ConciergeTeaser />
      <MediaText
        imageSrc="/all/r1.PNG"
        imageAlt="Concierge team"
        title="Additional Equipments"
        description="Pool equipment, beach accessories, baby must-haves, and more. Let our pre-arrival concierge know everything you may need and see that it is all taken care of before you even set foot in sunny St. Barts. Contact your private concierge to let them know what to book and make available for you."
      />
      <TailoredExperiences />
      <GetInTouch />
      <FAQ />
    </main>
  );
}
