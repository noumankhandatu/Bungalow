import Link from "next/link";
import { Icon } from "@iconify/react";
import { FooterLinks } from "@/app/api/footerlinks";

const socialLinks = [
  {
    href: "#",
    icon: "ph:x-logo-bold",
    label: "X",
  },
  {
    href: "#",
    icon: "ph:facebook-logo-bold",
    label: "Facebook",
  },
  {
    href: "#",
    icon: "ph:instagram-logo-bold",
    label: "Instagram",
  },
];

const footerColumns = [
  { start: 0, end: 4, className: "md:col-span-3 sm:col-span-6 col-span-12" },
  { start: 4, end: 8, className: "md:col-span-2 sm:col-span-6 col-span-12" },
];

const legalLinks = [
  { href: "#", label: "Terms of service" },
  { href: "#", label: "Privacy policy" },
];

const Footer = () => {
  return (
    <footer className="relative z-10 bg-dark">
      <div className="container mx-auto max-w-8xl pt-14 px-4 sm:px-6 lg:px-0">
        <div className="flex lg:items-center justify-between items-end lg:gap-11 pb-14 border-b border-white/10 lg:flex-nowrap flex-wrap gap-6">
          <p
            className="text-white text-sm lg:max-w-1/5 w"
            style={{ color: "white" }}
          >
            Stay updated with the latest news, promotions, and exclusive offers.
          </p>
          <div className="flex lg:flex-row flex-col items-center lg:gap-10 gap-3">
            <div className="flex gap-2 lg:order-1 order-2">
              <input
                type="email"
                placeholder="Enter Your Email"
                className="rounded-full py-4 px-6 bg-white/10 placeholder:text-white text-white focus-visible:outline-0"
              />
              <button className="text-dark bg-white py-4 px-8 font-semibold rounded-full hover:bg-primary hover:text-white duration-300 hover:cursor-pointer">
                Subscribe
              </button>
            </div>
            <p
              style={{ color: "white" }}
              className="text-white/40 text-sm lg:max-w-[45%] order-1 lg:order-2 w"
            >
              By subscribing, you agree to receive our promotional emails. You
              can unsubscribe at any time.
            </p>
          </div>
          <div className="flex items-center gap-6">
            {socialLinks.map((item) => (
              <Link href={item.href} key={item.icon} aria-label={item.label}>
                <Icon
                  icon={item.icon}
                  width={24}
                  height={24}
                  className="text-white hover:text-primary duration-300"
                />
              </Link>
            ))}
          </div>
        </div>
        <div className="py-16 border-b border-white/10">
          <div className="grid grid-cols-12 sm:gap-10 gap-y-6">
            <div className="md:col-span-7 col-span-12">
              <h2
                style={{ color: "white" }}
                className="text-white leading-[1.2] text-40 font-medium mb-6 lg:max-w-3/4 w"
              >
                Begin your path to success contact us today.
              </h2>
              <Link
                href="/contactus"
                className="bg-primary text-base font-semibold py-4 px-8 rounded-full text-white hover:bg-white hover:text-dark duration-300 hover:cursor-pointer"
              >
                Get In Touch
              </Link>
            </div>
            {footerColumns.map((col, index) => (
              <div className={col.className} key={index}>
                <div className="flex flex-col gap-4 w-fit">
                  {FooterLinks.slice(col.start, col.end).map(
                    (item, itemIndex) => (
                      <div key={itemIndex}>
                        <Link
                          href={item.href}
                          className="text-white/40 text-xm hover:text-white"
                        >
                          {item.label}
                        </Link>
                      </div>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-between md:flex-nowrap flex-wrap items-center py-6 gap-6">
          <p style={{ color: "white" }} className="text-white/40 text-sm w">
            ©2025 Beyond - Design & Developed
          </p>
          <div className="flex gap-8 items-center">
            {legalLinks.map((item, index) => (
              <Link
                href={item.href}
                className="text-white/40 hover:text-primary text-sm"
                key={index}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
