import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useAuthStore } from "@/lib/store";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/auth/login")({
  head: () => ({ meta: [{ title: "Sign in — ShopRise.pk" }, { name: "description", content: "Sign in to your ShopRise account." }] }),
  component: LoginPage,
});

function LoginPage() {
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SiteLayout>
      <div className="mx-auto max-w-md px-3 py-10 sm:px-5">
        <div className="rounded-xl border bg-card p-6">
          <h1 className="font-display text-2xl font-bold">Sign in</h1>
          <p className="mt-1 text-sm text-muted-foreground">Welcome back to ShopRise.pk</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const r = login(email, password);
              if (r.ok) { toast.success("Signed in"); navigate({ to: "/" }); }
              else toast.error(r.error || "Failed");
            }}
            className="mt-5 space-y-4"
          >
            <div className="space-y-1.5"><Label>Email</Label><Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label>Password</Label>
                <Link to="/auth/forgot" className="text-xs text-brand-link hover:underline">Forgot password?</Link>
              </div>
              <Input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <Button type="submit" className="w-full bg-brand-amber text-foreground hover:bg-brand-amber-hover">Sign in</Button>
          </form>
          <div className="mt-4 rounded-md bg-muted/50 p-3 text-xs">
            <div className="font-semibold">Demo accounts:</div>
            <div>User: <code>demo@shoprise.pk</code> / <code>demo1234</code></div>
            <div>Admin: <code>admin@shoprise.pk</code> / <code>admin123</code></div>
          </div>
          <div className="mt-4 text-center text-sm">
            New to ShopRise? <Link to="/auth/register" className="font-semibold text-brand-link hover:underline">Create your account</Link>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
