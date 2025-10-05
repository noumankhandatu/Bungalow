"use client";

import { useParams } from "next/navigation";
import { Icon } from "@iconify/react";
import { Link } from "@/i18n/navigation";

export default function CategoryLanding() {
  const { slug } = useParams();

  return (
    <section className="relative !pt-44 pb-20">
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 text-white bg-primary py-3 px-4 rounded-full w-fit hover:bg-dark duration-300"
          >
            <Icon icon={"ph:arrow-left"} width={20} height={20} />
            <span>Home</span>
          </Link>
        </div>
        <h1 className="lg:text-52 text-40 font-semibold text-dark dark:text-white mt-8 capitalize break-words">
          {String(slug).replaceAll("-", " ")}
        </h1>
        <p className="text-dark/50 dark:text-white/50 mt-4">
          Category page placeholder. We can fetch and list properties under this
          category next.
        </p>
      </div>
    </section>
  );
}
