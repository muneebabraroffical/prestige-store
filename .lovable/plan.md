
# ShopRise PK — Premium Amazon-style Marketplace (Pakistan)

A modern, polished e-commerce experience inspired by Amazon but cleaner, with Pakistani context (PKR pricing, local cities, COD option, local brands/categories).

## Stack note
The project runs on **TanStack Start + React 19 + TypeScript + Tailwind v4 + shadcn/ui + Framer Motion** (not Next.js 15 — that's not supported here, but the developer experience and output quality are equivalent). All other listed tech is used as-is.

For the "minor backend", data is persisted via **localStorage + Zustand stores** with a clean service layer (`/src/lib/api/*`) so it can be swapped to Lovable Cloud later without touching components. Seed data (products, categories, brands, reviews) ships as TypeScript fixtures.

## Design language
- White background, Amazon-inspired palette: deep navy `#131921`, secondary slate `#232F3E`, signature amber CTA `#FEBD69` → `#F3A847`, link blue `#007185`, success green, price red.
- Typography: Inter (UI) + a tighter display face for hero headings; generous spacing, crisp hierarchy.
- Motion: Framer Motion for hero carousel, card hover lifts, mega-menu reveal, cart drawer, skeleton shimmer, page transitions.
- Dark mode toggle, semantic tokens in `src/styles.css` (oklch).
- Fully responsive (desktop / tablet / mobile), hamburger + bottom-sheet patterns on mobile.

## Routes (TanStack file-based routing)
```
/                         Home
/search                   Search results (filters + sort)
/category/$slug           Category listing
/product/$slug            Product detail
/cart                     Cart
/checkout                 Checkout (shipping → payment → review)
/checkout/success         Order success
/auth/login
/auth/register
/auth/forgot
/account                  Profile
/account/orders           Order history
/account/orders/$id       Order detail
/account/wishlist
/account/addresses
/_admin/                  Admin layout (role-gated)
/_admin/dashboard         Overview + charts
/_admin/products          List + add/edit/delete
/_admin/categories
/_admin/orders
/_admin/users
/_admin/inventory
```
Each route gets its own `head()` with unique title/description/OG tags.

## Header / Navbar
- Sticky two-row Amazon-style bar: top row (logo, deliver-to city picker, search with category dropdown, language, account dropdown, orders, cart with live badge); second row (mega-menu trigger "All", primary category links, today's deals).
- Mega menu on hover with columns of categories + featured imagery.
- Mobile: hamburger → slide-in drawer with categories accordion, account, orders, wishlist.
- Cart drawer (sheet) opens from right with live items.

## Home page sections
1. Hero carousel (auto-play, swipeable, 4–5 slides with CTA).
2. Quick category tiles (8 cards).
3. Flash sale strip with live countdown timer.
4. Featured deals grid.
5. Trending now (horizontal scroller).
6. Best sellers.
7. Recommended for you ("AI picks" badge).
8. New arrivals.
9. Brand showcase (logo wall).
10. Customer reviews carousel.
11. Recently viewed (from localStorage).
12. Newsletter signup band.
13. Premium footer (4 columns + country/language + payment icons + app badges).

## Product card
Image with hover swap, discount badge, rating stars + count, title (2-line clamp), price (strikethrough original + discounted in PKR), Prime-style "Free delivery" tag, Add to cart, wishlist heart, quick-view modal (Framer Motion).

## Product detail page
- Gallery: thumbnails + main image with hover-zoom lens and lightbox.
- Title, brand link, rating summary, Q&A count.
- Price block, COD/installments note, "Deliver to {city}" with ETA.
- Variants (size/color swatches), quantity stepper.
- Buy Now (→ checkout) + Add to Cart.
- Tabs: Description, Specifications table, Reviews (with rating breakdown bars + write review), Shipping & returns.
- Similar products + Frequently bought together.

## Auth
Login, Register, Forgot password (UI flow + success state). Session stored in localStorage; `useAuth` hook + route guard for `/account/*` and `/_admin/*`. Admin role granted to a seeded admin account (`admin@shoprise.pk` / `admin123`) shown on the login page as a demo hint.

## Cart & Checkout
- Cart page: line items with qty controls, save-for-later, coupon input, order summary (subtotal, shipping, tax, total in PKR).
- Checkout: 3-step stepper — Shipping (name, phone, address, Pakistani city/province dropdown), Payment (COD, Card, EasyPaisa, JazzCash — UI only), Review.
- Success page with order number, ETA, continue shopping CTA. Order written to local store and visible in `/account/orders`.

## Admin dashboard
- Overview: KPI cards (revenue, orders, AOV, users), revenue line chart, orders bar chart, top products list (Recharts).
- Products CRUD with image URL, category, price, stock, discount.
- Categories CRUD.
- Orders list with status updates (pending → shipped → delivered).
- Users list with role toggle.
- Inventory view with low-stock alerts.

## Data layer
- `src/lib/store/` — Zustand stores: `auth`, `cart`, `wishlist`, `recentlyViewed`, `products`, `orders`, `users`, `categories`. All persisted to localStorage.
- `src/lib/data/seed.ts` — ~40 Pakistani-context products across 10 categories, brands like Khaadi, Servis, Dawlance, National, Haier, etc., prices in PKR, real-feeling reviews.
- `src/lib/api/*.ts` — thin async wrappers (mimicking REST) so swapping to a real backend later is trivial.

## Polish checklist
Skeleton loaders on every async surface, page transitions, toast notifications (Sonner), empty states with illustrations, 404 + error boundaries, SEO meta per route, sitemap-friendly structure, dark mode toggle persisted, keyboard-accessible menus, focus rings, reduced-motion respect.

## Build order
1. Design tokens, theme, layout shell, header, footer, mega menu, mobile drawer.
2. Home page with all sections + seed data.
3. Product card, listing/search/category pages with filters & sort.
4. Product detail with gallery, zoom, reviews, similar products.
5. Cart store + cart page + cart drawer.
6. Auth (login/register/forgot) + route guards + account pages.
7. Checkout flow + success page + order history.
8. Wishlist + recently viewed.
9. Admin layout + dashboard + CRUD pages + charts.
10. Final QA pass: responsive, dark mode, animations, skeletons, SEO meta.

This is a large build — I'll execute it end-to-end in one go once you approve.
