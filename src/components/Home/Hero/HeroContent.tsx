import { useLocale } from "next-intl";
import React from "react";

const HeroContent: React.FC = () => {
  const locale = useLocale();

  return (
    <div className="relative min-h-screen flex flex-col justify-center">
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0 pt-0 md:pt-60 md:pb-68">
        <div className="relative top-[-70px] lg:top-0 z-10 text-white dark:text-dark text-center flex flex-col items-center">
          <h1
            style={{ color: "white" }}
            className="text-white text-4xl sm:text-6xl font-semibold -tracking-wider mt-4 mb-6"
          >
            {locale === "en" ? (
              <>
                Le Bungalow – Luxury 2-Bedroom Villa in <br /> Saint barth
                (Grand Cul de Sac)
              </>
            ) : (
              <>
                Le Bungalow – Villa de luxe 2 chambres à <br /> Saint-Barth
                (Grand Cul de Sac)
              </>
            )}
          </h1>
          <p
            style={{ color: "white" }}
            className="text-inherit text-xl font-medium"
          >
            {locale === "en" ? (
              <>
                Experience comfort, privacy, and elegant simplicity in <br />{" "}
                the heart of Saint Barthélemy.
              </>
            ) : (
              <>
                Expérimentez le confort, l&lsquo;intimité et l&lsquo;élégante
                simplicité au <br />
                cœur de Saint-Barthélemy.
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroContent;
