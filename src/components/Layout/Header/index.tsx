"use client";

import { Icon } from "@iconify/react";
import { useEffect, useRef, useState, useCallback } from "react";
import { useTheme } from "next-themes";
import { usePathname } from "@/i18n/navigation";
import {
  fetchOrganizationContactInfo,
  OrganizationContactInfo,
} from "@/../utils/apis/organization";
import Logo from "./BrandLogo/Logo";
import LanguageSelector from "@/components/Home/LanguageTranslation";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const Header: React.FC = () => {
  const locale = useLocale();
  const [sticky, setSticky] = useState(false);
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [propertiesDropdownOpen, setPropertiesDropdownOpen] = useState(false);
  const [contactInfo, setContactInfo] =
    useState<OrganizationContactInfo | null>(null);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const t = useTranslations("navigation");
  const tHeader = useTranslations("header");

  // Get current locale for re-rendering
  const currentLocale = pathname.split("/")[1] || "en";

  const sideMenuRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = (event: MouseEvent) => {
    if (
      sideMenuRef.current &&
      !sideMenuRef.current.contains(event.target as Node)
    ) {
      setNavbarOpen(false);
    }
  };

  const handleScroll = useCallback(() => {
    setSticky(window.scrollY >= 50);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [handleScroll]);

  useEffect(() => {
    let mounted = true;
    fetchOrganizationContactInfo()
      .then((data) => {
        if (!mounted) return;
        setContactInfo(data);
      })
      .catch(() => {
        // Silently fail - keep static fallback
      });
    return () => {
      mounted = false;
    };
  }, []);

  const isHomepage =
    pathname === `/` ||
    pathname === `/faqs` ||
    pathname === `/privacy-policy` ||
    pathname === `/contactus`;

  const IsPropertyPage =
    pathname === `/properties` ||
    pathname === `/properties/villa-carmen` ||
    pathname === `/properties/loumag-vitet-apartment` ||
    pathname === `/properties/villa-carmen-appartment-loumag`;

  // Property dropdown links
  const propertyDropdownLinks = [
    {
      labelKey:
        locale === "en"
          ? "Villa Carmen Appartment Loumag (5 beds | 10 maxGuests)"
          : "Villa Carmen Appartement Loumag (5 lits | 10 personnes max)",
      href: "/properties/villa-carmen-appartment-loumag",
    },
    {
      labelKey:
        locale === "en"
          ? "Villa Carmen (3 beds | 6 maxGuests)"
          : "Villa Carmen (3 lits | 6 personnes max)",
      href: "/properties/villa-carmen",
    },
    {
      labelKey:
        locale === "en"
          ? "Loumag Vitet Apartment (2 beds | 4 maxGuests)"
          : "Loumag Vitet Apartment (2 lits | 4 personnes max)",
      href: "/properties/loumag-vitet-apartment",
    },
  ];

  // Translated navigation links without locale prefix (next-intl Link handles this)
  const translatedNavLinks = [
    { labelKey: t("home"), href: "/" },
    { labelKey: t("properties"), href: "/properties", hasDropdown: true },
    // { labelKey: t("privacy"), href: "/privacy-policy" },
    // { labelKey: t("faqs"), href: "/faqs" },
    { labelKey: t("contact"), href: "/contactus" },
  ];
  return (
    <header
      className={`fixed h-24 py-1 z-[3000] w-full bg-transparent transition-all duration-300 lg:px-0 px-4 ${
        sticky ? "top-3" : "top-0"
      }`}
    >
      <nav
        className={`container mx-auto max-w-8xl flex items-center justify-between py-4 duration-300 ${
          sticky
            ? "shadow-lg bg-white dark:bg-dark rounded-full top-5 px-4 "
            : "shadow-none top-0"
        }`}
      >
        <div className="flex justify-between items-center gap-2 w-full">
          <div>
            <Link href="/">
              <Logo
                isHomepage={isHomepage}
                sticky={sticky}
                IsPropertyPage={IsPropertyPage}
              />
            </Link>
          </div>

          {/* Desktop Navigation Links - Centered */}
          <nav
            className="hidden md:flex items-center gap-8"
            key={currentLocale}
          >
            {translatedNavLinks.map((item, index) => (
              <div
                key={`${currentLocale}-${index}`}
                className="relative"
                onMouseEnter={() =>
                  item.hasDropdown && setPropertiesDropdownOpen(true)
                }
                onMouseLeave={() =>
                  item.hasDropdown && setPropertiesDropdownOpen(false)
                }
              >
                <Link
                  href={item.href}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isHomepage
                      ? sticky
                        ? "text-dark dark:text-white hover:text-primary"
                        : "text-white hover:text-primary"
                      : "text-dark dark:text-white hover:text-primary"
                  }`}
                >
                  {item.labelKey}
                </Link>

                {/* Properties Dropdown */}
                {item.hasDropdown && propertiesDropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-dark rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
                    {propertyDropdownLinks.map(
                      (dropdownItem, dropdownIndex) => (
                        <Link
                          key={`dropdown-${dropdownIndex}`}
                          href={dropdownItem.href}
                          className="block px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-primary transition-colors duration-200"
                        >
                          {dropdownItem.labelKey}
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-6">
            <button
              className="hover:cursor-pointer"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              <Icon
                icon={"solar:sun-bold"}
                width={32}
                height={32}
                className={`dark:hidden block ${
                  isHomepage
                    ? sticky
                      ? "text-dark"
                      : "text-white"
                    : "text-dark"
                }`}
              />
              <Icon
                icon={"solar:moon-bold"}
                width={32}
                height={32}
                className="dark:block hidden text-white"
              />
            </button>

            {/* Language Selector */}
            <LanguageSelector
              className="hidden md:block"
              flagSize={{ width: 20, height: 14 }}
              showText={false}
            />
            <div className={`hidden md:block`}>
              <Link
                href={`tel:${contactInfo?.phone || "+1-212-456-789"}`}
                className={`text-base text-inherit flex items-center gap-2  pr-6 w ${
                  isHomepage
                    ? sticky
                      ? "text-dark dark:text-white hover:text-primary border-dark dark:border-white"
                      : "text-white hover:text-primary"
                    : "text-dark hover:text-primary"
                }`}
              >
                <Icon
                  className="w"
                  icon={"ph:phone-bold"}
                  width={24}
                  height={24}
                />
                {contactInfo?.phone || "+1-212-456-789"}
              </Link>
            </div>
            <div className="md:hidden">
              <button
                onClick={() => setNavbarOpen(!navbarOpen)}
                className={`flex rounded-full items-center gap-3 p-2 sm:px-5 sm:py-3  font-semibold hover:cursor-pointer  duration-300 ${
                  isHomepage
                    ? sticky
                      ? "text-white bg-primary  dark:bg-white dark:text-dark  dark:hover:bg-dark dark:hover:text-white hover:bg-white hover:text-dark"
                      : "text-dark  bg-primary  text-white dark:text-dark hover:bg-primary hover:text-white"
                    : "bg-primary text-white  hover:bg-dark hover:text-white dark:bg-white dark:text-dark dark:hover:bg-primary dark:hover:text-white"
                }`}
                aria-label="Toggle mobile menu"
              >
                <span>
                  <Icon icon={"ph:list"} width={24} height={24} />
                </span>
                <span className="hidden sm:block">Menu</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {navbarOpen && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/50 z-[3001]" />
      )}

      <div
        ref={sideMenuRef}
        className={`fixed top-0 right-0 h-full w-full bg-dark shadow-lg transition-transform duration-300 max-w-2xl ${
          navbarOpen ? "translate-x-0" : "translate-x-full"
        } z-[3002] px-20 overflow-auto no-scrollbar`}
      >
        <div className="flex flex-col h-full justify-between">
          <div className="">
            <div className="flex items-center justify-start py-10">
              <button
                onClick={() => setNavbarOpen(false)}
                aria-label="Close mobile menu"
                className="bg-white p-3 rounded-full hover:cursor-pointer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="none"
                    stroke="black"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <nav
              className="flex flex-col items-start gap-4"
              key={`mobile-${currentLocale}`}
            >
              <ul className="w-full">
                {translatedNavLinks.map((item, index) =>
                  item.hasDropdown ? (
                    <li
                      key={`${currentLocale}-mobile-${index}`}
                      className="w-full"
                    >
                      <Link
                        href={item.href}
                        className="py-3 text-3xl sm:text-5xl font-medium text-white/40 rounded-full hover:text-primary"
                        onClick={() => setNavbarOpen(false)}
                      >
                        {item.labelKey}
                      </Link>
                      <ul className="ml-8 mt-2 space-y-2">
                        {propertyDropdownLinks.map(
                          (dropdownItem, dropdownIndex) => (
                            <li key={`mobile-dropdown-${dropdownIndex}`}>
                              <Link
                                href={dropdownItem.href}
                                className="block py-2 text-xl text-white/60 hover:text-primary transition-colors duration-200"
                                onClick={() => setNavbarOpen(false)}
                              >
                                {dropdownItem.labelKey}
                              </Link>
                            </li>
                          )
                        )}
                      </ul>
                    </li>
                  ) : (
                    <li
                      key={`${currentLocale}-mobile-${index}`}
                      className="w-full"
                    >
                      <Link
                        href={item.href}
                        className="py-3 text-3xl sm:text-5xl font-medium text-white/40 rounded-full hover:text-primary"
                        onClick={() => setNavbarOpen(false)}
                      >
                        {item.labelKey}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </nav>
          </div>

          <div className="flex flex-col gap-1 my-16 text-white">
            <div className="mb-6" key={`labels-${currentLocale}`}>
              <p className="text-base sm:text-xm font-normal text-white/40 mb-3">
                {tHeader("language")}
              </p>
              <LanguageSelector
                className="md:hidden"
                flagSize={{ width: 24, height: 16 }}
                showText={false}
              />
            </div>

            <p
              className="text-base sm:text-xm font-normal text-white/40"
              key={`contact-label-${currentLocale}`}
            >
              {tHeader("contact")}
            </p>
            <Link
              href={`mailto:${contactInfo?.supportEmail || "hello@carmen.com"}`}
              className="text-base sm:text-xm font-medium text-inherit hover:text-primary"
            >
              {contactInfo?.supportEmail || "hello@carmen.com"}
            </Link>
            <Link
              href={`tel:${contactInfo?.phone || "+1-212-456-7890"}`}
              className="text-base sm:text-xm font-medium text-inherit hover:text-primary"
            >
              {contactInfo?.phone || "+1-212-456-7890"}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
