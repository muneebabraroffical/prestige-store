import { Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, Eye, ShoppingCart, Truck } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/data/types";
import { useCartStore, useUIStore, useWishlistStore } from "@/lib/store";
import { discountPct, formatNumber, formatPKR } from "@/lib/format";
import { RatingStars } from "./RatingStars";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { QuickViewDialog } from "./QuickViewDialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function ProductCard({ product, compact }: { product: Product; compact?: boolean }) {
  const add = useCartStore((s) => s.add);
  const openCart = useUIStore((s) => s.setCartOpen);
  const wishlist = useWishlistStore();
  const inWishlist = wishlist.ids.includes(product.id);
  const [quickOpen, setQuickOpen] = useState(false);
  const navigate = useNavigate();
  const off = discountPct(product.price, product.originalPrice);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.3 }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl border bg-card",
        "hover:shadow-[0_10px_40px_-15px_rgb(0_0_0_/_0.2)] transition-shadow"
      )}
    >
      {/* image */}
      <Link
        to="/product/$slug"
        params={{ slug: product.slug }}
        className="relative block aspect-square overflow-hidden bg-muted/30"
      >
        <img
          src={product.images[0]}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
        {off > 0 && (
          <Badge className="absolute left-2 top-2 bg-brand-price text-white shadow-md">
            -{off}%
          </Badge>
        )}
        {product.tags.includes("new") && (
          <Badge className="absolute right-2 top-2 bg-brand-success text-white">NEW</Badge>
        )}

        {/* hover actions */}
        <div className="absolute right-2 top-1/2 flex -translate-y-1/2 flex-col gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:right-3">
          <button
            onClick={(e) => {
              e.preventDefault();
              wishlist.toggle(product.id);
              toast.success(inWishlist ? "Removed from wishlist" : "Added to wishlist");
            }}
            className="grid h-9 w-9 place-items-center rounded-full bg-background/95 shadow-md backdrop-blur transition hover:bg-background"
            aria-label="Wishlist"
          >
            <Heart className={cn("h-4 w-4", inWishlist && "fill-brand-price text-brand-price")} />
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              setQuickOpen(true);
            }}
            className="grid h-9 w-9 place-items-center rounded-full bg-background/95 shadow-md backdrop-blur transition hover:bg-background"
            aria-label="Quick view"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-3">
        <div className="text-xs uppercase tracking-wide text-muted-foreground">{product.brand}</div>
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          className="line-clamp-2 text-sm font-medium leading-snug text-foreground hover:text-brand-link"
        >
          {product.title}
        </Link>
        <div className="flex items-center gap-1.5 text-xs">
          <RatingStars value={product.rating} />
          <span className="text-brand-link">({formatNumber(product.reviewCount)})</span>
        </div>
        <div className="mt-auto flex items-end gap-2">
          <span className="text-lg font-bold text-foreground">{formatPKR(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPKR(product.originalPrice)}
            </span>
          )}
        </div>
        {product.freeDelivery && (
          <div className="flex items-center gap-1 text-xs text-brand-success">
            <Truck className="h-3 w-3" /> FREE delivery
          </div>
        )}
        {!compact && (
          <Button
            size="sm"
            className="mt-1 w-full bg-brand-amber text-foreground hover:bg-brand-amber-hover"
            onClick={() => {
              add(product.id, 1);
              openCart(true);
              toast.success("Added to cart");
            }}
          >
            <ShoppingCart className="mr-2 h-4 w-4" /> Add to cart
          </Button>
        )}
      </div>

      <QuickViewDialog product={product} open={quickOpen} onOpenChange={setQuickOpen} onView={() => navigate({ to: "/product/$slug", params: { slug: product.slug } })} />
    </motion.div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border bg-card">
      <div className="aspect-square w-full shimmer bg-muted" />
      <div className="space-y-2 p-3">
        <div className="h-3 w-1/3 rounded shimmer bg-muted" />
        <div className="h-4 w-full rounded shimmer bg-muted" />
        <div className="h-4 w-2/3 rounded shimmer bg-muted" />
        <div className="h-6 w-1/2 rounded shimmer bg-muted" />
      </div>
    </div>
  );
}
