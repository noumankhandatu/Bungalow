"use client";
import { useEffect, useState } from "react";
import {
  fetchOrganizationContactInfo,
  OrganizationContactInfo,
} from "@/../utils/apis/organization";
import {
  ContactHero,
  ContactIntro,
  ContactSection,
  ContactFeatures,
} from "@/components/ContactUs";
import PopularAreas from "@/components/Home/PopularAreas";
import GoogleMapWithMarkers from "@/components/shared/GoogleMapWithMarkers";
import { useTranslations } from "next-intl";
export default function ContactUs() {
  const [contactInfo, setContactInfo] =
    useState<OrganizationContactInfo | null>(null);
  const t = useTranslations("ContactUS");
  useEffect(() => {
    let mounted = true;
    fetchOrganizationContactInfo()
      .then((data) => {
        if (!mounted) return;
        setContactInfo(data);
      })
      .catch(() => {
        // Silently fail - keep static fallback
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleFormSubmit = async (formData: FormData) => {
    // Add your form submission logic here
    // For example, send to an API endpoint
    console.log("Form submitted:", Object.fromEntries(formData));
  };

  return (
    <main className="">
      <ContactHero />
      <div className="container relative  max-w-8xl mx-auto px-5 2xl:px-0 pt-32 md:pt-44 pb-14 md:pb-28">
        <div className="shadow-xl dark:shadow-white/10 top-[-100px] absolute z-10 bg-white dark:bg-dark p-10 rounded-2xl">
          <ContactFeatures />
          <ContactIntro title={t("contactUs")} subtitle={t("OurTeam")} />
          <ContactSection
            contactInfo={contactInfo}
            onFormSubmit={handleFormSubmit}
          />
        </div>
      </div>
      <div style={{ height: "500px" }} />
      {/* Map section above PopularAreas */}
      <section className=" ">
        <div className="w-full h-80 md:h-[600px] rounded-2xl overflow-hidden border border-black/10 dark:border-white/10">
          <GoogleMapWithMarkers
            markers={[]}
            zoom={12}
            center={{ lat: 17.9, lng: -62.8 }}
          />
        </div>
      </section>

      <PopularAreas />
    </main>
  );
}
