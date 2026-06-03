import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Flame, Zap } from "lucide-react";
import { ProductCard } from "./ProductCard";
import type { Product } from "@/lib/data/types";

function useCountdown(targetMs: number) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, targetMs - now);
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  const s = Math.floor((diff % 60_000) / 1000);
  return { h, m, s };
}

export function FlashSale({ products }: { products: Product[] }) {
  // 8 hours from page load
  const [target] = useState(() => Date.now() + 8 * 3_600_000);
  const { h, m, s } = useCountdown(target);
  return (
    <section className="mx-auto max-w-screen-2xl px-3 py-6 sm:px-5">
      <div className="overflow-hidden rounded-2xl border bg-gradient-to-r from-[#fef3c7] via-[#fde68a] to-[#fbbf24] p-4 dark:from-[#451a03] dark:via-[#78350f] dark:to-[#92400e]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Zap className="h-6 w-6 text-brand-price" />
            <h2 className="text-xl font-bold sm:text-2xl">Flash Sale</h2>
            <span className="hidden text-sm text-foreground/70 sm:inline">— Limited time only</span>
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Flame className="h-4 w-4 text-brand-price" />
            Ends in:
            {[
              { v: h, l: "H" },
              { v: m, l: "M" },
              { v: s, l: "S" },
            ].map((u) => (
              <span key={u.l} className="rounded-md bg-foreground px-2 py-1 font-mono text-xs text-background">
                {String(u.v).padStart(2, "0")}{u.l}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {products.slice(0, 5).map((p) => (
            <ProductCard key={p.id} product={p} compact />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProductRow({
  title,
  subtitle,
  products,
  href,
  icon,
}: {
  title: string;
  subtitle?: string;
  products: Product[];
  href?: { to: "/category/$slug"; params: { slug: string } } | { to: "/search" };
  icon?: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-screen-2xl px-3 py-6 sm:px-5">
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-bold sm:text-2xl">
            {icon} {title}
          </h2>
          {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
        </div>
        {href && (
          <Link {...(href as { to: "/search" })} className="text-sm font-semibold text-brand-link hover:underline">
            See all →
          </Link>
        )}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

export function BrandShowcase({ brands }: { brands: string[] }) {
  return (
    <section className="mx-auto max-w-screen-2xl px-3 py-8 sm:px-5">
      <h2 className="mb-4 text-xl font-bold sm:text-2xl">Shop top brands</h2>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
        {brands.map((b) => (
          <Link
            key={b}
            to="/search"
            search={{ q: b } as Record<string, string>}
            className="grid h-20 place-items-center rounded-xl border bg-card font-display text-lg font-bold text-muted-foreground transition hover:border-brand-amber hover:text-foreground hover:shadow-md"
          >
            {b}
          </Link>
        ))}
      </div>
    </section>
  );
}

export function NewsletterBand() {
  return (
    <section className="mx-auto max-w-screen-2xl px-3 py-8 sm:px-5">
      <div className="overflow-hidden rounded-2xl bg-brand-navy p-8 text-white sm:p-12">
        <div className="grid items-center gap-6 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Join the ShopRise Insider</h2>
            <p className="mt-2 text-white/80">
              Get exclusive early access to flash sales, voucher codes, and new arrivals — straight to your inbox.
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const t = e.currentTarget as HTMLFormElement;
              t.reset();
              import("sonner").then(({ toast }) => toast.success("Subscribed! Check your inbox."));
            }}
            className="flex overflow-hidden rounded-full bg-white p-1"
          >
            <input
              required
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-transparent px-4 py-2 text-sm text-foreground outline-none"
            />
            <button className="rounded-full bg-brand-amber px-5 py-2 text-sm font-bold text-foreground transition hover:bg-brand-amber-hover">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export function ReviewsCarousel() {
  const reviews = [
    { name: "Ayesha — Lahore", text: "Order arrived in 24 hours. Genuine product and amazing packaging!", rating: 5 },
    { name: "Hassan — Karachi", text: "Best prices on electronics in Pakistan, hands down.", rating: 5 },
    { name: "Maria — Islamabad", text: "Customer support is super responsive. Highly recommend.", rating: 5 },
    { name: "Usman — Faisalabad", text: "COD worked perfectly and the courier was on time.", rating: 4 },
  ];
  return (
    <section className="mx-auto max-w-screen-2xl px-3 py-8 sm:px-5">
      <h2 className="mb-4 text-xl font-bold sm:text-2xl">Loved by 2M+ Pakistanis</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {reviews.map((r, i) => (
          <div key={i} className="rounded-xl border bg-card p-5 hover-lift">
            <div className="mb-2 text-brand-amber">
              {"★".repeat(r.rating)}<span className="text-muted-foreground/40">{"★".repeat(5 - r.rating)}</span>
            </div>
            <p className="text-sm leading-relaxed">"{r.text}"</p>
            <div className="mt-3 text-xs font-semibold text-muted-foreground">— {r.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
