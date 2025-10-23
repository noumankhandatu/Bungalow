"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  fetchPropertyDetailsBySlug,
  SimplifiedPropertyDetails,
} from "@/../utils/apis/properties";
import { leBungalowDetails, dummyProperties } from "@/data/le-bungalow-data";
import Hero from "@/components/PropertyDetails/Hero";
import Gallery from "@/components/PropertyDetails/Gallery";
import Amenities from "@/components/PropertyDetails/Amenities";
import StateMessage from "@/components/PropertyDetails/StateMessage";
import GoogleMapLink from "@/components/PropertyDetails/GoogleMapLink";
import ContactInfoCard from "@/components/PropertyDetails/ContactInfoCard";
import BookingRequestCard from "@/components/PropertyDetails/BookingRequestCard";
import SimilarProperties from "@/components/PropertyDetails/SimilarProperties";
import MiniGallery from "@/components/PropertyDetails/MiniGallery";
import Description from "@/components/PropertyDetails/Description";
import Rates from "@/components/PropertyDetails/Rates";
import Availability from "@/components/PropertyDetails/Availability";
import PolicyAndNotes from "@/components/PropertyDetails/PolicyAndNotes";
import PropertyTabs from "@/components/PropertyDetails/PropertyTabs";
import { useLocale } from "next-intl";

export default function Details() {
  const locale = useLocale();

  const { slug } = useParams();
  const [data, setData] = useState<
    (SimplifiedPropertyDetails & { description_fr?: string }) | null
  >(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    // Commented out API call - using static data instead
    // fetchPropertyDetailsBySlug(String(slug))
    //   .then(setData)
    //   .catch((e) => setError(e?.message || "Failed to load property"))
    //   .finally(() => setLoading(false));
    
    // Check if it's a known property
    const currentSlug = String(slug);
    if (currentSlug === "le-bungalow-st-barth") {
      setData(leBungalowDetails as any);
      setError(null);
    } else {
      // Check dummy properties
      const dummyProperty = dummyProperties.find(prop => prop.slug === currentSlug);
      if (dummyProperty) {
        // Convert dummy property to full details format
        const fullDetails = {
          ...dummyProperty,
          startingPrice: dummyProperty.price,
          categories: "Luxury Villa",
          propertyType: "Villa",
          featuresAmenities: dummyProperty.amenities?.map(a => a.name) || [],
          location: {
            address: `${dummyProperty.city}, St Barth`,
            state: "Saint-Barthélemy", 
            country: "France",
            city: dummyProperty.city,
            lat: 17.8969,
            lng: -62.8497,
            mapUrl: `https://maps.google.com/?q=${dummyProperty.city},+St+Barth`
          },
          description_fr: dummyProperty.description // Use same description for both languages for now
        };
        setData(fullDetails as any);
        setError(null);
      } else {
        setData(null);
        setError("Property not found");
      }
    }
    setLoading(false);
  }, [slug]);

  if (loading)
    return <StateMessage type="loading" message="Loading property..." />;

  if (error || !data)
    return (
      <StateMessage type="error" message={error || "Property not found"} />
    );

  const descriptionImage = (() => {
    const imgs = Array.isArray(data.imageUrls)
      ? ((data.imageUrls as (string | undefined)[]).filter(Boolean) as string[])
      : [];
    if (imgs.length === 0) return undefined;
    const picks: string[] = [];
    // last
    picks.push(imgs[imgs.length - 1]);
    // second last if exists
    if (imgs.length >= 2) picks.push(imgs[imgs.length - 2]);
    // a random one
    if (imgs.length >= 3)
      picks.push(imgs[Math.floor(Math.random() * imgs.length)]);
    return picks[Math.floor(Math.random() * picks.length)];
  })();
  return (
    <section className="pb-20 relative">
      <GoogleMapLink
        lat={data.location?.lat}
        lng={data.location?.lng}
        fallbackUrl={data.location?.mapUrl}
      />
      <div className="container mx-auto max-w-8xl px-5 2xl:px-0">
        <Gallery images={data.imageUrls} title={data.title} />

        <div className="grid grid-cols-12 gap-8 lg:mt-10">
          <div className="lg:col-span-8 col-span-12">
            <Hero data={data} />
            <PropertyTabs />
            <div id="description-section">
              <Description
                text={locale === "fr" ? data.description_fr : data.description}
                imageSrc={descriptionImage}
                imageAlt={data.title}
              />
            </div>
            <div id="features-section">
              <Amenities items={data.amenities || []} />
            </div>
            <div style={{ height: "30px" }} />
            <div id="rates-section">
              <Rates propertyId={data.id} />
              <Availability propertyId={data.id} />
            </div>
            <div id="policy-notes-section">
              <PolicyAndNotes />
            </div>
          </div>
          <div className="lg:col-span-4 col-span-12">
            <div className="sticky top-36">
              <BookingRequestCard
                isSticky={false}
                maxRooms={data.bedrooms || 1}
                maxGuests={data.maxGuests || 1}
                propertyId={data.id}
                totalPrice={data.startingPrice}
              />
              <div className="mt-6">
                <ContactInfoCard isSticky={false} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto max-w-8xl px-5 2xl:px-0">
        <div id="gallery-section">
          <MiniGallery images={data.imageUrls} />
        </div>
        <SimilarProperties propertyId={data.id} />
      </div>
    </section>
  );
}
