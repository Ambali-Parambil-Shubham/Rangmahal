import React from 'react';
import { ArrowRight, Images } from 'lucide-react';
import { SpaceCategory } from '../types';
import { siteConfig } from '../config/siteConfig';

interface CategoriesProps {
  onSelectCategory: (category: SpaceCategory) => void;
}

export const Categories: React.FC<CategoriesProps> = ({ onSelectCategory }) => {
  return (
    <section id="categories" className="py-20 sm:py-24 lg:py-32 bg-offwhite border-b border-burgundy/10 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Identification */}
        <div className="flex items-center gap-3 sm:gap-4 mb-10 sm:mb-16">
          <span className="text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-burgundy font-medium">
            02 / Spatial Typologies
          </span>
          <div className="h-px bg-burgundy/20 flex-1" />
          <span className="text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-brandMuted hidden sm:block">
            Dedicated Spatial Galleries
          </span>
        </div>

        {/* Section Title & Architectural Brief */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <span className="text-xs font-serif italic text-burgundy block mb-2">
            Zoned Spatial Architecture
          </span>
          <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl text-brandDark tracking-tight leading-tight">
            Explore Dedicated Spatial Environments
          </h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-base text-brandDark/80 font-light leading-relaxed">
            Every interior zone demands its own cadence, acoustic quality, and functional hierarchy. Select a space below to inspect its dedicated architectural gallery.
          </p>
        </div>

        {/* Categories Grid — Entire card clickable, opens category gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {siteConfig.categories.map((category, index) => (
            <div
              key={category.id}
              onClick={() => onSelectCategory(category)}
              className="group cursor-pointer bg-white border border-burgundy/15 shadow-sm hover:border-burgundy/40 hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/50"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectCategory(category);
                }
              }}
              aria-label={`View ${category.title} Gallery`}
            >
              {/* Cover Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden bg-brandCharcoal/10">
                <img
                  src={category.coverImage}
                  alt={category.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brandCharcoal/80 via-brandCharcoal/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                
                {/* Photo Count Badge */}
                <div className="absolute top-3.5 right-3.5 px-2.5 py-1 bg-brandCharcoal/80 backdrop-blur-md text-beige text-[10px] sm:text-[11px] font-mono tracking-wider flex items-center gap-1.5 border border-white/20">
                  <Images className="w-3.5 h-3.5" />
                  <span>{category.gallery.length} Photos</span>
                </div>

                {/* Typology Index */}
                <div className="absolute bottom-3.5 left-3.5 text-white text-[10px] sm:text-[11px] font-mono tracking-widest uppercase">
                  TYPOLOGY 0{index + 1}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-lg sm:text-xl text-brandDark group-hover:text-burgundy transition-colors duration-300">
                    {category.title}
                  </h3>
                  <p className="text-xs text-burgundy/90 font-serif italic mt-1 mb-2.5">
                    {category.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-brandDark/75 line-clamp-2 font-light leading-relaxed">
                    {category.description}
                  </p>
                </div>

                {/* View Gallery Link Indicator */}
                <div className="pt-4 sm:pt-5 mt-4 sm:mt-5 border-t border-burgundy/10 flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-burgundy group-hover:text-burgundy-dark min-h-[40px]">
                  <span>Open Space Gallery</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};