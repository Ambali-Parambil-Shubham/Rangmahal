import React from 'react';
import { siteConfig } from '../config/siteConfig';

export const OurStory: React.FC = () => {
  return (
    <section id="our-story" className="py-20 sm:py-24 lg:py-32 bg-offwhite border-b border-burgundy/10 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Identification */}
        <div className="flex items-center gap-3 sm:gap-4 mb-10 sm:mb-16">
          <span className="text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-burgundy font-medium">
            01 / Identity & Philosophy
          </span>
          <div className="h-px bg-burgundy/20 flex-1" />
          <span className="text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-brandMuted hidden sm:block">
            Rangmahal Atelier
          </span>
        </div>

        {/* Editorial Layout: Asymmetric, Monograph Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-20 items-start">
          {/* Left Column: Architectural Imagery with Editorial Captions */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[3/4] overflow-hidden bg-brandCharcoal/10 border border-burgundy/15 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85"
                alt="Rangmahal by Shantam Studio & Design Aesthetic"
                className="w-full h-full object-cover object-center grayscale-[15%] hover:grayscale-0 transition-all duration-700 hover:scale-105"
                loading="lazy"
                decoding="async"
              />
            </div>
            
            {/* Atelier Inset Metadata */}
            <div className="mt-3 sm:mt-4 pt-3 border-t border-burgundy/15 flex flex-wrap justify-between items-baseline text-[10px] sm:text-[11px] text-brandMuted font-mono gap-1">
              <span>FOUNDED BY SHANTAM</span>
              <span>PRAYAGRAJ • LUCKNOW • VARANASI</span>
            </div>
          </div>

          {/* Right Column: Narrative & Spatial Principles (STRICTLY directly visible, NO Read More) */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div>
              <span className="text-xs font-serif italic text-burgundy block mb-2">
                Our Narrative
              </span>
              <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl text-brandDark tracking-tight leading-[1.15]">
                An Architectural Approach to Living Spaces
              </h2>
            </div>

            {/* Editorial Lead Statement with refined left border */}
            <div className="border-l-2 border-burgundy/40 pl-4 sm:pl-6 py-1">
              <p className="font-serif text-lg sm:text-xl lg:text-2xl text-burgundy/90 leading-relaxed font-normal italic">
                "Conceived not as decorative surface dressing, but as an enduring choreography of spatial volume, honest materiality, and quiet stature."
              </p>
            </div>

            <div className="space-y-4 sm:space-y-5 text-sm sm:text-base leading-relaxed text-brandDark/85 font-light">
              {siteConfig.company.storyParagraphs.map((paragraph, index) => (
                <p key={index} className="text-left sm:text-justify leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Architectural Principles */}
            <div className="pt-6 sm:pt-8 border-t border-burgundy/15 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
              <div className="p-3 bg-beige/30 border border-burgundy/10">
                <span className="text-[10px] font-mono tracking-widest uppercase text-burgundy block mb-1">
                  Principle 01
                </span>
                <h4 className="font-display text-base font-medium text-brandDark mb-1">Proportion</h4>
                <p className="text-xs text-brandMuted leading-relaxed">
                  Rigorous spatial flow, ceiling balances, and natural sightline geometry.
                </p>
              </div>

              <div className="p-3 bg-beige/30 border border-burgundy/10">
                <span className="text-[10px] font-mono tracking-widest uppercase text-burgundy block mb-1">
                  Principle 02
                </span>
                <h4 className="font-display text-base font-medium text-brandDark mb-1">Materiality</h4>
                <p className="text-xs text-brandMuted leading-relaxed">
                  Fluted oak, natural stone, brushed brass, and authentic tactile surfaces.
                </p>
              </div>

              <div className="p-3 bg-beige/30 border border-burgundy/10">
                <span className="text-[10px] font-mono tracking-widest uppercase text-burgundy block mb-1">
                  Principle 03
                </span>
                <h4 className="font-display text-base font-medium text-brandDark mb-1">Permanence</h4>
                <p className="text-xs text-brandMuted leading-relaxed">
                  Designs created to age gracefully rather than chase fleeting seasonal trends.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};