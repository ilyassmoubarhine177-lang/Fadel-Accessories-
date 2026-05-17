/*
  EDIT THIS FILE FIRST
  Replace store details, WhatsApp number, Instagram link and products with your real data.
*/

const STORE_CONFIG = {
  storeName: "Fadel Accessories",
  currency: "MAD",
  whatsappNumber: "212688715378", // Use international format without +. Example Morocco: 2126XXXXXXXX
  email: "hello@example.com",
  instagramUrl: "https://www.instagram.com/yourstore",
  deliveryNote: "Delivery fees are confirmed by message after checkout."
};

const COLLECTIONS = [
  { name: "Jewelry", category: "Jewelry", icon: "💍", text: "Rings, necklaces and earrings" },
  { name: "Bags", category: "Bags", icon: "👜", text: "Everyday bags and pouches" },
  { name: "Scarves", category: "Scarves", icon: "🧣", text: "Soft layers and statement wraps" },
  { name: "Essentials", category: "Essentials", icon: "🕶️", text: "Sunglasses, watches and more" }
];

const PRODUCTS = [
  {
    id: "gold-hoop-earrings",
    name: "Gold Hoop Earrings",
    category: "Jewelry",
    price: 89,
    icon: "◯",
    description: "Lightweight hoops with a polished gold-tone finish for daily styling.",
    tones: ["#f8d795", "#c98655"],
    featured: true
  },
  {
    id: "pearl-necklace",
    name: "Pearl Layer Necklace",
    category: "Jewelry",
    price: 129,
    icon: "◎",
    description: "A soft pearl-inspired necklace that layers beautifully with simple tops.",
    tones: ["#fff7df", "#d8b68c"],
    featured: true
  },
  {
    id: "minimal-ring-set",
    name: "Minimal Ring Set",
    category: "Jewelry",
    price: 75,
    icon: "💍",
    description: "A stackable ring set for a clean, modern accessory look.",
    tones: ["#e8d4bb", "#b78057"],
    featured: true
  },
  {
    id: "woven-shoulder-bag",
    name: "Woven Shoulder Bag",
    category: "Bags",
    price: 219,
    icon: "👜",
    description: "Compact woven-style shoulder bag with a warm natural boutique feel.",
    tones: ["#ead0b7", "#9f6847"],
    featured: true
  },
  {
    id: "mini-evening-clutch",
    name: "Mini Evening Clutch",
    category: "Bags",
    price: 179,
    icon: "👛",
    description: "A small clutch for dinners, events and elegant evening outfits.",
    tones: ["#edd6cf", "#a55962"],
    featured: false
  },
  {
    id: "silk-style-scarf",
    name: "Silk Style Scarf",
    category: "Scarves",
    price: 99,
    icon: "🧣",
    description: "Soft square scarf that can be worn around the neck, hair or bag handle.",
    tones: ["#f7c6a3", "#b85f40"],
    featured: true
  },
  {
    id: "ribbed-winter-scarf",
    name: "Ribbed Winter Scarf",
    category: "Scarves",
    price: 149,
    icon: "≋",
    description: "A cozy ribbed scarf for cold days and casual layered outfits.",
    tones: ["#ddd2c8", "#837062"],
    featured: false
  },
  {
    id: "classic-sunglasses",
    name: "Classic Sunglasses",
    category: "Essentials",
    price: 119,
    icon: "🕶️",
    description: "Everyday sunglasses with a timeless shape and flattering frame.",
    tones: ["#d8bca3", "#211914"],
    featured: true
  },
  {
    id: "simple-watch",
    name: "Simple Strap Watch",
    category: "Essentials",
    price: 249,
    icon: "⌚",
    description: "Clean watch with a minimal face and comfortable neutral strap.",
    tones: ["#ead7c4", "#775240"],
    featured: false
  },
  {
    id: "charm-bracelet",
    name: "Charm Bracelet",
    category: "Jewelry",
    price: 95,
    icon: "✦",
    description: "Delicate bracelet with small charms for a soft feminine finish.",
    tones: ["#f9e1b6", "#c18a47"],
    featured: false
  },
  {
    id: "hair-clip-set",
    name: "Hair Clip Set",
    category: "Essentials",
    price: 59,
    icon: "✧",
    description: "A practical clip set for simple hairstyles and quick daily styling.",
    tones: ["#f0d5cf", "#be7b79"],
    featured: false
  },
  {
    id: "beaded-anklet",
    name: "Beaded Anklet",
    category: "Jewelry",
    price: 69,
    icon: "•",
    description: "Light beaded anklet for summer outfits, sandals and beach styling.",
    tones: ["#e7f0e2", "#84a278"],
    featured: false
  }
];
