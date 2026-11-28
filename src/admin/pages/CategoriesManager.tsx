import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { adminApi } from '../services/api';

export const CategoriesManager: React.FC = () => {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<any | null>(null);

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    setLoading(true);
    try {
      const res = await adminApi.get('/api/admin/categories');
      if (res.success) setCategories(res.data);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-xs text-brandMuted font-mono">Loading categories...</div>;
  }

  const openCreateModal = () => {
    setEditingCat(null);
    setTitle('');
    setSubtitle('');
    setCoverImage('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80');
    setDescription('');
    setIsModalOpen(true);
  };

  const openEditModal = (cat: any) => {
    setEditingCat(cat);
    setTitle(cat.title);
    setSubtitle(cat.subtitle);
    setCoverImage(cat.coverImage);
    setDescription(cat.description);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      if (editingCat) {
        await adminApi.put(`/api/admin/categories/${editingCat.id}`, {
          title,
          subtitle,
          coverImage,
          description
        });
      } else {
        await adminApi.post('/api/admin/categories', {
          title,
          subtitle,
          coverImage,
          description
        });
      }
      setIsModalOpen(false);
      loadCategories();
    } catch (err: any) {
      alert(err.message || 'Failed to save category.');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete interior category "${name}"? Existing projects and portfolio photos will be safely preserved.`)) return;

    try {
      await adminApi.delete(`/api/admin/categories/${id}`);
      loadCategories();
    } catch (err: any) {
      alert(err.message || 'Failed to delete category.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 border border-burgundy/15 shadow-sm">
        <div>
          <h2 className="font-display text-xl text-brandDark">Interior Space Categories</h2>
          <p className="text-xs text-brandMuted">
            Categories represent physical interior zones (Master Bedroom, Living Room, etc.) and drive the dedicated galleries.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="px-5 py-2.5 bg-burgundy hover:bg-burgundy-dark text-beige text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>New Space Category</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((c) => (
          <div key={c.id} className="bg-white border border-burgundy/15 shadow-sm overflow-hidden flex flex-col justify-between">
            <div className="relative aspect-[16/10] bg-brandCharcoal/10">
              <img src={c.coverImage} alt={c.title} className="w-full h-full object-cover" />
              <div className="absolute top-3 right-3 px-2 py-0.5 bg-brandCharcoal/80 text-beige font-mono text-[10px]">
                {c.gallery?.length || 0} Gallery Photos
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-lg text-brandDark">{c.title}</h3>
                <p className="text-xs text-burgundy font-serif italic mt-0.5 mb-2">{c.subtitle}</p>
                <p className="text-xs text-brandMuted line-clamp-2">{c.description}</p>
              </div>

              <div className="pt-4 mt-4 border-t border-burgundy/10 flex items-center justify-end gap-2">
                <button
                  onClick={() => openEditModal(c)}
                  className="px-3 py-1.5 text-xs text-burgundy hover:bg-burgundy/10 flex items-center gap-1 font-medium"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(c.id, c.title)}
                  className="px-3 py-1.5 text-xs text-red-600 hover:bg-red-50 flex items-center gap-1 font-medium"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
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
                {editingCat ? 'Edit Space Category' : 'Create Space Category'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-brandMuted hover:text-burgundy">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold uppercase text-brandDark mb-1">Category Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Master Bedroom"
                  required
                  className="w-full p-2.5 bg-offwhite border border-burgundy/20"
                />
              </div>

              <div>
                <label className="block font-semibold uppercase text-brandDark mb-1">Subtitle / Architectural Essence</label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="e.g. Sanctuaries of Serenity & Tactile Warmth"
                  className="w-full p-2.5 bg-offwhite border border-burgundy/20"
                />
              </div>

              <div>
                <label className="block font-semibold uppercase text-brandDark mb-1">Cover Image URL *</label>
                <input
                  type="url"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  required
                  className="w-full p-2.5 bg-offwhite border border-burgundy/20 font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold uppercase text-brandDark mb-1">Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-2.5 bg-offwhite border border-burgundy/20"
                />
              </div>

              <div className="pt-4 border-t border-burgundy/15 flex items-center justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-burgundy/20">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-burgundy text-beige font-semibold uppercase">
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
