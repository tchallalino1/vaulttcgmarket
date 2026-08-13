"use client";

import { useEffect, useState } from "react";
import { Plus, Search, Pencil, Trash2, Tag, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatPrice } from "@/lib/utils";

interface Coupon { id: string; code: string; description: string; discount_type: string; discount_value: number; minimum_order: number; maximum_uses: number; used_count: number; expires_at: string; is_active: boolean; }

export default function AdminPromotionsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ code: "", description: "", discount_type: "percentage", discount_value: "", minimum_order: "", maximum_uses: "", expires_at: "", is_active: true });

  const fetchCoupons = () => {
    setLoading(true);
    fetch("/api/admin/coupons").then(r => r.json()).then(d => { setCoupons(d.data || []); setLoading(false); });
  };

  useEffect(() => { fetchCoupons(); }, []);

  const handleSubmit = async () => {
    setSaving(true);
    const payload = { ...form, discount_value: parseFloat(form.discount_value) || 0, minimum_order: parseFloat(form.minimum_order) || 0, maximum_uses: parseInt(form.maximum_uses) || 0 };
    if (editingId) {
      await fetch(`/api/admin/coupons/${editingId}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    } else {
      await fetch("/api/admin/coupons", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    }
    setShowForm(false); setEditingId(null); fetchCoupons(); setSaving(false);
  };

  const handleEdit = (c: Coupon) => {
    setForm({ code: c.code, description: c.description || "", discount_type: c.discount_type, discount_value: c.discount_value.toString(), minimum_order: c.minimum_order?.toString() || "", maximum_uses: c.maximum_uses?.toString() || "", expires_at: c.expires_at?.split("T")[0] || "", is_active: c.is_active });
    setEditingId(c.id); setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this coupon?")) return;
    await fetch(`/api/admin/coupons/${id}`, { method: "DELETE" }); fetchCoupons();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-black text-gray-900">Promotions</h1><p className="text-sm text-gray-500">{coupons.length} coupons</p></div>
        <Button className="bg-[#dc2626] text-white hover:bg-[#b91c1c]" onClick={() => { setShowForm(true); setEditingId(null); setForm({ code: "", description: "", discount_type: "percentage", discount_value: "", minimum_order: "", maximum_uses: "", expires_at: "", is_active: true }); }}>
          <Plus className="mr-2 h-4 w-4" /> Add Coupon
        </Button>
      </div>

      {showForm && (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="mb-4 font-bold text-gray-900">{editingId ? "Edit Coupon" : "New Coupon"}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label>Code *</Label><Input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} placeholder="SAVE10" /></div>
            <div><Label>Discount Type</Label><select className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" value={form.discount_type} onChange={(e) => setForm({ ...form, discount_type: e.target.value })}><option value="percentage">Percentage</option><option value="fixed">Fixed Amount</option></select></div>
            <div><Label>Discount Value *</Label><Input type="number" step="0.01" value={form.discount_value} onChange={(e) => setForm({ ...form, discount_value: e.target.value })} placeholder="10" /></div>
            <div><Label>Minimum Order</Label><Input type="number" step="0.01" value={form.minimum_order} onChange={(e) => setForm({ ...form, minimum_order: e.target.value })} placeholder="0" /></div>
            <div><Label>Max Uses</Label><Input type="number" value={form.maximum_uses} onChange={(e) => setForm({ ...form, maximum_uses: e.target.value })} placeholder="0 = unlimited" /></div>
            <div><Label>Expires</Label><Input type="date" value={form.expires_at} onChange={(e) => setForm({ ...form, expires_at: e.target.value })} /></div>
            <div className="sm:col-span-2"><Label>Description</Label><Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="10% off all orders" /></div>
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} className="h-4 w-4 rounded border-gray-300" /><span className="text-sm text-gray-700">Active</span></label>
          </div>
          <div className="mt-4 flex gap-2">
            <Button className="bg-[#dc2626] text-white" onClick={handleSubmit} disabled={saving}>{saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}{editingId ? "Update" : "Create"}</Button>
            <Button variant="outline" onClick={() => { setShowForm(false); setEditingId(null); }}>Cancel</Button>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
        {loading ? <div className="p-8 text-center text-gray-500">Loading...</div> : coupons.length === 0 ? (
          <div className="p-12 text-center"><Tag className="mx-auto h-12 w-12 text-gray-300" /><h3 className="mt-3 text-sm font-semibold text-gray-900">No coupons</h3></div>
        ) : (
          <table className="w-full">
            <thead><tr className="border-b border-gray-100 bg-gray-50 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
              <th className="px-4 py-3">Code</th><th className="px-4 py-3">Discount</th><th className="px-4 py-3">Min Order</th><th className="px-4 py-3">Usage</th><th className="px-4 py-3">Expires</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Actions</th>
            </tr></thead>
            <tbody className="divide-y divide-gray-100">
              {coupons.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3"><p className="text-sm font-bold text-gray-900 font-mono">{c.code}</p>{c.description && <p className="text-xs text-gray-400">{c.description}</p>}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-gray-900">{c.discount_type === "percentage" ? `${c.discount_value}%` : formatPrice(c.discount_value)}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{c.minimum_order > 0 ? formatPrice(c.minimum_order) : "-"}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{c.used_count}/{c.maximum_uses || "∞"}</td>
                  <td className="px-4 py-3 text-xs text-gray-500">{c.expires_at ? new Date(c.expires_at).toLocaleDateString() : "Never"}</td>
                  <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${c.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>{c.is_active ? "Active" : "Inactive"}</span></td>
                  <td className="px-4 py-3"><div className="flex gap-1"><button onClick={() => handleEdit(c)} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100"><Pencil className="h-4 w-4" /></button><button onClick={() => handleDelete(c.id)} className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
