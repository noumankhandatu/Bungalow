"use client";
import { OrganizationContactInfo } from "@/../utils/apis/organization";
import {
  ContactHero,
  ContactSection,
  ContactFeatures,
  LocationMap,
} from "@/components/ContactUs";

// Static contact information data
const staticContactInfo: OrganizationContactInfo = {
  address: "51 Route de Vitet, 97133 Grand Cul-de-Sac, Saint-Barthélemy",
  phone: "+59 06 90 777 665",
  supportEmail: "nandastbarth@mac.com",
  whatsappContact: "+59 06 90 777 665",
};

export default function ContactUs() {
  const handleFormSubmit = async (formData: FormData) => {
    // Add your form submission logic here
    // For example, send to an API endpoint
    console.log("Form submitted:", Object.fromEntries(formData));
  };

  return (
    <div>
      <ContactHero />
      <div className="">
        <div className="shadow-xl dark:shadow-white/10 -mt-16 sm:-mt-20 md:-mt-24 relative z-10 bg-white dark:bg-dark p-4 sm:p-6 lg:p-10 rounded-2xl">
          <ContactFeatures />
          <ContactSection
            contactInfo={staticContactInfo}
            onFormSubmit={handleFormSubmit}
          />
        </div>
      </div>

      {/* Location Section */}
      <div className="mt-16 sm:mt-20 md:mt-24">
        <div className="shadow-xl dark:shadow-white/10 bg-white dark:bg-dark p-4 sm:p-6 lg:p-10 rounded-2xl">
          <LocationMap />
        </div>
      </div>
    </div>
  );
}
