import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useCartStore, useProductStore, useRecentStore, useUIStore, useWishlistStore } from "@/lib/store";
import { useEffect, useMemo, useState } from "react";
import { discountPct, formatNumber, formatPKR } from "@/lib/format";
import { RatingStars } from "@/components/RatingStars";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Heart, Zap, Truck, ShieldCheck, RotateCw, MapPin, Minus, Plus } from "lucide-react";
import { REVIEWS } from "@/lib/data/seed";
import { ProductCard } from "@/components/ProductCard";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `${params.slug.replace(/-/g, " ")} — ShopRise.pk` },
      { name: "description", content: `Buy ${params.slug.replace(/-/g, " ")} online at ShopRise.pk` },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const products = useProductStore((s) => s.products);
  const product = products.find((p) => p.slug === slug);
  if (!product) throw notFound();

  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<Record<string, string>>({});
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);

  const add = useCartStore((s) => s.add);
  const openCart = useUIStore((s) => s.setCartOpen);
  const deliverTo = useUIStore((s) => s.deliverTo);
  const wishlist = useWishlistStore();
  const pushRecent = useRecentStore((s) => s.push);
  const navigate = useNavigate();
  const inWishlist = wishlist.ids.includes(product.id);
  const off = discountPct(product.price, product.originalPrice);

  useEffect(() => {
    pushRecent(product.id);
  }, [product.id, pushRecent]);

  const reviews = REVIEWS.filter((r) => r.productId === product.id);
  const similar = useMemo(
    () => products.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 5),
    [products, product]
  );
  const breakdown = useMemo(() => {
    const buckets = [0, 0, 0, 0, 0];
    reviews.forEach((r) => buckets[Math.floor(r.rating) - 1]++);
    return buckets.reverse();
  }, [reviews]);

  return (
    <SiteLayout>
      <div className="mx-auto max-w-screen-2xl px-3 py-6 sm:px-5">
        <div className="mb-4 text-sm text-muted-foreground">
          <Link to="/" className="text-brand-link hover:underline">Home</Link> /{" "}
          <Link to="/category/$slug" params={{ slug: product.categorySlug }} className="text-brand-link hover:underline">
            {product.categorySlug}
          </Link>{" "}
          / <span className="text-foreground">{product.title}</span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr_320px]">
          {/* gallery */}
          <div className="flex gap-3">
            <div className="flex flex-col gap-2">
              {product.images.map((src, i) => (
                <button
                  key={i}
                  onMouseEnter={() => setImg(i)}
                  onClick={() => setImg(i)}
                  className={cn(
                    "h-16 w-16 overflow-hidden rounded-md border-2 transition",
                    img === i ? "border-brand-amber" : "border-transparent hover:border-muted-foreground/40"
                  )}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
            <div
              className="relative flex-1 overflow-hidden rounded-xl border bg-muted/20"
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
              }}
              onMouseLeave={() => setZoom(null)}
            >
              <img
                src={product.images[img]}
                alt={product.title}
                className="aspect-square w-full object-cover transition-transform duration-200"
                style={zoom ? { transformOrigin: `${zoom.x}% ${zoom.y}%`, transform: "scale(1.8)" } : undefined}
              />
              {off > 0 && (
                <Badge className="absolute left-3 top-3 bg-brand-price text-white shadow">
                  -{off}% OFF
                </Badge>
              )}
            </div>
          </div>

          {/* info */}
          <div>
            <div className="text-sm text-brand-link">Brand: {product.brand}</div>
            <h1 className="mt-1 font-display text-2xl font-bold leading-tight sm:text-3xl">{product.title}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
              <RatingStars value={product.rating} size={16} />
              <span className="font-semibold">{product.rating}</span>
              <a href="#reviews" className="text-brand-link hover:underline">
                {formatNumber(product.reviewCount)} ratings
              </a>
            </div>

            <div className="my-4 h-px bg-border" />

            <div className="flex items-end gap-3">
              <div className="text-3xl font-bold sm:text-4xl">{formatPKR(product.price)}</div>
              {product.originalPrice && (
                <>
                  <span className="text-base text-muted-foreground line-through">{formatPKR(product.originalPrice)}</span>
                  {off > 0 && <span className="rounded bg-brand-price px-2 py-0.5 text-xs font-bold text-white">SAVE {off}%</span>}
                </>
              )}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Inclusive of all taxes</p>

            {product.freeDelivery && (
              <div className="mt-3 flex items-center gap-2 text-sm text-brand-success">
                <Truck className="h-4 w-4" /> FREE delivery to {deliverTo} in 2-4 days
              </div>
            )}

            <p className="mt-4 text-sm leading-relaxed text-foreground/80">{product.description}</p>

            {product.variants?.map((v) => (
              <div key={v.type} className="mt-4">
                <div className="mb-2 text-sm font-semibold">{v.type}: <span className="font-normal text-muted-foreground">{selectedVariant[v.type] || "Select"}</span></div>
                <div className="flex flex-wrap gap-2">
                  {v.options.map((o) => (
                    <button
                      key={o}
                      onClick={() => setSelectedVariant({ ...selectedVariant, [v.type]: o })}
                      className={cn(
                        "rounded-md border px-3 py-1.5 text-sm transition",
                        selectedVariant[v.type] === o ? "border-brand-amber bg-brand-amber/10 font-semibold" : "hover:border-foreground/40"
                      )}
                    >
                      {o}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* buy box */}
          <aside className="h-fit rounded-xl border bg-card p-4 lg:sticky lg:top-32">
            <div className="text-2xl font-bold">{formatPKR(product.price)}</div>
            <div className="mt-2 flex items-center gap-2 text-sm text-brand-success">
              <Truck className="h-4 w-4" /> {product.freeDelivery ? "FREE delivery" : "Standard shipping"}
            </div>
            <div className="mt-1 flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground" /> Deliver to <span className="font-semibold">{deliverTo}</span>
            </div>
            <div className={cn("mt-2 text-sm font-bold", product.stock > 5 ? "text-brand-success" : "text-brand-price")}>
              {product.stock > 0 ? `In stock${product.stock <= 5 ? ` — only ${product.stock} left!` : ""}` : "Out of stock"}
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span className="text-sm">Qty:</span>
              <div className="flex items-center rounded-md border">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="grid h-8 w-8 place-items-center hover:bg-muted"><Minus className="h-3 w-3" /></button>
                <span className="min-w-8 text-center text-sm">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="grid h-8 w-8 place-items-center hover:bg-muted"><Plus className="h-3 w-3" /></button>
              </div>
            </div>

            <Button
              className="mt-3 w-full bg-brand-amber text-foreground hover:bg-brand-amber-hover"
              disabled={product.stock === 0}
              onClick={() => {
                add(product.id, qty);
                openCart(true);
                toast.success("Added to cart");
              }}
            >
              <ShoppingCart className="mr-2 h-4 w-4" /> Add to cart
            </Button>
            <Button
              className="mt-2 w-full"
              disabled={product.stock === 0}
              onClick={() => {
                add(product.id, qty);
                navigate({ to: "/checkout" });
              }}
            >
              <Zap className="mr-2 h-4 w-4" /> Buy Now
            </Button>
            <Button
              variant="outline"
              className="mt-2 w-full"
              onClick={() => {
                wishlist.toggle(product.id);
                toast.success(inWishlist ? "Removed from wishlist" : "Added to wishlist");
              }}
            >
              <Heart className={cn("mr-2 h-4 w-4", inWishlist && "fill-brand-price text-brand-price")} />
              {inWishlist ? "In wishlist" : "Add to wishlist"}
            </Button>

            <div className="mt-4 space-y-2 border-t pt-4 text-xs">
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand-success" /> 100% genuine product</div>
              <div className="flex items-center gap-2"><RotateCw className="h-4 w-4 text-brand-link" /> 7-day easy returns</div>
              <div className="flex items-center gap-2"><Truck className="h-4 w-4 text-brand-amber" /> COD available nationwide</div>
            </div>
          </aside>
        </div>

        {/* tabs */}
        <div className="mt-10">
          <Tabs defaultValue="desc">
            <TabsList>
              <TabsTrigger value="desc">Description</TabsTrigger>
              <TabsTrigger value="specs">Specifications</TabsTrigger>
              <TabsTrigger value="reviews">Reviews ({reviews.length})</TabsTrigger>
              <TabsTrigger value="ship">Shipping & Returns</TabsTrigger>
            </TabsList>
            <TabsContent value="desc" className="rounded-xl border bg-card p-5 text-sm leading-relaxed">
              <p>{product.description}</p>
            </TabsContent>
            <TabsContent value="specs">
              <div className="overflow-hidden rounded-xl border bg-card">
                <table className="w-full text-sm">
                  <tbody>
                    {product.specs.map((s, i) => (
                      <tr key={s.label} className={i % 2 ? "bg-muted/30" : ""}>
                        <td className="w-1/3 px-4 py-3 font-semibold">{s.label}</td>
                        <td className="px-4 py-3">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
            <TabsContent value="reviews" id="reviews">
              <div className="grid gap-6 rounded-xl border bg-card p-5 md:grid-cols-[260px_1fr]">
                <div>
                  <div className="text-5xl font-bold">{product.rating}</div>
                  <RatingStars value={product.rating} size={18} />
                  <div className="mt-1 text-sm text-muted-foreground">{formatNumber(product.reviewCount)} global ratings</div>
                  <div className="mt-4 space-y-1">
                    {breakdown.map((count, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs">
                        <span className="w-8">{5 - i}★</span>
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                          <div className="h-full bg-brand-amber" style={{ width: `${reviews.length ? (count / reviews.length) * 100 : 0}%` }} />
                        </div>
                        <span className="w-8 text-right text-muted-foreground">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  {reviews.length === 0 && <div className="text-sm text-muted-foreground">No reviews yet. Be the first!</div>}
                  {reviews.map((r) => (
                    <div key={r.id} className="border-b pb-4 last:border-0">
                      <div className="flex items-center gap-2">
                        <div className="grid h-9 w-9 place-items-center rounded-full bg-muted text-sm font-bold">{r.user[0]}</div>
                        <div>
                          <div className="text-sm font-semibold">{r.user}</div>
                          <div className="text-xs text-muted-foreground">{new Date(r.date).toLocaleDateString("en-PK")}</div>
                        </div>
                      </div>
                      <div className="mt-1.5"><RatingStars value={r.rating} /></div>
                      <div className="mt-1 text-sm font-semibold">{r.title}</div>
                      <p className="text-sm text-muted-foreground">{r.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
            <TabsContent value="ship" className="rounded-xl border bg-card p-5 text-sm">
              <ul className="space-y-2">
                <li>• FREE delivery on orders above Rs 2,000 across Pakistan</li>
                <li>• Standard delivery: 2–4 business days to major cities</li>
                <li>• Cash on Delivery available nationwide</li>
                <li>• 7-day easy returns — no questions asked</li>
              </ul>
            </TabsContent>
          </Tabs>
        </div>

        {similar.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-4 text-xl font-bold sm:text-2xl">Similar products</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {similar.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </SiteLayout>
  );
}
