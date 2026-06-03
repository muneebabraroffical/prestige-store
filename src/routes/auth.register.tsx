import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useAuthStore } from "@/lib/store";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/auth/register")({
  head: () => ({ meta: [{ title: "Create account — ShopRise.pk" }, { name: "description", content: "Create your ShopRise account." }] }),
  component: RegisterPage,
});

function RegisterPage() {
  const register = useAuthStore((s) => s.register);
  const navigate = useNavigate();
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  return (
    <SiteLayout>
      <div className="mx-auto max-w-md px-3 py-10 sm:px-5">
        <div className="rounded-xl border bg-card p-6">
          <h1 className="font-display text-2xl font-bold">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">Join 2M+ Pakistanis shopping on ShopRise</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const r = register({ name, email, password });
              if (r.ok) { toast.success("Account created"); navigate({ to: "/" }); }
              else toast.error(r.error || "Failed");
            }}
            className="mt-5 space-y-4"
          >
            <div className="space-y-1.5"><Label>Full name</Label><Input required value={name} onChange={(e) => setName(e.target.value)} /></div>
            <div className="space-y-1.5"><Label>Email</Label><Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
            <div className="space-y-1.5"><Label>Password</Label><Input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} /></div>
            <Button type="submit" className="w-full bg-brand-amber text-foreground hover:bg-brand-amber-hover">Create account</Button>
          </form>
          <div className="mt-4 text-center text-sm">
            Already have an account? <Link to="/auth/login" className="font-semibold text-brand-link hover:underline">Sign in</Link>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
