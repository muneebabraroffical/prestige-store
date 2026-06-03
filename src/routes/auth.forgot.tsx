import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/auth/forgot")({
  head: () => ({ meta: [{ title: "Forgot password — ShopRise.pk" }, { name: "description", content: "Reset your password." }] }),
  component: ForgotPage,
});

function ForgotPage() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  return (
    <SiteLayout>
      <div className="mx-auto max-w-md px-3 py-10 sm:px-5">
        <div className="rounded-xl border bg-card p-6">
          {!sent ? (
            <>
              <h1 className="font-display text-2xl font-bold">Forgot password?</h1>
              <p className="mt-1 text-sm text-muted-foreground">Enter your email and we'll send a reset link.</p>
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-5 space-y-4">
                <div className="space-y-1.5"><Label>Email</Label><Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
                <Button className="w-full bg-brand-amber text-foreground hover:bg-brand-amber-hover">Send reset link</Button>
              </form>
            </>
          ) : (
            <div className="text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-brand-success" />
              <h1 className="mt-3 font-display text-2xl font-bold">Check your inbox</h1>
              <p className="mt-1 text-sm text-muted-foreground">We've sent a reset link to <span className="font-semibold text-foreground">{email}</span>.</p>
              <Button asChild className="mt-4" variant="outline"><Link to="/auth/login">Back to sign in</Link></Button>
            </div>
          )}
        </div>
      </div>
    </SiteLayout>
  );
}
