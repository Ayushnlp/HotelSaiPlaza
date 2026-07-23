# Hotel Sai Plaza - Production Luxury Hotel & Event Venue Website

A state-of-the-art, production-ready luxury 5-star feel web application built for **Hotel Sai Plaza** located near Akbarpur Railway Station, Ambedkar Nagar, Uttar Pradesh, India.

![Hotel Sai Plaza](https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80)

## 🌟 Key Features

- **Luxury Gold & Dark Aesthetic**: Modern glassmorphic design system featuring luxury gold (`#D4AF37`), dark accents, soft shadows, Playfair Display headers, and Poppins body typography.
- **8 Complete Pages**:
  1. **Home (`/`)**: Fullscreen hero, luxury hotel amenities, brand story, room showcase, gourmet restaurant preview, banquet hall highlights, masonry photo gallery preview, verified 5-star reviews, nearby attractions, booking form, and interactive Google Map.
  2. **Rooms & Suites (`/rooms`)**: Deluxe Room, Executive Suite, Royal Family Suite, and Presidential Suite with category filters, room dimensions, bed types, capacity, and instant booking.
  3. **Multi-Cuisine Dining (`/restaurant`)**: North Indian, Tandoori, Indo-Chinese, South Indian, and Breakfast Buffet menus with chef specials, category tabs, and table reservation workflows.
  4. **Grand Banquet Hall (`/banquet-hall`)**: Wedding, reception, corporate conference, birthday bash venue packages with capacity specifications and catering options.
  5. **Photo Gallery (`/gallery`)**: Responsive photo showcase with category filtering (Rooms, Restaurant, Hall, Exterior, Food) and full-screen image Lightbox modal.
  6. **About Us (`/about`)**: Brand heritage, vision, mission, hospitality principles, and animated statistics counters.
  7. **Contact Us (`/contact`)**: Interactive inquiry form with Zod validation, location map embed, phone, email, operating hours, and directions.
  8. **Book Now (`/book`)**: Live room selection, guest count, check-in/check-out date picker, rate calculation, and WhatsApp booking integration.
- **WhatsApp Integration**: Floating WhatsApp action button & instant booking link generator with pre-filled guest details.
- **Interactive Lightbox Modal**: High-res fullscreen photo viewer for gallery and room photos.
- **SEO & Schema.org**: Pre-configured with OpenGraph metadata, Twitter cards, dynamic `sitemap.xml`, `robots.txt`, and Schema.org `Hotel` & `LocalBusiness` JSON-LD structured data.
- **Dark & Light Mode**: Toggle theme built with smooth transitions.
- **Deployment Ready**: Included `vercel.json` and `netlify.toml` configurations.

---

## 🛠️ Technology Stack

- **Framework**: Next.js (Latest App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS, Vanilla CSS Glassmorphism
- **Animations**: Framer Motion
- **Icons**: Lucide React Icons
- **Form Handling**: React Hook Form
- **Validation**: Zod Schema Validation
- **Images**: Next.js Image Optimization with Unsplash CDN

---

## 📁 Directory Structure

```
├── app/
│   ├── layout.tsx                # Root layout with fonts, JSON-LD, navbar, footer & WhatsApp CTA
│   ├── page.tsx                  # Complete Home Page
│   ├── rooms/page.tsx            # Rooms & Suites Catalog Page
│   ├── restaurant/page.tsx       # Dining & Multi-Cuisine Menu Page
│   ├── banquet-hall/page.tsx     # Banquet Hall & Event Venue Page
│   ├── gallery/page.tsx          # Masonry Photo Gallery Page
│   ├── about/page.tsx            # Brand Heritage & Vision Page
│   ├── contact/page.tsx          # Contact Form & Google Maps Page
│   ├── book/page.tsx             # Booking Engine Page
│   ├── sitemap.ts                # Dynamic Sitemap Generator
│   ├── robots.ts                 # Dynamic Robots.txt Generator
│   └── globals.css               # Design Tokens, Glassmorphism, & Custom Scrollbars
├── components/
│   ├── layout/
│   │   ├── navbar.tsx            # Sticky Glassmorphism Navbar & Mobile Drawer
│   │   ├── footer.tsx            # Luxury Footer
│   │   └── whatsapp-button.tsx   # Floating WhatsApp & Action Buttons
│   ├── ui/
│   │   ├── button.tsx            # Gold & Luxury Styled Buttons
│   │   ├── card.tsx              # Glass Card Containers
│   │   ├── badge.tsx             # Gold Pill Badges
│   │   ├── lightbox.tsx          # Interactive Fullscreen Photo Viewer
│   │   ├── skeleton.tsx          # Loading State Skeletons
│   │   ├── counter.tsx           # Animated Number Counter
│   │   └── theme-toggle.tsx      # Dark / Light Theme Toggle
│   └── sections/
│       ├── hero-section.tsx      # Fullscreen Hero with Animated Headline
│       ├── features-section.tsx  # Key Amenities Grid
│       ├── about-section.tsx     # Brand Story & Animated Stats
│       ├── rooms-section.tsx     # Accommodations Grid
│       ├── restaurant-section.tsx# Cuisine Showcase
│       ├── banquet-section.tsx   # Venue Packages
│       ├── gallery-section.tsx   # Photo Showcase Preview
│       ├── testimonial-section.tsx # 5-Star Reviews Grid
│       ├── attractions-section.tsx# Nearby Akbarpur Transit & Spots
│       ├── booking-section.tsx   # React Hook Form + Zod Reservation Form
│       └── map-section.tsx       # Location Map & Station Distance
├── lib/
│   ├── constants.ts              # Hotel Info, Rooms, Menu Items, Packages, Reviews
│   ├── utils.ts                  # Currency Formatters & WhatsApp Link Generator
│   ├── seo.ts                    # Dynamic OpenGraph Metadata Generator
│   └── schema.ts                 # JSON-LD Schema.org Hotel Data Generator
├── types/
│   └── index.ts                  # TypeScript Domain Types
├── .env.example                  # Environment Variables Template
├── vercel.json                   # Vercel Deployment Configuration
├── netlify.toml                  # Netlify Deployment Configuration
├── tailwind.config.ts            # Tailwind Custom Palette & Font Configurations
├── tsconfig.json                 # TypeScript Settings
└── package.json                  # Dependencies & Scripts
```

---

## 🚀 Quick Start & Local Execution

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
npm run start
```

---

## 🏢 Hotel Location & Contact Information

**Hotel Name:** Hotel Sai Plaza  
**Location:** Near Akbarpur Railway Station, Ambedkar Nagar, Uttar Pradesh - 224122, India  
**Helpline:** +91 98765 43210  
**Email:** info@hotelsaiplaza.com  
**Working Hours:** 24 Hours Open / 7 Days a Week  
