"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

interface Order { id: string; order_number: string; status: string; total: number; subtotal: number; tax: number; shipping_cost: number; created_at: string; notes: string; shipping_address: any; profiles: { full_name: string; email: string; phone: string } | null; items: { id: string; product_name: string; quantity: number; unit_price: number; total: number }[]; }

const STATUSES = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled", "refunded"];

export default function AdminOrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = params.id as string;
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    fetch(`/api/admin/orders/${orderId}`).then(r => r.json()).then(d => {
      if (d.data) { setOrder(d.data); setStatus(d.data.status); setNotes(d.data.notes || ""); }
      setLoading(false);
    });
  }, [orderId]);

  const handleSave = async () => {
    setSaving(true);
    await fetch(`/api/admin/orders/${orderId}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status, notes }) });
    setSaving(false);
    router.refresh();
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading...</div>;
  if (!order) return <div className="p-8 text-center text-gray-500">Order not found</div>;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/admin/orders" className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"><ArrowLeft className="h-5 w-5" /></Link>
          <h1 className="text-2xl font-black text-gray-900">Order #{order.order_number}</h1>
        </div>
        <Button className="bg-[#dc2626] text-white hover:bg-[#b91c1c]" onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />} Save
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-bold text-gray-900">Items</h2>
            <div className="divide-y divide-gray-100">
              {order.items?.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-3">
                  <div><p className="text-sm font-semibold text-gray-900">{item.product_name}</p><p className="text-xs text-gray-400">Qty: {item.quantity}</p></div>
                  <p className="text-sm font-semibold text-gray-900">{formatPrice(item.total)}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-gray-100 pt-4 space-y-2">
              <div className="flex justify-between text-sm"><span className="text-gray-500">Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-gray-500">Shipping</span><span>{formatPrice(order.shipping_cost)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-gray-500">Tax</span><span>{formatPrice(order.tax)}</span></div>
              <div className="flex justify-between text-base font-bold border-t border-gray-100 pt-2"><span>Total</span><span>{formatPrice(order.total)}</span></div>
            </div>
          </div>

          {order.shipping_address && (
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="mb-3 font-bold text-gray-900">Shipping Address</h2>
              <p className="text-sm text-gray-600">{order.shipping_address.line1}</p>
              {order.shipping_address.line2 && <p className="text-sm text-gray-600">{order.shipping_address.line2}</p>}
              <p className="text-sm text-gray-600">{order.shipping_address.city}, {order.shipping_address.state} {order.shipping_address.postal_code}</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-bold text-gray-900">Customer</h2>
            <p className="text-sm font-semibold text-gray-900">{order.profiles?.full_name || "Guest"}</p>
            <p className="text-xs text-gray-400">{order.profiles?.email}</p>
            {order.profiles?.phone && <p className="text-xs text-gray-400">{order.profiles.phone}</p>}
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-bold text-gray-900">Status</h2>
            <select className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" value={status} onChange={(e) => setStatus(e.target.value)}>
              {STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
            </select>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-bold text-gray-900">Notes</h2>
            <textarea className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Internal notes..." />
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-2 font-bold text-gray-900">Date</h2>
            <p className="text-sm text-gray-600">{new Date(order.created_at).toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
