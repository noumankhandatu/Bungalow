import ConciergeHero from "@/components/Concierge/Hero";
import { useTranslations } from 'next-intl';

interface ContactHeroProps {
  title?: string;
  subtitle?: string;
  backgroundImage?: string;
  alt?: string;
}

const ContactHero: React.FC<ContactHeroProps> = ({
 
 
  backgroundImage = "/all/r6.png",
  alt = "Ocean cliffs in St. Barts"
}) => {
  const t = useTranslations('ContactUS');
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
