"use client";

import { useEffect, useState } from "react";
import { Save, Store, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface StoreSettings { store_name: string; store_description: string; store_email: string; store_phone: string; store_address: string; currency: string; tax_rate: string; free_shipping_threshold: string; shipping_flat_rate: string; }

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<StoreSettings>({ store_name: "VaultTCGMarket", store_description: "", store_email: "vaultpokemonn@gmail.com", store_phone: "+1 (385) 201-3024", store_address: "", currency: "USD", tax_rate: "0", free_shipping_threshold: "75", shipping_flat_rate: "5.99" });
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/settings?key=store").then(r => r.json()).then(d => {
      if (d.data) setSettings(d.data);
      setLoading(false);
    });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    await fetch("/api/admin/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: "store", value: settings }) });
    setSaving(false);
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading...</div>;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-black text-gray-900">Store Settings</h1><p className="text-sm text-gray-500">General store configuration</p></div>
        <Button className="bg-[#dc2626] text-white hover:bg-[#b91c1c]" onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />} Save
        </Button>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="mb-4 font-bold text-gray-900">General</h2>
        <div className="space-y-4">
          <div><Label>Store Name</Label><Input value={settings.store_name} onChange={(e) => setSettings({ ...settings, store_name: e.target.value })} /></div>
          <div><Label>Description</Label><Textarea rows={2} value={settings.store_description} onChange={(e) => setSettings({ ...settings, store_description: e.target.value })} /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label>Email</Label><Input type="email" value={settings.store_email} onChange={(e) => setSettings({ ...settings, store_email: e.target.value })} /></div>
            <div><Label>Phone</Label><Input value={settings.store_phone} onChange={(e) => setSettings({ ...settings, store_phone: e.target.value })} /></div>
          </div>
          <div><Label>Address</Label><Input value={settings.store_address} onChange={(e) => setSettings({ ...settings, store_address: e.target.value })} /></div>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="mb-4 font-bold text-gray-900">Shipping & Tax</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div><Label>Currency</Label><Input value={settings.currency} onChange={(e) => setSettings({ ...settings, currency: e.target.value })} /></div>
          <div><Label>Free Shipping Threshold ($)</Label><Input type="number" step="0.01" value={settings.free_shipping_threshold} onChange={(e) => setSettings({ ...settings, free_shipping_threshold: e.target.value })} /></div>
          <div><Label>Flat Rate Shipping ($)</Label><Input type="number" step="0.01" value={settings.shipping_flat_rate} onChange={(e) => setSettings({ ...settings, shipping_flat_rate: e.target.value })} /></div>
        </div>
        <div className="mt-4 max-w-xs"><Label>Tax Rate (%)</Label><Input type="number" step="0.01" value={settings.tax_rate} onChange={(e) => setSettings({ ...settings, tax_rate: e.target.value })} /></div>
      </div>
    </div>
  );
}
