"use client";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Icon } from "@iconify/react";

interface LanguageSelectorProps {
  className?: string;
  flagSize?: { width: number; height: number };
  showText?: boolean;
}

export default function LanguageSelector({
  className = "",
  flagSize = { width: 24, height: 16 },
  showText = true,
}: LanguageSelectorProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [locale, setLocale] = useState("en");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Set locale from cookie or browser language
  useEffect(() => {
    // Extract the locale from the pathname (e.g., /en, /fr)
    const pathLocale = pathname.split("/")[1];

    // If we have a valid locale in the path, use that
    if (["en", "fr"].includes(pathLocale)) {
      setLocale(pathLocale);
      document.cookie = `NEXT_LOCALE=${pathLocale}; path=/; max-age=31536000;`; // 1 year
    } else {
      // Fallback: use the stored cookie locale or default to the browser language
      const storedLocale = document.cookie
        .split("; ")
        .find((row) => row.startsWith("NEXT_LOCALE="))
        ?.split("=")[1];

      if (storedLocale) {
        setLocale(storedLocale);
      } else {
        const browserLanguage = navigator.language.slice(0, 2);
        setLocale(browserLanguage);
        document.cookie = `NEXT_LOCALE=${browserLanguage}; path=/; max-age=31536000;`; // 1 year
      }
    }
  }, [pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Change locale and refresh page
  const changeLocale = (newLocale: string) => {
    // Remove the current locale from the pathname
    let pathWithoutLocale = pathname;

    // Remove locale prefix (e.g., /en or /fr)
    if (pathname.startsWith("/en/") || pathname.startsWith("/fr/")) {
      pathWithoutLocale = pathname.substring(3); // Remove /en/ or /fr/
    } else if (pathname === "/en" || pathname === "/fr") {
      pathWithoutLocale = "/";
    }

    // Ensure the path starts with /
    const cleanPath = pathWithoutLocale.startsWith("/")
      ? pathWithoutLocale
      : `/${pathWithoutLocale}`;
    router.push(cleanPath, { locale: newLocale });
    setIsOpen(false);
  };

  const languages = [
    { code: "en", name: "English", flag: "/flags/en.jpg", displayCode: "EN" },
    { code: "fr", name: "Français", flag: "/flags/fr.jpg", displayCode: "FR" },
  ];

  const currentLanguage =
    languages.find((lang) => lang.code === locale) || languages[0];

  // Check if we're on homepage for styling
  const isHomepage =
    pathname === "/en" ||
    pathname === "/fr" ||
    pathname === "/en/concierge-service" ||
    pathname === "/en/contactus" ||
    pathname === "/fr/concierge-service" ||
    pathname === "/fr/contactus";

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-2 rounded-full border border-dark/10 dark:border-white/20 bg-white/90 dark:bg-dark/90 backdrop-blur transition-all duration-300 hover:bg-white dark:hover:bg-dark ${
          isHomepage
            ? "text-white border-white/30 hover:border-white/50"
            : "text-dark dark:text-white hover:border-primary"
        }`}
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <span className="text-xs font-bold uppercase tracking-wider">
          {currentLanguage.displayCode}
        </span>
        <Image
          src={currentLanguage.flag}
          alt={currentLanguage.name}
          width={flagSize.width}
          height={flagSize.height}
          className="rounded-sm"
        />
        {showText && (
          <span className="text-sm font-medium hidden sm:block">
            {currentLanguage.name}
          </span>
        )}
        <Icon
          icon="ph:caret-down"
          width={16}
          height={16}
          className={`transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-dark rounded-xl shadow-3xl border border-dark/10 dark:border-white/15 backdrop-blur-sm z-50">
          <div className="py-2">
            {languages.map((language) => (
              <button
                key={language.code}
                onClick={() => changeLocale(language.code)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                  language.code === locale
                    ? "bg-primary/10 text-primary"
                    : "text-dark dark:text-white hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                <span className="text-xs font-bold uppercase tracking-wider">
                  {language.displayCode}
                </span>
                <Image
                  src={language.flag}
                  alt={language.name}
                  width={flagSize.width}
                  height={flagSize.height}
                  className="rounded-sm"
                />
                <span>{language.name}</span>
                {language.code === locale && (
                  <Icon
                    icon="ph:check"
                    width={16}
                    height={16}
                    className="ml-auto text-primary"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
