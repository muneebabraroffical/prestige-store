import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Search, MapPin, ChevronDown, ShoppingCart, Heart, User as UserIcon,
  Package, Menu, Moon, Sun, LogOut, LayoutDashboard,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAuthStore, useCartStore, useUIStore, useWishlistStore } from "@/lib/store";
import { CATEGORIES, CITIES } from "@/lib/data/seed";
import { Logo } from "./Logo";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { MegaMenu } from "./MegaMenu";
import { Badge } from "./ui/badge";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
  const cartCount = useCartStore((s) => s.count());
  const wishCount = useWishlistStore((s) => s.ids.length);
  const auth = useAuthStore();
  const user = auth.users.find((u) => u.id === auth.currentUserId) || null;
  const { deliverTo, setDeliverTo, theme, toggleTheme, setCartOpen } = useUIStore();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const megaTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // close mobile drawer on route change
  useEffect(() => setMobileOpen(false), [pathname]);

  // ensure dark class matches theme on mount
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", theme === "dark");
    }
  }, [theme]);

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/search", search: { q: q || undefined, cat: cat === "all" ? undefined : cat } as Record<string, string | undefined> });
  };

  const openMega = () => {
    if (megaTimer.current) clearTimeout(megaTimer.current);
    setMegaOpen(true);
  };
  const closeMega = () => {
    if (megaTimer.current) clearTimeout(megaTimer.current);
    megaTimer.current = setTimeout(() => setMegaOpen(false), 120);
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Top bar */}
      <div className="bg-brand-navy text-white">
        <div className="mx-auto flex max-w-screen-2xl items-center gap-2 px-3 py-2 sm:gap-4 sm:px-5">
          {/* mobile menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button className="grid h-9 w-9 place-items-center rounded-md hover:bg-white/10 lg:hidden" aria-label="Menu">
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 p-0 [&>button]:text-foreground">
              <MobileNav onNavigate={() => setMobileOpen(false)} />
            </SheetContent>
          </Sheet>

          <Logo className="text-white [&_*]:text-white" />

          {/* Deliver to */}
          <DropdownMenu>
            <DropdownMenuTrigger className="hidden items-center gap-1.5 rounded-md px-2 py-1 text-left text-xs hover:bg-white/10 md:flex">
              <MapPin className="h-4 w-4" />
              <div className="leading-tight">
                <div className="text-[10px] text-white/70">Deliver to</div>
                <div className="text-sm font-semibold">{deliverTo} 🇵🇰</div>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Choose your city</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {CITIES.map((c) => (
                <DropdownMenuItem key={c} onSelect={() => setDeliverTo(c)}>
                  <MapPin className="mr-2 h-4 w-4" /> {c}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Search */}
          <form onSubmit={onSearch} className="flex flex-1 items-stretch overflow-hidden rounded-md bg-white text-foreground shadow-sm">
            <select
              value={cat}
              onChange={(e) => setCat(e.target.value)}
              className="hidden cursor-pointer border-r bg-secondary px-2 text-xs text-secondary-foreground focus:outline-none sm:block"
            >
              <option value="all">All</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.slug}>{c.name}</option>
              ))}
            </select>
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search ShopRise.pk"
              className="h-10 flex-1 rounded-none border-0 bg-white text-foreground shadow-none focus-visible:ring-0"
            />
            <button type="submit" className="grid w-12 place-items-center bg-brand-amber text-foreground transition hover:bg-brand-amber-hover">
              <Search className="h-5 w-5" />
            </button>
          </form>

          {/* Right actions */}
          <button onClick={toggleTheme} className="hidden h-9 w-9 place-items-center rounded-md hover:bg-white/10 md:grid" aria-label="Theme">
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger className="hidden rounded-md px-2 py-1 text-left text-xs hover:bg-white/10 md:block">
              <div className="text-[10px] text-white/70">Hello, {user ? user.name.split(" ")[0] : "sign in"}</div>
              <div className="flex items-center gap-1 text-sm font-semibold">
                Account <ChevronDown className="h-3 w-3" />
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              {user ? (
                <>
                  <DropdownMenuLabel>Hi, {user.name}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild><Link to="/account"><UserIcon className="mr-2 h-4 w-4" /> Profile</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link to="/account/orders"><Package className="mr-2 h-4 w-4" /> Orders</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link to="/account/wishlist"><Heart className="mr-2 h-4 w-4" /> Wishlist</Link></DropdownMenuItem>
                  {user.role === "admin" && (
                    <DropdownMenuItem asChild><Link to="/admin/dashboard"><LayoutDashboard className="mr-2 h-4 w-4" /> Admin</Link></DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={() => auth.logout()}><LogOut className="mr-2 h-4 w-4" /> Log out</DropdownMenuItem>
                </>
              ) : (
                <>
                  <DropdownMenuItem asChild><Link to="/auth/login">Sign in</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link to="/auth/register">Create account</Link></DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          <Link to="/account/orders" className="hidden rounded-md px-2 py-1 text-xs hover:bg-white/10 md:block">
            <div className="text-[10px] text-white/70">Returns</div>
            <div className="text-sm font-semibold">& Orders</div>
          </Link>

          <Link to="/account/wishlist" className="relative hidden h-9 w-9 place-items-center rounded-md hover:bg-white/10 md:grid">
            <Heart className="h-5 w-5" />
            {wishCount > 0 && <Badge className="absolute -right-1 -top-1 h-4 min-w-4 p-0 px-1 text-[10px]">{wishCount}</Badge>}
          </Link>

          <button
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-1 rounded-md px-2 py-1 hover:bg-white/10"
            aria-label="Cart"
          >
            <ShoppingCart className="h-6 w-6" />
            <span className="hidden text-sm font-semibold sm:inline">Cart</span>
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-amber px-1 text-[11px] font-bold text-foreground"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Second row */}
      <div className="relative bg-brand-slate text-white">
        <div className="mx-auto flex max-w-screen-2xl items-center gap-1 overflow-x-auto px-3 py-1.5 text-sm scrollbar-hide sm:px-5">
          <button
            onMouseEnter={openMega}
            onMouseLeave={closeMega}
            onClick={() => setMegaOpen((o) => !o)}
            className="flex shrink-0 items-center gap-1 rounded px-2 py-1.5 font-semibold hover:bg-white/10"
          >
            <Menu className="h-4 w-4" /> All
          </button>
          {[
            { to: "/", label: "Today's Deals" },
            ...CATEGORIES.slice(0, 7).map((c) => ({ to: `/category/${c.slug}`, label: c.name })),
          ].map((l) => (
            <Link
              key={l.label}
              to={l.to as "/"}
              className="shrink-0 rounded px-2 py-1.5 hover:bg-white/10"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
              onMouseEnter={openMega}
              onMouseLeave={closeMega}
              className="absolute left-0 right-0 top-full z-40"
            >
              <MegaMenu onPick={() => setMegaOpen(false)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

function MobileNav({ onNavigate }: { onNavigate: () => void }) {
  const auth = useAuthStore();
  const user = auth.users.find((u) => u.id === auth.currentUserId) || null;
  return (
    <div className="flex h-full flex-col bg-background">
      <div className="bg-brand-navy p-4 text-white">
        <div className="text-xs text-white/70">Hello,</div>
        <div className="text-lg font-bold">{user ? user.name : "Sign in"}</div>
        {!user && (
          <div className="mt-2 flex gap-2">
            <Button asChild size="sm" className="bg-brand-amber text-foreground hover:bg-brand-amber-hover">
              <Link to="/auth/login" onClick={onNavigate}>Sign in</Link>
            </Button>
            <Button asChild size="sm" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
              <Link to="/auth/register" onClick={onNavigate}>Register</Link>
            </Button>
          </div>
        )}
      </div>
      <div className="flex-1 overflow-y-auto p-3">
        <div className="text-xs font-semibold uppercase text-muted-foreground">Shop by category</div>
        <Accordion type="single" collapsible className="mt-1">
          <AccordionItem value="cats" className="border-0">
            <AccordionTrigger className="py-2 text-sm">All Categories</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-1">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.id}
                    to="/category/$slug"
                    params={{ slug: c.slug }}
                    onClick={onNavigate}
                    className="flex items-center gap-2 rounded px-2 py-2 text-sm hover:bg-muted"
                  >
                    <span>{c.icon}</span> {c.name}
                  </Link>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <div className="mt-3 space-y-1 border-t pt-3">
          <Link to="/account" onClick={onNavigate} className="flex items-center gap-2 rounded px-2 py-2 text-sm hover:bg-muted"><UserIcon className="h-4 w-4" /> Account</Link>
          <Link to="/account/orders" onClick={onNavigate} className="flex items-center gap-2 rounded px-2 py-2 text-sm hover:bg-muted"><Package className="h-4 w-4" /> Orders</Link>
          <Link to="/account/wishlist" onClick={onNavigate} className="flex items-center gap-2 rounded px-2 py-2 text-sm hover:bg-muted"><Heart className="h-4 w-4" /> Wishlist</Link>
          {user?.role === "admin" && <Link to="/admin/dashboard" onClick={onNavigate} className="flex items-center gap-2 rounded px-2 py-2 text-sm hover:bg-muted"><LayoutDashboard className="h-4 w-4" /> Admin</Link>}
          {user && (
            <button onClick={() => { auth.logout(); onNavigate(); }} className="flex w-full items-center gap-2 rounded px-2 py-2 text-left text-sm hover:bg-muted">
              <LogOut className="h-4 w-4" /> Log out
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
