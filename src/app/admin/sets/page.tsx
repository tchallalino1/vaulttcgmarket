"use client";

import { useEffect, useState } from "react";
import { Plus, Search, Pencil, Trash2, BookOpen, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface PokemonSet { id: string; name: string; code: string; series: string; total_cards: number; release_date: string; image_url: string; }

export default function AdminSetsPage() {
  const [sets, setSets] = useState<PokemonSet[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: "", code: "", series: "", total_cards: "", release_date: "", image_url: "" });

  const fetchSets = () => {
    setLoading(true);
    const params = new URLSearchParams({ page: page.toString(), limit: "20", ...(search && { search }) });
    fetch(`/api/admin/sets?${params}`).then(r => r.json()).then(d => { setSets(d.data || []); setTotal(d.total || 0); setLoading(false); });
  };

  useEffect(() => { fetchSets(); }, [page, search]);

  const handleSubmit = async () => {
    setSaving(true);
    const payload = { ...form, total_cards: parseInt(form.total_cards) || 0 };
    if (editingId) {
      await fetch(`/api/admin/sets/${editingId}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    } else {
      await fetch("/api/admin/sets", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    }
    setShowForm(false); setEditingId(null); fetchSets(); setSaving(false);
  };

  const handleEdit = (s: PokemonSet) => {
    setForm({ name: s.name, code: s.code, series: s.series || "", total_cards: s.total_cards?.toString() || "", release_date: s.release_date?.split("T")[0] || "", image_url: s.image_url || "" });
    setEditingId(s.id); setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this set?")) return;
    await fetch(`/api/admin/sets/${id}`, { method: "DELETE" }); fetchSets();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-black text-gray-900">Sets</h1><p className="text-sm text-gray-500">{total} sets</p></div>
        <Button className="bg-[#dc2626] text-white hover:bg-[#b91c1c]" onClick={() => { setShowForm(true); setEditingId(null); setForm({ name: "", code: "", series: "", total_cards: "", release_date: "", image_url: "" }); }}>
          <Plus className="mr-2 h-4 w-4" /> Add Set
        </Button>
      </div>

      <div className="relative max-w-md"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" /><Input placeholder="Search sets..." className="pl-10" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} /></div>

      {showForm && (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="mb-4 font-bold text-gray-900">{editingId ? "Edit Set" : "New Set"}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label>Name *</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><Label>Code *</Label><Input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} placeholder="sv3pt5" /></div>
            <div><Label>Series</Label><Input value={form.series} onChange={(e) => setForm({ ...form, series: e.target.value })} placeholder="Scarlet & Violet" /></div>
            <div><Label>Total Cards</Label><Input type="number" value={form.total_cards} onChange={(e) => setForm({ ...form, total_cards: e.target.value })} /></div>
            <div><Label>Release Date</Label><Input type="date" value={form.release_date} onChange={(e) => setForm({ ...form, release_date: e.target.value })} /></div>
            <div><Label>Image URL</Label><Input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} /></div>
          </div>
          <div className="mt-4 flex gap-2">
            <Button className="bg-[#dc2626] text-white" onClick={handleSubmit} disabled={saving}>{saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}{editingId ? "Update" : "Create"}</Button>
            <Button variant="outline" onClick={() => { setShowForm(false); setEditingId(null); }}>Cancel</Button>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
        {loading ? <div className="p-8 text-center text-gray-500">Loading...</div> : sets.length === 0 ? (
          <div className="p-12 text-center"><BookOpen className="mx-auto h-12 w-12 text-gray-300" /><h3 className="mt-3 text-sm font-semibold text-gray-900">No sets</h3></div>
        ) : (
          <table className="w-full">
            <thead><tr className="border-b border-gray-100 bg-gray-50 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
              <th className="px-4 py-3">Set</th><th className="px-4 py-3">Code</th><th className="px-4 py-3">Series</th><th className="px-4 py-3">Cards</th><th className="px-4 py-3">Released</th><th className="px-4 py-3">Actions</th>
            </tr></thead>
            <tbody className="divide-y divide-gray-100">
              {sets.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 shrink-0 overflow-hidden rounded bg-gray-100">{s.image_url ? <img src={s.image_url} alt="" className="h-full w-full object-contain" /> : <div className="flex h-full w-full items-center justify-center text-xs">📦</div>}</div>
                      <span className="text-sm font-semibold text-gray-900">{s.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs font-mono text-gray-500">{s.code}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{s.series || "-"}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{s.total_cards || "-"}</td>
                  <td className="px-4 py-3 text-xs text-gray-500">{s.release_date ? new Date(s.release_date).toLocaleDateString() : "-"}</td>
                  <td className="px-4 py-3"><div className="flex gap-1"><button onClick={() => handleEdit(s)} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100"><Pencil className="h-4 w-4" /></button><button onClick={() => handleDelete(s.id)} className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {total > 20 && (
          <div className="flex items-center justify-between border-t border-gray-100 px-4 py-3">
            <p className="text-sm text-gray-500">Page {page} of {Math.ceil(total / 20)}</p>
            <div className="flex gap-2"><Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</Button><Button variant="outline" size="sm" disabled={page * 20 >= total} onClick={() => setPage(page + 1)}>Next</Button></div>
          </div>
        )}
      </div>
    </div>
  );
}
