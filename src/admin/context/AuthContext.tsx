import React, { createContext, useContext, useState, useEffect } from 'react';

export interface AdminUserProfile {
  id: string;
  email: string;
  name: string;
  role: 'Super Admin' | 'Content Manager' | 'Enquiry Manager' | 'Media Manager';
}

interface AuthContextType {
  user: AdminUserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  hasRole: (...roles: AdminUserProfile['role'][]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AdminUserProfile | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('rangmahal_admin_token'));
  const [isLoading, setIsLoading] = useState(true);

  // Check current session on mount
  useEffect(() => {
    const checkSession = async () => {
      try {
        const storedToken = localStorage.getItem('rangmahal_admin_token');
        const headers: HeadersInit = { 'Content-Type': 'application/json' };
        if (storedToken) {
          headers['Authorization'] = `Bearer ${storedToken}`;
        }

        const res = await fetch('/api/auth/me', {
          credentials: 'include',
          headers
        });

        if (res.ok) {
          const data = await res.json();
          if (data.success && data.user) {
            setUser(data.user);
          } else {
            setUser(null);
            localStorage.removeItem('rangmahal_admin_token');
          }
        } else {
          setUser(null);
          localStorage.removeItem('rangmahal_admin_token');
        }
      } catch (err) {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setUser(data.user);
        setToken(data.token);
        if (data.token) {
          localStorage.setItem('rangmahal_admin_token', data.token);
        }
        return { success: true };
      } else {
        return { success: false, error: data.error || 'Authentication failed.' };
      }
    } catch (err: any) {
      return { success: false, error: 'Network error connecting to authentication service.' };
    }
  };

  const logout = async () => {
    try {
      const storedToken = localStorage.getItem('rangmahal_admin_token');
      const headers: HeadersInit = {};
      if (storedToken) headers['Authorization'] = `Bearer ${storedToken}`;

      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
        headers
      });
    } catch (e) {
      console.error('Logout error:', e);
    } finally {
      setUser(null);
      setToken(null);
      localStorage.removeItem('rangmahal_admin_token');
      window.location.href = '/admin/login';
    }
  };

  const hasRole = (...roles: AdminUserProfile['role'][]) => {
    if (!user) return false;
    if (user.role === 'Super Admin') return true;
    return roles.includes(user.role);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        hasRole
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
