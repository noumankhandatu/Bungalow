import HeroSub from "@/components/shared/HeroSub";
import PropertiesListing from "@/components/Properties/PropertyList";
import { getTranslations } from "next-intl/server";
import React, { Suspense } from "react";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Property List | Carmen",
};

const page = async () => {
  const t = await getTranslations("AllProperties");
  return (
    <>
      <HeroSub
        title={t("LuxuryRedefined")}
        description={t("StepInto")}
        badge={t("PropertyLocations")}
      />
      <Suspense fallback={null}>
        <PropertiesListing />
      </Suspense>
    </>
  );
};

export default page;
