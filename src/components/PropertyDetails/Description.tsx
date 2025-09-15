"use client";
import React from "react";
import Image from "next/image";

type Props = {
  title?: string;
  text?: string | null;
  className?: string;
  imageSrc?: string;
  imageAlt?: string;
};

const Description: React.FC<Props> = ({
  title = "Description",
  text,
  className = "",
  imageSrc,
  imageAlt = "",
}) => {
  const content = text && text.trim().length > 0 ? text : "No description available.";
  return (
    <div className={`flex flex-col gap-5 ${className}`}>
      <h3 className="text-lg font-semibold text-dark dark:text-white mb-4">{title}</h3>
      <p className="text-dark dark:text-white text-xm ">{content}</p>
      {imageSrc ? (
        <div className="mt-2">
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={1200}
            height={400}
            className="w-full h-[400px] rounded-lg object-cover"
            unoptimized={true}
          />
        </div>
      ) : null}
    </div>
  );
};

export default Description;


