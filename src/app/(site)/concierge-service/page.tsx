import ConciergeHero from "@/components/Concierge/Hero";
import MediaText from "@/components/shared/MediaText";
import TailoredExperiences from "@/components/Concierge/TailoredExperiences";
import GetInTouch from "@/components/Home/GetInTouch";
import FAQ from "@/components/Home/FAQs";

export default function ConciergeServicePage() {
  return (
    <main>
      <ConciergeHero
        title="Your Dedicated Concierge"
        subtitle="Seamless stays, thoughtful details, and experiences tailored around you."
        backgroundImage="https://villa-carmen.nyc3.cdn.digitaloceanspaces.com/villa-carmen/images/2025/09/21/02d5c93a-e223-4f6f-851d-e589cdfb482b.jpg"
        alt="Ocean cliffs in St. Barts"
      />

      <MediaText
        imageSrc="https://villa-carmen.nyc3.cdn.digitaloceanspaces.com/loumag-vitet-apartment/images/2025/09/21/7c749445-d512-4434-bbc2-1de9940914e8.jpg"
        imageAlt="Concierge team"
        title="Additional Equipment & Pre-Arrival Setup"
        description="From pool floats and beach gear to baby essentials and fitness equipment, tell us what you need and we’ll have it ready when you arrive. Share your preferences with your concierge and we’ll arrange everything in advance."
      />
      <TailoredExperiences />
      <GetInTouch />
      <FAQ />
    </main>
  );
}
