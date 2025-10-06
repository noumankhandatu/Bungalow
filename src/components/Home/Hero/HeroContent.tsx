import React from "react";
import { useTranslations } from "next-intl";

const HeroContent: React.FC = () => {
  const t = useTranslations("HeroSection");

  return (
    <div className="relative min-h-screen flex flex-col justify-center">
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0 pt-32 md:pt-60 md:pb-68">
        <div className="relative z-10 text-white dark:text-dark text-center flex flex-col items-center">
          <h1
            style={{ color: "white" }}
            className="text-white text-6xl sm:text-9xl font-semibold -tracking-wider mt-4 mb-6"
          >
            {t("VillaCarmen")}
          </h1>
          <p
            style={{ color: "white" }}
            className="text-inherit text-xm font-medium w"
          >
            {t("Exquisite")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroContent;
