import type { Metadata } from "next";
import "./globals.css";
import { HOTEL_INFO } from "@/lib/constants";
import { constructMetadata } from "@/lib/seo";
import { getHotelJsonLd } from "@/lib/schema";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingActionButtons } from "@/components/layout/whatsapp-button";

export const metadata: Metadata = constructMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getHotelJsonLd();

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-white dark:bg-luxury-black text-gray-900 dark:text-gray-100 font-sans antialiased min-h-screen flex flex-col justify-between">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActionButtons />
      </body>
    </html>
  );
}
