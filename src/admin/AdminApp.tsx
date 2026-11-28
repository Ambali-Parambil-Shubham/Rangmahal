import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import { LoginPage } from './pages/LoginPage';
import { AdminLayout } from './components/AdminLayout';
import { DashboardOverview } from './pages/DashboardOverview';
import { ProjectsManager } from './pages/ProjectsManager';
import { CategoriesManager } from './pages/CategoriesManager';
import { OurWorkManager } from './pages/OurWorkManager';
import { EnquiriesManager } from './pages/EnquiriesManager';
import { MediaLibrary } from './pages/MediaLibrary';
import { ContentManager } from './pages/ContentManager';
import { UsersManager } from './pages/UsersManager';
import { ActivityLogs } from './pages/ActivityLogs';
import { SettingsManager } from './pages/SettingsManager';

export const AdminApp: React.FC = () => {
  const { isAuthenticated, isLoading, hasRole } = useAuth();
  
  // Extract initial module from URL (e.g. /admin/projects -> 'projects')
  const getInitialModule = () => {
    const pathname = window.location.pathname;
    const parts = pathname.split('/').filter(Boolean);
    if (parts.length >= 2 && parts[0] === 'admin') {
      const sub = parts[1];
      if (sub === 'login') return 'dashboard';
      return sub;
    }
    return 'dashboard';
  };

  const [currentModule, setCurrentModule] = useState<string>(getInitialModule);

  // Sync browser URL when module changes
  const handleSelectModule = (mod: string) => {
    setCurrentModule(mod);
    window.history.pushState(null, '', `/admin/${mod}`);
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentModule(getInitialModule());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-brandCharcoal flex items-center justify-center">
        <div className="text-center text-beige">
          <div className="w-10 h-10 border-2 border-beige border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs uppercase font-mono tracking-widest">Verifying Administrator Session...</p>
        </div>
      </div>
    );
  }

  // Not authenticated? Update browser URL and render Login Page
  if (!isAuthenticated) {
    if (window.location.pathname !== '/admin/login') {
      window.history.replaceState(null, '', '/admin/login');
    }
    return <LoginPage onSuccess={() => handleSelectModule('dashboard')} />;
  }

  // Permission check for current module
  const canAccessModule = (mod: string): boolean => {
    switch (mod) {
      case 'dashboard': return true;
      case 'projects':
      case 'categories':
      case 'our-work':
      case 'homepage':
      case 'story':
      case 'contact':
        return hasRole('Content Manager');
      case 'media':
        return hasRole('Content Manager', 'Media Manager');
      case 'enquiries':
        return hasRole('Enquiry Manager');
      case 'users':
      case 'activity-logs':
      case 'settings':
      case 'seo':
      case 'appearance':
        return hasRole('Super Admin');
      default:
        return false;
    }
  };

  const isAllowed = canAccessModule(currentModule);

  // Render Admin Layout with selected module
  return (
    <AdminLayout currentModule={currentModule} onSelectModule={handleSelectModule}>
      {!isAllowed ? (
        <div className="bg-white border border-red-200 p-8 text-center max-w-lg mx-auto my-12 shadow-sm">
          <div className="w-12 h-12 bg-red-100 text-red-700 rounded-full flex items-center justify-center mx-auto mb-3">
            <span className="font-mono font-bold text-lg">403</span>
          </div>
          <h3 className="font-display text-lg text-brandDark mb-1">Access Restricted</h3>
          <p className="text-xs text-brandMuted mb-5">
            Your authenticated account role does not have permission to view or manage the <strong className="text-brandDark uppercase font-mono">{currentModule}</strong> module.
          </p>
          <button
            onClick={() => handleSelectModule('dashboard')}
            className="px-5 py-2 bg-burgundy hover:bg-burgundy-dark text-beige font-semibold text-xs uppercase tracking-wider transition-colors"
          >
            Return to Authorized Dashboard
          </button>
        </div>
      ) : (
        <>
          {currentModule === 'dashboard' && <DashboardOverview onNavigate={handleSelectModule} />}
          {currentModule === 'projects' && <ProjectsManager />}
          {currentModule === 'categories' && <CategoriesManager />}
          {currentModule === 'our-work' && <OurWorkManager />}
          {currentModule === 'media' && <MediaLibrary />}
          {currentModule === 'enquiries' && <EnquiriesManager />}
          {(currentModule === 'homepage' || currentModule === 'story' || currentModule === 'contact') && (
            <ContentManager />
          )}
          {currentModule === 'users' && <UsersManager />}
          {currentModule === 'activity-logs' && <ActivityLogs />}
          {(currentModule === 'settings' || currentModule === 'seo' || currentModule === 'appearance') && (
            <SettingsManager />
          )}
        </>
      )}
    </AdminLayout>
  );
};
