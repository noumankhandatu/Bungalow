/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { useLocale } from "next-intl";
import React, { useState, useEffect } from "react";

type TabType = "description" | "features" | "rates" | "details" | "gallery";

interface Tab {
  id: TabType;
  label: string;
  sectionId: string;
}

const PropertyTabs: React.FC = () => {
  const locale = useLocale();
  const [activeTab, setActiveTab] = useState<TabType>("description");

  // French translations
  const tabLabels: Record<TabType, { en: string; fr: string }> = {
    description: { en: "Description", fr: "Description" },
    features: { en: "Features", fr: "Caractéristiques" },
    rates: { en: "Rates", fr: "Tarifs" },
    details: { en: "Details", fr: "Détails" },
    gallery: { en: "Gallery", fr: "Galerie" },
  };

  const tabs: Tab[] = [
    {
      id: "description",
      label:
        locale === "fr" ? tabLabels.description.fr : tabLabels.description.en,
      sectionId: "description-section",
    },
    {
      id: "features",
      label: locale === "fr" ? tabLabels.features.fr : tabLabels.features.en,
      sectionId: "features-section",
    },
    {
      id: "rates",
      label: locale === "fr" ? tabLabels.rates.fr : tabLabels.rates.en,
      sectionId: "rates-section",
    },
    {
      id: "details",
      label: locale === "fr" ? tabLabels.details.fr : tabLabels.details.en,
      sectionId: "details-section",
    },
    {
      id: "gallery",
      label: locale === "fr" ? tabLabels.gallery.fr : tabLabels.gallery.en,
      sectionId: "gallery-section",
    },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 100; // Account for sticky header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleTabClick = (tab: Tab) => {
    setActiveTab(tab.id);
    scrollToSection(tab.sectionId);
  };

  // Update active tab based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = tabs
        .map((tab) => document.getElementById(tab.sectionId))
        .filter(Boolean);

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 150) {
            // 150px from top
            const tabId = tabs.find((tab) => tab.sectionId === section.id)?.id;
            if (tabId) {
              setActiveTab(tabId);
            }
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [tabs]);

  return (
    <div className="flex justify-start py-8 my-8 ">
      <div className="flex space-x-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab)}
            className={`
              relative pb-2 text-sm font-medium transition-colors
              ${
                activeTab === tab.id
                  ? "text-primary border-b-2 border-primary"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PropertyTabs;
