import React, { useState } from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  Building2,
  Grid,
  Image,
  MessageSquare,
  Home,
  Phone,
  Search,
  Users,
  History,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Shield,
  Palette
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface AdminLayoutProps {
  currentModule: string;
  onSelectModule: (module: string) => void;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  currentModule,
  onSelectModule,
  children
}) => {
  const { user, logout, hasRole } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Body scroll locking when admin mobile menu is open
  React.useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Escape key handler
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Navigation Items with RBAC permission mapping
  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      allowed: true
    },
    {
      id: 'projects',
      label: 'Projects CMS',
      icon: Building2,
      allowed: hasRole('Content Manager')
    },
    {
      id: 'categories',
      label: 'Space Categories',
      icon: FolderKanban,
      allowed: hasRole('Content Manager')
    },
    {
      id: 'our-work',
      label: 'Our Work Gallery',
      icon: Grid,
      allowed: hasRole('Content Manager')
    },
    {
      id: 'media',
      label: 'Media Library',
      icon: Image,
      allowed: hasRole('Content Manager', 'Media Manager')
    },
    {
      id: 'enquiries',
      label: 'Enquiries & Leads',
      icon: MessageSquare,
      allowed: hasRole('Enquiry Manager')
    },
    {
      id: 'homepage',
      label: 'Hero & Content',
      icon: Home,
      allowed: hasRole('Content Manager')
    },
    {
      id: 'contact',
      label: 'Studio & Contact',
      icon: Phone,
      allowed: hasRole('Content Manager')
    },
    {
      id: 'seo',
      label: 'SEO Management',
      icon: Search,
      allowed: hasRole('Super Admin')
    },
    {
      id: 'appearance',
      label: 'Appearance',
      icon: Palette,
      allowed: hasRole('Super Admin')
    },
    {
      id: 'users',
      label: 'Admin Users',
      icon: Users,
      allowed: hasRole('Super Admin')
    },
    {
      id: 'activity-logs',
      label: 'Activity Logs',
      icon: History,
      allowed: hasRole('Super Admin')
    },
    {
      id: 'settings',
      label: 'Settings & Backups',
      icon: Settings,
      allowed: hasRole('Super Admin')
    }
  ];

  const handleNavClick = (moduleId: string) => {
    onSelectModule(moduleId);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-offwhite flex text-brandDark">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-brandCharcoal text-beige border-r border-burgundy/30 shrink-0">
        {/* Brand Monogram & Studio Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-beige/40 shadow-sm shrink-0 bg-burgundy-deep">
              <img 
                src="/images/rangmahal-logo.png" 
                alt="Rangmahal by Shantam Official Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="block font-display tracking-widest text-sm font-semibold uppercase text-white">
                Rangmahal
              </span>
              <span className="block text-[10px] tracking-ultra uppercase text-beige/70">
                Studio CMS
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Modules (Strictly filtered by user's role) */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1.5 scrollbar-none">
          {navItems.filter(item => item.allowed).map((item) => {
            const Icon = item.icon;
            const isActive = currentModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-medium tracking-wide transition-colors text-left rounded-sm ${
                  isActive
                    ? 'bg-burgundy text-white font-semibold shadow-sm'
                    : 'text-beige/80 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-beige' : 'text-beige/60'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Card & Logout */}
        <div className="p-4 border-t border-white/10 bg-brandCharcoal/80">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs font-semibold text-white truncate max-w-[140px]">{user?.name}</p>
              <div className="inline-flex items-center gap-1 mt-0.5">
                <Shield className="w-3 h-3 text-burgundy-soft" />
                <span className="text-[10px] text-beige/70 uppercase tracking-wider font-mono">{user?.role}</span>
              </div>
            </div>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              title="Open Public Website"
              className="p-2 text-beige/70 hover:text-white hover:bg-white/5 rounded-sm transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 py-2 text-xs uppercase tracking-widest text-red-300 hover:text-white hover:bg-red-900/40 border border-red-900/40 transition-colors rounded-sm"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Secure Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="bg-white border-b border-burgundy/10 px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Navigation Menu"
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center -ml-2 text-brandDark hover:text-burgundy rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h2 className="font-display text-lg text-brandDark capitalize">
                {navItems.find(i => i.id === currentModule)?.label || currentModule}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs text-brandMuted hover:text-burgundy transition-colors"
            >
              <span>Live Public Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <div className="h-4 w-px bg-burgundy/20 hidden sm:block" />
            <div className="text-right">
              <span className="text-xs font-semibold text-brandDark block">{user?.name}</span>
              <span className="text-[10px] text-burgundy font-medium uppercase font-mono">{user?.role}</span>
            </div>
          </div>
        </header>

        {/* Scrollable Viewport */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      {/* Mobile Drawer with Safe Area Support */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Admin Navigation Drawer"
        >
          <div className="fixed inset-0 bg-brandCharcoal/80 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-brandCharcoal text-beige pt-[env(safe-area-inset-top,0px)] pb-[env(safe-area-inset-bottom,0px)] shadow-2xl">
            <div className="p-4 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-beige/40 shadow-sm shrink-0 bg-burgundy-deep">
                  <img 
                    src="/images/rangmahal-logo.png" 
                    alt="Rangmahal by Shantam Official Logo" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-display tracking-widest text-sm uppercase text-white">Rangmahal CMS</span>
              </div>
              <button 
                onClick={() => setMobileMenuOpen(false)} 
                aria-label="Close menu"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-beige/70 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
              {navItems.filter(item => item.allowed).map((item) => {
                const Icon = item.icon;
                const isActive = currentModule === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 min-h-[44px] text-xs text-left rounded-sm ${
                      isActive ? 'bg-burgundy text-white font-semibold' : 'text-beige/80 hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="p-4 border-t border-white/10">
              <button 
                onClick={logout} 
                className="w-full py-2.5 min-h-[44px] bg-red-900/40 text-red-300 text-xs uppercase tracking-wider flex items-center justify-center gap-2 rounded-sm hover:bg-red-900/60 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
