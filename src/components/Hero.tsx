import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface HeroProps {
  onExploreWork: () => void;
  onContactClick: () => void;
  onDiscoverStudio?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onContactClick, onDiscoverStudio }) => {
  const handleDiscoverClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onDiscoverStudio) {
      onDiscoverStudio();
    } else {
      const el = document.getElementById('our-story');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-[92vh] min-h-[100dvh] lg:min-h-screen flex flex-col justify-between bg-brandCharcoal text-white pt-24 sm:pt-28 pb-8 overflow-hidden scroll-mt-24"
    >
      {/* Background Architectural Photography — Static, LCP Optimized with high priority */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=85"
          srcSet="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=768&q=80 768w, https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1440&q=85 1440w, https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=85 2200w"
          sizes="100vw"
          alt="Architectural Interior by Rangmahal by Shantam"
          className="w-full h-full object-cover object-center opacity-60 pointer-events-none select-none"
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
        {/* Subtle, natural vignette without aggressive purple/blue gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-brandCharcoal via-brandCharcoal/50 to-brandCharcoal/40 pointer-events-none" />
        <div className="absolute inset-0 bg-burgundy-deep/20 mix-blend-multiply pointer-events-none" />
      </div>

      {/* Main Editorial Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-10 sm:py-14 lg:py-16">
        <div className="max-w-3xl">
          {/* Studio Geographic Footprint — Understated & Authentic */}
          <div className="flex items-center gap-2 sm:gap-3 text-beige/80 text-[10px] sm:text-[11px] font-mono uppercase tracking-widest mb-4 sm:mb-6 border-l-2 border-burgundy pl-3">
            <span>Prayagraj</span>
            <span>•</span>
            <span>Lucknow</span>
            <span>•</span>
            <span>Varanasi</span>
          </div>

          {/* Headline — Masterful Serif Display Typography */}
          <h1 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-white leading-[1.1] tracking-tight mb-4 sm:mb-6">
            Rangmahal <br />
            <span className="font-serif italic text-beige font-light">by Shantam</span>
          </h1>

          {/* Subtitle Statement — Concrete, Authentic & Human */}
          <p className="text-xs sm:text-base md:text-lg text-beige/90 font-light leading-relaxed max-w-2xl mb-8 sm:mb-10 text-left">
            Interior architecture and bespoke residential design. From expansive private homes and turnkey apartments to distinguished executive chambers, we craft spaces grounded in architectural proportion, quiet balance, and enduring materiality.
          </p>

          {/* Actions — Sharp, Sophisticated, Accessible Touch Targets (min 44px) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <button
              onClick={onExploreWork}
              className="px-7 py-3.5 sm:py-4 min-h-[48px] bg-beige text-burgundy-dark hover:bg-white hover:text-burgundy transition-colors duration-200 font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2 rounded-none focus:outline-none focus-visible:ring-2 focus-visible:ring-beige"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={onContactClick}
              className="px-7 py-3.5 sm:py-4 min-h-[48px] bg-transparent hover:bg-white/10 text-beige border border-beige/40 hover:border-beige transition-colors duration-200 font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2.5 rounded-none backdrop-blur-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-beige"
            >
              <MessageCircle className="w-4 h-4 text-beige" />
              <span>WhatsApp Consultation</span>
            </button>
          </div>
        </div>
      </div>

      {/* Editorial Bottom Meta Strip — High-end Architectural Publication Feel */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full border-t border-white/15 pt-4 sm:pt-5 pb-safe flex flex-col md:flex-row items-start md:items-center justify-between text-[10px] sm:text-[11px] font-mono text-beige/70 gap-2 sm:gap-3">
        <div className="flex flex-wrap items-center gap-2 sm:gap-6">
          <span className="text-beige/90 uppercase tracking-wider font-semibold">100,000+ Sq.Ft Underway</span>
          <span className="hidden sm:inline">•</span>
          <span className="text-beige/70">Turnkey Architecture & Bespoke Joinery</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-6">
          <span className="tracking-wider">Hotline: {siteConfig.contact.phoneDisplay}</span>
          <span>•</span>
          <a 
            href="#our-story" 
            onClick={handleDiscoverClick}
            className="text-beige hover:underline uppercase tracking-wider inline-flex items-center gap-1 cursor-pointer"
          >
            <span>Discover Studio</span>
            <span>↓</span>
          </a>
        </div>
      </div>
    </section>
  );
};