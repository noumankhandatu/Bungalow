"use client";
import React from "react";

const StateMessage: React.FC<{ type: "loading" | "error" | "empty"; message: string }> = ({ type, message }) => {
  const color = type === "error" ? "text-red-500" : "text-dark/50 dark:text-white/50";
  return (
    <section className="!pt-44 pb-20">
      <div className="container mx-auto max-w-8xl px-5 2xl:px-0">
        <p className={`text-center ${color}`}>{message}</p>
      </div>
    </section>
  );
};

export default StateMessage;


