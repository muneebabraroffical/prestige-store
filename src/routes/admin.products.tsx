import { createFileRoute } from "@tanstack/react-router";
import { useProductStore } from "@/lib/store";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CATEGORIES } from "@/lib/data/seed";
import type { Product } from "@/lib/data/types";
import { formatPKR } from "@/lib/format";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/products")({ component: ProductsAdmin });

const empty = (): Product => ({
  id: "", slug: "", title: "", brand: "", categorySlug: "electronics", price: 0,
  rating: 4.5, reviewCount: 0, images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop"],
  description: "", specs: [], stock: 10, tags: [],
});

function ProductsAdmin() {
  const { products, upsert, remove } = useProductStore();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Product>(empty());
  const [q, setQ] = useState("");

  const filtered = products.filter((p) => p.title.toLowerCase().includes(q.toLowerCase()));

  const save = () => {
    if (!editing.title || !editing.brand || editing.price <= 0) {
      toast.error("Fill title, brand and price"); return;
    }
    const slug = editing.slug || editing.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    upsert({ ...editing, slug, id: editing.id || "p_" + Math.random().toString(36).slice(2, 8) });
    setOpen(false); setEditing(empty());
    toast.success("Product saved");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Input placeholder="Search products..." value={q} onChange={(e) => setQ(e.target.value)} className="max-w-sm" />
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditing(empty())} className="bg-brand-amber text-foreground hover:bg-brand-amber-hover">
              <Plus className="mr-2 h-4 w-4" /> Add product
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-xl">
            <DialogHeader><DialogTitle>{editing.id ? "Edit" : "Add"} product</DialogTitle></DialogHeader>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2"><Label>Title</Label><Input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} /></div>
              <div className="space-y-1.5"><Label>Brand</Label><Input value={editing.brand} onChange={(e) => setEditing({ ...editing, brand: e.target.value })} /></div>
              <div className="space-y-1.5">
                <Label>Category</Label>
                <Select value={editing.categorySlug} onValueChange={(v) => setEditing({ ...editing, categorySlug: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{CATEGORIES.map((c) => <SelectItem key={c.slug} value={c.slug}>{c.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5"><Label>Price (PKR)</Label><Input type="number" value={editing.price} onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })} /></div>
              <div className="space-y-1.5"><Label>Original price</Label><Input type="number" value={editing.originalPrice || ""} onChange={(e) => setEditing({ ...editing, originalPrice: Number(e.target.value) || undefined })} /></div>
              <div className="space-y-1.5"><Label>Stock</Label><Input type="number" value={editing.stock} onChange={(e) => setEditing({ ...editing, stock: Number(e.target.value) })} /></div>
              <div className="space-y-1.5"><Label>Image URL</Label><Input value={editing.images[0]} onChange={(e) => setEditing({ ...editing, images: [e.target.value] })} /></div>
              <div className="space-y-1.5 sm:col-span-2"><Label>Description</Label><Input value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></div>
            </div>
            <Button onClick={save} className="mt-2 bg-brand-amber text-foreground hover:bg-brand-amber-hover">Save</Button>
          </DialogContent>
        </Dialog>
      </div>

      <div className="overflow-hidden rounded-xl border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              <th className="p-3">Product</th><th className="p-3">Category</th><th className="p-3">Price</th><th className="p-3">Stock</th><th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-t">
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <img src={p.images[0]} alt="" className="h-10 w-10 rounded object-cover" />
                    <div><div className="line-clamp-1 max-w-xs font-medium">{p.title}</div><div className="text-xs text-muted-foreground">{p.brand}</div></div>
                  </div>
                </td>
                <td className="p-3 capitalize">{p.categorySlug.replace("-", " ")}</td>
                <td className="p-3 font-semibold">{formatPKR(p.price)}</td>
                <td className="p-3">{p.stock}</td>
                <td className="p-3 text-right">
                  <Button size="sm" variant="ghost" onClick={() => { setEditing(p); setOpen(true); }}><Pencil className="h-4 w-4" /></Button>
                  <Button size="sm" variant="ghost" onClick={() => { remove(p.id); toast.success("Deleted"); }}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
