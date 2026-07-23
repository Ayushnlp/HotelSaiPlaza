"use client";

import React from "react";
import { cn } from "@/lib/utils";

export const Badge = ({
  className,
  variant = "gold",
  children,
}: {
  className?: string;
  variant?: "gold" | "dark" | "outline";
  children: React.ReactNode;
}) => {
  const styles = {
    gold: "bg-gold-500/15 text-gold-600 dark:text-gold-400 border border-gold-500/30",
    dark: "bg-luxury-black text-white dark:bg-white dark:text-black",
    outline: "border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
