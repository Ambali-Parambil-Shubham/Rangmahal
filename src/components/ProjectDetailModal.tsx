import React, { useEffect } from 'react';
import { X, ArrowLeft, Maximize2, MessageCircle, Check, Instagram, MapPin, ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenLightbox: (images: { url: string; caption: string }[], initialIndex: number) => void;
  onEnquire: (projectTitle: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onOpenLightbox,
  onEnquire,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div 
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 overflow-y-auto bg-brandCharcoal/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-10 animate-fade-in pt-[max(1rem,env(safe-area-inset-top,0px))] pb-[max(1rem,env(safe-area-inset-bottom,0px))]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
    >
      <div
        className="relative w-full max-w-6xl bg-offwhite shadow-2xl border border-burgundy/20 max-h-[94dvh] flex flex-col overflow-hidden"
      >
        {/* Modal Header Bar */}
        <div className="sticky top-0 z-20 bg-offwhite/95 backdrop-blur-md px-4 sm:px-6 py-3.5 sm:py-4 border-b border-burgundy/15 flex items-center justify-between">
          <button
            onClick={onClose}
            className="min-h-[44px] inline-flex items-center gap-2 text-xs uppercase tracking-widest text-brandDark hover:text-burgundy transition-colors font-medium px-2 -ml-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </button>

          <div className="text-center hidden sm:block">
            <span className="text-[10px] tracking-ultra uppercase text-burgundy font-semibold block">Design Style: {project.style}</span>
            <span className="font-display text-sm tracking-wide text-brandDark uppercase">{project.title}</span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Project Detail"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-brandDark hover:text-burgundy transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-8 lg:p-10 space-y-10 sm:space-y-12">
          {/* Hero Banner / Cover */}
          <div className="space-y-4 sm:space-y-6">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="px-3.5 py-1 bg-burgundy text-beige text-xs font-semibold uppercase tracking-wider">
                {project.style}
              </span>
              {project.locationTag && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-beige border border-burgundy/20 text-xs font-medium text-brandDark">
                  <MapPin className="w-3.5 h-3.5 text-burgundy" />
                  <span>{project.locationTag}</span>
                </span>
              )}
              <span className="text-xs font-mono text-brandMuted">
                {project.overview.spaceType}
              </span>
              {project.instagramReelUrl && (
                <a
                  href={project.instagramReelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-burgundy-soft border border-burgundy/30 text-xs font-medium text-burgundy hover:bg-burgundy hover:text-white transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Watch Video Tour on Instagram</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              )}
            </div>

            <h2 id="project-detail-title" className="font-display text-2xl sm:text-4xl lg:text-5xl text-brandDark">
              {project.title}
            </h2>
            <p className="font-serif italic text-base sm:text-xl text-burgundy max-w-3xl">
              {project.tagline}
            </p>

            <div className="relative aspect-[16/9] overflow-hidden bg-brandCharcoal/10 border border-burgundy/10">
              <img
                src={project.coverImage}
                alt={project.title}
                className="w-full h-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          {/* Project Narrative & Specifications */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-burgundy font-semibold block mb-2">
                  Architectural Narrative
                </span>
                <p className="text-sm sm:text-base text-brandDark/85 font-light leading-relaxed text-justify sm:text-left">
                  {project.description}
                </p>
              </div>

              {/* Key Features */}
              {project.overview.features && project.overview.features.length > 0 && (
                <div>
                  <span className="text-xs uppercase tracking-widest text-burgundy font-semibold block mb-3">
                    Key Spatial Innovations
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.overview.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-brandDark/80">
                        <Check className="w-4 h-4 text-burgundy shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Specifications Column */}
            <div className="lg:col-span-5 bg-white p-6 sm:p-8 border border-burgundy/15 space-y-6">
              <h3 className="font-display text-lg text-brandDark pb-3 border-b border-burgundy/10">
                Project Specifications
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <div>
                  <span className="text-brandMuted block font-mono uppercase text-[11px]">Design Typology</span>
                  <span className="font-semibold text-brandDark">{project.style}</span>
                </div>

                <div>
                  <span className="text-brandMuted block font-mono uppercase text-[11px]">Space Type</span>
                  <span className="font-medium text-brandDark">{project.overview.spaceType}</span>
                </div>

                <div>
                  <span className="text-brandMuted block font-mono uppercase text-[11px]">Color Palette</span>
                  <span className="font-medium text-brandDark">{project.overview.palette}</span>
                </div>

                <div>
                  <span className="text-brandMuted block font-mono uppercase text-[11px]">Noble Materials</span>
                  <span className="font-medium text-brandDark">{project.overview.materials}</span>
                </div>
              </div>

              {/* Direct Enquiry for this style */}
              <div className="pt-4 border-t border-burgundy/10">
                <button
                  onClick={() => {
                    onClose();
                    onEnquire(`${project.title} (${project.style})`);
                  }}
                  className="w-full py-3.5 min-h-[44px] bg-burgundy hover:bg-burgundy-dark text-beige text-xs uppercase tracking-widest font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire for Similar Style</span>
                </button>
              </div>
            </div>
          </div>

          {/* Archival Project Gallery */}
          <div className="space-y-6 pt-6 border-t border-burgundy/15">
            <span className="text-xs uppercase tracking-widest text-burgundy font-semibold block">
              Archival Project Gallery ({project.gallery.length} Photographs)
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {project.gallery.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => onOpenLightbox(project.gallery, idx)}
                  className="group cursor-pointer relative aspect-[4/3] bg-brandCharcoal/10 overflow-hidden border border-burgundy/10 shadow-sm"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenLightbox(project.gallery, idx);
                    }
                  }}
                >
                  <img
                    src={img.url}
                    alt={img.caption}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-brandCharcoal/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Maximize2 className="w-5 h-5 text-white" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};