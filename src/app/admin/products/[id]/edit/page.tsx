"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Upload, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Category { id: string; name: string; }
interface PokemonSet { id: string; name: string; }

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<Category[]>([]);
  const [sets, setSets] = useState<PokemonSet[]>([]);
  const [uploading, setUploading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    compare_at_price: "",
    sku: "",
    category_id: "",
    pokemon_set_id: "",
    card_number: "",
    rarity: "",
    condition: "near_mint",
    language: "english",
    status: "draft",
    is_featured: false,
    is_new_arrival: false,
    is_best_seller: false,
    is_on_sale: false,
  });

  const [images, setImages] = useState<{ url: string; alt_text: string; is_primary: boolean }[]>([]);
  const [inventory, setInventory] = useState({ quantity: "0", low_stock_threshold: "5" });

  useEffect(() => {
    Promise.all([
      fetch(`/api/admin/products/${productId}`).then(r => r.json()),
      fetch("/api/admin/categories?limit=100").then(r => r.json()),
      fetch("/api/admin/sets?limit=100").then(r => r.json()),
    ]).then(([productData, catData, setData]) => {
      const p = productData.data;
      if (p) {
        setForm({
          name: p.name || "",
          description: p.description || "",
          price: p.price?.toString() || "",
          compare_at_price: p.compare_at_price?.toString() || "",
          sku: p.sku || "",
          category_id: p.category_id || "",
          pokemon_set_id: p.pokemon_set_id || "",
          card_number: p.card_number || "",
          rarity: p.rarity || "",
          condition: p.condition || "near_mint",
          language: p.language || "english",
          status: p.status || "draft",
          is_featured: p.is_featured || false,
          is_new_arrival: p.is_new_arrival || false,
          is_best_seller: p.is_best_seller || false,
          is_on_sale: p.is_on_sale || false,
        });
        setImages(p.images || []);
        if (p.inventory?.[0]) {
          setInventory({
            quantity: p.inventory[0].quantity?.toString() || "0",
            low_stock_threshold: p.inventory[0].low_stock_threshold?.toString() || "5",
          });
        }
      }
      setCategories(catData.data || []);
      setSets(setData.data || []);
      setLoading(false);
    });
  }, [productId]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    setUploading(true);
    for (const file of Array.from(files)) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "products");
      try {
        const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
        const data = await res.json();
        if (data.url) {
          setImages((prev) => [...prev, { url: data.url, alt_text: form.name, is_primary: prev.length === 0 }]);
        }
      } catch (err) {
        console.error("Upload failed:", err);
      }
    }
    setUploading(false);
  };

  const removeImage = (index: number) => setImages((prev) => prev.filter((_, i) => i !== index));
  const setPrimaryImage = (index: number) => setImages((prev) => prev.map((img, i) => ({ ...img, is_primary: i === index })));

  const handleSubmit = async () => {
    setSaving(true);
    const payload = {
      ...form,
      price: parseFloat(form.price) || 0,
      compare_at_price: form.compare_at_price ? parseFloat(form.compare_at_price) : null,
      images,
      inventory: {
        quantity: parseInt(inventory.quantity) || 0,
        low_stock_threshold: parseInt(inventory.low_stock_threshold) || 5,
      },
    };
    const res = await fetch(`/api/admin/products/${productId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) router.push("/admin/products");
    setSaving(false);
  };

  const updateField = (field: string, value: string | boolean) => setForm((prev) => ({ ...prev, [field]: value }));

  if (loading) return <div className="p-8 text-center text-gray-500">Loading...</div>;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/admin/products" className="rounded-lg p-2 text-gray-400 hover:bg-gray-100">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-2xl font-black text-gray-900">Edit Product</h1>
        </div>
        <Button className="bg-[#dc2626] text-white hover:bg-[#b91c1c]" onClick={handleSubmit} disabled={saving}>
          {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          Save Changes
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-bold text-gray-900">Basic Information</h2>
            <div className="space-y-4">
              <div><Label>Product Name *</Label><Input value={form.name} onChange={(e) => updateField("name", e.target.value)} /></div>
              <div><Label>Description</Label><Textarea rows={4} value={form.description} onChange={(e) => updateField("description", e.target.value)} /></div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-bold text-gray-900">Pricing</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label>Price *</Label><Input type="number" step="0.01" value={form.price} onChange={(e) => updateField("price", e.target.value)} /></div>
              <div><Label>Compare at Price</Label><Input type="number" step="0.01" value={form.compare_at_price} onChange={(e) => updateField("compare_at_price", e.target.value)} /></div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-bold text-gray-900">Inventory</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label>Quantity</Label><Input type="number" value={inventory.quantity} onChange={(e) => setInventory({ ...inventory, quantity: e.target.value })} /></div>
              <div><Label>Low Stock Threshold</Label><Input type="number" value={inventory.low_stock_threshold} onChange={(e) => setInventory({ ...inventory, low_stock_threshold: e.target.value })} /></div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-bold text-gray-900">Images</h2>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
              {images.map((img, index) => (
                <div key={index} className={`group relative aspect-square overflow-hidden rounded-lg border-2 ${img.is_primary ? "border-[#dc2626]" : "border-gray-200"}`}>
                  <img src={img.url} alt={img.alt_text} className="h-full w-full object-contain bg-gray-50" />
                  <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/40">
                    {!img.is_primary && <button onClick={() => setPrimaryImage(index)} className="absolute bottom-1 left-1 rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-gray-700 opacity-0 transition-opacity group-hover:opacity-100">Primary</button>}
                    <button onClick={() => removeImage(index)} className="absolute right-1 top-1 rounded-full bg-white p-0.5 opacity-0 transition-opacity group-hover:opacity-100"><X className="h-3 w-3 text-gray-600" /></button>
                  </div>
                  {img.is_primary && <span className="absolute left-1 top-1 rounded bg-[#dc2626] px-1.5 py-0.5 text-[9px] font-bold text-white">PRIMARY</span>}
                </div>
              ))}
              <label className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:border-[#dc2626]">
                {uploading ? <Loader2 className="h-6 w-6 animate-spin text-gray-400" /> : <><Upload className="h-6 w-6 text-gray-400" /><span className="mt-1 text-[10px] font-semibold text-gray-500">Upload</span></>}
                <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-bold text-gray-900">Status</h2>
            <select className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" value={form.status} onChange={(e) => updateField("status", e.target.value)}>
              <option value="draft">Draft</option>
              <option value="active">Published</option>
              <option value="archived">Hidden</option>
            </select>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-bold text-gray-900">Organization</h2>
            <div className="space-y-4">
              <div><Label>Category</Label><select className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" value={form.category_id} onChange={(e) => updateField("category_id", e.target.value)}><option value="">Select</option>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
              <div><Label>Pokemon Set</Label><select className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" value={form.pokemon_set_id} onChange={(e) => updateField("pokemon_set_id", e.target.value)}><option value="">Select</option>{sets.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
              <div><Label>Card Number</Label><Input value={form.card_number} onChange={(e) => updateField("card_number", e.target.value)} /></div>
              <div><Label>Rarity</Label><select className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" value={form.rarity} onChange={(e) => updateField("rarity", e.target.value)}><option value="">Select</option><option value="common">Common</option><option value="uncommon">Uncommon</option><option value="rare">Rare</option><option value="holo_rare">Holo Rare</option><option value="ultra_rare">Ultra Rare</option><option value="secret_rare">Secret Rare</option></select></div>
              <div><Label>Condition</Label><select className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" value={form.condition} onChange={(e) => updateField("condition", e.target.value)}><option value="near_mint">Near Mint</option><option value="lightly_played">Lightly Played</option><option value="moderately_played">Moderately Played</option><option value="heavily_played">Heavily Played</option><option value="damaged">Damaged</option><option value="sealed">Sealed</option></select></div>
              <div><Label>Language</Label><select className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" value={form.language} onChange={(e) => updateField("language", e.target.value)}><option value="english">English</option><option value="japanese">Japanese</option><option value="korean">Korean</option></select></div>
              <div><Label>SKU</Label><Input value={form.sku} onChange={(e) => updateField("sku", e.target.value)} /></div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-bold text-gray-900">Visibility</h2>
            <div className="space-y-3">
              {[{ key: "is_featured", label: "Featured" }, { key: "is_new_arrival", label: "New Arrival" }, { key: "is_best_seller", label: "Best Seller" }, { key: "is_on_sale", label: "On Sale" }].map(({ key, label }) => (
                <label key={key} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={(form as any)[key]} onChange={(e) => updateField(key, e.target.checked)} className="h-4 w-4 rounded border-gray-300" />
                  <span className="text-sm text-gray-700">{label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
