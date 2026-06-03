import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useCartStore, useProductStore } from "@/lib/store";
import { formatPKR } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your Cart — ShopRise.pk" }, { name: "description", content: "Review your cart and checkout securely." }] }),
  component: CartPage,
});

function CartPage() {
  const cart = useCartStore();
  const products = useProductStore((s) => s.products);
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(0);

  const lines = cart.items
    .map((i) => ({ item: i, product: products.find((p) => p.id === i.productId) }))
    .filter((l) => l.product) as { item: { productId: string; qty: number }; product: NonNullable<ReturnType<typeof products.find>> }[];

  const subtotal = lines.reduce((s, l) => s + l.product.price * l.item.qty, 0);
  const shipping = subtotal > 2000 || subtotal === 0 ? 0 : 199;
  const tax = Math.round(subtotal * 0.05);
  const discount = applied;
  const total = Math.max(0, subtotal + shipping + tax - discount);

  return (
    <SiteLayout>
      <div className="mx-auto max-w-screen-2xl px-3 py-6 sm:px-5">
        <h1 className="mb-4 text-2xl font-bold sm:text-3xl">Shopping Cart</h1>
        {lines.length === 0 ? (
          <div className="grid place-items-center rounded-xl border bg-card p-12 text-center">
            <ShoppingBag className="h-16 w-16 text-muted-foreground" />
            <h3 className="mt-3 text-xl font-bold">Your cart is empty</h3>
            <p className="mb-4 text-sm text-muted-foreground">Browse products and add them to your cart.</p>
            <Button asChild className="bg-brand-amber text-foreground hover:bg-brand-amber-hover"><Link to="/">Start shopping</Link></Button>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
            <div className="space-y-3">
              {lines.map(({ item, product }) => (
                <div key={item.productId} className="flex gap-4 rounded-xl border bg-card p-4">
                  <Link to="/product/$slug" params={{ slug: product.slug }} className="shrink-0">
                    <img src={product.images[0]} alt={product.title} className="h-24 w-24 rounded-md object-cover sm:h-28 sm:w-28" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-muted-foreground">{product.brand}</div>
                    <Link to="/product/$slug" params={{ slug: product.slug }} className="line-clamp-2 font-medium hover:text-brand-link">
                      {product.title}
                    </Link>
                    <div className="mt-1 text-xs text-brand-success">In stock</div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="flex items-center rounded-md border">
                        <button onClick={() => cart.setQty(item.productId, item.qty - 1)} className="grid h-8 w-8 place-items-center hover:bg-muted"><Minus className="h-3 w-3" /></button>
                        <span className="min-w-8 text-center text-sm">{item.qty}</span>
                        <button onClick={() => cart.setQty(item.productId, item.qty + 1)} className="grid h-8 w-8 place-items-center hover:bg-muted"><Plus className="h-3 w-3" /></button>
                      </div>
                      <div className="text-lg font-bold">{formatPKR(product.price * item.qty)}</div>
                    </div>
                    <button onClick={() => cart.remove(item.productId)} className="mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-3 w-3" /> Remove
                    </button>
                  </div>
                </div>
              ))}
              <Button variant="outline" onClick={() => cart.clear()}>Clear cart</Button>
            </div>

            <aside className="h-fit rounded-xl border bg-card p-5 lg:sticky lg:top-32">
              <h3 className="text-lg font-bold">Order Summary</h3>
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between"><span>Subtotal ({cart.count()} items)</span><span>{formatPKR(subtotal)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? "FREE" : formatPKR(shipping)}</span></div>
                <div className="flex justify-between"><span>Tax (5%)</span><span>{formatPKR(tax)}</span></div>
                {discount > 0 && <div className="flex justify-between text-brand-success"><span>Discount</span><span>-{formatPKR(discount)}</span></div>}
              </div>
              <div className="my-3 h-px bg-border" />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span><span>{formatPKR(total)}</span>
              </div>
              <div className="mt-4 flex gap-2">
                <Input placeholder="Coupon code (try SAVE500)" value={coupon} onChange={(e) => setCoupon(e.target.value)} />
                <Button
                  variant="outline"
                  onClick={() => {
                    if (coupon.toUpperCase() === "SAVE500") {
                      setApplied(500);
                      toast.success("Coupon applied — Rs 500 off!");
                    } else {
                      toast.error("Invalid coupon");
                    }
                  }}
                >Apply</Button>
              </div>
              <Button asChild className="mt-4 w-full bg-brand-amber text-foreground hover:bg-brand-amber-hover">
                <Link to="/checkout">Proceed to checkout</Link>
              </Button>
            </aside>
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
