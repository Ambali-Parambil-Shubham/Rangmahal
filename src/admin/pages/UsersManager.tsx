import React, { useState, useEffect } from 'react';
import { Plus, Trash2, X, UserCheck, UserX } from 'lucide-react';
import { adminApi } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const UsersManager: React.FC = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState('');

  // Form states
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'Content Manager' | 'Enquiry Manager' | 'Media Manager' | 'Super Admin'>('Content Manager');
  const [password, setPassword] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await adminApi.get('/api/admin/users');
      if (res.success) setUsers(res.data);
    } catch (err: any) {
      setError(err.message || 'Failed to load administrator accounts.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-xs text-brandMuted font-mono">Loading administrator users...</div>;
  }

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !name.trim() || !password.trim()) {
      setError('All fields are required.');
      return;
    }

    try {
      await adminApi.post('/api/admin/users', {
        email,
        name,
        role,
        password
      });
      setIsModalOpen(false);
      setEmail('');
      setName('');
      setPassword('');
      loadUsers();
    } catch (err: any) {
      setError(err.message || 'Failed to create administrator account.');
    }
  };

  const toggleUserStatus = async (user: any) => {
    try {
      await adminApi.put(`/api/admin/users/${user.id}`, {
        is_active: !user.is_active
      });
      loadUsers();
    } catch (err: any) {
      alert(err.message || 'Failed to update user status.');
    }
  };

  const handleDeleteUser = async (user: any) => {
    if (!window.confirm(`Permanently remove administrator "${user.name}" (${user.email})?`)) return;

    try {
      await adminApi.delete(`/api/admin/users/${user.id}`);
      loadUsers();
    } catch (err: any) {
      alert(err.message || 'Failed to delete administrator.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 border border-burgundy/15 shadow-sm">
        <div>
          <h2 className="font-display text-xl text-brandDark">Administrator Management & Access Control</h2>
          <p className="text-xs text-brandMuted">
            Super Admin privileged area. Manage staff credentials, assign least-privilege roles, and deactivate accounts.
          </p>
        </div>
        <button
          onClick={() => { setError(''); setIsModalOpen(true); }}
          className="px-5 py-2.5 bg-burgundy hover:bg-burgundy-dark text-beige text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>New Administrator</span>
        </button>
      </div>

      {error && <div className="p-4 bg-red-50 text-red-700 text-xs border border-red-200">{error}</div>}

      <div className="bg-white border border-burgundy/15 shadow-sm overflow-x-auto w-full">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-beige-light border-b border-burgundy/15 text-[11px] font-mono uppercase text-brandDark">
              <th className="p-4">Administrator</th>
              <th className="p-4">Role & Scope</th>
              <th className="p-4">Account Status</th>
              <th className="p-4">Date Created</th>
              <th className="p-4">Last Login</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-burgundy/10">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-offwhite/80 transition-colors">
                <td className="p-4">
                  <p className="font-semibold text-brandDark">{u.name}</p>
                  <p className="text-brandMuted font-mono text-[11px]">{u.email}</p>
                </td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 text-[11px] font-mono font-semibold rounded-sm ${
                    u.role === 'Super Admin' ? 'bg-burgundy text-white' :
                    u.role === 'Content Manager' ? 'bg-amber-100 text-amber-900' :
                    u.role === 'Enquiry Manager' ? 'bg-blue-100 text-blue-900' :
                    'bg-green-100 text-green-900'
                  }`}>
                    {u.role}
                  </span>
                </td>
                <td className="p-4">
                  <button
                    onClick={() => toggleUserStatus(u)}
                    disabled={u.id === currentUser?.id}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-[10px] uppercase font-mono font-semibold ${
                      u.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    } disabled:opacity-50`}
                  >
                    {u.is_active ? <UserCheck className="w-3.5 h-3.5" /> : <UserX className="w-3.5 h-3.5" />}
                    <span>{u.is_active ? 'Active' : 'Suspended'}</span>
                  </button>
                </td>
                <td className="p-4 text-brandMuted font-mono">
                  {new Date(u.created_at).toLocaleDateString()}
                </td>
                <td className="p-4 text-brandMuted font-mono">
                  {u.last_login ? new Date(u.last_login).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Never'}
                </td>
                <td className="p-4 text-right">
                  {u.id !== currentUser?.id && (
                    <button
                      onClick={() => handleDeleteUser(u)}
                      className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-sm"
                      title="Delete User"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-brandCharcoal/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full p-6 sm:p-8 border border-burgundy/20 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-burgundy/15 mb-5">
              <h3 className="font-display text-lg text-brandDark">Create Administrator Account</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-brandMuted hover:text-burgundy">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold uppercase text-brandDark mb-1">Full Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Nikita Verma"
                  required
                  className="w-full p-2.5 bg-offwhite border border-burgundy/20"
                />
              </div>

              <div>
                <label className="block font-semibold uppercase text-brandDark mb-1">Administrator Email *</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. staff@rangmahalbyshantam.com"
                  required
                  className="w-full p-2.5 bg-offwhite border border-burgundy/20"
                />
              </div>

              <div>
                <label className="block font-semibold uppercase text-brandDark mb-1">Assigned Role & Scope *</label>
                <select
                  value={role}
                  onChange={(e: any) => setRole(e.target.value)}
                  className="w-full p-2.5 bg-offwhite border border-burgundy/20"
                >
                  <option value="Content Manager">Content Manager (Projects, Categories, Story)</option>
                  <option value="Enquiry Manager">Enquiry Manager (Client Leads & Follow-ups)</option>
                  <option value="Media Manager">Media Manager (Uploads & Assets)</option>
                  <option value="Super Admin">Super Admin (Universal Access)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold uppercase text-brandDark mb-1">Temporary Password (Min 8 chars) *</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  minLength={8}
                  className="w-full p-2.5 bg-offwhite border border-burgundy/20 font-mono"
                />
              </div>

              <div className="pt-4 border-t border-burgundy/15 flex items-center justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-burgundy/20">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-burgundy text-beige font-semibold uppercase">
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
