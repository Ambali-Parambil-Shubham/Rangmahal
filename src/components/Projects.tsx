import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { ProjectItem, DesignStyle } from '../types';
import { siteConfig } from '../config/siteConfig';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [selectedStyle, setSelectedStyle] = useState<string>('All');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const carouselContainerRef = useRef<HTMLDivElement>(null);

  // Filter projects strictly by design style as required
  const availableStyles: ('All' | DesignStyle)[] = [
    'All',
    'Modern Luxury',
    'Modern Traditional',
    'Minimalist',
    'Classic Neoclassical',
    'Scandinavian'
  ];

  const filteredProjects = selectedStyle === 'All'
    ? siteConfig.projects
    : siteConfig.projects.filter(p => p.style === selectedStyle);

  const maxIndex = Math.max(0, filteredProjects.length - 1);

  const handlePrev = () => {
    setCarouselIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCarouselIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  // Scroll into view within carousel container when index changes
  useEffect(() => {
    if (carouselContainerRef.current) {
      const cards = carouselContainerRef.current.children;
      if (cards[carouselIndex]) {
        (cards[carouselIndex] as HTMLElement).scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'start'
        });
      }
    }
  }, [carouselIndex]);

  // Reset carousel index if filter changes
  useEffect(() => {
    setCarouselIndex(0);
  }, [selectedStyle]);

  // Keyboard navigation for carousel
  const handleCarouselKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section id="projects" className="py-20 sm:py-24 lg:py-32 bg-offwhite border-b border-burgundy/10 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Identification */}
        <div className="flex items-center gap-3 sm:gap-4 mb-10 sm:mb-16">
          <span className="text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-burgundy font-medium">
            04 / Curated Architecture
          </span>
          <div className="h-px bg-burgundy/20 flex-1" />
          <span className="text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-brandMuted hidden sm:block">
            Projects by Design Style
          </span>
        </div>

        {/* Section Header with Minimalist Carousel Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-6">
          <div>
            <span className="text-xs font-serif italic text-burgundy block mb-2">
              Style-Categorized Monograph
            </span>
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl text-brandDark tracking-tight leading-tight">
              Featured Projects
            </h2>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-brandDark/80 font-light max-w-xl">
              Categorized strictly by architectural design styles — celebrating aesthetic purity across diverse sensibilities.
            </p>
          </div>

          {/* Minimalist Carousel Controls (Touch Target >= 44x44) */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-burgundy tracking-widest mr-2 whitespace-nowrap">
              {filteredProjects.length > 0 ? `${carouselIndex + 1 < 10 ? `0${carouselIndex + 1}` : carouselIndex + 1} / ${filteredProjects.length < 10 ? `0${filteredProjects.length}` : filteredProjects.length}` : '00 / 00'}
            </span>
            <button
              onClick={handlePrev}
              disabled={filteredProjects.length <= 1}
              aria-label="Previous Project"
              className="min-w-[44px] min-h-[44px] border border-burgundy/20 hover:border-burgundy hover:bg-burgundy hover:text-beige transition-all flex items-center justify-center text-brandDark bg-white shadow-sm disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              disabled={filteredProjects.length <= 1}
              aria-label="Next Project"
              className="min-w-[44px] min-h-[44px] border border-burgundy/20 hover:border-burgundy hover:bg-burgundy hover:text-beige transition-all flex items-center justify-center text-brandDark bg-white shadow-sm disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Style Filter Tabs (Strictly categorized by design style, not client names) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 sm:mb-10 no-scrollbar border-b border-burgundy/15 -mx-4 px-4 sm:mx-0 sm:px-0">
          {availableStyles.map((style) => (
            <button
              key={style}
              onClick={() => setSelectedStyle(style)}
              className={`whitespace-nowrap px-4 py-2.5 min-h-[44px] text-xs uppercase tracking-widest transition-all duration-200 border-b-2 -mb-px flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40 ${
                selectedStyle === style
                  ? 'border-burgundy text-burgundy font-semibold'
                  : 'border-transparent text-brandDark/70 hover:text-burgundy'
              }`}
            >
              {style}
            </button>
          ))}
        </div>

        {/* Swipeable Carousel / Responsive Showcase with Touch Gestures */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 bg-white border border-burgundy/15 p-8">
            <p className="text-sm text-brandMuted">No projects listed under this style yet.</p>
          </div>
        ) : (
          <div>
            <div
              ref={carouselContainerRef}
              tabIndex={0}
              onKeyDown={handleCarouselKeyDown}
              aria-label="Projects Carousel. Use left and right arrow keys to navigate."
              className="flex overflow-x-auto gap-5 sm:gap-8 pb-6 snap-x snap-mandatory scroll-smooth no-scrollbar touch-pan-x -mx-4 px-4 sm:mx-0 sm:px-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/30"
            >
              {filteredProjects.map((project, index) => (
                <div
                  key={project.id}
                  className={`snap-start shrink-0 w-[84vw] sm:w-[420px] lg:w-[460px] bg-white border shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                    index === carouselIndex ? 'border-burgundy/50' : 'border-burgundy/15'
                  }`}
                >
                  {/* Cover Photograph with View Project Trigger */}
                  <div className="relative aspect-[16/11] overflow-hidden bg-brandCharcoal/10">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-brandCharcoal/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button
                        onClick={() => onSelectProject(project)}
                        className="px-5 py-2.5 min-h-[44px] bg-beige text-burgundy text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-lg"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Project</span>
                      </button>
                    </div>

                    {/* Design Style Badge & Location Tag */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1 items-start">
                      <div className="px-3 py-1 bg-brandCharcoal/80 backdrop-blur-md text-beige text-[10px] sm:text-[11px] font-medium tracking-wider uppercase border border-white/20">
                        {project.style}
                      </div>
                      {project.locationTag && (
                        <div className="px-2.5 py-0.5 bg-burgundy/90 backdrop-blur-md text-white text-[10px] tracking-wide border border-white/10">
                          {project.locationTag}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-lg sm:text-xl text-brandDark mb-1">
                        {project.title}
                      </h3>
                      <p className="text-xs text-burgundy/80 font-serif italic mb-3">
                        {project.tagline}
                      </p>
                      <p className="text-xs sm:text-sm text-brandDark/75 line-clamp-2 font-light leading-relaxed mb-4">
                        {project.description}
                      </p>
                    </div>

                    {/* View Project Action */}
                    <div className="pt-4 border-t border-burgundy/10 flex items-center justify-between">
                      <span className="text-[11px] font-mono text-brandMuted uppercase tracking-wider">
                        {project.gallery.length} Archival Photos
                      </span>
                      <button
                        onClick={() => onSelectProject(project)}
                        className="min-h-[44px] inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-burgundy hover:text-burgundy-dark transition-colors py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40"
                      >
                        <span>View Project</span>
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Interactive Pagination Indicator */}
            {filteredProjects.length > 1 && (
              <div className="flex items-center justify-center gap-2 pt-4 pb-1" aria-label="Slide Indicators">
                {filteredProjects.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCarouselIndex(idx)}
                    aria-label={`Jump to slide ${idx + 1}`}
                    className={`h-1.5 transition-all duration-300 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy ${
                      idx === carouselIndex ? 'w-8 bg-burgundy' : 'w-2 bg-burgundy/25 hover:bg-burgundy/50'
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Carousel Architectural Position Counter */}
            <div className="flex items-center justify-between pt-4 border-t border-burgundy/10 text-[10px] sm:text-xs font-mono text-brandMuted">
              <span>RANGMAHAL STYLE MONOGRAPH</span>
              <span className="hidden sm:inline">SWIPE OR SCROLL HORIZONTALLY TO EXPLORE</span>
              <span className="sm:hidden">SWIPE TO EXPLORE</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};