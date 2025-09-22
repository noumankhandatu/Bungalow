"use client";
import React from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
};

const SectionTitle: React.FC<Props> = ({ children, className }) => {
  return (
    <h2
      className={`text-2xl md:text-3xl font-serif text-dark dark:text-white mb-6${
        className ? ` ${className}` : ""
      }`}
    >
      {children}
    </h2>
  );
};

export default SectionTitle;
