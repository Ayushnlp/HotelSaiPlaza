import { Room, MenuItem, EventPackage, GalleryItem, Review, Attraction } from '@/types';

export const HOTEL_INFO = {
  name: 'Hotel Sai Plaza',
  tagline: 'Experience Luxury Like Never Before',
  subHeading: 'Hotel Sai Plaza welcomes you to an unforgettable stay near Akbarpur Railway Station, Ambedkar Nagar, Uttar Pradesh.',
  category: '5 Star Luxury Hotel & Wedding Venue',
  location: 'Near Akbarpur Railway Station, Ambedkar Nagar, Uttar Pradesh, India',
  address: {
    street: 'Station Road, Near Akbarpur Railway Station',
    city: 'Akbarpur',
    district: 'Ambedkar Nagar',
    state: 'Uttar Pradesh',
    pincode: '224122',
    country: 'India',
  },
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  email: 'info@hotelsaiplaza.com',
  workingHours: '24 Hours Open / 7 Days a Week',
  checkInTime: '12:00 PM',
  checkOutTime: '11:00 AM',
  rating: 4.9,
  reviewsCount: 1480,
  googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14349.567085375704!2d82.5278455!3d26.4385152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39908cf496666667%3A0x6b7b7b7b7b7b7b7b!2sAkbarpur%20Railway%20Station!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
};

export const HOTEL_FEATURES = [
  {
    id: 'rooms',
    title: 'Luxury Rooms',
    description: 'Opulently furnished suites with premium linens and smart climate control.',
    icon: 'BedDouble',
  },
  {
    id: 'wifi',
    title: 'Free High-Speed WiFi',
    description: 'Seamless 5G Wi-Fi connectivity throughout the hotel premises.',
    icon: 'Wifi',
  },
  {
    id: 'parking',
    title: 'Valet & Free Parking',
    description: 'Spacious secure parking facility monitored 24/7 with CCTV.',
    icon: 'Car',
  },
  {
    id: 'restaurant',
    title: 'Multi-Cuisine Dining',
    description: 'Savor gourmet Indian, Chinese, South Indian & Tandoori delicacies.',
    icon: 'UtensilsCrossed',
  },
  {
    id: 'banquet',
    title: 'Grand Banquet Hall',
    description: 'State-of-the-art hall for marriages, receptions & corporate seminars.',
    icon: 'Sparkles',
  },
  {
    id: 'family',
    title: 'Family Friendly',
    description: 'Dedicated family rooms, kid-friendly dining & tailored hospitality.',
    icon: 'HeartHandshake',
  },
  {
    id: 'reception',
    title: '24x7 Front Desk',
    description: 'Round-the-clock concierge, express check-in & room service.',
    icon: 'Clock',
  },
  {
    id: 'location',
    title: 'Near Railway Station',
    description: 'Just 2 minutes walk from Akbarpur Railway Station for easy transit.',
    icon: 'Train',
  },
];

export const HOTEL_STATS = [
  { label: 'Years Experience', count: 12, suffix: '+' },
  { label: 'Happy Guests', count: 45000, suffix: '+' },
  { label: 'Luxury Rooms', count: 48, suffix: '+' },
  { label: 'Events Hosted', count: 850, suffix: '+' },
];

export const ROOMS_DATA: Room[] = [
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    slug: 'deluxe-room',
    category: 'Deluxe',
    price: 2499,
    originalPrice: 3499,
    rating: 4.8,
    reviewsCount: 320,
    size: '320 sq.ft',
    capacity: '2 Adults + 1 Child',
    bedType: 'King Size Bed',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Elegant deluxe room equipped with high-speed Wi-Fi, air conditioning, smart TV, and modern bathroom amenities for a serene luxury stay.',
    features: ['Split AC', '55 inch Smart TV', 'High-Speed Wi-Fi', 'Luxury Bathroom', '24/7 Room Service'],
    amenities: [
      { name: 'Air Conditioning', icon: 'Wind' },
      { name: 'Free Wi-Fi', icon: 'Wifi' },
      { name: 'Smart TV', icon: 'Tv' },
      { name: 'Attached Bath', icon: 'Bath' },
      { name: 'Coffee Maker', icon: 'Coffee' },
      { name: 'Mini Fridge', icon: 'Refrigerator' }
    ],
    isPopular: false
  },
  {
    id: 'executive-room',
    name: 'Executive Gold Suite',
    slug: 'executive-room',
    category: 'Executive',
    price: 3999,
    originalPrice: 5499,
    rating: 4.9,
    reviewsCount: 450,
    size: '450 sq.ft',
    capacity: '2 Adults + 2 Children',
    bedType: 'Super King Bed',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Designed for corporate travelers & discerning guests featuring a dedicated work console, city views, plush seating lounge, and complimentary breakfast.',
    features: ['City View Window', 'Work Desk & Ergonomic Chair', 'Complimentary Breakfast', 'Mini Bar', 'Plush Robes'],
    amenities: [
      { name: 'Climate Control AC', icon: 'Wind' },
      { name: 'High Speed WiFi', icon: 'Wifi' },
      { name: '65" OLED TV', icon: 'Tv' },
      { name: 'Rain Shower', icon: 'ShowerHead' },
      { name: 'Express Check-In', icon: 'KeyRound' }
    ],
    isPopular: true
  },
  {
    id: 'family-suite',
    name: 'Royal Family Suite',
    slug: 'family-suite',
    category: 'Suite',
    price: 5499,
    originalPrice: 7499,
    rating: 5.0,
    reviewsCount: 290,
    size: '650 sq.ft',
    capacity: '4 Adults + 2 Children',
    bedType: '2 King Beds',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Spacious interconnecting suite crafted for families with living room sofa lounge, dual bathrooms, and personalized butler service.',
    features: ['2 Separate Bedrooms', 'Living Room Sofa Area', 'Dual Modern Bathrooms', 'Complimentary Dining Discount', '24/7 Butler Service'],
    amenities: [
      { name: 'Dual AC Units', icon: 'Wind' },
      { name: 'Ultra High Speed WiFi', icon: 'Wifi' },
      { name: '2 Smart TVs', icon: 'Tv' },
      { name: 'Luxury Bathtub', icon: 'Bath' },
      { name: 'Tea/Coffee Maker', icon: 'Coffee' }
    ],
    isPopular: true
  },
  {
    id: 'presidential-suite',
    name: 'Sai Imperial Presidential Suite',
    slug: 'presidential-suite',
    category: 'Suite',
    price: 8999,
    originalPrice: 11999,
    rating: 5.0,
    reviewsCount: 180,
    size: '950 sq.ft',
    capacity: '4 Adults',
    bedType: 'Royal California King',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'The pinnacle of luxury in Ambedkar Nagar featuring gold interior accents, Jacuzzi bath, private dining balcony, and VIP lounge access.',
    features: ['Private Jacuzzi Tub', 'Panoramic Balcony View', 'VIP Lounge Access', 'Private Chef Service on Demand', 'Airport/Station Transfers'],
    amenities: [
      { name: 'Jacuzzi & Steam', icon: 'Sparkles' },
      { name: 'Premium Sound Bar', icon: 'Volume2' },
      { name: 'Full Bar Counter', icon: 'Wine' },
      { name: 'Dedicated Butler', icon: 'UserCheck' }
    ],
    isPopular: false
  }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: 'Dal Makhani Gold Special',
    description: 'Black lentils slow cooked overnight in clay oven, enriched with white butter and fresh cream.',
    price: 345,
    category: 'Indian',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    isChefSpecial: true,
    isVegetarian: true,
  },
  {
    id: 'm2',
    name: 'Paneer Butter Masala',
    description: 'Soft cottage cheese cubes cooked in rich buttery tomato gravy with fragrant spices.',
    price: 385,
    category: 'Indian',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    isChefSpecial: false,
    isVegetarian: true,
  },
  {
    id: 'm3',
    name: 'Amritsari Stuffed Naan & Chole',
    description: 'Crispy tandoori naan stuffed with spicy potatoes and paneer, served with authentic Amritsari chole.',
    price: 295,
    category: 'Tandoor',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    isChefSpecial: true,
    isVegetarian: true,
  },
  {
    id: 'm4',
    name: 'Veg Dum Biryani Royal',
    description: 'Long grain Basmati rice layered with fresh garden veggies and saffron aroma in clay pot.',
    price: 365,
    category: 'Indian',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    isChefSpecial: true,
    isVegetarian: true,
  },
  {
    id: 'm5',
    name: 'Chilli Paneer & Hakka Noodles',
    description: 'Wok tossed noodles with crunchy bell peppers alongside tangy Indo-Chinese cottage cheese.',
    price: 325,
    category: 'Chinese',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
    isChefSpecial: false,
    isVegetarian: true,
  },
  {
    id: 'm6',
    name: 'Special Masala Dosa Platter',
    description: 'Crisp golden crepe stuffed with spiced potato mash, served with 3 coconut chutneys and hot sambar.',
    price: 220,
    category: 'South Indian',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80',
    isChefSpecial: false,
    isVegetarian: true,
  },
  {
    id: 'm7',
    name: 'Grand Sai Breakfast Buffet',
    description: 'Unlimited breakfast counter with live Dosa station, Poori Bhaji, Fresh Juices, Tea/Coffee & Fruits.',
    price: 499,
    category: 'Breakfast Buffet',
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=800&q=80',
    isChefSpecial: true,
    isVegetarian: true,
  },
  {
    id: 'm8',
    name: 'Tandoori Malai Broccoli',
    description: 'Tender broccoli florets marinated in cream, cheese and mild cardamom spices, charred to perfection.',
    price: 350,
    category: 'Tandoor',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
    isChefSpecial: true,
    isVegetarian: true,
  }
];

export const BANQUET_PACKAGES: EventPackage[] = [
  {
    id: 'wedding',
    title: 'Grand Royal Wedding Venue',
    type: 'Wedding',
    capacity: '500 - 1200 Guests',
    pricePerPlate: 950,
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80',
    description: 'Turn your dream wedding into reality with custom thematic stage decoration, LED screens, crystal chandeliers, and lavish multi-course buffet.',
    features: ['Centralized Air Conditioning', 'Bridal Dressing Suite', 'Grand Entrance Setup', 'Live Catering Stations', 'DJ Sound & Stage Lights']
  },
  {
    id: 'reception',
    title: 'Luxury Reception & Sangeet',
    type: 'Reception',
    capacity: '300 - 800 Guests',
    pricePerPlate: 850,
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80',
    description: 'Electrifying atmosphere for musical sangeet and elegant evening receptions with flexible seating arrangements.',
    features: ['Wooden Dance Floor', 'High-End Audio Setup', 'Mocktail Bar Lounge', 'Valet Parking Assistance']
  },
  {
    id: 'corporate',
    title: 'Corporate Conference & Seminars',
    type: 'Corporate Meetings',
    capacity: '50 - 300 Delegates',
    pricePerPlate: 650,
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    description: 'Equipped with 4K projectors, collar microphones, high-speed Wi-Fi, podium, and high-tea buffet packages.',
    features: ['High-Definition Projector', 'Collar & Cordless Mics', 'Podium & Whiteboards', 'Buffet Lunch & High-Tea']
  },
  {
    id: 'birthday',
    title: 'Birthday & Anniversary Parties',
    type: 'Birthday',
    capacity: '50 - 250 Guests',
    pricePerPlate: 550,
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80',
    description: 'Fun-filled celebratory party setups with customized balloon backdrops, cake table setup, and kid-friendly menu choices.',
    features: ['Custom Theme Décor', 'Cake Cutting Stage', 'Audio System', 'Kid Friendly Buffet']
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'g1', title: 'Luxury Hotel Exterior', category: 'Exterior', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80', aspectRatio: 'landscape' },
  { id: 'g2', title: 'Royal Reception Lounge', category: 'Reception', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80', aspectRatio: 'portrait' },
  { id: 'g3', title: 'Executive Gold Suite', category: 'Rooms', image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80', aspectRatio: 'landscape' },
  { id: 'g4', title: 'Gourmet Dining Restaurant', category: 'Restaurant', image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80', aspectRatio: 'square' },
  { id: 'g5', title: 'Grand Banquet Hall Night Setup', category: 'Hall', image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80', aspectRatio: 'landscape' },
  { id: 'g6', title: 'Authentic Tandoori Platter', category: 'Food', image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1000&q=80', aspectRatio: 'portrait' },
  { id: 'g7', title: 'Deluxe Suite King Bed', category: 'Rooms', image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80', aspectRatio: 'landscape' },
  { id: 'g8', title: 'Grand Wedding Reception Hall', category: 'Hall', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=80', aspectRatio: 'landscape' },
  { id: 'g9', title: 'Chef Signature Dal Makhani', category: 'Food', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80', aspectRatio: 'square' },
];

export const REVIEWS_DATA: Review[] = [
  {
    id: 'r1',
    author: 'Rajesh Kumar Singh',
    role: 'Business Traveler',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: '2 weeks ago',
    comment: 'The location near Akbarpur Railway Station made my transit effortless. The Executive Room felt like a 5-star property in Delhi! Highly recommended for family & business trips.',
    source: 'Google Review'
  },
  {
    id: 'r2',
    author: 'Priya Sharma',
    role: 'Bride - Wedding Function',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: '1 month ago',
    comment: 'We organized my sister wedding at Hotel Sai Plaza Banquet Hall. The decoration, lighting, and catering were world-class! Every guest complimented the food quality.',
    source: 'Google Review'
  },
  {
    id: 'r3',
    author: 'Dr. Amit Tripathi',
    role: 'Local Resident',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: '3 weeks ago',
    comment: 'Best multi-cuisine restaurant in Ambedkar Nagar! Their Dal Makhani and Tandoori Naan are unbeatable. Modern ambiance with super courteous staff.',
    source: 'TripAdvisor'
  },
  {
    id: 'r4',
    author: 'Vikram & Ananya',
    role: 'Family Vacationers',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: '1 month ago',
    comment: 'Stayed in the Royal Family Suite. Cleanliness was 10/10, AC working smoothly, 24/7 hot water, and instant room service. Will definitely stay here again!',
    source: 'Booking.com'
  }
];

export const NEARBY_ATTRACTIONS: Attraction[] = [
  {
    id: 'a1',
    name: 'Akbarpur Railway Station',
    distance: '200 Meters',
    duration: '2 Mins Walk',
    description: 'Major railway junction providing easy connectivity to Lucknow, Varanasi, Ayodhya, and Delhi.',
    category: 'Transit',
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'a2',
    name: 'Akbarpur Main Market',
    distance: '1.2 km',
    duration: '5 Mins Drive',
    description: 'Vibrant local shopping market famous for traditional ethnic wear, jewelry, and local handicrafts.',
    category: 'Shopping',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'a3',
    name: 'Shiv Baba Temple',
    distance: '4.5 km',
    duration: '10 Mins Drive',
    description: 'Revered spiritual temple in Ambedkar Nagar attracting thousands of devotees daily for peace and blessings.',
    category: 'Spiritual',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'a4',
    name: 'Shravan Kshetra Teerth',
    distance: '14 km',
    duration: '20 Mins Drive',
    description: 'Historic mythological site linked with the Ramayana epic, surrounded by serene natural greenery.',
    category: 'Sightseeing',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80'
  }
];
