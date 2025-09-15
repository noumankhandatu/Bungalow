"use client";
import React, { useState, useEffect } from "react";

type TabType = "description" | "features" | "rates" | "details" | "gallery";

interface Tab {
  id: TabType;
  label: string;
  sectionId: string;
}

const tabs: Tab[] = [
  { id: "description", label: "Description", sectionId: "description-section" },
  { id: "features", label: "Features", sectionId: "features-section" },
  { id: "rates", label: "Rates", sectionId: "rates-section" },
  { id: "details", label: "Details", sectionId: "details-section" },
  { id: "gallery", label: "Gallery", sectionId: "gallery-section" },
];

const PropertyTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>("description");

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 100; // Account for sticky header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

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
      const sections = tabs.map(tab => document.getElementById(tab.sectionId)).filter(Boolean);
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 150) { // 150px from top
            const tabId = tabs.find(tab => tab.sectionId === section.id)?.id;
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
  }, []);

  return (
    <div className="flex justify-start py-8 my-8 ">
      <div className="flex space-x-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab)}
            className={`
              relative pb-2 text-sm font-medium transition-colors
              ${activeTab === tab.id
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
