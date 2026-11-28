import React, { useState, useEffect } from 'react';
import { X, ArrowUpRight, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Scroll spy to track active section and header scrolled styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Section scroll spy with header offset
      const sections = ['hero', 'our-story', 'categories', 'why-choose-us', 'projects', 'our-work', 'contact'];
      const scrollPosition = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Body and documentElement scroll locking when mobile menu drawer is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isMenuOpen]);

  // Keyboard accessibility: Escape key closes navigation drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const navLinks = [
    { label: 'Home', target: 'hero' },
    { label: 'Our Story', target: 'our-story' },
    { label: 'Categories', target: 'categories' },
    { label: 'Why Choose Us', target: 'why-choose-us' },
    { label: 'Projects', target: 'projects' },
    { label: 'Our Work', target: 'our-work' },
    { label: 'Contact', target: 'contact' },
  ];

  const handleLinkClick = (target: string) => {
    setIsMenuOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 pt-[env(safe-area-inset-top,0px)] ${
          isScrolled
            ? 'bg-[#FAF8F1] py-3.5 shadow-[0_4px_24px_rgba(48,32,31,0.14)] border-b border-burgundy/20 text-brandDark'
            : 'bg-brandCharcoal/85 backdrop-blur-sm py-4 sm:py-5 text-white border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Brand Identity */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('hero');
            }}
            className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/50 rounded-sm py-1"
            aria-label="Rangmahal by Shantam Home"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-beige/40 shadow-sm shrink-0 bg-burgundy-deep transition-transform duration-300 group-hover:scale-105">
              <img 
                src="/images/rangmahal-logo.png" 
                alt="Rangmahal by Shantam Official Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className={`block font-display tracking-widest text-sm sm:text-base font-semibold uppercase leading-tight transition-colors ${
                isScrolled ? 'text-burgundy' : 'text-white'
              }`}>
                Rangmahal
              </span>
              <span className={`block text-[10px] sm:text-[11px] tracking-ultra uppercase font-medium transition-colors ${
                isScrolled ? 'text-brandMuted' : 'text-beige/90'
              }`}>
                by Shantam
              </span>
            </div>
          </a>

          {/* Desktop Direct Navigation with Active Indicator */}
          <nav className="hidden lg:flex items-center space-x-7" aria-label="Desktop Navigation">
            {navLinks.filter(l => l.target !== 'contact').map((link) => {
              const isActive = activeSection === link.target;
              return (
                <button
                  key={link.target}
                  onClick={() => handleLinkClick(link.target)}
                  className={`text-xs uppercase tracking-widest font-medium transition-colors duration-200 relative py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40 ${
                    isActive
                      ? isScrolled ? 'text-burgundy font-semibold' : 'text-white font-semibold'
                      : isScrolled ? 'text-brandDark/75 hover:text-burgundy' : 'text-beige/85 hover:text-white'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span 
                      className={`absolute bottom-0 left-0 right-0 h-0.5 transition-all duration-300 ${
                        isScrolled ? 'bg-burgundy' : 'bg-beige'
                      }`} 
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions: Direct Contact & Hamburger Menu */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Direct Contact Button */}
            <button
              onClick={() => handleLinkClick('contact')}
              className={`hidden sm:inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold px-4 py-2.5 min-h-[44px] rounded-none transition-all duration-300 border focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40 ${
                activeSection === 'contact'
                  ? 'border-burgundy bg-burgundy-dark text-white shadow-md'
                  : isScrolled
                    ? 'border-burgundy bg-burgundy text-beige hover:bg-burgundy-dark hover:text-white shadow-sm'
                    : 'border-beige bg-beige/10 text-beige hover:bg-beige hover:text-burgundy backdrop-blur-sm'
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Contact</span>
            </button>

            {/* Three-Line Hamburger Menu Toggle (Accessible 44x44px touch target) */}
            <button
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open Navigation Menu"
              aria-expanded={isMenuOpen}
              className={`min-w-[44px] min-h-[44px] flex items-center justify-center p-2.5 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/50 rounded-sm ${
                isScrolled ? 'text-burgundy hover:text-burgundy-dark' : 'text-white hover:text-beige'
              }`}
            >
              <div className="w-6 h-5 flex flex-col justify-between items-end">
                <span className={`h-0.5 w-6 transition-colors duration-300 ${isScrolled ? 'bg-burgundy' : 'bg-white'}`}></span>
                <span className={`h-0.5 w-4.5 transition-colors duration-300 ${isScrolled ? 'bg-burgundy' : 'bg-white'}`}></span>
                <span className={`h-0.5 w-6 transition-colors duration-300 ${isScrolled ? 'bg-burgundy' : 'bg-white'}`}></span>
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Luxury Slide-Out Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-visibility duration-300 ${
          isMenuOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Menu"
      >
        {/* Backdrop (Click to close + touch protection) */}
        <div
          onClick={() => setIsMenuOpen(false)}
          onTouchMove={(e) => e.preventDefault()}
          className={`absolute inset-0 bg-brandCharcoal/80 backdrop-blur-sm transition-opacity duration-300 ${
            isMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Panel with iOS safe-area inset top and bottom */}
        <div
          className={`absolute top-0 right-0 bottom-0 w-full max-w-md bg-offwhite shadow-2xl transition-transform duration-300 ease-out flex flex-col justify-between p-6 sm:p-10 border-l border-burgundy/15 pt-[max(1.5rem,env(safe-area-inset-top,0px))] pb-[max(1.5rem,env(safe-area-inset-bottom,0px))] ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Top Bar inside Drawer */}
          <div className="flex items-center justify-between pb-6 border-b border-burgundy/10">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-burgundy/30 shadow-sm shrink-0 bg-burgundy-deep">
                <img 
                  src="/images/rangmahal-logo.png" 
                  alt="Rangmahal by Shantam Official Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="block font-display tracking-widest text-base font-semibold uppercase text-burgundy">
                  Rangmahal
                </span>
                <span className="block text-[10px] tracking-ultra uppercase text-brandMuted">
                  by Shantam
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close Navigation Menu"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-brandDark hover:text-burgundy transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links List with Active Indication */}
          <nav className="py-6 space-y-2 overflow-y-auto flex-1" aria-label="Mobile Navigation Links">
            {navLinks.map((link, idx) => {
              const isActive = activeSection === link.target;
              return (
                <div key={link.target} className="overflow-hidden">
                  <button
                    onClick={() => handleLinkClick(link.target)}
                    className={`w-full text-left group flex items-center justify-between py-3 min-h-[44px] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/30 ${
                      isActive ? 'text-burgundy font-semibold' : 'text-brandDark hover:text-burgundy'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="flex items-center gap-4">
                      <span className={`font-mono text-xs transition-colors ${
                        isActive ? 'text-burgundy font-bold' : 'text-brandMuted/70 group-hover:text-burgundy'
                      }`}>
                        0{idx + 1}
                      </span>
                      <span className="font-display text-xl sm:text-2xl tracking-wide group-hover:translate-x-1.5 transition-transform duration-300">
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRight className={`w-4 h-4 transition-opacity text-burgundy ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`} />
                  </button>
                </div>
              );
            })}
          </nav>

          {/* Drawer Footer info */}
          <div className="pt-6 border-t border-burgundy/10 space-y-4 text-xs text-brandMuted">
            <div>
              <p className="font-medium text-brandDark uppercase tracking-wider text-[11px] mb-1">Direct Enquiries</p>
              <p className="font-mono">{siteConfig.contact.phoneDisplay}</p>
              <p className="font-mono">{siteConfig.contact.email}</p>
            </div>
            <div className="flex items-center justify-between pt-2">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-burgundy font-medium hover:underline inline-flex items-center gap-1.5 py-1"
              >
                <span>Instagram {siteConfig.social.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span className="text-[10px] tracking-widest uppercase">Atelier</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};