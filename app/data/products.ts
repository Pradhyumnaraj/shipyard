export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  description: string;
  rating: number;
  icon: string;
  badge?: string;
};

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    price: 129,
    image: "/products/wave-runner.jpg",
    category: "Sneakers",
    description: "Everyday running sneakers built for long miles and easy mornings.",
    rating: 4.6,
    icon: "👟",
    badge: "Popular",
  },
  {
    id: "trail-blazer",
    name: "Trail Blazer",
    price: 149,
    image: "/products/trail-blazer.jpg",
    category: "Sneakers",
    description: "Grippy off-road shoes made for rough terrain and unexpected turns.",
    rating: 4.4,
    icon: "🥾",
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    price: 89,
    image: "/products/pulse-buds.jpg",
    category: "Audio",
    description: "Wireless earbuds with deep, clean bass and a pocket-sized case.",
    rating: 4.7,
    icon: "🎧",
    badge: "New",
  },
  {
    id: "echo-speaker",
    name: "Echo Speaker",
    price: 59,
    image: "/products/echo-speaker.jpg",
    category: "Audio",
    description: "A compact, portable speaker that fills the room with sound.",
    rating: 4.2,
    icon: "🔊",
  },
  {
    id: "time-keeper",
    name: "Time Keeper",
    price: 199,
    image: "/products/time-keeper.jpg",
    category: "Wearables",
    description: "A smart, simple watch that keeps your everyday goals in view.",
    rating: 4.8,
    icon: "⌚",
    badge: "Top rated",
  },
  {
    id: "focus-band",
    name: "Focus Band",
    price: 69,
    image: "/products/focus-band.jpg",
    category: "Wearables",
    description: "A minimalist fitness tracker designed to keep you moving.",
    rating: 4.1,
    icon: "📿",
  },
  {
    id: "power-brick",
    name: "Power Brick",
    price: 49,
    image: "/products/power-brick.jpg",
    category: "Gadgets",
    description: "A fast, travel-ready charger for the devices you rely on.",
    rating: 4.5,
    icon: "🔋",
  },
  {
    id: "clip-cam",
    name: "Clip Cam",
    price: 119,
    image: "/products/clip-cam.jpg",
    category: "Gadgets",
    description: "A tiny action camera made to capture every kind of adventure.",
    rating: 4.3,
    icon: "📷",
    badge: "New",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
