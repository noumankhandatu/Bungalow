import { Link } from "@/i18n/navigation";
import { navLinks } from "@/app/[locale]/api/navlink";
import { useLocale } from "next-intl";
import { Icon } from "@iconify/react";

// social links removed because the section is commented out

const footerColumns = [
  { start: 0, end: 3, className: "md:col-span-3 sm:col-span-6 col-span-12" },
  { start: 3, end: 6, className: "md:col-span-2 sm:col-span-6 col-span-12" },
  { start: 6, end: 9, className: "md:col-span-2 sm:col-span-6 col-span-12" },
];

const legalLinks = [
  { href: "/faqs", label: "FAQs" },
  { href: "/privacy-policy", label: "Privacy policy" },
];

const Footer = () => {
  const locale = useLocale();

  // Contact information
  const contactInfo = {
    phone: "+59 06 90 777 665",
    supportEmail: "nandastbarth@mac.com",
    address: "Grand Cul de Sac, 97133 Saint Barthelemy",
  };

  return (
    <footer className="relative z-10 bg-dark">
      <div className="container mx-auto max-w-8xl pt-14 px-4 sm:px-6 lg:px-0">
        {/* <div className="flex lg:items-center justify-between items-end lg:gap-11 pb-14 border-b border-white/10 lg:flex-nowrap flex-wrap gap-6">
          <p
            className="text-white text-sm lg:max-w-1/5 w"
            style={{ color: "white" }}
          >
            {t("StayUptoDate")}
          </p>
          <div className="flex lg:flex-row flex-col items-center lg:gap-10 gap-3">
            <div className="flex gap-2 lg:order-1 order-2">
              <input
                type="email"
                placeholder={t("EnterYourEmail")}
                className="rounded-full py-4 px-6 bg-white/10 placeholder:text-white text-white focus-visible:outline-0"
              />
              <button className="text-dark bg-white py-4 px-8 font-semibold rounded-full hover:bg-primary hover:text-white duration-300 hover:cursor-pointer">
                {t("Subscribe")}
              </button>
            </div>
            <p
              style={{ color: "white" }}
              className="text-white/40 text-sm lg:max-w-[45%] order-1 lg:order-2 w"
            >
              {t("BySubscribing")}
            </p>
          </div>
          <div className="flex items-center gap-6">
            {socialLinks.map((item) => (
              <Link href={item.href} key={item.icon} aria-label={item.label}>
                <Icon
                  icon={item.icon}
                  width={24}
                  height={24}
                  className="text-white hover:text-primary duration-300"
                />
              </Link>
            ))}
          </div>
        </div> */}
        <div className="py-16 border-b border-white/10">
          <div className="grid grid-cols-12 sm:gap-10 gap-y-6 justify-items-center md:justify-items-start">
            <div className="md:col-span-7 col-span-12 text-center md:text-left">
              <h2
                style={{ color: "white" }}
                className="text-white leading-[1.2] text-40 font-medium mb-6 lg:max-w-3/4 w"
              >
                {locale === "en"
                  ? "Plan Your Stay at Villa Bungalow"
                  : "Planifiez votre séjour à la Villa Bungalow"}
              </h2>
              <p className="text-white dark:text-white/50 whitespace-pre-line mb-4">
                {locale === "en"
                  ? "Ready to experience Saint barth in style? Contact us today to check availability or ask any questions — we'll help you make your next island escape effortless."
                  : "Prêt à découvrir Saint-Barth avec style ? Contactez-nous dès aujourd'hui pour vérifier les disponibilités ou poser vos questions — nous vous aiderons à rendre votre prochaine escapade sur l'île sans effort."}
              </p>
              <Link
                href="/contactus"
                className="bg-primary text-base font-semibold py-4 px-8 rounded-full text-white hover:bg-white hover:text-dark duration-300 hover:cursor-pointer inline-block mx-auto md:mx-0"
              >
                {locale === "en" ? "Get In Touch" : "Entrer en contact"}
              </Link>
            </div>

            {/* Navigation Links Column */}
            <div className="md:col-span-2 sm:col-span-6 col-span-12">
              <div className="flex flex-col gap-4 w-fit items-center md:items-start mx-auto md:mx-0">
                <h3 className="text-white text-lg font-medium mb-2">
                  {locale === "en" ? "Navigation" : "Navigation"}
                </h3>
                {navLinks.map((item, itemIndex) => (
                  <div key={itemIndex}>
                    <Link
                      href={item.href}
                      className="text-white/40 text-xm hover:text-white capitalize"
                    >
                      {item.labelKey}
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Connect Column */}
            <div className="md:col-span-3 sm:col-span-6 col-span-12">
              <div className="flex flex-col gap-3 w-fit items-center md:items-start mx-auto md:mx-0">
                <h3 className="text-white text-lg font-medium mb-2">
                  {locale === "en" ? "Connect" : "Connecter"}
                </h3>

                {/* Phone */}
                <Link
                  href={`tel:${contactInfo.phone}`}
                  className="flex items-center gap-2 text-white/40 hover:text-primary transition-colors duration-200"
                >
                  <Icon icon="ph:phone-bold" width={16} height={16} />
                  <span className="text-sm">{contactInfo.phone}</span>
                </Link>

                {/* Email */}
                <Link
                  href={`mailto:${contactInfo.supportEmail}`}
                  className="flex items-center gap-2 text-white/40 hover:text-primary transition-colors duration-200"
                >
                  <Icon icon="ph:envelope-bold" width={16} height={16} />
                  <span className="text-sm">{contactInfo.supportEmail}</span>
                </Link>

                {/* Instagram */}
                <Link
                  href="https://instagram.com/le_bungalow_stbarth"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/40 hover:text-primary transition-colors duration-200"
                >
                  <Icon icon="mdi:instagram" width={16} height={16} />
                  <span className="text-sm">le_bungalow_stbarth</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center md:justify-between md:flex-nowrap flex-wrap items-center py-6 gap-6 text-center">
          <p
            style={{ color: "white" }}
            className="text-white/40 text-sm w-full md:w-auto md:text-left"
          >
            ©2025 Bungalow
          </p>
          <div className="flex gap-8 items-center w-full md:w-auto justify-center md:justify-start">
            {legalLinks.map((item, index) => (
              <Link
                href={item.href}
                className="text-white/40 hover:text-primary text-sm capitalize"
                key={index}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
