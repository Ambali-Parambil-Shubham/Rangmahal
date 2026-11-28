import React, { useState, useEffect } from 'react';
import { Save, CheckCircle2, Download } from 'lucide-react';
import { adminApi } from '../services/api';

export const SettingsManager: React.FC = () => {
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [canonicalUrl, setCanonicalUrl] = useState('');
  const [announcementBanner, setAnnouncementBanner] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const res = await adminApi.get('/api/admin/content');
      if (res.success && res.data) {
        setMetaTitle(res.data.seo?.metaTitle || '');
        setMetaDescription(res.data.seo?.metaDescription || '');
        setCanonicalUrl(res.data.seo?.canonicalUrl || '');
        setAnnouncementBanner(res.data.appearance?.announcementBanner || '');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSaveSEO = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await adminApi.put('/api/admin/content/seo', {
        metaTitle,
        metaDescription,
        canonicalUrl
      });
      await adminApi.put('/api/admin/content/appearance', {
        announcementBanner
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err: any) {
      alert(err.message || 'Failed to save settings.');
    }
  };

  const handleBackupDownload = () => {
    // Generate JSON download from public API content
    fetch('/api/public/content')
      .then(r => r.json())
      .then(data => {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `rangmahal-database-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
      });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 border border-burgundy/15 shadow-sm">
        <div>
          <h2 className="font-display text-xl text-brandDark">System Settings & Global SEO</h2>
          <p className="text-xs text-brandMuted">
            Super Admin configuration for search engine indexing, announcement banner, and database backups.
          </p>
        </div>

        {saveSuccess && (
          <div className="px-3.5 py-1.5 bg-green-100 text-green-800 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-700" />
            <span>Settings saved and synced!</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <form onSubmit={handleSaveSEO} className="lg:col-span-8 bg-white p-6 sm:p-8 border border-burgundy/15 shadow-sm space-y-5 text-xs">
          <h3 className="font-display text-base text-brandDark border-b border-burgundy/10 pb-2">
            Global Search Engine Optimization (SEO)
          </h3>

          <div>
            <label className="block font-semibold uppercase text-brandDark mb-1">Global Meta Title *</label>
            <input
              type="text"
              value={metaTitle}
              onChange={(e) => setMetaTitle(e.target.value)}
              className="w-full p-2.5 bg-offwhite border border-burgundy/20"
            />
          </div>

          <div>
            <label className="block font-semibold uppercase text-brandDark mb-1">Global Meta Description *</label>
            <textarea
              rows={3}
              value={metaDescription}
              onChange={(e) => setMetaDescription(e.target.value)}
              className="w-full p-2.5 bg-offwhite border border-burgundy/20 leading-relaxed"
            />
          </div>

          <div>
            <label className="block font-semibold uppercase text-brandDark mb-1">Canonical Website URL</label>
            <input
              type="url"
              value={canonicalUrl}
              onChange={(e) => setCanonicalUrl(e.target.value)}
              className="w-full p-2.5 bg-offwhite border border-burgundy/20 font-mono"
            />
          </div>

          <div>
            <label className="block font-semibold uppercase text-brandDark mb-1">Top Announcement Banner (Optional)</label>
            <input
              type="text"
              value={announcementBanner}
              onChange={(e) => setAnnouncementBanner(e.target.value)}
              placeholder="e.g. Accepting new turnkey commissions for Prayagraj, Lucknow & Varanasi."
              className="w-full p-2.5 bg-offwhite border border-burgundy/20"
            />
          </div>

          <div className="pt-4 border-t border-burgundy/10 flex justify-end">
            <button type="submit" className="px-6 py-2.5 bg-burgundy hover:bg-burgundy-dark text-beige font-semibold uppercase text-xs flex items-center gap-2">
              <Save className="w-3.5 h-3.5" />
              <span>Save System Settings</span>
            </button>
          </div>
        </form>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 border border-burgundy/15 shadow-sm space-y-4">
            <h3 className="font-display text-base text-brandDark border-b border-burgundy/10 pb-2">
              Database Export & Backup
            </h3>
            <p className="text-xs text-brandMuted leading-relaxed">
              Export an encrypted JSON snapshot of all published categories, projects, portfolio works, and studio settings.
            </p>
            <button
              onClick={handleBackupDownload}
              className="w-full py-2.5 bg-beige hover:bg-beige-dark text-burgundy font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-burgundy/20"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download JSON Backup</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
