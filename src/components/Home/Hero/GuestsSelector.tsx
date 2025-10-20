import React from "react";
import { useTranslations } from "next-intl";

interface GuestsSelectorProps {
  guests: number;
  onGuestsChange: (guests: number) => void;
}

const GuestsSelector: React.FC<GuestsSelectorProps> = ({
  guests,
  onGuestsChange,
}) => {
  const t = useTranslations("HeroSection");

  return (
    <div className="w-full sm:w-auto flex items-center justify-between gap-3 h-12 rounded-full border border-primary/40 text-sm text-dark dark:text-white bg-transparent px-4 sm:min-w-[180px]">
      <span className="flex items-center gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-4 h-4 text-primary"
        >
          <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm-7.5 9a7.5 7.5 0 1 1 15 0 .75.75 0 0 1-.75.75h-13.5A.75.75 0 0 1 4.5 21Z" />
        </svg>
        <span>{t("Guests")}</span>
      </span>
      <div className="flex items-center gap-4">
        <button
          aria-label="decrement"
          onClick={() => onGuestsChange(Math.max(1, guests - 1))}
          className="w-6 h-6 rounded-full border border-primary/40 text-primary flex items-center justify-center"
        >
          –
        </button>
        <span className="min-w-3 text-center">{guests}</span>
        <button
          aria-label="increment"
          onClick={() => onGuestsChange(guests + 1)}
          className="w-6 h-6 rounded-full border border-primary/40 text-primary flex items-center justify-center"
        >
          +
        </button>
      </div>
    </div>
  );
};

export default GuestsSelector;
