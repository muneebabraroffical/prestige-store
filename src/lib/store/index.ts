import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Order, User, Product, Address } from "../data/types";
import { PRODUCTS as SEED_PRODUCTS } from "../data/seed";

/* ───────── Auth ───────── */
type AuthState = {
  users: User[];
  currentUserId: string | null;
  register: (data: { name: string; email: string; password: string }) => { ok: boolean; error?: string };
  login: (email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  current: () => User | null;
  updateRole: (userId: string, role: "user" | "admin") => void;
};

const seededAdmin: User = {
  id: "u_admin",
  name: "Admin",
  email: "admin@shoprise.pk",
  password: "admin123",
  role: "admin",
  createdAt: new Date().toISOString(),
};
const seededUser: User = {
  id: "u_demo",
  name: "Demo Buyer",
  email: "demo@shoprise.pk",
  password: "demo1234",
  role: "user",
  createdAt: new Date().toISOString(),
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      users: [seededAdmin, seededUser],
      currentUserId: null,
      register: ({ name, email, password }) => {
        const exists = get().users.find((u) => u.email.toLowerCase() === email.toLowerCase());
        if (exists) return { ok: false, error: "Email already registered" };
        const u: User = {
          id: "u_" + Math.random().toString(36).slice(2, 9),
          name, email, password, role: "user",
          createdAt: new Date().toISOString(),
        };
        set({ users: [...get().users, u], currentUserId: u.id });
        return { ok: true };
      },
      login: (email, password) => {
        const u = get().users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
        if (!u) return { ok: false, error: "Invalid email or password" };
        set({ currentUserId: u.id });
        return { ok: true };
      },
      logout: () => set({ currentUserId: null }),
      current: () => get().users.find((u) => u.id === get().currentUserId) || null,
      updateRole: (userId, role) =>
        set({ users: get().users.map((u) => (u.id === userId ? { ...u, role } : u)) }),
    }),
    { name: "shoprise-auth" }
  )
);

/* ───────── Cart ───────── */
type CartState = {
  items: CartItem[];
  add: (productId: string, qty?: number) => void;
  remove: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clear: () => void;
  count: () => number;
};
export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (productId, qty = 1) => {
        const exist = get().items.find((i) => i.productId === productId);
        if (exist) {
          set({ items: get().items.map((i) => (i.productId === productId ? { ...i, qty: i.qty + qty } : i)) });
        } else {
          set({ items: [...get().items, { productId, qty }] });
        }
      },
      remove: (productId) => set({ items: get().items.filter((i) => i.productId !== productId) }),
      setQty: (productId, qty) =>
        set({
          items: qty <= 0
            ? get().items.filter((i) => i.productId !== productId)
            : get().items.map((i) => (i.productId === productId ? { ...i, qty } : i)),
        }),
      clear: () => set({ items: [] }),
      count: () => get().items.reduce((s, i) => s + i.qty, 0),
    }),
    { name: "shoprise-cart" }
  )
);

/* ───────── Wishlist ───────── */
type WishlistState = {
  ids: string[];
  toggle: (productId: string) => void;
  has: (productId: string) => boolean;
  clear: () => void;
};
export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) =>
        set({ ids: get().ids.includes(id) ? get().ids.filter((x) => x !== id) : [...get().ids, id] }),
      has: (id) => get().ids.includes(id),
      clear: () => set({ ids: [] }),
    }),
    { name: "shoprise-wishlist" }
  )
);

/* ───────── Recently Viewed ───────── */
type RecentState = {
  ids: string[];
  push: (id: string) => void;
};
export const useRecentStore = create<RecentState>()(
  persist(
    (set, get) => ({
      ids: [],
      push: (id) => {
        const next = [id, ...get().ids.filter((x) => x !== id)].slice(0, 12);
        set({ ids: next });
      },
    }),
    { name: "shoprise-recent" }
  )
);

/* ───────── Products (admin-editable) ───────── */
type ProductState = {
  products: Product[];
  upsert: (p: Product) => void;
  remove: (id: string) => void;
};
export const useProductStore = create<ProductState>()(
  persist(
    (set, get) => ({
      products: SEED_PRODUCTS,
      upsert: (p) => {
        const exist = get().products.find((x) => x.id === p.id);
        if (exist) set({ products: get().products.map((x) => (x.id === p.id ? p : x)) });
        else set({ products: [{ ...p, id: p.id || "p_" + Math.random().toString(36).slice(2, 8) }, ...get().products] });
      },
      remove: (id) => set({ products: get().products.filter((x) => x.id !== id) }),
    }),
    { name: "shoprise-products", version: 2 }
  )
);

/* ───────── Orders ───────── */
type OrderState = {
  orders: Order[];
  place: (o: Omit<Order, "id" | "createdAt" | "status">) => Order;
  setStatus: (id: string, status: Order["status"]) => void;
};
export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      place: (o) => {
        const order: Order = {
          ...o,
          id: "ORD-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
          createdAt: new Date().toISOString(),
          status: "pending",
        };
        set({ orders: [order, ...get().orders] });
        return order;
      },
      setStatus: (id, status) =>
        set({ orders: get().orders.map((o) => (o.id === id ? { ...o, status } : o)) }),
    }),
    { name: "shoprise-orders" }
  )
);

/* ───────── UI (cart drawer, theme, deliver-to) ───────── */
type UIState = {
  cartOpen: boolean;
  setCartOpen: (o: boolean) => void;
  deliverTo: string;
  setDeliverTo: (c: string) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
  defaultAddress: Address | null;
  setDefaultAddress: (a: Address) => void;
};
export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      cartOpen: false,
      setCartOpen: (o) => set({ cartOpen: o }),
      deliverTo: "Karachi",
      setDeliverTo: (c) => set({ deliverTo: c }),
      theme: "light",
      toggleTheme: () => {
        const next = get().theme === "light" ? "dark" : "light";
        set({ theme: next });
        if (typeof document !== "undefined") {
          document.documentElement.classList.toggle("dark", next === "dark");
        }
      },
      defaultAddress: null,
      setDefaultAddress: (a) => set({ defaultAddress: a }),
    }),
    { name: "shoprise-ui" }
  )
);
