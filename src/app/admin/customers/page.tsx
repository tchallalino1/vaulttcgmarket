"use client";

import { useEffect, useState } from "react";
import { Search, Users, Mail, Phone, ShoppingBag, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatPrice } from "@/lib/utils";

interface Customer { id: string; full_name: string; email: string; phone: string; created_at: string; order_count?: number; total_spent?: number; }

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const fetchCustomers = () => {
    setLoading(true);
    const params = new URLSearchParams({ page: page.toString(), limit: "20", ...(search && { search }) });
    fetch(`/api/admin/customers?${params}`).then(r => r.json()).then(d => { setCustomers(d.data || []); setTotal(d.total || 0); setLoading(false); });
  };

  useEffect(() => { fetchCustomers(); }, [page, search]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Customers</h1>
        <p className="text-sm text-gray-500">{total} customers total</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <Input placeholder="Search customers..." className="pl-10" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
      </div>

      <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
        {loading ? <div className="p-8 text-center text-gray-500">Loading...</div> : customers.length === 0 ? (
          <div className="p-12 text-center"><Users className="mx-auto h-12 w-12 text-gray-300" /><h3 className="mt-3 text-sm font-semibold text-gray-900">No customers</h3></div>
        ) : (
          <table className="w-full">
            <thead><tr className="border-b border-gray-100 bg-gray-50 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
              <th className="px-4 py-3">Customer</th><th className="px-4 py-3">Contact</th><th className="px-4 py-3">Orders</th><th className="px-4 py-3">Spent</th><th className="px-4 py-3">Joined</th>
            </tr></thead>
            <tbody className="divide-y divide-gray-100">
              {customers.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#dc2626]/10 text-sm font-bold text-[#dc2626]">{(c.full_name || c.email || "?")[0].toUpperCase()}</div>
                      <div><p className="text-sm font-semibold text-gray-900">{c.full_name || "Guest"}</p><p className="text-xs text-gray-400">ID: {c.id.slice(0, 8)}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col gap-0.5">
                      {c.email && <span className="flex items-center gap-1 text-xs text-gray-500"><Mail className="h-3 w-3" />{c.email}</span>}
                      {c.phone && <span className="flex items-center gap-1 text-xs text-gray-500"><Phone className="h-3 w-3" />{c.phone}</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{c.order_count ?? 0}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-gray-900">{formatPrice(c.total_spent || 0)}</td>
                  <td className="px-4 py-3 text-xs text-gray-500">{new Date(c.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {total > 20 && (
          <div className="flex items-center justify-between border-t border-gray-100 px-4 py-3">
            <p className="text-sm text-gray-500">Showing {(page - 1) * 20 + 1} to {Math.min(page * 20, total)}</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}><ChevronLeft className="h-4 w-4" /></Button>
              <Button variant="outline" size="sm" disabled={page * 20 >= total} onClick={() => setPage(page + 1)}><ChevronRight className="h-4 w-4" /></Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
