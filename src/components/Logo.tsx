import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={"flex items-center gap-2 " + className}>
      <div className="grid h-8 w-8 place-items-center rounded-md bg-primary text-primary-foreground">
        <ShoppingBag className="h-5 w-5" />
      </div>
      <div className="leading-none">
        <div className="font-display text-lg font-bold tracking-tight text-foreground">
          ShopRise<span className="text-brand-amber">.pk</span>
        </div>
        <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Pakistan's Marketplace</div>
      </div>
    </Link>
  );
}
