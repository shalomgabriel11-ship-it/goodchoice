import { MenuItem, GalleryPost } from "./types";

export const ALL_MENU: MenuItem[] = [
  // Main Dishes
  {
    id: 1,
    cat: "Main Dishes",
    name: "Pilau Pambe",
    price: 8000,
    time: 15,
    kcal: 520,
    desc: "Classic Mbeya pilau cooked with whole spices, tender meat, and fragrant basmati rice",
    badge: "Bestseller",
    emoji: "🍚",
    tags: ["Halal", "Popular", "Local"]
  },
  {
    id: 2,
    cat: "Main Dishes",
    name: "Biryani ya Nyama",
    price: 10000,
    time: 20,
    kcal: 680,
    desc: "Slow-cooked biryani with seasoned beef, caramelised onions, and aromatic spices",
    badge: "Signature",
    emoji: "🍛",
    tags: ["Halal", "Popular"]
  },
  {
    id: 3,
    cat: "Main Dishes",
    name: "Makange",
    price: 7000,
    time: 12,
    kcal: 450,
    desc: "Traditional Tanzanian makange served with fresh kachumbari and steamed rice",
    badge: null,
    emoji: "🥣",
    tags: ["Halal", "Local"]
  },
  {
    id: 4,
    cat: "Main Dishes",
    name: "Nyama Choma",
    price: 12000,
    time: 25,
    kcal: 620,
    desc: "Grilled seasoned beef or goat, served with ugali, kachumbari, and pili pili sauce",
    badge: null,
    emoji: "🥩",
    tags: ["Halal", "GF"]
  },
  {
    id: 5,
    cat: "Main Dishes",
    name: "Wali wa Nazi",
    price: 7500,
    time: 15,
    kcal: 480,
    desc: "Coconut rice cooked with spices, served with your choice of stewed meat or vegetables",
    badge: null,
    emoji: "🥥",
    tags: ["Halal", "GF"]
  },
  {
    id: 6,
    cat: "Main Dishes",
    name: "Ugali na Samaki",
    price: 9000,
    time: 18,
    kcal: 540,
    desc: "Traditional ugali served with fresh fish stew, local vegetables, and house tomato sauce",
    badge: null,
    emoji: "🐟",
    tags: ["Halal", "GF", "Local"]
  },
  // Platters
  {
    id: 7,
    cat: "Platters",
    name: "Kisinia (2–4 pax)",
    price: 35000,
    time: 30,
    kcal: 1800,
    desc: "Grand traditional shared platter — pilau, nyama, kachumbari, salad & accompaniments for 2 to 4 guests",
    badge: "Sharing",
    emoji: "🫕",
    tags: ["Halal", "Popular", "Local"]
  },
  {
    id: 8,
    cat: "Platters",
    name: "Kisinia (4–8 pax)",
    price: 65000,
    time: 40,
    kcal: 3600,
    desc: "Family-sized grand platter with premium selections for 4 to 8 guests. Perfect for celebrations and family bonding",
    badge: "Family",
    emoji: "🎉",
    tags: ["Halal", "Popular"]
  },
  {
    id: 9,
    cat: "Platters",
    name: "Catering Ndogo",
    price: 80000,
    time: 60,
    kcal: 0,
    desc: "Small catering set for 10–20 guests. Includes pilau helper pots, nyama, salad, and juices. Minimum 24hr advance notice",
    badge: "Catering",
    emoji: "🍽️",
    tags: ["Halal", "Event"]
  },
  // Specials
  {
    id: 10,
    cat: "Specials",
    name: "Ftari Special",
    price: 9000,
    time: 15,
    kcal: 580,
    desc: "Ramadan special platter with premium dates, crispy samosa, delicious pilau, and a refreshing chilled juice combo",
    badge: "Ramadan",
    emoji: "🌙",
    tags: ["Halal"]
  },
  {
    id: 11,
    cat: "Specials",
    name: "Chapati na Mchuzi",
    price: 5000,
    time: 10,
    kcal: 420,
    desc: "Freshly made layered chapati served with a rich aromatic beef or chicken mchuzi (stew)",
    badge: null,
    emoji: "🫓",
    tags: ["Halal", "Popular"]
  },
  {
    id: 12,
    cat: "Specials",
    name: "Sambusa (6 pcs)",
    price: 4000,
    time: 8,
    kcal: 360,
    desc: "Crispy hand-folded local sambusa pastries filled with delicately spiced beef or seasoned vegetables",
    badge: null,
    emoji: "🥟",
    tags: ["Halal"]
  },
  // Drinks
  {
    id: 13,
    cat: "Drinks",
    name: "Juice Asili (Glass)",
    price: 2500,
    time: 3,
    kcal: 120,
    desc: "100% natural cold pressed juice — choose from passion fruit, mango, sweet pineapple, sour tamarind, or healthy watermelon",
    badge: null,
    emoji: "🥤",
    tags: ["Vegan", "GF"]
  },
  {
    id: 14,
    cat: "Drinks",
    name: "Juice Asili (Jug)",
    price: 8000,
    time: 5,
    kcal: 480,
    desc: "Large shareable jug of fresh natural juice — perfect for family tables. Choose your favorite fruit flavour combo",
    badge: "Popular",
    emoji: "🍹",
    tags: ["Vegan", "GF"]
  },
  {
    id: 15,
    cat: "Drinks",
    name: "Soda / Maji",
    price: 1500,
    time: 1,
    kcal: 140,
    desc: "Assorted chilled carbonated soft drinks (Coca-Cola, Sprite, Fanta, Pepsi) or refreshing bottled spring water",
    badge: null,
    emoji: "🧃",
    tags: ["Vegan"]
  }
];

export const CATS = ["All", "Main Dishes", "Platters", "Specials", "Drinks"];
export const FILTERS = ["Halal", "GF", "Vegan", "Popular", "Local"];

export const GALLERY_POSTS: GalleryPost[] = [
  { emoji: "🫕", caption: "Kisinia ya leo — grand platter ready for our esteemed guests! #Mbeya", likes: 142 },
  { emoji: "🍚", caption: "Pilau Pambe inaonekana vizuri leo asubuhi jikoni kwetu. Karibuni!", likes: 98 },
  { emoji: "🥩", caption: "Nyama choma fresh and sizzling right from the grill. #MbeyaMji", likes: 213 },
  { emoji: "🍛", caption: "Biryani inayonukia vizuri tayari inasubiri maagizo yenu leo!", likes: 167 },
  { emoji: "🥤", caption: "Juice asili ya passion na embe — healthy and freshly pressed daily.", likes: 89 },
  { emoji: "🎉", caption: "Catering event ya harusi iliyofanikiwa leo! Asanteni sana kwa kutuchagua.", likes: 324 }
];
