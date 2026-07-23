import { HOTEL_INFO } from './constants';

export function getHotelJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    name: HOTEL_INFO.name,
    description: HOTEL_INFO.subHeading,
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://hotelsaiplaza.com',
    telephone: HOTEL_INFO.phone,
    email: HOTEL_INFO.email,
    priceRange: '₹2499 - ₹8999',
    starRating: {
      '@type': 'Rating',
      ratingValue: '5',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: HOTEL_INFO.rating.toString(),
      reviewCount: HOTEL_INFO.reviewsCount.toString(),
      bestRating: '5',
      worstRating: '1',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: HOTEL_INFO.address.street,
      addressLocality: HOTEL_INFO.address.city,
      addressRegion: HOTEL_INFO.address.state,
      postalCode: HOTEL_INFO.address.pincode,
      addressCountry: HOTEL_INFO.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '26.4385',
      longitude: '82.5278',
    },
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Free WiFi', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Free Parking', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Restaurant', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Banquet Hall', value: true },
      { '@type': 'LocationFeatureSpecification', name: '24/7 Front Desk', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Air Conditioning', value: true },
    ],
    hasMap: HOTEL_INFO.googleMapsEmbed,
    near: {
      '@type': 'TrainStation',
      name: 'Akbarpur Railway Station',
    },
  };
}
