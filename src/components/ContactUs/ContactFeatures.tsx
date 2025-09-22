const items = [
  {
    title: "Authenticity",
    text: "Discover the charm and hidden treasures of St. Barths",
  },
  {
    title: "Expertise",
    text: "Our experience ensures you enjoy the very best of our island",
  },
  {
    title: "Availability 7 days a week",
    text: "Our team is here to assist you with any request",
  },
];

const ContactFeatures: React.FC = () => {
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
