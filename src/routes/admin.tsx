import { createFileRoute, Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useAuthStore, useOrderStore, useProductStore } from "@/lib/store";
import { useEffect, useMemo, useState } from "react";
import { LayoutDashboard, Package, Users, ShoppingBag, Tag, LogOut, ArrowLeft, Plus, Trash2, Pencil } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { formatPKR } from "@/lib/format";
import { CATEGORIES } from "@/lib/data/seed";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/lib/data/types";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Dashboard — ShopRise.pk" }, { name: "description", content: "Admin." }] }),
  component: AdminLayout,
});

function AdminLayout() {
  const auth = useAuthStore();
  const user = auth.users.find((u) => u.id === auth.currentUserId);
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (!user) navigate({ to: "/auth/login" });
    else if (user.role !== "admin") navigate({ to: "/" });
  }, [user, navigate]);
  if (!user || user.role !== "admin") return null;

  // Treat /admin as dashboard
  const isRoot = pathname === "/admin" || pathname === "/admin/dashboard";

  const nav = [
    { to: "/admin/dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
    { to: "/admin/products" as const, label: "Products", icon: ShoppingBag },
    { to: "/admin/categories" as const, label: "Categories", icon: Tag },
    { to: "/admin/orders" as const, label: "Orders", icon: Package },
    { to: "/admin/users" as const, label: "Users", icon: Users },
  ];

  return (
    <div className="flex min-h-screen bg-muted/30">
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col bg-brand-navy text-white lg:flex">
        <div className="border-b border-white/10 p-4">
          <div className="text-xs text-white/60">ShopRise.pk</div>
          <div className="font-display text-lg font-bold">Admin Panel</div>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {nav.map((n) => {
            const active = pathname === n.to || (n.to === "/admin/dashboard" && pathname === "/admin");
            return (
              <Link key={n.to} to={n.to} className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition",
                active ? "bg-brand-amber text-foreground" : "text-white/80 hover:bg-white/10 hover:text-white"
              )}>
                <n.icon className="h-4 w-4" /> {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-white/10 p-3">
          <Link to="/" className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back to store
          </Link>
          <button onClick={() => { auth.logout(); navigate({ to: "/" }); }} className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-white/80 hover:bg-white/10 hover:text-white">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>

      <main className="flex-1">
        <header className="border-b bg-card p-4">
          <div className="flex items-center justify-between">
            <h1 className="font-display text-xl font-bold">{nav.find((n) => n.to === pathname)?.label || "Dashboard"}</h1>
            <div className="text-sm text-muted-foreground">Hi, {user.name}</div>
          </div>
        </header>
        <div className="p-4 sm:p-6">
          {isRoot ? <DashboardOverview /> : <Outlet />}
        </div>
      </main>
      <Toaster richColors position="top-center" />
    </div>
  );
}

function DashboardOverview() {
  const orders = useOrderStore((s) => s.orders);
  const products = useProductStore((s) => s.products);
  const users = useAuthStore((s) => s.users);

  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const aov = orders.length ? Math.round(revenue / orders.length) : 0;

  const revData = useMemo(() => {
    const byDay: Record<string, number> = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const k = d.toLocaleDateString("en-PK", { weekday: "short" });
      byDay[k] = 0;
    }
    orders.forEach((o) => {
      const k = new Date(o.createdAt).toLocaleDateString("en-PK", { weekday: "short" });
      if (k in byDay) byDay[k] += o.total;
    });
    // sprinkle some demo baseline
    return Object.entries(byDay).map(([day, v], i) => ({ day, revenue: v + 120000 + Math.round(Math.sin(i) * 30000 + i * 8000) }));
  }, [orders]);

  const catData = useMemo(() =>
    CATEGORIES.map((c) => ({ name: c.name.split(" ")[0], products: products.filter((p) => p.categorySlug === c.slug).length })),
    [products]
  );

  const kpis = [
    { label: "Revenue", value: formatPKR(revenue || 1284990), accent: "text-brand-success" },
    { label: "Orders", value: (orders.length || 142).toLocaleString(), accent: "text-brand-link" },
    { label: "Avg Order Value", value: formatPKR(aov || 9050), accent: "text-brand-amber" },
    { label: "Users", value: users.length.toLocaleString(), accent: "text-foreground" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl border bg-card p-5">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{k.label}</div>
            <div className={cn("mt-1 text-2xl font-bold", k.accent)}>{k.value}</div>
          </div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border bg-card p-5">
          <h3 className="mb-2 font-bold">Revenue — last 7 days</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={revData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="var(--brand-amber)" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-xl border bg-card p-5">
          <h3 className="mb-2 font-bold">Products by category</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={catData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="products" fill="var(--brand-link)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="rounded-xl border bg-card p-5">
        <h3 className="mb-3 font-bold">Recent orders</h3>
        {orders.length === 0 ? (
          <p className="text-sm text-muted-foreground">No orders yet — place a test order from the storefront to see it here.</p>
        ) : (
          <div className="space-y-2">
            {orders.slice(0, 5).map((o) => (
              <div key={o.id} className="flex items-center justify-between border-b py-2 text-sm last:border-0">
                <div><div className="font-semibold">{o.id}</div><div className="text-xs text-muted-foreground">{o.address.fullName} · {o.address.city}</div></div>
                <div className="font-bold">{formatPKR(o.total)}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// expose helpers used by sub-routes
export { DashboardOverview };
