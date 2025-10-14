import ConciergeHero from "@/components/Concierge/Hero";
import { useTranslations } from "next-intl";

interface ContactHeroProps {
  title?: string;
  subtitle?: string;
  backgroundImage?: string;
  alt?: string;
}

const ContactHero: React.FC<ContactHeroProps> = ({
  backgroundImage = "https://villa-carmen.nyc3.cdn.digitaloceanspaces.com/loumag-vitet-apartment/images/2025/09/21/40176bd0-43ac-41ba-b8c3-b04fbda713bb.jpghttps://villa-carmen.nyc3.cdn.digitaloceanspaces.com/loumag-vitet-apartment/images/2025/09/21/631a65e0-4638-431d-b00c-3b96fcad1fa1.jpg",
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
