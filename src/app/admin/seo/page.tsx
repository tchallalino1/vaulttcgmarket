"use client";

import { useEffect, useState } from "react";
import { Save, Globe, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface SeoSettings { meta_title: string; meta_description: string; og_title: string; og_description: string; og_image: string; canonical_url: string; robots: string; }

export default function AdminSeoPage() {
  const [settings, setSettings] = useState<SeoSettings>({ meta_title: "", meta_description: "", og_title: "", og_description: "", og_image: "", canonical_url: "", robots: "index, follow" });
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/settings?key=seo").then(r => r.json()).then(d => {
      if (d.data) setSettings(d.data);
      setLoading(false);
    });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    await fetch("/api/admin/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: "seo", value: settings }) });
    setSaving(false);
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading...</div>;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-black text-gray-900">SEO Settings</h1><p className="text-sm text-gray-500">Manage search engine optimization defaults</p></div>
        <Button className="bg-[#dc2626] text-white hover:bg-[#b91c1c]" onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />} Save
        </Button>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="mb-4 font-bold text-gray-900">Global Meta Tags</h2>
        <div className="space-y-4">
          <div><Label>Meta Title</Label><Input value={settings.meta_title} onChange={(e) => setSettings({ ...settings, meta_title: e.target.value })} placeholder="VaultTCGMarket - Pokemon Cards" /><p className="mt-1 text-xs text-gray-400">{settings.meta_title.length}/60 characters</p></div>
          <div><Label>Meta Description</Label><Textarea rows={3} value={settings.meta_description} onChange={(e) => setSettings({ ...settings, meta_description: e.target.value })} placeholder="Your trusted marketplace for Pokemon TCG" /><p className="mt-1 text-xs text-gray-400">{settings.meta_description.length}/160 characters</p></div>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="mb-4 font-bold text-gray-900">Open Graph (Social)</h2>
        <div className="space-y-4">
          <div><Label>OG Title</Label><Input value={settings.og_title} onChange={(e) => setSettings({ ...settings, og_title: e.target.value })} /></div>
          <div><Label>OG Description</Label><Textarea rows={2} value={settings.og_description} onChange={(e) => setSettings({ ...settings, og_description: e.target.value })} /></div>
          <div><Label>OG Image URL</Label><Input value={settings.og_image} onChange={(e) => setSettings({ ...settings, og_image: e.target.value })} placeholder="https://..." /></div>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="mb-4 font-bold text-gray-900">Advanced</h2>
        <div className="space-y-4">
          <div><Label>Canonical URL</Label><Input value={settings.canonical_url} onChange={(e) => setSettings({ ...settings, canonical_url: e.target.value })} placeholder="https://vaulttcgmarket.com" /></div>
          <div><Label>Robots</Label><Input value={settings.robots} onChange={(e) => setSettings({ ...settings, robots: e.target.value })} /></div>
        </div>
      </div>
    </div>
  );
}
