import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuthStore, useOrderStore } from "@/lib/store";
import { formatPKR } from "@/lib/format";
import { Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/account/orders")({
  head: () => ({ meta: [{ title: "My Orders — ShopRise.pk" }, { name: "description", content: "Your order history." }] }),
  component: OrdersPage,
});

const statusColor: Record<string, string> = {
  pending: "bg-amber-500",
  processing: "bg-blue-500",
  shipped: "bg-purple-500",
  delivered: "bg-brand-success",
  cancelled: "bg-destructive",
};

function OrdersPage() {
  const auth = useAuthStore();
  const orders = useOrderStore((s) => s.orders).filter((o) => o.userId === auth.currentUserId);

  return (
    <div className="rounded-xl border bg-card p-6">
      <h1 className="font-display text-2xl font-bold">Your Orders</h1>
      {orders.length === 0 ? (
        <div className="mt-6 grid place-items-center py-12 text-center">
          <Package className="h-12 w-12 text-muted-foreground" />
          <p className="mt-2 text-muted-foreground">You haven't placed any orders yet.</p>
          <Link to="/" className="mt-3 text-brand-link hover:underline">Start shopping →</Link>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="rounded-lg border p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 text-sm">
                <div>
                  <div className="text-xs text-muted-foreground">Order ID</div>
                  <div className="font-bold">{o.id}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Placed</div>
                  <div className="font-semibold">{new Date(o.createdAt).toLocaleDateString("en-PK")}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Total</div>
                  <div className="font-bold">{formatPKR(o.total)}</div>
                </div>
                <Badge className={`${statusColor[o.status]} text-white capitalize`}>{o.status}</Badge>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {o.items.map((i) => (
                  <div key={i.productId} className="flex items-center gap-3">
                    <img src={i.image} alt="" className="h-12 w-12 rounded-md object-cover" />
                    <div className="text-sm">
                      <div className="line-clamp-1 font-medium">{i.title}</div>
                      <div className="text-xs text-muted-foreground">Qty: {i.qty} · {formatPKR(i.price)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
