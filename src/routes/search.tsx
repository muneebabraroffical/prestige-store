import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { useMemo, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { useProductStore } from "@/lib/store";
import { CATEGORIES } from "@/lib/data/seed";
import { ProductCard } from "@/components/ProductCard";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const search = z.object({
  q: z.string().optional(),
  cat: z.string().optional(),
});

export const Route = createFileRoute("/search")({
  validateSearch: search,
  head: ({ match }) => ({
    meta: [
      { title: `Search${match.search.q ? ` "${match.search.q}"` : ""} — ShopRise.pk` },
      { name: "description", content: "Search products on ShopRise.pk" },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q, cat } = Route.useSearch();
  const products = useProductStore((s) => s.products);
  const [sort, setSort] = useState<"relevance" | "price-asc" | "price-desc" | "rating" | "newest">("relevance");
  const [maxPrice, setMaxPrice] = useState<number>(500000);
  const [selectedCats, setSelectedCats] = useState<string[]>(cat ? [cat] : []);
  const [minRating, setMinRating] = useState(0);

  const results = useMemo(() => {
    const term = (q || "").toLowerCase();
    let r = products.filter((p) => {
      const matchesQ = !term || p.title.toLowerCase().includes(term) || p.brand.toLowerCase().includes(term) || p.description.toLowerCase().includes(term);
      const matchesCat = selectedCats.length === 0 || selectedCats.includes(p.categorySlug);
      const matchesPrice = p.price <= maxPrice;
      const matchesRating = p.rating >= minRating;
      return matchesQ && matchesCat && matchesPrice && matchesRating;
    });
    switch (sort) {
      case "price-asc": r = r.sort((a, b) => a.price - b.price); break;
      case "price-desc": r = r.sort((a, b) => b.price - a.price); break;
      case "rating": r = r.sort((a, b) => b.rating - a.rating); break;
      case "newest": r = r.sort((a, b) => Number(b.tags.includes("new")) - Number(a.tags.includes("new"))); break;
    }
    return r;
  }, [products, q, selectedCats, maxPrice, minRating, sort]);

  const Filters = (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 text-sm font-bold">Category</h3>
        <div className="space-y-2">
          {CATEGORIES.map((c) => (
            <label key={c.id} className="flex cursor-pointer items-center gap-2 text-sm">
              <Checkbox
                checked={selectedCats.includes(c.slug)}
                onCheckedChange={(v) => {
                  setSelectedCats((prev) => v ? [...prev, c.slug] : prev.filter((x) => x !== c.slug));
                }}
              />
              <span>{c.icon} {c.name}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <h3 className="mb-2 text-sm font-bold">Max price: Rs {maxPrice.toLocaleString()}</h3>
        <Slider value={[maxPrice]} max={500000} step={5000} onValueChange={(v) => setMaxPrice(v[0])} />
      </div>
      <div>
        <h3 className="mb-2 text-sm font-bold">Min rating</h3>
        <div className="flex gap-1">
          {[0, 3, 4, 4.5].map((r) => (
            <Button key={r} size="sm" variant={minRating === r ? "default" : "outline"} onClick={() => setMinRating(r)}>
              {r === 0 ? "Any" : `${r}★+`}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <SiteLayout>
      <div className="mx-auto max-w-screen-2xl px-3 py-6 sm:px-5">
        <div className="mb-4 text-sm text-muted-foreground">
          <Link to="/" className="text-brand-link hover:underline">Home</Link> / Search
          {q && <> / "<span className="font-semibold text-foreground">{q}</span>"</>}
        </div>
        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-32 rounded-xl border bg-card p-4">{Filters}</div>
          </aside>
          <section>
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="text-sm">
                <span className="font-bold">{results.length}</span> result{results.length !== 1 ? "s" : ""}
                {q && <> for "<span className="font-semibold">{q}</span>"</>}
              </div>
              <div className="flex items-center gap-2">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="lg:hidden">
                      <Filter className="mr-2 h-4 w-4" /> Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 overflow-y-auto p-5">
                    <SheetHeader><SheetTitle>Filters</SheetTitle></SheetHeader>
                    <div className="mt-4">{Filters}</div>
                  </SheetContent>
                </Sheet>
                <Select value={sort} onValueChange={(v: typeof sort) => setSort(v)}>
                  <SelectTrigger className="h-9 w-[170px] text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Relevance</SelectItem>
                    <SelectItem value="price-asc">Price: Low to High</SelectItem>
                    <SelectItem value="price-desc">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Top rated</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {results.length === 0 ? (
              <div className="grid place-items-center rounded-xl border bg-card p-12 text-center">
                <div className="text-5xl">🔎</div>
                <h3 className="mt-3 text-lg font-bold">No products match your filters</h3>
                <p className="text-sm text-muted-foreground">Try adjusting price, category, or search term.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {results.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </section>
        </div>
      </div>
    </SiteLayout>
  );
}
