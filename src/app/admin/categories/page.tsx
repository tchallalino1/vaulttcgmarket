"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Search, Pencil, Trash2, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Category { id: string; name: string; slug: string; description: string; image_url: string; product_count?: number; sort_order: number; }

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", slug: "", description: "", image_url: "", sort_order: "0" });

  const fetchCategories = () => {
    setLoading(true);
    fetch("/api/admin/categories?limit=100").then(r => r.json()).then(d => { setCategories(d.data || []); setLoading(false); });
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleSubmit = async () => {
    const payload = { ...form, sort_order: parseInt(form.sort_order) || 0 };
    if (editingId) {
      await fetch(`/api/admin/categories/${editingId}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    } else {
      await fetch("/api/admin/categories", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    }
    setShowForm(false); setEditingId(null); setForm({ name: "", slug: "", description: "", image_url: "", sort_order: "0" }); fetchCategories();
  };

  const handleEdit = (cat: Category) => {
    setForm({ name: cat.name, slug: cat.slug, description: cat.description || "", image_url: cat.image_url || "", sort_order: cat.sort_order?.toString() || "0" });
    setEditingId(cat.id); setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this category?")) return;
    await fetch(`/api/admin/categories/${id}`, { method: "DELETE" }); fetchCategories();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Categories</h1>
          <p className="text-sm text-gray-500">{categories.length} categories</p>
        </div>
        <Button className="bg-[#dc2626] text-white hover:bg-[#b91c1c]" onClick={() => { setShowForm(true); setEditingId(null); setForm({ name: "", slug: "", description: "", image_url: "", sort_order: "0" }); }}>
          <Plus className="mr-2 h-4 w-4" /> Add Category
        </Button>
      </div>

      {showForm && (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="mb-4 font-bold text-gray-900">{editingId ? "Edit Category" : "New Category"}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="text-sm font-medium text-gray-700">Name</label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><label className="text-sm font-medium text-gray-700">Slug</label><Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="auto-generated" /></div>
            <div className="sm:col-span-2"><label className="text-sm font-medium text-gray-700">Description</label><Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            <div><label className="text-sm font-medium text-gray-700">Image URL</label><Input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} /></div>
            <div><label className="text-sm font-medium text-gray-700">Sort Order</label><Input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: e.target.value })} /></div>
          </div>
          <div className="mt-4 flex gap-2">
            <Button className="bg-[#dc2626] text-white" onClick={handleSubmit}>{editingId ? "Update" : "Create"}</Button>
            <Button variant="outline" onClick={() => { setShowForm(false); setEditingId(null); }}>Cancel</Button>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
        {loading ? <div className="p-8 text-center text-gray-500">Loading...</div> : (
          <table className="w-full">
            <thead><tr className="border-b border-gray-100 bg-gray-50 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
              <th className="px-4 py-3 w-8"></th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Slug</th><th className="px-4 py-3">Products</th><th className="px-4 py-3">Order</th><th className="px-4 py-3">Actions</th>
            </tr></thead>
            <tbody className="divide-y divide-gray-100">
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3"><GripVertical className="h-4 w-4 text-gray-300" /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-gray-100">{cat.image_url ? <img src={cat.image_url} alt="" className="h-full w-full object-cover" /> : <div className="flex h-full w-full items-center justify-center text-lg">📁</div>}</div>
                      <div><p className="text-sm font-semibold text-gray-900">{cat.name}</p>{cat.description && <p className="text-xs text-gray-400 line-clamp-1">{cat.description}</p>}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500">{cat.slug}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{cat.product_count ?? 0}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{cat.sort_order}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => handleEdit(cat)} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600"><Pencil className="h-4 w-4" /></button>
                      <button onClick={() => handleDelete(cat.id)} className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
