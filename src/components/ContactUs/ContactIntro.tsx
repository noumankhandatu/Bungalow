interface ContactIntroProps {
  title?: string;
  subtitle?: string;
}

const ContactIntro: React.FC<ContactIntroProps> = ({
  title = "Have questions? ready to help!",
  subtitle = "Looking for your dream home or ready to sell? Our expert team offers personalized guidance and market expertise tailored to you.",
}) => {
  return (
    <div className="mb-12 sm:mb-16">
      <div className="text-center">
        <h3 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-medium tracking-tighter text-black dark:text-white mb-3 sm:mb-4 leading-tight sm:leading-10 lg:leading-14">
          {title}
        </h3>
        <p className="text-sm sm:text-base lg:text-lg font-normal tracking-tight text-black/50 dark:text-white/50 leading-6 px-4 sm:px-0">
          {subtitle}
        </p>
      </div>
    </div>
  );
};

export default ContactIntro;
