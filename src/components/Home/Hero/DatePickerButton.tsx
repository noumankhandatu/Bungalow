import React from "react";
import { format } from "date-fns";

interface DatePickerButtonProps {
  date: Date;
  label: string;
  onClick: () => void;
  buttonRef?: React.RefObject<HTMLButtonElement>;
}

const DatePickerButton: React.FC<DatePickerButtonProps> = ({
  date,
  label,
  onClick,
  buttonRef,
}) => {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      className="w-full sm:flex-1 h-12 rounded-full border border-primary/40 text-sm text-dark dark:text-white bg-transparent px-4 relative flex items-center justify-start gap-2"
    >
      <span className="text-primary">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-4 h-4"
        >
          <path d="M7.5 2.25a.75.75 0 0 1 .75.75V4.5h7.5V3a.75.75 0 0 1 1.5 0V4.5h.75A2.25 2.25 0 0 1 21 6.75v11.25A2.25 2.25 0 0 1 18.75 20.25H5.25A2.25 2.25 0 0 1 3 18V6.75A2.25 2.25 0 0 1 5.25 4.5H6V3a.75.75 0 0 1 .75-.75Z" />
        </svg>
      </span>
      <span>{format(date, "dd/MM/yyyy") || label}</span>
    </button>
  );
};

export default DatePickerButton;
