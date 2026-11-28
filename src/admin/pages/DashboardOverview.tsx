import React, { useState, useEffect } from 'react';
import {
  Building2,
  FolderKanban,
  Image,
  MessageSquare,
  Clock,
  ArrowUpRight,
  TrendingUp,
  Plus
} from 'lucide-react';
import { adminApi } from '../services/api';
import { useAuth } from '../context/AuthContext';

interface DashboardStats {
  publishedProjects: number;
  totalProjects: number;
  totalCategories: number;
  totalPhotographs: number;
  totalEnquiries: number;
  newEnquiries: number;
  followUpEnquiries: number;
  convertedEnquiries: number;
  recentEnquiries: any[];
  recentProjects: any[];
  recentLogs: any[];
}

interface DashboardOverviewProps {
  onNavigate: (module: string) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    setLoading(true);
    try {
      const res = await adminApi.get('/api/admin/dashboard/stats');
      if (res.success) setStats(res.data);
    } catch (err: any) {
      setError(err.message || 'Failed to load dashboard metrics.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-burgundy border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs text-brandMuted uppercase tracking-widest font-mono">Loading Database Metrics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 text-red-700 text-sm">
        <p className="font-semibold">Error Loading Metrics:</p>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-burgundy-dark to-brandCharcoal text-beige p-6 sm:p-8 border border-burgundy/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <span className="text-[11px] font-mono tracking-widest uppercase text-beige/70 block mb-1">
            Studio Management System
          </span>
          <h1 className="font-display text-2xl sm:text-3xl text-white">
            Welcome back, {user?.name}
          </h1>
          <p className="text-xs sm:text-sm text-beige/80 mt-1 max-w-xl font-light">
            You are authenticated with role: <span className="font-semibold text-white uppercase">{user?.role}</span>. All changes sync directly to the live website.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => onNavigate('projects')}
            className="px-4 py-2.5 bg-beige text-burgundy font-semibold text-xs uppercase tracking-wider hover:bg-white transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Project</span>
          </button>
          <button
            onClick={() => onNavigate('enquiries')}
            className="px-4 py-2.5 bg-burgundy/80 hover:bg-burgundy text-white border border-beige/20 font-semibold text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Leads ({stats?.newEnquiries || 0} New)</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Grid (Real Database Backed) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 border border-burgundy/15 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono text-brandMuted uppercase tracking-wider block">
              Published Projects
            </span>
            <div className="font-display text-3xl text-brandDark mt-1">
              {stats?.publishedProjects} <span className="text-sm font-sans text-brandMuted font-light">/ {stats?.totalProjects}</span>
            </div>
            <span className="text-[11px] text-green-700 font-medium inline-flex items-center gap-1 mt-2">
              <TrendingUp className="w-3 h-3" /> Live on Website
            </span>
          </div>
          <div className="w-12 h-12 bg-burgundy/10 rounded-full flex items-center justify-center text-burgundy">
            <Building2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 border border-burgundy/15 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono text-brandMuted uppercase tracking-wider block">
              Space Categories
            </span>
            <div className="font-display text-3xl text-brandDark mt-1">
              {stats?.totalCategories}
            </div>
            <span className="text-[11px] text-burgundy font-medium block mt-2">
              Dedicated Galleries
            </span>
          </div>
          <div className="w-12 h-12 bg-burgundy/10 rounded-full flex items-center justify-center text-burgundy">
            <FolderKanban className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 border border-burgundy/15 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono text-brandMuted uppercase tracking-wider block">
              Active Enquiries
            </span>
            <div className="font-display text-3xl text-brandDark mt-1">
              {stats?.totalEnquiries}
            </div>
            <span className="text-[11px] text-amber-700 font-semibold block mt-2">
              {stats?.newEnquiries} Pending Initial Review
            </span>
          </div>
          <div className="w-12 h-12 bg-burgundy/10 rounded-full flex items-center justify-center text-burgundy">
            <MessageSquare className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 border border-burgundy/15 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono text-brandMuted uppercase tracking-wider block">
              Archival Photographs
            </span>
            <div className="font-display text-3xl text-brandDark mt-1">
              {stats?.totalPhotographs}
            </div>
            <span className="text-[11px] text-brandMuted block mt-2 font-mono">
              Curated Across Studio
            </span>
          </div>
          <div className="w-12 h-12 bg-burgundy/10 rounded-full flex items-center justify-center text-burgundy">
            <Image className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Two Column Section: Recent Enquiries & Recent Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Enquiries Table */}
        <div className="lg:col-span-7 bg-white border border-burgundy/15 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5 pb-3 border-b border-burgundy/10">
            <div>
              <h3 className="font-display text-lg text-brandDark">Recent Client Enquiries</h3>
              <p className="text-xs text-brandMuted">Latest verified submissions from public contact channels</p>
            </div>
            <button
              onClick={() => onNavigate('enquiries')}
              className="text-xs uppercase tracking-wider font-semibold text-burgundy hover:underline inline-flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {stats?.recentEnquiries && stats.recentEnquiries.length > 0 ? (
              stats.recentEnquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="p-3.5 bg-offwhite border border-burgundy/10 flex items-center justify-between gap-4 hover:border-burgundy/30 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-brandDark truncate">{enq.name}</p>
                    <p className="text-xs text-brandMuted font-mono">{enq.phone} • {enq.requirement}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`inline-block px-2 py-0.5 text-[10px] uppercase font-mono tracking-wider font-medium rounded-sm ${
                      enq.status === 'New' ? 'bg-amber-100 text-amber-800' :
                      enq.status === 'Converted' ? 'bg-green-100 text-green-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {enq.status}
                    </span>
                    <span className="block text-[10px] text-brandMuted mt-1">
                      {new Date(enq.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-brandMuted py-6 text-center">No client enquiries recorded yet.</p>
            )}
          </div>
        </div>

        {/* Recent Projects Showcase */}
        <div className="lg:col-span-5 bg-white border border-burgundy/15 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5 pb-3 border-b border-burgundy/10">
            <div>
              <h3 className="font-display text-lg text-brandDark">Live Projects</h3>
              <p className="text-xs text-brandMuted">Categorized by design style</p>
            </div>
            <button
              onClick={() => onNavigate('projects')}
              className="text-xs uppercase tracking-wider font-semibold text-burgundy hover:underline inline-flex items-center gap-1"
            >
              <span>Manage</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {stats?.recentProjects && stats.recentProjects.map((p) => (
              <div key={p.id} className="flex items-center gap-3 p-2 bg-offwhite border border-burgundy/10">
                <img src={p.coverImage} alt={p.title} className="w-14 h-11 object-cover shrink-0 bg-brandCharcoal/10" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-brandDark truncate">{p.title}</p>
                  <span className="text-[10px] text-burgundy uppercase font-mono tracking-wider">{p.style}</span>
                </div>
                <span className={`text-[10px] font-mono px-2 py-0.5 ${p.is_published ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                  {p.is_published ? 'Live' : 'Draft'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Audit Log Strip for Super Admin */}
      {user?.role === 'Super Admin' && stats?.recentLogs && stats.recentLogs.length > 0 && (
        <div className="bg-white border border-burgundy/15 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-burgundy/10">
            <h3 className="font-display text-base text-brandDark flex items-center gap-2">
              <Clock className="w-4 h-4 text-burgundy" />
              <span>Real-Time Audit Trail (Super Admin Visibility)</span>
            </h3>
            <button
              onClick={() => onNavigate('activity-logs')}
              className="text-xs text-burgundy font-medium hover:underline"
            >
              Full Audit Log →
            </button>
          </div>

          <div className="space-y-2 text-xs">
            {stats.recentLogs.map((log) => (
              <div key={log.id} className="flex flex-col sm:flex-row sm:items-center justify-between py-2 border-b border-burgundy/5 text-brandMuted gap-1.5">
                <div className="flex flex-wrap items-center gap-2 min-w-0">
                  <span className="font-mono text-[10px] text-burgundy bg-burgundy/10 px-1.5 py-0.5 rounded-sm shrink-0">
                    {log.action}
                  </span>
                  <span className="text-brandDark text-xs break-words">{log.details}</span>
                  <span className="text-[10px] sm:text-[11px] text-brandMuted/70 font-mono">({log.user_email})</span>
                </div>
                <span className="font-mono text-[10px] text-brandMuted shrink-0">
                  {new Date(log.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
