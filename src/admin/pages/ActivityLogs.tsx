import React, { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import { adminApi } from '../services/api';

export const ActivityLogs: React.FC = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    setLoading(true);
    try {
      const res = await adminApi.get('/api/admin/activity-logs?limit=100');
      if (res.success) setLogs(res.data);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-xs text-brandMuted font-mono">Loading activity audit logs...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 border border-burgundy/15 shadow-sm">
        <div>
          <h2 className="font-display text-xl text-brandDark">Immutable Administrative Audit Trail</h2>
          <p className="text-xs text-brandMuted">
            Super Admin security log recording user actions, content updates, authentication events, and IP addresses.
          </p>
        </div>
        <button
          onClick={loadLogs}
          className="px-4 py-2 bg-offwhite border border-burgundy/20 text-xs text-brandDark hover:bg-beige flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5 text-burgundy" />
          <span>Refresh Logs</span>
        </button>
      </div>

      <div className="bg-white border border-burgundy/15 shadow-sm overflow-x-auto w-full">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-beige-light border-b border-burgundy/15 text-[11px] font-mono uppercase text-brandDark">
              <th className="p-4">Timestamp</th>
              <th className="p-4">Administrator</th>
              <th className="p-4">Event Action</th>
              <th className="p-4">Operation Details</th>
              <th className="p-4 text-right">IP Origin</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-burgundy/10 font-mono text-[11px]">
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-offwhite/80 transition-colors">
                <td className="p-4 text-brandMuted whitespace-nowrap">
                  {new Date(log.created_at).toLocaleString([], {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                  })}
                </td>
                <td className="p-4 font-semibold text-brandDark">{log.user_email}</td>
                <td className="p-4">
                  <span className="px-2 py-0.5 bg-burgundy/10 text-burgundy font-semibold rounded-sm">
                    {log.action}
                  </span>
                </td>
                <td className="p-4 text-brandDark font-sans text-xs">
                  {log.details}
                </td>
                <td className="p-4 text-right text-brandMuted">
                  {log.ip_address}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
