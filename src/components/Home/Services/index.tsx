import React from "react";
import SectionIntro from "@/components/shared/SectionIntro";

const Services: React.FC = () => {
  return (
    <SectionIntro
      eyebrow="Immerse yourself in Le Barth Villas"
      headingLines={["Explore our artful private", "villa Collection"]}
      description={
        "Inspired by the very essence of sunny St. Barts, our private villa collection is a careful selection of privileged locations, exquisitely designed spaces, and scenic landscapes all around – a testament to our unwavering commitment to exceed expectations at all times, always blending a delightfully curated atmosphere with first-class service. With Le Barth Villas handpicked private villa collection, you’ll be welcome to your Home away from Home."
      }
      showBirds
      showDonut
    />
  );
};

export default Services;
