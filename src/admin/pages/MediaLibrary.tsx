import React, { useState, useEffect } from 'react';
import { Upload, Trash2, Copy, Check, Image as ImageIcon, Film } from 'lucide-react';
import { adminApi } from '../services/api';

export const MediaLibrary: React.FC = () => {
  const [mediaList, setMediaList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [altText, setAltText] = useState('');

  useEffect(() => {
    loadMedia();
  }, []);

  const loadMedia = async () => {
    setLoading(true);
    try {
      const res = await adminApi.get('/api/admin/media');
      if (res.success) setMediaList(res.data);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-xs text-brandMuted font-mono">Loading media assets...</div>;
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];

    setUploading(true);
    try {
      await adminApi.uploadMedia(file, altText || file.name);
      setAltText('');
      loadMedia();
    } catch (err: any) {
      alert(err.message || 'Media upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Permanently delete media file "${name}"?`)) return;

    try {
      await adminApi.delete(`/api/admin/media/${id}`);
      loadMedia();
    } catch (err: any) {
      alert(err.message || 'Failed to delete media asset.');
    }
  };

  const copyToClipboard = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 border border-burgundy/15 shadow-sm">
        <div>
          <h2 className="font-display text-xl text-brandDark">Media Library & Asset Management</h2>
          <p className="text-xs text-brandMuted">
            Upload high-resolution photography and project walk-throughs. Supported formats: JPEG, PNG, WebP, AVIF, MP4.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="cursor-pointer px-5 py-2.5 bg-burgundy hover:bg-burgundy-dark text-beige text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-sm transition-colors">
            <Upload className="w-4 h-4" />
            <span>{uploading ? 'Uploading...' : 'Upload Media File'}</span>
            <input
              type="file"
              onChange={handleFileUpload}
              disabled={uploading}
              accept="image/*,video/mp4"
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {mediaList.length === 0 ? (
          <div className="col-span-full bg-white p-12 text-center border border-burgundy/15 text-brandMuted text-xs">
            <ImageIcon className="w-8 h-8 mx-auto text-burgundy/40 mb-2" />
            <p>No uploaded media files found in library.</p>
            <p className="mt-1">Click "Upload Media File" above to add local photographs or video walk-throughs.</p>
          </div>
        ) : (
          mediaList.map((m) => (
            <div key={m.id} className="group bg-white border border-burgundy/15 shadow-sm overflow-hidden flex flex-col justify-between">
              <div className="relative aspect-square bg-brandCharcoal/10 overflow-hidden flex items-center justify-center">
                {m.mime_type.startsWith('video/') ? (
                  <div className="flex flex-col items-center justify-center text-burgundy">
                    <Film className="w-8 h-8 mb-1" />
                    <span className="text-[10px] font-mono uppercase">MP4 Video</span>
                  </div>
                ) : (
                  <img src={m.url} alt={m.alt_text} className="w-full h-full object-cover" />
                )}

                <div className="absolute inset-0 bg-brandCharcoal/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                  <button
                    onClick={() => copyToClipboard(m.url, m.id)}
                    className="p-2 bg-white text-brandDark hover:text-burgundy rounded-full shadow-md"
                    title="Copy URL"
                  >
                    {copiedId === m.id ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => handleDelete(m.id, m.original_name)}
                    className="p-2 bg-red-600 text-white hover:bg-red-700 rounded-full shadow-md"
                    title="Delete File"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-2.5 bg-white border-t border-burgundy/10 text-[11px]">
                <p className="font-semibold text-brandDark truncate" title={m.original_name}>
                  {m.original_name}
                </p>
                <div className="flex items-center justify-between text-brandMuted font-mono text-[10px] mt-0.5">
                  <span>{(m.size / 1024).toFixed(0)} KB</span>
                  <span>{new Date(m.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
