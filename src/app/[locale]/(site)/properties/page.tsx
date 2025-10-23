"use client";

import HeroSub from "@/components/shared/HeroSub";
import PropertiesListing from "@/components/Properties/PropertyList";
import { useTranslations } from "next-intl";
import React from "react";

const Page = () => {
  const t = useTranslations("AllProperties");
  return (
    <>
      <HeroSub
        title={t("LuxuryRedefined")}
        description={t("StepInto")}
        badge={t("PropertyLocations")}
      />
      <PropertiesListing />
    </>
  );
};

export default Page;
