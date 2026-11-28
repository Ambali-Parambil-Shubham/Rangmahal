import React, { useEffect } from 'react';
import { X, ArrowLeft, Maximize2, MessageCircle } from 'lucide-react';
import { SpaceCategory } from '../types';

interface CategoryGalleryModalProps {
  category: SpaceCategory | null;
  onClose: () => void;
  onOpenLightbox: (images: { url: string; caption: string }[], initialIndex: number) => void;
  onEnquire: (categoryName: string) => void;
}

export const CategoryGalleryModal: React.FC<CategoryGalleryModalProps> = ({
  category,
  onClose,
  onOpenLightbox,
  onEnquire,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (category) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [category, onClose]);

  if (!category) return null;

  return (
    <div 
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 overflow-y-auto bg-brandCharcoal/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-10 animate-fade-in pt-[max(1rem,env(safe-area-inset-top,0px))] pb-[max(1rem,env(safe-area-inset-bottom,0px))]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="category-gallery-title"
    >
      <div 
        className="relative w-full max-w-6xl bg-offwhite shadow-2xl border border-burgundy/20 max-h-[92dvh] flex flex-col overflow-hidden"
      >
        {/* Modal Top Bar */}
        <div className="sticky top-0 z-20 bg-offwhite/95 backdrop-blur-md px-4 sm:px-6 py-3.5 sm:py-4 border-b border-burgundy/15 flex items-center justify-between">
          <button
            onClick={onClose}
            className="min-h-[44px] inline-flex items-center gap-2 text-xs uppercase tracking-widest text-brandDark hover:text-burgundy transition-colors font-medium px-2 -ml-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Spaces</span>
          </button>

          <div className="text-center hidden sm:block">
            <span className="text-[10px] tracking-ultra uppercase text-burgundy font-semibold block">Space Gallery</span>
            <span className="font-display text-sm tracking-wide text-brandDark uppercase">{category.title}</span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Gallery"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-brandDark hover:text-burgundy transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-8 lg:p-10 space-y-8 sm:space-y-10">
          {/* Header Description */}
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-burgundy font-semibold">
              Interior Space Showcase
            </span>
            <h2 id="category-gallery-title" className="font-display text-2xl sm:text-4xl text-brandDark mt-1 mb-2">
              {category.title}
            </h2>
            <p className="text-xs sm:text-sm font-serif italic text-burgundy/90 mb-3 sm:mb-4">
              {category.subtitle}
            </p>
            <p className="text-xs sm:text-base text-brandDark/80 font-light leading-relaxed">
              {category.description}
            </p>
          </div>

          {/* Gallery Photos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
            {category.gallery.map((photo, index) => (
              <div
                key={index}
                onClick={() => onOpenLightbox(category.gallery, index)}
                className="group cursor-pointer bg-white border border-burgundy/10 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenLightbox(category.gallery, index);
                  }
                }}
                aria-label={`View full image: ${photo.caption}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-brandCharcoal/10">
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-brandCharcoal/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-4 py-2 bg-offwhite/90 text-brandDark text-xs uppercase tracking-widest font-semibold flex items-center gap-2">
                      <Maximize2 className="w-3.5 h-3.5 text-burgundy" />
                      <span>Expand Photo</span>
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-white border-t border-burgundy/5">
                  <p className="text-xs sm:text-sm text-brandDark/85 font-light leading-snug">
                    {photo.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Call to Action */}
          <div className="p-6 sm:p-8 bg-beige/40 border border-burgundy/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-lg sm:text-xl text-brandDark">
                Envisioning a Bespoke {category.title}?
              </h3>
              <p className="text-xs text-brandDark/70 font-light mt-1">
                Consult with our studio director on layout, materials, and turnkey execution.
              </p>
            </div>
            <button
              onClick={() => {
                onClose();
                onEnquire(category.title);
              }}
              className="px-6 py-3 min-h-[44px] bg-burgundy hover:bg-burgundy-dark text-beige text-xs uppercase tracking-widest font-semibold transition-colors flex items-center gap-2 shrink-0 shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire for {category.title}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};