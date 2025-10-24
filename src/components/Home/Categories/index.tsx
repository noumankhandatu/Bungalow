import Image from "next/image";
import { Icon } from "@iconify/react/dist/iconify.js";
import { Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";

const Categories = () => {
  const locale = useLocale();

  // English and French content
  const content = {
    en: {
      label: "Property Categories",
      heading: "Find the Right Home for Your Lifestyle",
      description:
        "Explore our handpicked collection of villas and apartments in Saint barth — thoughtfully matched to how you live and where you want to be. Whether you seek sea views, calm mornings, or proximity to beaches and restaurants, we’ll help you find your perfect St Barths stay.",
      button: "Browse Properties",
    },
    fr: {
      label: "Catégories de biens",
      heading: "Trouvez le logement idéal pour votre style de vie",
      description:
        "Découvrez notre sélection soignée de villas et d'appartements à Saint-Barth — en parfaite adéquation avec vos envies et vos besoins. Que vous rêviez de vues marines, de matins calmes ou de la proximité des plages et restaurants, nous vous aidons à trouver le séjour parfait à Saint-Barth.",
      button: "Voir les biens",
    },
  };

  // Default to English if not en or fr
  const lang = ["en", "fr"].includes(locale) ? locale : "en";
  const t = content[lang as "en" | "fr"];

  return (
    <section className="relative overflow-hidden py-12 md:py-20">
      <div className="absolute left-0 top-0 hidden md:block pointer-events-none select-none">
        <Image
          src="/images/categories/Vector.svg"
          alt="vector"
          width={800}
          height={1050}
          className="dark:hidden"
          unoptimized={true}
        />
        <Image
          src="/images/categories/Vector-dark.svg"
          alt="vector"
          width={800}
          height={1050}
          className="hidden dark:block"
          unoptimized={true}
        />
      </div>
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0 relative z-10">
        <div className="grid grid-cols-12 items-center gap-6 lg:gap-10">
          <div className="lg:col-span-6 col-span-12">
            <div className="relative rounded-2xl overflow-hidden group">
              <Link href="/properties">
                <Image
                  src="https://le-bungalow.nyc3.cdn.digitaloceanspaces.com/bungalow/images/2025/10/22/80de306d-8a7c-4f30-a034-68abbe28470d.jpg"
                  alt="Le Bungalow St Barth"
                  width={680}
                  height={386}
                  className="w-full w-[680px] h-[386px] object-cover"
                  unoptimized={true}
                />
              </Link>
              <Link
                href="/properties"
                className="absolute w-full h-full bg-gradient-to-b from-black/0 to-black/80 top-0 md:top-full flex flex-col justify-between pl-6 pb-6 md:pl-10 md:pb-10 md:group-hover:top-0 duration-500"
              >
                <div className="flex justify-end mt-4 mr-4 md:mt-6 md:mr-6">
                  <div className="bg-white text-dark rounded-full w-fit p-4">
                    <Icon icon="ph:arrow-right" width={24} height={24} />
                  </div>
                </div>
                <div className="flex flex-col gap-2.5">
                  {/* <h3 className="text-white text-2xl">{t("LuxuryVillas")}</h3> */}
                  {/* <p className="text-white/80 text-base leading-6"></p> */}
                </div>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 col-span-12">
            <p className="text-dark/75 dark:text-white/75 text-base font-semibold flex gap-2.5">
              <Icon
                icon="ph:house-simple-fill"
                className="text-2xl text-primary "
              />
              {t.label}
            </p>
            <h2 className="lg:text-52 sm:text-4xl text-3xl mt-4 mb-2 lg:max-w-full font-medium leading-[1.2] text-dark dark:text-white">
              {t.heading}
            </h2>
            <p className="text-dark/50 dark:text-white/50 text-lg leading-[1.3] max-w-full md:max-w-[75%]">
              {t.description}
            </p>
            <Link
              href="/properties"
              className="py-4 px-8 bg-primary text-base leading-4 block w-fit text-white rounded-full font-semibold mt-8 hover:bg-dark duration-300"
            >
              {t.button}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Categories;
