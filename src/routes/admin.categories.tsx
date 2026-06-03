import { createFileRoute } from "@tanstack/react-router";
import { CATEGORIES } from "@/lib/data/seed";
import { useProductStore } from "@/lib/store";

export const Route = createFileRoute("/admin/categories")({ component: CatsAdmin });

function CatsAdmin() {
  const products = useProductStore((s) => s.products);
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {CATEGORIES.map((c) => (
        <div key={c.id} className="flex items-center gap-3 rounded-xl border bg-card p-4">
          <div className="grid h-12 w-12 place-items-center rounded-md bg-muted text-2xl">{c.icon}</div>
          <div className="flex-1">
            <div className="font-bold">{c.name}</div>
            <div className="text-xs text-muted-foreground">{products.filter((p) => p.categorySlug === c.slug).length} products</div>
          </div>
        </div>
      ))}
    </div>
  );
}
