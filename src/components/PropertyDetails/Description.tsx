"use client";
import React from "react";
import Image from "next/image";
import SectionTitle from "./SectionTitle";
import { Button } from "@/components/ui/button";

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
  const content =
    text && text.trim().length > 0 ? text : "No description available.";

  const [isExpanded, setIsExpanded] = React.useState(false);
  const MAX_CHARS = 260;
  const isLong = content.length > MAX_CHARS;
  const displayText =
    isExpanded || !isLong ? content : `${content.slice(0, MAX_CHARS)}…`;
  return (
    <div className={`flex flex-col gap-5 ${className}`}>
      <SectionTitle>{title}</SectionTitle>
      <p className="text-dark dark:text-white text-xm whitespace-pre-line">
        {displayText}
      </p>
      {isLong ? (
        <div>
          <Button
            variant="link"
            size="sm"
            className="px-0"
            onClick={() => setIsExpanded((prev) => !prev)}
          >
            {isExpanded ? "Read less" : "Read more"}
          </Button>
        </div>
      ) : null}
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
