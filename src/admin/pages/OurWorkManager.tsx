import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { adminApi } from '../services/api';

export const OurWorkManager: React.FC = () => {
  const [works, setWorks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Living Room');
  const [style, setStyle] = useState('Contemporary Luxury');
  const [imageUrl, setImageUrl] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'landscape' | 'portrait' | 'square'>('landscape');
  const [locationTag, setLocationTag] = useState('');
  const [instagramReelUrl, setInstagramReelUrl] = useState('');

  useEffect(() => {
    loadWork();
  }, []);

  const loadWork = async () => {
    setLoading(true);
    try {
      const res = await adminApi.get('/api/admin/our-work');
      if (res.success) setWorks(res.data);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-xs text-brandMuted font-mono">Loading collective portfolio...</div>;
  }

  const openCreateModal = () => {
    setEditingItem(null);
    setTitle('');
    setCategory('Living Room');
    setStyle('Contemporary Luxury');
    setImageUrl('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80');
    setAspectRatio('landscape');
    setLocationTag('Prayagraj');
    setInstagramReelUrl('');
    setIsModalOpen(true);
  };

  const openEditModal = (item: any) => {
    setEditingItem(item);
    setTitle(item.title);
    setCategory(item.category);
    setStyle(item.style);
    setImageUrl(item.imageUrl);
    setAspectRatio(item.aspectRatio);
    setLocationTag(item.locationTag || '');
    setInstagramReelUrl(item.instagramReelUrl || '');
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim()) return;

    const payload = {
      title,
      category,
      style,
      imageUrl,
      aspectRatio,
      locationTag,
      instagramReelUrl
    };

    try {
      if (editingItem) {
        await adminApi.put(`/api/admin/our-work/${editingItem.id}`, payload);
      } else {
        await adminApi.post('/api/admin/our-work', payload);
      }
      setIsModalOpen(false);
      loadWork();
    } catch (err: any) {
      alert(err.message || 'Failed to save portfolio item.');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete "${name}" from the collective Our Work gallery?`)) return;

    try {
      await adminApi.delete(`/api/admin/our-work/${id}`);
      loadWork();
    } catch (err: any) {
      alert(err.message || 'Failed to delete portfolio work.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 border border-burgundy/15 shadow-sm">
        <div>
          <h2 className="font-display text-xl text-brandDark">Our Work Collective Gallery CMS</h2>
          <p className="text-xs text-brandMuted">
            Managed strictly separate from Projects. This drives Section 05 on the public website.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="px-5 py-2.5 bg-burgundy hover:bg-burgundy-dark text-beige text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Gallery Photo</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {works.map((w) => (
          <div key={w.id} className="bg-white border border-burgundy/15 shadow-sm overflow-hidden flex flex-col justify-between">
            <div className="relative aspect-[4/3] bg-brandCharcoal/10">
              <img src={w.imageUrl} alt={w.title} className="w-full h-full object-cover" />
              <div className="absolute top-3 left-3 px-2 py-0.5 bg-brandCharcoal/80 text-beige font-mono text-[10px]">
                {w.category}
              </div>
              {w.locationTag && (
                <div className="absolute bottom-3 left-3 px-2 py-0.5 bg-burgundy text-white text-[10px]">
                  {w.locationTag}
                </div>
              )}
            </div>

            <div className="p-4 flex items-center justify-between">
              <div>
                <h4 className="font-display text-sm text-brandDark">{w.title}</h4>
                <p className="text-[11px] text-brandMuted">{w.style}</p>
              </div>

              <div className="flex items-center gap-1">
                <button onClick={() => openEditModal(w)} className="p-1.5 text-brandMuted hover:text-burgundy">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(w.id, w.title)} className="p-1.5 text-red-600 hover:text-red-800">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-brandCharcoal/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full p-6 sm:p-8 border border-burgundy/20 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-burgundy/15 mb-5">
              <h3 className="font-display text-lg text-brandDark">
                {editingItem ? 'Edit Portfolio Photograph' : 'Add Gallery Photograph'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-brandMuted hover:text-burgundy">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold uppercase text-brandDark mb-1">Image Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Monolithic Travertine Salon"
                  required
                  className="w-full p-2.5 bg-offwhite border border-burgundy/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold uppercase text-brandDark mb-1">Space Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2.5 bg-offwhite border border-burgundy/20"
                  >
                    <option value="Living Room">Living Room</option>
                    <option value="Master Bedroom">Master Bedroom</option>
                    <option value="Kitchen">Kitchen</option>
                    <option value="Bathroom">Bathroom</option>
                    <option value="Wardrobe">Wardrobe</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold uppercase text-brandDark mb-1">Design Style</label>
                  <input
                    type="text"
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="w-full p-2.5 bg-offwhite border border-burgundy/20"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold uppercase text-brandDark mb-1">Image URL *</label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  required
                  className="w-full p-2.5 bg-offwhite border border-burgundy/20 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold uppercase text-brandDark mb-1">Location Tag</label>
                  <input
                    type="text"
                    value={locationTag}
                    onChange={(e) => setLocationTag(e.target.value)}
                    placeholder="e.g. Ashok Nagar, Prayagraj"
                    className="w-full p-2.5 bg-offwhite border border-burgundy/20"
                  />
                </div>
                <div>
                  <label className="block font-semibold uppercase text-brandDark mb-1">Instagram Reel Link</label>
                  <input
                    type="url"
                    value={instagramReelUrl}
                    onChange={(e) => setInstagramReelUrl(e.target.value)}
                    placeholder="https://www.instagram.com/reel/..."
                    className="w-full p-2.5 bg-offwhite border border-burgundy/20"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-burgundy/15 flex items-center justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-burgundy/20">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-burgundy text-beige font-semibold uppercase">
                  Save Image
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
