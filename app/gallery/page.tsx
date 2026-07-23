"use client";

import React from "react";
import { GallerySection } from "@/components/sections/gallery-section";
import { Badge } from "@/components/ui/badge";

export default function GalleryPage() {
  return (
    <div className="pt-28 pb-12 bg-white dark:bg-luxury-black min-h-screen">
      <GallerySection />
    </div>
  );
}
