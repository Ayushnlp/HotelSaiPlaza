import { Metadata } from 'next';
import { HOTEL_INFO } from './constants';

export const defaultSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://hotelsaiplaza.com';

export function constructMetadata({
  title = `${HOTEL_INFO.name} | Luxury Hotel Near Akbarpur Railway Station`,
  description = `${HOTEL_INFO.name} offers premium stay, luxury rooms, multi-cuisine restaurant & grand banquet hall near Akbarpur Railway Station, Ambedkar Nagar, UP. Book your stay today!`,
  image = '/assets/hero-bg.jpg',
  noIndex = false,
}: {
  title?: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
} = {}): Metadata {
  return {
    title,
    description,
    keywords: [
      'Hotel Sai Plaza',
      'Luxury Hotel in Akbarpur',
      'Hotel near Akbarpur Railway Station',
      'Ambedkar Nagar Hotel',
      'Best Hotel in Akbarpur',
      'Banquet Hall in Akbarpur',
      'Marriage Lawn Ambedkar Nagar',
      'Restaurant near Akbarpur Station',
      'Family Hotel Uttar Pradesh'
    ],
    authors: [{ name: HOTEL_INFO.name }],
    creator: HOTEL_INFO.name,
    metadataBase: new URL(defaultSiteUrl),
    openGraph: {
      title,
      description,
      url: defaultSiteUrl,
      siteName: HOTEL_INFO.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${HOTEL_INFO.name} Luxury Hotel`,
        },
      ],
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
      creator: '@hotelsaiplaza',
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}
