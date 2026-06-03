import { createFileRoute } from "@tanstack/react-router";
import { useOrderStore } from "@/lib/store";
import { formatPKR } from "@/lib/format";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Order } from "@/lib/data/types";

export const Route = createFileRoute("/admin/orders")({ component: OrdersAdmin });

function OrdersAdmin() {
  const { orders, setStatus } = useOrderStore();
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <table className="w-full text-sm">
        <thead className="bg-muted/50 text-left">
          <tr><th className="p-3">Order</th><th className="p-3">Customer</th><th className="p-3">Total</th><th className="p-3">Status</th></tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr><td colSpan={4} className="p-6 text-center text-muted-foreground">No orders yet.</td></tr>
          ) : orders.map((o) => (
            <tr key={o.id} className="border-t">
              <td className="p-3"><div className="font-semibold">{o.id}</div><div className="text-xs text-muted-foreground">{new Date(o.createdAt).toLocaleString("en-PK")}</div></td>
              <td className="p-3">{o.address.fullName}<div className="text-xs text-muted-foreground">{o.address.city}</div></td>
              <td className="p-3 font-semibold">{formatPKR(o.total)}</td>
              <td className="p-3">
                <Select value={o.status} onValueChange={(v: Order["status"]) => setStatus(o.id, v)}>
                  <SelectTrigger className="h-8 w-[140px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["pending", "processing", "shipped", "delivered", "cancelled"].map((s) => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
