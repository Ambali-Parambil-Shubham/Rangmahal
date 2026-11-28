import React, { useState } from 'react';
import { Maximize2, Instagram, ArrowUpRight } from 'lucide-react';
import { PortfolioWorkItem } from '../types';
import { siteConfig } from '../config/siteConfig';

interface OurWorkProps {
  onOpenLightbox: (images: { url: string; caption: string }[], initialIndex: number) => void;
}

export const OurWork: React.FC<OurWorkProps> = ({ onOpenLightbox }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Living Room', 'Master Bedroom', 'Kitchen', 'Bathroom', 'Wardrobe', 'Commercial'];

  const filteredWork = selectedCategory === 'All'
    ? siteConfig.ourWork
    : siteConfig.ourWork.filter(item => item.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  const handleImageClick = (clickedItem: PortfolioWorkItem) => {
    const images = filteredWork.map(w => ({
      url: w.imageUrl,
      caption: `${w.title} — ${w.category} (${w.style})`
    }));
    const index = filteredWork.findIndex(w => w.id === clickedItem.id);
    onOpenLightbox(images, index >= 0 ? index : 0);
  };

  return (
    <section id="our-work" className="py-20 sm:py-24 lg:py-32 bg-beige-light border-b border-burgundy/10 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Identification — Explicitly SEPARATE from Projects */}
        <div className="flex items-center gap-3 sm:gap-4 mb-10 sm:mb-16">
          <span className="text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-burgundy font-medium">
            05 / Collective Portfolio
          </span>
          <div className="h-px bg-burgundy/20 flex-1" />
          <span className="text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-brandMuted hidden sm:block">
            Archival Installations
          </span>
        </div>

        {/* Section Header */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <span className="text-xs font-serif italic text-burgundy block mb-2">
            Execution Retrospective
          </span>
          <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl text-brandDark tracking-tight leading-tight">
            Our Work
          </h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-base text-brandDark/80 font-light leading-relaxed">
            A comprehensive visual retrospective of interior architecture, bespoke millwork, and refined atmospheres realized across Uttar Pradesh.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 sm:mb-10 no-scrollbar border-b border-burgundy/15 -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-4 py-2.5 min-h-[44px] text-xs uppercase tracking-widest transition-all duration-200 border-b-2 -mb-px flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40 ${
                selectedCategory === cat
                  ? 'border-burgundy text-burgundy font-semibold'
                  : 'border-transparent text-brandDark/70 hover:text-burgundy'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Editorial Grid Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {filteredWork.map((item) => (
            <div
              key={item.id}
              onClick={() => handleImageClick(item)}
              className="group cursor-pointer bg-white border border-burgundy/15 shadow-sm hover:border-burgundy/40 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleImageClick(item);
                }
              }}
              aria-label={`View photo: ${item.title}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-brandCharcoal/10">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                {/* Hover Veil */}
                <div className="absolute inset-0 bg-brandCharcoal/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="px-4 py-2 bg-offwhite text-brandDark text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-lg">
                    <Maximize2 className="w-3.5 h-3.5 text-burgundy" />
                    <span>Enlarge Photo</span>
                  </span>
                </div>
                
                {/* Category Tag */}
                <div className="absolute top-3 left-3 px-2.5 py-1 bg-brandCharcoal/80 backdrop-blur-md text-beige text-[10px] font-mono tracking-wider uppercase border border-white/20">
                  {item.category}
                </div>
              </div>

              {/* Caption Card */}
              <div className="p-4 sm:p-5 flex items-center justify-between bg-white border-t border-burgundy/10">
                <div>
                  <h4 className="font-display text-sm sm:text-base text-brandDark group-hover:text-burgundy transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-brandDark/70 font-light mt-0.5">
                    Style: {item.style} {item.locationTag ? `• ${item.locationTag}` : ''}
                  </p>
                </div>
                {item.instagramReelUrl && (
                  <a
                    href={item.instagramReelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-[10px] uppercase font-mono tracking-wider px-2 py-1 min-h-[36px] bg-burgundy/10 hover:bg-burgundy hover:text-white text-burgundy border border-burgundy/20 transition-colors"
                  >
                    <Instagram className="w-3 h-3" />
                    <span>Reel</span>
                    <ArrowUpRight className="w-2.5 h-2.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};