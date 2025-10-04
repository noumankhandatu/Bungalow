import ConciergeHero from "@/components/Concierge/Hero";
import { useTranslations } from "next-intl";

interface ContactHeroProps {
  title?: string;
  subtitle?: string;
  backgroundImage?: string;
  alt?: string;
}

const ContactHero: React.FC<ContactHeroProps> = ({
  backgroundImage = "https://villa-carmen.nyc3.cdn.digitaloceanspaces.com/villa-carmen/images/2025/09/21/ee56b857-5bf2-49f8-b21f-0d47b1a7120e.jpg",
  alt = "Ocean cliffs in St. Barts",
}) => {
  const t = useTranslations("ContactUS");
  return (
    <ConciergeHero
      title={t("contactUs")}
      subtitle={t("OurTeam")}
      backgroundImage={backgroundImage}
      alt={alt}
    />
  );
};

export default ContactHero;
