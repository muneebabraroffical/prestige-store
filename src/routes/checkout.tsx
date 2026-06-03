import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useAuthStore, useCartStore, useOrderStore, useProductStore, useUIStore } from "@/lib/store";
import { useEffect, useState } from "react";
import { formatPKR } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CITIES, PROVINCES } from "@/lib/data/seed";
import type { Address, Order } from "@/lib/data/types";
import { CheckCircle2, CreditCard, Wallet, Truck, Banknote } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — ShopRise.pk" }, { name: "description", content: "Securely checkout with multiple payment options." }] }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const navigate = useNavigate();
  const cart = useCartStore();
  const products = useProductStore((s) => s.products);
  const placeOrder = useOrderStore((s) => s.place);
  const auth = useAuthStore();
  const ui = useUIStore();
  const user = auth.users.find((u) => u.id === auth.currentUserId);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [addr, setAddr] = useState<Address>(
    ui.defaultAddress || {
      fullName: user?.name || "",
      phone: "",
      line1: "",
      city: ui.deliverTo || "Karachi",
      province: "Sindh",
      postal: "",
    }
  );
  const [payment, setPayment] = useState<Order["payment"]>("COD");

  useEffect(() => {
    if (cart.items.length === 0) navigate({ to: "/cart" });
  }, [cart.items.length, navigate]);

  const lines = cart.items
    .map((i) => ({ item: i, product: products.find((p) => p.id === i.productId) }))
    .filter((l) => l.product) as { item: { productId: string; qty: number }; product: NonNullable<ReturnType<typeof products.find>> }[];
  const subtotal = lines.reduce((s, l) => s + l.product.price * l.item.qty, 0);
  const shipping = subtotal > 2000 ? 0 : 199;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + shipping + tax;

  const steps = ["Shipping", "Payment", "Review"];

  const placeNow = () => {
    const order = placeOrder({
      userId: user?.id || "guest",
      items: lines.map((l) => ({ productId: l.product.id, qty: l.item.qty, price: l.product.price, title: l.product.title, image: l.product.images[0] })),
      subtotal, shipping, tax, total, address: addr, payment,
    });
    ui.setDefaultAddress(addr);
    cart.clear();
    navigate({ to: "/checkout/success", search: { id: order.id } as Record<string, string> });
  };

  return (
    <SiteLayout>
      <div className="mx-auto max-w-screen-xl px-3 py-6 sm:px-5">
        <h1 className="mb-4 text-2xl font-bold sm:text-3xl">Checkout</h1>

        {/* stepper */}
        <ol className="mb-6 flex items-center justify-between gap-2 rounded-xl border bg-card p-4 sm:gap-4">
          {steps.map((label, i) => {
            const s = (i + 1) as 1 | 2 | 3;
            const active = step === s;
            const done = step > s;
            return (
              <li key={label} className="flex flex-1 items-center gap-3">
                <div className={cn(
                  "grid h-8 w-8 place-items-center rounded-full border-2 text-sm font-bold",
                  active ? "border-brand-amber bg-brand-amber text-foreground" :
                  done ? "border-brand-success bg-brand-success text-white" :
                  "border-muted bg-muted text-muted-foreground"
                )}>
                  {done ? <CheckCircle2 className="h-4 w-4" /> : s}
                </div>
                <div className={cn("text-sm font-semibold", !active && !done && "text-muted-foreground")}>{label}</div>
                {i < steps.length - 1 && <div className="h-0.5 flex-1 bg-border" />}
              </li>
            );
          })}
        </ol>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="rounded-xl border bg-card p-5">
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold">Shipping Address</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5"><Label>Full name</Label><Input value={addr.fullName} onChange={(e) => setAddr({ ...addr, fullName: e.target.value })} /></div>
                  <div className="space-y-1.5"><Label>Phone</Label><Input type="tel" placeholder="03XX-XXXXXXX" value={addr.phone} onChange={(e) => setAddr({ ...addr, phone: e.target.value })} /></div>
                  <div className="space-y-1.5 sm:col-span-2"><Label>Address line</Label><Input placeholder="House #, Street, Area" value={addr.line1} onChange={(e) => setAddr({ ...addr, line1: e.target.value })} /></div>
                  <div className="space-y-1.5">
                    <Label>City</Label>
                    <Select value={addr.city} onValueChange={(v) => setAddr({ ...addr, city: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>{CITIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Province</Label>
                    <Select value={addr.province} onValueChange={(v) => setAddr({ ...addr, province: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>{PROVINCES.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5"><Label>Postal code (optional)</Label><Input value={addr.postal} onChange={(e) => setAddr({ ...addr, postal: e.target.value })} /></div>
                </div>
                <div className="flex justify-end">
                  <Button
                    className="bg-brand-amber text-foreground hover:bg-brand-amber-hover"
                    disabled={!addr.fullName || !addr.phone || !addr.line1}
                    onClick={() => setStep(2)}
                  >Continue to payment</Button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold">Payment Method</h2>
                <RadioGroup value={payment} onValueChange={(v: Order["payment"]) => setPayment(v)} className="grid gap-3 sm:grid-cols-2">
                  {[
                    { v: "COD" as const, label: "Cash on Delivery", icon: <Banknote className="h-5 w-5" />, desc: "Pay when you receive your order" },
                    { v: "Card" as const, label: "Credit / Debit Card", icon: <CreditCard className="h-5 w-5" />, desc: "Visa, Master, UnionPay" },
                    { v: "EasyPaisa" as const, label: "EasyPaisa", icon: <Wallet className="h-5 w-5" />, desc: "Pay via EasyPaisa mobile account" },
                    { v: "JazzCash" as const, label: "JazzCash", icon: <Wallet className="h-5 w-5" />, desc: "Pay via JazzCash mobile account" },
                  ].map((opt) => (
                    <label key={opt.v} className={cn(
                      "flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition",
                      payment === opt.v ? "border-brand-amber bg-brand-amber/5" : "hover:border-foreground/30"
                    )}>
                      <RadioGroupItem value={opt.v} className="mt-1" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 font-semibold">{opt.icon} {opt.label}</div>
                        <div className="text-xs text-muted-foreground">{opt.desc}</div>
                      </div>
                    </label>
                  ))}
                </RadioGroup>
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                  <Button className="bg-brand-amber text-foreground hover:bg-brand-amber-hover" onClick={() => setStep(3)}>Review order</Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold">Review your order</h2>
                <div className="rounded-lg border p-4 text-sm">
                  <div className="font-semibold">Ship to</div>
                  <div className="text-muted-foreground">{addr.fullName} · {addr.phone}</div>
                  <div className="text-muted-foreground">{addr.line1}, {addr.city}, {addr.province}{addr.postal ? ` ${addr.postal}` : ""}</div>
                </div>
                <div className="rounded-lg border p-4 text-sm">
                  <div className="font-semibold">Payment</div>
                  <div className="text-muted-foreground">{payment}</div>
                </div>
                <div className="space-y-2">
                  {lines.map(({ item, product }) => (
                    <div key={product.id} className="flex items-center gap-3 rounded-lg border p-3">
                      <img src={product.images[0]} alt="" className="h-14 w-14 rounded-md object-cover" />
                      <div className="flex-1 text-sm">
                        <div className="line-clamp-1 font-medium">{product.title}</div>
                        <div className="text-xs text-muted-foreground">Qty: {item.qty}</div>
                      </div>
                      <div className="font-semibold">{formatPKR(product.price * item.qty)}</div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
                  <Button className="bg-brand-amber text-foreground hover:bg-brand-amber-hover" onClick={placeNow}>
                    Place order — {formatPKR(total)}
                  </Button>
                </div>
              </div>
            )}
          </div>

          <aside className="h-fit rounded-xl border bg-card p-5 lg:sticky lg:top-32">
            <h3 className="text-lg font-bold">Order Summary</h3>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatPKR(subtotal)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span className="text-brand-success">{shipping === 0 ? "FREE" : formatPKR(shipping)}</span></div>
              <div className="flex justify-between"><span>Tax</span><span>{formatPKR(tax)}</span></div>
            </div>
            <div className="my-3 h-px bg-border" />
            <div className="flex justify-between text-lg font-bold"><span>Total</span><span>{formatPKR(total)}</span></div>
            <div className="mt-3 flex items-center gap-2 text-xs text-brand-success"><Truck className="h-4 w-4" /> Estimated delivery: 2-4 days</div>
          </aside>
        </div>
      </div>
    </SiteLayout>
  );
}
