import React from 'react';
import { ArrowUpRight, Instagram, Phone, Mail, MapPin } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const navLinks = [
    { label: 'Home', target: 'hero' },
    { label: 'Our Story', target: 'our-story' },
    { label: 'Categories', target: 'categories' },
    { label: 'Why Choose Us', target: 'why-choose-us' },
    { label: 'Projects', target: 'projects' },
    { label: 'Our Work', target: 'our-work' },
    { label: 'Contact', target: 'contact' },
  ];

  return (
    <footer className="bg-burgundy-deep text-beige border-t border-burgundy/30">
      {/* Instagram Visual Showcase Strip */}
      <div className="border-b border-burgundy/40 py-10 px-4 sm:px-6 lg:px-8 bg-burgundy-dark/60">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-beige/80 text-xs uppercase tracking-widest mb-1">
              <Instagram className="w-3.5 h-3.5 text-beige" />
              <span>Official Instagram Gallery</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl text-white">
              Follow @rangmahalbyshantam
            </h3>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] bg-beige text-burgundy text-xs uppercase tracking-widest font-semibold hover:bg-white transition-all shadow-sm"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {siteConfig.social.youtube && (
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] bg-burgundy/80 text-beige border border-beige/30 text-xs uppercase tracking-widest font-semibold hover:bg-burgundy hover:text-white transition-all shadow-sm"
              >
                <span>YouTube Tours</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Curated Instagram Preview Feed */}
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
          {siteConfig.instagramShowcase.map((post) => (
            <a
              key={post.id}
              href={post.postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden bg-brandCharcoal/40 border border-beige/10 block"
            >
              <img
                src={post.imageUrl}
                alt={post.caption}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-burgundy-dark/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-3 text-center">
                <Instagram className="w-5 h-5 text-beige" />
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden border border-beige/40 shadow-sm shrink-0 bg-burgundy-deep">
                <img 
                  src="/images/rangmahal-logo.png" 
                  alt="Rangmahal by Shantam Official Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="block font-display tracking-widest text-base font-semibold uppercase text-white">
                  Rangmahal
                </span>
                <span className="block text-[11px] tracking-ultra uppercase text-beige/80">
                  by Shantam
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-beige/80 font-light leading-relaxed max-w-sm pt-2">
              Architecture & luxury interior design. Sculpting timeless residential and commercial sanctuaries grounded in architectural cohesion and bespoke materiality.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display text-sm tracking-widest uppercase text-white font-semibold">
              Navigation
            </h4>
            <ul className="space-y-1.5 text-xs text-beige/80">
              {navLinks.map((link) => (
                <li key={link.target}>
                  <button
                    onClick={() => onNavigate(link.target)}
                    className="hover:text-white transition-colors uppercase tracking-wider text-left py-1.5 min-h-[36px] flex items-center focus:outline-none focus-visible:ring-1 focus-visible:ring-beige"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio & Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display text-sm tracking-widest uppercase text-white font-semibold">
              Studio & Enquiries
            </h4>
            <div className="space-y-3 text-xs text-beige/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-beige/70 shrink-0 mt-0.5" />
                <span>{siteConfig.contact.address.line1}, {siteConfig.contact.address.cityState}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-beige/70 shrink-0" />
                <span className="font-mono">{siteConfig.contact.phoneDisplay}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-beige/70 shrink-0" />
                <span className="font-mono">{siteConfig.contact.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-10 mt-10 sm:pt-12 sm:mt-12 border-t border-burgundy/40 pb-[max(1.5rem,env(safe-area-inset-bottom,0px))] flex flex-col sm:flex-row items-center justify-between text-xs text-beige/60 gap-4">
          <p>
            &copy; {new Date().getFullYear()} Rangmahal by Shantam. All rights reserved.
          </p>
          <p className="text-[11px] text-beige/50">
            Official website & client portfolio repository
          </p>
        </div>
      </div>
    </footer>
  );
};
