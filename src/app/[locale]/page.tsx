// import FeaturedProperty from '@/components/Home/FeaturedProperty'
import Hero from "@/components/Home/Hero";
import Properties from "@/components/Home/Properties";
import PopularAreas from "@/components/Home/PopularAreas";
// import Testimonial from "@/components/Home/Testimonial";
import GetInTouch from "@/components/Home/GetInTouch";
import FAQ from "@/components/Home/FAQs";
import Categories from "@/components/Home/Categories";
import FeaturedProperty from "@/components/Home/FeaturedProperty";
import Testing from "./testing";

export default function Home() {
  return (
    <main>
      {/* <Testing /> */}
      <Hero />
      <Properties />
      <PopularAreas />
      <Categories />
      <FeaturedProperty />
      {/* <FeaturedProperty /> */}
      {/* <Testimonial /> */}
      <GetInTouch />
      <FAQ />
    </main>
  );
}
