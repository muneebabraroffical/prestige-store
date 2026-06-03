import { createFileRoute, Link } from "@tanstack/react-router";
import { useProductStore, useWishlistStore } from "@/lib/store";
import { ProductCard } from "@/components/ProductCard";
import { Heart } from "lucide-react";

export const Route = createFileRoute("/account/wishlist")({
  head: () => ({ meta: [{ title: "Wishlist — ShopRise.pk" }, { name: "description", content: "Your saved products." }] }),
  component: WishlistPage,
});

function WishlistPage() {
  const ids = useWishlistStore((s) => s.ids);
  const products = useProductStore((s) => s.products).filter((p) => ids.includes(p.id));
  return (
    <div className="rounded-xl border bg-card p-6">
      <h1 className="font-display text-2xl font-bold">Wishlist ({products.length})</h1>
      {products.length === 0 ? (
        <div className="mt-6 grid place-items-center py-12 text-center">
          <Heart className="h-12 w-12 text-muted-foreground" />
          <p className="mt-2 text-muted-foreground">No items saved yet.</p>
          <Link to="/" className="mt-3 text-brand-link hover:underline">Browse products →</Link>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
