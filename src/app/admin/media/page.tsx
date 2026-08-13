"use client";

import { useEffect, useState, useRef } from "react";
import { Upload, Search, Trash2, Image, Loader2, Grid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface MediaItem { id: string; url: string; name: string; alt_text: string; mime_type: string; file_size: number; folder: string; created_at: string; }

export default function AdminMediaPage() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [view, setView] = useState<"grid" | "list">("grid");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchMedia = () => {
    setLoading(true);
    const params = new URLSearchParams({ ...(search && { search }) });
    fetch(`/api/admin/media?${params}`).then(r => r.json()).then(d => { setMedia(d.data || []); setLoading(false); });
  };

  useEffect(() => { fetchMedia(); }, [search]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    setUploading(true);
    for (const file of Array.from(files)) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "media");
      try { await fetch("/api/admin/upload", { method: "POST", body: formData }); } catch (err) { console.error(err); }
    }
    setUploading(false); fetchMedia();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this file?")) return;
    await fetch(`/api/admin/media/${id}`, { method: "DELETE" });
    if (selectedId === id) setSelectedId(null);
    fetchMedia();
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1048576).toFixed(1)} MB`;
  };

  const selectedItem = media.find(m => m.id === selectedId);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-black text-gray-900">Media Library</h1><p className="text-sm text-gray-500">{media.length} files</p></div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setView(view === "grid" ? "list" : "grid")}>
            {view === "grid" ? <List className="h-4 w-4" /> : <Grid className="h-4 w-4" />}
          </Button>
          <Button className="bg-[#dc2626] text-white hover:bg-[#b91c1c]" onClick={() => fileInputRef.current?.click()} disabled={uploading}>
            {uploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />} Upload
          </Button>
          <input ref={fileInputRef} type="file" multiple accept="image/*" className="hidden" onChange={handleUpload} />
        </div>
      </div>

      <div className="relative max-w-md"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" /><Input placeholder="Search files..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} /></div>

      <div className="flex gap-6">
        <div className={`flex-1 ${view === "grid" ? "grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6" : "space-y-2"}`}>
          {loading ? <div className="p-8 text-center text-gray-500 col-span-full">Loading...</div> : media.length === 0 ? (
            <div className="col-span-full p-12 text-center"><Image className="mx-auto h-12 w-12 text-gray-300" /><h3 className="mt-3 text-sm font-semibold text-gray-900">No files</h3><p className="mt-1 text-sm text-gray-500">Upload images to get started.</p></div>
          ) : view === "grid" ? (
            media.map((item) => (
              <div key={item.id} onClick={() => setSelectedId(item.id)} className={`group relative aspect-square cursor-pointer overflow-hidden rounded-lg border-2 bg-gray-50 transition-all ${selectedId === item.id ? "border-[#dc2626] ring-2 ring-[#dc2626]/20" : "border-gray-200 hover:border-gray-300"}`}>
                <img src={item.url} alt={item.alt_text || item.name} className="h-full w-full object-contain p-2" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-2 opacity-0 transition-opacity group-hover:opacity-100">
                  <p className="text-[10px] font-medium text-white truncate">{item.name}</p>
                </div>
              </div>
            ))
          ) : (
            media.map((item) => (
              <div key={item.id} onClick={() => setSelectedId(item.id)} className={`flex items-center gap-3 rounded-lg border p-2 cursor-pointer transition-all ${selectedId === item.id ? "border-[#dc2626] bg-[#dc2626]/5" : "border-gray-200 hover:bg-gray-50"}`}>
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded bg-gray-100"><img src={item.url} alt="" className="h-full w-full object-contain" /></div>
                <div className="flex-1 min-w-0"><p className="text-sm font-medium text-gray-900 truncate">{item.name}</p><p className="text-xs text-gray-400">{formatSize(item.file_size)} · {item.mime_type}</p></div>
              </div>
            ))
          )}
        </div>

        {selectedItem && (
          <div className="w-72 shrink-0 rounded-xl border border-gray-200 bg-white p-4">
            <div className="aspect-square overflow-hidden rounded-lg bg-gray-50 mb-4"><img src={selectedItem.url} alt={selectedItem.alt_text || selectedItem.name} className="h-full w-full object-contain" /></div>
            <div className="space-y-2 text-sm">
              <div><span className="text-gray-500">Name:</span> <span className="font-medium text-gray-900 ml-2">{selectedItem.name}</span></div>
              <div><span className="text-gray-500">Size:</span> <span className="ml-2">{formatSize(selectedItem.file_size)}</span></div>
              <div><span className="text-gray-500">Type:</span> <span className="ml-2">{selectedItem.mime_type}</span></div>
              <div><span className="text-gray-500">Folder:</span> <span className="ml-2">{selectedItem.folder || "root"}</span></div>
              <div><span className="text-gray-500">Added:</span> <span className="ml-2">{new Date(selectedItem.created_at).toLocaleDateString()}</span></div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button variant="outline" size="sm" className="flex-1" onClick={() => navigator.clipboard.writeText(selectedItem.url)}>Copy URL</Button>
              <Button variant="destructive" size="sm" onClick={() => handleDelete(selectedItem.id)}><Trash2 className="h-4 w-4" /></Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
