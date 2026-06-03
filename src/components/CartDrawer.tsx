import { Link } from "@tanstack/react-router";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "./ui/sheet";
import { useCartStore, useProductStore, useUIStore } from "@/lib/store";
import { formatPKR } from "@/lib/format";
import { Button } from "./ui/button";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

export function CartDrawer() {
  const { cartOpen, setCartOpen } = useUIStore();
  const cart = useCartStore();
  const products = useProductStore((s) => s.products);

  const lines = cart.items
    .map((i) => ({ item: i, product: products.find((p) => p.id === i.productId) }))
    .filter((l) => l.product) as { item: { productId: string; qty: number }; product: NonNullable<ReturnType<typeof products.find>> }[];
  const subtotal = lines.reduce((s, l) => s + l.product.price * l.item.qty, 0);

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b p-4">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" /> Your Cart ({cart.count()})
          </SheetTitle>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <div className="grid h-20 w-20 place-items-center rounded-full bg-muted">
              <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold">Your cart is empty</h3>
            <p className="text-sm text-muted-foreground">Add some products to get started.</p>
            <Button asChild className="bg-brand-amber text-foreground hover:bg-brand-amber-hover" onClick={() => setCartOpen(false)}>
              <Link to="/">Continue shopping</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {lines.map(({ item, product }) => (
                <div key={item.productId} className="flex gap-3 rounded-lg border p-2">
                  <Link to="/product/$slug" params={{ slug: product.slug }} onClick={() => setCartOpen(false)} className="shrink-0">
                    <img src={product.images[0]} alt={product.title} className="h-20 w-20 rounded-md object-cover" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link to="/product/$slug" params={{ slug: product.slug }} onClick={() => setCartOpen(false)} className="line-clamp-2 text-sm font-medium hover:text-brand-link">
                      {product.title}
                    </Link>
                    <div className="mt-1 text-sm font-bold">{formatPKR(product.price)}</div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-md border">
                        <button onClick={() => cart.setQty(item.productId, item.qty - 1)} className="grid h-7 w-7 place-items-center hover:bg-muted"><Minus className="h-3 w-3" /></button>
                        <span className="min-w-7 text-center text-sm">{item.qty}</span>
                        <button onClick={() => cart.setQty(item.productId, item.qty + 1)} className="grid h-7 w-7 place-items-center hover:bg-muted"><Plus className="h-3 w-3" /></button>
                      </div>
                      <button onClick={() => cart.remove(item.productId)} className="rounded p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <SheetFooter className="flex-col gap-2 border-t p-4 sm:flex-col">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-lg font-bold">{formatPKR(subtotal)}</span>
              </div>
              <Button asChild className="w-full bg-brand-amber text-foreground hover:bg-brand-amber-hover">
                <Link to="/checkout" onClick={() => setCartOpen(false)}>Proceed to checkout</Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link to="/cart" onClick={() => setCartOpen(false)}>View full cart</Link>
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
