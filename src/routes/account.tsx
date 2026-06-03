import { createFileRoute, Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useAuthStore } from "@/lib/store";
import { useEffect } from "react";
import { User as UserIcon, Package, Heart, MapPin, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account")({
  head: () => ({ meta: [{ title: "My Account — ShopRise.pk" }, { name: "description", content: "Manage your account." }] }),
  component: AccountLayout,
});

function AccountLayout() {
  const auth = useAuthStore();
  const user = auth.users.find((u) => u.id === auth.currentUserId);
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => { if (!user) navigate({ to: "/auth/login" }); }, [user, navigate]);
  if (!user) return null;

  const nav = [
    { to: "/account" as const, label: "Profile", icon: UserIcon },
    { to: "/account/orders" as const, label: "Orders", icon: Package },
    { to: "/account/wishlist" as const, label: "Wishlist", icon: Heart },
  ];

  const isProfile = pathname === "/account";

  return (
    <SiteLayout>
      <div className="mx-auto max-w-screen-xl px-3 py-6 sm:px-5">
        <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
          <aside className="h-fit rounded-xl border bg-card p-3">
            <div className="border-b p-3">
              <div className="text-xs text-muted-foreground">Signed in as</div>
              <div className="font-bold">{user.name}</div>
              <div className="truncate text-xs text-muted-foreground">{user.email}</div>
            </div>
            <nav className="mt-2 space-y-1">
              {nav.map((n) => {
                const active = pathname === n.to;
                return (
                  <Link key={n.to} to={n.to} className={cn(
                    "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition",
                    active ? "bg-brand-amber/15 font-semibold text-foreground" : "hover:bg-muted"
                  )}>
                    <n.icon className="h-4 w-4" /> {n.label}
                  </Link>
                );
              })}
              <button onClick={() => { auth.logout(); navigate({ to: "/" }); }} className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-muted">
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </nav>
          </aside>
          <section>
            {isProfile ? (
              <div className="rounded-xl border bg-card p-6">
                <h1 className="font-display text-2xl font-bold">Profile</h1>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div><div className="text-xs text-muted-foreground">Name</div><div className="font-semibold">{user.name}</div></div>
                  <div><div className="text-xs text-muted-foreground">Email</div><div className="font-semibold">{user.email}</div></div>
                  <div><div className="text-xs text-muted-foreground">Role</div><div className="font-semibold capitalize">{user.role}</div></div>
                  <div><div className="text-xs text-muted-foreground">Member since</div><div className="font-semibold">{new Date(user.createdAt).toLocaleDateString("en-PK")}</div></div>
                </div>
              </div>
            ) : (
              <Outlet />
            )}
          </section>
        </div>
      </div>
    </SiteLayout>
  );
}
