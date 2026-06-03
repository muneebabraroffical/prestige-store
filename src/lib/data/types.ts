export type Category = {
  id: string;
  slug: string;
  name: string;
  icon: string; // emoji
  image: string;
};

export type Product = {
  id: string;
  slug: string;
  title: string;
  brand: string;
  categorySlug: string;
  price: number; // PKR
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  specs: { label: string; value: string }[];
  stock: number;
  tags: ("flash" | "deal" | "bestseller" | "trending" | "new")[];
  freeDelivery?: boolean;
  variants?: { type: string; options: string[] }[];
};

export type Review = {
  id: string;
  productId: string;
  user: string;
  rating: number;
  title: string;
  body: string;
  date: string;
};

export type CartItem = { productId: string; qty: number };

export type Address = {
  fullName: string;
  phone: string;
  line1: string;
  city: string;
  province: string;
  postal?: string;
};

export type Order = {
  id: string;
  userId: string;
  items: { productId: string; qty: number; price: number; title: string; image: string }[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  address: Address;
  payment: "COD" | "Card" | "EasyPaisa" | "JazzCash";
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  createdAt: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  password: string; // demo only — plaintext in localStorage
  role: "user" | "admin";
  createdAt: string;
};
