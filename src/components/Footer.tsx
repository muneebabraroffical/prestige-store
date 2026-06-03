import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { CATEGORIES } from "@/lib/data/seed";
import { Facebook, Instagram, Twitter, Youtube, Smartphone } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-16 bg-brand-navy text-white">
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="w-full bg-brand-slate py-3 text-sm font-semibold hover:bg-brand-slate/80"
      >
        Back to top
      </button>

      <div className="mx-auto grid max-w-screen-2xl gap-8 px-5 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo className="text-white [&_*]:text-white" />
          <p className="mt-4 max-w-xs text-sm text-white/70">
            Pakistan's premium online marketplace. Genuine products, lightning-fast delivery, and 100% trusted sellers.
          </p>
          <div className="mt-4 flex gap-3">
            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#" aria-label="Social" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-brand-amber hover:text-foreground">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wider">Get to Know Us</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><a href="#" className="hover:text-brand-amber">About ShopRise</a></li>
            <li><a href="#" className="hover:text-brand-amber">Careers</a></li>
            <li><a href="#" className="hover:text-brand-amber">Press Releases</a></li>
            <li><a href="#" className="hover:text-brand-amber">Sustainability</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wider">Shop</h4>
          <ul className="space-y-2 text-sm text-white/70">
            {CATEGORIES.slice(0, 6).map((c) => (
              <li key={c.id}>
                <Link to="/category/$slug" params={{ slug: c.slug }} className="hover:text-brand-amber">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wider">Help</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/account/orders" className="hover:text-brand-amber">Track orders</Link></li>
            <li><a href="#" className="hover:text-brand-amber">Shipping & returns</a></li>
            <li><a href="#" className="hover:text-brand-amber">Help center</a></li>
            <li><a href="#" className="hover:text-brand-amber">Contact us</a></li>
          </ul>
          <div className="mt-4 rounded-lg bg-white/5 p-3">
            <div className="text-xs font-semibold text-white/80">Get the app</div>
            <div className="mt-1 flex items-center gap-2 text-sm">
              <Smartphone className="h-4 w-4 text-brand-amber" /> iOS · Android (coming soon)
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-screen-2xl flex-col items-center justify-between gap-3 px-5 py-5 text-xs text-white/60 sm:flex-row">
          <div>© {new Date().getFullYear()} ShopRise Pakistan (Pvt) Ltd. All rights reserved.</div>
          <div className="flex items-center gap-3">
            <span>Payments:</span>
            {["VISA", "Master", "EasyPaisa", "JazzCash", "COD"].map((p) => (
              <span key={p} className="rounded bg-white/10 px-2 py-1 text-[10px] font-semibold tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
