import { Coffee, Wifi, Music, Car } from 'lucide-react';

export const CAFE_INFO = {
  name: "Lumina Coffee Collective",
  description: "Productivity meets serenity. The best co-working vibe in the city.",
  address: "Jl. Sudirman No. 45, Jakarta Pusat",
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.299948408016!2d106.80096697499042!3d-6.22412299376395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f14d79717c17%3A0xc6a8b1a3d3c7e7b6!2sSCBD%20Jakarta!5e0!3m2!1sen!2sid!4v1715421234567!5m2!1sen!2sid",
  hours: "Open Daily: 08:00 AM - 10:00 PM"
};

export const MENU_ITEMS = [
  {
    id: 1,
    name: "Ethiopian Yirgacheffe",
    description: "Bright acidity with floral notes and a tea-like body. Our signature pour-over.",
    price: "IDR 45.000",
    image: "https://picsum.photos/id/1060/400/400", 
    tag: "Best Seller"
  },
  {
    id: 2,
    name: "Truffle Mushroom Toast",
    description: "Sourdough bread topped with creamy wild mushrooms and truffle oil.",
    price: "IDR 65.000",
    image: "https://picsum.photos/id/1080/400/400",
    tag: "Signature"
  },
  {
    id: 3,
    name: "Iced Pistachio Latte",
    description: "Smooth espresso blended with homemade pistachio milk and sea salt cream.",
    price: "IDR 55.000",
    image: "https://picsum.photos/id/425/400/400",
    tag: "New"
  }
];

export const FEATURES = [
  {
    id: 1,
    title: "Premium Beans",
    description: "Single origin beans roasted by award-winning local roasters.",
    icon: Coffee
  },
  {
    id: 2,
    title: "Work Friendly",
    description: "High-speed 100Mbps WiFi and power outlets at every table.",
    icon: Wifi
  },
  {
    id: 3,
    title: "Weekend Acoustics",
    description: "Live jazz and acoustic sessions every Saturday night.",
    icon: Music
  },
  {
    id: 4,
    title: "Easy Access",
    description: "Located near the toll exit with spacious dedicated parking.",
    icon: Car
  }
];

export const GALLERY_IMAGES = [
  {
    id: 1,
    url: "https://picsum.photos/id/225/800/600",
    alt: "Minimalist Interior",
    caption: "Designed for focus"
  },
  {
    id: 2,
    url: "https://picsum.photos/id/431/800/600",
    alt: "Cozy Corner",
    caption: "Comfort in every corner"
  },
  {
    id: 3,
    url: "https://picsum.photos/id/63/800/600",
    alt: "Exterior View",
    caption: "A welcoming facade"
  }
];