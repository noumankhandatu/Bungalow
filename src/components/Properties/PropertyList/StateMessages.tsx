/* eslint-disable import/no-anonymous-default-export */
"use client";
import React from "react";

export const ErrorMessage: React.FC<{ message: string }> = ({ message }) => (
  <p className="text-center text-red-500">{message}</p>
);

export const EmptyMessage: React.FC = () => (
  <p className="text-center text-dark/50 dark:text-white/50">
    No properties found.
  </p>
);

export default { ErrorMessage, EmptyMessage };
