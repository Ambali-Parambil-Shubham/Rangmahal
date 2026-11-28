import React, { useState, useEffect } from 'react';
import { Save, CheckCircle2, Home, BookOpen, Phone } from 'lucide-react';
import { adminApi } from '../services/api';

export const ContentManager: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'homepage' | 'story' | 'contact'>('homepage');
  const [content, setContent] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form states
  const [brandTagline, setBrandTagline] = useState('');
  const [shortIntro, setShortIntro] = useState('');
  const [storyP1, setStoryP1] = useState('');
  const [storyP2, setStoryP2] = useState('');

  // Contact & Social
  const [phoneDisplay, setPhoneDisplay] = useState('');
  const [phoneRaw, setPhoneRaw] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [addressLine1, setAddressLine1] = useState('');
  const [cityState, setCityState] = useState('');
  const [country, setCountry] = useState('');
  const [googleMapsDirectionsUrl, setGoogleMapsDirectionsUrl] = useState('');
  const [googleMapsEmbedUrl, setGoogleMapsEmbedUrl] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    setLoading(true);
    try {
      const res = await adminApi.get('/api/admin/content');
      if (res.success && res.data) {
        const c = res.data;
        setContent(c);
        setBrandTagline(c.company.brandTagline || '');
        setShortIntro(c.company.shortIntro || '');
        setStoryP1(c.company.storyParagraphs?.[0] || '');
        setStoryP2(c.company.storyParagraphs?.[1] || '');

        setPhoneDisplay(c.contact.phoneDisplay || '');
        setPhoneRaw(c.contact.phoneRaw || '');
        setWhatsappNumber(c.contact.whatsappNumber || '');
        setEmail(c.contact.email || '');
        setAddressLine1(c.contact.address?.line1 || '');
        setCityState(c.contact.address?.cityState || '');
        setCountry(c.contact.address?.country || '');
        setGoogleMapsDirectionsUrl(c.contact.googleMapsDirectionsUrl || '');
        setGoogleMapsEmbedUrl(c.contact.googleMapsEmbedUrl || '');
        setInstagramUrl(c.social.instagram || '');
        setYoutubeUrl(c.social.youtube || '');
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-xs text-brandMuted font-mono">Loading website content...</div>;
  }

  const handleSaveHomepage = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await adminApi.put('/api/admin/content/homepage', {
        brandTagline,
        shortIntro
      });
      triggerSuccess();
    } catch (err: any) {
      alert(err.message || 'Failed to update homepage content.');
    }
  };

  const handleSaveStory = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await adminApi.put('/api/admin/content/story', {
        storyParagraphs: [storyP1, storyP2]
      });
      triggerSuccess();
    } catch (err: any) {
      alert(err.message || 'Failed to update Our Story.');
    }
  };

  const handleSaveContact = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await adminApi.put('/api/admin/content/contact', {
        phoneDisplay,
        phoneRaw,
        whatsappNumber,
        email,
        address: {
          line1: addressLine1,
          cityState,
          country,
          note: content?.contact?.address?.note || 'By appointment only'
        },
        googleMapsEmbedUrl,
        googleMapsDirectionsUrl,
        social: {
          instagram: instagramUrl,
          instagramHandle: '@rangmahalbyshantam',
          youtube: youtubeUrl
        }
      });
      triggerSuccess();
    } catch (err: any) {
      alert(err.message || 'Failed to update contact info.');
    }
  };

  const triggerSuccess = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 border border-burgundy/15 shadow-sm">
        <div>
          <h2 className="font-display text-xl text-brandDark">Website Content & Studio Details</h2>
          <p className="text-xs text-brandMuted">
            Manage public text, Our Story narrative, WhatsApp numbers, studio address, and Google Maps embed.
          </p>
        </div>

        {saveSuccess && (
          <div className="px-3.5 py-1.5 bg-green-100 text-green-800 text-xs font-semibold flex items-center gap-2 rounded-sm">
            <CheckCircle2 className="w-4 h-4 text-green-700" />
            <span>Changes published to live website!</span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-burgundy/15 bg-white px-4 pt-2">
        <button
          onClick={() => setActiveTab('homepage')}
          className={`px-5 py-2.5 text-xs uppercase tracking-wider font-semibold border-b-2 flex items-center gap-2 transition-colors ${
            activeTab === 'homepage' ? 'border-burgundy text-burgundy' : 'border-transparent text-brandMuted hover:text-brandDark'
          }`}
        >
          <Home className="w-3.5 h-3.5" />
          <span>Hero & Branding</span>
        </button>
        <button
          onClick={() => setActiveTab('story')}
          className={`px-5 py-2.5 text-xs uppercase tracking-wider font-semibold border-b-2 flex items-center gap-2 transition-colors ${
            activeTab === 'story' ? 'border-burgundy text-burgundy' : 'border-transparent text-brandMuted hover:text-brandDark'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Our Story Narrative</span>
        </button>
        <button
          onClick={() => setActiveTab('contact')}
          className={`px-5 py-2.5 text-xs uppercase tracking-wider font-semibold border-b-2 flex items-center gap-2 transition-colors ${
            activeTab === 'contact' ? 'border-burgundy text-burgundy' : 'border-transparent text-brandMuted hover:text-brandDark'
          }`}
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Contact, WhatsApp & Maps</span>
        </button>
      </div>

      {/* Tab 1: Homepage Hero */}
      {activeTab === 'homepage' && (
        <form onSubmit={handleSaveHomepage} className="bg-white p-6 sm:p-8 border border-burgundy/15 shadow-sm space-y-5 text-xs">
          <div>
            <label className="block font-semibold uppercase text-brandDark mb-1">Brand Tagline (Eyebrow Badge)</label>
            <input
              type="text"
              value={brandTagline}
              onChange={(e) => setBrandTagline(e.target.value)}
              className="w-full p-2.5 bg-offwhite border border-burgundy/20"
            />
          </div>

          <div>
            <label className="block font-semibold uppercase text-brandDark mb-1">Short Introductory Headline Statement</label>
            <textarea
              rows={3}
              value={shortIntro}
              onChange={(e) => setShortIntro(e.target.value)}
              className="w-full p-2.5 bg-offwhite border border-burgundy/20 leading-relaxed"
            />
          </div>

          <div className="pt-4 border-t border-burgundy/10 flex justify-end">
            <button type="submit" className="px-6 py-2.5 bg-burgundy hover:bg-burgundy-dark text-beige font-semibold uppercase text-xs flex items-center gap-2 shadow-sm">
              <Save className="w-3.5 h-3.5" />
              <span>Save Hero Content</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab 2: Our Story */}
      {activeTab === 'story' && (
        <form onSubmit={handleSaveStory} className="bg-white p-6 sm:p-8 border border-burgundy/15 shadow-sm space-y-5 text-xs">
          <div>
            <label className="block font-semibold uppercase text-brandDark mb-1">Story Paragraph 1 (Identity & Philosophy)</label>
            <textarea
              rows={4}
              value={storyP1}
              onChange={(e) => setStoryP1(e.target.value)}
              className="w-full p-2.5 bg-offwhite border border-burgundy/20 leading-relaxed"
            />
          </div>

          <div>
            <label className="block font-semibold uppercase text-brandDark mb-1">Story Paragraph 2 (Scale & Execution Metric)</label>
            <textarea
              rows={4}
              value={storyP2}
              onChange={(e) => setStoryP2(e.target.value)}
              className="w-full p-2.5 bg-offwhite border border-burgundy/20 leading-relaxed"
            />
          </div>

          <div className="p-3 bg-beige text-burgundy text-[11px] border border-burgundy/20 font-serif italic">
            Note: Client requirements strictly mandate that all introductory paragraphs remain directly visible on the homepage with zero "Read More" or "Know More" toggles.
          </div>

          <div className="pt-4 border-t border-burgundy/10 flex justify-end">
            <button type="submit" className="px-6 py-2.5 bg-burgundy hover:bg-burgundy-dark text-beige font-semibold uppercase text-xs flex items-center gap-2 shadow-sm">
              <Save className="w-3.5 h-3.5" />
              <span>Save Story Narrative</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab 3: Contact & Business Info */}
      {activeTab === 'contact' && (
        <form onSubmit={handleSaveContact} className="bg-white p-6 sm:p-8 border border-burgundy/15 shadow-sm space-y-5 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold uppercase text-brandDark mb-1">WhatsApp Number (e.g. 918874393902) *</label>
              <input
                type="text"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                required
                className="w-full p-2.5 bg-offwhite border border-burgundy/20 font-mono"
              />
              <span className="text-[10px] text-brandMuted">Used by the click-to-chat redirection on the public site.</span>
            </div>
            <div>
              <label className="block font-semibold uppercase text-brandDark mb-1">Studio Display Phone *</label>
              <input
                type="text"
                value={phoneDisplay}
                onChange={(e) => setPhoneDisplay(e.target.value)}
                required
                className="w-full p-2.5 bg-offwhite border border-burgundy/20 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold uppercase text-brandDark mb-1">Official Studio Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2.5 bg-offwhite border border-burgundy/20 font-mono"
              />
            </div>
            <div>
              <label className="block font-semibold uppercase text-brandDark mb-1">Studio Address (Line 1)</label>
              <input
                type="text"
                value={addressLine1}
                onChange={(e) => setAddressLine1(e.target.value)}
                className="w-full p-2.5 bg-offwhite border border-burgundy/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold uppercase text-brandDark mb-1">City / Region Hub</label>
              <input
                type="text"
                value={cityState}
                onChange={(e) => setCityState(e.target.value)}
                className="w-full p-2.5 bg-offwhite border border-burgundy/20"
              />
            </div>
            <div>
              <label className="block font-semibold uppercase text-brandDark mb-1">Official YouTube Channel URL</label>
              <input
                type="url"
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                className="w-full p-2.5 bg-offwhite border border-burgundy/20 font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold uppercase text-brandDark mb-1">Google Maps Embed URL</label>
            <input
              type="text"
              value={googleMapsEmbedUrl}
              onChange={(e) => setGoogleMapsEmbedUrl(e.target.value)}
              className="w-full p-2.5 bg-offwhite border border-burgundy/20 font-mono text-[11px]"
            />
          </div>

          <div>
            <label className="block font-semibold uppercase text-brandDark mb-1">Google Maps "Get Directions" Link</label>
            <input
              type="url"
              value={googleMapsDirectionsUrl}
              onChange={(e) => setGoogleMapsDirectionsUrl(e.target.value)}
              className="w-full p-2.5 bg-offwhite border border-burgundy/20 font-mono text-[11px]"
            />
          </div>

          <div className="pt-4 border-t border-burgundy/10 flex justify-end">
            <button type="submit" className="px-6 py-2.5 bg-burgundy hover:bg-burgundy-dark text-beige font-semibold uppercase text-xs flex items-center gap-2 shadow-sm">
              <Save className="w-3.5 h-3.5" />
              <span>Save Contact & Coordinates</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
