import HeroSub from "@/components/shared/HeroSub";
import PropertiesListing from "@/components/Properties/PropertyList";
import React from "react";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Property List | Carmen",
};

const page = () => {
  return (
    <>
      <HeroSub
        title="Luxury Redefined"
        description="Step into inspiring spaces where elegance meets comfort—exclusive villas crafted for the way you live."
        badge="Properties"
      />
      <PropertiesListing />
    </>
  );
};

export default page;
