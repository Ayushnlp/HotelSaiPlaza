"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { BookingSection } from "@/components/sections/booking-section";
import { Badge } from "@/components/ui/badge";

function BookingContent() {
  const searchParams = useSearchParams();
  const roomParam = searchParams.get("room") || undefined;

  return (
    <div className="pt-28 pb-12 min-h-screen bg-gray-50 dark:bg-luxury-dark">
      <BookingSection defaultRoom={roomParam} />
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={
      <div className="pt-32 pb-24 text-center text-gold-500 font-serif">
        Loading Hotel Sai Plaza Booking Engine...
      </div>
    }>
      <BookingContent />
    </Suspense>
  );
}
