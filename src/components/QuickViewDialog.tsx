import { Dialog, DialogContent, DialogTitle } from "./ui/dialog";
import type { Product } from "@/lib/data/types";
import { RatingStars } from "./RatingStars";
import { discountPct, formatNumber, formatPKR } from "@/lib/format";
import { Button } from "./ui/button";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { useCartStore, useUIStore } from "@/lib/store";
import { toast } from "sonner";

export function QuickViewDialog({
  product,
  open,
  onOpenChange,
  onView,
}: {
  product: Product;
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onView: () => void;
}) {
  const add = useCartStore((s) => s.add);
  const openCart = useUIStore((s) => s.setCartOpen);
  const off = discountPct(product.price, product.originalPrice);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl gap-0 p-0 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="aspect-square bg-muted/30">
            <img src={product.images[0]} alt={product.title} className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-col gap-3 p-6">
            <div className="text-xs uppercase text-muted-foreground">{product.brand}</div>
            <DialogTitle className="text-xl leading-snug">{product.title}</DialogTitle>
            <div className="flex items-center gap-2 text-sm">
              <RatingStars value={product.rating} />
              <span className="text-brand-link">{formatNumber(product.reviewCount)} reviews</span>
            </div>
            <div className="flex items-end gap-3">
              <span className="text-3xl font-bold">{formatPKR(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-sm text-muted-foreground line-through">{formatPKR(product.originalPrice)}</span>
                  {off > 0 && <span className="text-sm font-semibold text-brand-price">-{off}%</span>}
                </>
              )}
            </div>
            <p className="text-sm text-muted-foreground line-clamp-3">{product.description}</p>
            <div className="mt-auto flex flex-col gap-2 sm:flex-row">
              <Button
                className="flex-1 bg-brand-amber text-foreground hover:bg-brand-amber-hover"
                onClick={() => {
                  add(product.id, 1);
                  openCart(true);
                  onOpenChange(false);
                  toast.success("Added to cart");
                }}
              >
                <ShoppingCart className="mr-2 h-4 w-4" /> Add to cart
              </Button>
              <Button variant="outline" className="flex-1" onClick={onView}>
                View details <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
