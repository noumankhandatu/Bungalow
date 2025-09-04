"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  fetchPropertyDetailsBySlug,
  SimplifiedPropertyDetails,
} from "@/../utils/apis/properties";
import Hero from "@/components/PropertyDetails/Hero";
import Gallery from "@/components/PropertyDetails/Gallery";
import Amenities from "@/components/PropertyDetails/Amenities";
import FeatureList, {
  FeatureItem,
} from "@/components/PropertyDetails/FeatureList";
import StateMessage from "@/components/PropertyDetails/StateMessage";
import GoogleMapLink from "@/components/PropertyDetails/GoogleMapLink";
import ContactInfoCard from "@/components/PropertyDetails/ContactInfoCard";
import BookingRequestCard from "@/components/PropertyDetails/BookingRequestCard";
import SimilarProperties from "@/components/PropertyDetails/SimilarProperties";
import MiniGallery from "@/components/PropertyDetails/MiniGallery";

export default function Details() {
  const { slug } = useParams();
  const [data, setData] = useState<SimplifiedPropertyDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    fetchPropertyDetailsBySlug(String(slug))
      .then(setData)
      .catch((e) => setError(e?.message || "Failed to load property"))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading)
    return <StateMessage type="loading" message="Loading property..." />;

  if (error || !data)
    return (
      <StateMessage type="error" message={error || "Property not found"} />
    );

  const features: FeatureItem[] = [
    {
      iconLight: "/images/SVGs/property-details.svg",
      iconDark: "/images/SVGs/property-details-white.svg",
      title: "Property details",
      description: "One of the few homes in the area with a private pool.",
    },
    {
      iconLight: "/images/SVGs/smart-home-access.svg",
      iconDark: "/images/SVGs/smart-home-access-white.svg",
      title: "Smart home access",
      description: "Easily check yourself in with a modern keypad system.",
    },
    {
      iconLight: "/images/SVGs/energyefficient.svg",
      iconDark: "/images/SVGs/energyefficient-white.svg",
      title: "Energy efficient",
      description: "Built in 2025 with sustainable and smart-home features.",
    },
  ];

  return (
    <section className="!pt-44 pb-20 relative">
      <div className="container mx-auto max-w-8xl px-5 2xl:px-0">
        <Gallery images={data.imageUrls} title={data.title} />

        <div className="grid grid-cols-12 gap-8 mt-10">
          <div className="lg:col-span-8 col-span-12">
            <Hero data={data} />

            <FeatureList items={features} />
            <div className="flex flex-col gap-5">
              <p className="text-dark dark:text-white text-xm ">
                {data.description || "No description available."}
              </p>
            </div>
            <MiniGallery images={data.imageUrls} />
            <Amenities items={data.amenities || []} />
            <GoogleMapLink
              lat={data.location?.lat}
              lng={data.location?.lng}
              fallbackUrl={data.location?.mapUrl}
            />
            <SimilarProperties propertyId={data.id} />
          </div>
          <div className="lg:col-span-4 col-span-12">
            <div className="sticky top-36">
              <BookingRequestCard isSticky={false} maxRooms={data.bedrooms || 1} maxGuests={data.maxGuests || 1} propertyId={data.id} totalPrice={data.startingPrice} />
              <div className="mt-6">
                <ContactInfoCard isSticky={false} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
