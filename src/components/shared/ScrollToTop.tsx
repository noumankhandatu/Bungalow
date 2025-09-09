"use client";

import React, { JSX } from "react";

export default function ScrollToTop(): JSX.Element {
  const [isVisible, setIsVisible] = React.useState<boolean>(false);

  React.useEffect(() => {
    const handleScroll = (): void => {
      const scrolled = window.scrollY || document.documentElement.scrollTop;
      setIsVisible(scrolled > 200);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const onClick = (): void => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Scroll to top"
      className={`fixed bottom-6 right-6 z-50 rounded-full bg-primary text-white shadow-lg transition-all duration-200 hover:shadow-xl hover:translate-y-[-2px] focus:outline-none focus:ring-2 focus:ring-primary/40 dark:focus:ring-white/30 disabled:opacity-0 ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      style={{ width: 48, height: 48 }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6 mx-auto"
      >
        <path d="M12 5.25a.75.75 0 0 1 .53.22l6 6a.75.75 0 1 1-1.06 1.06L12.75 7.81V18a.75.75 0 0 1-1.5 0V7.81l-4.72 4.72a.75.75 0 1 1-1.06-1.06l6-6a.75.75 0 0 1 .53-.22Z" />
      </svg>
    </button>
  );
}


