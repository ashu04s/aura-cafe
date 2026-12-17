import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Coffee,
  Sparkles,
  Menu,
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Heart,
  Search,
  Clock,
  MapPin,
  Phone,
  ArrowUp,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Star,
  Flame,
  Leaf,
  Calendar,
  Users,
  CheckCircle2,
  Award,
  Utensils,
  Send,
  Maximize2,
  Wind,
  Instagram,
  MessageCircle,
  Copy,
  ExternalLink,
  Sun,
  Moon,
  QrCode,
  SlidersHorizontal,
  Navigation,
  Printer,
  RotateCcw,
  Bot,
  Download,
} from 'lucide-react';

const INSTAGRAM_URL = 'https://www.instagram.com/aura_cafe01?hvrq=MXUyYW85bG9sdHVhMA==';
const WHATSAPP_NUMBER = '918571880893';
const DISPLAY_PHONE = '+91 85718 80893';
const WHATSAPP_CHAT_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const GOOGLE_MAPS_DIRECTIONS_URL = 'https://www.google.com/maps/search/?api=1&query=Aura+Cafe+Azad+Nagar+Hisar+Haryana';
const GOOGLE_REVIEWS_URL = 'https://www.google.com/search?q=Aura+Cafe+Azad+Nagar+Hisar+reviews';

const UI_TEXT = {
  en: {
    navHome: 'Home',
    navMenu: 'Menu',
    navCraft: 'Our Craft',
    navGallery: 'Ambiance',
    navReserve: 'Reserve',
    cart: 'Cart',
    bookTable: 'Book Table',
    heroTitle1: '{t.heroTitle1}',
    heroTitle2: '{t.heroTitle2}',
    exploreMenu: 'Explore Full Menu',
    reserveTable: 'Reserve a Table',
    previewEyebrow: "Chef's Signature Preview",
    previewTitle: '{t.previewTitle}',
    menuTitle: '{t.menuTitle}',
    galleryEyebrow: 'The Space & Flavors',
    galleryTitle: '{t.galleryTitle}',
    reviewsEyebrow: '{t.reviewsEyebrow}',
    reviewsTitle: '{t.reviewsTitle}',
    cartTitle: '{t.cartTitle}',
    orderSummary: 'Order Summary',
    placeWhatsapp: 'Place Order on WhatsApp',
  },
  hi: {
    navHome: 'होम',
    navMenu: 'मेनू',
    navCraft: 'हमारी खासियत',
    navGallery: 'माहौल',
    navReserve: 'टेबल बुक',
    cart: 'कार्ट',
    bookTable: 'टेबल बुक करें',
    heroTitle1: 'ताज़ा बेक्ड।',
    heroTitle2: 'प्यार से बना।',
    exploreMenu: 'पूरा मेनू देखें',
    reserveTable: 'टेबल बुक करें',
    previewEyebrow: 'शेफ़ की खास पसंद',
    previewTitle: 'ऑरा कैफ़े का ज़ायका',
    menuTitle: 'हर क्रेविंग के लिए खास',
    galleryEyebrow: 'माहौल और स्वाद',
    galleryTitle: 'हर कोने में अपनापन',
    reviewsEyebrow: 'गेस्ट रिव्यूज़',
    reviewsTitle: 'हमारे गेस्ट्स का प्यार',
    cartTitle: 'आपका ऑर्डर कार्ट',
    orderSummary: 'ऑर्डर समरी',
    placeWhatsapp: 'व्हाट्सएप पर ऑर्डर करें',
  },
};
const GOOGLE_MAPS_EMBED_URL = 'https://maps.google.com/maps?q=Azad+Nagar+Hisar+Haryana&t=&z=15&ie=UTF8&iwloc=&output=embed';

const DISH_ADDONS = [
  { id: 'cheese', label: 'Extra Cheese', price: 25 },
  { id: 'butter', label: 'Extra Butter', price: 15 },
  { id: 'dip', label: 'Jalapeno Cheese Dip', price: 20 },
  { id: 'periperi', label: 'Peri-Peri Sprinkle', price: 15 },
];
const SPICE_LEVELS = ['Mild', 'Medium', 'Spicy'];
const DRINK_CATEGORIES = new Set(['Coffee & Tea', 'Shakes', 'Drinks']);

function getIstCafeStatus() {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 12);
    const timeLabel = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(now);
    const isOpen = hour >= 8 && hour < 23;
    return {
      isOpen,
      timeLabel,
      statusText: isOpen ? 'Open Now · Closes 11:00 PM' : 'Closed · Opens 8:00 AM',
    };
  } catch (_) {
    return { isOpen: true, timeLabel: '', statusText: 'Open Today · 8:00 AM – 11:00 PM' };
  }
}

const IMAGES = {
  hero: "/images/bg_interior.jpg",
  booth: "/images/bg_booth.jpg",
  storefront: "/images/bg_storefront.jpg",
  coffee: "/images/coffee.jpg",
  food: "/images/food.jpg",
  dessert: "/images/dessert.jpg",
  spices: "/images/spices.jpg",
};

const M = (slug) => `/images/menu/${slug}.jpg`;

const ELITE_ONE_SIZES = [
  { label: 'Small', price: 110 },
  { label: 'Medium', price: 249 },
  { label: 'Large', price: 349 },
];

const ELITE_TWO_SIZES = [
  { label: 'Small (6")', price: 169 },
  { label: 'Medium (9")', price: 329 },
  { label: 'Large (12")', price: 479 },
];

const ELITE_THREE_SIZES = [
  { label: 'Small (6")', price: 229 },
  { label: 'Medium (9")', price: 399 },
  { label: 'Large (12")', price: 499 },
];

const MENU_ITEMS = [
  // BURGERS (5) — Each has its own unique burger image
  {
    id: 'aloo-tikki-burger',
    name: 'Aloo Tikki Burger',
    category: 'Burgers',
    price: 49,
    desc: 'Crispy aloo tikki, onion, green chutney & mayo.',
    notes: 'Crispy Patty · Mint Chutney',
    prepTime: '6 min',
    veg: true,
    bestseller: true,
    image: M('aloo-tikki-burger'),
  },
  {
    id: 'double-tikki-burger',
    name: 'Double Tikki Burger',
    category: 'Burgers',
    price: 69,
    desc: 'Double the tikki, onion, green chutney & mayo.',
    notes: 'Double Stack · Extra Filling',
    prepTime: '7 min',
    veg: true,
    bestseller: true,
    image: M('double-tikki-burger'),
  },
  {
    id: 'makhani-veg-burger',
    name: 'Makhani Veg Burger',
    category: 'Burgers',
    price: 59,
    desc: 'Creamy makhani sauce, veggies, onion & mayo.',
    notes: 'Rich Makhani · Creamy',
    prepTime: '7 min',
    veg: true,
    bestseller: false,
    image: M('makhani-veg-burger'),
  },
  {
    id: 'tandoori-paneer-burger',
    name: 'Tandoori Paneer Burger',
    category: 'Burgers',
    price: 79,
    desc: 'Tandoori paneer, onion, green chutney & mayo.',
    notes: 'Smoky Paneer · Char-Grilled',
    prepTime: '8 min',
    veg: true,
    bestseller: true,
    image: M('tandoori-paneer-burger'),
  },
  {
    id: 'spicy-burger',
    name: 'Spicy Burger',
    category: 'Burgers',
    price: 59,
    desc: 'Spicy veg patty, onion, spicy mayo & green chutney.',
    notes: 'Fiery · Jalapeño Kick',
    prepTime: '6 min',
    veg: true,
    bestseller: false,
    image: M('spicy-burger'),
  },

  // SPECIAL MEDIUM PIZZA (3)
  {
    id: 'star-bomb-pizza',
    name: 'Star Bomb Pizza',
    category: 'Special Medium Pizza',
    price: 310,
    desc: 'Star-shaped specialty medium pizza packed with molten cheese & toppings.',
    notes: 'Star Crust · Signature',
    prepTime: '14 min',
    veg: true,
    bestseller: true,
    image: M('star-bomb-pizza'),
  },
  {
    id: 'heart-pizza',
    name: 'Heart Pizza',
    category: 'Special Medium Pizza',
    price: 349,
    desc: 'A heart-shaped delight loaded with your favorite toppings. Toppings in your choice.',
    notes: 'Heart Shaped · Custom Toppings',
    prepTime: '15 min',
    veg: true,
    bestseller: true,
    image: M('heart-pizza'),
  },
  {
    id: 'star-ring-pizza',
    name: 'Star Ring Pizza',
    category: 'Special Medium Pizza',
    price: 420,
    desc: 'A ring of flavor with cheesy bites, crispy center and fries. Toppings in your choice.',
    notes: 'Cheesy Ring · Center Fries',
    prepTime: '16 min',
    veg: true,
    bestseller: true,
    image: M('star-ring-pizza'),
  },

  // VEG. ROLLS (3)
  {
    id: 'veg-rolls',
    name: 'Veg. Rolls',
    category: 'Veg. Rolls',
    price: 79,
    desc: 'Crispy veggie rolls served with schezwan dip.',
    notes: 'Crispy · Schezwan Dip',
    prepTime: '8 min',
    veg: true,
    bestseller: false,
    image: M('veg-rolls'),
  },
  {
    id: 'tandoori-rolls',
    name: 'Tandoori Rolls',
    category: 'Veg. Rolls',
    price: 99,
    desc: 'Tandoori spiced rolls with mint mayo dip.',
    notes: 'Smoky Spiced · Mint Mayo',
    prepTime: '9 min',
    veg: true,
    bestseller: true,
    image: M('tandoori-rolls'),
  },
  {
    id: 'kurkure-rolls',
    name: 'Kurkure Rolls',
    category: 'Veg. Rolls',
    price: 119,
    desc: 'Extra crunchy rolls with spicy garlic dip.',
    notes: 'Ultra Crunchy · Garlic Dip',
    prepTime: '10 min',
    veg: true,
    bestseller: true,
    image: M('kurkure-rolls'),
  },

  // PERI PERI FRIES (5)
  {
    id: 'peri-peri-fries',
    name: 'Peri Peri Fries',
    category: 'Peri Peri Fries',
    price: 89,
    desc: 'Crispy fries with peri peri seasoning.',
    notes: 'Zesty · Spicy Dust',
    prepTime: '6 min',
    veg: true,
    bestseller: true,
    image: M('peri-peri-fries'),
  },
  {
    id: 'masala-fries',
    name: 'Masala Fries',
    category: 'Peri Peri Fries',
    price: 79,
    desc: 'Tandoori spiced fries with mint mayo dip.',
    notes: 'Desi Masala · Mint Dip',
    prepTime: '6 min',
    veg: true,
    bestseller: false,
    image: M('masala-fries'),
  },
  {
    id: 'chilli-cheese-fries',
    name: 'Chilli Cheese Fries',
    category: 'Peri Peri Fries',
    price: 99,
    desc: 'Extra crunchy fries with spicy garlic dip & melted cheese.',
    notes: 'Spicy Chilli · Melted Cheese',
    prepTime: '7 min',
    veg: true,
    bestseller: false,
    image: M('chilli-cheese-fries'),
  },
  {
    id: 'cheese-burst-fries',
    name: 'Cheese Burst Fries',
    category: 'Peri Peri Fries',
    price: 110,
    desc: 'Cheesy fries with rich cream cheese sauce.',
    notes: 'Liquid Cheese · Indulgent',
    prepTime: '7 min',
    veg: true,
    bestseller: true,
    image: M('cheese-burst-fries'),
  },
  {
    id: 'loaded-fries',
    name: 'Loaded Fries',
    category: 'Peri Peri Fries',
    price: 120,
    desc: 'Loaded fries piled high with melted cheese, olives, jalapeños & house sauces.',
    notes: 'Fully Loaded · Crowd Favorite',
    prepTime: '8 min',
    veg: true,
    bestseller: true,
    image: M('loaded-fries'),
  },

  // MOMOS (4)
  {
    id: 'veg-steam-momos',
    name: 'Veg Steam Momos',
    category: 'Momos',
    price: 79,
    desc: 'Soft steamed momos served with spicy dip.',
    notes: 'Steamed · Spicy Chutney',
    prepTime: '8 min',
    veg: true,
    bestseller: true,
    image: M('veg-steam-momos'),
  },
  {
    id: 'fried-momos',
    name: 'Fried Momos',
    category: 'Momos',
    price: 89,
    desc: 'Crispy fried momos with schezwan chutney.',
    notes: 'Golden Crisp · Schezwan',
    prepTime: '8 min',
    veg: true,
    bestseller: false,
    image: M('fried-momos'),
  },
  {
    id: 'onion-gravy-momos',
    name: 'Onion Gravy Momos',
    category: 'Momos',
    price: 99,
    desc: 'Momos in spicy onion tomato gravy.',
    notes: 'Saucy · Rich Gravy',
    prepTime: '10 min',
    veg: true,
    bestseller: false,
    image: M('onion-gravy-momos'),
  },
  {
    id: 'kurkure-momos',
    name: 'Kurkure Momos',
    category: 'Momos',
    price: 119,
    desc: 'Crunchy fried momos with spicy dip.',
    notes: 'Extra Crunchy · Bestseller',
    prepTime: '10 min',
    veg: true,
    bestseller: true,
    image: M('kurkure-momos'),
  },

  // CHEESY OBSESSIONS (6)
  {
    id: 'kulhad-pizza',
    name: 'Kulhad Pizza',
    category: 'Cheesy Obsessions',
    price: 99,
    desc: 'Cheesy pizza baked hot in a traditional terracotta kulhad.',
    notes: 'Clay Cup · Cheese Pull',
    prepTime: '10 min',
    veg: true,
    bestseller: true,
    image: M('kulhad-pizza'),
  },
  {
    id: 'mix-k-pizza',
    name: 'Mix K.Pizza',
    category: 'Cheesy Obsessions',
    price: 120,
    desc: 'Loaded with veggies, paneer, sweet corn, cheese & more.',
    notes: 'Loaded Kulhad · Rich',
    prepTime: '11 min',
    veg: true,
    bestseller: false,
    image: M('mix-k-pizza'),
  },
  {
    id: 'cone-pizza',
    name: 'Cone Pizza',
    category: 'Cheesy Obsessions',
    price: 120,
    desc: 'Crispy cone filled with cheese & classic toppings.',
    notes: 'Hand-Held Cone · Crispy',
    prepTime: '10 min',
    veg: true,
    bestseller: true,
    image: M('cone-pizza'),
  },
  {
    id: 'tangy-calazone',
    name: 'Tangy Calazone',
    category: 'Cheesy Obsessions',
    price: 99,
    desc: 'Tangy, cheesy & perfectly baked pocket of joy.',
    notes: 'Baked Pocket · Tangy',
    prepTime: '10 min',
    veg: true,
    bestseller: false,
    image: M('tangy-calazone'),
  },
  {
    id: 'garlic-bread',
    name: 'Garlic Bread',
    category: 'Cheesy Obsessions',
    price: 99,
    desc: 'Tangy, cheesy & perfectly baked garlic bread.',
    notes: 'Herb Butter · Cheesy',
    prepTime: '8 min',
    veg: true,
    bestseller: true,
    image: M('garlic-bread'),
  },
  {
    id: 'stuff-g-bread',
    name: 'Stuff G.Bread',
    category: 'Cheesy Obsessions',
    price: 99,
    desc: 'Stuffed with cheese, sweet corn & jalapeños baked to perfection.',
    notes: 'Stuffed · Molten Center',
    prepTime: '10 min',
    veg: true,
    bestseller: true,
    image: M('stuff-g-bread'),
  },

  // MAGGI (7)
  {
    id: 'plain-maggi',
    name: 'Plain Maggi',
    category: 'Maggi',
    price: 49,
    desc: 'Classic steaming hot Aura Cafe masala Maggi.',
    notes: 'Classic · Comfort Bowl',
    prepTime: '6 min',
    veg: true,
    bestseller: false,
    image: M('plain-maggi'),
  },
  {
    id: 'veg-maggi',
    name: 'Veg Maggi',
    category: 'Maggi',
    price: 59,
    desc: 'Masala Maggi tossed with fresh crunchy garden veggies.',
    notes: 'Garden Veggies · Homestyle',
    prepTime: '7 min',
    veg: true,
    bestseller: false,
    image: M('veg-maggi'),
  },
  {
    id: 'paneer-maggi',
    name: 'Paneer Maggi',
    category: 'Maggi',
    price: 69,
    desc: 'Hot masala Maggi loaded with seared soft paneer cubes.',
    notes: 'Spiced Paneer · Filling',
    prepTime: '8 min',
    veg: true,
    bestseller: false,
    image: M('paneer-maggi'),
  },
  {
    id: 'cheese-maggi',
    name: 'Cheese Maggi',
    category: 'Maggi',
    price: 69,
    desc: 'Creamy masala Maggi topped with gooey melted mozzarella.',
    notes: 'Extra Cheesy · Gooey',
    prepTime: '8 min',
    veg: true,
    bestseller: true,
    image: M('cheese-maggi'),
  },
  {
    id: 'tandoori-maggi',
    name: 'Tandoori Maggi',
    category: 'Maggi',
    price: 69,
    desc: 'Smoky tandoori spiced Maggi drizzled with creamy mayo.',
    notes: 'Smoky · Tandoori Twist',
    prepTime: '8 min',
    veg: true,
    bestseller: false,
    image: M('tandoori-maggi'),
  },
  {
    id: 'makhani-maggi',
    name: 'Makhani Maggi',
    category: 'Maggi',
    price: 69,
    desc: 'Rich buttery makhani gravy Maggi with cream swirl.',
    notes: 'Buttery Makhani · Rich',
    prepTime: '8 min',
    veg: true,
    bestseller: false,
    image: M('makhani-maggi'),
  },
  {
    id: 'extra-butter',
    name: 'Extra Butter (Maggi Add-On)',
    category: 'Maggi',
    price: 15,
    desc: 'Generous dollop of salted butter to make your Maggi extra rich.',
    notes: 'Maggi Add-On · Creamy',
    prepTime: '1 min',
    veg: true,
    bestseller: false,
    image: M('extra-butter'),
  },

  // SANDWICH (6)
  {
    id: 'veg-sandwich',
    name: 'Veg. Sandwich',
    category: 'Sandwich',
    price: 80,
    desc: 'Classic grilled club veg sandwich with fresh veggies & green chutney.',
    notes: 'Grilled · Crisp Veggies',
    prepTime: '7 min',
    veg: true,
    bestseller: false,
    image: M('veg-sandwich'),
  },
  {
    id: 'cheese-corn-sandwich',
    name: 'Cheese Corn Sandwich',
    category: 'Sandwich',
    price: 99,
    desc: 'Golden grilled sandwich stuffed with sweet corn & melted cheese.',
    notes: 'Sweet Corn · Melty Cheese',
    prepTime: '8 min',
    veg: true,
    bestseller: true,
    image: M('cheese-corn-sandwich'),
  },
  {
    id: 'cheese-paneer-sandwich',
    name: 'Cheese Paneer Sandwich',
    category: 'Sandwich',
    price: 99,
    desc: 'Crispy toasted sandwich packed with spiced paneer & cheese.',
    notes: 'Paneer & Cheese · Hearty',
    prepTime: '8 min',
    veg: true,
    bestseller: false,
    image: M('cheese-paneer-sandwich'),
  },
  {
    id: 'makhani-sandwich',
    name: 'Makhani Sandwich',
    category: 'Sandwich',
    price: 99,
    desc: 'Grilled sandwich loaded with creamy orange makhani paneer.',
    notes: 'Makhani Sauce · Creamy',
    prepTime: '8 min',
    veg: true,
    bestseller: false,
    image: M('makhani-sandwich'),
  },
  {
    id: 'tandoori-paneer-sandwich',
    name: 'Tandoori Paneer Sandwich',
    category: 'Sandwich',
    price: 99,
    desc: 'Char-grilled sandwich filled with smoky tandoori paneer tikka.',
    notes: 'Tandoori Tikka · Smoky',
    prepTime: '9 min',
    veg: true,
    bestseller: true,
    image: M('tandoori-paneer-sandwich'),
  },
  {
    id: 'aura-special-sandwich',
    name: 'Aura Special Sandwich',
    category: 'Sandwich',
    price: 110,
    desc: 'Signature double-decker grilled sandwich loaded with veggies, paneer & house sauce.',
    notes: 'Double Decker · House Special',
    prepTime: '10 min',
    veg: true,
    bestseller: true,
    image: M('aura-special-sandwich'),
  },

  // COFFEE & TEA (8)
  {
    id: 'hot-beaten-coffee',
    name: 'Hot Beaten Coffee',
    category: 'Coffee & Tea',
    price: 49,
    desc: 'Classic café-style hand-beaten frothy hot coffee with cocoa dust.',
    notes: 'Frothy · Cafe Classic',
    prepTime: '4 min',
    veg: true,
    bestseller: true,
    image: M('hot-beaten-coffee'),
  },
  {
    id: 'cold-coffee',
    name: 'Cold Coffee',
    category: 'Coffee & Tea',
    price: 70,
    desc: 'Chilled creamy blended cold coffee with chocolate swirls.',
    notes: 'Iced · Creamy Blend',
    prepTime: '4 min',
    veg: true,
    bestseller: true,
    image: M('cold-coffee'),
  },
  {
    id: 'cold-coffee-ice-cream',
    name: 'Cold Coffee with Ice Cream',
    category: 'Coffee & Tea',
    price: 90,
    desc: 'Rich blended cold coffee crowned with creamy vanilla ice cream.',
    notes: 'Vanilla Scoop · Choco Drizzle',
    prepTime: '5 min',
    veg: true,
    bestseller: true,
    image: M('cold-coffee-ice-cream'),
  },
  {
    id: 'simple-chai',
    name: 'Simple Chai',
    category: 'Coffee & Tea',
    price: 20,
    desc: 'Freshly brewed kadak Indian chai served steaming hot.',
    notes: 'Kadak · Everyday Favorite',
    prepTime: '4 min',
    veg: true,
    bestseller: false,
    image: M('simple-chai'),
  },
  {
    id: 'elaichi-chai',
    name: 'Elaichi Chai',
    category: 'Coffee & Tea',
    price: 25,
    desc: 'Aromatic milk tea infused with freshly crushed green cardamom.',
    notes: 'Fragrant · Green Cardamom',
    prepTime: '4 min',
    veg: true,
    bestseller: false,
    image: M('elaichi-chai'),
  },
  {
    id: 'adrak-chai',
    name: 'Adrak Chai',
    category: 'Coffee & Tea',
    price: 25,
    desc: 'Warm soothing chai brewed with freshly grated ginger root.',
    notes: 'Fresh Ginger · Zesty',
    prepTime: '4 min',
    veg: true,
    bestseller: true,
    image: M('adrak-chai'),
  },
  {
    id: 'mix-chai',
    name: 'Mix Chai',
    category: 'Coffee & Tea',
    price: 30,
    desc: 'Special house masala chai blended with ginger, cardamom & warm spices.',
    notes: 'Spiced Blend · Signature',
    prepTime: '5 min',
    veg: true,
    bestseller: false,
    image: M('mix-chai'),
  },
  {
    id: 'latte-coffee',
    name: 'Latte Coffee',
    category: 'Coffee & Tea',
    price: 99,
    desc: 'Smooth espresso poured over velvety microfoamed milk with latte art.',
    notes: 'Silky Espresso · Microfoam',
    prepTime: '5 min',
    veg: true,
    bestseller: false,
    image: M('latte-coffee'),
  },

  // SHAKES (3)
  {
    id: 'strawberry-shake',
    name: 'Strawberry Shake',
    category: 'Shakes',
    price: 99,
    desc: 'Thick, chilled strawberry milkshake topped with whipped cream.',
    notes: 'Fruity · Thick & Creamy',
    prepTime: '4 min',
    veg: true,
    bestseller: false,
    image: M('strawberry-shake'),
  },
  {
    id: 'chocolate-shake',
    name: 'Chocolate Shake',
    category: 'Shakes',
    price: 99,
    desc: 'Rich chocolate milkshake with dark fudge swirls & whipped cream.',
    notes: 'Rich Cocoa · Choco Fudge',
    prepTime: '4 min',
    veg: true,
    bestseller: true,
    image: M('chocolate-shake'),
  },
  {
    id: 'butterscotch-shake',
    name: 'Butterscotch Shake',
    category: 'Shakes',
    price: 99,
    desc: 'Creamy caramel butterscotch shake finished with crunchy praline.',
    notes: 'Caramel · Crunchy Praline',
    prepTime: '4 min',
    veg: true,
    bestseller: false,
    image: M('butterscotch-shake'),
  },

  // DRINKS (3)
  {
    id: 'coke',
    name: 'Coke',
    category: 'Drinks',
    price: 30,
    desc: 'Chilled sparkling cola served ice cold.',
    notes: 'Ice Cold · Fizzy',
    prepTime: '1 min',
    veg: true,
    bestseller: false,
    image: M('coke'),
  },
  {
    id: 'dew',
    name: 'Dew',
    category: 'Drinks',
    price: 30,
    desc: 'Chilled citrus lemon-lime fizz served over ice.',
    notes: 'Citrus Fizz · Refreshing',
    prepTime: '1 min',
    veg: true,
    bestseller: false,
    image: M('dew'),
  },
  {
    id: 'add-drink',
    name: 'Add Drink',
    category: 'Drinks',
    price: 39,
    desc: 'Add a refreshing chilled drink with your order.',
    notes: 'Chilled Drink · ₹39',
    prepTime: '1 min',
    veg: true,
    bestseller: false,
    image: M('add-drink'),
  },

  // PASTA PARADISE (4)
  {
    id: 'white-sauce-pasta',
    name: 'White Sauce Pasta',
    category: 'Pasta Paradise',
    price: 80,
    desc: 'Creamy white sauce blended with herbs & spices.',
    notes: 'Alfredo Cream · Herbs',
    prepTime: '10 min',
    veg: true,
    bestseller: true,
    image: M('white-sauce-pasta'),
  },
  {
    id: 'makhani-pasta',
    name: 'Makhani Pasta',
    category: 'Pasta Paradise',
    price: 90,
    desc: 'Rich makhani sauce with perfect Indian spices.',
    notes: 'Desi Fusion · Creamy',
    prepTime: '10 min',
    veg: true,
    bestseller: false,
    image: M('makhani-pasta'),
  },
  {
    id: 'red-sauce-pasta',
    name: 'Red Sauce Pasta',
    category: 'Pasta Paradise',
    price: 100,
    desc: 'Classic red sauce with Italian herbs & a tangy twist.',
    notes: 'Tangy Tomato · Basil',
    prepTime: '10 min',
    veg: true,
    bestseller: false,
    image: M('red-sauce-pasta'),
  },
  {
    id: 'mix-sauce-pasta',
    name: 'Mix Sauce Pasta',
    category: 'Pasta Paradise',
    price: 110,
    desc: 'Delicious mix of veggies in rich pink sauce with herbs.',
    notes: 'Pink Rose Sauce · Best of Both',
    prepTime: '11 min',
    veg: true,
    bestseller: true,
    image: M('mix-sauce-pasta'),
  },

  // VEG SINGLE PIZZA (4)
  {
    id: 'veg-single-onion',
    name: 'Veg Single - Onion',
    category: 'Veg Single Pizza',
    price: 69,
    desc: 'Freshly baked cheesy personal pizza topped with crisp onion rings.',
    notes: 'Single Topping · Onion',
    prepTime: '10 min',
    veg: true,
    bestseller: false,
    image: M('veg-single-onion'),
  },
  {
    id: 'veg-single-capsicum',
    name: 'Veg Single - Capsicum',
    category: 'Veg Single Pizza',
    price: 69,
    desc: 'Golden crust personal pizza topped with crunchy green capsicum.',
    notes: 'Single Topping · Capsicum',
    prepTime: '10 min',
    veg: true,
    bestseller: false,
    image: M('veg-single-capsicum'),
  },
  {
    id: 'veg-single-tomato',
    name: 'Veg Single - Tomato',
    category: 'Veg Single Pizza',
    price: 69,
    desc: 'Bubbling mozzarella personal pizza topped with juicy red tomatoes.',
    notes: 'Single Topping · Tomato',
    prepTime: '10 min',
    veg: true,
    bestseller: false,
    image: M('veg-single-tomato'),
  },
  {
    id: 'veg-single-sweet-corn',
    name: 'Veg Single - Sweet Corn',
    category: 'Veg Single Pizza',
    price: 69,
    desc: 'Cheesy personal pizza covered in bright golden sweet corn.',
    notes: 'Single Topping · Sweet Corn',
    prepTime: '10 min',
    veg: true,
    bestseller: true,
    image: M('veg-single-sweet-corn'),
  },

  // VEG DOUBLE PIZZA (4)
  {
    id: 'veg-double-onion-capsicum',
    name: 'Veg Double - Onion + Capsicum',
    category: 'Veg Double Pizza',
    price: 99,
    desc: 'Cheesy pizza topped with crisp green capsicum & red onions.',
    notes: 'Double Topping · Classic Duo',
    prepTime: '11 min',
    veg: true,
    bestseller: false,
    image: M('veg-double-onion-capsicum'),
  },
  {
    id: 'veg-double-onion-paneer',
    name: 'Veg Double - Onion + Paneer',
    category: 'Veg Double Pizza',
    price: 99,
    desc: 'Golden crust pizza topped with spiced paneer cubes & onions.',
    notes: 'Double Topping · Paneer',
    prepTime: '11 min',
    veg: true,
    bestseller: true,
    image: M('veg-double-onion-paneer'),
  },
  {
    id: 'veg-double-corn-tomato',
    name: 'Veg Double - Corn + Tomato',
    category: 'Veg Double Pizza',
    price: 99,
    desc: 'Cheesy pizza with sweet golden corn & juicy sliced tomatoes.',
    notes: 'Double Topping · Sweet & Tangy',
    prepTime: '11 min',
    veg: true,
    bestseller: false,
    image: M('veg-double-corn-tomato'),
  },
  {
    id: 'veg-double-paprika-jalapeno',
    name: 'Veg Double - Paprika + Jalapeno',
    category: 'Veg Double Pizza',
    price: 99,
    desc: 'Zesty spicy pizza with red paprika & pickled green jalapeños.',
    notes: 'Double Topping · Spicy Kick',
    prepTime: '11 min',
    veg: true,
    bestseller: false,
    image: M('veg-double-paprika-jalapeno'),
  },

  // VEG ONE ELITE PIZZA (5) — Small ₹110 / Medium ₹249 / Large ₹349
  {
    id: 'elite1-margherita',
    name: 'Margherita',
    category: 'Veg One Elite Pizza',
    price: 110,
    sizes: ELITE_ONE_SIZES,
    desc: 'Classic tangy tomato sauce, molten mozzarella & fresh basil leaves.',
    notes: 'Elite One · Classic Cheese',
    prepTime: '12 min',
    veg: true,
    bestseller: true,
    image: M('elite1-margherita'),
  },
  {
    id: 'elite1-cheese-onion',
    name: 'Cheese & Onion',
    category: 'Veg One Elite Pizza',
    price: 110,
    sizes: ELITE_ONE_SIZES,
    desc: 'Extra molten cheese loaded with sweet roasted onions & herbs.',
    notes: 'Elite One · Roasted Onion',
    prepTime: '12 min',
    veg: true,
    bestseller: false,
    image: M('elite1-cheese-onion'),
  },
  {
    id: 'elite1-cheese-corn',
    name: 'Cheese & Corn',
    category: 'Veg One Elite Pizza',
    price: 110,
    sizes: ELITE_ONE_SIZES,
    desc: 'Bubbling mozzarella cheese generously topped with golden sweet corn.',
    notes: 'Elite One · Golden Corn',
    prepTime: '12 min',
    veg: true,
    bestseller: true,
    image: M('elite1-cheese-corn'),
  },
  {
    id: 'elite1-cheese-tomato',
    name: 'Cheese & Tomato',
    category: 'Veg One Elite Pizza',
    price: 110,
    sizes: ELITE_ONE_SIZES,
    desc: 'Juicy sliced tomatoes baked over rich mozzarella & Italian oregano.',
    notes: 'Elite One · Tangy Tomato',
    prepTime: '12 min',
    veg: true,
    bestseller: false,
    image: M('elite1-cheese-tomato'),
  },
  {
    id: 'elite1-cheese-paneer',
    name: 'Cheese & Paneer',
    category: 'Veg One Elite Pizza',
    price: 110,
    sizes: ELITE_ONE_SIZES,
    desc: 'Soft marinated paneer cubes baked into rich melted mozzarella.',
    notes: 'Elite One · Soft Paneer',
    prepTime: '12 min',
    veg: true,
    bestseller: true,
    image: M('elite1-cheese-paneer'),
  },

  // VEG TWO ELITE PIZZA (5) — Small 6" ₹169 / Medium 9" ₹329 / Large 12" ₹479
  {
    id: 'elite2-farm-house',
    name: 'Farm House',
    category: 'Veg Two Elite Pizza',
    price: 169,
    sizes: ELITE_TWO_SIZES,
    desc: 'Loaded with mushrooms, red onions, green capsicum & juicy tomatoes.',
    notes: 'Elite Two · Farm Fresh',
    prepTime: '14 min',
    veg: true,
    bestseller: true,
    image: M('elite2-farm-house'),
  },
  {
    id: 'elite2-golden-veg',
    name: 'Golden Veg',
    category: 'Veg Two Elite Pizza',
    price: 169,
    sizes: ELITE_TWO_SIZES,
    desc: 'Golden corn, yellow bell peppers, black olives & extra mozzarella.',
    notes: 'Elite Two · Olives & Corn',
    prepTime: '14 min',
    veg: true,
    bestseller: false,
    image: M('elite2-golden-veg'),
  },
  {
    id: 'elite2-spicy-pizza',
    name: 'Spicy Pizza',
    category: 'Veg Two Elite Pizza',
    price: 169,
    sizes: ELITE_TWO_SIZES,
    desc: 'Fiery red paprika, jalapeños, chili flakes & spiced onion rings.',
    notes: 'Elite Two · Extra Spicy',
    prepTime: '14 min',
    veg: true,
    bestseller: false,
    image: M('elite2-spicy-pizza'),
  },
  {
    id: 'elite2-deluxe-veg',
    name: 'Deluxe Veg Pizza',
    category: 'Veg Two Elite Pizza',
    price: 169,
    sizes: ELITE_TWO_SIZES,
    desc: 'Hearty combination of paneer, mushrooms, sweet corn, onions & capsicum.',
    notes: 'Elite Two · Loaded Deluxe',
    prepTime: '14 min',
    veg: true,
    bestseller: true,
    image: M('elite2-deluxe-veg'),
  },
  {
    id: 'elite2-classic-paneer',
    name: 'Classic Paneer',
    category: 'Veg Two Elite Pizza',
    price: 169,
    sizes: ELITE_TWO_SIZES,
    desc: 'Golden-seared classic paneer cubes with crunchy capsicum & cheese.',
    notes: 'Elite Two · Classic Paneer',
    prepTime: '14 min',
    veg: true,
    bestseller: false,
    image: M('elite2-classic-paneer'),
  },

  // VEG THREE ELITE PIZZA (5) — Small 6" ₹229 / Medium 9" ₹399 / Large 12" ₹499
  {
    id: 'elite3-tandoori-paneer',
    name: 'Tandoori Paneer',
    category: 'Veg Three Elite Pizza',
    price: 229,
    sizes: ELITE_THREE_SIZES,
    desc: 'Smoky tandoori paneer tikka cubes, onions, capsicum & tandoori drizzle.',
    notes: 'Elite Three · Smoky Tikka',
    prepTime: '15 min',
    veg: true,
    bestseller: true,
    image: M('elite3-tandoori-paneer'),
  },
  {
    id: 'elite3-makhani-pizza',
    name: 'Makhani Pizza',
    category: 'Veg Three Elite Pizza',
    price: 229,
    sizes: ELITE_THREE_SIZES,
    desc: 'Creamy Indian makhani sauce base topped with paneer & crisp capsicum.',
    notes: 'Elite Three · Rich Makhani',
    prepTime: '15 min',
    veg: true,
    bestseller: true,
    image: M('elite3-makhani-pizza'),
  },
  {
    id: 'elite3-zesty-pizza',
    name: 'Zesty Pizza',
    category: 'Veg Three Elite Pizza',
    price: 229,
    sizes: ELITE_THREE_SIZES,
    desc: 'Tangy, zesty medley of jalapeños, black olives, red paprika & sweet corn.',
    notes: 'Elite Three · Tangy & Bold',
    prepTime: '15 min',
    veg: true,
    bestseller: false,
    image: M('elite3-zesty-pizza'),
  },
  {
    id: 'elite3-aura-special',
    name: 'Aura Special',
    category: 'Veg Three Elite Pizza',
    price: 229,
    sizes: ELITE_THREE_SIZES,
    desc: 'Chef signature supreme veg pizza loaded with paneer, olives & extra cheese.',
    notes: 'Elite Three · House Signature',
    prepTime: '15 min',
    veg: true,
    bestseller: true,
    image: M('elite3-aura-special'),
  },
  {
    id: 'elite3-mix-pizza',
    name: 'Mix Pizza',
    category: 'Veg Three Elite Pizza',
    price: 229,
    sizes: ELITE_THREE_SIZES,
    desc: 'Colorful mixed veggie feast with paneer, corn, olives, tomatoes & peppers.',
    notes: 'Elite Three · All-In-One',
    prepTime: '15 min',
    veg: true,
    bestseller: false,
    image: M('elite3-mix-pizza'),
  },
];

const CATEGORIES = [
  'All',
  'Burgers',
  'Special Medium Pizza',
  'Veg. Rolls',
  'Peri Peri Fries',
  'Momos',
  'Cheesy Obsessions',
  'Maggi',
  'Sandwich',
  'Pasta Paradise',
  'Coffee & Tea',
  'Shakes',
  'Drinks',
  'Veg Single Pizza',
  'Veg Double Pizza',
  'Veg One Elite Pizza',
  'Veg Two Elite Pizza',
  'Veg Three Elite Pizza',
];

const CRAFT_PILLARS = [
  {
    id: 'sourcing',
    step: '01',
    title: 'Fresh Ingredients & Dough',
    subtitle: 'Hand-stretched crusts & crisp farm veggies daily',
    desc: 'Every pizza base, burger bun, and sandwich starts with fresh morning prep. From crisp sweet corn and bell peppers to soft marinated paneer, every topping is prepped in small batches.',
    metrics: [
      { label: 'Menu Variety', value: '80+ Items' },
      { label: '100% Pure', value: 'Veg Kitchen' },
      { label: 'Fresh Prep', value: 'Daily' },
    ],
    image: IMAGES.food,
  },
  {
    id: 'roasting',
    step: '02',
    title: 'Signature Sauces & Spices',
    subtitle: 'House makhani, smoky tandoori & peri peri blends',
    desc: 'Whether it is our creamy Makhani Veg Burger, Tandoori Paneer Pizza, or fiery Kurkure Momos, our signature spice blends and house dips give every bite unmistakable Aura Cafe flavor.',
    metrics: [
      { label: 'House Dips', value: '8+ Blends' },
      { label: 'Cheese Pull', value: '100% Mozz' },
      { label: 'Baked Hot', value: 'To Order' },
    ],
    image: IMAGES.spices,
  },
  {
    id: 'kitchen',
    step: '03',
    title: 'Brews, Chai & Thick Shakes',
    subtitle: 'From ₹20 Kadak Chai to Cold Coffee with Ice Cream',
    desc: 'Pair your hot pizza or burger with hand-beaten coffee, adrak-elaichi kulhad chai, or thick chocolate & butterscotch shakes—crafted fresh for every mood and budget.',
    metrics: [
      { label: 'Chai Starts', value: '₹20' },
      { label: 'Cold Coffee', value: '₹70' },
      { label: 'Add a Drink', value: '₹39' },
    ],
    image: IMAGES.coffee,
  },
];

const GALLERY_SHOTS = [
  {
    id: 'g1',
    title: 'Aura Cafe Main Lounge',
    tag: 'Real Interior',
    caption: 'Floral ceiling chandeliers, velvet seating, marble tables, and warm cozy ambiance in Azad Nagar, Hisar.',
    image: IMAGES.hero,
    span: 'md:col-span-2',
  },
  {
    id: 'g2',
    title: 'Aura Café & Restaurant Entrance',
    tag: 'Storefront',
    caption: 'Fresh taste & cozy vibes—walk right into our Azad Nagar cafe for hot pizzas, burgers & shakes.',
    image: IMAGES.storefront,
    span: 'md:col-span-1',
  },
  {
    id: 'g3',
    title: 'Cozy Blue-Wall Booth',
    tag: 'Hangout Corner',
    caption: 'Plush leather booths and framed art corners built for relaxed catch-ups and coffee dates.',
    image: IMAGES.booth,
    span: 'md:col-span-1',
  },
  {
    id: 'g4',
    title: 'Signature Burgers, Pizzas & Shakes',
    tag: 'Fresh Kitchen',
    caption: 'Crispy Aloo Tikki & Tandoori Paneer Burgers, Star Ring Pizza, and thick shakes made fresh to order.',
    image: M('star-ring-pizza'),
    span: 'md:col-span-2',
  },
];

const REVIEWS = [
  {
    id: 'r1',
    name: 'Aarav Sharma',
    role: 'Regular Guest',
    rating: 5,
    quote: 'The Tandoori Paneer Burger and Loaded Fries are unbeatable at these prices. Super cozy vibe and everything arrives piping hot!',
    favorite: 'Tandoori Paneer Burger',
  },
  {
    id: 'r2',
    name: 'Meera Kapoor',
    role: 'Foodie & Designer',
    rating: 5,
    quote: 'Ordered the Kulhad Pizza, Kurkure Momos, and Cold Coffee with Ice Cream—every single dish had amazing flavor and cheese pull.',
    favorite: 'Kulhad Pizza & Cold Coffee',
  },
  {
    id: 'r3',
    name: 'Rohan Verma',
    role: 'Student',
    rating: 5,
    quote: 'Our go-to hangout spot! ₹20 Adrak Chai, Cheese Maggi, and the Aura Special Pizza with friends—value for money is 10/10.',
    favorite: 'Aura Special Pizza',
  },
];

const TIME_SLOTS = ['10:00 AM', '12:30 PM', '3:00 PM', '5:30 PM', '7:30 PM', '9:00 PM'];
const SEATING_VIBES = [
  { id: 'window', label: 'Window Corner', desc: 'Sunlit street view' },
  { id: 'barista', label: 'Barista Bar', desc: 'Watch the craft live' },
  { id: 'booth', label: 'Quiet Work Booth', desc: 'Power outlets + cozy' },
  { id: 'patio', label: 'Garden Patio', desc: 'Breezy evening lights' },
];

const MARQUEE_ITEMS = [
  'Kadak Chai Starting ₹20',
  'Add a Chilled Drink for ₹39/-',
  '5 Unique Burgers Starting ₹49',
  'Fresh Pizzas · Momos · Maggi · Shakes',
  '100% Pure Veg Kitchen',
];

function Reveal({ children, delay = 0, direction = 'up', className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [exitSide, setExitSide] = useState('bottom');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          } else {
            const wentAbove = entry.boundingClientRect.top < 0;
            setExitSide(wentAbove ? 'top' : 'bottom');
            setVisible(false);
          }
        });
      },
      { threshold: 0.06, rootMargin: '40px 0px -24px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const yOffset = exitSide === 'top' ? -44 : 44;
  const xOffset = direction === 'left' ? 36 : direction === 'right' ? -36 : 0;
  const hiddenTransform = `perspective(900px) translate3d(${xOffset}px, ${xOffset ? (exitSide === 'top' ? -24 : 24) : yOffset}px, 0) scale(0.93) rotateX(${exitSide === 'top' ? -4 : 4}deg)`;

  return (
    <div ref={ref} className={className}>
      <div
        className="h-full"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'perspective(900px) translate3d(0, 0, 0) scale(1) rotateX(0deg)' : hiddenTransform,
          transition: visible
            ? `opacity 0.62s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 0.72s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`
            : 'opacity 0.28s ease-out 0ms, transform 0.34s ease-out 0ms',
        }}
      >
        {children}
      </div>
    </div>
  );
}

function AnimatedCounter({ target, suffix = '', decimals = 0 }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 1200;
          const startTime = performance.now();
          let rafId;
          const tick = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(target * eased);
            if (progress < 1) {
              rafId = requestAnimationFrame(tick);
            }
          };
          rafId = requestAnimationFrame(tick);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {decimals > 0 ? value.toFixed(decimals) : Math.round(value)}
      {suffix}
    </span>
  );
}

export default function App() {
  // Smooth scroll & navigation state
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activePage, setActivePage] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const p = params.get('page') || window.location.hash.replace('#', '');
      if (p === 'menu' || p === 'cart') return p;
    }
    return 'home';
  });
  const [activeSection, setActiveSection] = useState('home');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  // Default to pure hardware-accelerated native compositor scrolling (zero input lag)
  const [silkyScrollEnabled, setSilkyScrollEnabled] = useState(
    () => !(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  );

  // Direct DOM refs for 60/120fps scroll effects with ZERO React re-renders
  const progressBarRef = useRef(null);
  const progressRingRef = useRef(null);
  const heroBgRef = useRef(null);
  const lastIsScrolledRef = useRef(false);
  const lastShowTopRef = useRef(false);
  const lastSectionRef = useRef('home');

  // Menu & filter state
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyBestsellers, setOnlyBestsellers] = useState(false);
  // Feature #5: Bilingual English / Hindi toggle (persisted)
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('aura_cafe_lang_v1') || 'en'; } catch (_) { return 'en'; }
  });
  const t = UI_TEXT[lang] || UI_TEXT.en;
  useEffect(() => {
    try { localStorage.setItem('aura_cafe_lang_v1', lang); } catch (_) {}
  }, [lang]);

  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('aura_cafe_favorites_v1') || '{}'); } catch (_) { return {}; }
  });
  // Per-item selected size index for multi-size elite pizzas (persisted)
  const [selectedSizes, setSelectedSizes] = useState(() => {
    try { return JSON.parse(localStorage.getItem('aura_cafe_sizes_v1') || '{}'); } catch (_) { return {}; }
  });

  // Feature #5: Dark Lounge / Light Aurora Glass Theme Toggle
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Feature #4: Live IST Open/Closed Clock
  const [cafeStatus, setCafeStatus] = useState(() => getIstCafeStatus());
  useEffect(() => {
    const timer = setInterval(() => setCafeStatus(getIstCafeStatus()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Feature #1: Dish Quick-View & Customizations Modal
  const [quickViewItem, setQuickViewItem] = useState(null);
  const [qvSizeIdx, setQvSizeIdx] = useState(0);
  const [qvSpice, setQvSpice] = useState('Medium');
  const [qvAddons, setQvAddons] = useState([]);
  const [cartCustomizations, setCartCustomizations] = useState(() => {
    try { return JSON.parse(localStorage.getItem('aura_cafe_cart_custom_v1') || '{}'); } catch (_) { return {}; }
  });

  // Feature #6: Printable Cafe Table QR Card Modal (Menu URL or WhatsApp Direct Menu)
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [qrMode, setQrMode] = useState('menu'); // 'menu' | 'whatsapp'
  const [qrUrl, setQrUrl] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.location?.origin?.startsWith('http') &&
      !window.location.hostname.includes('localhost') &&
      !window.location.hostname.includes('googleusercontent')
    ) {
      return `${window.location.origin}${window.location.pathname}?page=menu`;
    }
    return 'https://aura-cafe-hisar.netlify.app/?page=menu';
  });
  const [qrTableLabel, setQrTableLabel] = useState('Table 01');

  const openQuickView = (item) => {
    setQuickViewItem(item);
    setQvSizeIdx(selectedSizes[item.id] ?? 0);
    setQvSpice('Medium');
    setQvAddons([]);
  };

  // Cart & order state (keyed by cartKey: item.id or `${item.id}::${sizeIdx}` or custom key)
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('aura_cafe_cart_v1') || '{}'); } catch (_) { return {}; }
  });

  // Auto-save cart, customizations, favorites & pizza sizes so page refresh NEVER clears orders!
  useEffect(() => {
    try { localStorage.setItem('aura_cafe_cart_v1', JSON.stringify(cart)); } catch (_) {}
  }, [cart]);
  useEffect(() => {
    try { localStorage.setItem('aura_cafe_cart_custom_v1', JSON.stringify(cartCustomizations)); } catch (_) {}
  }, [cartCustomizations]);
  useEffect(() => {
    try { localStorage.setItem('aura_cafe_favorites_v1', JSON.stringify(favorites)); } catch (_) {}
  }, [favorites]);
  useEffect(() => {
    try { localStorage.setItem('aura_cafe_sizes_v1', JSON.stringify(selectedSizes)); } catch (_) {}
  }, [selectedSizes]);
  const [orderMode, setOrderMode] = useState('Delivery');
  // Feature #6: PWA Install Prompt state
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState(null);
  const [isAppInstalled, setIsAppInstalled] = useState(false);

  const handleInstallPwa = async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      if (choice?.outcome === 'accepted') {
        setIsAppInstalled(true);
      }
      setDeferredInstallPrompt(null);
    } else {
      showToast('Tap your browser menu (⋮ or Share) → "Add to Home Screen" to install Aura Cafe App!', 'info');
    }
  };

  const [customerName, setCustomerName] = useState(() => {
    try { return JSON.parse(localStorage.getItem('aura_cafe_customer_v1') || '{}').name || ''; } catch (_) { return ''; }
  });
  const [customerPhone, setCustomerPhone] = useState(() => {
    try { return JSON.parse(localStorage.getItem('aura_cafe_customer_v1') || '{}').phone || ''; } catch (_) { return ''; }
  });
  const [customerAddress, setCustomerAddress] = useState(() => {
    try { return JSON.parse(localStorage.getItem('aura_cafe_customer_v1') || '{}').address || ''; } catch (_) { return ''; }
  });
  // Full order history (saved on every placed order, survives refresh)
  const [orders, setOrders] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('aura_cafe_orders_v1') || 'null');
      if (Array.isArray(saved)) return saved;
      // migrate the old single "last order" if present
      const legacy = JSON.parse(localStorage.getItem('aura_cafe_last_order_v1') || 'null');
      return legacy ? [legacy] : [];
    } catch (_) { return []; }
  });
  useEffect(() => {
    try { localStorage.setItem('aura_cafe_orders_v1', JSON.stringify(orders)); } catch (_) {}
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'aura_cafe_customer_v1',
        JSON.stringify({ name: customerName, phone: customerPhone, address: customerAddress })
      );
    } catch (_) {}
  }, [customerName, customerPhone, customerAddress]);
  const [liveLocation, setLiveLocation] = useState(null);
  const [locatingGps, setLocatingGps] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [orderNote, setOrderNote] = useState('');
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  // Craft & gallery state
  const [activeCraftId, setActiveCraftId] = useState('sourcing');
  const [lightboxShot, setLightboxShot] = useState(null);

  // Reservation state
  const [resDate, setResDate] = useState(() => {
    const d = new Date();
    return d.toISOString().split('T')[0];
  });
  const [resTime, setResTime] = useState('7:30 PM');
  const [resGuests, setResGuests] = useState(2);
  const [resSeating, setResSeating] = useState('window');
  const [resName, setResName] = useState('');
  const [resPhone, setResPhone] = useState('');
  const [resNotes, setResNotes] = useState('');
  const [resConfirmed, setResConfirmed] = useState(null);
  const [resError, setResError] = useState('');

  // Reviews & newsletter state (persisted with live user submissions)
  const [reviewsList, setReviewsList] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('aura_cafe_reviews_v1') || 'null');
      return Array.isArray(saved) && saved.length > 0 ? saved : REVIEWS;
    } catch (_) {
      return REVIEWS;
    }
  });
  const [reviewIdx, setReviewIdx] = useState(0);
  const [reviewPaused, setReviewPaused] = useState(false);
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [newRevName, setNewRevName] = useState('');
  const [newRevDish, setNewRevDish] = useState('');
  const [newRevRating, setNewRevRating] = useState(5);
  const [newRevQuote, setNewRevQuote] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Aura Bot (Budget & Mood Smart Food Assistant) state
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Namaste! Main Aura Bot hoon ☕ Apna budget (jaise "under 100", "250") ya mood (jaise "spicy", "cheesy", "chai", "sweet", "date") batao — main tumhare liye best dishes suggest karunga!',
      items: [],
    },
  ]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatOpen && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, chatOpen]);

  const buildBotReply = useCallback(
    (rawText) => {
      const text = rawText.trim();
      const lower = text.toLowerCase();

      // Extract budget number if mentioned (e.g. "under 150", "200 rs", "budget 300", "₹100")
      const numMatch = lower.match(/(?:under|below|budget|rs\.?|₹|tak|mein|in|within)?\s*(\d{2,4})/);
      let budget = numMatch ? Number(numMatch[1]) : null;
      if (lower.includes('sasta') || lower.includes('cheap') || lower.includes('low budget')) {
        budget = budget || 80;
      }

      // Mood & craving detection
      const moodKeywords = {
        spicy: ['spicy', 'teekha', 'tikha', 'chatpata', 'masala', 'peri', 'tandoori', 'hot', 'mirch', 'fiery'],
        cheesy: ['cheesy', 'cheese', 'pizza', 'pasta', 'kulhad', 'creamy', 'comfort', 'loaded', 'burst'],
        sweet: ['sweet', 'meetha', 'shake', 'shakes', 'cold', 'ice cream', 'chilled', 'refresh', 'garmi', 'chocolate', 'strawberry', 'butterscotch'],
        chai: ['chai', 'tea', 'coffee', 'tired', 'thak', 'baarish', 'rain', 'study', 'padhai', 'morning', 'evening', 'shaam', 'maggi'],
        party: ['party', 'date', 'couple', 'friends', 'group', 'squad', 'birthday', 'special', 'celebrate'],
        light: ['light', 'quick', 'snack', 'snacks', 'burger', 'sandwich', 'momo', 'momos', 'roll', 'rolls', 'bhook', 'hungry'],
      };

      let detectedMood = null;
      for (const [mood, words] of Object.entries(moodKeywords)) {
        if (words.some((w) => lower.includes(w))) {
          detectedMood = mood;
          break;
        }
      }

      // Direct cafe info queries
      if (!budget && !detectedMood) {
        if (/(timing|time|open|close|kab|hours)/.test(lower)) {
          return {
            text: `Aura Cafe roz 8:00 AM – 11:00 PM open rehta hai (${cafeStatus.statusText}). Address: Azad Nagar, Hisar, Haryana.`,
            items: [],
          };
        }
        if (/(address|location|kaha|where|map|phone|number|contact|whatsapp)/.test(lower)) {
          return {
            text: `Hum Azad Nagar, Hisar, Haryana mein hain! Direct call ya WhatsApp order ke liye: ${DISPLAY_PHONE} aur Instagram: @aura_cafe01.`,
            items: [],
          };
        }
        if (/^(hi|hello|hey|hii|namaste|bhai|bro|yo|kaise ho|kya haal)/.test(lower)) {
          return {
            text: 'Hello bhai! Welcome to Aura Cafe 😊 Neeche se koi mood ya budget tap karo, ya likho jaise "under 150 spicy" ya "cheesy mood" — main turant best options nikal ke deta hoon!',
            items: MENU_ITEMS.filter((m) => ['tandoori-paneer-burger', 'kulhad-pizza', 'cold-coffee-ice-cream'].includes(m.id)),
          };
        }
      }

      // Score & filter real MENU_ITEMS by mood + budget
      const getBasePrice = (m) => (m.sizes ? m.sizes[0].price : m.price);
      let pool = [...MENU_ITEMS];

      if (detectedMood === 'spicy') {
        pool = pool.filter((m) =>
          /(spicy|tandoori|peri|masala|chilli|kurkure|makhani|zesty)/i.test(`${m.name} ${m.desc} ${m.category}`)
        );
      } else if (detectedMood === 'cheesy') {
        pool = pool.filter((m) =>
          /(cheese|pizza|kulhad|pasta|garlic|calazone|margherita)/i.test(`${m.name} ${m.desc} ${m.category}`)
        );
      } else if (detectedMood === 'sweet') {
        pool = pool.filter((m) =>
          ['Shakes', 'Coffee & Tea', 'Drinks'].includes(m.category) && /(shake|cold|ice|latte|strawberry|chocolate|butterscotch)/i.test(m.name)
        );
      } else if (detectedMood === 'chai') {
        pool = pool.filter((m) => ['Coffee & Tea', 'Maggi'].includes(m.category));
      } else if (detectedMood === 'party') {
        pool = pool.filter((m) =>
          /(special|heart|star|loaded|aura special|farm house|mix|deluxe)/i.test(`${m.name} ${m.category}`)
        );
      } else if (detectedMood === 'light') {
        pool = pool.filter((m) =>
          ['Burgers', 'Sandwich', 'Momos', 'Veg. Rolls', 'Peri Peri Fries'].includes(m.category)
        );
      } else {
        // Keyword match against item name / category
        const tokens = lower.split(/\s+/).filter((t) => t.length > 2 && !/^(under|below|budget|for|me|some|best|food|suggest|chahiye|dikhao|batao)$/.test(t));
        if (tokens.length > 0) {
          const matched = pool.filter((m) =>
            tokens.some((t) => `${m.name} ${m.category} ${m.desc}`.toLowerCase().includes(t))
          );
          if (matched.length > 0) pool = matched;
        }
      }

      if (budget !== null) {
        const within = pool.filter((m) => getBasePrice(m) <= budget);
        if (within.length > 0) {
          pool = within;
        } else {
          // Fall back to all menu items within budget
          const anyWithin = MENU_ITEMS.filter((m) => getBasePrice(m) <= budget);
          if (anyWithin.length > 0) {
            pool = anyWithin;
          } else {
            return {
              text: `₹${budget} se kam mein hamari fresh Simple Chai (₹20) aur Extra Butter (₹15) best rahengi!`,
              items: MENU_ITEMS.filter((m) => getBasePrice(m) <= 30).slice(0, 3),
            };
          }
        }
      }

      // Prioritize bestsellers & high value near budget
      pool.sort((a, b) => {
        const scoreA = (a.bestseller ? 20 : 0) + (budget ? getBasePrice(a) / budget * 10 : 0);
        const scoreB = (b.bestseller ? 20 : 0) + (budget ? getBasePrice(b) / budget * 10 : 0);
        return scoreB - scoreA;
      });

      const picks = pool.slice(0, 3);
      const moodLabelMap = {
        spicy: 'Spicy & Chatpata mood 🔥',
        cheesy: 'Cheesy & Comfort mood 🧀',
        sweet: 'Sweet & Chilled mood 🍨',
        chai: 'Chai, Coffee & Maggi vibes ☕',
        party: 'Party & Date Special mood 🎉',
        light: 'Quick Snack & Hunger mood 🍔',
      };

      let intro = '';
      if (detectedMood && budget) {
        intro = `${moodLabelMap[detectedMood]} ke liye ₹${budget} ke andar yeh top picks mast rahenge:`;
      } else if (detectedMood) {
        intro = `${moodLabelMap[detectedMood]} ke liye Aura Cafe ke yeh fresh favorites try karo:`;
      } else if (budget) {
        intro = `₹${budget} ke budget mein yeh best value Aura Cafe dishes perfect hain:`;
      } else {
        intro = 'Tumhare liye Aura Cafe ke yeh bestseller picks ready hain — kisi ko bhi 1-click mein Cart mein add kar sakte ho:';
      }

      return { text: intro, items: picks };
    },
    [cafeStatus.statusText]
  );

  const sendChatMessage = (overrideText = null) => {
    const query = (overrideText ?? chatInput).trim();
    if (!query) return;
    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: query, items: [] };
    const reply = buildBotReply(query);
    const botMsg = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      text: reply.text,
      items: reply.items,
    };
    setChatMessages((prev) => [...prev, userMsg, botMsg]);
    if (overrideText === null) setChatInput('');
  };

  // Toast notification state
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  // Smooth wheel inertia refs
  const targetScrollRef = useRef(0);
  const currentScrollRef = useRef(0);
  const wheelRafRef = useRef(null);
  const isAnimatingScrollRef = useRef(false);

  const showToast = useCallback((message, type = 'info') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, type, id: Date.now() });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

  // Feature #6: PWA install listeners (placed after showToast is defined)
  useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredInstallPrompt(e);
    };
    const onInstalled = () => {
      setIsAppInstalled(true);
      setDeferredInstallPrompt(null);
      showToast('Aura Cafe App installed on your device!', 'success');
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, [showToast]);

  const resetScrollTop = useCallback(() => {
    if (wheelRafRef.current) {
      cancelAnimationFrame(wheelRafRef.current);
      wheelRafRef.current = null;
    }
    isAnimatingScrollRef.current = false;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    targetScrollRef.current = 0;
    currentScrollRef.current = 0;
  }, []);

  const smoothScrollTo = useCallback((sectionId) => {
    setMobileNavOpen(false);
    if (sectionId === 'menu') {
      setActivePage('menu');
      setActiveSection('menu');
      resetScrollTop();
      return;
    }
    if (sectionId === 'cart') {
      setActivePage('cart');
      setActiveSection('cart');
      resetScrollTop();
      return;
    }

    const performScroll = () => {
      if (wheelRafRef.current) {
        cancelAnimationFrame(wheelRafRef.current);
        wheelRafRef.current = null;
      }
      isAnimatingScrollRef.current = false;

      const el = document.getElementById(sectionId);
      if (!el) {
        resetScrollTop();
        return;
      }
      const navOffset = 82;
      const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - navOffset);
      const startY = window.scrollY;
      const distance = targetY - startY;
      if (Math.abs(distance) < 4) return;
      const duration = Math.min(850, Math.max(380, Math.abs(distance) * 0.35));
      const startTime = performance.now();

      const easeInOutCubic = (t) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      isAnimatingScrollRef.current = true;
      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const nextY = startY + distance * easeInOutCubic(progress);
        window.scrollTo({ top: nextY, left: 0, behavior: 'instant' });
        targetScrollRef.current = nextY;
        currentScrollRef.current = nextY;
        if (progress < 1) {
          wheelRafRef.current = requestAnimationFrame(step);
        } else {
          isAnimatingScrollRef.current = false;
          wheelRafRef.current = null;
        }
      };
      wheelRafRef.current = requestAnimationFrame(step);
    };

    if (activePage !== 'home') {
      setActivePage('home');
      setActiveSection(sectionId);
      if (sectionId === 'home') {
        resetScrollTop();
      } else {
        setTimeout(performScroll, 60);
      }
    } else {
      performScroll();
    }
  }, [activePage, resetScrollTop]);

  // Silky momentum wheel scroll engine (zero CSS conflict, instant scrollbar sync)
  useEffect(() => {
    if (!silkyScrollEnabled) return;

    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    targetScrollRef.current = window.scrollY;
    currentScrollRef.current = window.scrollY;

    const step = () => {
      const diff = targetScrollRef.current - currentScrollRef.current;
      if (Math.abs(diff) < 0.5) {
        currentScrollRef.current = targetScrollRef.current;
        window.scrollTo({ top: currentScrollRef.current, left: 0, behavior: 'instant' });
        isAnimatingScrollRef.current = false;
        wheelRafRef.current = null;
        return;
      }
      currentScrollRef.current += diff * 0.16;
      window.scrollTo({ top: currentScrollRef.current, left: 0, behavior: 'instant' });
      wheelRafRef.current = requestAnimationFrame(step);
    };

    const onWheel = (e) => {
      if (e.ctrlKey || lightboxShot) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const insideScrollable = e.target.closest?.('[data-native-scroll="true"]');
      if (insideScrollable) return;

      e.preventDefault();
      if (!isAnimatingScrollRef.current) {
        currentScrollRef.current = window.scrollY;
        targetScrollRef.current = window.scrollY;
      }

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      targetScrollRef.current = Math.max(
        0,
        Math.min(maxScroll, targetScrollRef.current + delta)
      );

      if (!isAnimatingScrollRef.current) {
        isAnimatingScrollRef.current = true;
        wheelRafRef.current = requestAnimationFrame(step);
      }
    };

    const onNativeScroll = () => {
      if (!isAnimatingScrollRef.current) {
        currentScrollRef.current = window.scrollY;
        targetScrollRef.current = window.scrollY;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onNativeScroll);
      if (wheelRafRef.current) {
        cancelAnimationFrame(wheelRafRef.current);
        wheelRafRef.current = null;
      }
      isAnimatingScrollRef.current = false;
    };
  }, [silkyScrollEnabled, lightboxShot, activePage]);

  // Instant eager image preloader on initial website mount (zero scroll pop-in)
  useEffect(() => {
    const urls = [
      IMAGES.craft,
      IMAGES.storefront,
      ...GALLERY_SHOTS.map((g) => g.image),
      ...MENU_ITEMS.slice(0, 12).map((m) => m.image),
    ];
    const run = () =>
      urls.forEach((url) => {
        if (!url) return;
        const img = new window.Image();
        img.decoding = 'async';
        img.src = url;
      });
    // never compete with first paint / scrolling
    if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 3000 });
    else setTimeout(run, 1500);
  }, []);

  // Zero-rerender 60/120fps scroll progress, parallax & active section spy
  useEffect(() => {
    let rafId = null;
    const sectionIds = ['home', 'featured-preview', 'story', 'gallery', 'reserve', 'reviews'];
    const ringCircumference = 2 * Math.PI * 18;

    const updateOnScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;

      // Direct GPU-composited DOM updates (0 React re-renders!)
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (progressRingRef.current) {
        progressRingRef.current.style.strokeDashoffset = `${ringCircumference - ratio * ringCircumference}`;
      }
      if (heroBgRef.current && y < 1100) {
        const py = Math.min(y * 0.22, 180);
        heroBgRef.current.style.transform = `translate3d(0, ${py}px, 0) scale(${1.05 + py * 0.0002})`;
      }

      // Only flip React state when a threshold actually crosses
      const nextScrolled = y > 32;
      if (nextScrolled !== lastIsScrolledRef.current) {
        lastIsScrolledRef.current = nextScrolled;
        setIsScrolled(nextScrolled);
      }

      const nextShowTop = y > 320;
      if (nextShowTop !== lastShowTopRef.current) {
        lastShowTopRef.current = nextShowTop;
        setShowBackToTop(nextShowTop);
      }

      if (activePage === 'home') {
        let current = 'home';
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 160) {
            current = id;
          }
        }
        if (current !== lastSectionRef.current) {
          lastSectionRef.current = current;
          setActiveSection(current);
        }
      }
      rafId = null;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [activePage]);

  // Auto-advance testimonials
  useEffect(() => {
    if (reviewPaused) return;
    const id = setInterval(() => {
      setReviewIdx((prev) => (prev + 1) % reviewsList.length);
    }, 5200);
    return () => clearInterval(id);
  }, [reviewPaused, reviewsList.length]);

  // Keyboard Escape closes cart/lightbox
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setLightboxShot(null);
        setMobileNavOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Category item counts
  const categoryCounts = useMemo(() => {
    const counts = { All: MENU_ITEMS.length };
    for (const item of MENU_ITEMS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  // Filtered menu items
  const filteredMenu = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesBest = !onlyBestsellers || item.bestseller;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q);
      return matchesCat && matchesBest && matchesQuery;
    });
  }, [activeCategory, onlyBestsellers, searchQuery]);

  // Helper to get active size & cart key for an item
  const getItemVariant = useCallback(
    (item) => {
      if (!item.sizes) {
        return {
          cartKey: item.id,
          displayName: item.name,
          price: item.price,
          sizeIdx: 0,
        };
      }
      const sizeIdx = selectedSizes[item.id] ?? 0;
      const variant = item.sizes[sizeIdx] || item.sizes[0];
      return {
        cartKey: `${item.id}::${sizeIdx}`,
        displayName: `${item.name} (${variant.label})`,
        price: variant.price,
        sizeIdx,
      };
    },
    [selectedSizes]
  );

  // Cart helpers
  const addToCart = (item) => {
    const { cartKey, displayName } = getItemVariant(item);
    setCart((prev) => ({
      ...prev,
      [cartKey]: (prev[cartKey] || 0) + 1,
    }));
    setOrderConfirmation(null);
    showToast(`Added ${displayName} to your bag`, 'success');
  };

  const updateCartQty = (cartKey, delta) => {
    setCart((prev) => {
      const next = (prev[cartKey] || 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[cartKey];
        return copy;
      }
      return { ...prev, [cartKey]: next };
    });
  };

  const removeFromCart = (cartKey) => {
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[cartKey];
      return copy;
    });
  };

  const toggleFavorite = (item) => {
    setFavorites((prev) => {
      const nextVal = !prev[item.id];
      showToast(
        nextVal ? `Saved ${item.name} to favorites` : `Removed ${item.name} from favorites`
      );
      return { ...prev, [item.id]: nextVal };
    });
  };

  const addCustomizedToCart = () => {
    if (!quickViewItem) return;
    const item = quickViewItem;
    const isDrink = DRINK_CATEGORIES.has(item.category);
    const variant = item.sizes ? item.sizes[qvSizeIdx] || item.sizes[0] : null;
    const basePrice = variant ? variant.price : item.price;
    const chosenAddons = DISH_ADDONS.filter((a) => qvAddons.includes(a.id));
    const addonTotal = chosenAddons.reduce((s, a) => s + a.price, 0);
    const finalPrice = basePrice + addonTotal;

    const customParts = [];
    if (!isDrink && qvSpice !== 'Medium') customParts.push(`${qvSpice} Spice`);
    chosenAddons.forEach((a) => customParts.push(`+${a.label}`));
    const customLabel = customParts.join(', ');

    const sizeKeyPart = variant ? `::${qvSizeIdx}` : '';
    const customKeyPart = customLabel ? `::custom:${customLabel}` : '';
    const cartKey = `${item.id}${sizeKeyPart}${customKeyPart}`;

    if (customLabel) {
      setCartCustomizations((prev) => ({
        ...prev,
        [cartKey]: { label: customLabel, extraPrice: addonTotal },
      }));
    }
    setCart((prev) => ({ ...prev, [cartKey]: (prev[cartKey] || 0) + 1 }));
    setOrderConfirmation(null);
    showToast(
      `Added ${item.name}${variant ? ` (${variant.label})` : ''}${customLabel ? ` [${customLabel}]` : ''} · ₹${finalPrice}`,
      'success'
    );
    setQuickViewItem(null);
  };

  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .map(([cartKey, qty]) => {
        const parts = cartKey.split('::');
        const baseId = parts[0];
        const item = MENU_ITEMS.find((m) => m.id === baseId);
        if (!item) return null;

        let displayName = item.name;
        let unitPrice = item.price;
        let sizeLabel = '';

        if (item.sizes && parts[1] !== undefined && !parts[1].startsWith('custom:')) {
          const variant = item.sizes[Number(parts[1])] || item.sizes[0];
          sizeLabel = variant.label;
          displayName = `${item.name} (${variant.label})`;
          unitPrice = variant.price;
        }

        const customMeta = cartCustomizations[cartKey];
        if (customMeta) {
          displayName = `${displayName} [${customMeta.label}]`;
          unitPrice += customMeta.extraPrice;
        }

        return {
          ...item,
          cartKey,
          name: displayName,
          sizeLabel,
          price: unitPrice,
          unitPrice,
          lineTotal: unitPrice * qty,
          qty,
        };
      })
      .filter(Boolean);
  }, [cart, cartCustomizations]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartItems]
  );
  const gst = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + gst;

  const copyTextSafe = (text) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
        showToast('Order summary copied!', 'success');
        return;
      }
    } catch (_) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('Order summary copied!', 'success');
    } catch (_) {
      showToast('Could not copy automatically', 'info');
    }
  };

  const handleCaptureLiveLocation = () => {
    setLocationError('');
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocationError('Live GPS is not supported in this browser. Please type your address.');
      showToast('Please enter your address manually', 'info');
      return;
    }
    setLocatingGps(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        const accuracy = Math.round(pos.coords.accuracy || 0);
        const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
        setLiveLocation({ lat, lng, accuracy, mapsUrl });
        setLocatingGps(false);
        setLocationError('');
        showToast('Live GPS location attached to your order!', 'success');
      },
      (err) => {
        setLocatingGps(false);
        const msg =
          err.code === 1
            ? 'Location permission denied. Please allow GPS or type your address below.'
            : 'Could not detect GPS right now. Please type your address below.';
        setLocationError(msg);
        showToast(msg, 'info');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
    );
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    // Require address or Live GPS for Delivery orders (optional for Dine-In/Pickup)
    if (orderMode === 'Delivery' && !customerAddress.trim() && !liveLocation) {
      setLocationError('Please share your Live GPS Location or enter your delivery address.');
      showToast('Please add your location for Delivery order', 'info');
      return;
    }
    setLocationError('');

    const token = `AUR-${Math.floor(1000 + Math.random() * 9000)}`;
    const placedAt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());

    const itemsLines = cartItems.map(
      (item, idx) =>
        `${idx + 1}. *${item.name}*\n   Qty: ${item.qty} × ₹${item.price} = *₹${item.price * item.qty}*`
    );

    const customerLines = [
      customerName.trim() ? `• Name: ${customerName.trim()}` : null,
      customerPhone.trim() ? `• Phone: ${customerPhone.trim()}` : null,
      customerAddress.trim()
        ? `• ${orderMode === 'Dine-In' ? 'Table / Area' : 'Address'}: ${customerAddress.trim()}`
        : null,
      liveLocation
        ? `• Live GPS Location: ${liveLocation.mapsUrl}`
        : null,
      orderNote.trim() ? `• Special Note: ${orderNote.trim()}` : null,
    ].filter(Boolean);

    const msgLines = [
      `🍽️ *NEW ORDER — AURA CAFE (HISAR)*`,
      `━━━━━━━━━━━━━━━━━━━━━━`,
      `🆔 *Order ID:* #${token}`,
      `📦 *Order Type:* ${orderMode}`,
      `🕒 *Time:* ${placedAt} (IST)`,
      ``,
      ...(customerLines.length > 0
        ? [`👤 *CUSTOMER & LOCATION*`, ...customerLines, ``]
        : []),
      `🧾 *ORDER ITEMS (${totalCartCount})*`,
      ...itemsLines,
      ``,
      `💰 *BILL SUMMARY*`,
      `• Subtotal: ₹${subtotal}`,
      `• GST (5%): ₹${gst}`,
      `━━━━━━━━━━━━━━━━━━━━━━`,
      `✅ *GRAND TOTAL: ₹${grandTotal}*`,
      `━━━━━━━━━━━━━━━━━━━━━━`,
      `Please confirm my order. Thank you! 🙏`,
    ].filter((line) => line !== null);

    const whatsappText = msgLines.join('\n');
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;

    try {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    } catch (_) {}

    setOrderConfirmation({
      id: `#${token}`,
      token,
      placedAt,
      mode: orderMode,
      itemCount: totalCartCount,
      subtotal,
      gst,
      total: grandTotal,
      grandTotal,
      address: customerAddress.trim(),
      liveLocation,
      items: cartItems.map((i) => ({
        cartKey: i.cartKey,
        name: i.name,
        sizeLabel: '',
        qty: i.qty,
        lineTotal: i.price * i.qty,
      })),
      whatsappUrl,
      whatsappText,
      messageText: whatsappText,
      eta:
        orderMode === 'Delivery'
          ? '25–35 mins to your location'
          : orderMode === 'Dine-In'
          ? '12–15 mins to your table'
          : 'Ready for pickup in 10 mins',
    });
    const savedOrderSnapshot = {
      id: `#${token}`,
      placedAt,
      placedOn: new Date().toISOString(),
      mode: orderMode,
      subtotal,
      gst,
      grandTotal,
      itemCount: totalCartCount,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      address: customerAddress.trim(),
      items: cartItems.map((i) => ({ name: i.name, qty: i.qty, price: i.price })),
      rawCart: { ...cart },
      rawCustomizations: { ...cartCustomizations },
      itemsSummary: cartItems.map((i) => `${i.qty}× ${i.name}`).join(', '),
    };
    // Save into orders history (newest first, keep last 50)
    setOrders((prev) => [savedOrderSnapshot, ...prev].slice(0, 50));

    setCart({});
    setCartCustomizations({});
    showToast(`Order #${token} placed & ready on WhatsApp!`, 'success');
  };

  const handleReorder = (order) => {
    if (!order || !order.rawCart) return;
    setCart({ ...order.rawCart });
    setCartCustomizations({ ...(order.rawCustomizations || {}) });
    setOrderConfirmation(null);
    setActivePage('cart');
    setActiveSection('cart');
    resetScrollTop();
    showToast(`Restored ${order.itemCount} items from Order ${order.id}!`, 'success');
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newRevName.trim() || !newRevQuote.trim()) {
      showToast('Please enter your name and review message', 'info');
      return;
    }
    const created = {
      id: `user-${Date.now()}`,
      name: newRevName.trim(),
      role: 'Verified Aura Guest',
      favorite: newRevDish.trim() || 'Aura Cafe Special',
      rating: newRevRating,
      quote: newRevQuote.trim(),
    };
    const nextList = [created, ...reviewsList];
    setReviewsList(nextList);
    setReviewIdx(0);
    try {
      localStorage.setItem('aura_cafe_reviews_v1', JSON.stringify(nextList));
    } catch (_) {}
    setNewRevName('');
    setNewRevDish('');
    setNewRevRating(5);
    setNewRevQuote('');
    setReviewFormOpen(false);
    showToast('Thank you! Your review is now live.', 'success');
  };

  const handleReservationSubmit = (e) => {
    e.preventDefault();
    if (!resName.trim() || !resPhone.trim()) {
      setResError('Please enter your name and phone number to confirm your table.');
      return;
    }
    setResError('');
    const seatingObj = SEATING_VIBES.find((s) => s.id === resSeating);
    const code = `TBL-${Math.floor(1000 + Math.random() * 9000)}`;
    setResConfirmed({
      code,
      name: resName.trim(),
      phone: resPhone.trim(),
      date: resDate,
      time: resTime,
      guests: resGuests,
      seating: seatingObj ? seatingObj.label : 'Window Corner',
      notes: resNotes.trim(),
    });
    showToast(`Table reserved for ${resName.trim()}!`, 'success');
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      showToast('Please enter a valid email address', 'info');
      return;
    }
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
    showToast('Welcome to Aura Coffee Club!', 'success');
  };

  const activeCraft = CRAFT_PILLARS.find((p) => p.id === activeCraftId) || CRAFT_PILLARS[0];
  const featuredItem = MENU_ITEMS.find((m) => m.id === 'tandoori-paneer-burger') || MENU_ITEMS[0];
  const homePreviewItems = useMemo(() => {
    const ids = ['tandoori-paneer-burger', 'kulhad-pizza', 'kurkure-momos', 'cold-coffee-ice-cream'];
    return ids.map((id) => MENU_ITEMS.find((m) => m.id === id)).filter(Boolean);
  }, []);
  const quickAddOnItems = useMemo(() => {
    const ids = ['add-drink', 'extra-butter', 'cold-coffee', 'peri-peri-fries'];
    return ids.map((id) => MENU_ITEMS.find((m) => m.id === id)).filter(Boolean);
  }, []);
  const openMenuCategory = (cat) => {
    setActiveCategory(cat);
    setActivePage('menu');
    setActiveSection('menu');
    resetScrollTop();
  };

  const navLinks = [
    { id: 'home', label: t.navHome },
    { id: 'menu', label: t.navMenu },
    { id: 'story', label: t.navCraft },
    { id: 'gallery', label: t.navGallery },
    { id: 'reserve', label: t.navReserve },
  ];

  const progressRingCircumference = 2 * Math.PI * 18;

  return (
    <div className={`min-h-screen relative font-sans antialiased overflow-x-clip selection:bg-[#0D9488] selection:text-white transition-colors duration-500 ${
      isDarkMode
        ? 'dark-lounge bg-gradient-to-br from-[#06131A] via-[#0B1D2C] to-[#17122B] text-[#E6F7F5]'
        : 'bg-gradient-to-br from-[#BEE7E2] via-[#CEE0F5] to-[#DFCEF5] text-[#0B252C]'
    }`}>
      {/* Zero-Lag CSS Radial-Gradient Ambient Aurora Layer */}
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 12% 10%, rgba(45, 212, 191, 0.34), transparent 42%), radial-gradient(circle at 88% 36%, rgba(168, 85, 247, 0.26), transparent 44%), radial-gradient(circle at 30% 88%, rgba(56, 189, 248, 0.26), transparent 42%)',
        }}
      />
      {/* Custom keyframes & silky styling */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,SOFT,wght@0,9..144,100,600..800;1,9..144,100,600&family=Outfit:wght@300;400;500;600;700;800&display=swap');
        body, .font-sans, button, input, select, textarea {
          font-family: 'Outfit', system-ui, -apple-system, sans-serif !important;
        }
        h1, h2 {
          font-family: 'Fraunces', Georgia, serif !important;
          font-variation-settings: 'SOFT' 100;
          letter-spacing: -0.02em;
        }
        h3 {
          font-family: 'Outfit', system-ui, sans-serif !important;
          letter-spacing: -0.015em;
        }
        html {
          scroll-behavior: auto;
          -webkit-text-size-adjust: 100%;
          -webkit-tap-highlight-color: transparent;
        }
        body { overflow-x: hidden; overscroll-behavior-y: none; -webkit-overflow-scrolling: touch; }
        img, video, iframe, svg { max-width: 100%; }
        section[id] { scroll-margin-top: 82px; }
        /* fluid text + comfortable layout on very small and very large screens */
        @media (max-width: 380px) {
          h1 { font-size: clamp(1.9rem, 10vw, 2.6rem) !important; line-height: 1.08 !important; }
          h2 { font-size: clamp(1.5rem, 8vw, 2rem) !important; }
          header .max-w-7xl { padding-left: 0.75rem; padding-right: 0.75rem; gap: 0.5rem; }
        }
        @media (max-width: 1179px) { header .max-w-7xl { gap: 0.5rem; } }
        header .max-w-7xl > div:last-child { flex-shrink: 0; }
        header button, header a { flex-shrink: 0; }
        @media (max-width: 479px) { header .text-left > span:last-child { display: none; } header .max-w-7xl > button:first-child { min-width: 0; } header .max-w-7xl { gap: 0.375rem; } header .max-w-7xl > div:last-child { gap: 0.375rem; } }
        @media (max-width: 399px) { header .max-w-7xl > div:last-child button:not(.aura-mobile-toggle) { padding-left: 0.5rem !important; padding-right: 0.5rem !important; } header .max-w-7xl > div:last-child button[aria-label*="Toggle English"], header .max-w-7xl > div:last-child button[aria-label*="Theme"] { width: 2rem; height: 2rem; padding: 0 !important; } header .aura-mobile-toggle { padding: 0.375rem; } header .text-left > span:first-child { font-size: 1rem; } header .max-w-7xl > button:first-child > div:first-child { width: 2.25rem; height: 2.25rem; } }
        @media (max-width: 339px) { header .max-w-7xl > div:last-child button[aria-label*="Toggle English"] { display: none; } }
        /* keep floating buttons from covering footer text on phones */
        footer { padding-bottom: max(5.5rem, env(safe-area-inset-bottom)) !important; }
        @media (min-width: 1536px) { html { font-size: 17px; } }
        @media (min-width: 2200px) { html { font-size: 19px; } }
        #home { min-height: 100vh; min-height: 100svh; }
        button, a, input, select, textarea { touch-action: manipulation; }
        /* Smooth, jank-free scrolling on phones & tablets: heavy blur on dozens of cards is the #1 cause of lag */
        @media (max-width: 1023px), (pointer: coarse) {
          main .backdrop-blur-md,
          main .backdrop-blur-sm,
          main .backdrop-blur-xl,
          main .backdrop-blur {
            -webkit-backdrop-filter: none !important;
            backdrop-filter: none !important;
          }
          main article { transition-duration: 150ms !important; }
          main article:hover { transform: none !important; }
        }
        /* Skip rendering of off-screen menu cards */
        main article { content-visibility: auto; contain-intrinsic-size: auto 420px; }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
        }
        /* Bulletproof Responsive Navbar Visibility (never broken by Tailwind cache/scan) */
        .aura-desktop-nav { display: none; }
        .aura-mobile-toggle { display: inline-flex; }
        .aura-sm-flex { display: none; }
        .aura-sm-inline { display: none; }
        .aura-lg-flex { display: none; }
        @media (min-width: 640px) {
          .aura-sm-flex { display: inline-flex !important; }
          .aura-sm-inline { display: inline !important; }
        }
        @media (min-width: 1180px) {
          .aura-desktop-nav { display: flex !important; }
          .aura-mobile-toggle { display: none !important; }
          .aura-mobile-drawer { display: none !important; }
        }
        .aura-desktop-nav button, .aura-lg-flex, .aura-sm-flex { white-space: nowrap; }
        @media (min-width: 1280px) {
          .aura-lg-flex { display: inline-flex !important; }
        }
        @keyframes marqueeScroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marqueeScroll 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .animate-float {
          animation: floatSlow 4.5s ease-in-out infinite;
        }
        @keyframes toastSlideUp {
          0% { opacity: 0; transform: translate(-50%, 20px) scale(0.95); }
          100% { opacity: 1; transform: translate(-50%, 0) scale(1); }
        }
        .animate-toast {
          animation: toastSlideUp 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes fadeScaleIn {
          0% { opacity: 0; transform: scale(0.96); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-fade-scale {
          animation: fadeScaleIn 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes pageEnter {
          0% { opacity: 0; transform: translate3d(0, 22px, 0) scale(0.99); }
          100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
        }
        .animate-page-enter {
          animation: pageEnter 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        /* Feature #5: Evening Cafe Neon Lounge Glass Mode */
        .dark-lounge header {
          background-color: rgba(7, 23, 32, 0.82) !important;
          border-color: rgba(94, 234, 212, 0.22) !important;
        }
        .dark-lounge footer {
          background-color: rgba(7, 23, 32, 0.86) !important;
          border-color: rgba(94, 234, 212, 0.2) !important;
        }
        .dark-lounge [class*="bg-[#D"],
        .dark-lounge [class*="bg-[#C"],
        .dark-lounge [class*="bg-[#E"] {
          background-color: rgba(12, 34, 46, 0.78) !important;
          border-color: rgba(94, 234, 212, 0.24) !important;
        }
        .dark-lounge [class*="text-[#0B252C"],
        .dark-lounge [class*="text-[#042F2E"],
        .dark-lounge [class*="text-[#133842"],
        .dark-lounge [class*="text-[#173F4A"] {
          color: #F0FDFA !important;
        }
        .dark-lounge [class*="text-[#173E47"],
        .dark-lounge [class*="text-[#1C4954"],
        .dark-lounge [class*="text-[#1F4B56"],
        .dark-lounge [class*="text-[#21525E"],
        .dark-lounge [class*="text-[#143A43"],
        .dark-lounge [class*="text-[#18414B"],
        .dark-lounge [class*="text-[#2A5863"],
        .dark-lounge [class*="text-[#2B5B66"] {
          color: #B2E5DF !important;
        }
        .dark-lounge [class*="text-[#0F766E"],
        .dark-lounge [class*="text-[#115E59"],
        .dark-lounge [class*="text-[#6D28D9"] {
          color: #5EEAD4 !important;
        }
        .dark-lounge input,
        .dark-lounge select,
        .dark-lounge textarea {
          background-color: rgba(7, 21, 30, 0.9) !important;
          color: #F0FDFA !important;
          border-color: rgba(94, 234, 212, 0.3) !important;
        }
        /* Feature #6: Print-Only Clean Table QR Card */
        @media print {
          body * {
            visibility: hidden !important;
          }
          #printable-qr-card,
          #printable-qr-card * {
            visibility: visible !important;
          }
          #printable-qr-card {
            position: fixed !important;
            inset: 0 !important;
            margin: auto !important;
            width: 380px !important;
            height: fit-content !important;
            box-shadow: none !important;
            border: 2px solid #0F766E !important;
          }
        }
      `}</style>

      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-black/5 pointer-events-none">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#6D28D9] via-[#0D9488] to-[#C084FC]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Sticky Light Glassmorphic Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#D8EFEA]/80 backdrop-blur-md border-b border-[#7BD6CC]/75 py-3 shadow-[0_8px_32px_rgba(11,37,44,0.08)]'
            : 'bg-[#CDE7E7]/60 backdrop-blur-md border-b border-[#7BD6CC]/50 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => smoothScrollTo('home')}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0D9488] to-[#115E59] flex items-center justify-center shadow-lg shadow-[#0D9488]/25 group-hover:scale-105 transition-transform duration-300">
              <Coffee className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <span className="block text-lg font-bold tracking-tight text-[#0B252C] leading-none">
                AURA <span className="text-[#0F766E]">CAFE</span>
              </span>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#1C4954] mt-0.5">
                Food Cafe &amp; Kitchen
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="aura-desktop-nav items-center gap-1 bg-[#D2EAEB]/75 border border-[#7BD6CC]/75 rounded-full p-1 backdrop-blur-md shadow-sm">
            {navLinks.map((link) => {
              const active =
                link.id === 'menu'
                  ? activePage === 'menu'
                  : activePage === 'home' && activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => smoothScrollTo(link.id)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    active
                      ? 'bg-[#0B252C] text-white shadow-md'
                      : 'text-[#1F4B56] hover:text-[#0B252C] hover:bg-[#DCF1EE]/80'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Silky Scroll Toggle (Desktop) */}
            <button
              type="button"
              onClick={() => {
                setSilkyScrollEnabled((prev) => {
                  const next = !prev;
                  showToast(
                    next ? 'Silky momentum scrolling enabled' : 'Standard browser scrolling enabled'
                  );
                  return next;
                });
              }}
              title="Toggle silky momentum scrolling"
              className={`aura-lg-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border backdrop-blur-md transition-all duration-300 ${
                silkyScrollEnabled
                  ? 'border-[#0D9488]/50 bg-[#0D9488]/15 text-[#115E59]'
                  : 'border-[#7BD6CC]/60 bg-[#D2EAEB]/75 text-[#1C4954]'
              }`}
            >
              <Wind className="w-3.5 h-3.5" />
              <span>{silkyScrollEnabled ? 'Silky Scroll' : 'Native Scroll'}</span>
            </button>

            {/* Feature #5: English / Hindi Quick Toggle */}
            <button
              type="button"
              onClick={() => {
                setLang((prev) => {
                  const next = prev === 'en' ? 'hi' : 'en';
                  showToast(next === 'hi' ? 'भाषा हिंदी में बदली गई' : 'Switched to English');
                  return next;
                });
              }}
              aria-label="Toggle English or Hindi"
              title="Switch English / हिंदी"
              className="inline-flex items-center justify-center px-2.5 h-9 rounded-full bg-[#D6ECEF]/75 hover:bg-[#0F766E] border border-[#7BD6CC]/70 text-xs font-extrabold text-[#0B252C] hover:text-white transition-all duration-300 backdrop-blur-md shadow-sm"
            >
              {lang === 'en' ? 'हिं' : 'EN'}
            </button>

            {/* Feature #5: Day / Evening Lounge Glass Toggle */}
            <button
              type="button"
              onClick={() => {
                setIsDarkMode((prev) => {
                  const next = !prev;
                  showToast(next ? 'Evening Cafe Lounge Mode enabled' : 'Day Pastel Aurora Mode enabled');
                  return next;
                });
              }}
              aria-label="Toggle Day or Evening Lounge Theme"
              title={isDarkMode ? 'Switch to Day Aurora Glass' : 'Switch to Evening Lounge Glass'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#D6ECEF]/75 hover:bg-[#0F766E] border border-[#7BD6CC]/70 text-[#0B252C] hover:text-white transition-all duration-300 backdrop-blur-md shadow-sm"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Feature #6: Printable Cafe Table QR Card Button */}
            <button
              type="button"
              onClick={() => setQrModalOpen(true)}
              aria-label="Open Printable Table QR Card"
              title="Printable Table QR Card"
              className="aura-sm-flex items-center justify-center w-9 h-9 rounded-full bg-[#D6ECEF]/75 hover:bg-[#0F766E] border border-[#7BD6CC]/70 text-[#0B252C] hover:text-white transition-all duration-300 backdrop-blur-md shadow-sm"
            >
              <QrCode className="w-4 h-4" />
            </button>

            {/* Instagram Link */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Aura Cafe on Instagram"
              title="@aura_cafe01 on Instagram"
              className="aura-sm-flex items-center justify-center w-9 h-9 rounded-full bg-[#D6ECEF]/70 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 border border-[#7BD6CC]/70 text-[#0B252C] hover:text-white transition-all duration-300 backdrop-blur-md shadow-sm"
            >
              <Instagram className="w-4 h-4" />
            </a>

            {/* Cart Page Button */}
            <button
              type="button"
              onClick={() => smoothScrollTo('cart')}
              className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-sm font-semibold transition-all duration-300 active:scale-95 backdrop-blur-md shadow-sm ${
                activePage === 'cart'
                  ? 'bg-[#0F766E] border-[#0F766E] text-white shadow-md'
                  : 'bg-[#D6EFEA]/80 hover:bg-[#C6EAE4] border-[#38BDF8]/60 text-[#0B252C]'
              }`}
              aria-label="Open cart page"
            >
              <ShoppingBag className={`w-4 h-4 ${activePage === 'cart' ? 'text-white' : 'text-[#0F766E]'}`} />
              <span className="aura-sm-inline">{t.cart}</span>
              {totalCartCount > 0 && (
                <span className={`min-w-[20px] h-5 px-1.5 rounded-full text-xs font-bold flex items-center justify-center ${
                  activePage === 'cart' ? 'bg-[#E2F4F2] text-[#0F766E]' : 'bg-[#0F766E] text-white'
                }`}>
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Book Table CTA */}
            <button
              type="button"
              onClick={() => smoothScrollTo('reserve')}
              className="aura-sm-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B252C] hover:bg-[#133842] text-white text-sm font-semibold transition-all duration-300 shadow-lg shadow-black/15 active:scale-95"
            >
              <span>{t.bookTable}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              className="aura-mobile-toggle p-2 rounded-xl bg-[#D8EFEA]/80 border border-[#7BD6CC]/75 text-[#0B252C] hover:bg-[#C4E7E3] transition-colors shadow-sm"
              aria-label="Toggle navigation menu"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Glass Drawer */}
        <div
          className={`aura-mobile-drawer overflow-hidden transition-all duration-500 ease-out ${
            mobileNavOpen ? 'max-h-[80vh] overflow-y-auto opacity-100 mt-3' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="mx-4 p-3 rounded-2xl bg-[#D8EFEA]/80 backdrop-blur-md border border-[#7BD6CC]/75 shadow-2xl space-y-1">
            {[...navLinks, { id: 'cart', label: `Cart (${totalCartCount})` }].map((link) => {
              const isActive =
                link.id === 'menu'
                  ? activePage === 'menu'
                  : link.id === 'cart'
                  ? activePage === 'cart'
                  : activePage === 'home' && activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => smoothScrollTo(link.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#0F766E] text-white'
                      : 'text-[#0B252C] hover:bg-[#C6EAE4]/70'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 opacity-70" />
                </button>
              );
            })}
          </div>
        </div>
      </header>


      {/* ==================== PAGE 1: HOME PAGE ==================== */}
      {activePage === 'home' && (
        <main className="animate-page-enter">
      {/* HERO SECTION WITH PARALLAX */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
      >
        {/* Parallax Background Image */}
        <div
          ref={heroBgRef}
          className="absolute inset-0 z-0"
          style={{
            transform: 'translate3d(0, 0, 0) scale(1.05)',
          }}
        >
          <img loading="eager" fetchpriority="high" decoding="async"
            src={IMAGES.hero}
            alt="Aura Cafe Azad Nagar Hisar real interior"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#BEE7E2]/50 via-[#CEE0F5]/25 to-[#BEE7E2]" />
        </div>

        {/* Hero Content with Light Frosted Glass Card */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6 rounded-3xl bg-[#D2EAEB]/75 backdrop-blur-md border border-[#7BD6CC]/75 p-6 sm:p-9 shadow-[0_24px_70px_rgba(11,37,44,0.14)]">
              <Reveal delay={60}>
                <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D8EFEA]/80 backdrop-blur-md border border-[#7BD6CC]/75 text-xs font-semibold text-[#042F2E] shadow-sm">
                  <span className={`w-2 h-2 rounded-full animate-pulse ${cafeStatus.isOpen ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                  <span>{cafeStatus.statusText}</span>
                  {cafeStatus.timeLabel && (
                    <>
                      <span className="text-[#0D9488]">•</span>
                      <span>IST {cafeStatus.timeLabel}</span>
                    </>
                  )}
                  <span className="text-[#0D9488]">•</span>
                  <span>100% Pure Veg</span>
                </div>
              </Reveal>

              <Reveal delay={140}>
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#0B252C] leading-[1.06]">
                  Freshly Baked.
                  <span className="block bg-gradient-to-r from-[#6D28D9] via-[#0D9488] to-[#042F2E] bg-clip-text text-transparent">
                    Warmly Crafted.
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={220}>
                <p className="text-base sm:text-lg text-[#173F4A] max-w-xl leading-relaxed font-medium">
                  Explore 80+ pure-veg cafe favorites—from ₹49 crispy burgers, Kulhad Pizza &amp;
                  Kurkure Momos to Elite Pizzas, creamy pastas, kadak chai, and thick shakes.
                </p>
              </Reveal>

              <Reveal delay={300}>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => smoothScrollTo('menu')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0B252C] hover:bg-[#133842] text-white font-semibold text-sm sm:text-base transition-all duration-300 shadow-xl shadow-black/15 hover:-translate-y-0.5 active:scale-95"
                  >
                    <Utensils className="w-4 h-4 text-[#2DD4BF]" />
                    <span>Explore Full Menu (80+)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => smoothScrollTo('reserve')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D8EFEA]/80 hover:bg-[#C4E7E3] backdrop-blur-md border border-[#7BD6CC]/75 text-[#0B252C] font-semibold text-sm sm:text-base transition-all duration-300 shadow-md hover:-translate-y-0.5 active:scale-95"
                  >
                    <Calendar className="w-4 h-4 text-[#0F766E]" />
                    <span>{t.reserveTable}</span>
                  </button>
                </div>
              </Reveal>

              {/* Animated Stats Row */}
              <Reveal delay={380}>
                <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-[#0B252C]/10 max-w-lg">
                  <div>
                    <div className="text-2xl sm:text-3xl font-bold text-[#0B252C] flex items-center gap-1">
                      <AnimatedCounter target={4.9} decimals={1} />
                      <Star className="w-4 h-4 fill-[#0D9488] text-[#0D9488]" />
                    </div>
                    <p className="text-xs text-[#173E47] font-medium mt-0.5">1,200+ Guest Reviews</p>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-bold text-[#0B252C]">
                      <AnimatedCounter target={80} suffix="+" />
                    </div>
                    <p className="text-xs text-[#173E47] font-medium mt-0.5">Unique Cafe Items</p>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-bold text-[#0B252C]">
                      <AnimatedCounter target={100} suffix="%" />
                    </div>
                    <p className="text-xs text-[#173E47] font-medium mt-0.5">Pure Veg Fresh Kitchen</p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Floating Featured Glass Card on Desktop */}
            <div className="hidden lg:block lg:col-span-5">
              <Reveal delay={320} direction="left">
                <div className="animate-float ml-auto max-w-sm rounded-3xl bg-[#D4ECEB]/75 backdrop-blur-md border border-[#7BD6CC]/70 p-4 shadow-[0_24px_70px_rgba(11,37,44,0.16)]">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] mb-4">
                    <img loading="lazy" decoding="async"
                      src={featuredItem.image}
                      alt={featuredItem.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#D8EFEA]/80 backdrop-blur-md text-[11px] font-bold text-[#115E59] border border-[#7BD6CC]/70 flex items-center gap-1 shadow-sm">
                      <Sparkles className="w-3 h-3" /> Chef's Pick Today
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-[#0B252C]">
                        {featuredItem.name}
                      </h3>
                      <p className="text-xs text-[#173E47] mt-1">{featuredItem.desc}</p>
                    </div>
                    <span className="text-lg font-bold text-[#6D28D9]">₹{featuredItem.price}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(featuredItem)}
                    className="mt-4 w-full py-2.5 rounded-xl bg-[#0B252C] hover:bg-[#0F766E] text-white text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-md"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Quick Add to Bag</span>
                  </button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Scroll Down Cue */}
        <button
          type="button"
          onClick={() => smoothScrollTo('featured-preview')}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#D4ECEB]/75 backdrop-blur-md border border-[#7BD6CC]/75 text-[#133842] hover:text-[#6D28D9] transition-colors shadow-sm"
          aria-label="Scroll to menu"
        >
          <span className="text-[11px] uppercase tracking-[0.25em]">Scroll</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </button>
      </section>

      {/* INFINITE SMOOTH GLASS MARQUEE RIBBON */}
      <div className="border-y border-[#7BD6CC]/75 bg-[#D4ECEB]/75 backdrop-blur-md py-3.5 overflow-hidden select-none shadow-sm">
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (text, idx) => (
              <div
                key={idx}
                className="flex items-center gap-6 px-6 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#1F4B56]"
              >
                <span>{text}</span>
                <Sparkles className="w-3.5 h-3.5 text-[#0F766E]" />
              </div>
            )
          )}
        </div>
      </div>



      {/* HOME PAGE SIGNATURE PREVIEW (ONLY 4 PICKS — FULL 80+ MENU IS ON MENU PAGE) */}
      <section id="featured-preview" className="py-20 sm:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-[#D8EFEA]/70 backdrop-blur-md border border-[#7BD6CC]/60 p-6 sm:p-8 shadow-[0_14px_40px_rgba(11,37,44,0.1)] mb-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#0F766E]">
                    {t.previewEyebrow}
                  </span>
                  <h2 className="text-3xl sm:text-5xl font-bold text-[#0B252C] mt-2 tracking-tight">
                    A Taste of Aura Cafe
                  </h2>
                  <p className="text-[#143A43] mt-3 max-w-2xl text-sm sm:text-base">
                    Browse our 4 crowd-favorite picks below, or open the dedicated{' '}
                    <span className="font-bold text-[#0F766E]">Full Menu Page</span> to explore all{' '}
                    <span className="font-bold text-[#6D28D9]">{MENU_ITEMS.length} dishes</span> with unique photos &amp; pizza sizes.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => smoothScrollTo('menu')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#0F766E] to-[#0D9488] hover:from-[#115E59] hover:to-[#0F766E] text-white font-bold text-sm transition-all shadow-lg shadow-[#0F766E]/25 active:scale-95 shrink-0"
                >
                  <Utensils className="w-4 h-4" />
                  <span>Open Full Menu ({MENU_ITEMS.length} Items)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Quick Category Jump Pills to Menu Page */}
              <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-[#0F766E]/15">
                {['Burgers', 'Special Medium Pizza', 'Momos', 'Cheesy Obsessions', 'Maggi', 'Coffee & Tea', 'Shakes', 'Veg Three Elite Pizza'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => openMenuCategory(cat)}
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#CBE8E6]/90 hover:bg-[#0F766E] text-[#0B252C] hover:text-white border border-[#38BDF8]/60 transition-all duration-300 shadow-sm"
                  >
                    {cat} →
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {homePreviewItems.map((item, idx) => {
              const cartKey = item.id;
              const qtyInCart = cart[cartKey] || 0;
              return (
                <Reveal key={item.id} delay={(idx % 4) * 70} direction={idx % 2 === 0 ? 'right' : 'left'}>
                  <article className="group h-full flex flex-col rounded-3xl bg-[#DFF2F0]/90 hover:bg-[#CDEBE8] border border-[#7BD6CC]/75 hover:border-[#0F766E]/60 overflow-hidden transition-all duration-500 hover:-translate-y-1.5 shadow-[0_12px_32px_rgba(11,37,44,0.09)]">
                    <div
                      onClick={() => openQuickView(item)}
                      className="relative h-48 overflow-hidden cursor-pointer"
                      title="Click to quick-view & customize"
                    >
                      <img loading="lazy" decoding="async"
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0F766E]/90 text-white text-[11px] font-bold backdrop-blur-md">
                        {item.category}
                      </span>
                      <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-[#E6F7F5]/90 text-[#0B252C] text-xs font-extrabold backdrop-blur-md shadow-sm">
                        ₹{item.price}
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <h3 className="text-base font-bold text-[#0B252C] leading-snug">{item.name}</h3>
                        <p className="text-xs text-[#18414B] mt-1 line-clamp-2">{item.description}</p>
                      </div>
                      {qtyInCart > 0 ? (
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1 rounded-full bg-[#C6E8E4] border border-[#0F766E]/35 p-1">
                            <button
                              type="button"
                              onClick={() => updateCartQty(cartKey, -1)}
                              className="w-7 h-7 rounded-full hover:bg-[#0F766E] hover:text-white flex items-center justify-center text-[#0B252C] transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-6 text-center text-xs font-bold text-[#0B252C]">{qtyInCart}</span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(cartKey, 1)}
                              className="w-7 h-7 rounded-full hover:bg-[#0F766E] hover:text-white flex items-center justify-center text-[#0B252C] transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => smoothScrollTo('cart')}
                            className="text-xs font-bold text-[#0F766E] hover:underline"
                          >
                            Go to Cart →
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addToCart(item)}
                          className="w-full py-2.5 rounded-full bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-bold transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow-md shadow-[#0F766E]/20"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add to Cart · ₹{item.price}</span>
                        </button>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR CRAFT / STORY SECTION WITH REAL CAFE BACKGROUND + LIGHT GLASS EFFECT */}
      <section
        id="story"
        className="relative py-20 sm:py-28 border-y border-[#7BD6CC]/60 overflow-hidden"
      >
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img loading="lazy" decoding="async"
            src={IMAGES.booth}
            alt="Aura Cafe blue wall cozy booth background"
            className="w-full h-full object-cover object-center opacity-75 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#BEE7E2]/75 via-[#CEE0F5]/50 to-[#BEE7E2]/80 backdrop-blur-[3px]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10 rounded-3xl bg-[#D4ECEB]/75 backdrop-blur-md border border-[#7BD6CC]/70 p-6 sm:p-7 shadow-lg">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#0F766E]">
                Philosophy &amp; Craft
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold text-[#0B252C] mt-2 tracking-tight">
                Freshly Made, Every Single Order
              </h2>
              <p className="text-[#1F4B56] mt-3 text-sm sm:text-base">
                Every dish at Aura Cafe is crafted hot to order—from crispy aloo tikki burgers and
                hand-stretched pizzas to kulhad chai and thick shakes.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Interactive Pillar Selector */}
            <div className="lg:col-span-5 space-y-3">
              {CRAFT_PILLARS.map((pillar, idx) => {
                const isActive = pillar.id === activeCraftId;
                return (
                  <Reveal key={pillar.id} delay={idx * 90} direction="right">
                    <button
                      type="button"
                      onClick={() => setActiveCraftId(pillar.id)}
                      className={`w-full text-left p-5 rounded-2xl border transition-all duration-400 ${
                        isActive
                          ? 'bg-[#D8EFEA]/80 backdrop-blur-md border-[#0D9488] shadow-xl shadow-black/10'
                          : 'bg-[#D2EAEB]/75 backdrop-blur-md border-[#7BD6CC]/75 hover:bg-[#DCF1EE]/80'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                              isActive
                                ? 'bg-[#0B252C] text-white'
                                : 'bg-[#0B252C]/10 text-[#1F4B56]'
                            }`}
                          >
                            {pillar.step}
                          </span>
                          <h3 className="text-lg font-bold text-[#0B252C]">{pillar.title}</h3>
                        </div>
                        <ArrowRight
                          className={`w-4 h-4 transition-transform duration-300 ${
                            isActive ? 'text-[#0F766E] translate-x-1' : 'text-[#2B5B66]'
                          }`}
                        />
                      </div>
                      <p className="text-xs text-[#173E47] mt-2 pl-11">{pillar.subtitle}</p>
                    </button>
                  </Reveal>
                );
              })}
            </div>

            {/* Active Pillar Showcase Card */}
            <div className="lg:col-span-7">
              <Reveal direction="left" delay={140}>
                <div
                  key={activeCraft.id}
                  className="animate-fade-scale rounded-3xl bg-[#D8EFEA]/80 backdrop-blur-md border border-[#7BD6CC]/75 overflow-hidden shadow-[0_20px_60px_rgba(11,37,44,0.12)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img loading="lazy" decoding="async"
                      src={activeCraft.image}
                      alt={activeCraft.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-[#D8EFEA]/80 backdrop-blur-md text-xs font-bold text-[#042F2E] border border-[#7BD6CC]/70 shadow-sm">
                        Step {activeCraft.step} · {activeCraft.subtitle}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <h3 className="text-2xl font-bold text-[#0B252C]">{activeCraft.title}</h3>
                    <p className="text-sm sm:text-base text-[#1F4B56] mt-3 leading-relaxed">
                      {activeCraft.desc}
                    </p>

                    <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-6 pt-6 border-t border-[#0B252C]/10">
                      {activeCraft.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-2xl bg-[#D8EFEA]/80 border border-[#7BD6CC]/75 p-3.5 text-center shadow-sm"
                        >
                          <div className="text-base sm:text-lg font-bold text-[#6D28D9]">
                            {m.value}
                          </div>
                          <div className="text-[11px] text-[#1C4954] font-medium mt-0.5">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* AMBIANCE GALLERY SECTION WITH LIGHT GLASS FRAMES */}
      <section id="gallery" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 rounded-3xl bg-[#D2EAEB]/75 backdrop-blur-md border border-[#7BD6CC]/70 p-6 sm:p-8 shadow-[0_12px_40px_rgba(11,37,44,0.06)]">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#0F766E]">
                  {t.galleryEyebrow}
                </span>
                <h2 className="text-3xl sm:text-5xl font-bold text-[#0B252C] mt-2 tracking-tight">
                  Warmth in Every Corner
                </h2>
              </div>
              <p className="text-sm text-[#173E47] max-w-md">
                Click any photo to view full screen—sunlit mornings, signature burgers &amp; pizzas,
                and cozy Azad Nagar hangouts.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {GALLERY_SHOTS.map((shot, idx) => (
              <Reveal key={shot.id} delay={idx * 80} direction={idx % 2 === 0 ? 'right' : 'left'} className={shot.span}>
                <button
                  type="button"
                  onClick={() => setLightboxShot(shot)}
                  className="group relative w-full h-72 sm:h-80 rounded-3xl overflow-hidden border-2 border-[#7BD6CC]/70 shadow-[0_14px_40px_rgba(11,37,44,0.1)] text-left focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
                >
                  <img loading="lazy" decoding="async"
                    src={shot.image}
                    alt={shot.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#071B21]/75 hover:bg-[#0F766E] backdrop-blur-md border border-white/25 flex items-center justify-center text-white group-hover:scale-110 transition-all duration-300 shadow-lg">
                    <Maximize2 className="w-4 h-4" />
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#071B21]/80 backdrop-blur-md border border-white/20 p-4 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#14B8A6]/25 border border-[#5EEAD4]/40 text-[#99F6E4] text-[11px] font-bold tracking-wide uppercase mb-1.5">
                      {shot.tag}
                    </span>
                    <h3 className="text-lg font-bold text-white tracking-tight leading-snug">
                      {shot.title}
                    </h3>
                    <p className="text-xs text-[#D5F0EC] mt-1 line-clamp-2 leading-relaxed">
                      {shot.caption}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TABLE RESERVATION SECTION WITH REAL STOREFRONT BACKGROUND + LIGHT GLASS EFFECT */}
      <section
        id="reserve"
        className="relative py-20 sm:py-28 border-t border-[#7BD6CC]/60 overflow-hidden"
      >
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img loading="lazy" decoding="async"
            src={IMAGES.storefront}
            alt="Aura Cafe storefront background"
            className="w-full h-full object-cover object-center opacity-65 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#BEE7E2]/75 via-[#CEE0F5]/60 to-[#BEE7E2]/90 backdrop-blur-[3px]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-5">
              <Reveal direction="right">
                <div className="rounded-3xl bg-[#D6ECEF]/70 backdrop-blur-md border border-[#7BD6CC]/75 p-6 shadow-lg mb-4">
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#0F766E]">
                    Reserve Your Spot
                  </span>
                  <h2 className="text-3xl sm:text-5xl font-bold text-[#0B252C] mt-2 tracking-tight">
                    Save a Cozy Table
                  </h2>
                  <p className="text-[#1F4B56] mt-3 text-sm sm:text-base leading-relaxed">
                    Planning a catch-up, a pizza night with friends, or a chilled coffee date? Pick
                    your favorite corner and we'll hold it ready for you.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#D8EFEA]/80 backdrop-blur-md border border-[#7BD6CC]/75 shadow-sm">
                    <MapPin className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-[#0B252C]">Location</h4>
                      <p className="text-xs sm:text-sm text-[#173E47] mt-0.5">
                        Azad Nagar, Hisar, Haryana
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#D8EFEA]/80 backdrop-blur-md border border-[#7BD6CC]/75 shadow-sm">
                    <Clock className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-[#0B252C]">Opening Hours</h4>
                      <p className="text-xs sm:text-sm text-[#173E47] mt-0.5">
                        Mon – Sun · 8:00 AM – 11:00 PM
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#D8EFEA]/80 backdrop-blur-md border border-[#7BD6CC]/75 shadow-sm">
                    <Phone className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-[#0B252C]">Call &amp; WhatsApp</h4>
                      <div className="flex flex-wrap items-center gap-3 mt-1">
                        <a
                          href={`tel:+${WHATSAPP_NUMBER}`}
                          className="text-xs sm:text-sm font-bold text-[#6D28D9] hover:underline"
                        >
                          {DISPLAY_PHONE}
                        </a>
                        <a
                          href={WHATSAPP_CHAT_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-500 transition-colors shadow-sm"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp Us</span>
                        </a>
                      </div>
                    </div>
                  </div>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3.5 p-4 rounded-2xl bg-[#D8EFEA]/80 backdrop-blur-md border border-[#7BD6CC]/75 hover:border-[#0D9488] transition-all group shadow-sm"
                  >
                    <div className="flex items-center gap-3.5">
                      <Instagram className="w-5 h-5 text-[#0F766E] shrink-0" />
                      <div>
                        <h4 className="text-sm font-bold text-[#0B252C]">Instagram</h4>
                        <p className="text-xs sm:text-sm text-[#173E47] mt-0.5">@aura_cafe01</p>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#0F766E] group-hover:translate-x-0.5 transition-transform" />
                  </a>

                  {/* Feature #3: Interactive Google Maps & 1-Tap Directions Card */}
                  <div className="rounded-2xl overflow-hidden bg-[#D8EFEA]/80 backdrop-blur-md border border-[#7BD6CC]/75 shadow-md">
                    <div className="relative h-44 w-full bg-[#CBE7E4]">
                      <iframe
                        title="Aura Cafe Azad Nagar Hisar Map"
                        src={GOOGLE_MAPS_EMBED_URL}
                        className="w-full h-full border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                    <div className="p-3.5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#0B252C] truncate">Aura Cafe · Azad Nagar, Hisar</p>
                        <p className="text-[11px] text-[#173E47] flex items-center gap-1.5 mt-0.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${cafeStatus.isOpen ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                          <span>{cafeStatus.statusText}</span>
                        </p>
                      </div>
                      <a
                        href={GOOGLE_MAPS_DIRECTIONS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-bold shrink-0 shadow-sm transition-all active:scale-95"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>Directions</span>
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Interactive Booking Form */}
            <div className="lg:col-span-7">
              <Reveal direction="left" delay={120}>
                <div className="rounded-3xl bg-[#D8EFEA]/80 backdrop-blur-md border border-[#7BD6CC]/75 p-6 sm:p-8 shadow-[0_24px_70px_rgba(11,37,44,0.12)]">
                  {resConfirmed ? (
                    <div className="animate-fade-scale text-center py-6 space-y-5">
                      <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center mx-auto text-emerald-600">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <div>
                        <span className="text-xs uppercase tracking-[0.22em] text-[#0F766E] font-bold">
                          Booking Confirmed · {resConfirmed.code}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-bold text-[#0B252C] mt-1">
                          See you soon, {resConfirmed.name}!
                        </h3>
                        <p className="text-sm text-[#173E47] mt-2">
                          Your {resConfirmed.seating} table for {resConfirmed.guests}{' '}
                          {resConfirmed.guests === 1 ? 'guest' : 'guests'} is locked in.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left max-w-xl mx-auto pt-2">
                        <div className="p-3 rounded-xl bg-[#DCF1EE]/80 border border-[#7BD6CC]/70">
                          <div className="text-[11px] text-[#21525E]">Date</div>
                          <div className="text-sm font-bold text-[#0B252C] mt-0.5">
                            {resConfirmed.date}
                          </div>
                        </div>
                        <div className="p-3 rounded-xl bg-[#DCF1EE]/80 border border-[#7BD6CC]/70">
                          <div className="text-[11px] text-[#21525E]">Time</div>
                          <div className="text-sm font-bold text-[#0B252C] mt-0.5">
                            {resConfirmed.time}
                          </div>
                        </div>
                        <div className="p-3 rounded-xl bg-[#DCF1EE]/80 border border-[#7BD6CC]/70">
                          <div className="text-[11px] text-[#21525E]">Guests</div>
                          <div className="text-sm font-bold text-[#0B252C] mt-0.5">
                            {resConfirmed.guests} People
                          </div>
                        </div>
                        <div className="p-3 rounded-xl bg-[#DCF1EE]/80 border border-[#7BD6CC]/70">
                          <div className="text-[11px] text-[#21525E]">Seating</div>
                          <div className="text-sm font-bold text-[#6D28D9] mt-0.5">
                            {resConfirmed.seating}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        <a
                          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                            `Hello Aura Cafe! Table Reservation ${resConfirmed.code}\nName: ${resConfirmed.name}\nPhone: ${resConfirmed.phone}\nDate: ${resConfirmed.date}\nTime: ${resConfirmed.time}\nGuests: ${resConfirmed.guests}\nSeating: ${resConfirmed.seating}${resConfirmed.notes ? `\nNotes: ${resConfirmed.notes}` : ''}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors shadow-md"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Send Booking on WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setResConfirmed(null)}
                          className="px-6 py-2.5 rounded-full bg-[#DCF1EE]/80 hover:bg-[#C4E7E3] border border-[#0B252C]/15 text-sm font-semibold text-[#0B252C] transition-colors"
                        >
                          Modify / Book Another
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleReservationSubmit} className="space-y-6">
                      {/* Date & Guests */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#173E47] mb-2">
                            Select Date
                          </label>
                          <input
                            type="date"
                            value={resDate}
                            onChange={(e) => setResDate(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-[#DCF1EE]/80 border border-[#0B252C]/10 text-sm text-[#0B252C] focus:outline-none focus:border-[#0D9488]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#173E47] mb-2">
                            Guests
                          </label>
                          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#DCF1EE]/80 border border-[#0B252C]/10">
                            <button
                              type="button"
                              onClick={() => setResGuests((g) => Math.max(1, g - 1))}
                              className="w-8 h-8 rounded-lg bg-[#0B252C]/8 hover:bg-[#0B252C]/15 flex items-center justify-center text-[#0B252C] transition-colors"
                              aria-label="Decrease guests"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <div className="flex items-center gap-2 text-sm font-bold text-[#0B252C]">
                              <Users className="w-4 h-4 text-[#0F766E]" />
                              <span>
                                {resGuests} {resGuests === 1 ? 'Guest' : 'Guests'}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => setResGuests((g) => Math.min(12, g + 1))}
                              className="w-8 h-8 rounded-lg bg-[#0B252C]/8 hover:bg-[#0B252C]/15 flex items-center justify-center text-[#0B252C] transition-colors"
                              aria-label="Increase guests"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Time Slot Pills */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#173E47] mb-2">
                          Preferred Time
                        </label>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                          {TIME_SLOTS.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setResTime(slot)}
                              className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all duration-200 ${
                                resTime === slot
                                  ? 'bg-[#0B252C] text-white border-[#0B252C] shadow-sm'
                                  : 'bg-[#D8EFEA]/80 text-[#1F4B56] border-[#0B252C]/10 hover:bg-[#C4E7E3]'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Seating Preference */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#173E47] mb-2">
                          Seating Vibe
                        </label>
                        <div className="grid grid-cols-2 gap-2.5">
                          {SEATING_VIBES.map((vibe) => (
                            <button
                              key={vibe.id}
                              type="button"
                              onClick={() => setResSeating(vibe.id)}
                              className={`p-3 rounded-xl border text-left transition-all duration-200 ${
                                resSeating === vibe.id
                                  ? 'bg-[#0D9488]/20 border-[#0D9488] text-[#0B252C]'
                                  : 'bg-[#D8EFEA]/80 border-[#0B252C]/10 text-[#1F4B56] hover:bg-[#C4E7E3]'
                              }`}
                            >
                              <div className="text-sm font-bold">{vibe.label}</div>
                              <div className="text-[11px] text-[#1C4954]">{vibe.desc}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Guest Contact */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#173E47] mb-2">
                            Your Name
                          </label>
                          <input
                            type="text"
                            value={resName}
                            onChange={(e) => setResName(e.target.value)}
                            placeholder="e.g. Ashu Kumar"
                            className="w-full px-4 py-3 rounded-xl bg-[#DCF1EE]/80 border border-[#0B252C]/10 text-sm text-[#0B252C] placeholder-[#2B5B66] focus:outline-none focus:border-[#0D9488]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#173E47] mb-2">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            value={resPhone}
                            onChange={(e) => setResPhone(e.target.value)}
                            placeholder="+91 85XXX XXXXX"
                            className="w-full px-4 py-3 rounded-xl bg-[#DCF1EE]/80 border border-[#0B252C]/10 text-sm text-[#0B252C] placeholder-[#2B5B66] focus:outline-none focus:border-[#0D9488]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#173E47] mb-2">
                          Special Requests (Optional)
                        </label>
                        <input
                          type="text"
                          value={resNotes}
                          onChange={(e) => setResNotes(e.target.value)}
                          placeholder="Birthday celebration, extra cheese note, quiet corner..."
                          className="w-full px-4 py-3 rounded-xl bg-[#DCF1EE]/80 border border-[#0B252C]/10 text-sm text-[#0B252C] placeholder-[#2B5B66] focus:outline-none focus:border-[#0D9488]"
                        />
                      </div>

                      {resError && (
                        <p className="text-xs text-rose-700 bg-rose-100 border border-rose-300 rounded-xl px-4 py-2.5 font-medium">
                          {resError}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-full bg-[#0B252C] hover:bg-[#0F766E] text-white font-bold text-sm sm:text-base transition-all duration-300 shadow-xl shadow-black/15 active:scale-[0.99]"
                      >
                        Confirm Table Reservation
                      </button>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* GUEST REVIEWS CAROUSEL WITH LIGHT GLASS CARD */}
      <section id="reviews" className="py-20 sm:py-24 border-t border-[#7BD6CC]/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#0F766E]">
                Guest Stories
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B252C] mt-2">
                Loved by Aura Regulars
              </h2>
            </div>

            <div
              onMouseEnter={() => setReviewPaused(true)}
              onMouseLeave={() => setReviewPaused(false)}
              className="relative rounded-3xl bg-[#D6ECEF]/70 backdrop-blur-md border border-[#7BD6CC]/75 p-7 sm:p-10 shadow-[0_20px_60px_rgba(11,37,44,0.09)]"
            >
              {(() => {
                const activeRev = reviewsList[reviewIdx] || reviewsList[0];
                return (
                  <div key={activeRev.id} className="animate-fade-scale text-center">
                    <div className="flex items-center justify-center gap-1 mb-4">
                      {Array.from({ length: activeRev.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#0D9488] text-[#0D9488]" />
                      ))}
                    </div>

                    <p className="text-lg sm:text-2xl text-[#0B252C] font-medium leading-relaxed max-w-2xl mx-auto">
                      “{activeRev.quote}”
                    </p>

                    <div className="mt-6">
                      <div className="text-base font-bold text-[#6D28D9]">
                        {activeRev.name}
                      </div>
                      <div className="text-xs text-[#1C4954] mt-0.5">
                        {activeRev.role} · Ordered {activeRev.favorite}
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Carousel Controls */}
              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setReviewIdx((prev) => (prev - 1 + reviewsList.length) % reviewsList.length)
                  }
                  className="w-9 h-9 rounded-full bg-[#DCF1EE]/80 hover:bg-[#C4E7E3] border border-[#0B252C]/10 flex items-center justify-center text-[#0B252C] transition-colors shadow-sm"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2">
                  {reviewsList.map((r, i) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setReviewIdx(i)}
                      aria-label={`View review ${i + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === reviewIdx
                          ? 'w-7 bg-[#0F766E]'
                          : 'w-2 bg-[#0B252C]/20 hover:bg-[#0B252C]/40'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setReviewIdx((prev) => (prev + 1) % reviewsList.length)}
                  className="w-9 h-9 rounded-full bg-[#DCF1EE]/80 hover:bg-[#C4E7E3] border border-[#0B252C]/10 flex items-center justify-center text-[#0B252C] transition-colors shadow-sm"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Feature #5: Google Review CTA + Live Review Form Toggle */}
              <div className="mt-8 pt-6 border-t border-[#0F766E]/15 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setReviewFormOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F766E] hover:bg-[#115E59] text-white text-xs sm:text-sm font-bold shadow-md transition-all active:scale-95"
                >
                  <Star className="w-4 h-4" />
                  <span>{reviewFormOpen ? 'Close Review Form' : 'Write a Live Review'}</span>
                </button>
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E2F4F2] hover:bg-[#CBEAE6] border border-[#7BD6CC]/80 text-[#0B252C] text-xs sm:text-sm font-bold shadow-sm transition-all active:scale-95"
                >
                  <span>Rate Us on Google</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#0F766E]" />
                </a>
              </div>

              {reviewFormOpen && (
                <form
                  onSubmit={handleReviewSubmit}
                  className="animate-fade-scale mt-6 p-5 rounded-2xl bg-[#E2F4F2]/85 border border-[#7BD6CC]/75 space-y-3.5 text-left"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                      Share Your Aura Cafe Experience
                    </span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewRevRating(star)}
                          className="p-0.5 transition-transform hover:scale-110"
                          aria-label={`Rate ${star} stars`}
                        >
                          <Star
                            className={`w-5 h-5 ${
                              star <= newRevRating
                                ? 'fill-[#0D9488] text-[#0D9488]'
                                : 'text-[#0B252C]/25'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={newRevName}
                      onChange={(e) => setNewRevName(e.target.value)}
                      placeholder="Your Name *"
                      className="px-3.5 py-2.5 rounded-xl bg-[#EBF7F6] border border-[#0F766E]/25 text-xs text-[#0B252C] focus:outline-none focus:border-[#0F766E]"
                    />
                    <input
                      type="text"
                      value={newRevDish}
                      onChange={(e) => setNewRevDish(e.target.value)}
                      placeholder="Favorite Dish (e.g. Kulhad Pizza)"
                      className="px-3.5 py-2.5 rounded-xl bg-[#EBF7F6] border border-[#0F766E]/25 text-xs text-[#0B252C] focus:outline-none focus:border-[#0F766E]"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={newRevQuote}
                    onChange={(e) => setNewRevQuote(e.target.value)}
                    placeholder="Write your honest review about the food, ambiance, or service..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#EBF7F6] border border-[#0F766E]/25 text-xs text-[#0B252C] focus:outline-none focus:border-[#0F766E]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0B252C] hover:bg-[#0F766E] text-white text-xs font-bold shadow-md transition-all active:scale-95"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Post Review Live</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>


        </main>
      )}

      {/* ==================== PAGE 2: DEDICATED FULL MENU PAGE ==================== */}
      {activePage === 'menu' && (
        <main className="animate-page-enter pt-24 pb-12 min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => smoothScrollTo('home')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D6EFEA]/80 hover:bg-[#C2E8E2] border border-[#38BDF8]/60 text-xs sm:text-sm font-semibold text-[#0B252C] backdrop-blur-md transition-all shadow-sm"
              >
                <ChevronLeft className="w-4 h-4 text-[#0F766E]" />
                <span>Back to Home</span>
              </button>
              <button
                type="button"
                onClick={() => smoothScrollTo('cart')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F766E] hover:bg-[#115E59] text-white text-xs sm:text-sm font-bold transition-all shadow-md shadow-[#0F766E]/25"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Go to Cart Page {totalCartCount > 0 ? `(${totalCartCount} · ₹${subtotal})` : ''}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
      {/* INTERACTIVE MENU SECTION WITH FULL GLASSMORPHISM */}
      <section id="menu" className="py-8 sm:py-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-[#D2EAEB]/75 backdrop-blur-md border border-[#7BD6CC]/70 p-6 sm:p-8 shadow-[0_12px_40px_rgba(11,37,44,0.06)] mb-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#0F766E]">
                    Complete Aura Cafe Menu · {MENU_ITEMS.length} Dishes
                  </span>
                  <h2 className="text-3xl sm:text-5xl font-bold text-[#0B252C] mt-2 tracking-tight">
                    Crafted for Every Craving
                  </h2>
                  <p className="text-[#173E47] mt-3 max-w-2xl text-sm sm:text-base">
                    Fresh pizzas, burgers, momos, maggi &amp; shakes • Add a chilled drink for{' '}
                    <span className="text-[#6D28D9] font-bold">₹39/-</span>.
                  </p>
                </div>

                {/* Search & Bestseller Toggle */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
                  <div className="relative flex-1 sm:w-64">
                    <Search className="w-4 h-4 text-[#21525E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search burger, pizza, maggi..."
                      className="w-full pl-10 pr-9 py-2.5 rounded-full bg-[#DCF1EE]/80 backdrop-blur-md border border-[#7BD6CC]/75 text-sm text-[#0B252C] placeholder-[#2B5B66] focus:outline-none focus:border-[#0D9488] transition-colors shadow-sm"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#21525E] hover:text-[#0B252C]"
                        aria-label="Clear search"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setOnlyBestsellers((prev) => !prev)}
                    className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold border backdrop-blur-md transition-all duration-300 shadow-sm ${
                      onlyBestsellers
                        ? 'bg-[#0D9488] border-[#0D9488] text-white'
                        : 'bg-[#D8EFEA]/80 border-[#7BD6CC]/75 text-[#1F4B56] hover:bg-[#C4E7E3]'
                    }`}
                  >
                    <Flame className="w-4 h-4" />
                    <span>Bestsellers</span>
                  </button>
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-6 mt-6 border-t border-[#0B252C]/10">
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  const count = categoryCounts[cat] || 0;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 flex items-center gap-1.5 backdrop-blur-md ${
                        active
                          ? 'bg-[#0B252C] text-white shadow-md font-semibold'
                          : 'bg-[#D8EFEA]/80 text-[#1F4B56] border border-[#7BD6CC]/75 hover:bg-[#C4E7E3] hover:text-[#0B252C]'
                      }`}
                    >
                      <span>{cat}</span>
                      <span
                        className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                          active ? 'bg-[#CBE6E8]/30 text-white' : 'bg-[#0B252C]/8 text-[#1C4954]'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Showing count indicator */}
          <div className="flex items-center justify-between text-xs text-[#1C4954] mb-6 px-1">
            <span>
              Showing <strong className="text-[#6D28D9]">{filteredMenu.length}</strong>{' '}
              {filteredMenu.length === 1 ? 'item' : 'items'}
              {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
            </span>
            {(activeCategory !== 'All' || searchQuery || onlyBestsellers) && (
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                  setOnlyBestsellers(false);
                }}
                className="text-[#6D28D9] hover:underline font-semibold"
              >
                Show all {MENU_ITEMS.length} items
              </button>
            )}
          </div>

          {/* Menu Cards Grid */}
          {filteredMenu.length === 0 ? (
            <div className="rounded-3xl bg-[#D6ECEF]/70 backdrop-blur-md border border-[#7BD6CC]/75 p-12 text-center shadow-lg">
              <Coffee className="w-10 h-10 text-[#0F766E] mx-auto mb-3 opacity-80" />
              <h3 className="text-lg font-bold text-[#0B252C]">No matching items found</h3>
              <p className="text-sm text-[#1C4954] mt-1">
                Try clearing your search or switching back to all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                  setOnlyBestsellers(false);
                }}
                className="mt-4 px-5 py-2 rounded-full bg-[#0B252C] text-white text-sm font-semibold hover:bg-[#133842] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMenu.map((item, idx) => {
                const { cartKey, price, sizeIdx } = getItemVariant(item);
                const qty = cart[cartKey] || 0;
                const isFav = !!favorites[item.id];
                return (
                  <Reveal key={item.id} delay={(idx % 3) * 60}>
                    <article className="group h-full flex flex-col rounded-3xl bg-[#D6ECEF]/70 hover:bg-[#D8EFEA]/80 backdrop-blur-md border border-[#7BD6CC]/70 hover:border-[#0D9488]/50 overflow-hidden transition-all duration-500 hover:-translate-y-1.5 shadow-[0_10px_35px_rgba(11,37,44,0.07)] hover:shadow-[0_18px_45px_rgba(11,37,44,0.12)]">
                      {/* Unique Dish Image */}
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#C2E3E6]">
                        <img decoding="async"
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/15" />

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            {item.bestseller && (
                              <span className="px-2.5 py-1 rounded-full bg-[#0D9488] text-white text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-md">
                                <Flame className="w-3 h-3" /> Bestseller
                              </span>
                            )}
                            {item.veg && (
                              <span className="px-2 py-1 rounded-full bg-[#D8EFEA]/80 backdrop-blur-md text-emerald-700 border border-emerald-500/30 text-[11px] font-semibold flex items-center gap-1 shadow-sm">
                                <Leaf className="w-3 h-3" /> Veg
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleFavorite(item)}
                            aria-label={`Favorite ${item.name}`}
                            className={`w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center border transition-all duration-300 active:scale-90 shadow-sm ${
                              isFav
                                ? 'bg-rose-50/90 border-rose-300 text-rose-500'
                                : 'bg-[#DCF1EE]/80 border-[#7BD6CC]/70 text-[#1F4B56] hover:text-rose-500'
                            }`}
                          >
                            <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500' : ''}`} />
                          </button>
                        </div>

                        {/* Prep time pill */}
                        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[#D8EFEA]/80 backdrop-blur-md text-[11px] font-semibold text-[#133842] flex items-center gap-1 shadow-sm">
                          <Clock className="w-3 h-3 text-[#0F766E]" /> {item.prepTime}
                        </span>
                      </div>

                      {/* Card Body */}
                      <div className="p-5 flex-1 flex flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="text-[11px] uppercase tracking-wider text-[#0F766E] font-bold">
                              {item.category}
                            </span>
                            <h3 className="text-lg font-bold text-[#0B252C] mt-0.5 group-hover:text-[#6D28D9] transition-colors">
                              {item.name}
                            </h3>
                          </div>
                          <span className="text-lg font-bold text-[#0B252C] whitespace-nowrap">
                            ₹{price}
                          </span>
                        </div>

                        <p className="text-sm text-[#173E47] mt-2 leading-relaxed flex-1">
                          {item.desc}
                        </p>

                        {/* Interactive Size Selector for Elite Pizzas */}
                        {item.sizes && (
                          <div className="mt-3 flex items-center gap-1.5">
                            {item.sizes.map((sz, sIdx) => (
                              <button
                                key={sz.label}
                                type="button"
                                onClick={() =>
                                  setSelectedSizes((prev) => ({ ...prev, [item.id]: sIdx }))
                                }
                                className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] font-semibold border transition-all ${
                                  sizeIdx === sIdx
                                    ? 'bg-[#0D9488]/20 border-[#0D9488] text-[#042F2E]'
                                    : 'bg-[#D6ECEF]/70 border-[#0B252C]/10 text-[#1C4954] hover:text-[#0B252C] hover:bg-[#C4E7E3]'
                                }`}
                              >
                                <span className="block truncate">{sz.label}</span>
                                <span className="block text-[10px] opacity-90">₹{sz.price}</span>
                              </button>
                            ))}
                          </div>
                        )}

                        <div className="mt-3 pt-3 border-t border-[#0B252C]/10 flex items-center justify-between gap-3">
                          <span className="text-xs text-[#21525E] truncate">{item.notes}</span>

                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => addToCart(item)}
                              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B252C] hover:bg-[#0F766E] text-white text-xs font-semibold transition-all duration-300 active:scale-95 shadow-sm"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add</span>
                            </button>
                          ) : (
                            <div className="shrink-0 inline-flex items-center gap-2 bg-[#0F766E] text-white rounded-full px-2 py-1 font-bold text-xs shadow-sm">
                              <button
                                type="button"
                                onClick={() => updateCartQty(cartKey, -1)}
                                className="w-6 h-6 rounded-full bg-[#CBE6E8]/30 hover:bg-[#CBE6E8]/40 flex items-center justify-center transition-colors"
                                aria-label={`Decrease quantity of ${item.name}`}
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="min-w-[16px] text-center">{qty}</span>
                              <button
                                type="button"
                                onClick={() => updateCartQty(cartKey, 1)}
                                className="w-6 h-6 rounded-full bg-[#CBE6E8]/30 hover:bg-[#CBE6E8]/40 flex items-center justify-center transition-colors"
                                aria-label={`Increase quantity of ${item.name}`}
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>


          {totalCartCount > 0 && (
            <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-lg">
              <div className="rounded-full bg-[#0B252C]/95 backdrop-blur-md border border-[#38BDF8]/40 px-5 py-3 shadow-2xl flex items-center justify-between gap-4 text-white">
                <div>
                  <p className="text-xs text-[#99F6E4] font-semibold">
                    {totalCartCount} {totalCartCount === 1 ? 'item' : 'items'} in your cart
                  </p>
                  <p className="text-base font-bold">Subtotal: ₹{subtotal}</p>
                </div>
                <button
                  type="button"
                  onClick={() => smoothScrollTo('cart')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#14B8A6] hover:bg-[#0D9488] text-[#042F2E] font-extrabold text-xs sm:text-sm transition-all active:scale-95"
                >
                  <span>Open Cart &amp; Order</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </main>
      )}

      {/* ==================== PAGE 3: DEDICATED CART & WHATSAPP CHECKOUT PAGE ==================== */}
      {activePage === 'cart' && (
        <main className="animate-page-enter pt-28 pb-20 min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#0F766E]">
                  Aura Cafe Checkout · WhatsApp Direct Order
                </span>
                <h1 className="text-3xl sm:text-5xl font-bold text-[#0B252C] mt-1 tracking-tight">
                  Your Order Cart
                </h1>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => smoothScrollTo('home')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#D6EFEA]/80 hover:bg-[#C2E8E2] border border-[#38BDF8]/60 text-xs sm:text-sm font-semibold text-[#0B252C] backdrop-blur-md transition-all"
                >
                  <span>Home</span>
                </button>
                <button
                  type="button"
                  onClick={() => smoothScrollTo('menu')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F766E] hover:bg-[#115E59] text-white text-xs sm:text-sm font-bold transition-all shadow-md"
                >
                  <Utensils className="w-4 h-4" />
                  <span>+ Add More Items</span>
                </button>
              </div>
            </div>

            {orderConfirmation ? (
              <Reveal>
                <div className="max-w-2xl mx-auto rounded-3xl bg-[#D8F3EE]/90 backdrop-blur-md border border-[#38BDF8]/75 p-8 text-center space-y-5 shadow-[0_18px_50px_rgba(11,37,44,0.12)]">
                  <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto" />
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0B252C]">
                      Order Placed on WhatsApp!
                    </h2>
                    <p className="text-sm text-[#143A43] mt-1">
                      Order ID: <span className="font-bold text-[#0F766E]">{orderConfirmation.id}</span> • {orderConfirmation.mode} • {orderConfirmation.placedAt}
                    </p>
                  </div>
                  {(orderConfirmation.address || orderConfirmation.liveLocation) && (
                    <div className="rounded-2xl bg-[#CBEAE6]/70 border border-[#7BD6CC]/70 p-3.5 text-left text-xs text-[#0B252C] space-y-1.5">
                      {orderConfirmation.address && (
                        <p>
                          <span className="font-bold text-[#0F766E]">Location:</span> {orderConfirmation.address}
                        </p>
                      )}
                      {orderConfirmation.liveLocation && (
                        <p className="flex items-center gap-1.5 flex-wrap">
                          <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="font-bold text-emerald-700">Live GPS Shared:</span>
                          <a
                            href={orderConfirmation.liveLocation.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline text-[#0F766E] font-semibold"
                          >
                            View Pin on Google Maps
                          </a>
                        </p>
                      )}
                    </div>
                  )}
                  <div className="rounded-2xl bg-[#CBEAE6]/80 border border-[#38BDF8]/60 p-4 text-left space-y-2 text-sm text-[#0B252C]">
                    {orderConfirmation.items.map((it) => (
                      <div key={it.cartKey} className="flex justify-between gap-2">
                        <span>
                          {it.qty} × {it.name} {it.sizeLabel ? `(${it.sizeLabel})` : ''}
                        </span>
                        <span className="font-bold">₹{it.lineTotal}</span>
                      </div>
                    ))}
                    <div className="border-t border-[#0F766E]/20 pt-2 mt-2 flex justify-between font-extrabold text-base text-[#0F766E]">
                      <span>Grand Total Paid / Due</span>
                      <span>₹{orderConfirmation.grandTotal}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={orderConfirmation.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/25 transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Open WhatsApp Again</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        if (navigator.clipboard) {
                          navigator.clipboard.writeText(orderConfirmation.messageText);
                          showToast('Order bill copied to clipboard!', 'success');
                        }
                      }}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0B252C] hover:bg-[#143B45] text-white font-semibold text-sm transition-all"
                    >
                      <span>Copy Order Message</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOrderConfirmation(null);
                        smoothScrollTo('menu');
                      }}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#C6E8E4] hover:bg-[#B2E0DA] text-[#0B252C] font-semibold text-sm transition-all"
                    >
                      <span>Order More</span>
                    </button>
                  </div>
                </div>
              </Reveal>
            ) : cartItems.length === 0 ? (
              <Reveal>
                <div className="max-w-xl mx-auto rounded-3xl bg-[#D8EFEA]/75 backdrop-blur-md border border-[#7BD6CC]/75 p-10 text-center space-y-5 shadow-[0_14px_40px_rgba(11,37,44,0.1)]">
                  <div className="w-20 h-20 rounded-full bg-[#C2E7E3] border border-[#38BDF8]/60 flex items-center justify-center mx-auto">
                    <ShoppingBag className="w-9 h-9 text-[#0F766E]" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-[#0B252C]">Your Cart is Empty</h2>
                    <p className="text-sm text-[#18414B] mt-2">
                      Explore all {MENU_ITEMS.length} fresh dishes on our Menu Page and add your favorites to place an instant WhatsApp order.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => smoothScrollTo('menu')}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white font-bold text-sm shadow-lg shadow-[#0F766E]/25 active:scale-95 transition-all"
                  >
                    <Utensils className="w-4 h-4" />
                    <span>Explore Full Menu ({MENU_ITEMS.length} Items)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </Reveal>
            ) : (
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Cart Items + Quick Add-Ons */}
                <div className="lg:col-span-7 space-y-4">
                  {cartItems.map((item, idx) => (
                    <Reveal key={item.cartKey} delay={(idx % 4) * 50}>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-3xl bg-[#DFF2F0]/80 backdrop-blur-md border border-[#7BD6CC]/75 shadow-[0_10px_28px_rgba(11,37,44,0.08)]">
                        <img loading="lazy" decoding="async"
                          src={item.image}
                          alt={item.name}
                          className="w-full sm:w-24 h-40 sm:h-24 rounded-2xl object-cover shrink-0 border border-[#38BDF8]/50"
                        />
                        <div className="flex-1 min-w-0">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                            {item.category}
                          </span>
                          <h3 className="text-base font-bold text-[#0B252C] truncate">
                            {item.name} {item.sizeLabel ? `(${item.sizeLabel})` : ''}
                          </h3>
                          <p className="text-xs text-[#18414B] mt-0.5">
                            ₹{item.unitPrice} each • Line Total:{' '}
                            <span className="font-bold text-[#0B252C]">₹{item.lineTotal}</span>
                          </p>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end gap-3">
                          <div className="flex items-center gap-1 rounded-full bg-[#C6E8E4] border border-[#0F766E]/30 p-1">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.cartKey, -1)}
                              className="w-8 h-8 rounded-full hover:bg-[#0F766E] hover:text-white flex items-center justify-center text-[#0B252C] transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center text-sm font-bold text-[#0B252C]">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.cartKey, 1)}
                              className="w-8 h-8 rounded-full hover:bg-[#0F766E] hover:text-white flex items-center justify-center text-[#0B252C] transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.cartKey)}
                            className="p-2.5 rounded-full bg-rose-100/80 hover:bg-rose-500 text-rose-600 hover:text-white transition-colors"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </Reveal>
                  ))}

                  {/* Quick Add-ons Strip */}
                  <Reveal>
                    <div className="rounded-3xl bg-[#D6ECEF]/75 backdrop-blur-md border border-[#7BD6CC]/60 p-5 mt-6">
                      <h3 className="text-sm font-bold text-[#0B252C] mb-3">
                        Quick Add-Ons (Pair with your order)
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {quickAddOnItems.map((addon) => (
                          <div
                            key={addon.id}
                            className="flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-[#E4F4F3]/80 border border-[#7BD6CC]/50"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <img loading="lazy" decoding="async"
                                src={addon.image}
                                alt={addon.name}
                                className="w-11 h-11 rounded-xl object-cover shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-[#0B252C] truncate">{addon.name}</p>
                                <p className="text-xs font-semibold text-[#0F766E]">₹{addon.price}</p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => addToCart(addon)}
                              className="px-3 py-1.5 rounded-full bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-bold shrink-0 transition-all active:scale-95"
                            >
                              + Add
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                </div>

                {/* Right Column: Sticky Glass Bill Summary & WhatsApp Order */}
                <div className="lg:col-span-5 lg:sticky lg:top-24">
                  <Reveal direction="left">
                    <div className="rounded-3xl bg-[#D8EFEA]/90 backdrop-blur-md border border-[#7BD6CC]/75 p-6 shadow-[0_18px_45px_rgba(11,37,44,0.12)] space-y-5">
                      <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-[#0B252C]">{t.orderSummary}</h2>
                        <span className="px-3 py-1 rounded-full bg-[#0F766E]/15 text-[#0F766E] text-xs font-bold">
                          {totalCartCount} {totalCartCount === 1 ? 'item' : 'items'}
                        </span>
                      </div>

                      {/* Delivery / Dine-In / Pickup Switch */}
                      <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#C2E5E1]/80 border border-[#7BD6CC]/60">
                        {['Delivery', 'Dine-In', 'Pickup'].map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => {
                              setOrderMode(mode);
                              setLocationError('');
                            }}
                            className={`py-2.5 rounded-xl text-xs font-bold transition-all ${
                              orderMode === mode
                                ? 'bg-[#0F766E] text-white shadow-md'
                                : 'text-[#143A43] hover:text-[#0B252C]'
                            }`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>

                      {/* Customer Name & Phone */}
                      <div className="grid sm:grid-cols-2 gap-2.5">
                        <input
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Your Name"
                          className="px-3.5 py-2.5 rounded-xl bg-[#EBF7F6]/90 border border-[#0F766E]/25 text-xs text-[#0B252C] placeholder-[#2A5863] focus:outline-none focus:border-[#0F766E]"
                        />
                        <input
                          type="tel"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="Phone Number"
                          className="px-3.5 py-2.5 rounded-xl bg-[#EBF7F6]/90 border border-[#0F766E]/25 text-xs text-[#0B252C] placeholder-[#2A5863] focus:outline-none focus:border-[#0F766E]"
                        />
                      </div>

                      {/* Location & Live GPS Capture */}
                      <div className="rounded-2xl bg-[#CBEAE6]/65 border border-[#7BD6CC]/70 p-3.5 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>
                              {orderMode === 'Delivery'
                                ? 'Delivery Location (Required)'
                                : orderMode === 'Dine-In'
                                ? 'Table No. / Location'
                                : 'Your Location (Optional)'}
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={handleCaptureLiveLocation}
                            disabled={locatingGps}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0F766E] hover:bg-[#115E59] disabled:opacity-60 text-white text-[11px] font-bold shadow-sm transition-all active:scale-95"
                          >
                            <Navigation className="w-3 h-3" />
                            <span>{locatingGps ? 'Detecting GPS...' : liveLocation ? 'Update Live GPS' : 'Use Live Location'}</span>
                          </button>
                        </div>

                        {liveLocation && (
                          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-emerald-100/90 border border-emerald-300 text-xs text-emerald-900">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                              <span className="font-semibold truncate">
                                Live GPS Ready ({liveLocation.lat}, {liveLocation.lng})
                              </span>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <a
                                href={liveLocation.mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline font-bold text-emerald-700"
                              >
                                Map
                              </a>
                              <button
                                type="button"
                                onClick={() => setLiveLocation(null)}
                                className="text-rose-600 hover:text-rose-700 font-bold"
                                aria-label="Clear live location"
                              >
                                ×
                              </button>
                            </div>
                          </div>
                        )}

                        <input
                          type="text"
                          value={customerAddress}
                          onChange={(e) => {
                            setCustomerAddress(e.target.value);
                            if (locationError) setLocationError('');
                          }}
                          placeholder={
                            orderMode === 'Delivery'
                              ? 'House no., Street, Landmark (e.g. Azad Nagar, Hisar)'
                              : orderMode === 'Dine-In'
                              ? 'Table number (e.g. Table 04)'
                              : 'Area / Landmark (optional)'
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#EBF7F6]/90 border border-[#0F766E]/25 text-xs text-[#0B252C] placeholder-[#2A5863] focus:outline-none focus:border-[#0F766E]"
                        />

                        <input
                          type="text"
                          value={orderNote}
                          onChange={(e) => setOrderNote(e.target.value)}
                          placeholder="Cooking / delivery note (e.g. less spicy, ring bell)"
                          className="w-full px-3.5 py-2 rounded-xl bg-[#EBF7F6]/90 border border-[#0F766E]/20 text-xs text-[#0B252C] placeholder-[#2A5863] focus:outline-none focus:border-[#0F766E]"
                        />

                        {locationError && (
                          <p className="text-xs font-semibold text-rose-700 bg-rose-50/90 border border-rose-300 rounded-xl px-3 py-2">
                            {locationError}
                          </p>
                        )}
                      </div>

                      {/* Totals */}
                      <div className="space-y-2 text-sm text-[#143A43] pt-2 border-t border-[#0F766E]/15">
                        <div className="flex justify-between">
                          <span>Subtotal</span>
                          <span className="font-bold text-[#0B252C]">₹{subtotal}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>GST (5%)</span>
                          <span className="font-bold text-[#0B252C]">₹{gst}</span>
                        </div>
                        <div className="flex justify-between text-lg font-extrabold text-[#0B252C] pt-3 border-t border-[#0F766E]/20">
                          <span>Grand Total</span>
                          <span className="text-[#0F766E]">₹{grandTotal}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleCheckout}
                        className="w-full py-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-all shadow-lg shadow-emerald-600/25 active:scale-[0.99] flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{t.placeWhatsapp} · ₹{grandTotal}</span>
                      </button>
                      <p className="text-[11px] text-center text-[#18414B]">
                        Sends your complete itemized bill &amp; total price directly to Aura Cafe WhatsApp (+91 85718 80893).
                      </p>
                    </div>
                  </Reveal>
                </div>
              </div>
            )}

            {/* ===== MY ORDERS (saved order history) ===== */}
            <section id="my-orders" className="mt-12">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0B252C]">
                  My Orders {orders.length > 0 && <span className="text-base font-semibold text-[#0F766E]">({orders.length})</span>}
                </h2>
                {orders.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm('Clear all saved orders?')) setOrders([]);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#D6EFEA]/80 hover:bg-rose-100 border border-[#7BD6CC]/70 text-xs font-semibold text-[#0B252C] transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear history</span>
                  </button>
                )}
              </div>
              {orders.length === 0 ? (
                <div className="rounded-3xl bg-[#D8EFEA]/75 backdrop-blur-md border border-[#7BD6CC]/75 p-6 text-center text-sm text-[#18414B]">
                  Abhi tak koi order nahi. Order place karte hi yahan save ho jayega.
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {orders.map((o) => (
                    <div key={o.id + (o.placedOn || o.placedAt)} className="rounded-3xl bg-[#DFF2F0]/85 backdrop-blur-md border border-[#7BD6CC]/75 p-4 sm:p-5 shadow-sm flex flex-col gap-3 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-extrabold text-[#0F766E]">Order {o.id}</span>
                        <span className="text-xs font-semibold text-[#173E47]">
                          {o.placedOn
                            ? new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date(o.placedOn))
                            : o.placedAt}
                          {' · '}{o.mode}
                        </span>
                      </div>
                      <ul className="text-sm text-[#0B252C] space-y-1">
                        {(o.items || []).length > 0
                          ? o.items.map((it, k) => (
                              <li key={k} className="flex justify-between gap-2">
                                <span className="min-w-0 break-words">{it.qty} × {it.name}</span>
                                <span className="font-semibold shrink-0">₹{it.qty * it.price}</span>
                              </li>
                            ))
                          : <li className="break-words">{o.itemsSummary}</li>}
                      </ul>
                      {o.address && <p className="text-xs text-[#173E47] break-words">📍 {o.address}</p>}
                      <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#0F766E]/15 mt-auto">
                        <span className="text-sm font-extrabold text-[#0B252C]">{o.itemCount} items · ₹{o.grandTotal}</span>
                        <button
                          type="button"
                          onClick={() => handleReorder(o)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B252C] hover:bg-[#0F766E] text-white text-xs font-bold shadow-md transition-all active:scale-95"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Reorder</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </main>
      )}
      {/* LIGHT GLASS FOOTER */}
      <footer className="border-t border-[#7BD6CC]/75 bg-[#D4ECEB]/75 backdrop-blur-md pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#0B252C]/10">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0D9488] to-[#115E59] flex items-center justify-center shadow-md">
                  <Coffee className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold tracking-tight text-[#0B252C]">
                  AURA <span className="text-[#0F766E]">CAFE</span>
                </span>
              </div>
              <p className="text-sm text-[#173E47] max-w-sm leading-relaxed">
                Add a chilled drink for ₹39/-. Fresh
                burgers, pizzas, momos, pastas, chai &amp; shakes crafted daily.
              </p>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1F4B56]">
                <Award className="w-4 h-4 text-[#0F766E]" />
                <span>100% Pure Veg · Azad Nagar, Hisar</span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#D8EFEA]/80 hover:bg-[#C4E7E3] border border-[#7BD6CC]/70 text-xs font-semibold text-[#0B252C] transition-colors shadow-sm"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#0F766E]" />
                  <span>@aura_cafe01</span>
                </a>
                <a
                  href={WHATSAPP_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition-colors shadow-sm"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{DISPLAY_PHONE}</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F766E]">
                Explore
              </h4>
              <ul className="space-y-2">
                {navLinks.map((l) => (
                  <li key={l.id}>
                    <button
                      type="button"
                      onClick={() => smoothScrollTo(l.id)}
                      className="text-sm text-[#173E47] hover:text-[#0B252C] font-medium transition-colors"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F766E]">
                Aura Food Club
              </h4>
              <p className="text-sm text-[#173E47]">
                Get early invites to new menu launches and acoustic evenings.
              </p>
              {newsletterSubscribed ? (
                <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-100/90 border border-emerald-300 rounded-xl px-4 py-3 font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>You're on the list! We'll keep you posted.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 min-w-0 px-4 py-2.5 rounded-full bg-[#D8EFEA]/80 border border-[#0B252C]/10 text-sm text-[#0B252C] placeholder-[#2B5B66] focus:outline-none focus:border-[#0D9488]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-full bg-[#0B252C] hover:bg-[#0F766E] text-white font-semibold text-sm transition-colors flex items-center gap-1.5 shrink-0 shadow-sm"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Join</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#21525E]">
            <p>© {new Date().getFullYear()} Aura Cafe. All rights reserved.</p>
            <p>Crafted with React &amp; silky glassmorphism animations</p>
          </div>
        </div>
      </footer>

      {/* FLOATING BACK-TO-TOP GLASS BUTTON WITH CIRCULAR SCROLL PROGRESS */}
      <button
        type="button"
        onClick={() => smoothScrollTo('home')}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-30 w-12 h-12 rounded-full bg-[#DCF1EE]/80 backdrop-blur-md border border-[#7BD6CC]/70 shadow-xl flex items-center justify-center text-[#6D28D9] hover:scale-110 transition-all duration-400 ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
      >
        <svg className="absolute inset-0 w-12 h-12 -rotate-90" viewBox="0 0 44 44">
          <circle
            cx="22"
            cy="22"
            r="18"
            fill="none"
            stroke="rgba(30,23,18,0.12)"
            strokeWidth="2.5"
          />
          <circle
            cx="22"
            cy="22"
            r="18"
            fill="none"
            stroke="#0F766E"
            strokeWidth="2.5"
            strokeDasharray={progressRingCircumference}
            ref={progressRingRef}
            strokeDashoffset={progressRingCircumference}
            strokeLinecap="round"
          />
        </svg>
        <ArrowUp className="w-4 h-4 relative z-10" />
      </button>

      {/* ==================== AURA BOT: MOOD & BUDGET FOOD ASSISTANT ==================== */}
      <button
        type="button"
        onClick={() => setChatOpen((prev) => !prev)}
        aria-label="Open Aura Bot Food Assistant"
        className="fixed bottom-20 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-[#0F766E] to-[#6D28D9] hover:from-[#115E59] hover:to-[#5B21B6] text-white font-bold text-xs sm:text-sm shadow-[0_12px_32px_rgba(109,40,217,0.38)] transition-all duration-300 hover:-translate-y-1 active:scale-95"
      >
        {chatOpen ? <X className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
        <span className="aura-sm-inline">{chatOpen ? 'Close Bot' : 'Aura Bot'}</span>
      </button>

      {chatOpen && (
        <div className="fixed bottom-36 right-4 sm:right-5 z-50 w-[92vw] max-w-[380px] h-[510px] max-h-[72vh] rounded-3xl bg-[#DFF2F0]/95 backdrop-blur-md border border-[#7BD6CC]/80 shadow-2xl flex flex-col overflow-hidden animate-fade-scale">
          {/* Bot Header */}
          <div className="px-4 py-3.5 bg-gradient-to-r from-[#0F766E] to-[#6D28D9] text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white/20 border border-white/30 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold leading-tight">Aura Food Buddy</h3>
                <p className="text-[11px] text-[#CCFBF1]">Budget &amp; Mood Dish Recommender</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 transition-colors"
              aria-label="Close Aura Bot"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Mood & Budget Chips */}
          <div className="px-3 py-2 bg-[#CBEAE6]/80 border-b border-[#7BD6CC]/60 flex gap-1.5 overflow-x-auto" data-native-scroll="true">
            {[
              'Under ₹100',
              'Under ₹200',
              'Spicy Mood',
              'Cheesy Mood',
              'Chai & Maggi',
              'Sweet Shakes',
              'Date / Party',
            ].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendChatMessage(chip)}
                className="px-2.5 py-1 rounded-full bg-[#EBF7F6] hover:bg-[#0F766E] text-[#0B252C] hover:text-white border border-[#7BD6CC]/75 text-[11px] font-bold whitespace-nowrap transition-colors shrink-0"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3" data-native-scroll="true">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-[#0F766E] text-white rounded-br-sm font-medium'
                      : 'bg-[#EBF7F6] text-[#0B252C] border border-[#7BD6CC]/70 rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.items && msg.items.length > 0 && (
                  <div className="w-full mt-2 space-y-2">
                    {msg.items.map((dish) => {
                      const dishPrice = dish.sizes ? dish.sizes[0].price : dish.price;
                      return (
                        <div
                          key={dish.id}
                          className="flex items-center justify-between gap-2.5 p-2 rounded-2xl bg-[#EBF7F6] border border-[#7BD6CC]/75 shadow-sm"
                        >
                          <div
                            onClick={() => openQuickView(dish)}
                            className="flex items-center gap-2.5 min-w-0 cursor-pointer"
                          >
                            <img
                              loading="lazy"
                              decoding="async"
                              src={dish.image}
                              alt={dish.name}
                              className="w-11 h-11 rounded-xl object-cover shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#0B252C] truncate">{dish.name}</p>
                              <p className="text-[11px] font-semibold text-[#0F766E]">
                                ₹{dishPrice} {dish.sizes ? '(Starts)' : ''} · {dish.category}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => addToCart(dish)}
                            className="px-3 py-1.5 rounded-full bg-[#0F766E] hover:bg-[#115E59] text-white text-[11px] font-bold shrink-0 transition-all active:scale-95"
                          >
                            + Add
                          </button>
                        </div>
                      );
                    })}
                    {totalCartCount > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setChatOpen(false);
                          smoothScrollTo('cart');
                        }}
                        className="w-full py-1.5 rounded-xl bg-[#0B252C] hover:bg-[#0F766E] text-white text-[11px] font-bold transition-colors"
                      >
                        Go to Cart ({totalCartCount} items · ₹{subtotal}) →
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Chat Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendChatMessage();
            }}
            className="p-2.5 bg-[#CBEAE6]/80 border-t border-[#7BD6CC]/60 flex items-center gap-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder='Type mood or budget (e.g. "under 150 spicy")'
              className="flex-1 min-w-0 px-3.5 py-2 rounded-full bg-[#EBF7F6] border border-[#0F766E]/25 text-xs text-[#0B252C] placeholder-[#2A5863] focus:outline-none focus:border-[#0F766E]"
            />
            <button
              type="submit"
              className="w-9 h-9 rounded-full bg-[#0F766E] hover:bg-[#115E59] text-white flex items-center justify-center shrink-0 shadow-sm transition-all active:scale-95"
              aria-label="Send message to Aura Bot"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* ==================== FEATURE #6: FLOATING QUICK WHATSAPP CHAT BUTTON ==================== */}
      <a
        href={`${WHATSAPP_CHAT_URL}?text=${encodeURIComponent('Hi Aura Cafe! I have a quick question about the menu / table booking.')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Aura Cafe on WhatsApp"
        className="fixed bottom-5 left-5 z-40 group inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-[0_12px_32px_rgba(5,150,105,0.4)] transition-all duration-300 hover:-translate-y-1 active:scale-95"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
        </span>
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span className="aura-sm-inline">WhatsApp Chat</span>
      </a>

      {/* ==================== FEATURE #1: DISH QUICK-VIEW & CUSTOMIZATIONS MODAL ==================== */}
      {quickViewItem && (() => {
        const isDrink = DRINK_CATEGORIES.has(quickViewItem.category);
        const variant = quickViewItem.sizes
          ? quickViewItem.sizes[qvSizeIdx] || quickViewItem.sizes[0]
          : null;
        const basePrice = variant ? variant.price : quickViewItem.price;
        const addonTotal = DISH_ADDONS.filter((a) => qvAddons.includes(a.id)).reduce(
          (sum, a) => sum + a.price,
          0
        );
        const modalTotal = basePrice + addonTotal;

        return (
          <div
            onClick={() => setQuickViewItem(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="animate-fade-scale max-w-lg w-full rounded-3xl overflow-hidden bg-[#DFF2F0]/95 backdrop-blur-md border border-[#7BD6CC]/80 shadow-2xl max-h-[90vh] flex flex-col"
            >
              <div className="relative h-56 shrink-0">
                <img
                  loading="lazy"
                  decoding="async"
                  src={quickViewItem.image}
                  alt={quickViewItem.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <button
                  type="button"
                  onClick={() => setQuickViewItem(null)}
                  className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#071B21]/75 hover:bg-[#0F766E] text-white flex items-center justify-center border border-white/25 transition-colors"
                  aria-label="Close customization modal"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-3.5 left-4 right-4 text-white">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#14B8A6]/30 border border-[#5EEAD4]/50 text-[#99F6E4] text-[11px] font-bold uppercase tracking-wider mb-1">
                    {quickViewItem.category}
                  </span>
                  <h3 className="text-xl font-bold leading-tight">{quickViewItem.name}</h3>
                </div>
              </div>

              <div className="p-5 space-y-5 overflow-y-auto" data-native-scroll="true">
                <p className="text-xs sm:text-sm text-[#173E47] leading-relaxed">
                  {quickViewItem.desc || quickViewItem.description}
                </p>

                {quickViewItem.sizes && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                      Choose Pizza Size
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {quickViewItem.sizes.map((sz, idx) => (
                        <button
                          key={sz.label}
                          type="button"
                          onClick={() => setQvSizeIdx(idx)}
                          className={`py-2 px-2 rounded-xl border text-xs font-bold transition-all ${
                            qvSizeIdx === idx
                              ? 'bg-[#0F766E] border-[#0F766E] text-white shadow-md'
                              : 'bg-[#CBEAE6]/75 border-[#7BD6CC]/70 text-[#0B252C] hover:border-[#0F766E]'
                          }`}
                        >
                          <div>{sz.label}</div>
                          <div className="opacity-90">₹{sz.price}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {!isDrink && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                      Spice Level
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {SPICE_LEVELS.map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setQvSpice(lvl)}
                          className={`py-2 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                            qvSpice === lvl
                              ? 'bg-[#0F766E] border-[#0F766E] text-white shadow-sm'
                              : 'bg-[#CBEAE6]/75 border-[#7BD6CC]/70 text-[#0B252C]'
                          }`}
                        >
                          <Flame className="w-3.5 h-3.5" />
                          <span>{lvl}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {!isDrink && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                      Optional Add-Ons
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {DISH_ADDONS.map((addon) => {
                        const checked = qvAddons.includes(addon.id);
                        return (
                          <button
                            key={addon.id}
                            type="button"
                            onClick={() =>
                              setQvAddons((prev) =>
                                prev.includes(addon.id)
                                  ? prev.filter((id) => id !== addon.id)
                                  : [...prev, addon.id]
                              )
                            }
                            className={`flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                              checked
                                ? 'bg-[#0F766E]/15 border-[#0F766E] text-[#0B252C]'
                                : 'bg-[#CBEAE6]/60 border-[#7BD6CC]/70 text-[#173E47]'
                            }`}
                          >
                            <span>{addon.label}</span>
                            <span className="font-bold text-[#0F766E]">+₹{addon.price}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={addCustomizedToCart}
                  className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#0F766E] to-[#0D9488] hover:from-[#115E59] hover:to-[#0F766E] text-white font-bold text-sm shadow-lg shadow-[#0F766E]/25 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart · ₹{modalTotal}</span>
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ==================== FEATURE #6: PRINTABLE CAFE TABLE QR CARD MODAL ==================== */}
      {qrModalOpen && (
        <div
          onClick={() => setQrModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-fade-scale max-w-md w-full rounded-3xl bg-[#DFF2F0]/95 backdrop-blur-md border border-[#7BD6CC]/80 p-5 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto"
            data-native-scroll="true"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-[#0F766E]" />
                <h3 className="text-base font-bold text-[#0B252C]">Printable Table QR Card</h3>
              </div>
              <button
                type="button"
                onClick={() => setQrModalOpen(false)}
                className="p-1.5 rounded-full bg-[#CBEAE6] hover:bg-[#0F766E] hover:text-white text-[#0B252C] transition-colors"
                aria-label="Close QR card modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* QR Mode Switcher: Website Digital Menu vs WhatsApp Direct Menu */}
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#CBEAE6]/80 border border-[#7BD6CC]/70">
              <button
                type="button"
                onClick={() => setQrMode('menu')}
                className={`py-2 rounded-lg text-xs font-bold transition-all ${
                  qrMode === 'menu' ? 'bg-[#0F766E] text-white shadow-sm' : 'text-[#173E47]'
                }`}
              >
                Website Menu QR
              </button>
              <button
                type="button"
                onClick={() => setQrMode('whatsapp')}
                className={`py-2 rounded-lg text-xs font-bold transition-all ${
                  qrMode === 'whatsapp' ? 'bg-emerald-600 text-white shadow-sm' : 'text-[#173E47]'
                }`}
              >
                WhatsApp Order QR
              </button>
            </div>

            {/* Editable Menu URL & Table No. */}
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                value={qrUrl}
                onChange={(e) => setQrUrl(e.target.value)}
                disabled={qrMode === 'whatsapp'}
                placeholder="Paste your live site URL + /?page=menu"
                className="col-span-2 px-3 py-2 rounded-xl bg-[#EBF7F6] border border-[#0F766E]/25 text-xs text-[#0B252C] focus:outline-none focus:border-[#0F766E] disabled:opacity-60"
              />
              <input
                type="text"
                value={qrTableLabel}
                onChange={(e) => setQrTableLabel(e.target.value)}
                placeholder="Table 01"
                className="px-3 py-2 rounded-xl bg-[#EBF7F6] border border-[#0F766E]/25 text-xs text-[#0B252C] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            {/* Printable Table Tent Card */}
            <div
              id="printable-qr-card"
              className="rounded-3xl bg-gradient-to-br from-[#E6F7F5] via-[#EEF5FC] to-[#F3ECFC] border-2 border-[#0F766E] p-6 text-center space-y-4 shadow-lg text-[#0B252C]"
            >
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-[#0F766E]">
                <span>Azad Nagar, Hisar</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#0F766E] text-white">
                  {qrTableLabel || 'Table Menu'}
                </span>
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-[#0B252C] tracking-tight">
                  AURA CAFE
                </h2>
                <p className="text-xs font-semibold text-[#173E47] mt-0.5">
                  Scan to Browse 80+ Pure-Veg Menu &amp; Order on WhatsApp
                </p>
              </div>
              <div className="inline-block p-3 rounded-2xl bg-white border-2 border-[#0F766E]/30 shadow-md">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=6&color=0B252C&bgcolor=FFFFFF&data=${encodeURIComponent(
                    qrMode === 'whatsapp'
                      ? `${WHATSAPP_CHAT_URL}?text=${encodeURIComponent(`Hi Aura Cafe! Scanning from ${qrTableLabel || 'Table'}, please share today's menu.`)}`
                      : (qrUrl.trim() || 'https://aura-cafe-hisar.netlify.app/?page=menu')
                  )}`}
                  alt="Aura Cafe Digital Menu QR Code"
                  className="w-44 h-44 mx-auto rounded-lg"
                />
                <p className="text-[10px] font-medium text-[#173E47] mt-2 max-w-[210px] mx-auto truncate">
                  {qrMode === 'whatsapp'
                    ? `WhatsApp Direct · ${DISPLAY_PHONE}`
                    : (qrUrl.trim() || 'https://aura-cafe-hisar.netlify.app/?page=menu')}
                </p>
              </div>
              <div className="text-[11px] font-semibold text-[#173E47]">
                WhatsApp Orders: {DISPLAY_PHONE} • Instagram: @aura_cafe01
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="w-full py-3 rounded-full bg-[#0F766E] hover:bg-[#115E59] text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save Table QR Card (PDF)</span>
            </button>
          </div>
        </div>
      )}

      {/* GALLERY LIGHTBOX MODAL */}
      {lightboxShot && (
        <div
          onClick={() => setLightboxShot(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-fade-scale max-w-4xl w-full rounded-3xl overflow-hidden bg-[#D9F0EC]/90 backdrop-blur-md border border-[#7BD6CC]/70 shadow-2xl"
          >
            <div className="relative aspect-[16/10] bg-black">
              <img loading="lazy" decoding="async"
                src={lightboxShot.image}
                alt={lightboxShot.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxShot(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#D8EFEA]/80 backdrop-blur-md border border-[#7BD6CC]/70 text-[#0B252C] flex items-center justify-center hover:bg-[#0B252C] hover:text-white transition-colors shadow-md"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                  {lightboxShot.tag}
                </span>
                <h3 className="text-xl font-bold text-[#0B252C] mt-0.5">{lightboxShot.title}</h3>
                <p className="text-sm text-[#173E47] mt-1">{lightboxShot.caption}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* IN-PAGE LIGHT GLASS TOAST NOTIFICATION */}
      {toast && (
        <div
          key={toast.id}
          className="animate-toast fixed bottom-6 left-1/2 z-50 px-5 py-3 rounded-full bg-[#D9F0EC]/90 backdrop-blur-md border border-[#7BD6CC]/70 shadow-[0_12px_35px_rgba(11,37,44,0.16)] flex items-center gap-2.5 text-sm font-semibold text-[#0B252C] max-w-[90vw]"
        >
          <Sparkles className="w-4 h-4 text-[#0F766E] shrink-0" />
          <span className="truncate">{toast.message}</span>
        </div>
      )}
    </div>
  );
}
