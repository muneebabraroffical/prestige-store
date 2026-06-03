import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { HeroCarousel } from "@/components/HeroCarousel";
import { CategoryTiles } from "@/components/CategoryTiles";
import { FlashSale, ProductRow, BrandShowcase, NewsletterBand, ReviewsCarousel } from "@/components/HomeSections";
import { useProductStore, useRecentStore } from "@/lib/store";
import { BRANDS } from "@/lib/data/seed";
import { Sparkles, TrendingUp, Award, Gift, Clock } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ShopRise.pk — Pakistan's Premium Online Marketplace" },
      { name: "description", content: "Shop electronics, fashion, home, beauty and more from Pakistan's most trusted brands. Free delivery, COD, and 7-day returns." },
      { property: "og:title", content: "ShopRise.pk — Pakistan's Premium Online Marketplace" },
      { property: "og:description", content: "Genuine products, fast delivery, COD across Pakistan." },
    ],
  }),
  component: Index,
});

function Index() {
  const products = useProductStore((s) => s.products);
  const recentIds = useRecentStore((s) => s.ids);

  const featured = useMemo(() => products.filter((p) => p.tags.includes("deal")).slice(0, 5), [products]);
  const flash = useMemo(() => products.filter((p) => p.tags.includes("flash")).slice(0, 5), [products]);
  const trending = useMemo(() => products.filter((p) => p.tags.includes("trending")).slice(0, 5), [products]);
  const best = useMemo(() => products.filter((p) => p.tags.includes("bestseller")).slice(0, 5), [products]);
  const fresh = useMemo(() => products.filter((p) => p.tags.includes("new")).slice(0, 5), [products]);
  const recommended = useMemo(() => [...products].sort(() => Math.random() - 0.5).slice(0, 5), [products]);
  const recent = useMemo(
    () => recentIds.map((id) => products.find((p) => p.id === id)).filter(Boolean).slice(0, 5) as typeof products,
    [recentIds, products]
  );

  return (
    <SiteLayout>
      <HeroCarousel />
      <CategoryTiles />
      {flash.length > 0 && <FlashSale products={flash} />}
      <ProductRow title="Featured Deals" subtitle="Hand-picked offers refreshed daily" products={featured} icon={<Gift className="h-5 w-5 text-brand-price" />} href={{ to: "/search" }} />
      <ProductRow title="Trending Now" subtitle="What Pakistan is shopping right now" products={trending} icon={<TrendingUp className="h-5 w-5 text-brand-success" />} />
      <ProductRow title="Best Sellers" subtitle="Top-rated products of the season" products={best} icon={<Award className="h-5 w-5 text-brand-amber" />} />
      <ProductRow title="Recommended for You" subtitle="AI picks based on your taste" products={recommended} icon={<Sparkles className="h-5 w-5 text-brand-link" />} />
      <ProductRow title="New Arrivals" subtitle="Just landed at ShopRise" products={fresh} />
      <BrandShowcase brands={BRANDS} />
      <ReviewsCarousel />
      {recent.length > 0 && (
        <ProductRow title="Recently Viewed" products={recent} icon={<Clock className="h-5 w-5 text-muted-foreground" />} />
      )}
      <NewsletterBand />
    </SiteLayout>
  );
}
