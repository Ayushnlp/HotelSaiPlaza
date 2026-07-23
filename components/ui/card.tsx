"use client";

import React from "react";
import { cn } from "@/lib/utils";

export const Card = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "rounded-2xl glass-card overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-gold-500/30",
        className
      )}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return <div className={cn("p-6 pb-3", className)}>{children}</div>;
};

export const CardContent = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return <div className={cn("p-6 pt-0", className)}>{children}</div>;
};

export const CardFooter = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return <div className={cn("p-6 pt-0 border-t border-gray-100 dark:border-gray-800/60 mt-auto", className)}>{children}</div>;
};
