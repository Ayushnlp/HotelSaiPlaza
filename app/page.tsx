import { HeroSection } from "@/components/sections/hero-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { AboutSection } from "@/components/sections/about-section";
import { RoomsSection } from "@/components/sections/rooms-section";
import { RestaurantSection } from "@/components/sections/restaurant-section";
import { BanquetSection } from "@/components/sections/banquet-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { TestimonialSection } from "@/components/sections/testimonial-section";
import { AttractionsSection } from "@/components/sections/attractions-section";
import { BookingSection } from "@/components/sections/booking-section";
import { MapSection } from "@/components/sections/map-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <AboutSection />
      <RoomsSection limit={3} />
      <RestaurantSection />
      <BanquetSection />
      <GallerySection limit={6} />
      <TestimonialSection />
      <AttractionsSection />
      <BookingSection />
      <MapSection />
    </>
  );
}
