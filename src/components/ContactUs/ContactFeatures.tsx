import { useTranslations } from "next-intl";



const ContactFeatures: React.FC = () => {
  const t = useTranslations('ContactUS');
  const items = [
    {
      title: t("Authenticity"),
      text: t("DiscoverCharm"),
    },
    {
      title: t("Expertise"),
      text: t("OurExperience"),
    },
    {
      title:  t("Availability"),
      text:  t("OurTeamSubHeading"),
    },
  ];
  return (
    <section className="bg-transparent mb-10">
      <div className="container max-w-6xl mx-auto px-5 2xl:px-0 pt-10 md:pt-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 items-start">
          {items.map((item, idx) => (
            <div
              key={item.title}
              className={`text-center sm:px-6 relative ${
                idx !== 0
                  ? "sm:border-l sm:border-black/10 dark:sm:border-white/10"
                  : ""
              }`}
            >
              <h4 className="text-base font-semibold tracking-tight text-black dark:text-white mb-3">
                {item.title}
              </h4>
              <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactFeatures;
