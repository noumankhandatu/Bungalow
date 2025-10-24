import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { OrganizationContactInfo } from "@/../utils/apis/organization";
import { useTranslations } from "next-intl";
import { Icon } from "@iconify/react/dist/iconify.js";
interface ContactInfoCardProps {
  contactInfo: OrganizationContactInfo | null;
  imageSrc?: string;
  imageAlt?: string;
  title?: string;
  subtitle?: string;
}

const ContactInfoCard: React.FC<ContactInfoCardProps> = ({
  contactInfo,
  imageSrc = "https://le-bungalow.nyc3.cdn.digitaloceanspaces.com/bungalow/images/2025/10/22/bfd2b51d-45ce-4fb2-9c88-b49a3af65a7e.jpg",
  imageAlt = "wall",
}) => {
  const t = useTranslations("ContactUS");
  return (
    <div className="relative w-full lg:w-fit">
      <Image
        src={imageSrc}
        alt={imageAlt}
        width={497}
        height={535}
        className="rounded-2xl brightness-50 w-full lg:w-[497px] h-[400px] sm:h-[450px] md:h-[500px] lg:h-[535px] object-cover"
        unoptimized={true}
      />
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 lg:top-12 lg:left-12 flex flex-col gap-2">
        <h5 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-medium tracking-tight text-white">
          {t("contactInfo")}
        </h5>
        <p className="text-sm sm:text-base lg:text-lg font-normal text-white/80">
          {t("ready")}
        </p>
      </div>
      <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 lg:bottom-12 lg:left-12 flex flex-col gap-3 sm:gap-4 text-white">
        <Link
          href={`tel:${contactInfo?.phone || "+1 0239 0310 1122"}`}
          className="w-fit"
        >
          <div className="flex items-center gap-3 sm:gap-4 group w-fit">
            <Icon
              icon={"ph:phone"}
              width={24}
              height={24}
              className="sm:w-8 sm:h-8"
            />
            <p className="text-sm sm:text-base lg:text-lg font-normal group-hover:text-primary">
              {contactInfo?.phone || "+1 0239 0310 1122"}
            </p>
          </div>
        </Link>
        <Link
          href={`mailto:${contactInfo?.supportEmail || "support@gleamer.com"}`}
          className="w-fit"
        >
          <div className="flex items-center gap-3 sm:gap-4 group w-fit">
            <Icon
              icon={"ph:envelope-simple"}
              width={24}
              height={24}
              className="sm:w-8 sm:h-8"
            />
            <p className="text-sm sm:text-base lg:text-lg font-normal group-hover:text-primary">
              {contactInfo?.supportEmail || "support@gleamer.com"}
            </p>
          </div>
        </Link>
        <div className="flex items-center gap-3 sm:gap-4">
          <Icon
            icon={"ph:map-pin"}
            width={24}
            height={24}
            className="sm:w-8 sm:h-8"
          />
          <p className="text-sm sm:text-base lg:text-lg font-normal">
            {contactInfo?.address || "Blane Street, Manchester"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactInfoCard;
