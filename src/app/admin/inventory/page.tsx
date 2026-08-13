"use client";

import { useEffect, useState } from "react";
import { Search, AlertTriangle, Package, Minus, Plus, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatPrice } from "@/lib/utils";

interface InventoryItem { id: string; product_id: string; quantity: number; low_stock_threshold: number; products: { name: string; sku: string; price: number; images: { url: string; is_primary: boolean }[] } | null; }

export default function AdminInventoryPage() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editQty, setEditQty] = useState("0");
  const [saving, setSaving] = useState(false);

  const fetchInventory = () => {
    setLoading(true);
    const params = new URLSearchParams({ ...(search && { search }), ...(filter !== "all" && { filter }) });
    fetch(`/api/admin/inventory?${params}`).then(r => r.json()).then(d => { setItems(d.data || []); setLoading(false); });
  };

  useEffect(() => { fetchInventory(); }, [search, filter]);

  const handleSave = async (id: string) => {
    setSaving(true);
    await fetch(`/api/admin/inventory/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ quantity: parseInt(editQty) || 0 }) });
    setEditingId(null); fetchInventory(); setSaving(false);
  };

  const adjustStock = async (id: string, delta: number) => {
    const item = items.find(i => i.id === id);
    if (!item) return;
    const newQty = Math.max(0, item.quantity + delta);
    await fetch(`/api/admin/inventory/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ quantity: newQty }) });
    fetchInventory();
  };

  const lowStockItems = items.filter(i => i.quantity <= i.low_stock_threshold && i.quantity > 0);
  const outOfStock = items.filter(i => i.quantity === 0);

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-black text-gray-900">Inventory</h1><p className="text-sm text-gray-500">{items.length} products tracked</p></div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between"><span className="text-sm text-gray-500">Total Stock</span><Package className="h-4 w-4 text-gray-400" /></div>
          <p className="mt-1 text-2xl font-black text-gray-900">{items.reduce((sum, i) => sum + i.quantity, 0)}</p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex items-center justify-between"><span className="text-sm text-amber-600">Low Stock</span><AlertTriangle className="h-4 w-4 text-amber-500" /></div>
          <p className="mt-1 text-2xl font-black text-amber-700">{lowStockItems.length}</p>
        </div>
        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <div className="flex items-center justify-between"><span className="text-sm text-red-600">Out of Stock</span><AlertTriangle className="h-4 w-4 text-red-500" /></div>
          <p className="mt-1 text-2xl font-black text-red-700">{outOfStock.length}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" /><Input placeholder="Search products..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
        <select className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option><option value="low">Low Stock</option><option value="out">Out of Stock</option><option value="in">In Stock</option>
        </select>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
        {loading ? <div className="p-8 text-center text-gray-500">Loading...</div> : (
          <table className="w-full">
            <thead><tr className="border-b border-gray-100 bg-gray-50 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
              <th className="px-4 py-3">Product</th><th className="px-4 py-3">SKU</th><th className="px-4 py-3">Stock</th><th className="px-4 py-3">Threshold</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Actions</th>
            </tr></thead>
            <tbody className="divide-y divide-gray-100">
              {items.map((item) => {
                const product = item.products;
                const isLow = item.quantity <= item.low_stock_threshold && item.quantity > 0;
                const isOut = item.quantity === 0;
                return (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 shrink-0 overflow-hidden rounded bg-gray-100">{product?.images?.find(i => i.is_primary)?.url ? <img src={product.images.find(i => i.is_primary)?.url} alt="" className="h-full w-full object-contain" /> : <Package className="mx-auto h-4 w-4 text-gray-300 mt-2" />}</div>
                        <span className="text-sm font-semibold text-gray-900">{product?.name || "Unknown"}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500 font-mono">{product?.sku || "-"}</td>
                    <td className="px-4 py-3">
                      {editingId === item.id ? (
                        <div className="flex items-center gap-1">
                          <Input type="number" className="h-8 w-20" value={editQty} onChange={(e) => setEditQty(e.target.value)} />
                          <Button size="sm" className="h-8 bg-[#dc2626] text-white" onClick={() => handleSave(item.id)} disabled={saving}>
                            {saving ? <Loader2 className="h-3 w-3 animate-spin" /> : "Save"}
                          </Button>
                        </div>
                      ) : (
                        <span className={`text-sm font-bold ${isOut ? "text-red-600" : isLow ? "text-amber-600" : "text-gray-900"}`}>{item.quantity}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">{item.low_stock_threshold}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${isOut ? "bg-red-100 text-red-700" : isLow ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"}`}>
                        {isOut ? "Out of Stock" : isLow ? "Low Stock" : "In Stock"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button onClick={() => adjustStock(item.id, -1)} className="rounded p-1 text-gray-400 hover:bg-gray-100"><Minus className="h-4 w-4" /></button>
                        <button onClick={() => adjustStock(item.id, 1)} className="rounded p-1 text-gray-400 hover:bg-gray-100"><Plus className="h-4 w-4" /></button>
                        <button onClick={() => { setEditingId(item.id); setEditQty(item.quantity.toString()); }} className="rounded px-2 py-1 text-xs text-gray-500 hover:bg-gray-100">Edit</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
