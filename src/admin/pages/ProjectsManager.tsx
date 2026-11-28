import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Eye, EyeOff, X, Instagram } from 'lucide-react';
import { adminApi } from '../services/api';

export const ProjectsManager: React.FC = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<any | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [style, setStyle] = useState('Modern Luxury');
  const [tagline, setTagline] = useState('');
  const [locationTag, setLocationTag] = useState('');
  const [instagramReelUrl, setInstagramReelUrl] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [description, setDescription] = useState('');
  const [isPublished, setIsPublished] = useState(true);

  // Gallery array state
  const [galleryImages, setGalleryImages] = useState<{ url: string; caption: string }[]>([]);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newImageCaption, setNewImageCaption] = useState('');

  const designStyles = [
    'Modern Luxury',
    'Modern Traditional',
    'Minimalist',
    'Classic Neoclassical',
    'Scandinavian',
    'Contemporary Luxury'
  ];

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const res = await adminApi.get('/api/admin/projects');
      if (res.success) setProjects(res.data);
    } catch (err: any) {
      setError(err.message || 'Failed to load projects.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-xs text-brandMuted font-mono">Loading architectural projects...</div>;
  }

  const openCreateModal = () => {
    setEditingProject(null);
    setTitle('');
    setStyle('Modern Luxury');
    setTagline('');
    setLocationTag('Prayagraj, Uttar Pradesh');
    setInstagramReelUrl('');
    setCoverImage('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85');
    setDescription('');
    setIsPublished(true);
    setGalleryImages([]);
    setIsModalOpen(true);
  };

  const openEditModal = (p: any) => {
    setEditingProject(p);
    setTitle(p.title);
    setStyle(p.style);
    setTagline(p.tagline || '');
    setLocationTag(p.locationTag || '');
    setInstagramReelUrl(p.instagramReelUrl || '');
    setCoverImage(p.coverImage);
    setDescription(p.description || '');
    setIsPublished(p.is_published);
    setGalleryImages(p.gallery || []);
    setIsModalOpen(true);
  };

  const handleAddGalleryImage = () => {
    if (!newImageUrl.trim()) return;
    setGalleryImages([...galleryImages, { url: newImageUrl.trim(), caption: newImageCaption.trim() }]);
    setNewImageUrl('');
    setNewImageCaption('');
  };

  const handleRemoveGalleryImage = (idx: number) => {
    setGalleryImages(galleryImages.filter((_, i) => i !== idx));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !style) {
      alert('Title and Style are required.');
      return;
    }

    const payload = {
      title,
      style,
      tagline,
      locationTag,
      instagramReelUrl,
      coverImage,
      description,
      is_published: isPublished,
      gallery: galleryImages
    };

    try {
      if (editingProject) {
        await adminApi.put(`/api/admin/projects/${editingProject.id}`, payload);
      } else {
        await adminApi.post('/api/admin/projects', payload);
      }
      setIsModalOpen(false);
      loadProjects();
    } catch (err: any) {
      alert(err.message || 'Failed to save project.');
    }
  };

  const handleDelete = async (id: string, projTitle: string) => {
    if (!window.confirm(`Are you sure you want to permanently delete "${projTitle}"?`)) return;

    try {
      await adminApi.delete(`/api/admin/projects/${id}`);
      loadProjects();
    } catch (err: any) {
      alert(err.message || 'Failed to delete project.');
    }
  };

  const togglePublish = async (p: any) => {
    try {
      await adminApi.put(`/api/admin/projects/${p.id}`, { is_published: !p.is_published });
      loadProjects();
    } catch (err: any) {
      alert('Failed to update publish state.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 border border-burgundy/15 shadow-sm">
        <div>
          <h2 className="font-display text-xl text-brandDark">Architectural Projects CMS</h2>
          <p className="text-xs text-brandMuted">
            Manage projects categorized strictly by design style. Updates sync directly to the public website.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="px-5 py-2.5 bg-burgundy hover:bg-burgundy-dark text-beige text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </button>
      </div>

      {error && <div className="p-4 bg-red-50 text-red-700 text-xs">{error}</div>}

      {/* Projects Table with Responsive Scroll */}
      <div className="bg-white border border-burgundy/15 shadow-sm overflow-x-auto w-full">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-beige-light border-b border-burgundy/15 text-[11px] font-mono uppercase text-brandDark">
              <th className="p-4">Cover & Title</th>
              <th className="p-4">Design Style</th>
              <th className="p-4">Location</th>
              <th className="p-4">Reel Link</th>
              <th className="p-4">Gallery</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-burgundy/10">
            {projects.map((p) => (
              <tr key={p.id} className="hover:bg-offwhite/80 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={p.coverImage} alt={p.title} className="w-14 h-10 object-cover border border-burgundy/10 bg-brandCharcoal/10" />
                    <div>
                      <p className="font-semibold text-brandDark text-sm">{p.title}</p>
                      <p className="text-[11px] text-brandMuted italic">{p.tagline}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className="px-2.5 py-1 bg-burgundy/10 text-burgundy font-medium rounded-sm">
                    {p.style}
                  </span>
                </td>
                <td className="p-4 text-brandMuted font-mono">
                  {p.locationTag || '—'}
                </td>
                <td className="p-4">
                  {p.instagramReelUrl ? (
                    <a href={p.instagramReelUrl} target="_blank" rel="noreferrer" className="text-burgundy hover:underline inline-flex items-center gap-1">
                      <Instagram className="w-3.5 h-3.5" />
                      <span>Reel</span>
                    </a>
                  ) : '—'}
                </td>
                <td className="p-4 font-mono text-brandDark">
                  {p.gallery?.length || 0} photos
                </td>
                <td className="p-4">
                  <button
                    onClick={() => togglePublish(p)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 font-mono uppercase text-[10px] rounded-sm font-semibold ${
                      p.is_published ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {p.is_published ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    <span>{p.is_published ? 'Published' : 'Draft'}</span>
                  </button>
                </td>
                <td className="p-4 text-right space-x-2">
                  <button
                    onClick={() => openEditModal(p)}
                    className="p-1.5 text-brandMuted hover:text-burgundy hover:bg-burgundy/10 rounded-sm"
                    title="Edit Project"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(p.id, p.title)}
                    className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-sm"
                    title="Delete Project"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create / Edit Project Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-brandCharcoal/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 border border-burgundy/20 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-burgundy/15 mb-6">
              <h3 className="font-display text-xl text-brandDark">
                {editingProject ? 'Edit Architectural Project' : 'Create New Architectural Project'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-brandMuted hover:text-burgundy">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold uppercase text-brandDark mb-1">Project Title *</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="w-full p-2.5 bg-offwhite border border-burgundy/20 focus:ring-1 focus:ring-burgundy"
                  />
                </div>
                <div>
                  <label className="block font-semibold uppercase text-brandDark mb-1">Design Style *</label>
                  <select
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="w-full p-2.5 bg-offwhite border border-burgundy/20 focus:ring-1 focus:ring-burgundy"
                  >
                    {designStyles.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold uppercase text-brandDark mb-1">Architectural Tagline</label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="e.g. The Art of Advocacy — A Luxury Legal Chamber Designed to Command Respect"
                  className="w-full p-2.5 bg-offwhite border border-burgundy/20 focus:ring-1 focus:ring-burgundy"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold uppercase text-brandDark mb-1">Location Tag</label>
                  <input
                    type="text"
                    value={locationTag}
                    onChange={(e) => setLocationTag(e.target.value)}
                    placeholder="e.g. Allahabad High Court, Prayagraj"
                    className="w-full p-2.5 bg-offwhite border border-burgundy/20 focus:ring-1 focus:ring-burgundy"
                  />
                </div>
                <div>
                  <label className="block font-semibold uppercase text-brandDark mb-1">Instagram Reel URL</label>
                  <input
                    type="url"
                    value={instagramReelUrl}
                    onChange={(e) => setInstagramReelUrl(e.target.value)}
                    placeholder="https://www.instagram.com/reel/..."
                    className="w-full p-2.5 bg-offwhite border border-burgundy/20 focus:ring-1 focus:ring-burgundy"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold uppercase text-brandDark mb-1">Cover Image URL *</label>
                <input
                  type="url"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  required
                  className="w-full p-2.5 bg-offwhite border border-burgundy/20 focus:ring-1 focus:ring-burgundy font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold uppercase text-brandDark mb-1">Detailed Description & Narrative</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-2.5 bg-offwhite border border-burgundy/20 focus:ring-1 focus:ring-burgundy"
                />
              </div>

              {/* Gallery Multi-Photo Manager */}
              <div className="p-4 bg-offwhite border border-burgundy/15 space-y-3">
                <span className="font-semibold uppercase tracking-wider block text-burgundy">Project Gallery Photos</span>
                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="Image URL..."
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    className="flex-1 p-2 bg-white border border-burgundy/20"
                  />
                  <input
                    type="text"
                    placeholder="Caption..."
                    value={newImageCaption}
                    onChange={(e) => setNewImageCaption(e.target.value)}
                    className="w-1/3 p-2 bg-white border border-burgundy/20"
                  />
                  <button
                    type="button"
                    onClick={handleAddGalleryImage}
                    className="px-3 py-2 bg-burgundy text-beige font-semibold uppercase text-[11px]"
                  >
                    Add
                  </button>
                </div>

                <div className="space-y-1.5 max-h-36 overflow-y-auto">
                  {galleryImages.map((img, i) => (
                    <div key={i} className="flex items-center justify-between p-2 bg-white border border-burgundy/10">
                      <span className="truncate max-w-xs font-mono">{img.url}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-brandMuted italic">{img.caption}</span>
                        <button type="button" onClick={() => handleRemoveGalleryImage(i)} className="text-red-600">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="pub-check"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                  className="w-4 h-4 text-burgundy rounded-sm"
                />
                <label htmlFor="pub-check" className="font-semibold text-brandDark">
                  Publish to Public Website Immediately
                </label>
              </div>

              <div className="pt-4 border-t border-burgundy/15 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-burgundy/20 text-brandDark hover:bg-beige"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-burgundy text-beige font-semibold uppercase tracking-wider hover:bg-burgundy-dark"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
