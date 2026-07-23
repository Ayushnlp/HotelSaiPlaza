export type RoomCategory = 'All' | 'Deluxe' | 'Executive' | 'Suite';

export interface RoomAmenity {
  name: string;
  icon: string;
}

export interface Room {
  id: string;
  name: string;
  slug: string;
  category: RoomCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  size: string;
  capacity: string;
  bedType: string;
  image: string;
  gallery: string[];
  description: string;
  features: string[];
  amenities: RoomAmenity[];
  isPopular?: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Indian' | 'Chinese' | 'South Indian' | 'Tandoor' | 'Breakfast Buffet';
  image: string;
  isChefSpecial?: boolean;
  isVegetarian?: boolean;
}

export interface EventPackage {
  id: string;
  title: string;
  type: 'Wedding' | 'Birthday' | 'Reception' | 'Corporate Meetings' | 'Seminars';
  capacity: string;
  pricePerPlate: number;
  image: string;
  features: string[];
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Rooms' | 'Restaurant' | 'Hall' | 'Exterior' | 'Reception' | 'Food';
  image: string;
  aspectRatio?: 'square' | 'portrait' | 'landscape';
}

export interface Review {
  id: string;
  author: string;
  role?: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  source: 'Google Review' | 'TripAdvisor' | 'Booking.com';
}

export interface Attraction {
  id: string;
  name: string;
  distance: string;
  duration: string;
  description: string;
  category: 'Transit' | 'Shopping' | 'Spiritual' | 'Sightseeing';
  image: string;
}

export interface BookingFormData {
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  roomType: string;
  specialRequests?: string;
}
