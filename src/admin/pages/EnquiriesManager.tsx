import React, { useState, useEffect } from 'react';
import { Search, Download, MessageCircle, Trash2, Edit3 } from 'lucide-react';
import { adminApi } from '../services/api';

export const EnquiriesManager: React.FC = () => {
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState<any | null>(null);
  const [internalNotes, setInternalNotes] = useState('');
  const [status, setStatus] = useState('New');

  const statuses = ['All', 'New', 'Contacted', 'Follow-up', 'Interested', 'Converted', 'Not Interested', 'Closed'];

  useEffect(() => {
    loadEnquiries();
  }, [statusFilter, searchQuery]);

  const loadEnquiries = async () => {
    setLoading(true);
    try {
      let url = '/api/admin/enquiries?';
      if (statusFilter !== 'All') url += `status=${encodeURIComponent(statusFilter)}&`;
      if (searchQuery.trim()) url += `search=${encodeURIComponent(searchQuery.trim())}&`;
      const res = await adminApi.get(url);
      if (res.success) setEnquiries(res.data);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-xs text-brandMuted font-mono">Loading client leads pipeline...</div>;
  }

  const openDetailModal = (enq: any) => {
    setSelectedEnquiry(enq);
    setStatus(enq.status);
    setInternalNotes(enq.internal_notes || '');
  };

  const handleUpdate = async () => {
    if (!selectedEnquiry) return;
    try {
      await adminApi.put(`/api/admin/enquiries/${selectedEnquiry.id}`, {
        status,
        internal_notes: internalNotes
      });
      setSelectedEnquiry(null);
      loadEnquiries();
    } catch (err: any) {
      alert(err.message || 'Failed to update enquiry.');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete enquiry from "${name}"?`)) return;
    try {
      await adminApi.delete(`/api/admin/enquiries/${id}`);
      loadEnquiries();
    } catch (err: any) {
      alert(err.message || 'Failed to delete enquiry.');
    }
  };

  const handleExportCSV = () => {
    window.open('/api/admin/enquiries/export', '_blank');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 border border-burgundy/15 shadow-sm">
        <div>
          <h2 className="font-display text-xl text-brandDark">Client Enquiries & Lead Pipeline</h2>
          <p className="text-xs text-brandMuted">
            Review incoming consultation requests, track follow-ups, and manage client conversion notes.
          </p>
        </div>
        <button
          onClick={handleExportCSV}
          className="px-4 py-2.5 bg-beige text-burgundy font-semibold text-xs uppercase tracking-wider hover:bg-beige-dark transition-colors flex items-center gap-2 border border-burgundy/20"
        >
          <Download className="w-4 h-4" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 border border-burgundy/15 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto scrollbar-none pb-1 md:pb-0">
          {statuses.map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap ${
                statusFilter === s ? 'bg-burgundy text-white font-semibold' : 'bg-offwhite text-brandDark hover:bg-beige'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <input
            type="text"
            placeholder="Search leads by name, phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-offwhite border border-burgundy/20 text-xs text-brandDark focus:outline-none focus:ring-1 focus:ring-burgundy"
          />
          <Search className="w-4 h-4 text-brandMuted absolute left-3 top-2.5" />
        </div>
      </div>

      {/* Leads Table with Responsive Scroll */}
      <div className="bg-white border border-burgundy/15 shadow-sm overflow-x-auto w-full">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-beige-light border-b border-burgundy/15 text-[11px] font-mono uppercase text-brandDark">
              <th className="p-4">Client Name</th>
              <th className="p-4">Contact Phone</th>
              <th className="p-4">Space Requirement</th>
              <th className="p-4">Date Received</th>
              <th className="p-4">Lead Status</th>
              <th className="p-4">Internal Notes</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-burgundy/10">
            {enquiries.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-brandMuted">
                  No enquiries matching this filter.
                </td>
              </tr>
            ) : (
              enquiries.map((e) => (
                <tr key={e.id} className="hover:bg-offwhite/80 transition-colors">
                  <td className="p-4 font-semibold text-brandDark">{e.name}</td>
                  <td className="p-4 font-mono text-brandDark">
                    <div className="flex items-center gap-2">
                      <span>{e.phone}</span>
                      <a
                        href={`https://wa.me/${e.phone.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-green-600 hover:text-green-800"
                        title="Chat on WhatsApp"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 bg-burgundy/10 text-burgundy font-medium rounded-sm">
                      {e.requirement}
                    </span>
                  </td>
                  <td className="p-4 text-brandMuted font-mono">
                    {new Date(e.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded-sm font-mono text-[10px] uppercase font-semibold ${
                      e.status === 'New' ? 'bg-amber-100 text-amber-800' :
                      e.status === 'Converted' ? 'bg-green-100 text-green-800' :
                      e.status === 'Closed' ? 'bg-gray-100 text-gray-700' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {e.status}
                    </span>
                  </td>
                  <td className="p-4 text-brandMuted italic max-w-xs truncate">
                    {e.internal_notes || '—'}
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => openDetailModal(e)}
                      className="p-1.5 text-brandMuted hover:text-burgundy hover:bg-burgundy/10 rounded-sm"
                      title="Manage Status & Notes"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(e.id, e.name)}
                      className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-sm"
                      title="Delete Lead"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Lead Review & Notes Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-brandCharcoal/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full p-6 sm:p-8 border border-burgundy/20 shadow-2xl space-y-5 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-burgundy/15">
              <h3 className="font-display text-lg text-brandDark">Manage Client Enquiry</h3>
              <button onClick={() => setSelectedEnquiry(null)} className="text-brandMuted hover:text-burgundy">
                ✕
              </button>
            </div>

            <div className="bg-offwhite p-4 border border-burgundy/10 space-y-2">
              <p><strong className="text-brandDark">Client:</strong> {selectedEnquiry.name}</p>
              <p><strong className="text-brandDark">Phone:</strong> {selectedEnquiry.phone}</p>
              <p><strong className="text-brandDark">Requirement:</strong> {selectedEnquiry.requirement}</p>
              {selectedEnquiry.notes && (
                <p><strong className="text-brandDark">Client Message:</strong> "{selectedEnquiry.notes}"</p>
              )}
              <p className="text-[11px] text-brandMuted font-mono">
                Received: {new Date(selectedEnquiry.created_at).toLocaleString()}
              </p>
            </div>

            <div>
              <label className="block font-semibold uppercase text-brandDark mb-1">Update Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full p-2.5 bg-offwhite border border-burgundy/20 text-xs"
              >
                {statuses.filter(s => s !== 'All').map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold uppercase text-brandDark mb-1">Internal Notes & Next Steps</label>
              <textarea
                rows={3}
                value={internalNotes}
                onChange={(e) => setInternalNotes(e.target.value)}
                placeholder="e.g. Called client on Nov 28. Scheduled site visit at Ashok Nagar..."
                className="w-full p-2.5 bg-offwhite border border-burgundy/20 text-xs"
              />
            </div>

            <div className="pt-3 border-t border-burgundy/15 flex items-center justify-between">
              <a
                href={`https://wa.me/${selectedEnquiry.phone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-sm flex items-center gap-1.5 font-medium"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Open in WhatsApp</span>
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedEnquiry(null)}
                  className="px-4 py-2 border border-burgundy/20 text-brandDark"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleUpdate}
                  className="px-5 py-2 bg-burgundy text-beige font-semibold uppercase"
                >
                  Save Notes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
