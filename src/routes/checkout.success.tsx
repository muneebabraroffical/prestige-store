import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { SiteLayout } from "@/components/SiteLayout";
import { useOrderStore } from "@/lib/store";
import { motion } from "framer-motion";
import { CheckCircle2, Package, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPKR } from "@/lib/format";

export const Route = createFileRoute("/checkout/success")({
  validateSearch: z.object({ id: z.string().optional() }),
  head: () => ({ meta: [{ title: "Order placed — ShopRise.pk" }, { name: "description", content: "Thank you for your order." }] }),
  component: SuccessPage,
});

function SuccessPage() {
  const { id } = Route.useSearch();
  const order = useOrderStore((s) => s.orders.find((o) => o.id === id));

  return (
    <SiteLayout>
      <div className="mx-auto max-w-2xl px-3 py-12 sm:px-5">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
          <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-brand-success/15">
            <CheckCircle2 className="h-14 w-14 text-brand-success" />
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold">Order placed successfully! 🎉</h1>
          <p className="mt-2 text-muted-foreground">
            Thank you for shopping with ShopRise.pk. We've sent a confirmation to your inbox.
          </p>
        </motion.div>

        {order && (
          <div className="mt-8 rounded-xl border bg-card p-6">
            <div className="flex items-center justify-between border-b pb-3 text-sm">
              <div><span className="text-muted-foreground">Order ID</span><div className="font-bold">{order.id}</div></div>
              <div className="text-right"><span className="text-muted-foreground">Total</span><div className="font-bold">{formatPKR(order.total)}</div></div>
            </div>
            <div className="mt-3 space-y-3">
              {order.items.map((i) => (
                <div key={i.productId} className="flex items-center gap-3">
                  <img src={i.image} alt="" className="h-14 w-14 rounded-md object-cover" />
                  <div className="flex-1 text-sm"><div className="line-clamp-1 font-medium">{i.title}</div><div className="text-xs text-muted-foreground">Qty: {i.qty}</div></div>
                  <div className="text-sm font-semibold">{formatPKR(i.price * i.qty)}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-muted/40 p-3 text-sm">
              <Package className="h-4 w-4 text-brand-amber" /> Estimated delivery to {order.address.city}: 2-4 business days
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <Button asChild className="flex-1 bg-brand-amber text-foreground hover:bg-brand-amber-hover">
            <Link to="/account/orders">View my orders <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
          <Button asChild variant="outline" className="flex-1"><Link to="/">Continue shopping</Link></Button>
        </div>
      </div>
    </SiteLayout>
  );
}
