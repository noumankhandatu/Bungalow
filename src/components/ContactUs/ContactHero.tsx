import ConciergeHero from "@/components/Concierge/Hero";

interface ContactHeroProps {
  title?: string;
  subtitle?: string;
  backgroundImage?: string;
  alt?: string;
}

const ContactHero: React.FC<ContactHeroProps> = ({
  title = "Contact Us",
  subtitle = "Our team is available to answer all your questions about villa rentals in Saint-Barth. Contact us without obligation",
  backgroundImage = "/all/r6.png",
  alt = "Ocean cliffs in St. Barts"
}) => {
  return (
    <ConciergeHero
      title={title}
      subtitle={subtitle}
      backgroundImage={backgroundImage}
      alt={alt}
    />
  );
};

export default ContactHero;
