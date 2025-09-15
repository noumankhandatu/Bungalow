interface ContactIntroProps {
  title?: string;
  subtitle?: string;
}

const ContactIntro: React.FC<ContactIntroProps> = ({
  title = "Have questions? ready to help!",
  subtitle = "Looking for your dream home or ready to sell? Our expert team offers personalized guidance and market expertise tailored to you."
}) => {
  return (
    <div className="mb-16">
      <div className="text-center">
        <h3 className="text-4xl sm:text-52 font-medium tracking-tighter text-black dark:text-white mb-3 leading-10 sm:leading-14">
          {title}
        </h3>
        <p className="text-xm font-normal tracking-tight text-black/50 dark:text-white/50 leading-6">
          {subtitle}
        </p>
      </div>
    </div>
  );
};

export default ContactIntro;
