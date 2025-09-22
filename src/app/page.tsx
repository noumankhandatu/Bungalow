// import FeaturedProperty from '@/components/Home/FeaturedProperty'
import Hero from "@/components/Home/Hero";
import Properties from "@/components/Home/Properties";
import PopularAreas from "@/components/Home/PopularAreas";
// import Testimonial from "@/components/Home/Testimonial";
import GetInTouch from "@/components/Home/GetInTouch";
import FAQ from "@/components/Home/FAQs";

export default function Home() {
  return (
    <main>
      <Hero />
      <Properties />
      <PopularAreas />
      {/* <FeaturedProperty /> */}
      {/* <Testimonial /> */}
      <GetInTouch />
      <FAQ />
    </main>
  );
}
