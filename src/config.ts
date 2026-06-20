export interface SalonConfig {
  name: string;
  tagline: string;
  taglineSecondary: string;
  rating: number;
  reviewCount: number;
  phone: string;
  phoneNumberRaw: string;
  email: string;
  address: string;
  hours: {
    weekdays: string;
    saturdays: string;
    sundays: string;
  };
  mapsIframeUrl: string; // Embeddable map route
  socials: {
    instagram: string;
    facebook: string;
    whatsapp: string;
  };
}

export const SALON_CONFIG: SalonConfig = {
  name: "High Gloss",
  tagline: "Where Beauty Meets Brilliance",
  taglineSecondary: "A luxurious visual transformation crafted with absolute elegance and high-end styling expertise.",
  rating: 4.8,
  reviewCount: 334,
  phone: "+91 98765 43210",
  phoneNumberRaw: "+919876543210",
  email: "hello@highgloss.com",
  address: "Near Glen's Bakehouse, Lavelle Road, Bangalore, Karnataka - 560001",
  hours: {
    weekdays: "10:00 AM - 8:30 PM (Mon - Fri)",
    saturdays: "09:00 AM - 9:00 PM (Sat)",
    sundays: "10:00 AM - 7:00 PM (Sun)"
  },
  // High Gloss Beauty Parlour map iframe src
  mapsIframeUrl: "https://maps.google.com/maps?q=High%20Gloss%20Beauty%20Salon,%20Lavelle%20Road,%20Bengaluru&t=&z=15&ie=UTF8&iwloc=&output=embed",
  socials: {
    instagram: "https://instagram.com/highgloss_beautysalon",
    facebook: "https://facebook.com/highglossbangalore",
    whatsapp: "https://wa.me/919876543210?text=Hi%20High%20Gloss%20Beauty%20Salon!%20I'd%20like%20to%20book%20an%20appointment."
  }
};

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  priceStart: number;
  imageUrl: string;
  duration: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "hair-coloring",
    title: "Hair Coloring & Balayage",
    description: "Multi-dimensional balayage, custom highlights, and vibrant shades that reflect light with stunning glass-like shine.",
    priceStart: 3500,
    imageUrl: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80",
    duration: "120 mins"
  },
  {
    id: "haircut-styling",
    title: "Haircuts & Styling",
    description: "Precision cuts customized to your face shape, followed by our signature bouncy gloss blowout or runway styling.",
    priceStart: 950,
    imageUrl: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80",
    duration: "45 mins"
  },
  {
    id: "hair-smoothening",
    title: "Hair Smoothening",
    description: "Keratin therapy, cystine infusions, and smoothing treatments to deliver ultra-sleek, frizz-free, and strong locks.",
    priceStart: 5500,
    imageUrl: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&q=80",
    duration: "180 mins"
  },
  {
    id: "bridal-makeup",
    title: "Bridal & Glam Makeup",
    description: "Airbrushing, HD bridal highlights, and high-fashion aesthetic layouts designed to stun under photography and video lights.",
    priceStart: 8000,
    imageUrl: "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=600&q=80",
    duration: "90 mins"
  },
  {
    id: "skincare-facials",
    title: "Skincare & Facials",
    description: "HydraFacials, power glows, microdermabrasion, and facial-peeling rituals using selected premium clinical ampoules.",
    priceStart: 2200,
    imageUrl: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80",
    duration: "60 mins"
  },
  {
    id: "nail-art",
    title: "Nail Art & Extensions",
    description: "Luxurious gel extensions, intricate crystal accents, ombre chrome, and comprehensive hand-spa therapies.",
    priceStart: 1200,
    imageUrl: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80",
    duration: "45 mins"
  }
];

export interface BeforeAfterItem {
  id: string;
  title: string;
  subtitle: string;
  beforeUrl: string;
  afterUrl: string;
  description: string;
}

export const BEFORE_AFTER_DATA: BeforeAfterItem[] = [
  {
    id: "ba-hair-color",
    title: "Sunset Glow Balayage",
    subtitle: "Color Transformation",
    beforeUrl: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?w=800&q=80",
    afterUrl: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?w=800&q=80",
    description: "Witness dry, dull, brassy brown tones instantly dissolve into a dazzling, high-shimmer sunset copper-gold balayage with high-gloss finish."
  },
  {
    id: "ba-styling-cut",
    title: "Bouncy Layers Blowout",
    subtitle: "Precision Styling & Volume",
    beforeUrl: "https://images.unsplash.com/photo-1595853035070-59a39fe84de3?w=800&q=80",
    afterUrl: "https://images.unsplash.com/photo-1595853035070-59a39fe84de3?w=800&q=80",
    description: "Transition flat, lifeless strands into cascading, dimensional bouncy layers with our signature high-gloss blowout."
  },
  {
    id: "ba-nail-art",
    title: "High-Gloss Gel Art",
    subtitle: "Luxury Nail Transformation",
    beforeUrl: "https://images.unsplash.com/photo-1604654894610-df4906b147c2?w=800&q=80",
    afterUrl: "https://images.unsplash.com/photo-1604654894610-df4906b147c2?w=800&q=80",
    description: "Turn neglected naturally bare fingernails into an immaculate, ultra-glossy glass gel manicure styled with absolute designer precision."
  },
  {
    id: "ba-bridal-makeup",
    title: "Bridal Dewy Perfection",
    subtitle: "HD Glam Makeover",
    beforeUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
    afterUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
    description: "Witness the luxurious transition from fresh, raw minimal skin to a luminous, airbrushed glow with shimmering rose-gold eyes and juicy, glossy cheeks and lips."
  }
];

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  rating: number;
  text: string;
  avatarUrl: string;
  service: string;
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "t1",
    name: "Aanya Sen",
    initials: "AS",
    rating: 5,
    text: "Absolutely in love with my balayage! The team at High Gloss really understands texture and color depth. The glow-up is stunning, and my hair actually feels healthier!",
    avatarUrl: "https://i.pravatar.cc/100?img=1",
    service: "Sunset Glow Balayage"
  },
  {
    id: "t2",
    name: "Rhea Deshmukh",
    initials: "RD",
    rating: 5,
    text: "Best bridal makeup ever. I got so many compliments on my wedding day — it was high-end, beautifully dewy, lasted over 12 hours under heavy lighting, and looked so natural in photos.",
    avatarUrl: "https://i.pravatar.cc/100?img=2",
    service: "Bridal Prep Packages"
  },
  {
    id: "t3",
    name: "Kriti Sharma",
    initials: "KS",
    rating: 5,
    text: "Highly recommend their HydraFacials and skin rituals. The aesthetician customized the serum choices for my dry skin. Absolute state-of-the-art service and luxurious vibe.",
    avatarUrl: "https://i.pravatar.cc/100?img=3",
    service: "Skincare Glow Facials"
  },
  {
    id: "t4",
    name: "Pooja Hegde",
    initials: "PH",
    rating: 5,
    text: "High Gloss is literally an Instagram dream brought to life. Soft pink lighting, delicious complementary coffee, and incredibly professional stylists. My default hair hub now!",
    avatarUrl: "https://i.pravatar.cc/100?img=4",
    service: "Precision Haircut & Blowout"
  },
  {
    id: "t5",
    name: "Meera Nair",
    initials: "MN",
    rating: 5,
    text: "Their gel nail extensions are absolute art. Beautiful custom patterns, strong retention, and the gentlest hand massage afterward. Worth every Rupee!",
    avatarUrl: "https://i.pravatar.cc/100?img=5",
    service: "Signature Gel Extensions"
  }
];

export const GALLERY_IMAGES: string[] = [
  "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=500&q=80",
  "https://images.unsplash.com/photo-1633681926035-ec1ac984418a?w=500&q=80",
  "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=500&q=80",
  "https://images.unsplash.com/photo-1470259078422-826894b933aa?w=500&q=80",
  "https://images.unsplash.com/photo-1559599101-f09722fb4948?w=500&q=80",
  "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=500&q=80",
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&q=80",
  "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=500&q=80"
];

export interface PackageItem {
  id: string;
  name: string;
  price: number;
  tagline: string;
  isPopular: boolean;
  features: string[];
}

export const PACKAGES_DATA: PackageItem[] = [
  {
    id: "pkg-essential",
    name: "Essential Radiance",
    price: 3499,
    tagline: "Perfect for routine refreshment",
    isPopular: false,
    features: [
      "Custom Precision Haircut",
      "Power Keratin Express Hair Spa",
      "Hydrating Organic Vitamin Facial",
      "Luxury Deep manicure & pedicure",
      "Fresh Brewed Coffee or Herb Wine"
    ]
  },
  {
    id: "pkg-signature",
    name: "Signature Glow-Up",
    price: 6999,
    tagline: "The beloved iconic glam recipe",
    isPopular: true,
    features: [
      "Any Global Base Color OR Deep Gloss Highlights",
      "Signature Bouncy Volume blowout & styling",
      "Plumping HydraFacial Power Session",
      "Premium Gel Polish Manicure & Pedicure",
      "Personalized Color consultations",
      "Complementary Macarons & Prosecco Glass"
    ]
  },
  {
    id: "pkg-luxe",
    name: "The High Gloss Royalty",
    price: 12499,
    tagline: "Absolute royal pampering experience",
    isPopular: false,
    features: [
      "Full Premium Balayage + Repair Bond Treatment",
      "Advanced Ultra-Smooth Cystine Restorative Spa",
      "Vampire-Glow Gold Micro-Peeling Facial",
      "Full Set Crystal Studded Gel Extensions",
      "Signature Paraffin Care for Hands & Feet",
      "Luxury Chauffeur Pick-up within Bangalore",
      "Gourmet Dessert Plate & Premium Wine"
    ]
  }
];
