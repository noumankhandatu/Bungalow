"use client";
import ConciergeHero from "@/components/Concierge/Hero";
import { useLocale } from "next-intl";

interface ContactHeroProps {
  title?: string;
  subtitle?: string;
  backgroundImage?: string;
  alt?: string;
}

const ContactHero: React.FC<ContactHeroProps> = ({
  backgroundImage = "https://le-bungalow.nyc3.cdn.digitaloceanspaces.com/bungalow/images/2025/10/22/3f7df53c-48bd-4444-af02-d07772c89485.jpg",
  alt = "Ocean cliffs in St. Barts",
}) => {
  const locale = useLocale();

  return (
    <ConciergeHero
      title={locale === "en" ? "Get In Touch" : "Contactez-nous"}
      subtitle={
        locale === "en"
          ? "We're here to help you"
          : "Nous sommes ici pour vous aider"
      }
      backgroundImage={backgroundImage}
      alt={alt}
    />
  );
};

export default ContactHero;
