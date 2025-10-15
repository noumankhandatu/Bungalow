import { Icon } from "@iconify/react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { OrganizationContactInfo } from "@/../utils/apis/organization";
import { useTranslations } from "next-intl";
interface ContactInfoCardProps {
  contactInfo: OrganizationContactInfo | null;
  imageSrc?: string;
  imageAlt?: string;
  title?: string;
  subtitle?: string;
}

const ContactInfoCard: React.FC<ContactInfoCardProps> = ({
  contactInfo,
  imageSrc = "https://villa-carmen.nyc3.cdn.digitaloceanspaces.com/loumag-vitet-apartment/images/2025/09/21/ca274b32-1f57-4ca2-968e-97b22b598143.jpg",
  imageAlt = "wall",
}) => {
  const t = useTranslations("ContactUS");
  return (
    <div className="relative w-fit">
      <Image
        src={imageSrc}
        alt={imageAlt}
        width={497}
        height={535}
        className="rounded-2xl brightness-50  lg:h-[535px]"
        unoptimized={true}
      />
      <div className="absolute top-6 left-6 lg:top-12 lg:left-12 flex flex-col gap-2">
        <h5 className="text-xl xs:text-2xl mobile:text-3xl font-medium tracking-tight text-white w">
          {t("contactInfo")}
        </h5>
        <p className="text-sm xs:text-base mobile:text-xm font-normal text-white/80 w">
          {t("ready")}
        </p>
      </div>
      <div className="absolute bottom-6 left-6 lg:bottom-12 lg:left-12 flex flex-col gap-4 text-white">
        <Link
          href={`tel:${contactInfo?.phone || "+1 0239 0310 1122"}`}
          className="w-fit"
        >
          <div className="flex items-center gap-4 group w-fit">
            <Icon icon={"ph:phone"} width={32} height={32} />
            <p className="text-sm xs:text-base mobile:text-xm font-normal group-hover:text-primary w">
              {contactInfo?.phone || "+1 0239 0310 1122"}
            </p>
          </div>
        </Link>
        <Link
          href={`mailto:${contactInfo?.supportEmail || "support@gleamer.com"}`}
          className="w-fit w"
        >
          <div className="flex items-center gap-4 group w-fit w">
            <Icon icon={"ph:envelope-simple"} width={32} height={32} />
            <p className="text-sm xs:text-base mobile:text-xm font-normal group-hover:text-primary w">
              {contactInfo?.supportEmail || "support@gleamer.com"}
            </p>
          </div>
        </Link>
        <div className="flex items-center gap-4">
          <Icon icon={"ph:map-pin"} width={32} height={32} />
          <p className="text-sm xs:text-base mobile:text-xm font-normal w">
            {contactInfo?.address || "Blane Street, Manchester"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactInfoCard;
