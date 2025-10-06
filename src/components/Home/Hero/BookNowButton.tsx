import React from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { format } from "date-fns";

interface BookNowButtonProps {
  startDate: Date;
  endDate: Date;
  guests: number;
}

const BookNowButton: React.FC<BookNowButtonProps> = ({
  startDate,
  endDate,
  guests,
}) => {
  const t = useTranslations("HeroSection");

  return (
    <Link
      href={{
        pathname: "/properties",
        query: {
          checkInDate: format(startDate, "yyyy-MM-dd"),
          checkOutDate: format(endDate, "yyyy-MM-dd"),
          maxGuests: String(guests),
        },
      }}
      className="w-full sm:w-auto"
    >
      <button className="w-full h-12 px-6 rounded-full bg-primary text-white font-semibold hover:bg-dark duration-200">
        {t("BookNow")}
      </button>
    </Link>
  );
};

export default BookNowButton;
