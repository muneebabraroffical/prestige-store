import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { CATEGORIES } from "@/lib/data/seed";
import { useProductStore } from "@/lib/store";
import { ProductCard } from "@/components/ProductCard";
import { useMemo } from "react";

export const Route = createFileRoute("/category/$slug")({
  beforeLoad: ({ params }) => {
    if (!CATEGORIES.find((c) => c.slug === params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const c = CATEGORIES.find((c) => c.slug === params.slug);
    return {
      meta: [
        { title: `${c?.name ?? "Category"} — ShopRise.pk` },
        { name: "description", content: `Shop ${c?.name ?? ""} online at ShopRise.pk with free delivery across Pakistan.` },
        { property: "og:title", content: `${c?.name ?? "Category"} — ShopRise.pk` },
        { property: "og:image", content: c?.image ?? "" },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { slug } = Route.useParams();
  const category = CATEGORIES.find((c) => c.slug === slug)!;
  const products = useProductStore((s) => s.products);
  const list = useMemo(() => products.filter((p) => p.categorySlug === slug), [products, slug]);

  return (
    <SiteLayout>
      <div className="relative h-48 w-full overflow-hidden bg-muted sm:h-64">
        <img src={category.image} alt={category.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/85 to-brand-navy/40" />
        <div className="absolute inset-0 mx-auto flex max-w-screen-2xl items-end px-5 pb-6 text-white">
          <div>
            <div className="text-xs uppercase tracking-widest text-white/70">Category</div>
            <h1 className="font-display text-3xl font-bold sm:text-4xl">{category.icon} {category.name}</h1>
            <p className="mt-1 text-sm text-white/80">{list.length} products available</p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-screen-2xl px-3 py-6 sm:px-5">
        <div className="mb-4 text-sm text-muted-foreground">
          <Link to="/" className="text-brand-link hover:underline">Home</Link> / {category.name}
        </div>
        {list.length === 0 ? (
          <div className="rounded-xl border bg-card p-12 text-center">No products in this category yet.</div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {list.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
